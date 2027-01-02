export interface CatalogItem { id: string; name: string; category: string; series: string; image: string; price: string | null; shopeeUrl: string | null; description?: string; variantName?: string; variantPrice?: string; groupCover?: string; gallery?: string[]; intro?: string; features?: string[]; size?: string; material?: string; digitalService?: boolean; priceOptions?: { label: string; price: string }[]; }
export const CATALOG: CatalogItem[] = [
{
  "id": "custom-web-design",
  "name": "客製化網頁設計｜艾飛樂 Aifeiler",
  "category": "客製設計服務",
  "series": "客製化網頁設計",
  "image": "/images/catalog/web-design/01.webp",
  "price": "NT$6,500 起跳",
  "shopeeUrl": "https://s.shopee.tw/5VY5ivbMpd",
  "digitalService": true,
  "gallery": [
    "/images/catalog/web-design/01.webp",
    "/images/catalog/web-design/02.webp",
    "/images/catalog/web-design/03.webp",
    "/images/catalog/web-design/04.webp",
    "/images/catalog/web-design/05.webp",
    "/images/catalog/web-design/06.webp"
  ],
  "description": "品牌形象官網、一頁式活動網站、個人作品集、商品型錄／展示、線上預約與互動網站規劃，提供 RWD 響應式網頁設計。",
  "intro": "每個品牌、創作者或服務都有不同需求。請先透過蝦皮聊聊確認用途、功能、預算與交期，再依確認報價下單。所有方案標價均為起跳價格。",
  "priceOptions": [
    {
      "label": "一頁式網站",
      "price": "NT$6,500 起跳"
    },
    {
      "label": "品牌形象官網",
      "price": "NT$12,000 起跳"
    },
    {
      "label": "作品集網站",
      "price": "NT$15,000 起跳"
    },
    {
      "label": "商品型錄網站",
      "price": "NT$20,000 起跳"
    },
    {
      "label": "內容管理後台網站",
      "price": "NT$25,000 起跳"
    },
    {
      "label": "預約服務網站",
      "price": "NT$30,000 起跳"
    },
    {
      "label": "客製化網站",
      "price": "NT$10,000 起跳"
    }
  ],
  "features": [
    "基礎方案包含一頁、最多三區塊、基本響應式設計與一次合理修改；客戶提供素材及文案。",
    "多頁、進階互動、管理後台、金流、網域、主機與第三方服務另行估價。",
    "服務流程：蝦皮聊聊確認需求與預算 → 確認頁面、功能、報價及交期 → 設計製作 → 校稿 → 數位交付。",
    "本商品為客製網頁設計服務，無實體寄送。"
  ]
},
{
  "id": "line-official-account-design",
  "name": "圖文選單設計｜官方帳號選單按鈕｜客製化商家預約選單｜官方設計｜艾飛樂 Aifeiler",
  "category": "客製設計服務",
  "series": "LINE 官方帳號設計",
  "image": "/images/catalog/line-official-account/01.webp",
  "price": "NT$1,000 起跳",
  "shopeeUrl": "https://s.shopee.tw/1qenaiTW3l",
  "digitalService": true,
  "gallery": [
    "/images/catalog/line-official-account/01.webp",
    "/images/catalog/line-official-account/02.webp",
    "/images/catalog/line-official-account/03.webp",
    "/images/catalog/line-official-account/04.webp",
    "/images/catalog/line-official-account/05.webp",
    "/images/catalog/line-official-account/06.webp",
    "/images/catalog/line-official-account/07.webp",
    "/images/catalog/line-official-account/08.webp",
    "/images/catalog/line-official-account/09.webp"
  ],
  "description": "LINE 官方帳號圖文選單設計、帳號基礎建置、自動回覆與關鍵字回覆設定，依品牌需求提供客製化設計與整合服務。",
  "intro": "每個品牌與服務都有不同需求。請先透過艾飛樂官方 LINE 諮詢，確認圖文選單格數、連結、自動回覆、所需功能及交期。所有方案皆為起跳價格，實際依需求報價。",
  "priceOptions": [
    {
      "label": "圖文選單 1～3 格",
      "price": "NT$1,200 起跳"
    },
    {
      "label": "圖文選單 4～6 格",
      "price": "NT$1,800 起跳"
    },
    {
      "label": "自動回覆＋關鍵字回覆設定",
      "price": "NT$1,500 起跳"
    },
    {
      "label": "官方帳號基礎建置",
      "price": "NT$2,500 起跳"
    },
    {
      "label": "圖文選單＋按鈕連結設定",
      "price": "NT$2,990 起跳"
    },
    {
      "label": "官方帳號整合設計方案",
      "price": "NT$4,800 起跳"
    },
    {
      "label": "客製化服務",
      "price": "NT$1,000 起跳"
    }
  ],
  "features": [
    "圖文選單可依品牌需求選擇 1～6 格，搭配品牌色彩、功能與按鈕連結。",
    "可依需求規劃自動回覆、關鍵字回覆、官方帳號基礎建置及整合設計。",
    "服務流程：官方 LINE 諮詢需求 → 確認規格、報價與交期 → 設計與校稿 → 完稿交付。",
    "本商品為客製設計服務，採數位交付，無實體寄送。所有價格均為起跳價格。"
  ]
},
{
  "id": "custom-record-card",
  "name": "客製化顧客資料卡｜艾飛樂 Aifeiler",
  "category": "客製設計服務",
  "series": "客製化顧客資料卡",
  "image": "/images/catalog/custom-record-card/01.webp",
  "price": "NT$500 起跳",
  "shopeeUrl": "https://s.shopee.tw/5qAwM2flmV",
  "digitalService": true,
  "gallery": [
    "/images/catalog/custom-record-card/01.webp",
    "/images/catalog/custom-record-card/02.webp",
    "/images/catalog/custom-record-card/03.webp",
    "/images/catalog/custom-record-card/04.webp",
    "/images/catalog/custom-record-card/05.webp",
    "/images/catalog/custom-record-card/06.webp",
    "/images/catalog/custom-record-card/07.webp",
    "/images/catalog/custom-record-card/08.webp",
    "/images/catalog/custom-record-card/09.webp"
  ],
  "description": "打造專屬顧客資料卡，讓顧客基本資料、服務確認及客製化紀錄更有條理，也能呈現店家的品牌質感。",
  "intro": "適用半永久紋繡、除毛、施作紀錄與客製化品牌資料卡。請先透過官方 LINE 確認需求、報價及交期；設計費與印刷費分開，以上設計商品不含印刷費。",
  "priceOptions": [
    {
      "label": "通用施作表格",
      "price": "NT$500 起跳"
    },
    {
      "label": "既有款式文字／配色客製",
      "price": "NT$800 起跳"
    },
    {
      "label": "標準 A4 雙面客製設計",
      "price": "NT$1,200 起跳"
    },
    {
      "label": "全新品牌專屬版型",
      "price": "NT$1,800 起跳"
    },
    {
      "label": "客製化印刷／設計",
      "price": "NT$2,000 起跳"
    }
  ],
  "features": [
    "A4 正反面客製設計",
    "可加入店名、Logo、QR Code",
    "可調整配色、版型、文字及表格欄位",
    "提供高解析度完稿，印刷紙材與數量可另行討論",
    "下單前請先確認需求與報價，以上設計商品不含印刷費。"
  ],
  "size": "A4（210 × 297 mm）正反面"
},
{
  "id": "social-content-design",
  "name": "社群設計｜文案＋圖片一次完成｜商品貼文・活動宣傳・品牌行銷｜艾飛樂 Aifeiler",
  "category": "客製設計服務",
  "series": "社群圖文設計",
  "image": "/images/catalog/social-design/01.webp",
  "price": "NT$700 起跳",
  "shopeeUrl": "https://s.shopee.tw/50bpQQpxno",
  "digitalService": true,
  "gallery": [
    "/images/catalog/social-design/01.webp",
    "/images/catalog/social-design/02.webp",
    "/images/catalog/social-design/03.webp",
    "/images/catalog/social-design/04.webp",
    "/images/catalog/social-design/05.webp",
    "/images/catalog/social-design/06.webp",
    "/images/catalog/social-design/07.webp",
    "/images/catalog/social-design/08.webp",
    "/images/catalog/social-design/09.webp"
  ],
  "description": "客製化社群圖文設計，提供商品介紹、活動宣傳、品牌行銷等貼文文案及圖片設計，依品牌特色與宣傳需求打造專屬風格。",
  "intro": "每組包含一張社群圖片與一篇貼文文案，可依 Facebook、Instagram 等平台需求調整版面。歡迎先透過官方 LINE 確認需求、報價、交期及修改範圍；所有方案標價均為起跳價格。",
  "priceOptions": [
    {
      "label": "單組（1圖＋1文案）",
      "price": "NT$700 起跳"
    },
    {
      "label": "雙組（2圖＋2文案）",
      "price": "NT$1,300 起跳"
    },
    {
      "label": "三組（3圖＋3文案）",
      "price": "NT$1,800 起跳"
    },
    {
      "label": "五組（5圖＋5文案）",
      "price": "NT$2,900 起跳"
    },
    {
      "label": "客製化長期合作",
      "price": "NT$2,000 起跳"
    },
    {
      "label": "客製化短期合作",
      "price": "NT$2,000 起跳"
    }
  ],
  "features": [
    "適合品牌行銷、商品介紹、餐飲、美業、電商及個人品牌。",
    "每組包含 1 張社群圖片＋1 篇貼文文案，提供多組及長短期客製合作方案。",
    "請提供品牌及商品資訊、宣傳重點、商品照片、Logo、偏好風格與使用平台。",
    "服務流程：需求討論 → 整理文案 → 圖片設計 → 校稿確認 → 數位交付。",
    "本商品為客製數位設計服務，不含廣告投放、社群代發或實體印刷；依實際需求報價。"
  ]
},
{
  "id": "ai-game-website-ebook",
  "name": "用 AI 做出我的第一個遊戲網站｜電子書 — 艾飛樂",
  "category": "電子書",
  "series": "AI 遊戲網站教材",
  "image": "/images/catalog/ai-game-website-ebook/00.webp",
  "price": "NT$380",
  "shopeeUrl": null,
  "digitalService": true,
  "gallery": [
    "/images/catalog/ai-game-website-ebook/00.webp",
    "/images/catalog/ai-game-website-ebook/01.webp",
    "/images/catalog/ai-game-website-ebook/02.webp",
    "/images/catalog/ai-game-website-ebook/03.webp",
    "/images/catalog/ai-game-website-ebook/04.webp",
    "/images/catalog/ai-game-website-ebook/05.webp",
    "/images/catalog/ai-game-website-ebook/06.webp",
    "/images/catalog/ai-game-website-ebook/07.webp",
    "/images/catalog/ai-game-website-ebook/08.webp",
    "/images/catalog/ai-game-website-ebook/09.webp",
    "/images/catalog/ai-game-website-ebook/10.webp"
  ],
  "description": "從一句指令到第一款能玩的遊戲。以艾飛樂實際開發互動遊戲網站的經驗為主軸，帶領初學者從 AI 協作、遊戲構想與指令撰寫，逐步理解製作、測試、修正及 GitHub 網站發布。",
  "intro": "完整電子書教材製作中，即將推出。現階段開放前 10 頁免費試閱，不開放付款或下載完整教材。正式推出後，請透過官方 LINE 聯絡小編辦理付款，收到電子書驗證密碼後，即可在官網驗證並自行下載完整 PDF。",
  "features": [
    "AI 協作與遊戲網站製作入門",
    "操作步驟、畫面與箭頭流程說明",
    "從遊戲規則到指令撰寫、測試和修正",
    "以實際遊戲案例理解 GitHub 網站發布",
    "電子書 PDF 數位教材（無實體寄送）"
  ]
},
  {
    "id": "notebook",
    "name": "線圈筆記本（大）| 你走得慢也沒關係 X 艾飛樂202612",
    "category": "文具紙品",
    "series": "你走得慢也沒關係",
    "image": "/images/catalog/dm/notebook-1.webp",
    "price": "NT$448",
    "shopeeUrl": "https://s.shopee.tw/8AYkqgsSi8",
    "description": "線圈筆記本（大）| 你走得慢也沒關係 X 艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/notebook-1.webp",
      "/images/catalog/dm/notebook-2.webp",
      "/images/catalog/dm/notebook-3.webp"
    ],
    "intro": "你走得慢也沒關係。以小艾的原創插畫為封面，陪伴日常記錄、書寫靈感與計畫。",
    "features": [
      "線圈裝訂，翻頁方便",
      "雙面全彩印刷",
      "適合日常筆記、讀書與工作紀錄"
    ],
    "size": "14.5 × 21 × 0.6 cm",
    "material": "硬紙封面、米黃色道林紙"
  },
  {
    "id": "notebook-small",
    "name": "線圈筆記本（小）｜你走得慢也沒關係 X 艾飛樂 202612",
    "category": "文具紙品",
    "series": "你走得慢也沒關係",
    "image": "/images/catalog/dm/notebook-small-1.webp",
    "price": "NT$381",
    "shopeeUrl": "https://s.shopee.tw/2Laxtrqpe9",
    "description": "線圈筆記本（小）｜你走得慢也沒關係 X 艾飛樂 202612",
    "gallery": [
      "/images/catalog/dm/notebook-small-1.webp"
    ],
    "intro": "你走得慢也沒關係。以小艾走在花間小徑的原創插畫為封面，小尺寸線圈筆記本適合隨身攜帶，記下每天的靈感與心情。",
    "features": [
      "線圈裝訂",
      "原創「你走得慢也沒關係」插畫"
    ]
  },
  {
    "id": "pencil",
    "name": "皮紋筆袋｜內在小孩 X 艾飛樂 202612",
    "category": "文具紙品",
    "series": "內在小孩",
    "image": "/images/catalog/dm/pencil-1.webp",
    "price": "NT$719",
    "shopeeUrl": "https://s.shopee.tw/8KsB2xTXkG",
    "description": "皮紋筆袋｜內在小孩 X 艾飛樂 202612",
    "gallery": [
      "/images/catalog/dm/pencil-1.webp",
      "/images/catalog/dm/pencil-2.webp",
      "/images/catalog/dm/pencil-3.webp",
      "/images/catalog/dm/pencil-4.webp"
    ],
    "intro": "把靈感與溫柔，一起收好。內在小孩系列皮紋筆袋，將小艾的原創圖案帶進書桌與日常收納。",
    "features": [
      "單面全彩印刷",
      "背面為黑色PU皮",
      "拉鍊開合，便於整理文具小物"
    ],
    "size": "21.2 × 12.7 × 0.4 cm",
    "material": "PU皮"
  },
  {
    "id": "key-leather",
    "name": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/key-6.webp",
    "price": "NT$257–340",
    "shopeeUrl": "https://s.shopee.tw/3LTV5xuium",
    "size": "7.7 × 3.6 × 0.1 cm（面）",
    "material": "布面＋PU皮革底部",
    "variantName": "長方形皮鑰匙圈",
    "description": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/key-6.webp",
      "/images/catalog/dm/key-1.webp",
      "/images/catalog/dm/key-2.webp",
      "/images/catalog/dm/key-3.webp",
      "/images/catalog/dm/key-4.webp",
      "/images/catalog/dm/key-5.webp",
      "/images/catalog/dm/key-7.webp",
      "/images/catalog/dm/key-8.webp",
      "/images/catalog/dm/key-9.webp",
      "/images/catalog/dm/key-10.webp",
      "/images/catalog/dm/key-11.webp",
      "/images/catalog/dm/key-12.webp",
      "/images/catalog/dm/key-13.webp",
      "/images/catalog/dm/key-14.webp"
    ],
    "intro": "每次出門，都帶著一點溫柔。內在小孩系列長方形皮鑰匙圈，適合裝飾鑰匙、背包或隨身小物。",
    "features": [
      "小艾原創插畫",
      "金屬鑰匙環",
      "輕巧隨身"
    ],
    "groupCover": "/images/catalog/dm/key-1.webp",
    "variantPrice": "NT$340"
  },
  {
    "id": "painting",
    "name": "正方形掛畫24”X24”｜內在小孩X艾飛樂202612",
    "category": "生活居家",
    "series": "內在小孩",
    "image": "/images/catalog/dm/painting-1.webp",
    "price": "NT$1,502",
    "shopeeUrl": "https://s.shopee.tw/8KsB35GLN0",
    "description": "正方形掛畫24”X24”｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/painting-1.webp",
      "/images/catalog/dm/painting-2.webp",
      "/images/catalog/dm/painting-3.webp",
      "/images/catalog/dm/painting-4.webp"
    ],
    "intro": "給心裡的小孩，一個安放的角落。內在小孩系列正方形掛畫，適合佈置居家、書房或工作空間。",
    "features": [
      "正方形畫面",
      "小艾原創插畫",
      "可搭配居家與書桌旁牆面佈置"
    ],
    "size": "60 × 60 cm；厚度 2.5 cm",
    "material": "油畫布＋木框架"
  },
  {
    "id": "luggage24",
    "name": "24吋/28吋行李箱保護套｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/luggage-3.webp",
    "price": "NT$1,612 起",
    "shopeeUrl": "https://s.shopee.tw/7pvuSCVfaT",
    "variantName": "24 吋行李箱保護套",
    "description": "24吋/28吋行李箱保護套｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/luggage-3.webp",
      "/images/catalog/dm/luggage-1.webp",
      "/images/catalog/dm/luggage-2.webp",
      "/images/catalog/dm/luggage-4.webp",
      "/images/catalog/dm/luggage-5.webp",
      "/images/catalog/dm/luggage-6.webp",
      "/images/catalog/dm/luggage-7.webp"
    ],
    "intro": "兩種尺寸，陪不同的旅程。內在小孩系列24吋行李箱保護套，彈性包覆、底部拉鍊設計，方便穿脫並辨識自己的行李。",
    "features": [
      "高彈力面料",
      "底部拉鍊固定",
      "雙面彩色印刷",
      "本商品為保護套，不含行李箱；選購前先確認尺寸"
    ],
    "size": "39 × 58 × 23 cm",
    "material": "氨綸＋滌綸",
    "groupCover": "/images/catalog/dm/luggage-1.webp"
  },
  {
    "id": "key-acrylic",
    "name": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/key-4.webp",
    "price": "NT$257–340",
    "shopeeUrl": "https://s.shopee.tw/3LTV5xuium",
    "size": "直徑 5 cm",
    "material": "亞加力",
    "variantName": "圓形亞加力鑰匙圈",
    "description": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/key-4.webp",
      "/images/catalog/dm/key-1.webp",
      "/images/catalog/dm/key-2.webp",
      "/images/catalog/dm/key-3.webp",
      "/images/catalog/dm/key-5.webp",
      "/images/catalog/dm/key-6.webp",
      "/images/catalog/dm/key-7.webp",
      "/images/catalog/dm/key-8.webp",
      "/images/catalog/dm/key-9.webp",
      "/images/catalog/dm/key-10.webp",
      "/images/catalog/dm/key-11.webp",
      "/images/catalog/dm/key-12.webp",
      "/images/catalog/dm/key-13.webp",
      "/images/catalog/dm/key-14.webp"
    ],
    "intro": "讓溫柔，透出日常的光。內在小孩系列圓形亞加力鑰匙圈，透明邊緣搭配原創插畫與金屬鏈條。",
    "features": [
      "單面彩印",
      "透明邊緣",
      "金屬鏈條"
    ],
    "groupCover": "/images/catalog/dm/key-1.webp",
    "variantPrice": "NT$308"
  },
  {
    "id": "bag",
    "name": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "category": "袋包系列",
    "series": "內在小孩",
    "image": "/images/catalog/dm/bag-9.webp",
    "price": "NT$592–755",
    "shopeeUrl": "https://s.shopee.tw/60UGGj4udA",
    "variantName": "防水便當保溫袋",
    "description": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/bag-9.webp",
      "/images/catalog/dm/bag-1.webp",
      "/images/catalog/dm/bag-2.webp",
      "/images/catalog/dm/bag-3.webp",
      "/images/catalog/dm/bag-4.webp",
      "/images/catalog/dm/bag-5.webp",
      "/images/catalog/dm/bag-6.webp",
      "/images/catalog/dm/bag-7.webp",
      "/images/catalog/dm/bag-8.webp",
      "/images/catalog/dm/bag-10.webp",
      "/images/catalog/dm/bag-11.webp",
      "/images/catalog/dm/bag-12.webp"
    ],
    "intro": "三種袋型，照顧不同的日常。這款防水便當保溫袋採手提設計，適合攜帶便當與日常餐食。",
    "features": [
      "魔術貼開合",
      "手提設計",
      "原創插畫外觀"
    ],
    "size": "23 × 26 × 14.5 cm",
    "material": "防水尼龍、鋁箔內裡",
    "groupCover": "/images/catalog/dm/bag-1.webp"
  },
  {
    "id": "key-round-leather",
    "name": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/key-2.webp",
    "price": "NT$257–340",
    "shopeeUrl": "https://s.shopee.tw/3LTV5xuium",
    "size": "5 × 5 × 0.1 cm",
    "material": "布面＋PU皮革底部",
    "variantName": "圓皮鑰匙圈",
    "description": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/key-2.webp",
      "/images/catalog/dm/key-1.webp",
      "/images/catalog/dm/key-3.webp",
      "/images/catalog/dm/key-4.webp",
      "/images/catalog/dm/key-5.webp",
      "/images/catalog/dm/key-6.webp",
      "/images/catalog/dm/key-7.webp",
      "/images/catalog/dm/key-8.webp",
      "/images/catalog/dm/key-9.webp",
      "/images/catalog/dm/key-10.webp",
      "/images/catalog/dm/key-11.webp",
      "/images/catalog/dm/key-12.webp",
      "/images/catalog/dm/key-13.webp",
      "/images/catalog/dm/key-14.webp"
    ],
    "intro": "小小的陪伴，剛好放進日常。內在小孩系列圓皮鑰匙圈，布面印刷搭配PU皮革底部。",
    "features": [
      "正面全彩印刷",
      "細緻車線",
      "金屬鑰匙環"
    ],
    "groupCover": "/images/catalog/dm/key-1.webp",
    "variantPrice": "NT$340"
  },
  {
    "id": "lunch",
    "name": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "category": "袋包系列",
    "series": "內在小孩",
    "image": "/images/catalog/dm/bag-8.webp",
    "price": "NT$592–755",
    "shopeeUrl": "https://s.shopee.tw/60UGGj4udA",
    "variantName": "午餐包",
    "description": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/bag-8.webp",
      "/images/catalog/dm/bag-1.webp",
      "/images/catalog/dm/bag-2.webp",
      "/images/catalog/dm/bag-3.webp",
      "/images/catalog/dm/bag-4.webp",
      "/images/catalog/dm/bag-5.webp",
      "/images/catalog/dm/bag-6.webp",
      "/images/catalog/dm/bag-7.webp",
      "/images/catalog/dm/bag-9.webp",
      "/images/catalog/dm/bag-10.webp",
      "/images/catalog/dm/bag-11.webp",
      "/images/catalog/dm/bag-12.webp"
    ],
    "intro": "內在小孩系列午餐包，將原創插畫和日常餐具收納結合。拉鍊、肩帶與側袋便於出門攜帶。",
    "features": [
      "拉鍊開合",
      "肩帶",
      "側袋"
    ],
    "size": "19 × 25 × 8 cm",
    "material": "聚酯纖維",
    "groupCover": "/images/catalog/dm/bag-1.webp"
  },
  {
    "id": "pillow",
    "name": "16 x 24吋長形抱枕｜內在小孩X艾飛樂202612",
    "category": "生活居家",
    "series": "內在小孩",
    "image": "/images/catalog/dm/pillow-original-1.webp",
    "price": "NT$898",
    "shopeeUrl": null,
    "description": "16 x 24吋長形抱枕｜內在小孩X艾飛樂202612",
    "intro": "讓喜歡的角落，多一份安心。內在小孩系列長形抱枕，以小艾的原創插畫點綴沙發、房間與休息空間。",
    "size": "16 × 24 吋",
    "gallery": [
      "/images/catalog/dm/pillow-original-1.webp",
      "/images/catalog/dm/pillow-original-2.webp",
      "/images/catalog/dm/pillow-original-3.webp",
      "/images/catalog/dm/pillow-original-4.webp"
    ]
  },
  {
    "id": "tag",
    "name": "方形木質行李牌｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/tag-1.webp",
    "price": "NT$480",
    "shopeeUrl": "https://s.shopee.tw/4fysgB3op8",
    "description": "方形木質行李牌｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/tag-1.webp",
      "/images/catalog/dm/tag-2.webp",
      "/images/catalog/dm/tag-3.webp"
    ],
    "intro": "讓自己的行李，一眼就認得。內在小孩系列方形木質行李牌，以原創插畫為行李增添辨識度。",
    "features": [
      "配備掛繩，方便繫掛",
      "圖案清晰，適合旅行箱及隨身袋"
    ],
    "size": "6 × 9.5 × 0.3 cm",
    "material": "木"
  },
  {
    "id": "key-wood",
    "name": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/key-1.webp",
    "price": "NT$257–340",
    "shopeeUrl": "https://s.shopee.tw/3LTV5xuium",
    "variantName": "木長方形鑰匙圈",
    "description": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/key-1.webp",
      "/images/catalog/dm/key-2.webp",
      "/images/catalog/dm/key-3.webp",
      "/images/catalog/dm/key-4.webp",
      "/images/catalog/dm/key-5.webp",
      "/images/catalog/dm/key-6.webp",
      "/images/catalog/dm/key-7.webp",
      "/images/catalog/dm/key-8.webp",
      "/images/catalog/dm/key-9.webp",
      "/images/catalog/dm/key-10.webp",
      "/images/catalog/dm/key-11.webp",
      "/images/catalog/dm/key-12.webp",
      "/images/catalog/dm/key-13.webp",
      "/images/catalog/dm/key-14.webp"
    ],
    "intro": "留一點溫暖，給每天的自己。內在小孩系列木長方形鑰匙圈，呈現自然木質邊緣與小艾原創插畫。",
    "features": [
      "正面全彩印刷",
      "金屬鑰匙環"
    ],
    "size": "7 × 3 × 0.3 cm",
    "material": "木質",
    "groupCover": "/images/catalog/dm/key-1.webp",
    "variantPrice": "NT$257"
  },
  {
    "id": "tote",
    "name": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "category": "袋包系列",
    "series": "內在小孩",
    "image": "/images/catalog/dm/bag-7.webp",
    "price": "NT$592–755",
    "shopeeUrl": "https://s.shopee.tw/60UGGj4udA",
    "variantName": "保溫便當手提包",
    "description": "防水便當保溫袋/午餐包/保溫便當手提包|內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/bag-7.webp",
      "/images/catalog/dm/bag-1.webp",
      "/images/catalog/dm/bag-2.webp",
      "/images/catalog/dm/bag-3.webp",
      "/images/catalog/dm/bag-4.webp",
      "/images/catalog/dm/bag-5.webp",
      "/images/catalog/dm/bag-6.webp",
      "/images/catalog/dm/bag-8.webp",
      "/images/catalog/dm/bag-9.webp",
      "/images/catalog/dm/bag-10.webp",
      "/images/catalog/dm/bag-11.webp",
      "/images/catalog/dm/bag-12.webp"
    ],
    "intro": "把午餐的溫暖，帶到喜歡的地方。內在小孩系列保溫便當手提包搭配加寬底部與鋁箔內裡。",
    "features": [
      "魔術貼開合",
      "加寬底部",
      "手提設計"
    ],
    "size": "30.5 × 22.7 × 12.3 cm",
    "material": "防水尼龍、鋁箔內裡",
    "groupCover": "/images/catalog/dm/bag-1.webp"
  },
  {
    "id": "curtain",
    "name": "47x31吋門簾｜內在小孩X艾飛樂202612",
    "category": "生活居家",
    "series": "內在小孩",
    "image": "/images/catalog/dm/curtain-original-1.webp",
    "price": "NT$1,120",
    "shopeeUrl": null,
    "description": "47x31吋門簾｜內在小孩X艾飛樂202612",
    "intro": "讓家的入口，多一份溫柔。內在小孩系列門簾，將原創插畫帶入居家門口與空間區隔。",
    "size": "47 × 31 吋",
    "gallery": [
      "/images/catalog/dm/curtain-original-1.webp",
      "/images/catalog/dm/curtain-original-2.webp",
      "/images/catalog/dm/curtain-original-3.webp"
    ]
  },
  {
    "id": "umbrella",
    "name": "摺疊傘/自動開收摺疊傘｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/umbrella-4.webp",
    "price": "NT$1,133 起",
    "shopeeUrl": "https://s.shopee.tw/W9JiTksXX",
    "variantName": "三摺傘",
    "description": "摺疊傘/自動開收摺疊傘｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/umbrella-4.webp",
      "/images/catalog/dm/umbrella-1.webp",
      "/images/catalog/dm/umbrella-2.webp",
      "/images/catalog/dm/umbrella-3.webp",
      "/images/catalog/dm/umbrella-5.webp",
      "/images/catalog/dm/umbrella-6.webp",
      "/images/catalog/dm/umbrella-7.webp"
    ],
    "intro": "兩種開收方式，同一份溫柔。內在小孩系列摺疊傘，三摺結構便於隨身收納。",
    "features": [
      "三摺設計",
      "8片傘面",
      "小艾原創插畫"
    ],
    "size": "傘面直徑 105 cm；長度 63 cm",
    "material": "鋼製框架",
    "groupCover": "/images/catalog/dm/umbrella-1.webp"
  },
  {
    "id": "cards",
    "name": "撲克牌｜內在小孩X艾飛樂202612",
    "category": "牌卡桌遊",
    "series": "內在小孩",
    "image": "/images/catalog/dm/cards-1.webp",
    "price": "NT$908",
    "shopeeUrl": "https://s.shopee.tw/60UGGmYhl3",
    "size": "牌卡 5.7 × 8.6 cm；收納盒 6.5 × 9 × 2.3 cm",
    "description": "撲克牌｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/cards-1.webp",
      "/images/catalog/dm/cards-2.webp"
    ],
    "intro": "把童心，留在每一次相聚。內在小孩系列撲克牌，正背面光滑，印刷鮮亮。搭配插畫收納盒，適合親友多人同樂。",
    "features": [
      "正背面光滑",
      "印刷鮮亮",
      "適用年齡：14 歲（含）以上"
    ],
    "material": "PVC銅版紙"
  },
  {
    "id": "key-rect-acrylic",
    "name": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/key-8.webp",
    "price": "NT$257–340",
    "shopeeUrl": "https://s.shopee.tw/3LTV5xuium",
    "variantName": "長方形亞加力鑰匙圈",
    "description": "長方形皮/圓形亞加力/圓皮/木長方形/長方形亞加力鑰匙圈｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/key-8.webp",
      "/images/catalog/dm/key-1.webp",
      "/images/catalog/dm/key-2.webp",
      "/images/catalog/dm/key-3.webp",
      "/images/catalog/dm/key-4.webp",
      "/images/catalog/dm/key-5.webp",
      "/images/catalog/dm/key-6.webp",
      "/images/catalog/dm/key-7.webp",
      "/images/catalog/dm/key-9.webp",
      "/images/catalog/dm/key-10.webp",
      "/images/catalog/dm/key-11.webp",
      "/images/catalog/dm/key-12.webp",
      "/images/catalog/dm/key-13.webp",
      "/images/catalog/dm/key-14.webp"
    ],
    "intro": "讓喜歡的故事，閃著日常的光。內在小孩系列長方形亞加力鑰匙圈，透明邊緣讓圖案更具層次。",
    "features": [
      "單面彩印",
      "透明邊緣",
      "金屬鏈條"
    ],
    "size": "7 × 3 × 0.3 cm",
    "material": "亞加力",
    "groupCover": "/images/catalog/dm/key-1.webp",
    "variantPrice": "NT$340"
  },
  {
    "id": "duvet",
    "name": "被套｜內在小孩X艾飛樂202612",
    "category": "生活居家",
    "series": "內在小孩",
    "image": "/images/catalog/dm/duvet-1.webp",
    "price": "NT$1,902",
    "shopeeUrl": "https://s.shopee.tw/1D37n37rS",
    "description": "被套｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/duvet-1.webp",
      "/images/catalog/dm/duvet-2.webp",
      "/images/catalog/dm/duvet-3.webp",
      "/images/catalog/dm/duvet-4.webp"
    ],
    "intro": "把安心，輕輕蓋在日常。內在小孩系列被套，以原創插畫裝點休息空間，呈現柔和的居家氛圍。",
    "features": [
      "單面彩色印刷",
      "隱藏式拉鍊設計",
      "正反面不同設計"
    ],
    "size": "150 × 200 cm",
    "material": "滌綸"
  },
  {
    "id": "luggage28",
    "name": "24吋/28吋行李箱保護套｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/luggage-4.webp",
    "price": "NT$1,612 起",
    "shopeeUrl": "https://s.shopee.tw/7pvuSCVfaT",
    "variantName": "28 吋行李箱保護套",
    "description": "24吋/28吋行李箱保護套｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/luggage-4.webp",
      "/images/catalog/dm/luggage-1.webp",
      "/images/catalog/dm/luggage-2.webp",
      "/images/catalog/dm/luggage-3.webp",
      "/images/catalog/dm/luggage-5.webp",
      "/images/catalog/dm/luggage-6.webp",
      "/images/catalog/dm/luggage-7.webp"
    ],
    "intro": "兩種尺寸，陪不同的旅程。內在小孩系列28吋行李箱保護套，彈性包覆、底部拉鍊設計，讓旅途帶上小艾的陪伴。",
    "features": [
      "高彈力面料",
      "底部拉鍊固定",
      "雙面彩色印刷",
      "本商品為保護套，不含行李箱；選購前先確認尺寸"
    ],
    "size": "47 × 65 × 26 cm",
    "material": "氨綸＋滌綸",
    "groupCover": "/images/catalog/dm/luggage-1.webp"
  },
  {
    "id": "passport",
    "name": "帶掛繩多功能證件套｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/passport-1.webp",
    "price": "NT$742",
    "shopeeUrl": "https://s.shopee.tw/1W1quHmgxL",
    "description": "帶掛繩多功能證件套｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/passport-1.webp",
      "/images/catalog/dm/passport-2.webp",
      "/images/catalog/dm/passport-3.webp",
      "/images/catalog/dm/passport-4.webp"
    ],
    "intro": "每一次出發，都帶著安心。內在小孩系列帶掛繩多功能證件套，適合整理護照、卡片、票據及旅程中的隨身小物。",
    "features": [
      "多層收納、卡片票據整理",
      "雙拉鍊與外部口袋設計",
      "掛繩方便手拿攜帶"
    ],
    "size": "12 × 23 × 2 cm",
    "material": "滌綸"
  },
  {
    "id": "umbrella-auto",
    "name": "摺疊傘/自動開收摺疊傘｜內在小孩X艾飛樂202612",
    "category": "旅行小物",
    "series": "內在小孩",
    "image": "/images/catalog/dm/umbrella-5.webp",
    "price": "NT$1,133 起",
    "shopeeUrl": "https://s.shopee.tw/W9JiTksXX",
    "variantName": "自動開收摺疊傘",
    "description": "摺疊傘/自動開收摺疊傘｜內在小孩X艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/umbrella-5.webp",
      "/images/catalog/dm/umbrella-1.webp",
      "/images/catalog/dm/umbrella-2.webp",
      "/images/catalog/dm/umbrella-3.webp",
      "/images/catalog/dm/umbrella-4.webp",
      "/images/catalog/dm/umbrella-6.webp",
      "/images/catalog/dm/umbrella-7.webp"
    ],
    "intro": "雨天也帶著自己的故事。內在小孩系列自動開收摺疊傘，按鍵式自動開收，方便日常出門。",
    "features": [
      "按鍵式自動開收",
      "8片傘面",
      "小艾原創插畫"
    ],
    "size": "傘面直徑 105 cm；長度 54.5 cm",
    "material": "鋼製框架",
    "groupCover": "/images/catalog/dm/umbrella-1.webp"
  },
  {
    "id": "slow-key",
    "name": "長方形皮鑰匙圈｜你走得慢沒關係",
    "category": "隨身配件",
    "series": "你走得慢也沒關係",
    "image": "/images/catalog/dm/slow-key-full.webp",
    "price": "NT$340",
    "shopeeUrl": null,
    "description": "長方形皮鑰匙圈｜你走得慢沒關係",
    "gallery": [
      "/images/catalog/dm/slow-key-full.webp"
    ],
    "intro": "以「你走得慢沒關係」插畫搭配長方形皮鑰匙圈，為鑰匙與隨身小物增添溫柔的陪伴。"
  },
  {
    "id": "slow-badge",
    "name": "證件套連頸繩｜你走得慢沒關係",
    "category": "隨身配件",
    "series": "你走得慢也沒關係",
    "image": "/images/catalog/dm/slow-badge-full.webp",
    "price": "NT$611",
    "shopeeUrl": null,
    "description": "證件套連頸繩｜你走得慢沒關係",
    "gallery": [
      "/images/catalog/dm/slow-badge-full.webp"
    ],
    "intro": "柔和的花間小徑插畫搭配頸繩證件套，方便隨身攜帶證件。"
  },
  {
    "id": "slow-tag",
    "name": "行李牌｜你走得慢也沒關係 X 艾飛樂202612",
    "category": "旅行小物",
    "series": "你走得慢也沒關係",
    "image": "/images/catalog/dm/slow-tag-full.webp",
    "price": "NT$512",
    "shopeeUrl": null,
    "description": "行李牌｜你走得慢也沒關係 X 艾飛樂202612",
    "gallery": [
      "/images/catalog/dm/slow-tag-full.webp"
    ],
    "intro": "以原創小艾插畫裝飾行李牌，陪伴每一次出發。"
  },
  {
    "id": "phone15pro",
    "name": "iPhone 15 Pro 手機殼｜內在小孩 X 艾飛樂 202612",
    "category": "隨身配件",
    "series": "內在小孩",
    "image": "/images/catalog/dm/phone15pro-original-1.webp",
    "price": "NT$585",
    "shopeeUrl": null,
    "description": "iPhone 15 Pro 手機殼｜內在小孩 X 艾飛樂 202612",
    "gallery": [
      "/images/catalog/dm/phone15pro-original-1.webp",
      "/images/catalog/dm/phone15pro-original-2.webp",
      "/images/catalog/dm/phone15pro-original-3.webp",
      "/images/catalog/dm/phone15pro-original-4.webp"
    ],
    "intro": "內在小孩原創插畫手機殼，適用 iPhone 15 Pro。"
  }
];
export const CATALOG_CATEGORIES = ["全部","生活居家","隨身配件","文具紙品","袋包系列","旅行小物","牌卡桌遊","數位貼圖","客製設計服務","電子書"];

export function catalogGroupKey(item: CatalogItem) {
  return item.variantName && item.shopeeUrl ? item.shopeeUrl : item.id;
}
export function groupCatalog(items: CatalogItem[]) {
  const seen = new Set<string>();
  return items.filter(item => {
    const group = catalogGroupKey(item);
    if (seen.has(group)) return false;
    seen.add(group); return true;
  });
}
