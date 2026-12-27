"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { usePathname } from "next/navigation";
import { LINKS, SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";

const slides = [
  { src: "/images/home/fireworks.webp", video: "/images/home/fireworks.mp4", alt: "在煙火之前" },
  { src: "/images/home/home-slide-01.webp", alt: "小艾在雨後車站迎接晨光" },
  { src: "/images/home/home-slide-02.webp", alt: "小艾沿著海岸公路欣賞夕陽" },
  { src: "/images/home/home-slide-03.webp", alt: "小艾漫步在抽象紙藝花園" },
  { src: "/images/home/home-slide-04.webp", alt: "小艾探索童話棋盤花園" },
  { src: "/images/home/home-slide-05.webp", alt: "小艾走過手作拼貼的山間小徑" },
  { src: "/images/home/home-slide-06.webp", alt: "小艾在暖陽圖書館閱讀" },
  { src: "/images/home/home-slide-07.webp", alt: "小艾在海岸花田眺望遠方" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-current stroke-[1.9]">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.55" cy="6.65" r="1" className="fill-current stroke-none" />
    </svg>
  );
}

function IntroVideo({ src, poster, muted, onMute }: { src: string; poster: string; muted: boolean; onMute: (value: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [audible, setAudible] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let disposed = false;
    const gestures = new AbortController();

    function enableSound(event: Event) {
      if (!video || (event.target instanceof Element && event.target.closest("button, a"))) return;
      video.muted = false;
      void video.play().then(() => gestures.abort()).catch(() => {
        if (!disposed) video.muted = true;
      });
    }

    video.muted = muted;
    video.play().catch(() => {
      if (disposed || muted) return;
      video.muted = true;
      void video.play().catch(() => {});
      for (const type of ["click", "touchend", "keydown"]) {
        document.addEventListener(type, enableSound, { signal: gestures.signal });
      }
    });
    return () => {
      disposed = true;
      gestures.abort();
    };
  }, [muted]);

  useEffect(() => {
    const video = ref.current;
    return () => video?.pause();
  }, []);

  function syncSound() {
    const video = ref.current;
    setAudible(!!video && !video.muted && !video.paused);
  }

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    video.muted = audible;
    if (video.paused) void video.play().catch(syncSound);
    onMute(video.muted);
  }

  return (
    <>
      <video
        ref={ref}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        poster={poster}
        src={src}
        playsInline
        loop
        onPlaying={syncSound}
        onPause={syncSound}
        onVolumeChange={syncSound}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={audible ? "關閉影片原聲" : "開啟影片原聲"}
        className="absolute right-4 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/35 text-white backdrop-blur-sm"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9h4l5-4v14l-5-4H3z" />
          <path d={audible ? "M16 9q3 3 0 6M19 6q6 6 0 12" : "m16 10 5 5m0-5-5 5"} />
        </svg>
      </button>
    </>
  );
}

export default function EntryGate() {
  const pathname = usePathname();
  return pathname === "/" ? <HomeCarousel /> : null;
}

