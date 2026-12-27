import type { Metadata } from "next";
import Image from "next/image";
import Star from "@/components/Star";
import StoryReader from "@/components/StoryReader";
import AboutAuthorSection from "@/components/AboutAuthorSection";
import SectionHeading from "@/components/SectionHeading";
import PortfolioMiniReader from "@/components/PortfolioMiniReader";
import { SITE } from "@/lib/data/site";
import { CHAPTERS } from "@/lib/data/story";
import { asset } from "@/lib/basePath";

export const metadata: Metadata = {
  title: `品牌故事與關於作者 ｜ ${SITE.brand}`,
  description: "從一個人的塗塗畫畫，到艾飛樂語錄——閱讀品牌故事，認識作者 Ivy 與她的創作歷程。",
};

export default function StoryPage() {
  return (
    <div>
      <section className="site-page-heading relative overflow-hidden bg-night-dark pb-2 pt-16 text-center">
        <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Star className="h-3 w-3 text-gold-light" />
            <p className="text-xs font-semibold tracking-[0.35em] text-gold-light sm:text-sm">OUR STORY</p>
            <Star className="h-3 w-3 text-gold-light" delay="1s" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-paper sm:text-4xl">艾飛樂的故事</h1>
          <p className="mt-2 text-sm text-paper/80 sm:text-base">一段用插畫與文字，寫給每個黑夜的旅程</p>
        </div>
      </section>

      {/* character card */}
      <section className="site-section relative overflow-hidden bg-night-dark px-4 pb-2 pt-6 text-center sm:px-6">
        <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-gold/40 bg-paper shadow-soft sm:h-48 sm:w-48">
            <Image src={asset("/images/brand/profile.webp")} alt="艾飛樂創作者 Ivy" fill className="object-cover" sizes="192px" priority />
          </div>
        </div>
      </section>

      <section id="story-portfolio" aria-label="個人作品集專題介紹" className="site-section story-portfolio-section relative scroll-mt-28 bg-night-dark px-5 pb-8 pt-5 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <hr className="site-divider" />
          <SectionHeading eyebrow="PORTFOLIO" title="個人作品集專題介紹" center />
          <PortfolioMiniReader />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href="https://aifeiler0219.my.canva.site/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gold/25 bg-night-light/20 p-5 text-left transition hover:border-gold/70">
              <p className="text-xs font-bold tracking-wider text-gold-light">PORTFOLIO</p>
              <h3 className="mt-2 font-serif text-xl font-bold text-paper">完整個人作品集 ↗</h3>
              <p className="mt-2 text-sm text-paper/75">插畫、社群視覺、平面設計與影音創作。</p>
            </a>
            <a href="https://popupasia.com/product/ipaifeiler/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gold/25 bg-night-light/20 p-5 text-left transition hover:border-gold/70">
              <p className="text-xs font-bold tracking-wider text-gold-light">FEATURED · 2023</p>
              <h3 className="mt-2 font-serif text-xl font-bold text-paper">星塵下的你 ↗</h3>
              <p className="mt-2 text-sm text-paper/75">亞洲手創展 × Mossery 手帳封面插畫與創作者專訪。</p>
            </a>
          </div>
          <hr aria-label="作品集與品牌故事分隔線" className="site-divider" />
        </div>
      </section>

      {/* paginated dialogue reader */}
      <section className="site-section story-playback-section relative overflow-hidden bg-night-dark pb-16 pt-2">
        <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative">
          <StoryReader chapters={CHAPTERS} finishHref="/story#about-author" />
        </div>
      </section>

      <AboutAuthorSection />
    </div>
  );
}
