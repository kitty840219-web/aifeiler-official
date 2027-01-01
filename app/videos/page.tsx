import type { Metadata } from "next";
import { redirect } from "next/navigation";

const articleUrl = "/works/?category=%E6%9C%80%E6%96%B0%E7%9F%AD%E7%89%87";

export const metadata: Metadata = {
  title: "最新短片｜艾飛樂",
  alternates: { canonical: articleUrl },
  robots: { index: false, follow: true },
};

// Keep old shared links working without publishing the standalone videos page.
export default function VideosPage() {
  redirect(articleUrl);
}
