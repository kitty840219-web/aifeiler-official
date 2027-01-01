"use client";
/* Approved editorial preview, ported to the official shared site layout. */
import Image from "next/image";
import { useState, useRef, useEffect, useCallback, type KeyboardEvent as ReactKeyboardEvent } from "react";
import portfolioManifest from "@/lib/data/portfolioManifest.json";
import { BOOK_TOTAL_PAGES, bookImage } from "@/lib/data/book";
import ShortsCarousel from "@/components/ShortsCarousel";
import { asset } from "@/lib/basePath";
import "./brand-story-editorial.css";

type MediaReader = "podcast" | "shorts" | "newyear";
type Reader = "portfolio" | "book" | MediaReader;
export default function BrandStoryEditorial() {
 const [tab,setTab] = useState<"story"|"ivy">("story");
 const [reader,setReader] = useState<Reader|null>(null);
 const mediaTriggers = useRef<Record<MediaReader, HTMLButtonElement | null>>({podcast:null,shorts:null,newyear:null});
 const portfolioTrigger = useRef<HTMLButtonElement>(null);
 const bookTrigger = useRef<HTMLButtonElement>(null);
 const closePortfolio = useCallback(()=>setReader(null),[]);
 const returnPortfolioFocus = useCallback(()=>portfolioTrigger.current?.focus({preventScroll:true}),[]);
 const returnBookFocus = useCallback(()=>bookTrigger.current?.focus({preventScroll:true}),[]);
 const returnMediaFocus = useCallback((kind:MediaReader)=>mediaTriggers.current[kind]?.focus({preventScroll:true}),[]);
 const openMedia = (kind:MediaReader) => {window.dispatchEvent(new CustomEvent("aifeiler-article-media-change",{detail:true}));setReader(kind);};
 const switchTab = (next: "story"|"ivy") => {setTab(next);document.getElementById(next === "story" ? "tab-story":"tab-ivy")?.focus({preventScroll:true});};
 function onTabKey(e: ReactKeyboardEvent<HTMLButtonElement>) {if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();switchTab(e.key==="Home"?"story":e.key==="End"?"ivy":tab==="story"?"ivy":"story");}}
 useEffect(()=>{ const activateHash=()=>{const hash=window.location.hash; if(hash==="#about-author")setReader("book");else if(hash==="#story-portfolio")setReader("portfolio");}; const frame=requestAnimationFrame(activateHash); window.addEventListener("hashchange",activateHash); return()=>{cancelAnimationFrame(frame);window.removeEventListener("hashchange",activateHash);};},[]);
 return <div className="brand-story-container">
