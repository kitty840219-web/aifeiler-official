import Image from "next/image";
import ProductCatalog from "@/components/ProductCatalog";
import { asset } from "@/lib/basePath";
import styles from "./CatalogPageContent.module.css";

const catalogAnnouncement = [
  "2026/12/31–2027/2/28｜期間限定主題商品陸續上架中，歡迎選購。",
  "也提供客製化印刷服務。",
  "更多商品及客製資訊，歡迎洽詢官方 LINE：@153yhemn。",
];

export default function CatalogPageContent() {
  return <div className={`${styles.page} min-h-screen bg-night-dark`} data-catalog-page>
    <section className={styles.top} aria-labelledby="catalog-hero-title">
      <div data-catalog-masthead className={styles.masthead}>
        <div data-catalog-hero-copy className={styles.copy}>
          <p data-catalog-kicker className={styles.kicker}>CATALOG</p>
          <h1 id="catalog-hero-title">商品型錄</h1>
          <p data-catalog-subtitle className={styles.subtitle}>艾飛樂原創插畫周邊商品型錄。</p>
        </div>
        <Image src={asset("/images/home/home-shop.webp")} alt="小艾與艾飛樂周邊商品" width={929} height={1000} data-catalog-hero-art className={styles.art} sizes="(max-width: 767px) 41vw, 180px" priority />
      </div>
      <div className="catalog-announcement relative mt-4 overflow-hidden">
        <div className="catalog-announcement-track animate-marquee flex w-max whitespace-nowrap">
          {[0, 1].map(copy => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="catalog-announcement-copy flex shrink-0 gap-8 pr-16 font-serif text-lg sm:text-xl">
              {catalogAnnouncement.map((line, index) => <span key={line} className={`catalog-announcement-segment-${index + 1}`}>{line}</span>)}
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className={`${styles.list} site-section relative overflow-hidden bg-night-dark pb-16 pt-4`} data-catalog-list-section>
      <div className="bg-stars pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[92rem] px-4"><ProductCatalog /></div>
    </section>
  </div>;
}
