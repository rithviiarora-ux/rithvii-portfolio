"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUp, Clapperboard, Gamepad2, Mail, MessageCircle, Palette, Sparkles, Mic, Volume2, Film, Smartphone } from "lucide-react";
const NAV = ["Home", "Work", "About", "Services", "Contact"];
export function Nav() {
  return <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"><nav className="glass flex w-full max-w-4xl items-center justify-between rounded-full py-2 pl-6 pr-2" aria-label="Main">
    <a href="#home" className="font-extrabold tracking-[.2em]">RITHVII</a>
    <div className="hidden gap-7 text-sm text-mute md:flex">{NAV.slice(0, 4).map(n => <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-white">{n}</a>)}</div>
    <a data-magnetic href="#contact" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Hire Me</a></nav></header>;
}
export function Hero() {
  return <section id="home" className="relative flex min-h-screen items-center justify-center px-5 text-center">
    <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-white/[.06] blur-[120px]" />
    <div className="relative max-w-5xl">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest text-mute"><span className="h-2 w-2 rounded-full bg-white" />AVAILABLE FOR WORK</motion.p>
      <h1 className="text-5xl font-extrabold leading-[.98] tracking-tighter sm:text-7xl lg:text-8xl">{"I EDIT VIDEOS THAT MAKE PEOPLE STOP SCROLLING.".split(" ").map((w, i) => <motion.span key={i} className="mr-[.25em] inline-block" initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: .1 + i * .06, duration: .8, ease: [.16, 1, .3, 1] }}>{w}</motion.span>)}</h1>
      <p className="mx-auto mt-8 max-w-xl text-lg text-mute">I&apos;m Rithvii, a video editor with 2+ years of experience turning raw footage into engaging, high-quality visual stories.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3"><a data-magnetic href="#work" className="glass rounded-full px-7 py-3.5 font-semibold">Explore My Work</a><a data-magnetic href="#contact" className="rounded-full bg-white px-7 py-3.5 font-semibold text-black">Let&apos;s Work Together</a></div>
    </div>
    <div className="absolute bottom-8 h-10 w-6 rounded-full border border-white/30"><motion.i className="mx-auto mt-2 block h-2 w-1 rounded bg-white" animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} /></div>
  </section>;
}
function Count({ to }: { to: number }) { const r = useRef(null); const v = useInView(r, { once: true }); const [n, setN] = useState(0);
  useEffect(() => { if (!v) return; let i = 0; const t = setInterval(() => { setN(++i); if (i >= to) clearInterval(t); }, 350); return () => clearInterval(t); }, [v, to]);
  return <span ref={r}>{n}+</span>; }
export function About() {
  return <section id="about" className="mx-auto grid max-w-6xl gap-10 px-5 py-28 md:grid-cols-2">
    <div><h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Behind The Edits.</h2>
      <p className="mt-6 text-mute">I&apos;m Rithvii, a video editor with over two years of experience in transforming raw footage into compelling visual content. My approach combines creative storytelling, engaging pacing, sound design, and attention to detail to create videos that connect with audiences.</p>
      <p className="mt-4 text-mute">I believe great editing is more than just cutting clips together. It&apos;s about creating an experience that keeps viewers engaged from the first frame to the last.</p></div>
    <div className="grid gap-5"><div className="glass rounded-3xl p-8"><p className="text-8xl font-extrabold tracking-tighter"><Count to={2} /></p><p className="mt-2 text-mute">Years of Experience</p></div>
      <div className="glass flex items-center gap-5 rounded-3xl p-6"><span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00005b] text-xl font-bold text-[#9999ff] ring-1 ring-[#9999ff]/50">Pr</span><div><p className="font-semibold">Adobe Premiere Pro</p><p className="text-sm text-mute">Primary editing software</p></div></div></div>
  </section>;
}
const SV = [[Smartphone, "Short-Form Video Editing", "YouTube Shorts, Instagram Reels, and TikTok-style content."], [Film, "Long-Form Video Editing", "Engaging YouTube videos with strong pacing and storytelling."], [Gamepad2, "Gaming Video Editing", "Gameplay, highlights, entertaining commentary, and cinematic gaming content."], [Clapperboard, "Documentary Editing", "Story-driven editing with cinematic visuals and sound design."], [Sparkles, "Motion Graphics", "Animated captions, visual effects, and engaging graphic elements."], [Mic, "Podcast Editing", "Clean podcast edits, engaging highlights, and repurposed short-form content."], [Volume2, "Sound Design", "Music selection, sound effects, and immersive audio."], [Palette, "Color Grading", "Consistent and visually appealing color correction and grading."]] as const;
export function Services() {
  return <section id="services" className="mx-auto max-w-7xl px-5 py-28"><h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">What I Can Do For You.</h2>
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{SV.map(([I, t, d]) => <div key={t} className="glass rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:bg-white/10"><I size={26} /><h3 className="mt-6 font-bold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}</div></section>;
}
const ST = [["Understand", "Understand the client's vision, audience, and content requirements."], ["Create", "Transform raw footage into engaging content through storytelling and creative editing."], ["Refine", "Collect feedback and refine the video according to the client's requirements."], ["Deliver", "Deliver the final high-quality video in the required format."]];
export function Process() {
  return <section className="mx-auto max-w-6xl px-5 py-28"><h2 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">From Raw Footage To Final Masterpiece.</h2>
    <ol className="mt-14 grid gap-6 md:grid-cols-4">{ST.map(([t, d], i) => <motion.li key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} className="border-t border-white/20 pt-6"><p className="text-sm text-mute">0{i + 1}</p><h3 className="mt-2 text-2xl font-bold">{t}</h3><p className="mt-3 text-sm text-mute">{d}</p></motion.li>)}</ol></section>;
}
export function Footer() {
  return <footer className="mx-auto max-w-6xl px-5 pb-10 pt-16"><p className="text-5xl font-extrabold tracking-tighter sm:text-7xl">Every Frame Matters.</p>
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-mute"><div><b className="tracking-[.2em] text-white">RITHVII</b><p>Video Editor | 2+ Years of Experience</p></div>
      <div className="flex items-center gap-3"><a aria-label="Email" href="mailto:rithviiarora@gmail.com" className="glass rounded-full p-3"><Mail size={18} /></a><a aria-label="Discord" target="_blank" rel="noreferrer" href="https://discord.com/users/807692972614221864" className="glass rounded-full p-3"><MessageCircle size={18} /></a><a aria-label="Back to top" href="#home" className="glass rounded-full p-3"><ArrowUp size={18} /></a></div>
      <p>© {new Date().getFullYear()} Rithvii</p></div></footer>;
}
