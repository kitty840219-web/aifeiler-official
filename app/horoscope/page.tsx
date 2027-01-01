import type { Metadata } from "next";
import SoulLegacyRedirect from "@/components/SoulLegacyRedirect";
export const metadata: Metadata = { title: "星座運勢已移至心靈陪伴", robots: { index: false, follow: true }, alternates: { canonical: "/soul-companion/" } };
export default function Page() { return <SoulLegacyRedirect tab="zodiac" />; }
