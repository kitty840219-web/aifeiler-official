import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { SITE } from "@/lib/data/site";
import VisitorQuestion from "./VisitorQuestion";
export const metadata: Metadata = {
  title: `小艾 AI 問答 ｜ ${SITE.brand}`,
  description: "艾飛樂訪客問答，已核實的答案即時查詢；新問題由小艾查證並附上來源。",
};
export default function AskPage() {
  return <main className="min-h-screen bg-night-dark px-4 pb-24 pt-8 text-paper">
    <section className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold tracking-[0.25em] text-gold-light">AIFEILER · ASK XIAOAI</p>
      <Image src={asset("/images/services/pricing-guide-cutout.webp")} alt="小艾，草帽藍色雙辮的原創插畫角色" width={130} height={158} className="mx-auto my-4 h-32 w-auto object-contain" />
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">小艾 AI 問答</h1>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-paper/85">找商品、服務、網站功能或工具的使用方式？讓小艾陪你找到有來源的答案。</p>
      <VisitorQuestion />
    </section>
  </main>;
}
