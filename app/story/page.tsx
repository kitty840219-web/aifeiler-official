import type { Metadata } from "next";
import { SITE } from "@/lib/data/site";
import BrandStoryEditorial from "./BrandStoryEditorial";

export const metadata: Metadata = {
  title: `品牌故事與關於作者 ｜ ${SITE.brand}`,
  description: "從一個人的塗塗畫畫，到艾飛樂語錄——閱讀品牌故事，認識作者 Ivy 與她的創作歷程。",
};

export default function StoryPage() { return <BrandStoryEditorial/>; }
