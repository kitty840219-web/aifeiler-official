"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";

export default function ForestStage({ src }: { src: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const nativeActive = useRef(false);
  const [expanded, setExpanded] = useState(false);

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
    setExpanded(false);
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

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
      if (event.key === "Escape" && !document.fullscreenElement) {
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
  }, [expanded, exit]);

  return (
    <div ref={stageRef} className="forest-stage" data-expanded={expanded}>
      <audio ref={musicRef} id="forest-adventure-music" src={asset("/forest-game/roles/music/before-fireworks-quiet-fade.m4a")} preload="metadata" loop aria-hidden="true" />
      <iframe ref={iframeRef} title="小艾的森林冒險・兩個關卡" src={src} allow="autoplay" allowFullScreen />
      <div className="forest-stage-toolbar">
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
