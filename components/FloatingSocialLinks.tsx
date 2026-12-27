"use client";

import { usePathname } from "next/navigation";
import SocialIcon from "@/components/SocialIcon";
import { LINKS } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import NewBadge from "@/components/NewBadge";

const socials = [
  { label: "LINE", name: "官方 LINE", href: LINKS.lineOA, type: "line", color: "#168342" },
  { label: "FB", name: "Facebook", href: "https://www.facebook.com/profile.php?id=100093979488257", type: "facebook", color: "#2760ad" },
  { label: "IG", name: "Instagram", href: LINKS.instagramQuotes, type: "instagram", color: "#a94277" },
  { label: "系統維護", name: "系統維護", href: asset("/works/?category=maintenance"), type: "maintenance", color: "#9a6e32" },
  { label: "Dcard", name: "Dcard", href: LINKS.dcard, type: "dcard", color: "#006aa6" },
] as const;

export default function FloatingSocialLinks() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.replace(/\/$/, "").startsWith("/works/catalog/")) return null;
  return (
    <nav
      aria-label="浮動快捷連結"
      className="fixed right-2 top-1/2 z-[60] flex -translate-y-1/2 flex-col gap-2 rounded-full border border-[#d8c59e]/20 bg-[#fffaf0]/20 p-1.5 shadow-sm opacity-60 transition-opacity hover:opacity-100 focus-within:opacity-100 sm:right-4"
    >
      {socials.map((social) => (
        <a
          key={social.type}
          href={social.href}
          target={social.type === "maintenance" ? undefined : "_blank"}
          rel={social.type === "maintenance" ? undefined : "noopener noreferrer"}
          aria-label={social.type === "maintenance" ? "系統維護" : `前往艾飛樂 ${social.name}（另開視窗）`}
          title={social.name}
          style={{ color: social.color }}
          className="relative flex h-11 w-11 flex-col items-center justify-center gap-0.5 rounded-full bg-white/20 transition hover:scale-105 hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b59451]"
        >
          {social.type === "dcard" ? (
            <span aria-hidden="true" className="h-5 font-sans text-xl font-bold leading-5">D</span>
          ) : social.type === "facebook" ? (
            <span aria-hidden="true" className="h-5 font-sans text-2xl font-bold leading-5">f</span>
          ) : social.type === "maintenance" ? (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
              <path d="M14.5 4.1a5.3 5.3 0 0 0-6.8 6.8l-5 5a2.8 2.8 0 0 0 4 4l5-5a5.3 5.3 0 0 0 6.8-6.8l-3.4 3.4-2.7-2.7 2.1-4.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="5.5" cy="18.5" r=".8" fill="currentColor"/>
            </svg>
          ) : <SocialIcon type={social.type} className="h-5 w-5" />}
          <span className="font-sans text-[8px] font-bold leading-none">{social.label}</span>
          {social.type === "maintenance" && <span className="absolute -top-2 left-1/2 -translate-x-1/2 scale-[.65]"><NewBadge href="/works/?category=maintenance" /></span>}
        </a>
      ))}
    </nav>
  );
}
