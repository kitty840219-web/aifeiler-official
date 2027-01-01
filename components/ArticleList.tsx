"use client";

import NewBadge, { articleTime, categoryUpdates } from "@/components/NewBadge";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import type { Article } from "@/lib/data/articles";
import { asset } from "@/lib/basePath";
import { ARTICLE_THUMBNAILS } from "@/lib/data/imageThumbnails";
import { SITE } from "@/lib/data/site";

export default function ArticleList({ articles }: { articles: Article[] }) {
  const searchParams = useSearchParams();
  const [shareStatus, setShareStatus] = useState("");
  const [selected, setSelected] = useState<Article | null>(() => articles.find(article => article.id === searchParams.get("article")) ?? null);
  function openArticle(article: Article) {
    setShareStatus("");
    setSelected(article);
    const url = new URL(window.location.href);
    url.searchParams.set("article", article.id);
    window.history.replaceState(null, "", url);
  }
  function closeArticle() {
    setShareStatus("");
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

  async function shareArticle(article: Article) {
    const url = new URL("/works/", SITE.url);
    if (category !== "最新語錄") url.searchParams.set("category", category);
    url.searchParams.set("article", article.id);
    try {
      if (navigator.share) await navigator.share({ title: article.title, url: url.href });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url.href);
        setShareStatus("已複製正式文章連結");
      } else setShareStatus(url.href);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setShareStatus(url.href);
    }
  }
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
      <div className="editorial-list">
        <div className="site-article-filters editorial-filters" role="group" aria-label="文章分類">
          {categories.map((item) => (
            <button key={item} type="button" data-article-category={item} aria-label={item} aria-pressed={category === item}
              onClick={() => setCategory(item)}>
              {item === "全部文章" ? "全部" : item}<NewBadge time={updates[item]} />
            </button>
          ))}
        </div>
        {category === "系統維護" ? (
          <div className="editorial-list-body editorial-maintenance">
            <h2 className="editorial-section-title">系統維護</h2>
            {displayedArticles.map(a => (
              <button key={a.id} type="button" onClick={() => openArticle(a)} data-article-id={a.id}
                className="editorial-maintenance-row">
                <NewBadge time={articleTime(a)} /><time dateTime={a.date}>{a.date}</time>
                <span>{a.title.replace(/^\d{4}-\d{2}-\d{2}｜/, "")}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="editorial-list-body">
            <div className="editorial-article-grid" data-article-count={displayedArticles.length}>
              {displayedArticles.map((a, index) => (
                <div className={index === 0 ? "editorial-feature-slot" : "editorial-row-slot"} key={a.id}>
                  {index === 1 && <h2 className="editorial-section-title">近期文章</h2>}
                  <button type="button" onClick={() => openArticle(a)} data-article-id={a.id}
                    className={`article-case-card editorial-card ${index === 0 ? "editorial-feature" : "editorial-row"}`}>
                    {index === 0 && <span className="editorial-feature-label">最新精選</span>}
                    <div className="editorial-card-image">
                      {a.youtubeId ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`https://i.ytimg.com/vi/${a.youtubeId}/hqdefault.jpg`} alt={`${a.title}影片封面`} loading="lazy" className="editorial-video-thumb" />
                          <span className="editorial-play" aria-hidden="true">▶</span>
                        </>
                      ) : (a.heroImage || a.image) ? (
                        <Image src={asset(ARTICLE_THUMBNAILS[a.heroImage || a.image || ""] || a.heroImage || a.image || "")}
                          alt={`${a.title}主題插畫`} fill className="object-contain" sizes={index === 0 ? "(min-width: 768px) 420px, 42vw" : "(min-width: 768px) 320px, 26vw"} priority={index === 0} />
                      ) : null}
                    </div>
                    <div className="editorial-card-text">
                      <h3 className="editorial-card-title">{a.title}</h3>
                      <div className="editorial-card-meta">
                        <time dateTime={a.date}>{a.date.replaceAll("-", ".")}</time>
                        <span>{a.tag}</span><NewBadge time={articleTime(a)} />
                      </div>
                      <p className="editorial-card-excerpt">{a.excerpt}</p>
                      <span className="editorial-read">{a.youtubeId ? (a.tag === "最新MV" ? "觀看 MV" : "觀看短片") : "閱讀文章"}</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {displayedArticles.length === 0 && (
          <div className="editorial-empty">
            <p>{category === "最新短片" ? "最新短片即將更新" : `${category}即將更新`}</p>
            <p>{category === "最新短片" ? "新的影音創作將在這裡與你見面。" : "下一篇想留下的話，正在慢慢寫成圖與故事。"}</p>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="editorial-dialog-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 pt-8"
          onClick={closeArticle}
        >
          <div className="editorial-dialog-shell relative h-full max-h-[85svh] w-full max-w-[620px]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeArticle}
              aria-label="關閉文章"
              className="editorial-dialog-close absolute -right-2 -top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold shadow-soft"
            >
              ✕
            </button>
            <div role="dialog" aria-modal="true" aria-labelledby="article-dialog-title" data-article-dialog={selected.id} className="editorial-dialog flex h-full w-full flex-col overflow-y-auto rounded-[1.5rem] shadow-soft [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="article-dialog-meta editorial-dialog-meta mb-2 flex shrink-0 flex-col items-center gap-1.5">
                <NewBadge time={articleTime(selected)} />
                <span className="editorial-dialog-tag">{selected.tag}</span>
                <time dateTime={selected.publishedAt ?? selected.date} className="editorial-dialog-date tabular-nums">
                  {selected.publishedAt ? new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(new Date(selected.publishedAt)) : selected.date}
                </time>
              </div>
              <h2 id="article-dialog-title" className="article-dialog-title editorial-dialog-title">{selected.tag === "系統維護" ? selected.title.replace(/^\d{4}-\d{2}-\d{2}｜/, "") : selected.title}</h2>
              {selected.excerpt && selected.excerpt !== selected.body[0] && <p className="editorial-dialog-summary">{selected.excerpt}</p>}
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
              {(selected.heroImage || selected.image) && (
                <div className="editorial-detail-image relative mt-4 aspect-square w-full shrink-0 overflow-hidden rounded-2xl">
                  <Image src={asset(selected.heroImage || selected.image || "")} alt={`${selected.title}主題插畫`} fill className="object-contain" sizes="(min-width: 768px) 560px, 90vw" />
                </div>
              )}
              {selected.primaryLink && <Link href={selected.primaryLink.href} className="editorial-dialog-link">{selected.primaryLink.label}</Link>}
              {selected.galleryImages?.map((image) => (
                <div
                  key={image.src}
                  className={`editorial-detail-image relative mt-4 w-full shrink-0 overflow-hidden rounded-2xl ${
                    image.aspect === "portrait" ? "aspect-[3/4]" : image.aspect === "square" ? "aspect-square" : "aspect-[3/2]"
                  }`}
                >
                  <Image src={asset(image.src)} alt={image.alt} fill className="object-contain" sizes="(min-width: 768px) 560px, 90vw" />
                </div>
              ))}
              <div className="editorial-dialog-prose mt-4 whitespace-pre-line break-words">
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
                  className="editorial-dialog-link"
                >
                  {link.label}
                </Link>
              ))}
              <button type="button" className="editorial-dialog-share" onClick={() => void shareArticle(selected)}>分享文章</button>
              {shareStatus && <p className="editorial-share-status" role="status">{shareStatus}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
