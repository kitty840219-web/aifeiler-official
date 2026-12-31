"use client";

import { useEffect, useState } from "react";
import recent from "@/lib/data/recentContent.json";
import type { Article } from "@/lib/data/articles";

const day = 24 * 60 * 60 * 1000;
const pages: Record<string, number> = recent.pages;
const uploads: Record<string, number> = recent.articles;
const days: Record<string, number> = recent.days;
const products: Record<string, number> = (recent as {products?: Record<string, number>}).products || {};

export function productTime(ids: string[]) { return Math.max(0, ...ids.map(id => products[id] || 0)); }
export function pageTime(href: string) { return pages[href]; }

export function articleTime({ id, tag, date, publishedAt }: Article) {
  return tag === "系統維護" ? days[date] : publishedAt ? Date.parse(publishedAt) : uploads[id];
}

export function categoryUpdates(articles: Article[]) {
  const updates: Record<string, number> = {};
  for (const article of articles) {
    const { tag } = article;
    const maintenance = tag === "系統維護";
    const time = articleTime(article);
    if (!time) continue;
    updates[tag] = Math.max(updates[tag] || 0, time);
    if (!maintenance) updates["全部文章"] = Math.max(updates["全部文章"] || 0, time);
  }
  updates["商品型錄"] = pages["/works/?category=catalog"] || 0;
  return updates;
}

export default function NewBadge({ href, time }: { href?: string; time?: number }) {
  const start = href ? pages[href] : time;
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      const end = (start || 0) + day;
      setVisible(!!start && now >= start && now < end);
      if (start && now < end) {
        timer = window.setTimeout(refresh, Math.min(day, (now < start ? start : end) - now));
      }
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [start]);
  return visible ? <span className="new-badge" aria-hidden="true">New<span>✦</span></span> : null;
}
