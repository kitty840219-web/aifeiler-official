import type { Metadata } from "next";
import CatalogPageContent from "@/components/CatalogPageContent";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = { title: `商品型錄 ｜ ${SITE.brand}`, description: "艾飛樂原創插畫周邊商品型錄。" };

export default function CatalogPage() {
  return <CatalogPageContent />;
}
