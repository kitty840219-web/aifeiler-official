import type { Metadata } from "next";
import SoulCompanion from "./SoulCompanion";
import { SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import "./soul-companion.css";

export const metadata: Metadata = {
  title: `心靈陪伴｜每日一句・星座運勢・塔羅占卜 ｜ ${SITE.brand}`,
  description: "留一點時間給自己：每日中英文語錄、十二星座運勢與塔羅占卜，在艾飛樂的心靈陪伴探索日常。",
  alternates: { canonical: "/soul-companion/" },
};

export default function SoulCompanionPage() {
  return <><link rel="stylesheet" href={asset("/fonts/soul/rounded.css")} precedence="default" /><SoulCompanion /></>;
}
