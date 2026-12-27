# 艾飛樂官網交接

專案 `kitty840219-web/aifeiler-official`，部署分支 `claude/esim-phone-network-idg4ui`。正式站 https://www.aifeiler-design.com/ 。文章與操作偏好見 [AGENTS.md](AGENTS.md)。

## 接手方式

1. 先確認倉庫和分支，讀遠端最新版本。可用 GitHub 連接器，或執行 `git fetch origin`、`git status -sb` 和 `git log -10 --oneline origin/claude/esim-phone-network-idg4ui`。保留尚未提交的工作。
2. 核對 [Actions](https://github.com/kitty840219-web/aifeiler-official/actions) 的建置、Pages 發布與正式網址。交接內容若已過時，以最新證據更新。不要把已推送當成已上線，也不要把手機模擬當作實機驗證。
3. 依當次指令工作。回報進度時區分已完成、待驗證、阻礙與下一步。更新後給正式頁面連結，除非另有要求不附截圖。
4. 每次交接更新下方摘要，寫明台灣日期、相關提交、測試環境、結果與下一個可執行步驟。純文件補記可用 [skip ci]。不要記錄憑證、私人對話或個資。

## 2026-12-27 進度

- 首頁原聲（6a5cad9）已部署。首頁影片保留原聲，輪播切圖不停止，內頁音樂由訪客點歌。Chromium 允許播放時有聲，模擬拒播時須點擊。使用者先前回報開頁無聲，最新版本未經實體 iPhone Safari 驗證。下次先確認首次進入、重載、切圖與靜音，記錄播放是否被拒絕。不要保證所有裝置都能無互動開聲。
- 文章頁 https://www.aifeiler-design.com/works/ 已更新語錄、獨處原圖、月亮畫室、兩篇 MV、置中分行及七天 New。詳見 AGENTS.md。待核對《在煙火之前》Facebook 實際發文日期，目前 12/21 依預覽圖時間暫列。
- 塔羅 AI 解牌仍待修復。正式站來源的 OPTIONS 回應仍允許舊 GitHub Pages 網域。若接續此工作，先比對 cloudflare-worker/index.js 與實際部署，核對 Cloudflare 存取權限，修復後從正式網域測試預檢、實際解牌與斷線備援。以合成問題確認逐題回答，避免重複表單或空泛解讀。

已在 AGENTS.md 設定「幫我更新網站」短指令。進入本專案後依此接手，無須重述歷史。

## 2026-12-27 14:14 全面更新預覽

- 以 `82e4e30` 正式來源版本為基礎，保留首頁影片與原聲設定，新增周邊、最新文章/MV、作品集、合作、塔羅及遊戲快捷入口；手機浮動社群改為可展開，不遮蓋整段內容。
- 周邊頁加入 12/31–2/28 限時預購原圖與商品分類，保留手機殼、LINE 貼圖、原有每日一句及合作區；新增詢問及原商店連結，不自行設定售價或庫存。作品集新增官方原版及 Pop Up Asia 手帳封面插畫專訪。聯絡表單區分既有素材剪輯、AI 影片和社群圖文；電話/聯絡時段選填，桌面複製失敗提供手動方式，仍由訪客自己送出 LINE。
- 本機 Next 靜態建置、TypeScript 與 18 項既有測試通過；Lint 0 errors（兩個既有警告）。Chromium 390×844 手機模擬與桌面確認首頁入口、商品原圖、社群收合、作品集連結、文字詢價表單（合成資料，未傳送），無頁面錯誤。未驗證實體 iPhone。
- 正式站仍為原版，正式網址可讀。正式網域對 Worker 的 OPTIONS 回傳 204 但 Access-Control-Allow-Origin 仍為舊 GitHub 網域；本機無 Cloudflare 部署憑證，尚未部署 Worker 或驗證實際 Gemini 解牌。下一步確認預覽後走 PR 檢查與正式發布；另取得 Cloudflare 授權更新 Worker 後測試逐題解牌。