function HomeCarousel() {
  const [muted, setMuted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const nextSlide = (activeSlide + 1) % slides.length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, activeSlide === 0 ? 61000 : 6200);
    return () => window.clearTimeout(timer);
  }, [activeSlide]);

  return (
    <section
      className="fixed inset-0 z-50 overflow-hidden bg-[#5d554e] text-white"
      style={{ backgroundImage: `url(${asset("/images/home/fireworks.webp")})`, backgroundPosition: "center", backgroundSize: "cover" }}
    >
      {slides.map((slide, index) => {
        // Only keep the current and next background in memory. Loading every
        // full-screen image at once made mobile visitors wait on a 17 MB burst.
        if (index !== activeSlide && index !== nextSlide) return null;
        if (slide.video) {
          if (index !== activeSlide) return null;
          return <IntroVideo muted={muted} onMute={setMuted} key={slide.src} poster={asset(slide.src)} src={asset(slide.video)} />;
        }
        return (
          <Image
            key={slide.src}
            src={asset(slide.src)}
            alt={slide.alt}
            fill
            loading="eager"
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-700 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}
      <div className="absolute inset-0 bg-[#17142e]/25" aria-hidden />
      <div className="absolute inset-y-0 left-1/2 w-[min(81vw,24rem)] -translate-x-1/2 border-x border-white/25 bg-[#27213b]/45 shadow-[0_0_48px_rgba(12,9,27,0.28)] backdrop-blur-[2px]" aria-hidden />

      <div className="site-entry-hero relative mx-auto flex min-h-[100svh] w-[min(81vw,24rem)] flex-col items-center justify-center px-6 text-center sm:px-9">
        <p className="text-xs font-bold tracking-[0.42em] text-[#f2d49f]">{SITE.brandEn.toUpperCase()}</p>
        <h1 className="mt-4 font-serif text-4xl font-black tracking-[0.16em] text-[#fffaf0] drop-shadow-[0_3px_14px_rgba(21,16,36,0.75)] sm:text-5xl">艾飛樂</h1>
        <p className="mt-3 text-sm font-medium tracking-[0.24em] text-white/85">數位文創個人工作室</p>
        <div className="my-7 h-px w-12 bg-[#f1d299]" />
        <p className="font-serif text-lg font-semibold leading-loose text-[#fffaf0] drop-shadow-[0_2px_10px_rgba(21,16,36,0.8)]">
          {SITE.tagline}
          <br />
          {SITE.taglineSub}
        </p>

        <Link
          href="/story"
          className="mt-6 inline-flex min-w-52 items-center justify-center rounded-full bg-[#5d554e]/95 px-7 py-4 text-base font-bold tracking-[0.2em] text-white shadow-[0_8px_20px_rgba(12,9,27,0.32)] transition hover:-translate-y-0.5 hover:bg-[#756a60]"
        >
          瞭解更多
        </Link>

        <nav aria-label="艾飛樂社群連結" className="mt-6 flex w-full items-center justify-center gap-2 sm:gap-3">
          <a
            href="https://www.facebook.com/profile.php?id=100093979488257"
            target="_blank"
            rel="noreferrer"
            aria-label="前往艾飛樂 Facebook"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/85 font-sans text-[1.75rem] font-black leading-none text-[#655c57] shadow-[0_4px_14px_rgba(12,9,27,0.25)] transition hover:-translate-y-1 hover:bg-white"
          >
            f
          </a>
          <a
            href={LINKS.lineOA}
            target="_blank"
            rel="noreferrer"
            aria-label="加入艾飛樂官方 LINE"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/85 font-sans text-[0.62rem] font-black tracking-tight text-[#655c57] shadow-[0_4px_14px_rgba(12,9,27,0.25)] transition hover:-translate-y-1 hover:bg-white"
          >
            LINE
          </a>
          <a
            href={LINKS.instagramQuotes}
            target="_blank"
            rel="noreferrer"
            aria-label="前往艾飛樂 Instagram"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/85 text-[#655c57] shadow-[0_4px_14px_rgba(12,9,27,0.25)] transition hover:-translate-y-1 hover:bg-white"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://youtube.com/@aibi_0219?si=cSxh5-MVScyvL9Th"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="前往艾飛樂 YouTube"
            className="grid h-11 w-11 shrink-0 shrink-0 place-items-center rounded-full bg-white/85 text-[#655c57] shadow-[0_4px_14px_rgba(12,9,27,0.25)] transition hover:-translate-y-1 hover:bg-white"
          >
            <SocialIcon type="youtube" className="h-7 w-7" />
          </a>
          <a
            href={LINKS.dcard}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="前往艾飛樂 Dcard"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/85 font-sans text-2xl font-bold text-[#655c57] shadow-[0_4px_14px_rgba(12,9,27,0.25)] transition hover:-translate-y-1 hover:bg-white"
          >
            <span aria-hidden="true">D</span>
          </a>
        </nav>

        <div className="absolute bottom-9 flex gap-2" aria-label="背景輪播進度">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              onClick={() => setActiveSlide(index)}
              aria-label={`顯示第 ${index + 1} 張首頁背景`}
              className={`h-1.5 rounded-full transition-all ${
                index === activeSlide ? "w-8 bg-[#f3d69e]" : "w-1.5 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
