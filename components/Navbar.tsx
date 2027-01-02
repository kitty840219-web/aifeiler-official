"use client";

import NewBadge, { pageTime } from "@/components/NewBadge";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SITE } from "@/lib/data/site";
import { HEADER_MENU, type HeaderMenuLink, type HeaderMenuGroup } from "@/lib/data/headerMenu";
import { asset } from "@/lib/basePath";
import { playTwinkleSound } from "@/lib/sound";
import BackgroundMusic from "@/components/BackgroundMusic";
import ThemeToggle from "@/components/ThemeToggle";
import ViewModeToggle from "@/components/ViewModeToggle";

function NavbarInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const [gameGroup, setGameGroup] = useState<string | null>(null);
  const isCatalog = pathname.startsWith("/works/catalog") || (pathname.startsWith("/works") && searchParams.get("category") === "catalog");

  useEffect(() => {
    if (open) window.dispatchEvent(new Event("aifeiler-analytics-preference-refresh"));
  }, [open]);
  const path = pathname.replace(/\/+$/, "") || "/";
  const exclusiveMusic = path === "/" || ["/forest-adventure", "/forest-game", "/new-year-2027"].some(base => path === base || path.startsWith(base + "/"));
  const isActive = (link: HeaderMenuLink) => {
    if (link.external || link.href.includes("#")) return false;
    if (link.href === "/works/catalog") return isCatalog;
    if (link.href === "/works") return pathname.startsWith("/works") && !isCatalog;
    if (link.href === "/learn") return path === "/learn" || path.startsWith("/learn/") || path.startsWith("/games/");
    return path === link.href || path.startsWith(`${link.href}/`);
  };
  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
    setPlaygroundOpen(false);
    setGameGroup(null);
  };
  const chooseLink = () => { playTwinkleSound(); closeMenu(); };
  const rowClass = (active: boolean) => `shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-gold text-night-dark" : "text-paper/80 hover:bg-paper/10 active:bg-gold/20 active:text-gold-light"}`;
  const chevron = (shown: boolean) => (
    <svg className={`h-4 w-4 shrink-0 transition-transform ${shown ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
  const menuLink = (link: HeaderMenuLink) => link.external ? (
    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" onClick={chooseLink} className={rowClass(false)}>{link.label}</a>
  ) : (
    <Link prefetch={false} key={link.href} href={link.href} onClick={chooseLink} aria-current={isActive(link) ? "page" : undefined} className={rowClass(isActive(link))}>{link.label}<NewBadge href={link.href} /></Link>
  );
  const groupTime = (links: HeaderMenuLink[]) => Math.max(0, ...links.map(link => link.external ? 0 : pageTime(link.href) || 0));
  const renderPlayground = (entry: HeaderMenuGroup) => {
    const playground = entry.playground;
    if (!playground) return null;
    return (
      <div key="playground" className="shrink-0">
        <div className="flex items-stretch gap-1">
          <Link prefetch={false} href={playground.href} onClick={chooseLink} aria-current={isActive(playground) ? "page" : undefined} className={`${rowClass(isActive(playground))} min-w-0 flex-1 leading-relaxed`}>{playground.label}<NewBadge href={playground.href} /></Link>
          <button type="button" aria-label={playgroundOpen ? "收合森林冒險遊戲分類" : "展開森林冒險遊戲分類"} aria-expanded={playgroundOpen} aria-controls="menu-playground" onClick={() => { setPlaygroundOpen(!playgroundOpen); setGameGroup(null); }} className="shrink-0 rounded-lg px-3 text-paper/80 hover:bg-paper/10">{chevron(playgroundOpen)}</button>
        </div>
        {playgroundOpen && (
          <div id="menu-playground" className="ml-3 mt-1 flex flex-col gap-1 border-l border-paper/20 pl-3">
            {playground.groups.map(group => {
              const shown = gameGroup === group.id;
              const active = group.links.some(isActive);
              return <div key={group.id} className="shrink-0">
                <button type="button" aria-expanded={shown} aria-controls={`menu-game-${group.id}`} onClick={() => setGameGroup(shown ? null : group.id)} className={`${rowClass(active && !shown)} flex w-full items-center justify-between gap-2 text-left`}>
                  <span>{group.label}</span><span className="flex shrink-0 items-center gap-2"><span className="text-xs opacity-70">{group.links.length} 款</span>{chevron(shown)}</span>
                </button>
                {shown && <div id={`menu-game-${group.id}`} className="ml-3 mt-1 flex flex-col gap-1 border-l border-paper/20 pl-2">{group.links.map(menuLink)}</div>}
              </div>;
            })}
          </div>
        )}
      </div>
    );
  };
  if (searchParams.get("embed") === "1") return null;

  return (
    <header
      className="sticky top-0 z-30 flex shrink-0 flex-col border-b border-paper/10 bg-night-dark"
      style={open ? { maxHeight: "calc(100dvh - 8rem - env(safe-area-inset-bottom))" } : undefined}
    >
      <div className="site-navbar-row mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between px-4 py-3 sm:px-6">
        <Link prefetch={false} href="/" aria-label="回到首頁" className="site-navbar-brand flex items-center gap-2.5" onClick={(event) => { closeMenu(); if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); window.location.assign(event.currentTarget.href); } }}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-gold-light bg-night-light shadow-card">
            <Image
              src={asset("/images/nav/nav-about.webp")}
              alt={SITE.brand}
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="site-navbar-brand-copy leading-tight">
            <span className="site-navbar-wordmark">
              <Image src={asset("/images/nav/aifeiler-wordmark-night.png")} alt="AIFEILER" width={1200} height={266} className="site-navbar-wordmark-night" unoptimized />
              <Image src={asset("/images/nav/aifeiler-wordmark-day.png")} alt="AIFEILER" width={1200} height={266} className="site-navbar-wordmark-day" unoptimized />
            </span>
            <span className="site-navbar-brand-subtitle">艾飛樂數位文創工作室</span>
          </span>
        </Link>

        <div className="site-navbar-controls flex items-center gap-2">
          <div className="site-navbar-tools relative flex items-center rounded-full border border-gold/30 bg-night text-gold-light shadow-soft">
            <ViewModeToggle />
            <span className="h-5 w-px bg-gold/20" aria-hidden />
            <ThemeToggle />
            <span className="h-5 w-px bg-gold/20" aria-hidden />
            {!exclusiveMusic && <BackgroundMusic />}
          </div>
          <button
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
            aria-controls="site-main-menu"
            onClick={() => open ? closeMenu() : setOpen(true)}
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
        <nav id="site-main-menu" aria-label="主要選單" className="flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain border-t border-paper/10 bg-night-dark px-4 py-3">
          {HEADER_MENU.map((entry) => {
            if (entry.kind === "link") return menuLink(entry);
            const links = entry.playground ? [...entry.children, entry.playground] : entry.children;
            const active = links.some(isActive);
            const shown = expanded === entry.id;
            return (
              <div key={entry.id} className="shrink-0">
                <button type="button" aria-expanded={shown} aria-controls={`menu-group-${entry.id}`} onClick={() => { setExpanded(shown ? null : entry.id); setPlaygroundOpen(false); setGameGroup(null); }} className={`${rowClass(active && !shown)} flex w-full items-center justify-between gap-3 text-left`}>
                  <span>{entry.label}{!shown && <NewBadge time={groupTime(links)} />}</span>{chevron(shown)}
                </button>
                {shown && <div id={`menu-group-${entry.id}`} className="ml-3 mt-1 flex flex-col gap-1 border-l border-paper/20 pl-3">{entry.children.map(menuLink)}{renderPlayground(entry)}</div>}
              </div>
            );
          })}
          <details className="shrink-0 border-t border-paper/10 px-3 pt-2 text-xs text-paper/60">
            <summary className="cursor-pointer py-2 hover:text-paper">隱私與統計設定</summary>
            <p className="leading-relaxed">本站使用第一方匿名流量統計（頁面、點擊、來源、裝置與粗略地區，非身分識別）；不記錄姓名、輸入內容或完整網址。</p>
            <button type="button" data-analytics-optout className="min-h-11 underline underline-offset-2">管理匿名統計</button>
          </details>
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
