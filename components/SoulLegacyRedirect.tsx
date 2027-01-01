"use client";

import { useEffect } from "react";
import { asset } from "@/lib/basePath";
export default function SoulLegacyRedirect({ tab }: { tab: "quote" | "zodiac" | "tarot" }) {
  const href = asset(`/soul-companion/?tab=${tab}`);
  useEffect(() => {
    const current = new URL(window.location.href);
    if (current.pathname.replace(/\/$/, "").endsWith("/shop") && current.hash === "#collaboration") {
      window.location.replace(asset("/website-collaboration/") + current.search);
      return;
    }
    const target = new URL(href, window.location.origin);
    current.searchParams.forEach((value, key) => { if (key !== "tab") target.searchParams.append(key, value); });
    target.hash = current.hash;
    window.location.replace(target.href);
  }, [href]);
  return <div className="mx-auto max-w-md p-8 text-center"><p>原本的功能已整合到心靈陪伴。</p><a href={href} className="mt-5 inline-block rounded-full bg-gold px-5 py-3 font-semibold text-night-dark">前往心靈陪伴</a></div>;
}
