import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || b.company || !b.name || !b.email || !b.message) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  const key = process.env.RESEND_API_KEY; if (!key) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  const esc = (s: unknown) => String(s ?? "").slice(0, 3000).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>", to: [process.env.CONTACT_TO || "rithviiarora@gmail.com"], reply_to: String(b.email), subject: `New inquiry: ${esc(b.type)} from ${esc(b.name)}`,
      html: `<p><b>${esc(b.name)}</b> (${esc(b.email)})</p><p>Type: ${esc(b.type)} | Budget: ${esc(b.budget)}</p><p>${esc(b.message)}</p>` }) });
  return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
