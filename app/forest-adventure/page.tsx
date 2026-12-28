import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import DevelopmentNotice from "./DevelopmentNotice";

export const metadata: Metadata = {
  title: "森林探索冒險｜艾飛樂語錄",
  description: "跟著小艾走進會呼吸的紙藝森林，跑跳、收集金色種子、探索第一關春日森林與第二關紅包接福。",
  alternates: { canonical: "/forest-adventure/" },
};

export default function Page() {
  return (
    <div className="forest-direct">
      <style>{`
        html:has(.forest-direct), body.site-shell:has(.forest-direct) {
          height: 100dvh; min-height: 0 !important; overflow: hidden;
        }
        body.site-shell:has(.forest-direct) > .site-content {
          display: flex; flex: 1 1 0%; min-height: 0; padding: 0 !important; overflow: hidden;
        }
        body.site-shell:has(.forest-direct) .site-content > .animate-page-in {
          display: flex; flex: 1; min-height: 0; width: 100%; animation: none;
          transform: none; opacity: 1;
        }
        body.site-shell:has(.forest-direct) > footer,
        body.site-shell:has(.forest-direct) nav[aria-label="浮動快捷連結"] {
          display: none !important;
        }
        body.site-shell:has(.forest-direct) > .site-bottom-nav {
          position: relative; flex-shrink: 0; bottom: auto; left: auto; translate: none; transform: none;
          margin-inline: auto; width: 100%; max-width: none;
        }
        .forest-direct { flex: 1; display: flex; flex-direction: column; height: 100%; width: 100%; min-height: 0; overflow: hidden; background: #173e4d; }
        .forest-direct > .forest-notice { flex: 0 0 auto; margin: 0 0 2px; border-radius: 0; }
        .forest-direct iframe { display: block; flex: 1 1 0%; height: 0; min-height: 0; width: 100%; border: 0; }
      `}</style>
      <DevelopmentNotice />
      <iframe title="小艾的森林冒險・兩個關卡" src={asset("/forest-game/index.html")} allowFullScreen />
    </div>
  );
}
