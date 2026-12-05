# Rithvii Portfolio (Next.js 14 + Tailwind + Framer Motion)

Run: `npm install && npm run dev`  ·  Deploy: push to GitHub, import in Vercel, add env vars from `.env.example`.

## Videos (Google Drive)
- The 6 videos in the folder are listed in `lib/videos.ts`. Each Drive file must be shared **Anyone with the link → Viewer**,
  otherwise thumbnails and playback fail (cards fall back to a dark tile).
- Playback uses Drive's embedded player (`/file/<ID>/preview`), so visitors stay on the site. It has its own controls and fullscreen.
  Files over ~100 MB can show "processing" for a while after upload, and Drive may throttle heavy traffic.
- Add a video: upload it, copy its ID from the share link, add one line in `lib/videos.ts` (set `aspect` to `"9/16"` or `"1/1"` for vertical/square, optional `duration`).
- Best quality/performance later: export 1080p H.264 files and host on Cloudflare R2 / Mux / YouTube unlisted, then swap the iframe for a `<video>`.

## Contact form
Create a free account at resend.com, make an API key, set `RESEND_API_KEY` in Vercel. Until then the form shows an error and points to the Email button.
