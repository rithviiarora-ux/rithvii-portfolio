"use client";
import { useEffect, useRef, useState } from "react";
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState(""); const [big, setBig] = useState(false); const [on, setOn] = useState(false);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    setOn(true); document.body.classList.add("has-cursor");
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const mv = (e: MouseEvent) => { x = e.clientX; y = e.clientY;
      const t = (e.target as HTMLElement).closest("[data-cursor],a,button,input,select,textarea") as HTMLElement | null;
      setLabel(t?.dataset.cursor ?? ""); setBig(!!t);
      const m = (e.target as HTMLElement).closest("[data-magnetic]") as HTMLElement | null;
      if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`; }
    };
    const out = (e: MouseEvent) => { const m = (e.target as HTMLElement).closest("[data-magnetic]") as HTMLElement | null; if (m) m.style.transform = ""; };
    const loop = () => { cx += (x-cx)*.2; cy += (y-cy)*.2; if (el.current) el.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("mousemove", mv); addEventListener("mouseout", out); loop();
    return () => { removeEventListener("mousemove", mv); removeEventListener("mouseout", out); cancelAnimationFrame(raf); document.body.classList.remove("has-cursor"); };
  }, []);
  if (!on) return null;
  const s = label ? 84 : big ? 44 : 14;
  return <div ref={el} className="pointer-events-none fixed left-0 top-0 z-[100]"><div style={{ width: s, height: s, marginLeft: -s/2, marginTop: -s/2 }} className="flex items-center justify-center rounded-full bg-white/90 text-[11px] font-bold tracking-widest text-black mix-blend-difference transition-[width,height,margin] duration-300">{label}</div></div>;
}
