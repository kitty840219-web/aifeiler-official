"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { advanceShuffleTrack, newShuffleCheckpoint, normalizeShuffleCheckpoint, selectShuffleTrack, type ShuffleCheckpoint } from "@/lib/musicQueue";

const PLAYLIST_IDS = [
  "2MH3zN3VCn4",
  "0OHbgy9fxE0",
  "oJJOO3oDEho",
  "vBNxKI8N85Q",
  "8N9fq_Rw3CE",
  "XfL0qZiWDJQ",
];
const DEFAULT_VOLUME = 8;
const VOLUME_KEY = "aifeiler.music.volume.v2";
const INTENT_KEY = "aifeiler.music.intent.v1";
const CHECKPOINT_KEY = "aifeiler.music.checkpoint.v1";
type Checkpoint = ShuffleCheckpoint;
const defaultCheckpoint: Checkpoint = newShuffleCheckpoint(PLAYLIST_IDS);
let memoryIntent = true;
let memoryCheckpoint = defaultCheckpoint;

function validCheckpoint(value: unknown): Checkpoint {
  return normalizeShuffleCheckpoint(PLAYLIST_IDS, value);
}

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy?: () => void;
  setVolume: (v: number) => void;
  loadVideoById: (video: { videoId: string; startSeconds: number }) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getVideoData: () => { video_id?: string };
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement,
        opts: {
          videoId: string;
          width?: number | string;
          height?: number | string;
          playerVars: Record<string, number | string>;
          events: {
            onReady: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { target: YTPlayer; data: number }) => void;
            onAutoplayBlocked?: () => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type Track = { title: string; author: string };

function BackgroundMusicInner() {
  const searchParams = useSearchParams();
  const embedded = searchParams.get("embed") === "1";
  const [playing, setPlaying] = useState(false);
  const [requested, setRequested] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [showVolume, setShowVolume] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showMv, setShowMv] = useState(false);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const playerRef = useRef<YTPlayer | null>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const intentRef = useRef(true);
  const readyRef = useRef(false);
  const needsGesture = useRef(true);
  const actualPlaying = useRef(false);
  const articleSuspended = useRef(false);
  const selectedRef = useRef<Checkpoint>(defaultCheckpoint);
  const observedVideoRef = useRef<string | null>(null);
  const pendingTrack = useRef(false);
  const [mvIndex, setMvIndex] = useState(0);

  const saveCheckpoint = useCallback((checkpoint: Checkpoint) => {
    const next = validCheckpoint(checkpoint);
    selectedRef.current = next;
    memoryCheckpoint = next;
    try { window.sessionStorage.setItem(CHECKPOINT_KEY, JSON.stringify(next)); } catch { /* preserve in-memory checkpoint */ }
  }, []);

  const captureCheckpoint = useCallback((player = playerRef.current) => {
    const selected = selectedRef.current;
    if (!player || !readyRef.current || pendingTrack.current || observedVideoRef.current !== selected.videoId) return;
    try {
      // Do not replace a saved position with the old/not-yet-loaded video or
      // the initial zero during a new player's setup.
      if (player.getVideoData().video_id !== selected.videoId) return;
      const seconds = player.getCurrentTime();
      if (Number.isFinite(seconds) && seconds >= 0) saveCheckpoint({ ...selected, seconds });
    } catch { /* player may be unloaded; keep the last checkpoint */ }
  }, [saveCheckpoint]);

  const rememberIntent = useCallback((enabled: boolean) => {
    intentRef.current = enabled;
    memoryIntent = enabled;
    try { window.sessionStorage.setItem(INTENT_KEY, enabled ? "on" : "off"); } catch { /* in-memory choice remains */ }
  }, []);

  const attemptPlayback = useCallback((player = playerRef.current) => {
    if (!player || !readyRef.current || !intentRef.current || articleSuspended.current || document.hidden || document.querySelector("[data-aifeiler-article-media]")) return;
    needsGesture.current = true;
    try {
      if (pendingTrack.current) {
        const selected = selectedRef.current;
        pendingTrack.current = false;
        observedVideoRef.current = null;
        try {
          player.loadVideoById({ videoId: selected.videoId, startSeconds: selected.seconds });
        } catch { pendingTrack.current = true; }
      } else {
        player.playVideo();
      }
    } catch { /* the visible control remains available to retry */ }
  }, []);

  useEffect(() => {
    if (embedded) return;
    let active = true;
    try {
      const saved = window.localStorage.getItem(VOLUME_KEY);
      if (saved) {
        const v = Math.min(100, Math.max(0, parseInt(saved, 10)));
        if (!isNaN(v)) {
          volumeRef.current = v;
          queueMicrotask(() => { if (active) setVolume(v); });
        }
      }
    } catch { /* volume storage unavailable */ }
    try { const remembered = window.sessionStorage.getItem(INTENT_KEY); intentRef.current = remembered === null ? memoryIntent : remembered !== "off"; } catch { intentRef.current = memoryIntent; }
    let checkpoint = memoryCheckpoint;
    try {
      const stored = window.sessionStorage.getItem(CHECKPOINT_KEY);
      if (stored !== null) {
        try { checkpoint = validCheckpoint(JSON.parse(stored)); }
        catch { checkpoint = defaultCheckpoint; }
      }
    } catch { /* storage denied; preserve in-memory choice on SPA remount */ }
    saveCheckpoint(checkpoint);
    queueMicrotask(() => { if (active) setCurrentIndex(PLAYLIST_IDS.indexOf(checkpoint.videoId)); });
    articleSuspended.current = Boolean(document.querySelector("[data-aifeiler-article-media]"));
    if (intentRef.current) queueMicrotask(() => { if (active) setRequested(true); });
    return () => { active = false; };
  }, [embedded, saveCheckpoint]);

  useEffect(() => {
    if (embedded || !showPlaylist) return;
    let cancelled = false;
    Promise.all(
      PLAYLIST_IDS.map((id) =>
        fetch(`https://noembed.com/embed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      )
    ).then((results) => {
      if (cancelled) return;
      setTracks(
        results.map((data, i) => ({
          title: data && typeof data.title === "string" ? data.title : `曲目 ${i + 1}`,
          author: data && typeof data.author_name === "string" ? data.author_name : "",
        }))
      );
    });
    return () => { cancelled = true; };
  }, [embedded, showPlaylist]);

  useEffect(() => {
    if (embedded || !requested) return;
    let disposed = false;
    const host = mountRef.current;
    if (!host) return;
    const previous = window.onYouTubeIframeAPIReady;
    function createPlayer() {
      if (disposed || playerRef.current || !host || !window.YT?.Player) return;
      // The iframe API replaces its child mount; React owns only this stable host.
      const node = document.createElement("div");
      host.replaceChildren(node);
      const initial = selectedRef.current;
      pendingTrack.current = false;
      observedVideoRef.current = null;
      // One media item at a time: our persisted shuffle queue, not the provider, selects the next item.
      playerRef.current = new window.YT.Player(node, {
        videoId: initial.videoId,
        width: 1,
        height: 1,
        playerVars: { autoplay: 0, controls: 0, playsinline: 1, loop: 0, start: Math.floor(initial.seconds) },
        events: {
          onReady: (e) => {
            if (disposed) return;
            readyRef.current = true;
            e.target.setVolume(volumeRef.current);
            // The start parameter is the initial fallback; seek to the saved
            // fractional position when possible, without overriding a newer selection.
            if (intentRef.current && !pendingTrack.current && initial.videoId === selectedRef.current.videoId && initial.seconds > 0) {
              try { e.target.seekTo(initial.seconds, true); } catch { /* the player start parameter remains */ }
            }
            attemptPlayback(e.target);
          },
          onStateChange: (e) => {
            if (disposed) return;
            if (e.data === 0) {
              // Advance only an observed, genuinely ended item. A stale
              // event during a manual switch must not skip another item.
              const current = selectedRef.current;
              if (pendingTrack.current || observedVideoRef.current !== current.videoId) return;
              try { if (e.target.getVideoData().video_id !== current.videoId) return; } catch { return; }
              observedVideoRef.current = null;
              actualPlaying.current = false;
              setPlaying(false);
              if (!intentRef.current) {
                saveCheckpoint({ ...current, seconds: 0 });
                return;
              }
              const next = advanceShuffleTrack(PLAYLIST_IDS, current);
              saveCheckpoint(next);
              setCurrentIndex(PLAYLIST_IDS.indexOf(next.videoId));
              pendingTrack.current = true;
              // attemptPlayback respects the owner’s stop intent,
              // article-media exclusivity, document visibility and browser
              // autoplay controls. The next item remains queued if paused.
              attemptPlayback(e.target);
              return;
            }
            if (e.data === 1) {
              if (!intentRef.current || articleSuspended.current || document.querySelector("[data-aifeiler-article-media]")) {
                e.target.pauseVideo();
                actualPlaying.current = false;
                setPlaying(false);
                return;
              }
              // Observe a real PLAYING event for this exact selected video
              // before reading its time. Ignore a stale event from the old track.
              try {
                if (e.target.getVideoData().video_id !== selectedRef.current.videoId) return;
                observedVideoRef.current = selectedRef.current.videoId;
              } catch { /* position remains the last saved value */ }
              actualPlaying.current = true;
              needsGesture.current = false;
              setPlaying(true);
            } else {
              actualPlaying.current = false;
              setPlaying(false);
              if (e.data === 3) needsGesture.current = false; // buffering, not blocked
              if (e.data === -1 || e.data === 5 || e.data === 2) needsGesture.current = true;
            }
          },
          onAutoplayBlocked: () => {
            if (disposed) return;
            needsGesture.current = true;
            actualPlaying.current = false;
            setPlaying(false);
          },
          onError: () => {
            if (disposed) return;
            needsGesture.current = false;
            actualPlaying.current = false;
            setPlaying(false);
          },
        },
      });
    }
    const apiReady = () => {
      previous?.();
      createPlayer();
    };
    let tag: HTMLScriptElement | null = null;
    const apiError = () => {
      if (disposed) return;
      tag?.remove();
      needsGesture.current = false;
      setRequested(false); // explicit play can retry loading the API
    };
    if (window.YT?.Player) createPlayer();
    else {
      window.onYouTubeIframeAPIReady = apiReady;
      tag = document.getElementById("youtube-iframe-api") as HTMLScriptElement | null;
      if (!tag) {
        tag = document.createElement("script");
        tag.id = "youtube-iframe-api";
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        tag.addEventListener("error", apiError);
        document.body.appendChild(tag);
      } else tag.addEventListener("error", apiError);
    }
    return () => {
      captureCheckpoint();
      disposed = true;
      readyRef.current = false;
      actualPlaying.current = false;
      needsGesture.current = true;
      tag?.removeEventListener("error", apiError);
      if (window.onYouTubeIframeAPIReady === apiReady) window.onYouTubeIframeAPIReady = previous;
      try { playerRef.current?.pauseVideo(); playerRef.current?.destroy?.(); } catch { /* player may be unloading */ }
      playerRef.current = null;
      observedVideoRef.current = null;
      host.replaceChildren();
    };
  }, [embedded, requested, attemptPlayback, captureCheckpoint, saveCheckpoint]);

  useEffect(() => {
    if (embedded) return;
    const activate = (event: Event) => {
      if (!event.isTrusted || !intentRef.current || !needsGesture.current || actualPlaying.current || articleSuspended.current) return;
      if (event.target instanceof Element && event.target.closest("[data-music-control]")) return;
      attemptPlayback();
    };
    const articleMedia = (event: Event) => {
      const open = (event as CustomEvent<boolean>).detail;
      articleSuspended.current = open;
      if (open) {
        captureCheckpoint();
        playerRef.current?.pauseVideo();
      } else if (intentRef.current) {
        // React removes the independent iframe before resuming.
        queueMicrotask(() => attemptPlayback());
      }
    };
    const leave = () => { captureCheckpoint(); actualPlaying.current = false; playerRef.current?.pauseVideo(); };
    const restore = () => { if (intentRef.current && !actualPlaying.current) attemptPlayback(); };
    const visibility = () => { if (document.hidden) captureCheckpoint(); else if (pendingTrack.current) attemptPlayback(); };
    // Periodic checkpoints also survive a tab/browser that lacks pagehide.
    const timer = window.setInterval(() => { if (actualPlaying.current) captureCheckpoint(); }, 2000);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("click", activate);
    document.addEventListener("keydown", activate);
    window.addEventListener("aifeiler-article-media-change", articleMedia);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("click", activate);
      document.removeEventListener("keydown", activate);
      window.removeEventListener("aifeiler-article-media-change", articleMedia);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", restore);
    };
  }, [embedded, attemptPlayback, captureCheckpoint]);

  if (embedded) return null;

  function stopMusic() {
    captureCheckpoint();
    rememberIntent(false);
    needsGesture.current = false;
    try { playerRef.current?.pauseVideo(); } catch { /* still initializing */ }
  }

  function handleVolumeChange(v: number) {
    setVolume(v);
    volumeRef.current = v;
    try { playerRef.current?.setVolume(v); } catch { /* set on ready */ }
    try { window.localStorage.setItem(VOLUME_KEY, String(v)); } catch { /* storage unavailable */ }
  }

  function handleListenTrack(index: number) {
    const videoId = PLAYLIST_IDS[index];
    if (!videoId) return;
    if (videoId !== selectedRef.current.videoId) {
      saveCheckpoint(selectShuffleTrack(PLAYLIST_IDS, selectedRef.current, videoId));
      observedVideoRef.current = null;
      pendingTrack.current = true;
    }
    rememberIntent(true);
    setRequested(true);
    setCurrentIndex(index);
    setShowMv(false);
    setShowPlaylist(false);
    attemptPlayback();
  }

  function handleWatchTrack(index: number) {
    // Explicitly watching a separate MV stops background music. Closing the
    // MV does not override that choice.
    stopMusic();
    setMvIndex(index);
    setShowPlaylist(true);
    setShowMv(true);
  }

  return (
    <>
      <div ref={mountRef} data-background-music className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden />

      {showPlaylist && (
        <div data-music-control className="site-music-playlist absolute right-0 top-[calc(100%+10px)] z-50 max-h-[78vh] w-80 overflow-y-auto rounded-2xl border border-gold/30 bg-night p-2 shadow-soft [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-96">
          <div className="flex items-center justify-between px-2 py-1.5">
            <span className="text-xs font-semibold text-gold-light">播放清單</span>
            <button
              type="button"
              onClick={() => { setShowMv(false); setShowPlaylist(false); }}
              aria-label="關閉播放清單"
              className="flex h-6 w-6 items-center justify-center rounded-full text-paper/60 hover:text-paper"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {PLAYLIST_IDS.map((id, i) => {
              const isActive = i === currentIndex;
              const track = tracks[i];
              return (
                <li key={id}>
                  <div
                    className={`rounded-xl p-2 transition ${
                      isActive ? "bg-gold/15" : "hover:bg-night-light"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-night-light">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`} alt="" className="h-full w-full object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                        className={`block truncate text-xs font-semibold ${isActive ? "text-gold-light" : "text-paper"}`}
                        >{track?.title ?? `曲目 ${i + 1}`}</span>
                        {track?.author && <span className="block truncate text-[10px] text-paper/50">{track.author}</span>}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => handleListenTrack(i)} className="rounded-full border border-gold/35 px-3 py-1.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-night-dark">♫ 只聽歌曲</button>
                      <button type="button" onClick={() => handleWatchTrack(i)} className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-night-dark transition hover:bg-gold-light">▶ 觀看 MV</button>
                    </div>
                    {i === mvIndex && showMv && (
                      <div className="mt-3 overflow-hidden rounded-xl border border-gold/30 bg-black">
                        <div className="flex items-center justify-between bg-night-light px-3 py-2">
                          <span className="truncate pr-2 text-xs font-semibold text-paper">正在播放 MV</span>
                          <button type="button" onClick={() => setShowMv(false)} className="shrink-0 rounded-full border border-gold/40 px-2.5 py-1 text-[10px] font-bold text-gold-light" aria-label="收起 MV">收起 MV ×</button>
                        </div>
                        <div className="aspect-video w-full">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                            title={track?.title ?? `艾飛樂動畫 MV ${i + 1}`}
                            className="h-full w-full"
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {showVolume && (
        <div data-music-control className="absolute right-0 top-[calc(100%+10px)] z-50 flex h-28 w-8 flex-col items-center gap-2 rounded-full border border-gold/30 bg-night py-3 shadow-soft">
          <div className="flex h-20 w-8 shrink-0 items-center justify-center">
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="調整音量"
              className="h-2 w-20 shrink-0 -rotate-90 cursor-pointer accent-gold"
            />
          </div>
          <span className="text-[10px] font-semibold text-gold-light">{volume}</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setRequested(true);
          setShowMv(false);
          setShowPlaylist((v) => !v);
          setShowVolume(false);
        }}
        data-music-control
        aria-label={showPlaylist ? "關閉播放清單" : "選擇歌曲"}
        aria-expanded={showPlaylist}
        className="flex h-9 w-8 items-center justify-center transition hover:bg-night-light"
      >
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden>
            <path
              d="M4 6h11M4 12h11M4 18h6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="19" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M21.5 16V7l-3 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="h-5 w-px bg-gold/20" aria-hidden />
        <button
          type="button"
          onClick={() => {
            setShowVolume((v) => !v);
            setShowMv(false);
            setShowPlaylist(false);
          }}
          data-music-control
        aria-label={showVolume ? "關閉音量調整" : "調整音量"}
          aria-expanded={showVolume}
          className="flex h-9 w-8 items-center justify-center transition hover:bg-night-light"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden>
            <path d="M4 7h10M4 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16" cy="7" r="2" fill="currentColor" />
            <circle cx="12" cy="17" r="2" fill="currentColor" />
            <path d="M18 7h2M14 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <span className="h-5 w-px bg-gold/20" aria-hidden />
        <button
          type="button"
          onClick={() => {
            setShowMv(false);
            if (playing) stopMusic();
            else {
              rememberIntent(true);
              needsGesture.current = true;
              setRequested(true);
              attemptPlayback();
            }
          }}
          data-music-control
          aria-label={playing ? "關閉背景音樂" : "播放背景音樂"}
          aria-pressed={playing}
          className="flex h-9 w-9 items-center justify-center rounded-r-full transition hover:bg-night-light"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden>
              <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
              <path d="M16 8l4 8M20 8l-4 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden>
              <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
              <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
    </>
  );
}

export default function BackgroundMusic() {
  return (
    <Suspense fallback={null}>
      <BackgroundMusicInner />
    </Suspense>
  );
}
