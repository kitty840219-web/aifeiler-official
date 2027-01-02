"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MaintenanceNotice.module.css";

const STATUS_URL = "https://raw.githubusercontent.com/kitty840219-web/aifeiler-official/site-maintenance-status/maintenance-status.json";
const POLL_MS = 60_000;
const MAX_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const STORAGE_PREFIX = "aifeiler.maintenance.seen.v1:";

type ActiveWindow = { key: string; expiresAt: number };

function activeWindow(value: unknown, now = Date.now()): ActiveWindow | null {
  if (!value || typeof value !== "object") return null;
  const status = value as Record<string, unknown>;
  if (status.schemaVersion !== 1 || status.active !== true ||
      typeof status.windowId !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(status.windowId) ||
      typeof status.startsAt !== "string" || typeof status.endsAt !== "string") return null;
  const timestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;
  if (!timestamp.test(status.startsAt) || !timestamp.test(status.endsAt)) return null;
  const startsAt = Date.parse(status.startsAt);
  const expiresAt = Date.parse(status.endsAt);
  if (!Number.isFinite(startsAt) || !Number.isFinite(expiresAt) || startsAt > now ||
      expiresAt <= now || expiresAt - startsAt > MAX_WINDOW_MS) return null;
  return { key: STORAGE_PREFIX + status.windowId + ":" + startsAt, expiresAt };
}

export default function MaintenanceNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shown = useRef(new Set<string>());
  const displayed = useRef<string | null>(null);
  const [current, setCurrent] = useState<ActiveWindow | null>(null);

  useEffect(() => {
    let stopped = false;
    let pending: AbortController | null = null;
    let expiry: number | undefined;

    function apply(next: ActiveWindow | null) {
      if (stopped) return;
      window.clearTimeout(expiry);
      setCurrent(next);
      if (next) {
        expiry = window.setTimeout(() => { if (!stopped) setCurrent(null); },
          Math.max(0, next.expiresAt - Date.now()));
      }
    }

    async function refresh() {
      if (stopped || pending || document.hidden) return;
      const request = new AbortController();
      pending = request;
      const timeout = window.setTimeout(() => request.abort(), 5500);
      try {
        // Minute-level cache key reduces stale raw-CDN responses without
        // placing personal identifiers into the public read-only request.
        const response = await fetch(STATUS_URL + "?v=" + Math.floor(Date.now() / POLL_MS), {
          cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer",
          signal: request.signal,
        });
        if (!response.ok) throw new Error("Maintenance status unavailable");
        apply(activeWindow(await response.json()));
      } catch {
        apply(null); // Connectivity and invalid states never block normal browsing.
      } finally {
        window.clearTimeout(timeout);
        if (pending === request) pending = null;
      }
    }

    void refresh();
    const interval = window.setInterval(() => { void refresh(); }, POLL_MS);
    const onVisible = () => { if (!document.hidden) void refresh(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onVisible);
    return () => {
      stopped = true;
      pending?.abort();
      window.clearInterval(interval);
      window.clearTimeout(expiry);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onVisible);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!current) {
      if (dialog.open) dialog.close();
      displayed.current = null;
      return;
    }
    if (dialog.open && displayed.current === current.key) return;
    if (dialog.open) dialog.close();
    displayed.current = null;
    let already = shown.current.has(current.key);
    try { already ||= sessionStorage.getItem(current.key) === "1"; } catch { /* storage optional */ }
    if (already || current.expiresAt <= Date.now() || typeof dialog.showModal !== "function") return;
    try {
      dialog.showModal();
      displayed.current = current.key;
      shown.current.add(current.key);
      try { sessionStorage.setItem(current.key, "1"); } catch { /* storage optional */ }
      closeRef.current?.focus({ preventScroll: true });
    } catch { /* unsupported browser; browsing remains available */ }
  }, [current]);

  return (
    <dialog ref={dialogRef} className={styles.notice} data-maintenance-notice
      aria-labelledby="maintenance-notice-title" aria-describedby="maintenance-notice-copy">
      <div className={styles.content}>
        <span className={styles.brand}>AIFEILER · 系統公告</span>
        <span className={styles.symbol} aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M26.5 8.5a10.4 10.4 0 0 0-12 13.3L5.8 30.5a5.2 5.2 0 0 0 7.4 7.4l8.7-8.7A10.4 10.4 0 0 0 35.2 17l-5.4 5.4-5-1.2-1.2-5 5.4-5.4z"/>
            <path d="M37 5v7M33.5 8.5h7M37 31v7M33.5 34.5h7"/>
          </svg>
        </span>
        <h2 id="maintenance-notice-title">官網維護中</h2>
        <p id="maintenance-notice-copy">目前網站正在進行更新，可能有部分功能暫時無法使用。請稍後再試。</p>
        <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()}>我知道了</button>
      </div>
    </dialog>
  );
}
