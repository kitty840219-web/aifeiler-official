import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import ArticleList from "@/components/ArticleList";
import WorksCatalogMode from "@/components/WorksCatalogMode";
import { ARTICLES } from "@/lib/data/articles";
import maintenanceArticles from "@/lib/data/systemMaintenance.json";
import { SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import "./article-editorial.css";

export const metadata: Metadata = { title: `最新文章 ｜ ${SITE.brand}`, description: "艾飛樂最新文章與語錄創作。" };

export default function WorksPage() {
  return <Suspense fallback={null}><WorksCatalogMode><div className="article-editorial">
    <section className="editorial-masthead" aria-labelledby="editorial-heading">
      <div className="editorial-hero-copy">
        <p className="editorial-kicker">AIFEILER · JOURNAL</p>
        <h1 id="editorial-heading">最新文章</h1>
        <p className="editorial-subtitle">把生活裡的溫柔，寫成故事。</p>
      </div>
      <Image src={asset("/images/articles/latest-articles-cutout.webp")} alt="小艾坐著書寫最新文章" width={667} height={1000} className="editorial-hero-art" priority />
    </section>
    <section className="editorial-article-section">
      <Suspense fallback={null}><ArticleList articles={[...ARTICLES, ...maintenanceArticles]} /></Suspense>
    </section>
  </div></WorksCatalogMode></Suspense>;
}