<div className="brand-story-v6">
<section className="hero editorial">
<div className="hero-copy">
<p className="eyebrow">
<span>艾飛樂的故事</span>
<span>AIFEILER JOURNEY</span>
</p>
<div className="hero-marquee" aria-label="天空越黑，星星越亮。">
<div className="marquee-track" aria-hidden="true">
<span>天空越黑，星星越亮。</span>
<span>天空越黑，星星越亮。</span>
</div>
</div>
<h1 className="hero-thought">
<span>從<span className="accent accent-mauve">一張畫</span>、<span className="accent accent-sage">一句話</span>，</span>
<span>到一間寫下<span className="accent accent-gold">共鳴</span>的工作室。</span>
</h1>
<figure className="hero-art">
<Image src={asset("/images/brand/story-hero-new.webp")} width={1536} height={1024} unoptimized alt="全新艾飛樂風格紙藝插畫：翻開書頁，夜空與寓意山丘" />
<figcaption className="art-mark">艾飛樂原創插畫 · 風格延續近期語錄作品</figcaption>
</figure>
<p className="lead belief">艾飛樂相信</p>
<p className="lead">每個人的生活，都有值得被記住的<span className="accent accent-mauve">故事</span>。我們用<span className="accent accent-sage">插畫</span>記錄心情，用文字留下<span className="accent accent-gold">共鳴</span>，也結合 <span className="accent accent-mauve">AI 與數位設計</span>，為想像找到新的表達方式。希望這些作品，能在平凡的日子裡，陪你找到一點理解、<span className="accent accent-mauve">溫柔</span>，和想繼續前進的<span className="accent accent-sage">勇氣</span>。</p>
</div>
</section>
<section className="manifesto">
<span>OUR MANIFESTO</span>
<p>
<span>寫下我們的<span className="accent accent-gold">共鳴</span>，</span>
<span className="manifesto-second">畫下生活裡的<span className="accent accent-mauve">溫柔</span>。</span>
</p>
</section>
<div className="editorial">
<div className="story-tab-region">
<div className="story-tabs" role="tablist" aria-label="品牌故事與創作者">
<button id="tab-story" type="button" role="tab" aria-controls="story" aria-selected={tab === "story"} tabIndex={tab === "story" ? 0 : -1} onClick={()=>setTab("story")} onKeyDown={onTabKey}>閱讀品牌故事</button>
<button id="tab-ivy" type="button" role="tab" aria-controls="creator" aria-selected={tab === "ivy"} tabIndex={tab === "ivy" ? 0 : -1} onClick={()=>setTab("ivy")} onKeyDown={onTabKey}>認識 Ivy</button>
</div>
<section className="section open-story tab-panel" id="story" role="tabpanel" aria-labelledby="tab-story" tabIndex={0} hidden={tab !== "story"}>
<div className="creator-categories">
<h3>品牌創作歷程</h3>
<div className="category-marquee" role="img" aria-label="插畫、語錄、創作角色、品牌設計、數位故事">
<div className="category-track" aria-hidden="true">
<span>插畫　・　語錄　・　創作角色　・　品牌設計　・　數位故事</span>
<span>插畫　・　語錄　・　創作角色　・　品牌設計　・　數位故事</span>
</div>
</div>
</div>
<h2 className="story-heading">每顆<span className="star-glow">星星</span>都有一段故事</h2>
<div className="story-intro">
<p>一個人離鄉背井，來到陌生的城市。透過插畫圖文與語錄，記錄生活裡的心情與故事。那些一點一滴的創作，最後慢慢成為了屬於自己的小小工作室品牌。</p>
</div>
<div className="story-editorial">
<article className="story-chapter">
<p className="story-chapter-name">前言</p>
<h3>從陌生城市開始</h3>
<div className="story-chapter-copy">
<p>考上中興大學後，我離開熟悉的家鄉，獨自來到臺中，開始一段新的生活。</p>
<p>那時，我認識了一位插畫家，常常到他的工作室和他聊天。聽他分享創作的過程，看著他把畫作延伸成語錄與周邊，也在他的鼓勵下，開始對插畫創作產生興趣，並試著經營自己的社群平台。</p>
<p>在臺中念書的日子裡，一個人的生活難免遇到挫折，也有許多無法輕易說出口的心情。我開始用文字記錄生活，把這些感受整理成語錄作品，讓插畫圖文成為陪伴自己的一種方式。</p>
<p>不擅長手繪的我，開始透過 YouTube 學習 AI 圖文生成，並將所學運用在創作中。經過不斷嘗試與調整，逐漸摸索出適合自己的插畫風格。這些日常裡一點一滴的累積，也成為了艾飛樂品牌的起點。</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">01　第一章</p>
<h3>讓溫柔<br />成為創作的起點</h3>
<div className="story-chapter-copy">
<p>2022 年，艾飛樂正式成立。</p>
<p>我希望透過插畫與文字，讓那些難以言喻的心情，能有一個<span className="accent accent-mauve">溫柔的出口</span>。</p>
<p>作品發布後，我開始收到讀者的留言與回饋，也慢慢發現，自己的感受，原來也能成為別人心裡的共鳴。</p>
<p>後來，我也因為 AI 插畫的創作方式而受邀到 Podcast「宅宅出音」分享。那是我第一次有機會，把自己的創作理念和一路摸索的過程，說給更多人聽。</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">02　第二章</p>
<h3>讓一句話，成為一顆星。</h3>
<div className="story-chapter-copy">
<p>最初，創作只是我<span className="accent accent-mauve">安放情緒</span>的一種方式。我將那些說不出口的心事，化成一張張插畫、寫成一句句語錄，收藏在自己的創作世界裡。</p>
<p>後來，這些文字不再只屬於我。它們走進了不同人的生活，在某個不經意的時刻，成為一份<span className="accent accent-sage">理解與陪伴</span>。我希望艾飛樂就像夜空裡的一顆小小星星，不必照亮整片天空，只願在某個人的夜晚，<span className="accent accent-gold">留下一點光</span>。</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">03　第三章</p>
<h3>讓創作，走進日常</h3>
<div className="story-chapter-copy">
<p>2023 年，艾飛樂再次受邀接受 Podcast 專訪，也迎來更多品牌合作與創作的機會。從<span className="accent accent-mauve">六月初一 8結蛋捲禮盒設計</span>，到 <span className="accent accent-gold">MOSSERY 聯名手帳《星塵下的你》</span>，並透過 Pop Up Asia 亞洲手創展，讓更多人認識我的作品。</p>
<p>隨著創作逐漸累積，我也陸續與 PENKER、創客好友數位印刷及 KUSDOM 等品牌與創作夥伴合作，將插畫延伸至服飾、客製化商品、LINE 貼圖及更多生活用品。那些原本停留在螢幕上的插畫與文字，開始有了不同的模樣，成為能夠收藏、使用，也能帶在身邊的<span className="accent accent-sage">溫柔陪伴</span>。</p>
<p>每一次合作與嘗試，</p>
<p>也讓我更確定<span className="accent accent-gold">自己想走的方向</span>。</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">04　第四章</p>
<h3>小艾誕生，陪伴有了形狀</h3>
<div className="story-chapter-copy">
<p>2024 年，艾飛樂迎來第一個<span className="accent accent-sage">原創 IP</span> 角色「<span className="accent accent-mauve">小艾</span>」。戴著草帽、綁著雙辮、帶著微笑的她，總有一隻藍鳥陪在身旁。她承載著艾飛樂的創作理念，也成為語錄作品中最熟悉的身影。</p>
<p>隨著小艾誕生，創作逐漸延伸至故事書、電子書<span className="accent accent-gold">《遺落在風中的信》</span>、紙本作品、LINE 貼圖及生活周邊，讓原本只能透過螢幕感受到的溫柔，有了可以收藏的模樣。</p>
<p>2025 年，艾飛樂建立官方 LINE 與 Google 商家，並透過 YouTube 開始創作動畫 MV，也逐漸探索塔羅占卜與更多不同的創作領域。</p>
<p className="chapter-four-closing">
<span>我希望小艾不只是一個插畫角色，</span>
<span>更是一份陪伴大家走過生活</span>
<span>不同時刻的<span className="accent accent-gold">溫柔存在</span>。</span>
</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">05　第五章</p>
<h3>打造屬於艾飛樂的創作世界</h3>
<div className="story-chapter-copy">
<p>2026 年，艾飛樂迎來兩位真人風格 AI 原創角色「<span className="accent accent-mauve">思野與艾比</span>」。我把工作、職涯與生活裡的故事改編成短劇與影像，讓真實的感受有了新的表達方式。</p>
<p>同年，我開始打造艾飛樂網站，希望替分散在不同平台的作品，留下一個能被完整收藏、閱讀與分享的空間。網站收進品牌故事、最新文章、插畫語錄與影音作品，也延伸出艾飛樂森林冒險、每日一句、星座運勢、塔羅占卜與聯絡頁面。</p>
<p>森林冒險把家人化成故事角色，將回憶與想像放進遊戲；每日一句延續語錄的初心，希望大家能下載喜歡的圖文，放在手機桌面，讓一句話陪伴日常。星座運勢與塔羅占卜，則提供另一種整理心情、探索生活的方式。</p>
<p>隨著 AI 工具越來越多，我也開始學習與運用不同的工具。但要讓產出的結果貼近<span className="accent accent-sage">心裡的畫面</span>，仍需要不斷<span className="accent accent-gold">溝通、磨合與調整</span>。</p>
<p>我會用文字、參考圖，甚至直接圈出畫面來表達；從插畫風格、人物細節、文字大小、色彩，到網站排版、動畫與操作流程，每個看似簡單的畫面，背後都經過修改、測試與重做。有時結果離想像很遠，就得重新開始。</p>
<p>正是這些反覆的嘗試，讓我逐漸找到自己的<span className="accent accent-mauve">創作方式</span>。科技帶來更多可能，作品的方向與溫度，仍來自創作者的想法、判斷與堅持。如今大家看見的艾飛樂網站，就是這些溝通、挫折、修改與堅持，慢慢累積而成的作品。</p>
</div>
</article>
<article className="story-chapter">
<p className="story-chapter-name">06　第六章</p>
<h3>為自己，創造更多可能</h3>
<div className="story-chapter-copy">
<p>2027 年，艾飛樂迎來新的開始。從記錄生活與心情的插畫語錄，到逐漸發展成自己的斜槓品牌，如今我想讓艾飛樂成為自己最完整、最有代表性的作品集。</p>
<p>或許有人不理解，為什麼我要花時間做網站、遊戲和新作品；但對我來說，每一項創作都是實際練習，也是累積經驗、突破自己的方式。</p>
<p>從社群小編，到能規劃品牌網站、互動遊戲，以及財會、人資等系統雛形，都是成長的記錄。</p>
<p>未來無論面試、接案，或和品牌、企業合作，我希望不只用言語介紹自己，也能拿出作品，讓人看見我的想法與努力。</p>
<p>新的一年，<br />我會繼續開發不同的網站企劃與數位作品，讓艾飛樂承載更多經驗、能力和夢想。</p>
<p>艾飛樂的故事，<br />仍在繼續寫下去。</p>
</div>
</article>
</div>
</section>
<section id="creator" className="section creator tab-panel" role="tabpanel" aria-labelledby="tab-ivy" tabIndex={0} hidden={tab !== "ivy"}>
<div className="portrait-wrap">
<Image className="portrait" src={asset("/images/brand/profile.webp")} width={958} height={958} unoptimized alt="Ivy 作者公開照片" />
<span>IVY · FOUNDER &amp; CREATOR</span>
</div>
<div>
<p className="eyebrow">關於創作者　｜　MEET IVY</p>
<h2 className="ivy-greeting">
<span>我是 <span className="accent accent-mauve">Ivy</span>
</span>
<span>艾飛樂語錄的創作者</span>
</h2>
<p>我喜歡觀察生活，也喜歡把腦中的想法慢慢做成作品。</p>
<p>起初，創作是我<span className="accent accent-sage">整理心情</span>的方式；後來，因為對設計與數位創作的好奇，我開始學習不同工具，讓文字、插畫、角色與網站，成為不同的表達方式。</p>
<p>我想留下的不只是作品，還有每一段<span className="accent accent-gold">學習、嘗試與成長</span>的痕跡。</p>

