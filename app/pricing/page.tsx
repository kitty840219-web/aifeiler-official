import type { Metadata } from "next";
import { redirect } from "next/navigation";

const catalogUrl = "/works/catalog/";

export const metadata: Metadata = {
  title: "商品服務型錄｜艾飛樂",
  alternates: { canonical: catalogUrl },
  robots: { index: false, follow: true },
};

// Retain old published links while retiring the standalone rate card.
export default function PricingPage() {
  redirect(catalogUrl);
}
