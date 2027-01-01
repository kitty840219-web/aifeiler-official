"use client";

import NewBadge, { articleTime, categoryUpdates } from "@/components/NewBadge";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import type { Article } from "@/lib/data/articles";
import TagChip from "@/components/TagChip";
import { asset } from "@/lib/basePath";
import { ARTICLE_THUMBNAILS } from "@/lib/data/imageThumbnails";

export default function ArticleList({ articles }: { articles: Article[] }) {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<Article | null>(() => articles.find(article => article.id === searchParams.get("article")) ?? null);
  function openArticle(article: Article) {
    setSelected(article);
    const url = new URL(window.location.href);
    url.searchParams.set("article", article.id);
    window.history.replaceState(null, "", url);
  }
  function closeArticle() {
    setSelected(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("article");
    window.history.replaceState(null, "", url);
  }
  const preferredCategories = ["最新活動", "最新語錄", "最新短片", "最新MV", "工具小幫手", "服務資訊", "系統維護"];
  const updates = categoryUpdates(articles);
  const articleTags = Array.from(new Set(articles.map((article) => article.tag)));
  const categories = [
    "全部文章",
    ...preferredCategories.filter((tag) => tag === "最新短片" || articleTags.includes(tag)),
    ...articleTags.filter((tag) => tag !== "商品型錄" && !preferredCategories.includes(tag)),
  ];
  const routeCategory = searchParams.get("category");
  const category = routeCategory === "maintenance" ? "系統維護" : routeCategory && categories.includes(routeCategory) ? routeCategory : "最新語錄";
  function setCategory(item: string) {
    const url = new URL(window.location.href);
    if (item === "最新語錄") url.searchParams.delete("category");
    else url.searchParams.set("category", item);
    window.history.replaceState(null, "", url);
  }
  const newestFirst = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const displayedArticles = category === "全部文章"
    ? newestFirst.filter((article) => article.tag !== "系統維護")
    : newestFirst.filter((article) => article.tag === category);

  const articleVideoOpen = Boolean(selected?.youtubeId);
  useEffect(() => {
    if (!articleVideoOpen) return;
    window.dispatchEvent(new CustomEvent("aifeiler-article-media-change", { detail: true }));
    return () => { window.dispatchEvent(new CustomEvent("aifeiler-article-media-change", { detail: false })); };
  }, [articleVideoOpen]);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="mx-auto max-w-[92rem] px-4">
        <div className="site-article-filters mb-9 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-5 py-2.5 text-sm font-bold tracking-wide transition sm:px-7 sm:text-base ${
                category === item
                  ? "border-paper-dark bg-paper-dark text-night-dark shadow-soft"
                  : "border-paper/35 bg-white/10 text-paper hover:border-paper/70 hover:bg-white/20"
              }`}
            >
              <NewBadge time={updates[item]} />
              {item}
            </button>
          ))}
        </div>

        {category === "系統維護" && <h2 className="mb-4 text-center font-serif text-xl font-bold text-paper">系統維護</h2>}
        <div className={category === "系統維護" ? "mx-auto max-w-5xl divide-y divide-[#b9adc6] border-y border-[#b9adc6]" : "article-case-grid"}>
        {displayedArticles.map((a, index) => a.tag === "系統維護" ? (
          <button
            key={a.id}
            type="button"
            onClick={() => openArticle(a)}
            className="maintenance-title-row block w-full px-2 py-4 text-center text-[#2b2a5c] transition hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514368] sm:px-4"
            style={{ gridColumn: "1 / -1" }}
          >
            <h3 className="font-serif font-semibold leading-relaxed" style={{ fontSize: "15px" }}><NewBadge time={articleTime(a)} /><time dateTime={a.date} className="whitespace-nowrap">{a.date}</time>{" ｜ "}{a.title.replace(/^\d{4}-\d{2}-\d{2}｜/, "")}</h3>
          </button>
        ) : (
          <button
            key={a.id}
            type="button"
            onClick={() => openArticle(a)}
            data-article-id={a.id}
            className="article-case-card group self-start bg-white text-center transition hover:-translate-y-1"
          >
            <div className="article-case-image relative overflow-hidden bg-paper">
              {a.youtubeId ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${a.youtubeId}/hqdefault.jpg`} alt={`${a.title}影片封面`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span aria-hidden="true" className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-xl text-[#2b2a5c] shadow">▶</span></span>
                </>
              ) : (a.heroImage || a.image) ? (
                <Image
                  src={asset(ARTICLE_THUMBNAILS[a.heroImage || a.image || ""] || a.heroImage || a.image || "")}
                  alt={`${a.title}主題插畫`}
                  fill
                  className="object-contain transition duration-500"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority={index < 2}
                />
              ) : null}
            </div>
            <div className="article-case-info">
              <div className="article-case-meta flex items-center gap-3 text-xs text-[#514d70]">
                <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
                  <span className="article-case-author">{a.tag === "系統維護" ? "艾飛樂系統更新" : "艾飛樂創作分享"}</span>
                  <time dateTime={a.date} className="whitespace-nowrap">{a.date}</time>
                  <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
                    <NewBadge time={articleTime(a)} />
                    <span className="article-case-tag rounded-full px-3 py-1.5 text-xs font-bold">{a.tag}</span>
                  </span>
                </div>
              </div>
              <h3 className="article-case-title font-serif font-bold text-[#2b2a5c]">{a.title}</h3>
              <p className="article-case-excerpt mt-3 line-clamp-2 text-sm leading-relaxed text-[#403d61]">{a.excerpt}</p>
              <p className="article-case-read-more text-sm font-bold text-gold-dark">{a.youtubeId ? (a.tag === "最新MV" ? "觀看 MV →" : "觀看短片 →") : "閱讀全文 →"}</p>
            </div>
          </button>
        ))}
        </div>
        {displayedArticles.length === 0 && (
          <div className="rounded-[2rem] border border-gold/20 bg-white/65 px-6 py-14 text-center text-paper shadow-card">
            <p className="font-serif text-2xl font-bold">{category === "最新短片" ? "最新短片即將更新" : `${category}即將更新`}</p>
            <p className="mt-3 text-sm text-paper/65">{category === "最新短片" ? "新的影音創作將在這裡與你見面。" : "下一篇想留下的話，正在慢慢寫成圖與故事。"}</p>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 pt-8"
          onClick={closeArticle}
        >
          <div className="relative h-full max-h-[85svh] w-full max-w-[430px]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeArticle}
              aria-label="關閉文章"
              className="absolute -right-2 -top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-xl font-bold text-night-dark shadow-soft transition hover:bg-gold-light"
            >
              ✕
            </button>
            <div role="dialog" aria-modal="true" aria-labelledby="article-dialog-title" data-article-dialog={selected.id} className="flex h-full w-full flex-col overflow-y-auto rounded-[1.5rem] border border-gold/30 bg-white p-6 text-[#2b2a5c] shadow-soft [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="article-dialog-meta mb-2 flex shrink-0 flex-col items-center gap-1.5">
                <NewBadge time={articleTime(selected)} />
                <TagChip tone="gold">{selected.tag}</TagChip>
                <time dateTime={selected.publishedAt ?? selected.date} className="text-xs tabular-nums text-[#514d70]">
                  {selected.publishedAt ? new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(new Date(selected.publishedAt)) : selected.date}
                </time>
              </div>
              <h2 id="article-dialog-title" className="article-dialog-title font-serif font-bold text-[#2b2a5c]">{selected.tag === "系統維護" ? selected.title.replace(/^\d{4}-\d{2}-\d{2}｜/, "") : selected.title}</h2>
              {selected.youtubeId && (
                <div className="relative mx-auto mt-4 aspect-[9/16] w-full max-w-[320px] shrink-0 overflow-hidden rounded-2xl bg-black">
                  <iframe
                    data-aifeiler-article-media
                    title={selected.title}
                    src={`https://www.youtube.com/embed/${selected.youtubeId}?playsinline=1`}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
              {selected.heroImage && (
                <div className="relative mt-4 aspect-square w-full shrink-0 overflow-hidden rounded-2xl border border-gold/20 bg-white">
                  <Image src={asset(selected.heroImage)} alt={`${selected.title}主題插畫`} fill className="object-contain" sizes="398px" />
                </div>
              )}
              {selected.primaryLink && <Link href={selected.primaryLink.href} className="mt-4 block shrink-0 rounded-full bg-gold px-4 py-3 text-center text-sm font-semibold text-night-dark transition hover:bg-gold-light">{selected.primaryLink.label}</Link>}
              {selected.galleryImages?.map((image) => (
                <div
                  key={image.src}
                  className={`relative mt-4 w-full shrink-0 overflow-hidden rounded-2xl border border-gold/20 bg-white ${
                    image.aspect === "portrait" ? "aspect-[3/4]" : image.aspect === "square" ? "aspect-square" : "aspect-[3/2]"
                  }`}
                >
                  <Image src={asset(image.src)} alt={image.alt} fill className="object-contain" sizes="398px" />
                </div>
              ))}
              <div className="site-prose mt-4 space-y-4 whitespace-pre-line break-words text-sm leading-7 text-[#403d61]">
                {selected.tag === "系統維護" ? (
                  <>
                    <p className="text-left">{selected.body[0]}</p>
                    <ol className="list-decimal space-y-4 pl-6 text-left">
                      {selected.body.slice(1).map((item, i) => <li key={i} className="pl-1">{item}</li>)}
                    </ol>
                  </>
                ) : selected.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {[...(selected.link ? [selected.link] : []), ...(selected.links ?? [])].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mt-6 block rounded-full bg-gold px-4 py-3 text-center text-sm font-semibold text-night-dark transition hover:bg-gold-light"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
