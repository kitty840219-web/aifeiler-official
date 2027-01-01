"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import DailyQuote from "@/components/quotes/DailyQuote";
import ZodiacFortune from "@/components/horoscope/ZodiacFortune";
import TarotDivination from "@/components/tarot/TarotDivination";

const TABS = [
  { id: "quote", label: "每日一句", icon: "/images/nav/nav-shop.webp" },
  { id: "zodiac", label: "星座運勢", icon: "/images/nav/nav-horoscope.webp" },
  { id: "tarot", label: "塔羅占卜", icon: "/images/nav/nav-tarot.webp" },
] as const;
type Tab = typeof TABS[number]["id"];

function parseTab(value: string | null): Tab {
  if (value === "zodiac" || value === "horoscope") return "zodiac";
  if (value === "tarot") return "tarot";
  return "quote";
}

export default function SoulCompanion() {
  const [active, setActive] = useState<Tab>("quote");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const update = () => {
      const mode = parseTab(new URLSearchParams(window.location.search).get("tab"));
      setActive(mode);
      if (mode !== "quote") window.speechSynthesis?.cancel();
    };
    update();
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  function selectTab(id: Tab) {
    if (id === active) return;
    setActive(id);
    if (id !== "quote") window.speechSynthesis?.cancel();
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    window.history.pushState(null, "", url.pathname + url.search + url.hash);
  }

  return (
    <div className="soul-companion" data-soul-companion>
      <header className="soul-intro">
        <div className="soul-intro-content">
          <div className="soul-intro-art"><Image src={asset("/images/horoscope/horoscope-guide-cutout.webp")} width={667} height={1000} alt="艾飛樂原創小艾完整插畫：仰望星空" priority /></div>
          <div className="soul-intro-copy">
            <p className="soul-kicker">THE QUIET CORNER</p>
            <h1>心靈陪伴</h1>
            <p>留一點時間給自己。<br />從一句話、一顆星、到一張牌。</p>
          </div>
          <span className="soul-moon" aria-hidden="true">☾</span>
        </div>
      </header>
      <nav className="soul-tabs" role="tablist" aria-label="心靈陪伴功能">
        {TABS.map((tab, i) => (
          <button key={tab.id} ref={el => { tabRefs.current[i] = el; }} type="button" role="tab" id={`tab-${tab.id}`} aria-controls={`panel-${tab.id}`} aria-selected={active === tab.id} tabIndex={active === tab.id ? 0 : -1} onClick={() => selectTab(tab.id)} onKeyDown={e => {
            const next = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : e.key === "Home" ? 0 : e.key === "End" ? 2 : -1;
            if (next >= 0) { e.preventDefault(); selectTab(TABS[next].id); tabRefs.current[next]?.focus(); }
          }}>
            <Image src={asset(tab.icon)} alt="" width={38} height={38} /><span>{tab.label}</span>
          </button>
        ))}
      </nav>
      <section id="panel-quote" className="soul-panel soul-quote" role="tabpanel" aria-labelledby="tab-quote" hidden={active !== "quote"}>{<DailyQuote embedded />}</section>
      <section id="panel-zodiac" className="soul-panel soul-zodiac" role="tabpanel" aria-labelledby="tab-zodiac" hidden={active !== "zodiac"}>{active === "zodiac" && <ZodiacFortune />}</section>
      <section id="panel-tarot" className="soul-panel soul-tarot" role="tabpanel" aria-labelledby="tab-tarot" hidden={active !== "tarot"}>{active === "tarot" && <TarotDivination />}</section>
    </div>
  );
}
