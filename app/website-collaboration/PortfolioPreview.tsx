"use client";

import { useId, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { asset } from "@/lib/basePath";

type Screen = { title: string; description: string; src: string; width: number; height: number };
type Gallery = { tagline: string; features: string[]; screens: Screen[]; steps: string[] };

export default function PortfolioPreview({ slug, title, category, url, children, caseStudy = false, related }: {
  slug: string; title: string; category: string; url: string; children: ReactNode; caseStudy?: boolean; related?: { slug: string; title: string; url: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const previousOverflow = useRef("");
  const lockedScroll = useRef(false);
  const headingId = useId();
  const [gallery, setGallery] = useState<Gallery | null>(null);
  const [error, setError] = useState(false);
  const [relatedGallery, setRelatedGallery] = useState<Gallery | null>(null);
  const [relatedError, setRelatedError] = useState(false);
  const [relatedSelected, setRelatedSelected] = useState(false);
  async function loadRelatedGallery() {
    if (!related) return;
    setRelatedError(false);
    try {
      const res = await fetch(asset(`/images/website-collaboration/galleries/${related.slug}.json`));
      if (!res.ok) throw new Error("related gallery unavailable");
      const data: Gallery = await res.json();
      if (!Array.isArray(data.screens) || !data.screens.length) throw new Error("related gallery empty");
      setRelatedGallery(data);
    } catch { setRelatedError(true); }
  }
  async function loadGallery() {
    setError(false);
    try {
      const res = await fetch(asset(`/images/website-collaboration/galleries/${slug}.json`));
      if (!res.ok) throw new Error("gallery unavailable");
      const data: Gallery = await res.json();
      if (!Array.isArray(data.screens) || !data.screens.length) throw new Error("gallery empty");
      setGallery(data);
    } catch {
      setError(true);
    }
  }
  function open(e: MouseEvent<HTMLDivElement>) {
    const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-portfolio-trigger]") : null;
    if (!target || !dialog.current || dialog.current.open) return;
    trigger.current = target;
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockedScroll.current = true;
    setRelatedSelected(false);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    if (!gallery) void loadGallery();
    if (related && !relatedGallery) void loadRelatedGallery();
  }
  function close() {
    dialog.current?.close();
    restore();
  }
  function restore() {
    if (!lockedScroll.current) return;
    lockedScroll.current = false;
    document.body.style.overflow = previousOverflow.current;
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <div className="contents" onClick={open}>
      {children}
      <dialog
        ref={dialog}
        data-portfolio-preview={slug}
        aria-labelledby={headingId}
        onClose={restore}
        onCancel={e => { e.preventDefault(); close(); }}
        onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } }}
        className="m-auto max-h-[calc(100dvh_-_1.5rem)] w-[calc(100%_-_1rem)] max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-[#bd9c66] bg-[#142339] p-0 text-[#f5eddb] shadow-2xl backdrop:bg-black/75 sm:max-h-[calc(100dvh_-_3rem)]"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#bd9c66]/30 bg-[#142339] px-5 py-4 sm:px-8">
          <div className="min-w-0"><p className="text-[10px] font-bold tracking-[0.2em] text-[#d6bd8e]">AIFEILER · DESIGN PORTFOLIO</p>
          <h2 id={headingId} className="mt-1 font-serif text-lg font-bold leading-snug sm:text-2xl">{title}</h2></div>
          <button type="button" onClick={close} aria-label="關閉作品介紹" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#d6bd8e]/60 bg-[#1d314a] text-3xl leading-none text-[#f5eddb] hover:bg-[#354965] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e0c894]">×</button>
        </header>
        <div className="px-5 pb-8 pt-5 sm:px-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-[#d6bd8e]">{category}</p>
          {gallery ? <>
            {caseStudy && <h3 className="mb-2 mt-2 font-serif text-xl font-semibold">製作背景</h3>}
            <p className="text-[15px] leading-7 text-[#eee3cf] sm:text-base">{gallery.tagline}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={caseStudy ? "網站內容" : "網站功能"}>{gallery.features.map(f => <li key={f} className="rounded-full border border-[#d6bd8e]/35 px-3 py-1.5 text-xs text-[#e6cd9f]">{f}</li>)}</ul>
            {related && <div data-related-switch role="group" aria-label="旅行網站作品切換" className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
              <button type="button" data-agency-tab aria-pressed={!relatedSelected} onClick={() => setRelatedSelected(false)} className={`min-h-11 min-w-0 rounded-xl border px-2 py-3 text-center text-sm font-semibold leading-snug transition sm:px-4 ${!relatedSelected ? "border-[#d6bd8e] bg-[#d6bd8e] text-[#142339]" : "border-[#d6bd8e]/45 bg-[#1d314a] text-[#f5eddb] hover:border-[#d6bd8e]"}`}>艾飛樂旅行社</button>
              <button type="button" data-planner-tab aria-pressed={relatedSelected} onClick={() => { setRelatedSelected(true); if (!relatedGallery && !relatedError) void loadRelatedGallery(); }} className={`min-h-11 min-w-0 rounded-xl border px-2 py-3 text-center text-sm font-semibold leading-snug transition sm:px-4 ${relatedSelected ? "border-[#d6bd8e] bg-[#d6bd8e] text-[#142339]" : "border-[#d6bd8e]/45 bg-[#1d314a] text-[#f5eddb] hover:border-[#d6bd8e]"}`}>艾飛樂自由行網站</button>
            </div>}
            {!relatedSelected && <>
              <div className="mb-4 mt-8 border-t border-[#d6bd8e]/30 pt-6"><p className="text-[10px] tracking-[0.24em] text-[#d6bd8e]">DESIGN IN DETAIL</p><h3 className="mt-1 font-serif text-xl font-semibold">網站畫面與設計介紹</h3></div>
            <div className="space-y-7">{gallery.screens.map((screen,i) => (
              <figure key={screen.title} data-preview-screen className="overflow-hidden rounded-xl border border-[#d6bd8e]/20 bg-[#1b2d43]">
                <div className="flex items-center justify-center bg-[#0d192a] p-2 sm:p-3">
                  {/* Actual site screenshots or approved banner, embedded in the static gallery JSON. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={screen.src} alt={screen.title} width={screen.width} height={screen.height} loading={i===0?"eager":"lazy"} decoding="async" className="max-h-[760px] w-full object-contain" />
                </div>
                <figcaption className="px-4 py-4 sm:px-5"><p className="mb-1 text-xs font-bold tracking-wider text-[#d6bd8e]">畫面 {String(i+1).padStart(2,"0")}</p><h4 className="font-serif text-lg font-bold">{screen.title}</h4><p className="mt-2 text-sm leading-6 text-[#eadfc9]">{screen.description}</p></figcaption>
              </figure>
            ))}</div>
            <section className="mt-8 rounded-xl border border-[#d6bd8e]/25 bg-[#0f1c30] p-5"><p className="text-[10px] tracking-[0.24em] text-[#d6bd8e]">{caseStudy ? "DESIGN PROCESS" : "HOW TO USE"}</p><h3 className="mt-1 font-serif text-xl font-semibold">{caseStudy ? "設計與建置過程" : "如何操作"}</h3><ol className="mt-4 space-y-3">{gallery.steps.map((s,i)=><li className="flex items-start gap-3 text-sm leading-6" key={s}><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#d6bd8e] font-bold text-[#142339]">{i+1}</span><span>{s}</span></li>)}</ol></section>
            </>}
          </> : error ? <div role="alert" className="py-12 text-center"><p>介紹載入失敗，請重試。</p><button type="button" onClick={loadGallery} className="mt-3 underline">重新載入</button></div> : <p role="status" className="py-12 text-center text-[#e6cd9f]">正在載入作品介紹⋯</p>}
          {related && relatedSelected && <section data-related-portfolio-intro className="mt-8 border-t border-[#d6bd8e]/30 pt-6">
            <div className="mb-4 text-center"><p className="text-[10px] font-bold tracking-[0.24em] text-[#d6bd8e]">AIFEILER · TRAVEL PLANNER</p><h3 className="mt-2 font-serif text-2xl font-bold leading-snug sm:text-3xl">{related.title}</h3></div>
            {relatedGallery ? <>
              <p className="text-[15px] leading-7 text-[#eee3cf] sm:text-base">{relatedGallery.tagline}</p>
              <ul aria-label="自由行網站功能" className="mt-4 flex flex-wrap gap-2">{relatedGallery.features.map(f => <li key={f} className="rounded-full border border-[#d6bd8e]/35 px-3 py-1.5 text-xs text-[#e6cd9f]">{f}</li>)}</ul>
              <div className="mb-4 mt-7"><p className="text-[10px] tracking-[0.24em] text-[#d6bd8e]">DESIGN IN DETAIL</p><h4 className="mt-1 font-serif text-xl font-semibold">自由行網站畫面與設計介紹</h4></div>
              <div className="space-y-6">{relatedGallery.screens.map((screen,i) => (
                <figure key={screen.title} data-related-preview-screen className="overflow-hidden rounded-xl border border-[#d6bd8e]/20 bg-[#1b2d43]">
                  <div className="flex items-center justify-center bg-[#0d192a] p-2 sm:p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={screen.src} alt={screen.title} width={screen.width} height={screen.height} loading="lazy" decoding="async" className="max-h-[760px] w-full object-contain" />
                  </div>
                  <figcaption className="px-4 py-4 sm:px-5"><p className="mb-1 text-xs font-bold tracking-wider text-[#d6bd8e]">自由行畫面 {String(i+1).padStart(2,"0")}</p><h5 className="font-serif text-lg font-bold">{screen.title}</h5><p className="mt-2 text-sm leading-6 text-[#eadfc9]">{screen.description}</p></figcaption>
                </figure>
              ))}</div>
              <section className="mt-7 rounded-xl border border-[#d6bd8e]/25 bg-[#0f1c30] p-5"><p className="text-[10px] tracking-[0.24em] text-[#d6bd8e]">HOW TO USE</p><h4 className="mt-1 font-serif text-xl font-semibold">自由行如何操作</h4><ol className="mt-4 space-y-3">{relatedGallery.steps.map((step,i)=><li className="flex items-start gap-3 text-sm leading-6" key={step}><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#d6bd8e] font-bold text-[#142339]">{i+1}</span><span>{step}</span></li>)}</ol></section>
            </> : relatedError ? <div role="alert" className="py-8 text-center"><p>自由行介紹載入失敗，請重試。</p><button type="button" onClick={loadRelatedGallery} className="mt-3 underline">重新載入</button></div> : <p role="status" className="py-8 text-center text-[#e6cd9f]">正在載入自由行介紹⋯</p>}
          </section>}
          <div className="mt-8 border-t border-[#d6bd8e]/30 pt-7 text-center">
            <p className="mb-4 text-sm text-[#e6d9be]">{caseStudy ? "歡迎瀏覽正式企業形象網站。" : "歡迎親自體驗完整網站與互動功能。"}</p>
            {related ? <div className="grid grid-cols-2 gap-2 sm:mx-auto sm:max-w-xl sm:gap-4">
              <a data-preview-visit href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-1 rounded-full bg-[#d6bd8e] px-2 py-3 text-center text-xs font-bold leading-snug text-[#142339] hover:bg-[#f0dabb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-5 sm:text-sm">前往作品網站 <span aria-hidden="true">↗</span></a>
              <a data-related-preview-visit href={related.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-1 rounded-full border border-[#d6bd8e] bg-[#1d314a] px-2 py-3 text-center text-xs font-bold leading-snug text-[#f5eddb] hover:bg-[#354965] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-5 sm:text-sm">前往作品集網站二 <span aria-hidden="true">↗</span></a>
            </div> : <a data-preview-visit href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d6bd8e] px-8 py-3 font-bold text-[#142339] hover:bg-[#f0dabb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">前往作品網站 <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
      </dialog>
    </div>
  );
}
