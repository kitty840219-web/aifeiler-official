import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import DevelopmentNotice from "./DevelopmentNotice";
import ForestStage from "./ForestStage";

export const metadata: Metadata = {
  title: "森林探索冒險｜艾飛樂語錄",
  description: "跟著小艾走進會呼吸的紙藝森林，和十二位家人一起挑戰相撲、森林冒險、紅包、拉麵五子棋、套圈圈與旅遊落落方塊。",
  alternates: { canonical: "/forest-adventure/" },
  openGraph: {
    title: "艾飛樂的家族森林冒險",
    description: "和十二位家人一起探險！第0至7關開放：相撲、冒險、紅包、五子棋、套圈圈、落落方塊、章魚燒小廚師和富士山雪地滑行。",
    url: "https://www.aifeiler-design.com/forest-adventure/?game=1&share=2",
    images: [{
      url: "https://www.aifeiler-design.com/images/forest-game/share-banner-v2.jpg",
      width: 1200,
      height: 630,
      alt: "艾飛樂的家族森林冒險遊戲主視覺",
      type: "image/jpeg",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "艾飛樂的家族森林冒險",
    description: "和十二位家人一起探險！第0至7關開放：相撲、冒險、紅包、五子棋、套圈圈、落落方塊、章魚燒小廚師和富士山雪地滑行。",
    images: [{
      url: "https://www.aifeiler-design.com/images/forest-game/share-banner-v2.jpg",
      alt: "艾飛樂的家族森林冒險遊戲主視覺",
    }],
  },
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
        .forest-stage-toolbar { position: relative; display: flex; flex: 0 0 auto; justify-content: flex-end; gap: 6px; padding: 2px 8px; background: #173e4d; }
        html[data-forest-share-view="true"] body.site-shell > header,
        html[data-forest-share-view="true"] body.site-shell > .site-bottom-nav,
        html[data-forest-share-view="true"] body.site-shell > footer,
        html[data-forest-share-view="true"] body.site-shell > .night-only-decor,
        html[data-forest-share-view="true"] .forest-direct > .forest-notice,
        body.site-shell:has(.forest-stage[data-standalone="true"]) > header,
        body.site-shell:has(.forest-stage[data-standalone="true"]) > .site-bottom-nav,
        body.site-shell:has(.forest-stage[data-standalone="true"]) > footer,
        body.site-shell:has(.forest-stage[data-standalone="true"]) > .night-only-decor,
        .forest-direct:has(.forest-stage[data-standalone="true"]) > .forest-notice { display: none !important; }
        .forest-stage[data-standalone="true"] { background: #173e4d; }
        .forest-stage-toolbar .forest-share-button { min-width: 64px; }
        .forest-share-panel {
          position: absolute; right: 8px; bottom: calc(100% + 6px); z-index: 3; box-sizing: border-box;
          width: min(310px, calc(100% - 16px)); max-height: min(450px, 67dvh); overflow: auto;
          overscroll-behavior: contain; padding: 12px; display: grid; gap: 7px;
          border: 1px solid #d9bc81; border-radius: 12px; background: #173e4d; color: #fff0d7; box-shadow: 0 4px 20px #102832bd;
        }
        .forest-share-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 15px; }
        .forest-share-panel p { margin: 0; font-size: 12px; line-height: 1.45; color: #fff0d7; }
        .forest-share-panel a, .forest-share-panel button {
          display: flex; min-height: 44px; align-items: center; justify-content: center; padding: 7px 10px;
          font-size: 14px; color: #fff0d7; text-align: center; text-decoration: none; border: 1px solid #d9bc815e;
          border-radius: 8px; background: #244c56; cursor: pointer; touch-action: manipulation;
        }
        .forest-share-panel .forest-share-heading button { width: 44px; min-width: 44px; font-size: 24px; }
        .forest-share-panel input { min-width: 0; width: 100%; font-size: 16px; padding: 7px; color: #fff0d7; border: 1px solid #d9bc815e; background: #102832; border-radius: 6px; }
        .forest-share-panel a:focus-visible, .forest-share-panel button:focus-visible, .forest-share-panel input:focus-visible { outline: 2px solid #ffedbb; outline-offset: 1px; }
        .forest-share-panel .forest-share-hint { color: #f0dcac; }
        .forest-expand-button { display: inline-flex; min-width: 44px; height: 36px; flex: 0 0 auto; align-items: center; justify-content: center; gap: 5px; padding: 0 8px; font-size: 12px; color: #fff0d7; background: #244c56; border: 1px solid #d9bc815e; border-radius: 9px; cursor: pointer; touch-action: manipulation; }
        .forest-expand-button svg { width: 21px; height: 21px; }
        .forest-expand-button:focus-visible { outline: 2px solid #ffedbb; outline-offset: 1px; }
        html[data-forest-share-view="true"] .forest-stage,
        .forest-stage[data-expanded="true"], .forest-stage:fullscreen {
          position: fixed; inset: 0; z-index: 10000; width: 100vw; max-width: none; height: 100vh; height: 100dvh; box-sizing: border-box; margin: 0;
          padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
          overscroll-behavior: none; background: #173e4d;
        }
        .forest-stage[data-expanded="true"] .forest-stage-toolbar, .forest-stage:fullscreen .forest-stage-toolbar { padding-bottom: 4px; }
      `}</style>
      {/* Static HTML pre-paint marker: direct links hide site chrome before React hydrates. */}
      <script dangerouslySetInnerHTML={{ __html: 'if(new URLSearchParams(location.search).get("game")==="1")document.documentElement.dataset.forestShareView="true";' }} />
      <DevelopmentNotice />
      <ForestStage src={`${asset("/forest-game/index.html")}?v=forest-sled-25`} />
    </div>
  );
}
