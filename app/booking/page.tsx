"use client";

import { useState, type FormEvent } from "react";
import { LINKS } from "@/lib/data/site";

const services = [
  "塔羅占卜", "平面與品牌設計", "影片剪輯", "網站架設",
  "LINE 貼圖設計", "客製化商品", "其他合作",
];

const field = "block w-full min-w-0 rounded-xl border border-[#655679] bg-[#211a34] px-3 py-3 text-base text-[#fff6e8] focus:outline-none focus:ring-2 focus:ring-[#e9c589]";
const primary = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#c2edcc] px-5 py-3 text-center font-semibold text-[#193524] hover:bg-[#d9f7df] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export default function BookingPage() {
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const handle = new URL(LINKS.lineOA).pathname.split("/").pop();
  const chatLink = `https://line.me/R/oaMessage/${encodeURIComponent(handle ?? "")}/?${encodeURIComponent(message)}`;

  function prepareBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) {
      setNotice("請填寫你的稱呼。");
      return;
    }
    const date = String(data.get("date") ?? "");
    const time = String(data.get("time") ?? "");
    const notes = String(data.get("notes") ?? "").trim();
    setMessage([
      "【艾飛樂｜官網預約申請】",
      `稱呼：${name}`,
      `服務：${data.get("service")}`,
      `希望日期：${date || "請協助安排"}`,
      `方便時段：${time}（台灣時間）`,
      ...(notes ? [`備註：${notes}`] : []),
    ].join("\n"));
    setNotice("訊息已整理好。請開啟官方 LINE，確認內容並按下傳送。");
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setNotice("已複製。請貼到官方 LINE 聊天室並按下傳送。");
    } catch {
      setNotice("請選取下方的預約訊息，手動複製後貼到官方 LINE。");
    }
  }

  return (
    <div className="min-h-screen bg-[#181329] px-4 py-12 text-[#fff6e8] sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <header className="rounded-[2rem] border border-[#645474] bg-gradient-to-br from-[#342548] to-[#211830] p-6 sm:p-9">
          <p className="text-sm font-semibold tracking-widest text-[#e9c589]">艾飛樂數位文創個人工作室</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">預約服務</h1>
          <p className="mt-5 leading-relaxed text-[#e1d4e7]">選擇想預約的服務與方便的時間，再到官方 LINE 傳送訊息。我們會在聊天室回覆，和你確認安排。</p>
          <div className="mt-7 border-t border-[#645474] pt-5 text-sm leading-relaxed">
            <p>服務時間為週一至週五 09:00–18:00，國定假日休息。</p>
            <a className="mt-3 inline-block text-[#c2edcc] underline underline-offset-4" href={LINKS.lineOA}>官方 LINE {handle}</a>
          </div>
        </header>

        <section className="rounded-[2rem] border border-[#645474] bg-[#2b203c] p-5 sm:p-8" aria-labelledby="booking-title">
          <h2 id="booking-title" className="font-serif text-2xl font-bold">填寫預約資料</h2>
          <form className="mt-6 grid gap-5" onSubmit={prepareBooking} onChange={() => {
            setMessage("");
            setNotice("");
          }}>
            <label className="grid gap-2">稱呼（必填）
              <input className={field} name="name" autoComplete="name" maxLength={60} required />
            </label>
            <label className="grid gap-2">服務項目（必填）
              <select className={field} name="service" defaultValue="" required>
                <option value="" disabled>請選擇服務</option>
                {services.map(service => <option key={service}>{service}</option>)}
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid min-w-0 gap-2">希望日期（選填）
                <input className={field} name="date" type="date" />
              </label>
              <label className="grid min-w-0 gap-2">方便時段
                <select className={field} name="time">
                  <option>請協助安排</option>
                  <option>09:00–12:00</option>
                  <option>12:00–15:00</option>
                  <option>15:00–18:00</option>
                </select>
              </label>
            </div>
            <label className="grid gap-2">備註（選填）
              <textarea className={field} name="notes" rows={3} maxLength={300} placeholder="想先讓我們知道的需求" />
            </label>
            <button className={primary} type="submit">整理預約訊息</button>
          </form>

          <p className="mt-4 text-sm leading-relaxed text-[#e1d4e7]" role="status">
            {notice || "預約時間以官方 LINE 回覆確認為準。"}
          </p>

          {message && (
            <div className="mt-4 grid gap-3">
              <a className={primary} href={chatLink} target="_blank" rel="noopener noreferrer">開啟官方 LINE 並帶入訊息 ↗</a>
              <details className="rounded-xl border border-[#645474] p-3 text-sm">
                <summary className="cursor-pointer">LINE 沒有帶入文字？</summary>
                <textarea className={`mt-3 ${field}`} aria-label="預約訊息" readOnly rows={6} value={message} />
                <button className="mt-3 underline underline-offset-4" type="button" onClick={copyMessage}>複製預約訊息</button>
                <a className="ml-4 underline underline-offset-4" href={LINKS.lineOA} target="_blank" rel="noopener noreferrer">開啟官方帳號</a>
              </details>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
