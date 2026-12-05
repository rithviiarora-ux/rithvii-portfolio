"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { videos, thumb, preview, type Video } from "@/lib/videos";
function Card({ v, open }: { v: Video; open: () => void }) {
  const [ok, setOk] = useState(true); const [loaded, setLoaded] = useState(false);
  return (
    <motion.button layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} data-cursor="PLAY" onClick={open}
      className={`group relative overflow-hidden rounded-3xl text-left glass ${v.aspect === "9/16" ? "row-span-2" : ""}`} style={{ aspectRatio: v.aspect.replace("/", " / ") }} aria-label={`Play ${v.title}`}>
      {!loaded && ok && <div className="absolute inset-0 animate-pulse bg-white/5" />}
      {ok ? <img src={thumb(v.id)} alt="" loading="lazy" onLoad={() => setLoaded(true)} onError={() => setOk(false)} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        : <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center"><span className="glass flex h-16 w-16 items-center justify-center rounded-full transition group-hover:scale-110"><Play className="ml-1" fill="white" size={22} /></span></div>
      <div className="glass absolute inset-x-3 bottom-3 rounded-2xl px-4 py-3"><p className="text-xs text-mute">{v.category}{v.duration ? ` · ${v.duration}` : ""}</p><p className="font-semibold leading-tight">{v.title}</p></div>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition duration-1000 group-hover:translate-x-full" />
    </motion.button>
  );
}
export default function Work() {
  const tags = ["All Work", ...Array.from(new Set(videos.flatMap(v => v.tags)))];
  const [f, setF] = useState(tags[0]); const [cur, setCur] = useState<Video | null>(null);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setCur(null); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  const list = f === tags[0] ? videos : videos.filter(v => v.tags.includes(f));
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-28">
      <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">My Work Speaks Louder Than Words.</h2>
      <p className="mt-5 max-w-xl text-mute">A collection of projects showcasing my editing style, creativity, storytelling, and attention to detail.</p>
      <div className="mt-10 flex flex-wrap gap-2">{tags.map(t => <button key={t} onClick={() => setF(t)} className={`rounded-full px-5 py-2 text-sm transition ${f === t ? "bg-white text-black" : "glass text-mute hover:text-white"}`}>{t}</button>)}</div>
      <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"><AnimatePresence>{list.map(v => <Card key={v.id} v={v} open={() => setCur(v)} />)}</AnimatePresence></motion.div>
      <AnimatePresence>{cur && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-2xl" onClick={() => setCur(null)} role="dialog" aria-modal="true" aria-label={cur.title}>
          <motion.div initial={{ scale: .94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .96 }} onClick={e => e.stopPropagation()} className="glass relative w-full rounded-3xl p-2"
            style={{ maxWidth: cur.aspect === "9/16" ? 400 : cur.aspect === "1/1" ? 640 : 1100 }}>
            <button onClick={() => setCur(null)} aria-label="Close" className="glass absolute -right-2 -top-2 z-10 rounded-full p-2"><X size={18} /></button>
            <iframe src={preview(cur.id)} title={cur.title} allow="autoplay; fullscreen" allowFullScreen className="w-full rounded-2xl bg-black" style={{ aspectRatio: cur.aspect.replace("/", " / ") }} />
            <p className="px-3 py-3 text-sm font-semibold">{cur.title}</p>
          </motion.div>
        </motion.div>)}</AnimatePresence>
    </section>
  );
}