</div>
</section>
</div>
<section className="section history" id="history">
<div className="history-visual">
<p className="eyebrow">創作年表　｜　THE JOURNEY</p>
<h2>一路走來的創作時光</h2>
<p className="timeline-intro">讓初衷一步步有了更豐富的形狀。</p>
<Image src={asset("/images/brand/about-timeline-2023-fair.webp")} width={1178} height={870} unoptimized alt="2023 手帳品牌聯名參展真實照片" />
<p>2023｜手帳品牌聯名參展</p>
</div>
<div className="timeline">
<article className="year-card">
<b>2022</b>
<h3>品牌誕生</h3>
<p>成立艾飛樂，<br />開始 AI 插畫與圖文語錄。</p>
</article>
<article className="year-card">
<b>2023</b>
<h3>走向品牌合作</h3>
<p>Podcast 專訪、六月初一蛋捲禮盒設計與亞洲手創展。</p>
</article>
<article className="year-card">
<b>2024</b>
<h3>原創 IP 角色誕生</h3>
<p>IP 人物小艾登場、<br />MOSSERY 聯名手帳《星塵下的你》。</p>
</article>
<article className="year-card">
<b>2025</b>
<h3>拓展創作領域</h3>
<p>電子書《遺落在風中的信》、動畫 MV、塔羅占卜與官方平台。</p>
</article>
<article className="year-card">
<b>2026</b>
<h3>打造品牌網站</h3>
<p>思野與艾比、生活短劇、官網及互動遊戲。</p>
</article>
<article className="year-card">
<b>2027</b>
<h3>突破與持續成長</h3>
<p>開發網站企劃、數位系統、累積實作與作品集。</p>
</article>
</div>
</section>
<section className="section archive" id="archive">
<p className="eyebrow">作品典藏　｜　THE ARCHIVE</p>
<h2 className="archive-heading">把故事收藏起來。</h2>
<div className="archive-grid">
<article>
<div className="archive-img">
<Image src={asset("/images/portfolio-current/v613-page-001.webp")} width={1600} height={900} unoptimized alt="李宛容 Ivy 個人作品集封面" />
</div>
<h3>李宛容 Ivy・個人作品集</h3>
<p>以圖文、品牌與數位創作，記錄設計歷程。</p>
<button ref={portfolioTrigger} type="button" onClick={()=>setReader("portfolio")} aria-haspopup="dialog" aria-expanded={reader === "portfolio"} className="archive-reader-button">閱讀原有作品集</button>
</article>
<article>
<div className="archive-img">
<Image src={asset("/images/aifeiler-book/book-001.webp")} width={612} height={869} unoptimized alt="遺落在風中的信封面" />
</div>
<h3>《遺落在風中的信》</h3>
<p>在電子書中，尋找一封寫給自己的信。</p>
<button ref={bookTrigger} type="button" onClick={()=>setReader("book")} aria-haspopup="dialog" aria-expanded={reader === "book"} className="archive-reader-button">閱讀原有電子書</button>
</article>
</div>
<div className="archives-more">
<button ref={node=>{mediaTriggers.current.podcast=node;}} type="button" onClick={()=>openMedia("podcast")} aria-haspopup="dialog" aria-expanded={reader === "podcast"} className="story-media-trigger"><small>INTERVIEW</small><span>宅宅出音 Podcast 採訪</span></button>
<button ref={node=>{mediaTriggers.current.shorts=node;}} type="button" onClick={()=>openMedia("shorts")} aria-haspopup="dialog" aria-expanded={reader === "shorts"} className="story-media-trigger"><small>FILM</small><span>思野與艾比影音創作</span></button>
<button ref={node=>{mediaTriggers.current.newyear=node;}} type="button" onClick={()=>openMedia("newyear")} aria-haspopup="dialog" aria-expanded={reader === "newyear"} className="story-media-trigger"><small>NEW YEAR 2027</small><span>新年祝福互動作品</span></button>
</div>
</section>
</div>
<section className="cta">
<div>
<h2 className="closing-heading">
<span>讓你的故事，</span>
<span>也有自己的光。</span>
</h2>
<p>從一段文字、一個角色，到想像中的品牌，我們一起把它做成有溫度的作品。</p>
<div className="actions">
<a className="primary" href="/website-collaboration/" target="_blank" rel="noopener">查看網站與合作作品</a>
<a className="outline" href="https://line.me/R/ti/p/@153yhemn" target="_blank" rel="noopener">洽談合作</a>
</div>
</div>
<Image src={asset("/images/brand/story-outro-new.webp")} width={1536} height={1024} unoptimized alt="全新艾飛樂風格紙藝插畫：小艾與藍鳥飛向晨光" />
</section>
</div>
 {reader === "portfolio" && <StoryArchiveModal key="portfolio" kind="portfolio" onClose={closePortfolio} returnFocus={returnPortfolioFocus} />}
 {reader === "book" && <StoryArchiveModal key="book" kind="book" onClose={closePortfolio} returnFocus={returnBookFocus} />}
 {reader && reader !== "portfolio" && reader !== "book" && <StoryMediaModal key={reader} kind={reader} onClose={closePortfolio} returnFocus={returnMediaFocus} />}

 </div>;
}

