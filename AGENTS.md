<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 艾飛樂官網文章發布

每次接到文章更新，先讀本節與最新的 `lib/data/articles.ts`、`components/ArticleList.tsx`，比對日期、標題、原文及來源，避免重複刊登。以使用者當次指示為準。

- 保留指定日期、分類、分段、標點和原貼文網址。未提供網址時不自造連結。
- 最新語錄以 2026-11-15〈每一次相遇，都有它的意義。〉為版型。列表 image 和全文 heroImage 使用同一張原插畫，全文順序為分類與日期、標題、完整主圖、內文。多圖用 galleryImages，依文意排列，不重複封面。
- 原圖放在 `public/images/articles/`。若只有預覽，先查可用附件和既有素材，不擅自用其他插畫、文字封面或重繪代替。缺圖須註明，補圖時更新原文章。
- 收到發布指示後直接推到網站部署分支，盡量將圖片、文章和紀錄合併一次提交。確認 GitHub Pages 成功，驗證 https://www.aifeiler-design.com/works/ 的手機版與電腦版列表和全文。完成後只回正式網站連結，不附截圖，未完成部分簡短說明。
- 每次更新在下表新增或修訂紀錄。日期為文章標示日期。勿寫入帳密、權杖或私人資料。

### 原圖上傳範例

沿用 01c83af 的單圖流程與 d65d3dd 的多圖流程。直接從 Codex 可讀取的附件或專案原檔取得圖片，直接推送 GitHub，不經 Google Drive。先確認能讀取圖片資料再發布，不用文字封面替代原圖。
依照 `scripts/optimize-images.py` 的規格保留原圖比例和署名，產生 WebP 主圖及最長邊 640px 的縮圖。將縮圖存入 `public/images/articles/thumbnails/`，更新 `lib/data/imageThumbnails.ts`，與文章、主圖一起提交。核對列表使用縮圖、全文使用大圖，兩處均為同一幅原作。

### 最新語錄發布紀錄

| 日期 | 文章 | 發布提交 | 圖片狀態 |
| --- | --- | --- | --- |
| 2026-12-26 | 一座山，不需要向風證明自己的高度。 | c4d7293 | Facebook 插畫 |
| 2026-12-24 | 願我們在理解世界的同時，也不忘擁抱自己。 | c4d7293 | Facebook 插畫 |
| 2026-12-23 | 你不需要成為一道完美的光，只需要勇敢地綻放屬於自己的色彩。 | c4d7293 | Facebook 插畫 |
| 2026-12-23 | 喜歡蝴蝶的話，你該做的是種花，而不是抓蝴蝶。 | c4d7293 | Facebook 插畫 |
| 2026-12-22 | 真心對你好的人，都在細節裡。 | c4d7293 | Facebook 插畫 |
| 2026-12-20 | 不辜負自己的熱愛 | 本次 | 月亮畫室，Facebook 貼文 1062930800182893 |
| 2026-12-20 | 愛從來不是選擇，而是堅定。 | c4d7293 | Facebook 插畫 |
| 2026-12-23 | 獨處，是歷經繁華之後，依然能夠安享清寂的能力 | 77c9d09 | 列表及全文已換成草帽女孩閉眼、城市與信封插畫，Facebook 1063895826753057 |
| 2026-12-16 | 風雲變色開創新局，墨守成規難成新局。 | 481a2d2 | 已補風雲封面與原貼文相簿（地圖、開門、路標、雨後） |
| 2026-11-30 | 學會接受喜歡會褪色 | 784c7e7 | 已補 Facebook 插畫 |

efa3961 與 ca15f73 補上全文主圖欄位。三篇在正式網站均已核對列表、全文主圖載入與三篇原文。

本批使用作者提供的 Facebook 公開貼文 og:image，先核對貼文文字與插畫，再下載到專案。600px JPEG 已小於縮圖上限，列表與全文共用同檔。有 Facebook 連結時，核對公開嵌入貼文 plugins/post.php 的 abbr[data-utime]，以 Asia/Taipei 計算日期。多圖請核對相簿順序。此批八篇均已核對。

