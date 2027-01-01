"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SITE } from "@/lib/data/site";
import ReplayIntroButton from "@/components/ReplayIntroButton";

function FooterInner() {
  const searchParams = useSearchParams();
  if (searchParams.get("embed") === "1") return null;

  return (
    <footer className="relative overflow-hidden bg-night-dark text-paper/90">
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-paper/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.brandFull}
          </p>
          <p>用插畫與文字，陪你走過每個黑夜。</p>
        </div>
        <details className="mx-auto mt-3 max-w-xl text-center text-xs text-paper/60"><summary className="inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-2 hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold" aria-label="隱私與統計設定">隱私與統計設定</summary><p className="mt-2 rounded-lg border border-paper/15 px-4 py-3 leading-relaxed text-paper/80">本站使用第一方匿名流量統計（頁面、點擊、來源、裝置與粗略地區，非身分識別）；不記錄姓名、輸入內容或完整網址。<button type="button" data-analytics-optout className="ml-2 min-h-11 underline underline-offset-2">管理匿名統計</button></p></details>
        <div className="mt-4 text-center">
          <ReplayIntroButton />
        </div>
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
