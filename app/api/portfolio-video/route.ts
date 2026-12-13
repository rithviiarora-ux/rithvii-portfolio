import { videos } from "@/lib/videos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const shortIds = [
  "1EohmLiJtTHGE8d1EjT1WOJph2cwttyuF","1N3aPsqLzKnhrz-o4DIOLVAvSTi5IH8DO","1EYzJgfUec4H7X2AcyogXhjtcPXmhiKeN","1oKNoRHuo6LJM3U_tfkUBxyXdWnDjNEAb","1KbjJ8Ay2OLql6Lb_Xi9_sgN9qT6JNcXx","1HePtWWcJgYjEzeESYWaLAdrOQgwglWcp","1vAXGotfQ6-VFwZTX3oymmzREb4Lr9Rue","131zhluvOSvYv2TcBJ3_etmIX1NnPO9BH","1Gw1w5dN09NGeOGKR8J1mHZlE1ylYC9Cm","1zj12Lx_rjoerZONl3xrcyGye56BxekfR"
];
const allowed = new Set([...shortIds, ...videos.map(v => v.id)]);
const chunkSize = 2 * 1024 * 1024;

function boundedRange(raw: string | null) {
  if (!raw) return `bytes=0-${chunkSize - 1}`;
  const m = /^bytes=(\d*)-(\d*)$/.exec(raw);
  if (!m || (!m[1] && !m[2])) return null;
  if (!m[1]) {
    const n = Number(m[2]);
    return Number.isSafeInteger(n) && n > 0 ? `bytes=-${Math.min(n,chunkSize)}` : null;
  }
  const start = Number(m[1]);
  const end = m[2] ? Number(m[2]) : start+chunkSize-1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start) return null;
  return `bytes=${start}-${Math.min(end,start+chunkSize-1)}`;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id") || "";
  if (!allowed.has(id)) return new Response("Unknown portfolio video", {status:404});
  const probe = url.searchParams.get("probe") === "1";
  const range = probe ? "bytes=0-1023" : boundedRange(req.headers.get("range"));
  if (!range) return new Response("Invalid range", {status:416});
  const key = process.env.GOOGLE_DRIVE_API_KEY;
  const sources = [
    ...(key ? [`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${encodeURIComponent(key)}`] : []),
    `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${id}&confirm=t`
  ];
  const attempts: {status:number;type:string}[] = [];
  for (const source of sources) {
    try {
      const res = await fetch(source, {
        headers:{Range:range,Accept:"video/*, application/octet-stream;q=0.9","Accept-Encoding":"identity"},
        redirect:"follow",cache:"no-store",signal:AbortSignal.timeout(12000)
      });
      const type = res.headers.get("content-type") || "";
      const contentRange = res.headers.get("content-range");
      attempts.push({status:res.status,type:type.split(";")[0]});
      if (res.status===416 && contentRange) {
        await res.body?.cancel();
        if (!probe) return new Response(null,{status:416,headers:{"Content-Range":contentRange}});
        continue;
      }
      if (!res.ok || !res.body || !/^(video\/|application\/octet-stream)/i.test(type) || (res.status===206 && !contentRange)) {
        await res.body?.cancel(); continue;
      }
      if (probe) {
        await res.body.cancel();
        return Response.json({ok:true,status:res.status,type,range:contentRange});
      }
      // Avoid forwarding an entire large file when the source ignores byte ranges.
      if (res.status !== 206) {
        const size=Number(res.headers.get("content-length")||0);
        if (!size || size>chunkSize || !range.startsWith("bytes=0-")) { await res.body.cancel(); continue; }
      }
      const headers = new Headers({"Content-Type":type.startsWith("video/")?type:"video/mp4","Accept-Ranges":"bytes","Cache-Control":"private, max-age=60","X-Content-Type-Options":"nosniff"});
      for (const header of ["content-length","content-range"]) {
        const value=res.headers.get(header);
        if(value) headers.set(header,value);
      }
      return new Response(res.body,{status:res.status,headers});
    } catch { attempts.push({status:0,type:"network error"}); }
  }
  return Response.json({ok:false,error:"Drive did not supply a playable media stream",attempts},{status:502});
}
