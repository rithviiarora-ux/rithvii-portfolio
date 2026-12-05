import "./globals.css";
import { Manrope } from "next/font/google";
import type { Metadata } from "next";
const f = Manrope({ subsets: ["latin"], variable: "--font" });
const title = "Rithvii — Professional Video Editor & Creative Portfolio";
const description = "Explore Rithvii's video editing portfolio. Professional video editor with 2+ years of experience creating engaging short-form, long-form, gaming, and cinematic video content.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
export default function L({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={f.variable}><body className="grain bg-ink antialiased">{children}</body></html>;
}