const BOOK_VIEW_PAGES=Array.from({length:BOOK_TOTAL_PAGES},(_,i)=>bookImage(i+1));
/** Uses the same original public portfolio and book page assets; no separate website or nested reader. */
function StoryArchiveModal({kind,onClose,returnFocus}: {kind:"portfolio"|"book";onClose:()=>void;returnFocus:()=>void}) {
 const dialog=useRef<HTMLDialogElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const [page,setPage]=useState(0);
 const [loaded,setLoaded]=useState(-1);
 const start=useRef<{x:number;y:number}|null>(null);
 const isPortfolio=kind === "portfolio";
 const pages=isPortfolio ? portfolioManifest.pages : BOOK_VIEW_PAGES;
 const label=isPortfolio ? "作品集" : "電子書";
 const go=(delta:number)=>setPage(current=>Math.max(0,Math.min(pages.length-1,current+delta)));
 useEffect(()=>{const el=dialog.current;if(!el)return; const y=window.scrollY;const rootOverflow=document.documentElement.style.overflow,bodyOverflow=document.body.style.overflow;document.documentElement.style.overflow="hidden";document.body.style.overflow="hidden";el.showModal();closeButton.current?.focus({preventScroll:true});return()=>{if(el.open)el.close();document.documentElement.style.overflow=rootOverflow;document.body.style.overflow=bodyOverflow;window.scrollTo({top:y,behavior:"instant"});returnFocus();};},[returnFocus]);
 useEffect(()=>{if(pages[page+1]) {const next=new window.Image();next.src=asset(pages[page+1]);}},[page,pages]);
 return <dialog ref={dialog} className={`story-portfolio-dialog ${!isPortfolio ? "story-book-dialog" : ""}`} aria-label={isPortfolio ? "李宛容 Ivy 原有作品集簡報" : "《遺落在風中的信》原有電子書"} aria-modal="true" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}} onKeyDown={e=>{if(e.target instanceof HTMLSelectElement)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(e.key==="ArrowRight"?1:-1);}}}>
  <div className="story-portfolio-panel">
   <button ref={closeButton} type="button" aria-label={`關閉${label}`} className="story-portfolio-close" onClick={onClose}>×</button>
   <div className="story-portfolio-slide" onTouchStart={e=>{start.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current.x,dy=e.changedTouches[0].clientY-start.current.y;start.current=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)go(dx<0?1:-1);}}>
    <Image key={page} src={asset(pages[page])} width={isPortfolio ? 1600 : 612} height={isPortfolio ? 900 : 869} unoptimized alt={`原有${label}第 ${page+1} 頁`} onLoad={()=>setLoaded(page)} draggable={false} />
    {loaded!==page&&<span role="status" className="story-portfolio-loading">載入書頁中…</span>}
   </div>
   <div className="story-portfolio-controls">
