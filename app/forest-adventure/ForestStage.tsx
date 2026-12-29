"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";

const GAME_URL = "https://www.aifeiler-design.com/forest-adventure/?game=1&share=2";
const SHARE_TEXT = "一起來玩艾飛樂的森林冒險！";
const LINE_URL = "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(GAME_URL);
const FACEBOOK_URL = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(GAME_URL);

export default function ForestStage({ src }: { src: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const shareButtonRef = useRef<HTMLButtonElement>(null);
  const sharePanelRef = useRef<HTMLDivElement>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [standalone, setStandalone] = useState(false);
  const nativeActive = useRef(false);
  const [expanded, setExpanded] = useState(false);

  // Static export: detect the direct game link without remounting the iframe.
  useLayoutEffect(() => {
    let syncFrame = 0;
    if (new URLSearchParams(window.location.search).get("game") === "1") {
      document.documentElement.dataset.forestShareView = "true";
      // The pre-paint marker already supplies fullscreen layout. Sync the
      // controls in the next frame without a cascading effect render.
      syncFrame = window.requestAnimationFrame(() => {
        setStandalone(true);
        setExpanded(true);
      });
    }
    return () => {
      if (syncFrame) window.cancelAnimationFrame(syncFrame);
      delete document.documentElement.dataset.forestShareView;
    };
  }, []);

  const closeShare = useCallback(() => {
    setShareOpen(false);
    setShareStatus("");
    shareButtonRef.current?.focus({ preventScroll: true });
  }, []);

  const copyGameUrl = async (forInstagram = false) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(GAME_URL);
      setShareStatus(forInstagram ? "連結已複製，請開啟 Instagram 限時動態並貼上連結貼紙。" : "遊戲連結已複製！");
    } catch {
      setShareStatus("請長按下方網址複製" + (forInstagram ? "，再貼到 Instagram 限時動態的連結貼紙。" : "。"));
      const input = sharePanelRef.current?.querySelector<HTMLInputElement>("input");
      input?.focus({ preventScroll: true });
      input?.select();
    }
  };

  const nativeShare = async (forInstagram = false) => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "艾飛樂森林冒險", text: SHARE_TEXT, url: GAME_URL });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyGameUrl(forInstagram);
  };

  useEffect(() => {
    if (!shareOpen) return;
    const panel = sharePanelRef.current;
    panel?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !panel?.contains(event.target) && !shareButtonRef.current?.contains(event.target)) closeShare();
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeShare();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keydown, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", keydown, true);
    };
  }, [shareOpen, closeShare]);

  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;
    music.volume = 0.55;
    const leave = () => music.pause();
    window.addEventListener("pagehide", leave);
    return () => { window.removeEventListener("pagehide", leave); leave(); };
  }, []);
  const exit = useCallback(async () => {
    if (document.fullscreenElement === stageRef.current) {
      try {
        await document.exitFullscreen();
      } catch {
        // The browser may exit fullscreen on its own; the change event also restores layout.
      }
    }
    nativeActive.current = false;
    if (standalone) {
      // Restore normal website chrome in place; preserve game and audio nodes.
      const url = new URL(window.location.href);
      url.searchParams.delete("game");
      url.searchParams.delete("share");
      window.history.replaceState(window.history.state, "", url);
      delete document.documentElement.dataset.forestShareView;
      setStandalone(false);
    }
    setShareOpen(false);
    setShareStatus("");
    setExpanded(false);
    buttonRef.current?.focus({ preventScroll: true });
  }, [standalone]);

  const toggle = useCallback(async () => {
    if (expanded) {
      await exit();
      return;
    }
    const stage = stageRef.current;
    if (!stage) return;
    // Apply the in-page fullscreen fallback immediately. iPhone Safari may
    // lack (or reject) element fullscreen even though the same layout works.
    setExpanded(true);
    if (document.fullscreenEnabled && typeof stage.requestFullscreen === "function") {
      try {
        await stage.requestFullscreen();
        nativeActive.current = document.fullscreenElement === stage;
      } catch {
        nativeActive.current = false;
      }
    }
  }, [expanded, exit]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (document.fullscreenElement === stageRef.current) {
        nativeActive.current = true;
        setExpanded(true);
      } else if (nativeActive.current) {
        nativeActive.current = false;
        setExpanded(false);
        buttonRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && shareOpen) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeShare();
      } else if (event.key === "Escape" && !document.fullscreenElement) {
        event.preventDefault();
        event.stopImmediatePropagation();
        void exit();
      }
    };
    const frame = iframeRef.current;
    let frameDocument: Document | null = null;
    const bindFrameEscape = () => {
      frameDocument?.removeEventListener("keydown", onEscape, true);
      frameDocument = frame?.contentDocument ?? null;
      frameDocument?.addEventListener("keydown", onEscape, true);
    };
    document.addEventListener("keydown", onEscape, true);
    frame?.addEventListener("load", bindFrameEscape);
    // Rebind on the second-level navigation without touching its content.
    bindFrameEscape();
    return () => {
      document.removeEventListener("keydown", onEscape, true);
      frame?.removeEventListener("load", bindFrameEscape);
      frameDocument?.removeEventListener("keydown", onEscape, true);
    };
  }, [expanded, exit, shareOpen, closeShare]);

  return (
    <div ref={stageRef} className="forest-stage" data-expanded={expanded} data-standalone={standalone}>
      <audio ref={musicRef} id="forest-adventure-music" src={asset("/forest-game/roles/music/before-fireworks-quiet-fade.m4a")} preload="metadata" loop aria-hidden="true" />
      <iframe ref={iframeRef} title="小艾的森林冒險・第零至第六關" src={src} allow="autoplay" allowFullScreen />
      <div className="forest-stage-toolbar">
        <button ref={shareButtonRef} type="button" className="forest-expand-button forest-share-button"
          aria-expanded={shareOpen} aria-controls={shareOpen ? "forest-share-panel" : undefined} aria-label="分享森林冒險" title="分享森林冒險"
          onClick={() => { setShareStatus(""); setShareOpen((open) => !open); }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 15V3m-4 4 4-4 4 4M8 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-3" />
          </svg>
          <span>分享</span>
        </button>
        {shareOpen && (
          <div ref={sharePanelRef} id="forest-share-panel" role="region" aria-label="分享森林冒險選項" className="forest-share-panel">
            <div className="forest-share-heading"><strong>分享森林冒險</strong><button type="button" onClick={closeShare} aria-label="關閉分享選項">×</button></div>
            <p>朋友開啟連結就能直接玩遊戲。</p>
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer">LINE 分享給朋友</a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook 分享</a>
            <button type="button" onClick={() => void nativeShare(true)}>Instagram 限時動態</button>
            <p className="forest-share-hint">若分享選單沒有 Instagram，請複製連結後貼到限時動態的連結貼紙。</p>
            <button type="button" onClick={() => void nativeShare()}>其他 App／手機分享</button>
            <button type="button" onClick={() => void copyGameUrl()}>複製遊戲連結</button>
            <input readOnly aria-label="遊戲分享網址" value={GAME_URL} onFocus={(event) => event.currentTarget.select()} />
            <p role="status" aria-live="polite">{shareStatus}</p>
          </div>
        )}
        <button
          ref={buttonRef}
          type="button"
          className="forest-expand-button"
          aria-label={expanded ? "退出全螢幕" : "展開全螢幕"}
          title={expanded ? "退出全螢幕" : "展開全螢幕"}
          aria-pressed={expanded}
          onClick={toggle}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {expanded ? (
              <path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5" />
            ) : (
              <path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" />
            )}
          </svg>
          {expanded && <span>退出全螢幕</span>}
        </button>
      </div>
    </div>
  );
}