### 文章標題排版

語錄標題從插畫或原文取意，盡量在十二字內。保留正文，列表與全文使用同一標題。完整顯示插畫，日期、標題與閱讀入口置中緊湊排列，不預留空行。所有分類標題自然均衡換行，不用行數限制或省略號。此次精簡 26 篇語錄標題。

### New 更新標記

npm run build 與 npm run dev 會從 Git 歷史產生 recentContent.json。新增文章使用新的唯一 id，修改文章保留原 id。卡片、全文、全部文章與所屬分類自新增或最後修改文章、替換圖片起顯示 24 小時，維護紀錄單獨計算且同一 24 小時效期。其他導覽入口依 scripts/recent-content.mjs 的內容路徑判斷，新增分頁時同步補上對應路徑。不要手動改 generated JSON 或每日重新設定時間。 商品型錄亦依實際 Git 更新顯示 New：分類、兩個主導覽捷徑、異動商品卡與詳情均共用 24 小時期限；同商品多款式以最新實際異動為準。系統維護入口依最新維護紀錄獨立顯示 New。

### 最新MV 發布紀錄

《在煙火之前》已更正為完整版 ii1sWDL21n4（封面、播放及連結）。Facebook 貼文 1063174626825177 未提供公開發文時間，依其預覽圖時間（台灣 2026-12-21 05:39）暫列 12/21。

2026-12-27〈一起來跳舞〉依作者提供的 Shorts I_2Eqmz0s9o 與 Instagram DhapmJ7k58d 獨立刊登。此 Shorts 僅供〈一起來跳舞〉使用。

全文視窗由上至下置中排列 New ✦、分類框、日期、標題。New 在框外上方，過期不保留空行。

### 首頁輪播

首張使用既有滿版影片與原聲，約 61 秒後接續七張原圖，每張 6.2 秒。不再顯示首頁原聲按鈕或提示；主動嘗試有聲播放、被瀏覽器拒絕則靜音保留視覺並在首次真實點擊／按鍵重試。不可繞過 iOS 或其他瀏覽器自動播放限制。點「瞭解更多」先靜音及停止首頁影片，再以站內導航進入內頁。
一般內頁右上方既有音樂播放器預設自動嘗試播放；真實播放狀態以播放器事件為準，受限用首次真實手勢重試。跨一般分頁不重建、不換曲；訪客手動停止保留至同一瀏覽器分頁結束，可隨時主動播放、調音量或選歌。首頁、森林冒險/獨立遊戲或賀卡頁不啟用共用播放器。文章內獨立 MV／短片視窗期間暫停，關閉且仍有播放意願時再嘗試播放；主動從清單觀看 MV 視同停止背景音樂，不自動接播。維持既有合法素材與播放清單。

## 跨對話接手

開始工作先讀根目錄 [HANDOFF.md](HANDOFF.md)，核對遠端部署分支、近期提交、GitHub Actions 與正式站。使用繁體中文，從訪客實際操作出發，優先檢查手機。先自行查證能找到的資訊，只有缺少關鍵資料或權限才詢問。若只要求報進度，先做唯讀檢查。每次完成或暫停網站工作，更新交接紀錄，讓下一個對話知道從哪裡繼續。

### 短指令「幫我更新網站」

在本專案收到「幫我更新網站」或「更新艾飛樂官網」時，依上節接手。先比對交接、最新提交、正式網站與當次附件或連結，主動查找專案記錄的官方來源可取得的資料。優先完成當次指定的文章、頁面或功能；沒有附加說明時，接續已明確交辦且資料足夠的未完成工作。核對來源、避免重複，測試後依既有流程推送、驗證並更新交接。沒有明確工作時簡報結果，不自行發布未指定的社群貼文。缺少必要資訊時只問缺的部分。
