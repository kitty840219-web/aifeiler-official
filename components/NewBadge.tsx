"use client";

import { useEffect, useState } from "react";
import recent from "@/lib/data/recentContent.json";
import type { Article } from "@/lib/data/articles";

const week = 7 * 24 * 60 * 60 * 1000;
const pages: Record<string, number> = recent.pages;
const uploads: Record<string, number> = recent.articles;
const days: Record<string, number> = recent.days;

export function categoryUpdates(articles: Article[]) {
  const updates: Record<string, number> = {};
  for (const { id, tag, date } of articles) {
    const maintenance = tag === "系統維護";
    const time = maintenance ? days[date] : uploads[id];
    if (!time) continue;
    updates[tag] = Math.max(updates[tag] || 0, time);
    if (!maintenance) updates["全部文章"] = Math.max(updates["全部文章"] || 0, time);
  }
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
      const end = (start || 0) + week;
      setVisible(!!start && now >= start && now < end);
      if (start && now < end) {
        timer = window.setTimeout(refresh, Math.min(week, (now < start ? start : end) - now));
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
