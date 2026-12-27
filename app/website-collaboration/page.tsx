import type { Metadata } from "next";
import Image from "next/image";
import Star from "@/components/Star";
import { SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";

export const metadata: Metadata = {
  title: `品牌與網站合作案例 ｜ ${SITE.brand}`,
  description: "艾飛樂品牌與網站設計作品集、合作案例。",
};

const CASES = [
  {
    name: "美淑琳設計顧問有限公司",
    category: "網站架設作品",
    description: "CTDC 臺灣｜設計、工程與專案管理的品牌網站，包含品牌關於頁、服務項目及案例分享。",
    image: "/images/website-collaboration/meishulin-home.webp",
    imageAlt: "美淑琳設計顧問網站首頁主視覺：山棲谷隱",
    url: "https://kitty840219-web.github.io/meishulin-website/",
  },
];

export default function WebsiteCollaborationPage() {
  return (
    <div className="min-h-screen bg-night-dark">
      <section className="site-page-heading relative overflow-hidden bg-night-dark pb-6 pt-8 text-center">
        <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-3 flex items-center justify-center gap-2"><Star className="h-3 w-3 text-gold-light" /><p className="text-xs font-semibold tracking-[0.3em] text-gold-light sm:text-sm">COLLABORATIONS</p><Star className="h-3 w-3 text-gold-light" delay="1s" /></div>
          <h1 className="font-serif text-3xl font-bold text-paper sm:text-4xl">品牌與網站合作案例</h1>
          <p className="mt-3 text-sm leading-relaxed text-paper/70">合作案例・網站設計作品集</p>
        </div>
      </section>
      <section className="relative mx-auto grid w-full max-w-3xl gap-5 px-4 pb-20 sm:px-6" aria-label="品牌與網站合作案例">
        {CASES.map(item => (
          <article key={item.url} className="overflow-hidden rounded-2xl border border-paper/15 bg-night shadow-card">
            <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`查看${item.name}網站`}>
              <Image src={asset(item.image)} alt={item.imageAlt} width={1900} height={831} className="h-auto w-full object-contain" sizes="(max-width: 768px) 100vw, 720px" />
            </a>
            <div className="px-5 py-6 text-center sm:px-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-light">{item.category}</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-paper sm:text-2xl">{item.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{item.description}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light">前往作品網站<span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
