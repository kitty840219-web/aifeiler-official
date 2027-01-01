"use client";

import NewBadge from "@/components/NewBadge";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { asset } from "@/lib/basePath";
import { playTwinkleSound } from "@/lib/sound";

const TABS = [
  { href: "/story", label: "品牌故事", avatar: "/images/nav/nav-story.webp", badge: "bg-lavender/20" },
  { href: "/works", label: "最新文章", avatar: "/images/nav/nav-works.webp", badge: "bg-rose-300/20" },
  { href: "/works/catalog", label: "商品型錄", avatar: "/images/nav/nav-catalog.webp", badge: "bg-gold/20" },
  { href: "/website-collaboration", label: "網站作品集", avatar: "/images/articles/ivy-digital-portfolio-cutout.webp", badge: "bg-lavender/20" },
  { href: "/forest-adventure", label: "森林冒險", avatar: "/forest-game/assets/joy.webp", badge: "bg-gold/20" },
  { href: "/soul-companion", label: "心靈陪伴", avatar: "/images/nav/nav-horoscope.webp", badge: "bg-violet-300/20" },
  { href: "/contact", label: "聯絡我們", avatar: "/images/nav/nav-contact.webp", badge: "bg-amber-300/20" },
];

const SPARKLES = [
  { top: "-6px", left: "-4px", size: "text-xs", delay: "0s" },
  { top: "-10px", left: "20px", size: "text-[10px]", delay: "0.08s" },
  { top: "2px", left: "26px", size: "text-xs", delay: "0.16s" },
];

function BottomNavInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [justTapped, setJustTapped] = useState<string | null>(null);

  if (searchParams.get("embed") === "1" || pathname.replace(/\/$/, "").startsWith("/works/catalog/")) return null;

  function handleTap(href: string) {
    playTwinkleSound();
    setJustTapped(href);
    window.setTimeout(() => setJustTapped((current) => (current === href ? null : current)), 700);
  }

  return (
    <nav
      aria-label="主要導覽"
      className="site-bottom-nav bg-stars fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-paper/10 bg-night-dark/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.4)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {TABS.map((tab) => {
          const isCatalog = pathname.replace(/\/$/, "") === "/works/catalog" || (pathname.startsWith("/works") && searchParams.get("category") === "catalog");
          const active = tab.href === "/works/catalog" ? isCatalog : tab.href === "/works" ? pathname.startsWith("/works") && !isCatalog : tab.href === "/story" ? pathname.startsWith("/story") || pathname.startsWith("/about") : tab.href === "/soul-companion" ? ["/soul-companion", "/shop", "/daily-quote", "/horoscope", "/tarot"].some(path => pathname.replace(/\/$/, "") === path) : pathname.startsWith(tab.href);
          const tapped = justTapped === tab.href && (tab.href !== "/works/catalog" || active);
          const badge = tab.href === "/works/catalog" && !active ? "bg-transparent" : tab.badge;
          return (
            <Link
              key={tab.href}
              prefetch={false}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              onClick={() => handleTap(tab.href)}
              className="relative flex min-w-0 flex-1 flex-col items-center gap-1 py-2.5 text-[9px] font-medium max-[359px]:text-[7.5px]"
            >
              <span
                className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-all ${badge} ${
                  active ? "scale-110 shadow-[0_0_14px_4px_rgba(236,206,143,0.55)]" : "opacity-60"
                } ${tapped ? "animate-glow-pulse" : ""}`}
              >
                <span className={`relative flex h-8 w-8 items-center justify-center ${(tab.href === "/forest-adventure" || tab.href === "/website-collaboration") ? "overflow-visible" : "overflow-hidden rounded-full"}`}>
                  <Image src={asset(tab.avatar)} alt="" fill sizes="32px" className={(tab.href === "/forest-adventure" || tab.href === "/website-collaboration") ? "object-contain p-[1px]" : "object-contain"} />
                </span>
                {tapped &&
                  SPARKLES.map((s, i) => (
                    <span
                      key={i}
                      aria-hidden
                      className={`animate-sparkle-pop pointer-events-none absolute ${s.size} text-gold-light`}
                      style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                    >
                      ✨
                    </span>
                  ))}
              </span>
              <NewBadge href={tab.href} />
              <span className={active ? "text-gold-light" : "text-paper/60"}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function BottomNav() {
  return (
    <Suspense fallback={null}>
      <BottomNavInner />
    </Suspense>
  );
}
