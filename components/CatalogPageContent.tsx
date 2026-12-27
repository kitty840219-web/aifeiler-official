import Image from "next/image";
import Star from "@/components/Star";
import ProductCatalog from "@/components/ProductCatalog";
import { SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";

export default function CatalogPageContent() {
  return <div className="min-h-screen bg-night-dark">
    <section className="site-page-heading relative overflow-hidden bg-night-dark pb-6 pt-8 text-center">
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-3 flex items-center justify-center gap-2"><Star className="h-3 w-3 text-gold-light" /><p className="text-xs font-semibold tracking-[0.35em] text-gold-light sm:text-sm">CATALOG</p><Star className="h-3 w-3 text-gold-light" delay="1s" /></div>
        <h1 className="font-serif text-3xl font-bold text-paper sm:text-4xl">商品型錄</h1>
      </div>
      <div className="animate-glow-pulse relative mx-auto mt-4 h-40 w-40"><Image src={asset("/images/home/home-shop.webp")} alt="小艾與艾飛樂周邊商品" fill className="object-contain" sizes="160px" /></div>
      <div className="relative mt-4 overflow-hidden"><div className="animate-marquee flex w-max whitespace-nowrap">
        <span className="pr-16 font-serif text-lg text-paper sm:text-xl">「{SITE.tagline}，{SITE.taglineSub}。」</span>
        <span aria-hidden className="pr-16 font-serif text-lg text-paper sm:text-xl">「{SITE.tagline}，{SITE.taglineSub}。」</span>
      </div></div>
    </section>
    <section className="site-section relative overflow-hidden bg-night-dark pb-16 pt-4">
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[92rem] px-4"><ProductCatalog /></div>
    </section>
  </div>;
}
