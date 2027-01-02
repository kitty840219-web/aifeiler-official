"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import BrandClosing from "@/components/BrandClosing";
import { SITE } from "@/lib/data/site";

function FooterInner() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const isStoryPage = pathname?.replace(/\/$/, "") === "/story";
  if (searchParams.get("embed") === "1") return null;

  if (isStoryPage) return (
    <footer className="story-ending-footer">
      <div className="story-ending-footer-copy">
        <p>2027 艾飛樂語錄｜艾飛樂數位文創工作室</p>
        <p>用插畫與文字陪你走過每個夜晚</p>
      </div>
    </footer>
  );

  const section = pathname?.replace(/\/+$/, "") || "/";
  const independent = ["/forest-adventure", "/forest-game", "/games", "/new-year-2027", "/demo", "/travel-planner"].some(base => section === base || section.startsWith(base + "/"));
  if (!independent) return (
    <footer className="site-ordinary-footer site-brand-ending-footer relative overflow-hidden">
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-70" />
      <BrandClosing className="site-brand-ending" />
      <div className="site-ordinary-footer-copy relative mx-auto max-w-6xl">
        <p>2027 艾飛樂語錄｜艾飛樂數位文創工作室</p>
        <p>用插畫與文字陪你走過每個夜晚</p>
      </div>
    </footer>
  );

  return (
    <footer className="site-ordinary-footer relative overflow-hidden bg-night-dark text-paper/90">
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-70" />
      <div className="site-ordinary-footer-copy relative mx-auto max-w-6xl">
          <p>© {new Date().getFullYear()} {SITE.brandFull}</p>
          <p>用插畫與文字，陪你走過每個黑夜。</p>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <Suspense fallback={null}>
      <FooterInner />
    </Suspense>
  );
}
