"use client";

import NewBadge from "@/components/NewBadge";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { NAV, SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import { playTwinkleSound } from "@/lib/sound";
import BackgroundMusic from "@/components/BackgroundMusic";
import ThemeToggle from "@/components/ThemeToggle";
import ViewModeToggle from "@/components/ViewModeToggle";

function NavbarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const isCatalog = pathname.startsWith("/works/catalog") || (pathname.startsWith("/works") && searchParams.get("category") === "catalog");

  if (searchParams.get("embed") === "1") return null;

  return (
    <header
      className="sticky top-0 z-30 flex shrink-0 flex-col border-b border-paper/10 bg-night-dark"
      style={open ? { maxHeight: "calc(100dvh - 8rem - env(safe-area-inset-bottom))" } : undefined}
    >
      <div className="site-navbar-row mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" aria-label="回到首頁" className="site-navbar-brand flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-gold-light bg-night-light shadow-card">
            <Image
              src={asset("/images/nav/nav-about.webp")}
              alt={SITE.brand}
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-base font-bold text-paper">艾飛樂 {SITE.brandEn}</span>
            <span className="block text-xs text-paper/60">數位文創工作室</span>
          </span>
        </Link>

        <div className="site-navbar-controls flex items-center gap-2">
          <div className="site-navbar-tools relative flex items-center rounded-full border border-gold/30 bg-night text-gold-light shadow-soft">
            <ViewModeToggle />
            <span className="h-5 w-px bg-gold/20" aria-hidden />
            <ThemeToggle />
            <span className="h-5 w-px bg-gold/20" aria-hidden />
            <BackgroundMusic />
          </div>
          <button
            aria-label="開啟選單"
            onClick={() => setOpen((v) => !v)}
            className="site-navbar-menu flex h-9 w-9 items-center justify-center rounded-full text-paper"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain border-t border-paper/10 bg-night-dark px-4 py-3">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                playTwinkleSound();
                setOpen(false);
              }}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${
                (link.href === "/works/catalog" ? isCatalog : link.href === "/works" ? pathname.startsWith("/works") && !isCatalog : pathname === link.href) ? "bg-gold text-night-dark" : "text-paper/80 hover:bg-paper/10 active:bg-gold/20 active:text-gold-light"
              }`}
            >
              <NewBadge href={link.href} />{link.label}
            </Link>
          ))}
          <a
            href="https://aifeiler-work-signoff.kitty840219.chatgpt.site/daily"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              playTwinkleSound();
              setOpen(false);
            }}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-paper/80 transition hover:bg-paper/10 active:bg-gold/20 active:text-gold-light"
          >
            工作平台
          </a>
        </nav>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={null}>
      <NavbarInner />
    </Suspense>
  );
}
