import type { Metadata } from "next";
import Image from "next/image";
import Star from "@/components/Star";
import { SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import PortfolioPreview from "./PortfolioPreview";

export const metadata: Metadata = {
  title: `網站作品集 ｜ ${SITE.brand}`,
  description: "艾飛樂品牌與網站設計作品集、合作案例。",
};

const CASES = [
  {
    slug: "meishulin",
    name: "美淑琳設計顧問有限公司",
    previewTitle: "美淑琳設計顧問有限公司｜企業形象網站建置",
    category: "網站架設作品",
    description: "CTDC 臺灣｜設計、工程與專案管理的品牌網站，包含品牌關於頁、服務項目及案例分享。",
    image: "/images/website-collaboration/meishulin-home.webp",
    imageAlt: "美淑琳設計顧問網站首頁主視覺：山棲谷隱",
    url: "https://kitty840219-web.github.io/meishulin-website/",
  },
];

const DEMO_SITES = [
  {
    "slug": "architecture",
    "name": "客製化網頁設計",
    "brand": "AIFEILER STUDIO",
    "description": "建築・空間・生活｜以建築作品、品牌形象與空間故事構成的響應式網站。",
    "image": "/demo/web-design/assets/architecture-banner.svg",
    "url": "/demo/web-design/architecture/"
  },
  {
    "slug": "coffee",
    "name": "品牌形象網站",
    "brand": "MOON & BEAN",
    "description": "咖啡茶飲品牌｜深綠色系、產品故事與品牌風格展示。",
    "image": "/demo/web-design/assets/coffee-banner.svg",
    "url": "/demo/web-design/coffee/"
  },
  {
    "slug": "shop",
    "name": "商品型錄網站",
    "brand": "STILL GOODS",
    "description": "生活器物｜商品分類、價格展示與示範選物清單。",
    "image": "/demo/web-design/assets/shop-banner.svg",
    "url": "/demo/web-design/shop/"
  },
  {
    "slug": "wellness",
    "name": "預約服務網站",
    "brand": "LUMI WELLNESS",
    "description": "美容與芳療｜服務項目、日期與時段的預約體驗。",
    "image": "/demo/web-design/assets/wellness-banner.svg",
    "url": "/demo/web-design/wellness/"
  },
  {
    "slug": "portfolio",
    "name": "個人作品集網站",
    "brand": "MORI STUDIO",
    "description": "視覺與攝影｜作品分類及詳細介紹。",
    "image": "/images/website-collaboration/demo-portfolio.webp",
    "url": "/demo/web-design/portfolio/"
  },
  {
    "slug": "travel",
    "name": "互動式網站設計",
    "brand": "AIFEILER TRAVEL｜艾飛樂旅行社",
    "description": "旅行日誌｜路線挑選、景點介紹與互動展示。",
    "image": "/images/website-collaboration/demo-travel-cover-20270101.webp",
    "url": "/demo/web-design/travel/"
  },
  {
    "slug": "finance-hr",
    "name": "企業財會與人資管理系統網站設計",
    "brand": "AIFEILER ENTERPRISE｜艾飛樂企業系統",
    "description": "企業財會・人資・員工自助｜三種角色工作台、帳務及薪資試算、請假核准、銀行匯率與文件下載。僅為可操作的虛構資料示範。",
    "image": "/demo/web-design/finance-hr/banner.webp",
    "url": "/demo/web-design/finance-hr/"
  },
  {
    "slug": "freight",
    "name": "物流報關系統網站設計",
    "brand": "AIFEILER GLOBAL FREIGHT｜艾飛樂物流",
    "description": "國際海空運・報關物流｜企業前台、貨況追蹤、營運管理後台及 PDF／Excel 報關文件下載。僅為模擬操作示範。",
    "image": "/demo/web-design/freight/banner.svg",
    "url": "/demo/web-design/freight/"
  }
];

function DemoCard({ item }: { item: (typeof DEMO_SITES)[number] }) {
  return (<PortfolioPreview slug={item.slug} title={item.slug === "travel" ? `${item.brand} AND 艾飛樂自由行網站` : item.brand} category={item.name} url={asset(item.url)} related={item.slug === "travel" ? { slug: "travel-planner", title: "艾飛樂自由行旅遊規劃", url: asset("/travel-planner/") } : undefined}><article data-demo-card={item.slug} className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-paper/15 bg-night shadow-card ${["travel","freight","finance-hr"].includes(item.slug) ? "sm:col-span-2" : ""}`}>
              <button type="button" data-portfolio-trigger aria-label={`查看${item.name}示範畫面`} className="block w-full">
                <Image src={asset(item.image)} alt={item.slug === "travel" ? "艾飛樂旅行社精品旅行網站封面：極光、冰河湖與巴黎鐵塔" : item.slug === "finance-hr" ? "艾飛樂企業財會與人資管理系統原創作品橫幅" : `${item.brand} 實際網頁示範首頁`} width={960} height={item.slug === "travel" ? 640 : 540} className="h-auto w-full object-contain" sizes={["travel","freight","finance-hr"].includes(item.slug) ? "(max-width: 768px) 100vw, 720px" : "(max-width: 640px) 100vw, 360px"} />
              </button>
              <div className="flex flex-1 flex-col items-center px-5 py-5 text-center">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-light">網站參考模板作品</p>
                <h3 className="mt-2 font-serif text-xl font-bold text-paper">{item.name}</h3>
                <p className="mt-1 text-xs font-semibold tracking-wider text-paper/70">{item.brand}</p>
                <p className="mb-4 mt-3 text-sm leading-relaxed text-paper/75">{item.description}</p>
                <button type="button" data-portfolio-trigger aria-label={`開啟${item.name}作品介紹`} className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light">開啟作品介紹<span aria-hidden="true">↗</span></button>
              </div>
            </article></PortfolioPreview>);
}

export default function WebsiteCollaborationPage() {
  return (
    <div className="min-h-screen bg-night-dark">
      <section className="site-page-heading relative overflow-hidden bg-night-dark pb-6 pt-8 text-center">
        <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-3 flex items-center justify-center gap-2"><Star className="h-3 w-3 text-gold-light" /><p className="text-xs font-semibold tracking-[0.3em] text-gold-light sm:text-sm">COLLABORATIONS</p><Star className="h-3 w-3 text-gold-light" delay="1s" /></div>
          <h1 className="font-serif text-3xl font-bold text-paper sm:text-4xl">網站作品集</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-paper/70">從互動式網站、物流報關系統、企業財會與人資管理系統，到品牌官網、商品型錄、預約服務與個人作品集，依照不同需求，打造合適的網站體驗。</p>
        </div>
      </section>
      <section className="relative mx-auto grid w-full max-w-3xl gap-5 px-4 pb-8 sm:px-6" aria-label="互動式網站">
        <h2 data-interactive-heading className="text-center font-serif text-2xl font-bold text-paper sm:text-3xl">互動式網站</h2>
        <PortfolioPreview slug="new-year" title="艾飛樂送你一份2027新年驚喜" category="原創互動網站作品" url={asset("/new-year-2027/")}><article data-new-year-card className="overflow-hidden rounded-2xl border border-paper/15 bg-night shadow-card">
          <button data-portfolio-trigger type="button" className="block w-full" aria-label="開啟艾飛樂2027新年驚喜">
            <Image src={asset("/images/website-collaboration/new-year-2027-portfolio-banner.webp")} alt="艾飛樂新年驚喜的橫式作品集封面，台北101與歡樂新年插畫" width={1200} height={630} className="h-auto w-full object-contain" sizes="(max-width: 768px) 100vw, 720px" />
          </button>
          <div className="px-5 py-6 text-center sm:px-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">原創互動網站作品</p>
            <h2 className="mt-2 font-serif text-xl font-bold text-paper sm:text-2xl">艾飛樂送你一份2027新年驚喜</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/75">跨年倒數、台北101煙火與元旦曙光，搭配原創插畫角色及可署名分享的新年互動賀卡。</p>
            <button type="button" data-portfolio-trigger className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light">開啟作品介紹<span aria-hidden="true">↗</span></button>
          </div>
        </article></PortfolioPreview>
        <PortfolioPreview slug="forest" title="艾飛樂森林冒險" category="原創互動遊戲作品" url="https://www.aifeiler-design.com/forest-adventure/?game=1&share=2"><article data-forest-card className="overflow-hidden rounded-2xl border border-paper/15 bg-night shadow-card">
          <button type="button" data-portfolio-trigger className="block w-full" aria-label="開啟艾飛樂森林冒險">
            <Image src={asset("/images/forest-game/share-banner-v2.jpg")} alt="艾飛樂家族森林冒險遊戲官方分享主視覺" width={1200} height={630} className="h-auto w-full object-contain" sizes="(max-width: 768px) 100vw, 720px" />
          </button>
          <div className="px-5 py-6 text-center sm:px-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">原創互動遊戲作品</p>
            <h2 className="mt-2 font-serif text-xl font-bold text-paper sm:text-2xl">艾飛樂森林冒險</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/75">跟著小艾與家人探索紙藝森林，體驗相撲、森林冒險、五子棋、套圈圈等原創互動遊戲。目前開放第 0 至 7 關測試。</p>
            <button type="button" data-portfolio-trigger className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light">開啟作品介紹<span aria-hidden="true">↗</span></button>
          </div>
        </article></PortfolioPreview>
      </section>
      <section id="demo-websites" className="relative mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6" aria-label="網站設計作品集">
        <div className="grid gap-5 sm:grid-cols-2">
          {[...DEMO_SITES.filter(item => item.slug === "travel"), ...DEMO_SITES.filter(item => item.slug === "freight"), ...DEMO_SITES.filter(item => item.slug === "finance-hr"), ...DEMO_SITES.filter(item => !["travel","freight","finance-hr"].includes(item.slug))].map(item => <DemoCard key={item.slug} item={item} />)}
        </div>
      </section>
      <section className="relative mx-auto grid w-full max-w-3xl gap-5 px-4 pb-20 sm:px-6" aria-labelledby="enterprise-cases-heading">
        <div className="border-t border-paper/15 pt-7 text-center">
          <h2 id="enterprise-cases-heading" className="font-serif text-2xl font-bold text-paper sm:text-3xl">歷年企業合作網站作品集</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-paper/70">這裡收錄歷年為企業與公司設計的網站作品，依照公司的實際需求進行討論，規劃網站架構與功能，完成符合需求的網站。</p>
        </div>
        {CASES.map(item => (
          <PortfolioPreview key={item.url} slug={item.slug} title={item.previewTitle} category="歷年企業合作網站作品" url={item.url} caseStudy>
          <article data-enterprise-case className="overflow-hidden rounded-2xl border border-paper/15 bg-night shadow-card">
            <button type="button" data-portfolio-trigger className="block w-full" aria-label={`查看${item.name}作品介紹`}>
              <Image src={asset(item.image)} alt={item.imageAlt} width={1900} height={831} className="h-auto w-full object-contain" sizes="(max-width: 768px) 100vw, 720px" />
            </button>
            <div className="px-5 py-6 text-center sm:px-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">{item.category}</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-paper sm:text-2xl">{item.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{item.description}</p>
              <button type="button" data-portfolio-trigger aria-label={`開啟${item.name}作品介紹`} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light">開啟作品介紹<span aria-hidden="true">↗</span></button>
            </div>
          </article></PortfolioPreview>
        ))}
      </section>
    </div>
  );
}

