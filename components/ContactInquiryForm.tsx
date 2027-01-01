"use client";

import { FormEvent, useState } from "react";
import styles from "@/app/contact/contact.module.css";

const contactTimes = ["工作日 09:00–12:00", "工作日 12:00–18:00", "假日 09:00–12:00", "假日 12:00–18:00"];
const serviceTypes = [
  "塔羅個人占卜（單題 NT$400／套餐 NT$1,000）",
  "影片剪輯（請填寫影片秒數與風格參考）",
  "平面設計（請填寫參考風格）",
  "客製化商業／個人貼圖設計（請填寫張數）",
  "網站架設（請填寫參考風格）",
  "客製化印刷商品",
];

function CheckOption({ id, label, name }: { id: string; label: string; name: string }) {
  return <label htmlFor={id} className={styles.option}>
    <input id={id} name={name} type="checkbox" value={label} />
    <span>{label}</span>
  </label>;
}

export default function ContactInquiryForm() {
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const preferredTimes = form.getAll("contactTime").map(String);
    const services = form.getAll("serviceType").map(String);

    if (!preferredTimes.length || !services.length) {
      setDraft("");
      setMessage("請至少選擇一個方便聯絡時間與需求類型，再整理表單。");
      return;
    }

    const lineMessage = [
      "【艾飛樂｜網站聯絡表單】",
      `姓名：${form.get("name")}`,
      `電子信箱：${form.get("email")}`,
      `LINE ID：${form.get("lineId") || "未提供"}`,
      `聯絡電話：${form.get("phone")}`,
      `方便聯絡時間：${preferredTimes.join("、")}`,
      `需求類型：${services.join("、")}`,
      `需求說明：${form.get("details") || "未提供"}`,
    ].join("\n");

    setDraft(lineMessage);
    setMessage("需求已整理好，請先核對內容。目前沒有送出任何訊息。");
  }

  function resetDraft() {
    if (draft || message) { setDraft(""); setMessage(""); }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setMessage("已複製需求內容，請自行貼到官方 LINE 並按下傳送。");
    } catch {
      setMessage("無法自動複製，請長按或選取下方文字自行複製。");
    }
  }

  const lineUrl = `https://line.me/R/oaMessage/%40153yhemn/?${encodeURIComponent(draft)}`;

  return (
    <form onSubmit={submitInquiry} onChange={resetDraft} className={styles.form} data-contact-inquiry>
      <fieldset>
        <legend><span>01</span> 關於你</legend>
        <p className={styles.hint}>標示 * 為必填，讓我們知道如何聯絡你。</p>
        <div className={styles.fields}>
          <label>姓名 <span>*</span><input required name="name" autoComplete="name" placeholder="你的名字" /></label>
          <label>電子信箱 <span>*</span><input required name="email" type="email" autoComplete="email" placeholder="hello@example.com" /></label>
          <label>聯絡電話 <span>*</span><input required name="phone" type="tel" autoComplete="tel" placeholder="方便聯絡的電話" /></label>
          <label>LINE ID <small>選填</small><input name="lineId" placeholder="你的 LINE ID" /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend><span>02</span> 方便聯絡的時間</legend>
        <p className={styles.hint}>可複選；假日時段將另行確認安排。</p>
        <div className={styles.options}>
          {contactTimes.map((item, index) => <CheckOption key={item} id={`time-${index}`} name="contactTime" label={item} />)}
        </div>
      </fieldset>
      <fieldset>
        <legend><span>03</span> 想一起完成什麼？</legend>
        <p className={styles.hint}>選擇需要的服務，可複選。</p>
        <div className={styles.options}>
          {serviceTypes.map((item, index) => <CheckOption key={item} id={`service-${index}`} name="serviceType" label={item} />)}
        </div>
        <label className={styles.description}>再多說一點 <small>選填</small>
          <textarea name="details" rows={5} placeholder="聊聊你的想法、喜歡的風格、預計完成時間，或貼上參考連結…" />
        </label>
      </fieldset>
      <div className={styles.send}>
        <p className={styles.sendNote}>此表單只在你的裝置整理需求，不會自動儲存或傳送。請先核對內容，再自行開啟官方 LINE 並按下傳送。</p>
        <p role="status" aria-live="polite">{message}</p>
        <button type="submit"><span className={styles.lineMark} aria-hidden="true">LINE</span>整理 LINE 聯絡訊息</button>
        <small>開啟 LINE 後，請確認內容並按下傳送。</small>
      </div>
      {draft && <div className={styles.preview} data-contact-draft>
        <h3>你的需求已整理好</h3>
        <p>請核對內容；未送出任何訊息。</p>
        <textarea readOnly value={draft} aria-label="已整理的聯絡需求內容" rows={9} />
        <div className={styles.previewActions}>
          <button type="button" className={styles.secondary} onClick={copyDraft}>複製訊息</button>
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={styles.previewAction}>自行開啟官方 LINE</a>
        </div>
      </div>}
    </form>
  );
}
