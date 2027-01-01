import type { Metadata } from "next";
import Image from "next/image";
import Star from "@/components/Star";
import ContactInquiryForm from "@/components/ContactInquiryForm";
import GoogleReviews from "@/components/GoogleReviews";
import { LINKS, SITE } from "@/lib/data/site";
import { asset } from "@/lib/basePath";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: `聯絡我們 ｜ ${SITE.brand}`,
  description: "聯絡艾飛樂，洽談塔羅占卜、影片剪輯、平面設計、網站架設與客製化商品。",
};

export default function ContactPage() {
  return (
    <div className={styles.page} data-contact-editorial>
      <header className={styles.hero} aria-labelledby="contact-title" data-contact-portfolio-header>
        <div className={`${styles.heroStars} bg-stars pointer-events-none absolute inset-0 opacity-30`} aria-hidden="true" />
        <div className={styles.titleBlock}>
          <div className={styles.headingEyebrow} data-contact-eyebrow>
            <Star className="h-3 w-3 text-gold-light" />
            <p>A NOTE TO AIFEILER</p>
            <Star className="h-3 w-3 text-gold-light" delay="1s" />
          </div>
          <h1 id="contact-title">聯絡我們</h1>
          <p className={styles.lead}>讓你的想法，慢慢成形。</p>
        </div>
        <div className={styles.art}>
          <Image src={asset("/images/contact/contact-collaboration-cutout.webp")} alt="小艾帶著筆記本，聆聽你的想法" fill priority sizes="(min-width: 801px) 180px, 118px" className="object-contain" />
        </div>
        <div className={styles.intro} data-contact-intro>
          <p>每一份創作，<br />都從一次對話開始。</p>
          <p>無論你已經有明確的想法，<br />還是正在尋找創作的方向，<br />都歡迎與我分享。<br />讓我們一起探索更多的設計可能性。</p>
        </div>
      </header>

      <section className={styles.lineCard} aria-label="官方 LINE 聯絡方式">
        <div className={styles.lineContact}>
          <a className={styles.lineButton} href={LINKS.lineOA} target="_blank" rel="noopener noreferrer">
            <span className={styles.lineMark} aria-hidden="true">LINE</span>透過官方 LINE 聯絡
          </a>
          <p>官方帳號 ID：<strong>@153yhemn</strong></p>
          <p className={styles.qrCaption}>掃描或點擊 QR Code 加入好友</p>
        </div>
        <a className={styles.lineQr} href={LINKS.lineOA} target="_blank" rel="noopener noreferrer" aria-label="掃描 QR code 或點擊加入艾飛樂官方 LINE">
          <Image src={asset("/images/contact/line-official-qrcode.webp")} alt="艾飛樂官方 LINE QR code" width={540} height={540} sizes="160px" />
        </a>
      </section>

      <section className={styles.letter} aria-labelledby="inquiry-title">
        <div className={styles.letterHeading}>
          <h2 id="inquiry-title">寫下你的需求</h2>
          <p>不必準備得很完整，從你的想法開始就好。</p>
        </div>
        <ContactInquiryForm />
      </section>

      <section className={styles.details} aria-labelledby="studio-title">
        <p className={styles.eyebrow}>STUDIO INFORMATION</p>
        <h2 id="studio-title">工作室資訊</h2>
        <p className={styles.infoSubtitle}>與你保持聯繫</p>
        <dl>
          <div><dt>服務地區</dt><dd>全台・線上洽談</dd></div>
          <div><dt>營業時間</dt><dd>週一至週五 09:00–18:00<br /><small>例假日及國定假日暫停服務</small></dd></div>
        </dl>
        <div className={styles.mapCard}>
          <div className={styles.mapHeading}>
            <p className={styles.eyebrow}>FIND US ON GOOGLE</p>
            <h3>艾飛樂數位文創個人工作室</h3>
            <p>全台服務・歡迎透過 LINE 預約洽談</p>
          </div>
          <iframe
            title="艾飛樂數位文創個人工作室 Google 地圖"
            src={LINKS.googleMapsEmbed}
            width="600"
            height="320"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.mapFrame}
          />
          <div className={styles.mapActions}>
            <a href={LINKS.googleMaps} target="_blank" rel="noopener noreferrer">在 Google 地圖開啟 ↗</a>
            <a href={LINKS.googleReviews} target="_blank" rel="noopener noreferrer">查看 Google 評價 ↗</a>
          </div>
        </div>
        <GoogleReviews />
      </section>
    </div>
  );
}
