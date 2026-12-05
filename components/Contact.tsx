"use client";
import { useState } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
const EMAIL = "rithviiarora@gmail.com", DISCORD = "https://discord.com/users/807692972614221864";
const inp = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-white/40";
export default function Contact() {
  const [copied, setCopied] = useState(false); const [st, setSt] = useState<"idle"|"sending"|"ok"|"err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setSt("sending");
    try { const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) }); setSt(r.ok ? "ok" : "err"); } catch { setSt("err"); }
  }
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-28">
      <div className="glass rounded-[2rem] p-6 sm:p-12">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Let&apos;s Create Something Great.</h2>
        <p className="mt-5 max-w-xl text-mute">Have a project in mind? I&apos;m available for freelance projects and long-term collaborations. Let&apos;s turn your ideas into impactful videos.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a data-magnetic href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black"><Mail size={18} />Email Me</a>
          <a data-magnetic href={DISCORD} target="_blank" rel="noreferrer" className="glass flex items-center gap-2 rounded-full px-6 py-3 font-semibold"><MessageCircle size={18} />Connect on Discord</a>
          <button onClick={() => { navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm" aria-live="polite">{copied ? <><Check size={16} />Copied</> : <><Copy size={16} />{EMAIL}</>}</button>
        </div>
        <form onSubmit={submit} className="mt-12 grid gap-4 sm:grid-cols-2">
          <input required name="name" placeholder="Full Name" className={inp} />
          <input required type="email" name="email" placeholder="Email Address" className={inp} />
          <select required name="type" defaultValue="" className={inp + " bg-ink2"}><option value="" disabled>Project Type</option>{["Long-Form","Short-Form","Gaming","Motion Graphics","Podcast","Other"].map(o => <option key={o}>{o}</option>)}</select>
          <input name="budget" placeholder="Estimated Budget" className={inp} />
          <textarea required name="message" rows={5} placeholder="Project Description" className={inp + " sm:col-span-2"} />
          <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <button disabled={st === "sending"} className="rounded-full bg-white px-6 py-3 font-semibold text-black sm:col-span-2 disabled:opacity-60">{st === "sending" ? "Sending…" : "Send Project Inquiry"}</button>
          <p className="text-sm text-mute sm:col-span-2" role="status">{st === "ok" && "Sent. I'll reply by email soon."}{st === "err" && <>Couldn&apos;t send. Please use <a className="underline" href={`mailto:${EMAIL}`}>Email Me</a> instead.</>}</p>
        </form>
      </div>
    </section>
  );
}
