import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/basePath";
import DevelopmentNotice from "./DevelopmentNotice";

export const metadata: Metadata = {
  title: "森林探索冒險｜艾飛樂語錄",
  description: "跟著小艾走進會呼吸的紙藝森林，跑跳、收集金色種子、探索第一章春日森林。",
  alternates: { canonical: "/forest-adventure/" },
};

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-lg px-3 pb-6 pt-6 text-center">
      <p className="font-serif text-xs tracking-widest text-gold-light">AIFEILER · ORIGINAL GAME</p>
      <h1 className="mb-2 mt-3 font-serif text-3xl font-bold">森林探索冒險</h1>
      <DevelopmentNotice />
      <p className="mb-4 text-sm leading-relaxed text-paper/80">陪小艾穿越春日森林，收集金色種子，抵達遠方的光。</p>
      <a className="mb-3 inline-block rounded-full bg-gold px-5 py-2 text-sm font-semibold text-night-dark" href={asset("/forest-game/index.html")}>全螢幕遊玩 ↗</a>
      <div className="mx-auto overflow-hidden rounded-2xl border border-paper/20 shadow-xl" style={{maxWidth:393,aspectRatio:"9 / 16"}}>
        <iframe title="小艾的森林冒險" src={asset("/forest-game/index.html")} className="block h-full w-full border-0" allowFullScreen />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">第一章・春日森林｜手機觸控或鍵盤操作</p>
      <Link href="/" className="mt-4 inline-block text-sm text-gold-light">← 回官網首頁</Link>
    </main>
  );
}
