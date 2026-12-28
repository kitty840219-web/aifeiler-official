import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import DevelopmentNotice from "./DevelopmentNotice";
import ForestStage from "./ForestStage";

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
        .forest-stage { display: flex; flex: 1 1 0%; flex-direction: column; min-height: 0; width: 100%; overflow: hidden; background: #173e4d; }
        .forest-stage iframe { display: block; flex: 1 1 0%; height: 0; min-height: 0; width: 100%; border: 0; }
        .forest-stage-toolbar { display: flex; flex: 0 0 auto; justify-content: flex-end; padding: 2px 8px; background: #173e4d; }
        .forest-expand-button { display: inline-flex; min-width: 44px; height: 36px; flex: 0 0 auto; align-items: center; justify-content: center; gap: 5px; padding: 0 8px; font-size: 12px; color: #fff0d7; background: #244c56; border: 1px solid #d9bc815e; border-radius: 9px; cursor: pointer; touch-action: manipulation; }
        .forest-expand-button svg { width: 21px; height: 21px; }
        .forest-expand-button:focus-visible { outline: 2px solid #ffedbb; outline-offset: 1px; }
        .forest-stage[data-expanded="true"], .forest-stage:fullscreen {
          position: fixed; inset: 0; z-index: 10000; width: 100vw; max-width: none; height: 100vh; height: 100dvh; box-sizing: border-box; margin: 0;
          padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
          overscroll-behavior: none; background: #173e4d;
        }
        .forest-stage[data-expanded="true"] .forest-stage-toolbar, .forest-stage:fullscreen .forest-stage-toolbar { padding-bottom: 4px; }
      `}</style>
      <DevelopmentNotice />
      <ForestStage src={`${asset("/forest-game/index.html")}?v=welcome-family12-daylight`} />
    </div>
  );
}