<button type="button" onClick={()=>go(-1)} disabled={page===0} aria-label={`${label}上一頁`}>←</button>
<span aria-live="polite">{page+1} / {pages.length}</span>
<button type="button" onClick={()=>go(1)} disabled={page===pages.length-1} aria-label={`${label}下一頁`}>→</button>
<select aria-label={`跳至${label}頁碼`} value={page} onChange={e=>setPage(Number(e.target.value))}>{pages.map((_,i)=>
<option key={i} value={i}>第 {i+1} 頁</option>)}</select>
</div>
  </div>
 </dialog>;
}

// All embedded story works open in place. Their players are mounted only while
// this native dialog is open, so the existing background track is suspended
// for the duration and resumes only if the visitor's prior intent was playing.
const MEDIA_TITLES:Record<MediaReader,string>={podcast:"宅宅出音 Podcast 採訪",shorts:"思野與艾比影音創作",newyear:"新年祝福互動作品"};
function StoryMediaModal({kind,onClose,returnFocus}:{kind:MediaReader;onClose:()=>void;returnFocus:(kind:MediaReader)=>void}){
 const dialog=useRef<HTMLDialogElement>(null),close=useRef<HTMLButtonElement>(null),greeting=useRef<HTMLIFrameElement>(null);
 useEffect(()=>{
  const el=dialog.current;if(!el)return;
  const y=window.scrollY,rootOverflow=document.documentElement.style.overflow,bodyOverflow=document.body.style.overflow;
  document.documentElement.style.overflow="hidden";document.body.style.overflow="hidden";
  el.showModal();close.current?.focus({preventScroll:true});
  return ()=>{if(el.open)el.close();document.documentElement.style.overflow=rootOverflow;document.body.style.overflow=bodyOverflow;window.scrollTo({top:y,behavior:"instant"});returnFocus(kind);window.dispatchEvent(new CustomEvent("aifeiler-article-media-change",{detail:false}));};
 },[kind,returnFocus]);
 // ESC inside the original same-origin greeting also closes the containing
 // dialog; no interception of its other interactive controls.
 useEffect(()=>{const frame=greeting.current;if(!frame)return;let doc:Document|null=null;const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();onClose();}};const bind=()=>{try{doc?.removeEventListener("keydown",onKey);doc=frame.contentDocument;doc?.addEventListener("keydown",onKey);}catch{/* Cross-origin external links have their own controls. */}};frame.addEventListener("load",bind);bind();return()=>{frame.removeEventListener("load",bind);doc?.removeEventListener("keydown",onKey);};},[kind,onClose]);
 return <dialog ref={dialog} className={`story-media-dialog ${kind==="newyear"?"story-media-greeting":""}`} aria-label={MEDIA_TITLES[kind]} aria-modal="true" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
  <div className="story-media-panel">
   <header className="story-media-head"><h2>{MEDIA_TITLES[kind]}</h2><button ref={close} type="button" className="story-media-close" aria-label="關閉作品視窗" onClick={onClose}>×</button></header>
   <div className="story-media-content">
    {kind==="podcast"&&<div className="story-media-video"><iframe title={MEDIA_TITLES.podcast} src="https://www.youtube.com/embed/RUH_crJE5Es" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>}
    {kind==="shorts"&&<><ShortsCarousel videoIds={["iYy-q9ywHaA","h6KQl1rclN4","1hFpZvN0NT0","ONNtQSExMFo","X2LcFcb97O4"]}/><p className="story-media-more"><a href="/works/?category=%E6%9C%80%E6%96%B0%E7%9F%AD%E7%89%87">更多影音創作</a></p></>}
    {kind==="newyear"&&<iframe ref={greeting} title="艾飛樂2027新年互動賀卡" className="story-media-newyear" src={asset("/new-year-2027/")} allow="autoplay; fullscreen; web-share" allowFullScreen />}
   </div>
  </div>
 </dialog>;
}
