import Image from "next/image";
import { asset } from "@/lib/basePath";

/** Shared brand ending, from the owner-approved original story page. */
export default function BrandClosing({ className }: { className: string }) {
  return (
    <section className={className} data-brand-closing aria-label="艾飛樂品牌結尾">
      <div>
        <h2 className="closing-heading"><span>讓你的故事，</span><span>也有自己的光。</span></h2>
        <p>從一段文字、一個角色，到想像中的品牌，我們一起把它做成有溫度的作品。</p>
        <div className="actions">
          <a className="primary" href="/website-collaboration/" target="_blank" rel="noopener">查看網站與合作作品</a>
          <a className="outline" href="https://line.me/R/ti/p/@153yhemn" target="_blank" rel="noopener">洽談合作</a>
        </div>
      </div>
      <Image src={asset("/images/brand/story-outro-new.webp")} width={1536} height={1024} unoptimized alt="全新艾飛樂風格紙藝插畫：小艾與藍鳥飛向晨光" />
    </section>
  );
}
