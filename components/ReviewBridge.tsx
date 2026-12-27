"use client";

import { useEffect } from "react";

const REVIEW_ORIGIN = "https://aifeiler-review-pen.kitty840219.chatgpt.site";
const REVIEW_TYPE = "aifeiler-review";
const CLICK_LABELS = new Set(["單題", "單題占卜", "點擊卡牌開始", "開始洗牌", "回上一頁", "返回上一頁"]);

function reviewEnabled() {
  return window.self !== window.top &&
    new URLSearchParams(window.location.search).get("aifeiler_review") === "1";
}

function normalizeLabel(text: string | null) {
  return (text || "").replace(/\s+/g, " ").trim();
}

function isRendered(element: HTMLElement) {
  if (element.closest("[hidden], [inert], [aria-hidden='true']")) return false;
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);
  return rect.width > 0 && rect.height > 0 &&
    style.display !== "none" && style.visibility === "visible" && style.opacity !== "0";
}

function uniqueVisibleTarget(label: unknown, selector: string) {
  if (typeof label !== "string" || !label.trim() || label.length > 100) return null;
  const exactLabel = normalizeLabel(label);
  const matches = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(element =>
    isRendered(element) &&
    normalizeLabel(element.getAttribute("aria-label") || element.textContent) === exactLabel
  );
  return matches.length === 1 ? matches[0] : null;
}

function canClick(button: HTMLButtonElement) {
  if (button.disabled || button.getAttribute("aria-disabled") === "true" ||
      (button.form && button.type !== "button")) return false;
  const rect = button.getBoundingClientRect();
  // Only a button actually exposed in the current viewport can be operated.
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  if (x < 0 || x >= window.innerWidth || y < 0 || y >= window.innerHeight) return false;
  const front = document.elementFromPoint(x, y);
  return front !== null && button.contains(front);
}

export default function ReviewBridge() {
  useEffect(() => {
    // Public visits (including ordinary embeds) never register the listener.
    if (!reviewEnabled()) return;

    function receive(event: MessageEvent<unknown>) {
      if (!reviewEnabled() || event.origin !== REVIEW_ORIGIN || event.source !== window.parent) return;
      const data = event.data;
      if (!data || typeof data !== "object" || Array.isArray(data)) return;
      const message = data as Record<string, unknown>;
      if (message.type !== REVIEW_TYPE) return;

      if (message.action === "scroll") {
        if (typeof message.targetLabel === "string") {
          uniqueVisibleTarget(message.targetLabel, "button,h1,h2,h3,h4,h5,h6,[role=heading]")
            ?.scrollIntoView({ block: "center", inline: "nearest", behavior: "auto" });
        } else if (typeof message.top === "number" && Number.isFinite(message.top)) {
          const max = Math.max(0, (document.scrollingElement?.scrollHeight || 0) - window.innerHeight);
          window.scrollTo({ top: Math.min(max, Math.max(0, message.top)), behavior: "auto" });
        }
        return;
      }

      if (message.action === "click" && /^\/tarot\/?$/.test(window.location.pathname) &&
          typeof message.targetLabel === "string" && CLICK_LABELS.has(message.targetLabel)) {
        const target = uniqueVisibleTarget(message.targetLabel, "main button");
        if (target instanceof HTMLButtonElement && canClick(target)) target.click();
      }
    }

    window.addEventListener("message", receive);
    window.parent.postMessage({ type: REVIEW_TYPE, action: "ready" }, REVIEW_ORIGIN);
    return () => window.removeEventListener("message", receive);
  }, []);

  return null;
}
