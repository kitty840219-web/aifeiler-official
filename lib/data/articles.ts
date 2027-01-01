export type Article = {
  id: string;
  title: string;
  date: string;
  publishedAt?: string;
  tag: string;
  excerpt: string;
  body: string[];
  image?: string;
  heroImage?: string;
  youtubeId?: string;
  galleryImages?: Array<{ src: string; alt: string; aspect?: "portrait" | "landscape" | "square" }>;
  link?: { href: string; label: string };
  primaryLink?: { href: string; label: string };
  links?: Array<{ href: string; label: string }>;
};

export const ARTICLES: Article[] = [
{
  "id": "quote-new-year-bloom-20261231",
  "title": "在自己的季節裡，安靜而自由地盛開",
  "date": "2026-12-31",
  "publishedAt": "2026-12-31T23:06:26+08:00",
  "tag": "最新語錄",
  "image": "/images/articles/quote-new-year-bloom-20261231.webp",
  "heroImage": "/images/articles/quote-new-year-bloom-20261231.webp",
  "excerpt": "讓走過的四季，成為歲月的書籤。",
  "body": [
    "讓走過的四季，成為歲月的書籤。",
    "願在新的日子裡，像一朵不問花期的花，不與風競速，不向時間借答案，只在自己的季節裡，安靜而自由地盛開。",
    "願往後的每一寸光陰，皆有清風可枕，有星辰可望，有未寫完的詩，也有尚未抵達的遠方。",
    "讓過往成為養分，讓未知留給想像。"
  ],
  "links": [
    {
      "href": "https://www.facebook.com/1070211872788119/posts/1074278562381450",
      "label": "前往 Facebook 原貼文 →"
    },
    {
      "href": "https://www.instagram.com/p/Dhngg7fsZ74/",
      "label": "前往 Instagram 原貼文 →"
    }
  ]
},
{
  "id": "service-social-content-design-20261231",
  "title": "艾飛樂 Aifeiler｜社群設計・文案＋圖片一次完成",
  "date": "2026-12-31",
  "tag": "服務資訊",
  "image": "/images/catalog/social-design/01.webp",
  "heroImage": "/images/catalog/social-design/01.webp",
  "excerpt": "讓每一則貼文，都成為品牌的質感名片。社群圖片與文案一次完成，NT$700 起跳。",
  "body": [
    "想經營社群，卻不知道如何寫文案、設計圖片？",
    "艾飛樂提供客製化社群圖文設計，從宣傳重點、文案企劃到視覺設計，依品牌特色與商品需求，打造專屬的社群內容。",
    "✦ 商品貼文設計\n✦ 活動宣傳文案及圖片\n✦ 品牌形象與行銷圖文\n✦ 餐飲、美業、電商與個人工作室\n✦ 長期及短期客製合作",
    "每組包含 1 張社群圖片＋1 篇貼文文案，可依 Facebook、Instagram 等平台需求調整版面。",
    "設計方案（皆為起跳價）\n・單組（1圖＋1文案）｜NT$700 起跳\n・雙組（2圖＋2文案）｜NT$1,300 起跳\n・三組（3圖＋3文案）｜NT$1,800 起跳\n・五組（5圖＋5文案）｜NT$2,900 起跳\n・客製化長期合作｜NT$2,000 起跳\n・客製化短期合作｜NT$2,000 起跳",
    "請先提供品牌及商品資訊、宣傳重點、商品照片、Logo 與喜歡的風格。我們會先確認需求、交期及報價，再進行設計與校稿。",
    "本服務為數位設計，不含廣告投放、社群代發與實體印刷。\n歡迎洽詢官方 LINE：@153yhemn"
  ],
  "galleryImages": [
    {
      "src": "/images/catalog/social-design/02.webp",
      "alt": "餐飲美食社群貼文設計",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/03.webp",
      "alt": "美容保養品牌社群圖文",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/04.webp",
      "alt": "品牌商品與活動宣傳",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/05.webp",
      "alt": "一組內容交付項目",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/06.webp",
      "alt": "設計所需素材",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/07.webp",
      "alt": "下單數量說明",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/08.webp",
      "alt": "設計製作流程",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/social-design/09.webp",
      "alt": "下單前注意事項",
      "aspect": "square"
    }
  ],
  "primaryLink": {
    "href": "https://lin.ee/uOHsP7k",
    "label": "官方 LINE 諮詢與報價 →"
  },
  "links": [
    {
      "href": "https://lin.ee/uOHsP7k",
      "label": "官方 LINE 諮詢與報價（@153yhemn） →"
    },
    {
      "href": "https://www.aifeiler-design.com/works/catalog/social-content-design/",
      "label": "查看社群設計商品及方案 →"
    },
    {
      "href": "https://s.shopee.tw/50bpQQpxno",
      "label": "前往蝦皮商品頁 →"
    }
  ]
},
{
  "id": "service-custom-record-card-20261231",
  "title": "艾飛樂 Aifeiler｜客製化顧客資料卡設計",
  "date": "2026-12-31",
  "tag": "服務資訊",
  "image": "/images/catalog/custom-record-card/01.webp",
  "heroImage": "/images/catalog/custom-record-card/01.webp",
  "excerpt": "讓每一次服務，都留下有質感的專業紀錄。客製化顧客資料卡，設計費 NT$500 起跳。",
  "body": [
    "讓每一次服務，都留下有質感的專業紀錄。",
    "打造專屬顧客資料卡，讓顧客基本資料、服務確認及客製化紀錄更有條理，也能呈現店家的品牌質感。",
    "✦ 半永久紋繡顧客資料卡\n✦ 除毛顧客資料卡\n✦ 美業通用施作紀錄表\n✦ 客製化品牌顧客資料卡",
    "・A4 正反面客製設計\n・可加入店名、Logo、QR Code\n・可調整配色、版型、文字及表格欄位\n・提供高解析度完稿，印刷紙材與數量可另行討論",
    "設計費 NT$500 起跳，實體印刷依紙材與數量另行報價。以上設計商品不含印刷費。",
    "歡迎洽詢官方 LINE：@153yhemn"
  ],
  "galleryImages": [
    {
      "src": "/images/catalog/custom-record-card/02.webp",
      "alt": "大理石半永久紋繡顧客資料卡",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/03.webp",
      "alt": "霧藍除毛顧客資料卡",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/04.webp",
      "alt": "美業通用藕粉施作表格",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/05.webp",
      "alt": "鼠尾草綠客製化資料卡",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/06.webp",
      "alt": "紙材與印刷選擇",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/07.webp",
      "alt": "A4 資料卡手持合成示意",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/08.webp",
      "alt": "客製化服務先聊聊討論",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/custom-record-card/09.webp",
      "alt": "客製化資料卡注意事項",
      "aspect": "square"
    }
  ],
  "primaryLink": {
    "href": "https://lin.ee/uOHsP7k",
    "label": "官方 LINE 諮詢與報價 →"
  },
  "links": [
    {
      "href": "https://lin.ee/uOHsP7k",
      "label": "官方 LINE 諮詢與報價（@153yhemn） →"
    },
    {
      "href": "https://www.aifeiler-design.com/works/catalog/custom-record-card/",
      "label": "查看客製化資料卡商品及方案 →"
    },
    {
      "href": "https://s.shopee.tw/5qAwM2flmV",
      "label": "前往蝦皮商品頁 →"
    }
  ]
},
{
  "id": "service-line-official-account-design-20261231",
  "title": "艾飛樂 Aifeiler｜LINE 官方帳號客製化設計",
  "date": "2026-12-31",
  "tag": "服務資訊",
  "image": "/images/catalog/line-official-account/01.webp",
  "heroImage": "/images/catalog/line-official-account/01.webp",
  "excerpt": "你的官方 LINE，不只是一個聊天視窗，更是顧客認識品牌的第一個入口。客製化服務 NT$1,000 起跳。",
  "body": [
    "你的官方 LINE，不只是一個聊天視窗，更是顧客認識品牌的第一個入口。",
    "讓預約、商品、服務與聯絡資訊一鍵就能找到。艾飛樂依照不同品牌的需求，為你打造具有質感、清楚好操作的專屬 LINE 圖文選單。",
    "✦ 客製化圖文選單設計\n✦ 商家預約、商品購物選單\n✦ 官方帳號基礎建置\n✦ 按鈕連結、歡迎訊息設定\n✦ 自動回覆與關鍵字回覆設定",
    "適合美容美業、餐飲店家、電商品牌、個人工作室及各類商家。",
    "💰 客製化服務 NT$1,000 起跳\n依實際設計需求及功能另行報價。",
    "想讓你的官方 LINE 更有品牌特色嗎？歡迎透過官方 LINE 諮詢，我們一起打造適合你的品牌選單！",
    "官方 LINE @153yhemn"
  ],
  "galleryImages": [
    {
      "src": "/images/catalog/line-official-account/02.webp",
      "alt": "LINE 美業預約 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/03.webp",
      "alt": "LINE 餐飲訂位 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/04.webp",
      "alt": "LINE 商品購物 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/05.webp",
      "alt": "LINE 品牌服務 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/06.webp",
      "alt": "LINE 選單版型 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/07.webp",
      "alt": "LINE 案例分享 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/08.webp",
      "alt": "LINE 製作方法 原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/line-official-account/09.webp",
      "alt": "LINE 高質感圖文選單 原創商品圖",
      "aspect": "square"
    }
  ],
  "primaryLink": {
    "href": "https://lin.ee/uOHsP7k",
    "label": "官方 LINE 諮詢與報價 →"
  },
  "links": [
    {
      "href": "https://lin.ee/uOHsP7k",
      "label": "官方 LINE 諮詢與報價（@153yhemn） →"
    },
    {
      "href": "https://www.aifeiler-design.com/works/catalog/line-official-account-design/",
      "label": "查看 LINE 官方帳號設計商品與方案 →"
    },
    {
      "href": "https://s.shopee.tw/1qenaiTW3l",
      "label": "前往蝦皮商品頁 →"
    }
  ]
},
{
  "id": "service-custom-web-design-20261231",
  "title": "艾飛樂 Aifeiler｜客製化網頁設計服務",
  "date": "2026-12-31",
  "tag": "服務資訊",
  "image": "/images/catalog/web-design/01.webp",
  "heroImage": "/images/catalog/web-design/01.webp",
  "excerpt": "想擁有一個專屬於自己品牌的網站嗎？艾飛樂網頁設計服務 NT$6,500 起跳，歡迎諮詢與報價。",
  "body": [
    "想擁有一個專屬於自己品牌的網站嗎？",
    "從品牌形象、視覺設計到網站建置，艾飛樂依照您的需求打造兼具美感與實用性的專屬網站，讓更多人看見您的品牌與作品。",
    "網頁設計服務 NT$6,500 起跳。",
    "服務項目：\n一頁式活動網站、品牌形象官網、個人作品集網站、商品型錄網站、內容管理後台網站、線上預約與客製化互動網站。",
    "採用 RWD 響應式網頁設計，手機、平板與電腦都能舒適瀏覽。",
    "每個品牌都有自己的故事，讓我們一起把您的想法，變成真正可以使用的網站。",
    "官方 LINE 諮詢與報價：@153yhemn"
  ],
  "galleryImages": [
    {
      "src": "/images/catalog/web-design/02.webp",
      "alt": "艾飛樂品牌形象網站服務原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/web-design/03.webp",
      "alt": "艾飛樂商品型錄網站服務原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/web-design/04.webp",
      "alt": "艾飛樂預約服務網站服務原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/web-design/05.webp",
      "alt": "艾飛樂個人作品集網站服務原創商品圖",
      "aspect": "square"
    },
    {
      "src": "/images/catalog/web-design/06.webp",
      "alt": "艾飛樂互動式網站設計服務原創商品圖",
      "aspect": "square"
    }
  ],
  "primaryLink": {
    "href": "https://lin.ee/uOHsP7k",
    "label": "官方 LINE 諮詢與報價 →"
  },
  "links": [
    {
      "href": "https://lin.ee/uOHsP7k",
      "label": "官方 LINE 諮詢與報價（@153yhemn） →"
    },
    {
      "href": "https://www.aifeiler-design.com/works/catalog/custom-web-design/",
      "label": "查看商品資訊與方案 →"
    },
    {
      "href": "https://s.shopee.tw/5VY5ivbMpd",
      "label": "蝦皮商品｜聊聊洽詢 →"
    },
    {
      "href": "https://www.aifeiler-design.com/website-collaboration/",
      "label": "觀看網站作品與六款示範 →"
    }
  ]
},
{
  "id": "quote-sorrow-seed",
  "title": "將昨日的悲傷縫進口袋",
  "date": "2026-12-27",
  "tag": "最新語錄",
  "image": "/images/articles/quote-sorrow-seed.jpg",
  "heroImage": "/images/articles/quote-sorrow-seed.jpg",
  "excerpt": "願那些曾經讓你落淚的日子，終有一天，會在你心裡開出溫柔的花。",
  "body": [
    "願那些曾經讓你落淚的日子，\n終有一天，會在你心裡開出溫柔的花。"
  ],
  "link": {
    "href": "https://www.facebook.com/1070211872788119/posts/1069942096148430",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "mv-dance-together",
  "title": "一起來跳舞",
  "date": "2026-12-27",
  "tag": "最新MV",
  "youtubeId": "I_2Eqmz0s9o",
  "excerpt": "想到什麼做什麼，剪了一個小影片🤣",
  "body": [
    "想到什麼做什麼\n剪了一個小影片🤣\n一起來跳舞💃"
  ],
  "links": [
    {
      "href": "https://youtube.com/shorts/I_2Eqmz0s9o?si=l9lgqtjFukiEuYc0",
      "label": "觀看 YouTube Shorts →"
    },
    {
      "href": "https://www.instagram.com/p/DhapmJ7k58d/?knvt=MWN1Z2NtMjhncnJqbg==",
      "label": "前往 Instagram 原貼文 →"
    }
  ]
},
{
  "id": "quote-mountain-strength",
  "title": "山不必向風證明高度",
  "tag": "最新語錄",
  "date": "2026-12-26",
  "image": "/images/articles/quote-mountain-strength.jpg",
  "heroImage": "/images/articles/quote-mountain-strength.jpg",
  "excerpt": "當你比其他人強一點時，或許他人會嫉妒你、不服，會攻擊你，甚至詆毀你。",
  "body": [
    "當你比其他人強一點時，或許他人會嫉妒你、不服，會攻擊你，甚至詆毀你。然而，當你足夠強大以至於遠遠超越時，他人連嫉妒的勇氣都沒有，剩下的只是對你的仰望和深深的敬畏，他們會愛你、怕你、敬你。—— 底層邏輯。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1D11jq58V6/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-embrace-yourself",
  "title": "理解世界，也擁抱自己",
  "date": "2026-12-24",
  "tag": "最新語錄",
  "image": "/images/articles/quote-embrace-yourself.jpg",
  "heroImage": "/images/articles/quote-embrace-yourself.jpg",
  "excerpt": "願我們在理解世界的同時，也不忘擁抱自己。",
  "body": [
    "願我們在理解世界的同時，也不忘擁抱自己。",
    "/",
    "其實我是一個容易想很多的高敏人。經營語錄的這個帳號，起初只是想透過文字與插畫安撫自己內在小孩、接住當下的情緒，不想把太多心事倒給別人、成為他人的負擔。習慣把情緒消化完再面對世界，但也可能因為這份敏感，成了別人眼中的樹洞、溫暖的人，總能一眼就看懂對方當下的痛與共鳴。只是有時候，我也很害怕遇到與我同樣敏感的靈魂，很害怕自己的一句無心，不小心就刺傷了對方。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1FsuCS1tDd/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-quiet-after-the-crowds",
  "date": "2026-12-23",
  "tag": "最新語錄",
  "title": "獨處，安享清寂",
  "image": "/images/articles/quote-quiet-after-the-crowds.jpg",
  "heroImage": "/images/articles/quote-quiet-after-the-crowds.jpg",
  "excerpt": "我仍然熱愛人間，也仍然眷戀人與人之間溫情。只是如今的我，不再害怕一個人時光。",
  "body": [
    "我喜歡獨處時心靈無所拘束。那些曾經無處安放悲喜。那些走過的路、愛過的人、承受過的苦難，以及生命中無數的得失，都在獨處的時光裡，慢慢沉澱，成為滋養心靈的養分。獨處並不意味著與世界疏離。相反地，當內在的聲音愈來愈清晰，反而能以更從容、更寬厚的心去理解世界，理解他人，也理解過去那個未必事事周全自己。",
    "當然，獨處並非全然沒寂寞。偶爾也會懷念以前那些再也回不去時光。然而，我已漸漸懂得，不必因為寂寞而急於尋找陪伴，也不必因為生命中的空缺，而否定此刻所擁有一切。真正的滿足，不是生活中再也沒有缺憾，而是即使有所缺憾，依然能夠感受到生命的完整。",
    "如果說人生前半場，是不斷地走向世界，努力在世界中尋找自己位置；那麼，或許也可以試著慢慢地走回自己，在自己心靈深處，找到一處可以安居地方。獨處，不是繁華散盡之後的落寞，而是歷經繁華之後，依然能夠安享清寂的能力。我仍然熱愛人間，也仍然眷戀人與人之間溫情。只是如今的我，不再害怕一個人時光。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1DtGUqATse/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-plant-flowers",
  "title": "喜歡蝴蝶，就去種花",
  "date": "2026-12-23",
  "tag": "最新語錄",
  "image": "/images/articles/quote-plant-flowers.jpg",
  "heroImage": "/images/articles/quote-plant-flowers.jpg",
  "excerpt": "喜歡蝴蝶的話，你該做的是種花，而不是抓蝴蝶。",
  "body": [
    "喜歡蝴蝶的話，你該做的是種花，而不是抓蝴蝶。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/18kZFqoFMr/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-own-colors",
  "title": "綻放自己的色彩",
  "date": "2026-12-23",
  "tag": "最新語錄",
  "image": "/images/articles/quote-own-colors.jpg",
  "heroImage": "/images/articles/quote-own-colors.jpg",
  "excerpt": "你不需要成為一道完美的光，只需要勇敢地綻放屬於自己的色彩。",
  "body": [
    "你不需要成為一道完美的光，只需要勇敢地綻放屬於自己的色彩。",
    "— 艾飛樂 Aifeiler"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1c6s1o7UQQ/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-winter-solstice",
  "title": "真心藏在細節裡",
  "date": "2026-12-22",
  "tag": "最新語錄",
  "image": "/images/articles/quote-winter-solstice.jpg",
  "heroImage": "/images/articles/quote-winter-solstice.jpg",
  "excerpt": "真心對你好的人，都在細節裡。人會說謊，但細節不會，愛是細節，不愛也是。",
  "body": [
    "真心對你好的人，都在細節裡。\n人會說謊，但細節不會，\n愛是細節，不愛也是。",
    "祝大家冬至快樂～注意保暖～🧣🫶🏻",
    "@aibi_0219 @dreamstar_illustration",
    "#艾飛樂 #illustration #冬至"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1Etb95wgGd/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "mv-before-the-fireworks",
  "title": "在煙火之前",
  "date": "2026-12-21",
  "tag": "最新MV",
  "youtubeId": "ii1sWDL21n4",
  "excerpt": "在第一聲煙火炸開之前，我選擇先按下一秒暫停。",
  "body": [
    "新作品動畫MV來囉 做了好久XD\n/",
    "2026年就要翻頁了。在第一聲煙火炸開之前，我選擇先按下一秒暫停。這首《在煙火之前》，是一段寫給過去一年的溫柔回望。裡頭裝著那些關了燈卻還沒歇息的加班夜、無疾而終的爭吵與走散、吞回喉嚨裡說不出口的委屈，也裝著在漫長沉默之後，終於跟著家人踏上遠行、在車窗外看見的那片晚霞。",
    "把這一年裡所有的好與壞、高光與跌撞，都折成光影、紙鶴與信封裡的風景。2026想在最安靜的這一刻，輕輕跟自己說一聲辛苦了，然後帶著那些被接住的溫度，準備好走向2027。"
  ],
  "links": [
    {
      "href": "https://youtu.be/ii1sWDL21n4?si=mHDg1bEdeMTARd5u",
      "label": "前往 YouTube 觀看完整版 →"
    },
    {
      "href": "https://www.facebook.com/share/v/1JeDpJqgRS/?mibextid=wwXIfr",
      "label": "前往 Facebook 原貼文 →"
    }
  ]
},
{
  "id": "quote-moonlit-studio",
  "title": "不辜負自己的熱愛",
  "date": "2026-12-20",
  "tag": "最新語錄",
  "excerpt": "你也正在某個無人看見的角落，默默為自己的夢想努力著嗎？",
  "body": [
    "即使無人欣賞，\n也不辜負自己的熱愛。",
    "你也正在某個無人看見的角落，\n默默為自己的夢想努力著嗎？"
  ],
  "image": "/images/articles/quote-moonlit-studio.jpg",
  "heroImage": "/images/articles/quote-moonlit-studio.jpg",
  "link": {
    "href": "https://www.facebook.com/share/p/1SaFXp7Z9q/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-steadfast-love",
  "title": "愛是堅定",
  "date": "2026-12-20",
  "tag": "最新語錄",
  "image": "/images/articles/quote-steadfast-love.jpg",
  "heroImage": "/images/articles/quote-steadfast-love.jpg",
  "excerpt": "當心中有比較時，那就不是愛，更不會堅定。",
  "body": [
    "當心中有比較時，\n那就不是愛，更不會堅定。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/19eVyigUYf/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-changing-skies",
  "title": "風雲變色，開創新局",
  "date": "2026-12-16",
  "tag": "最新語錄",
  "image": "/images/articles/quote-changing-skies.jpg",
  "heroImage": "/images/articles/quote-changing-skies.jpg",
  "excerpt": "世界一直都在變，很多時候真正讓人困住的，不一定是眼前沒有機會，而是仍用過去方法面對新的局勢。",
  "body": [
    "風雲變色開創新局，\n墨守成規難成新局。",
    "世界一直都在變，\n很多時候真正讓人困住的，\n不一定是眼前沒有機會，\n而是仍用過去方法面對新的局勢。",
    "當環境開始改變，\n正是考驗我們能不能跟著調整的時候。\n所謂「開創新局」，並不是一味冒險，\n而是願意看清變化、改變方法，\n甚至離開熟悉的舒適圈。",
    "人生遇到風雲變色之時，\n未必都是壞事，\n有時反而正是重新整頓、突破現況開始。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1FzXX8bPRv/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  },
  "galleryImages": [
    {
      "src": "/images/articles/quote-changing-skies-2.jpg",
      "alt": "手持地圖和指南針",
      "aspect": "square"
    },
    {
      "src": "/images/articles/quote-changing-skies-3.jpg",
      "alt": "推開門迎向陽光",
      "aspect": "square"
    },
    {
      "src": "/images/articles/quote-changing-skies-4.jpg",
      "alt": "調整改變的路標",
      "aspect": "square"
    },
    {
      "src": "/images/articles/quote-changing-skies-5.jpg",
      "alt": "雨後的陽光",
      "aspect": "square"
    }
  ]
},
{
  "id": "quote-fading-affection",
  "title": "學會接受喜歡會褪色",
  "date": "2026-11-30",
  "tag": "最新語錄",
  "image": "/images/articles/quote-fading-affection.jpg",
  "heroImage": "/images/articles/quote-fading-affection.jpg",
  "excerpt": "人與人之間，曾經喜歡，不代表永遠都會一直喜歡。",
  "body": [
    "人與人之間，曾經喜歡，\n不代表永遠都會一直喜歡。\n我們都曾在某個瞬間，\n真心實意地靠近過彼此，\n那些並肩走過的溫度、\n毫無保留的分享，在當下全都是真的。",
    "只是時間會往前走，\n人會長大，心境與位置也會悄悄改變。\n很多關係並沒有誰對不起誰，\n只是彼此的頻率不再同拍，\n走著走著，就各自去了不同的風景裡。",
    "學會接受喜歡會褪色，\n不是對感情失望，\n而是懂得感謝曾經的相遇，\n然後溫柔地允許彼此，\n在某個路口自然散場。",
    "#艾飛樂"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1CmBF9ZL6o/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "outsourcing-design-video-pricing-update",
  "title": "外包合作｜平面設計・剪輯影片報價調整",
  "date": "2026-11-15",
  "tag": "服務資訊",
  "excerpt": "外包合作，平面設計與剪輯影片報價調整，歡迎透過官方 LINE 預約洽詢。",
  "body": [
    "外包合作",
    "平面設計｜剪輯影片 報價調整",
    "立即預約："
  ],
  "image": "/images/articles/outsourcing-pricing-1.webp",
  "heroImage": "/images/articles/outsourcing-pricing-1.webp",
  "galleryImages": [
    {
      "src": "/images/articles/outsourcing-pricing-2.webp",
      "alt": "品牌設計與 AI 影音報價：社群貼文、商品圖、平面設計、插畫、IP 角色與 AI 短影音",
      "aspect": "square"
    }
  ],
  "link": {
    "href": "https://lin.ee/UML0Koc",
    "label": "立即預約｜官方 LINE →"
  }
},
{
  "id": "november-tarot-birthday-returning-event",
  "title": "11月限時活動｜壽星專屬禮・舊客大回饋",
  "date": "2026-11-14",
  "tag": "最新活動",
  "image": "/images/articles/november-tarot-event-1.webp",
  "heroImage": "/images/articles/november-tarot-event-1.webp",
  "excerpt": "11月限時活動，壽星專屬禮、舊客大回饋，現在立即預約～",
  "body": [
    "11月限時活動",
    "壽星專屬禮｜舊客大回饋",
    "現在立即預約～"
  ],
  "galleryImages": [
    {
      "src": "/images/articles/november-tarot-event-2.webp",
      "alt": "舊客大回饋：11月14日預約限定",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-3.webp",
      "alt": "限時優惠活動：感情占卜超值組",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-4.webp",
      "alt": "交往套餐介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-5.webp",
      "alt": "家庭關係套餐介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-6.webp",
      "alt": "脫單套餐介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-7.webp",
      "alt": "曖昧套餐介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-8.webp",
      "alt": "工作套餐介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/november-tarot-event-9.webp",
      "alt": "自我成長套餐介紹",
      "aspect": "square"
    }
  ],
  "link": {
    "href": "https://lin.ee/UML0Koc",
    "label": "官方 LINE｜立即預約 →"
  }
},
{
  "id": "interactive-website-launch",
  "title": "艾飛樂互動式網站全新上線～",
  "date": "2026-10-25",
  "tag": "工具小幫手",
  "image": "/images/articles/interactive-website-launch-1.webp",
  "heroImage": "/images/articles/interactive-website-launch-1.webp",
  "excerpt": "多款不同體驗的新功能，還有艾飛樂設計的78張塔羅牌與12星座，趕快來體驗☺️",
  "body": [
    "艾飛樂互動式網站全新上線～",
    "多款不同體驗的新功能",
    "連78張塔羅牌和12星座都是設計艾飛樂的喲 趕快來體驗☺️",
    "#艾飛樂 #互動網站"
  ],
  "galleryImages": [
    {
      "src": "/images/articles/interactive-website-launch-2.webp",
      "alt": "艾飛樂塔羅占卜牌陣與解牌畫面",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/interactive-website-launch-3.webp",
      "alt": "艾飛樂十二星座運勢選擇畫面",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/interactive-website-launch-4.webp",
      "alt": "雙魚座今日運勢與個性配對功能",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/interactive-website-launch-5.webp",
      "alt": "艾飛樂網站夜間模式與最新文章",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/interactive-website-launch-6.webp",
      "alt": "艾飛樂音樂播放清單與MV功能",
      "aspect": "portrait"
    }
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/18TYensUyt/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "games-learning-daily-quote-launch",
  "title": "網站新功能遊戲已上線｜玩遊戲學英文・每日一句小卡",
  "date": "2026-11-10",
  "tag": "工具小幫手",
  "image": "/images/articles/games-learning-launch-1.webp",
  "excerpt": "玩遊戲學習英文，還有艾飛樂的每日一句小卡，可以自由切換、儲存收藏，療癒每一天。",
  "body": [
    "網站新功能遊戲已上線😝",
    "可以玩遊戲學習英文 這次參考教育部專程設計各個年齡成 從6歲到60歲都可以學的英文句子玩遊戲",
    "還有新增艾飛樂的每日一句小卡自由切換 可以儲存卡片收藏療癒～～～🥰"
  ],
  "galleryImages": [
    {
      "src": "/images/articles/games-learning-launch-1.webp",
      "alt": "艾飛樂每日一句小卡與英文朗讀功能",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/games-learning-launch-2.webp",
      "alt": "單字拼拼樂英文學習遊戲畫面",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/games-learning-launch-3.webp",
      "alt": "星光遊樂園語言學習館與互動遊戲",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/games-learning-launch-4.webp",
      "alt": "星光遊樂園接龍紙牌遊戲畫面",
      "aspect": "portrait"
    }
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1EaDBqujQU/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "services-six-aifeiler",
  "title": "艾飛樂 Aifeiler｜6 大服務項目",
  "date": "2026-11-16",
  "tag": "服務資訊",
  "image": "/images/articles/services-six-1.webp",
  "heroImage": "/images/articles/services-six-1.webp",
  "excerpt": "廣告投放、Google 商家建置、影片剪輯、社群圖文・平面設計、AI 商業影片製作、網站架設・UI／UX 設計。",
  "body": [
    "• 廣告投放\n• Google 商家建置\n• 影片剪輯\n• 社群圖文・平面設計\n• AI 商業影片製作\n• 網站架設・UI／UX 設計",
    "服務洽詢｜官方 LINE：@153yhemn"
  ],
  "galleryImages": [
    {
      "src": "/images/articles/services-six-2.webp",
      "alt": "艾飛樂六大服務項目與起價",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-3.webp",
      "alt": "廣告投放服務介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-4.webp",
      "alt": "Google 商家建置服務介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-5.webp",
      "alt": "影片剪輯服務介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-6.webp",
      "alt": "社群圖文・平面設計服務介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-7.webp",
      "alt": "AI 商業影片製作服務介紹",
      "aspect": "square"
    },
    {
      "src": "/images/articles/services-six-8.webp",
      "alt": "網站架設・UI／UX 設計服務介紹",
      "aspect": "square"
    }
  ],
  "link": {
    "href": "https://lin.ee/9Caz37P",
    "label": "服務洽詢｜官方 LINE：@153yhemn"
  },
  "links": [
    {
      "href": "https://aifeiler0219.my.canva.site",
      "label": "更多作品集專案介紹 ↗"
    }
  ]
},
{
  "id": "quote-meaningful-encounters",
  "title": "每一次相遇，都有它的意義。",
  "date": "2026-11-15",
  "tag": "最新語錄",
  "image": "/images/articles/quote-meaningful-encounters.webp",
  "heroImage": "/images/articles/quote-meaningful-encounters.webp",
  "excerpt": "成長，就是一個不斷被時間打磨的過程。它悄悄改變了我們的思維，也圓融了我們的處事方式。",
  "body": [
    "成長，就是一個不斷被時間打磨的過程。它悄悄改變了我們的思維，也圓融了我們的處事方式。",
    "人生的每個階段，背後幾乎都曾藏著一兩個讓人感到無力、甚至心碎的過渡期。那些曾無數次在夜裡難過、低潮的夜晚，都只是蛻變前的過渡期。等熬過去、走遠了再回頭看，你會發現，當年以為過不去的坎，如今不過是雲淡風輕的小事。",
    "我們人與人之間，每一次相遇都有它的意義，從來都不是沒有原因的。有些人陪你走一程，有些人給你上一課；他們出現在生命裡，只為教會你成為更好的自己。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/19uSKUQ9ZV/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "short-others-cant-you-can",
  "title": "別人不行，你可以…",
  "date": "2026-11-09",
  "tag": "最新短片",
  "youtubeId": "yIAq3R-DeJw",
  "excerpt": "別人不行，你可以… 好久沒更新短片，今天更一下新劇😂",
  "body": [
    "別人不行，你可以…\n.\n.\n.\n.\n好久沒更新短片 今天更一下新劇😂",
    "#職場故事 #真實改編"
  ],
  "link": {
    "href": "https://youtube.com/shorts/yIAq3R-DeJw?si=hmz1mFI6qYHq0hW7",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "mv-old-home-new-life",
  "title": "舊屋換新的靈感",
  "date": "2026-03-10",
  "tag": "最新MV",
  "youtubeId": "oJJOO3oDEho",
  "excerpt": "新歌來囉❤️ 這次這首歌靈感來自於舊屋換新～☺️",
  "body": [
    "新歌來囉❤️\n這次這首歌靈感來自於舊屋換新～☺️",
    "#艾飛樂 #動畫 #mv #原創 #室內裝潢 #老屋翻新"
  ],
  "link": {
    "href": "https://youtube.com/shorts/oJJOO3oDEho?si=1-xlmqmILEHYYwJy",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "mv-i-miss-you",
  "title": "我很想你",
  "date": "2026-03-02",
  "tag": "最新MV",
  "youtubeId": "vBNxKI8N85Q",
  "excerpt": "這首歌寫給那個很想念，卻選擇沉默的人。如果你也曾經把愛藏進安靜裡，這首歌是送給你的。",
  "body": [
    "最新動畫MV作品—《我很想你》",
    "有些想念，不是不夠勇敢，而是太在乎。我們都曾經站在對話框前，打了一句「你最近好嗎？」卻在按下送出前，把字一個一個刪掉。不是不想靠近，是害怕一句關心，換來更遠的距離。這首歌寫給那個很想念，卻選擇沉默的人。如果你也曾經把愛藏進安靜裡，那麼這首歌「我很想你」，是送給你的。",
    "祝大家今晚有個美夢，晚安😴😘"
  ],
  "link": {
    "href": "https://youtube.com/shorts/vBNxKI8N85Q?si=pQqbsvWTsS54J6cP",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "mv-journey-to-kindness",
  "title": "在旅途裡學會溫柔與悲憫",
  "date": "2025-12-03",
  "tag": "最新MV",
  "youtubeId": "8N9fq_Rw3CE",
  "excerpt": "當你願意停下腳步、看懂別人的辛苦，原來每個人都在用自己的方式，好好活著。",
  "body": [
    "新作品來囉，這首歌的靈感，來自一趟本來只是一場家族旅遊的旅程。在小鎮的早晨，看見阿媽把最甜的水果留給素未謀面的人；在車窗外，梯田像一種安靜的祈願收成好不好，決定一家人能不能安心過年。那些平常不會注意到的小瞬間，在異鄉卻變得格外清晰。",
    "旅行的路上，我們走過不同的風景，也遇見各式各樣的人。有人努力工作、有人靜靜生活、有人笑、有人沉默。",
    "世界並沒有變容易，但當你願意停下腳步、看懂別人的辛苦，原來每個人都在用自己的方式，好好活著。而你，也會在旅途裡學會溫柔，學會悲憫，帶著一顆更新的心，回到自己的生活。"
  ],
  "link": {
    "href": "https://youtube.com/shorts/8N9fq_Rw3CE?si=aVcisy844qGRBZdO",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "mv-only-stay-for-you",
  "title": "只想為你停留",
  "date": "2026-02-14",
  "tag": "最新MV",
  "youtubeId": "2MH3zN3VCn4",
  "excerpt": "趕在情人節結束前完成的新動畫 MV〈只想為你停留〉，祝大家情人節快樂❤️",
  "body": [
    "新動畫MV來囉～「只想為你停留」，這首歌原本想趕在2/14情人節這天完成，原以為會來不急產出，沒想到超幸運的是我竟然趕在24點前完成啦，再15分鐘就過了2/14😂祝大家情人節快樂❤️希望大家會喜歡這首歌～😘"
  ],
  "link": {
    "href": "https://youtube.com/shorts/2MH3zN3VCn4?si=CCaBwa-s7ERnB_gG",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "mv-for-those-who-smile",
  "title": "寫給那些總是笑著的人",
  "date": "2025-10-27",
  "tag": "最新MV",
  "youtubeId": "EusdaHgNLt0",
  "excerpt": "謝謝自己沒有變成別人想要的樣子，而是，繼續走在成為自己的路上。",
  "body": [
    "最近看到于朦朧的新聞\n覺得這世界有好多的黑暗面\n那個水的深度深到有點害怕\n是我們所未知的另一個世界",
    "這首歌，\n寫給那些總是笑著的人。\n謝謝自己沒有變成別人想要的樣子，\n而是，繼續走在成為自己的路上。"
  ],
  "link": {
    "href": "https://youtube.com/shorts/EusdaHgNLt0?si=M4qgpO-e0XfUNdlc",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "mv-light-in-darkness",
  "title": "獻給每一個正在努力的你",
  "date": "2025-10-26",
  "tag": "最新MV",
  "youtubeId": "XfL0qZiWDJQ",
  "excerpt": "希望這支作品，能成為你黑夜裡的一點微光。",
  "body": [
    "這首歌，\n是在經歷一些挫折與低潮後寫出來的。",
    "那段時間，我對自己的創作充滿懷疑。\n覺得努力沒有人看見、剪出的影片被批評、好像怎麼做都不夠好。但也就在那些夜裡，我開始一點一滴地，把感受寫進旋律裡。",
    "我把這首歌做成了一支動畫 MV。從最初的靈感、歌詞創作、分鏡設計，到一格一格的插畫轉為動畫、剪輯與文字設計，全都是我親手完成的。",
    "這首歌，獻給每一個正在努力的你。\n也許你也曾懷疑過自己的存在價值，也曾被否定過熱愛的東西。但請不要忘記，你走到現在，是多麼不容易。",
    "希望這支作品，能成為你黑夜裡的一點微光。"
  ],
  "link": {
    "href": "https://youtube.com/shorts/XfL0qZiWDJQ?si=kHfwml0_ili_QLjE",
    "label": "前往 YouTube 觀看 MV →"
  }
},
{
  "id": "short-pink-dinosaur-at-work",
  "date": "2026-06-22",
  "title": "當公司門口出現一隻全身濕透的粉色恐龍…..",
  "tag": "最新短片",
  "youtubeId": "X2LcFcb97O4",
  "excerpt": "當公司門口出現一隻全身濕透的粉色恐龍…..",
  "body": [
    "#職場新鮮人",
    "當公司門口出現一隻全身濕透的粉色恐龍…..",
    "#真實改編 #戀愛腦 #短劇 #艾飛樂"
  ],
  "link": {
    "href": "https://youtube.com/shorts/X2LcFcb97O4?si=Mud8Cx4e7pKkrpS3",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-you-are-a-rabbit",
  "date": "2026-06-23",
  "title": "管妳屬什麼，我說妳屬兔子就是屬兔子…",
  "tag": "最新短片",
  "youtubeId": "ONNtQSExMFo",
  "excerpt": "管妳屬什麼，我說妳屬兔子就是屬兔子…",
  "body": [
    "管妳屬什麼，我說妳屬兔子就是屬兔子…",
    "#職場新鮮人 #真實改編 #戀愛腦 #短劇"
  ],
  "link": {
    "href": "https://youtube.com/shorts/ONNtQSExMFo?si=vjpx1KpI7Dh-FxwL",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-who-would-you-save",
  "date": "2026-06-24",
  "title": "當女友問：我跟你媽同時掉到水裡先救誰",
  "tag": "最新短片",
  "youtubeId": "1hFpZvN0NT0",
  "excerpt": "當女友問：我跟你媽同時掉到水裡先救誰",
  "body": [
    "當女友問：我跟你媽同時掉到水裡先救誰"
  ],
  "link": {
    "href": "https://youtube.com/shorts/1hFpZvN0NT0?si=OWt3_CyiRd5QJrY0",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-dont-ask-partner-to-change",
  "date": "2026-06-30",
  "title": "千萬別叫另一半為你改變…",
  "tag": "最新短片",
  "youtubeId": "h6KQl1rclN4",
  "excerpt": "千萬別叫另一半為你改變…",
  "body": [
    "千萬別叫另一半為你改變…"
  ],
  "link": {
    "href": "https://youtube.com/shorts/h6KQl1rclN4?si=mg8e89696sHCsDtU",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-i-think-he-likes-me",
  "date": "2026-07-01",
  "title": "我懷疑他喜歡我，但我沒有證據…",
  "tag": "最新短片",
  "youtubeId": "iYy-q9ywHaA",
  "excerpt": "我懷疑他喜歡我，但我沒有證據…",
  "body": [
    "我懷疑他喜歡我，但我沒有證據…"
  ],
  "link": {
    "href": "https://youtube.com/shorts/iYy-q9ywHaA?si=Z1CpBr7KJ7Gn1GHI",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-personal-tarot-booking",
  "title": "艾飛樂塔羅個人占卜",
  "date": "2026-06-21",
  "tag": "最新短片",
  "youtubeId": "4Tpn8unoJIk",
  "excerpt": "艾飛樂塔羅個人占卜，立即預約 Line @153yhemn。",
  "body": [
    "艾飛樂塔羅個人占卜\n立即預約Line @153yhemn",
    "#艾飛樂 #廣告片 #塔羅 #預約占卜"
  ],
  "link": {
    "href": "https://youtube.com/shorts/4Tpn8unoJIk?si=kJqWR_X9XfEBomNS",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-xiaoai-understands-your-mood",
  "title": "心情會變，小艾都懂。",
  "date": "2026-05-29",
  "tag": "最新短片",
  "youtubeId": "EsjgZSqj9w8",
  "excerpt": "比天氣還難懂的，是女人的心情。但比女人還懂女人的，是小艾。🦖",
  "body": [
    "比天氣還難懂的，是女人的心情。\n但比女人還懂女人的，是小艾。🦖",
    "每天傳訊息問「在幹嘛、辛不辛苦」，\n真的不叫懂。",
    "我有時候想努力、有時候想躺平；\n有時候想裝可愛，有時候只想與世隔絕。\n心情天天都在變，難道錯了嗎？ 🥺\n還好思野最後終於開悟了（看影片就知道他多荒謬😂）\n懂生活的女生，現在都換這款！",
    "👉 艾飛樂 Aifeiler｜小艾周邊系列商品 ✨",
    "📱 小艾可替換貼片透明防摔殼\n柔軟 TPU 全包邊、高清透光不發黃！最厲害的是背板亞加力貼片隨手就能「啵」一聲拆卸。心情變了不用花大錢換手機殼，換張貼片，立馬換個心情！",
    "💬 小艾 LINE 貼圖同步販售中\n室內設計、工程裝修、職場溝通必備神物！\n下班約會時間客戶又傳訊息來？懶得打字、說不出口的客套話，通通交給小艾貼圖！工作溝通也能兼顧可愛與專業。",
    "「心情會變，小艾都懂。休息是為了走更長遠的路。」",
    "點擊連結，\n把最懂妳日常的小艾帶回家吧！👇"
  ],
  "link": {
    "href": "https://youtube.com/shorts/EsjgZSqj9w8?si=HbywcCa2vOaGAZhS",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-novel-transmigration-ep2-part1",
  "title": "【短劇】第二集(上)｜「嫌吵就把嘴閉上！」原著記憶炸裂，卑微女主靈魂互換，一秒氣瘋傲嬌總裁！",
  "date": "2026-05-26",
  "tag": "最新短片",
  "youtubeId": "3f3zSVO-otA",
  "excerpt": "原著記憶炸裂，卑微女主靈魂互換。當艾比不再討好與哭鬧，傲嬌總裁第一次體會到一拳打在棉花上的滋味！",
  "body": [
    "（前情提要：為了生存，我最終還是上了毒舌總裁思野的黑色賽車……）",
    "在回別墅的漫長車程中，車內那份令人窒息的沉默與無視，徹底炸開了這具身體隱藏的原著記憶！",
    "原來，這場荒謬的同居根本不是什麼浪漫邂逅，而是一場各取所需的利益聯姻交易。\n看著眼前這個理性克制卻無情踐踏他人真心的男人，過去那些發燒被拋棄、燙傷被嫌棄的畫面一幕幕浮現。",
    "在現實中看小說時我就無比同情女主，現在換我坐在副駕駛座上，我心裡只有無盡的冷靜與厭煩。",
    "當思野再次高高在上地用「公司破產」威脅我、羞辱我時，我沒有哭鬧，只是冷冷地轉過頭：「說完了嗎？嫌吵就把嘴閉上。公司你想弄倒就去弄，倒閉了剛好清靜！」習慣了被討好與掌控一切的思野總裁，第一次體會到什麼叫一拳打在棉花上！車內的氣氛徹底降到冰點，暴風雨前的死寂，究竟誰會先崩潰？",
    "每週不定期更新！不想錯過艾比如何用塔羅牌與現代宅女的智慧「反向狩獵」暴躁霸總，記得【訂閱、按讚、分享】並開啟小鈴鐺🔔！",
    "#短劇 #穿書逆襲 #霸道總裁 #網劇推薦 #艾飛樂"
  ],
  "link": {
    "href": "https://youtube.com/shorts/3f3zSVO-otA?si=CA-Vy22KxzDoj8uY",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-novel-transmigration-ep1-part2",
  "title": "第一集（下集）｜穿越就拿到破產警告？！",
  "date": "2026-05-25",
  "tag": "最新短片",
  "youtubeId": "I4qX2gU-Tgw",
  "excerpt": "「想死滾遠點，別髒了我的輪胎！」穿越就拿到破產警告？！😱",
  "body": [
    "第一集（下集）影片簡介",
    "「想死滾遠點，別髒了我的輪胎！」穿越就拿到破產警告？！😱",
    "（前情提要：我是艾比，因為看小說睡著，醒來居然穿越進故事裡了！）",
    "近距離面對暴躁總裁思野的致命壓迫感，他捏著我的下巴叫我滾，還威脅要讓我父親的公司陪葬！可是……這男人明明一邊說著最狠的話，眼神卻在看到我擦傷時偷偷放輕了力道？典型嘴硬心軟的「深灰色」大野狼，遇上穿著粉紅恐龍睡衣的溫柔占卜師。為了活命，看來我得發揮真本事，用塔羅牌好好「馴服」這隻野生霸總了！",
    "#短劇推薦\n#傲嬌總裁\n#穿書逆襲\n#極限拉扯\n#雙魚座"
  ],
  "link": {
    "href": "https://youtube.com/shorts/I4qX2gU-Tgw?si=Yo5lJxVAaezqNtAH",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-novel-transmigration-ep1-part1",
  "title": "第一集（上集）｜看言情小說看到穿越？！",
  "date": "2026-05-24",
  "tag": "最新短片",
  "youtubeId": "-UFlzjJ8Mf8",
  "excerpt": "天啊！看言情小說看到穿越？還穿成注定被虐的悲慘女主？！😭",
  "body": [
    "第一集（上集）影片簡介",
    "天啊！看言情小說看到穿越？還穿成注定被虐的悲慘女主？！😭",
    "我是艾比，今年31歲，表面上是個溫柔的塔羅占卜師，私底下其實是個重度言情小說迷。昨天晚上我一如往常躺在床上吐槽毒舌霸總男主「思野」，結果看著看著睡著，醒來居然躺在冰冷的賽車道上？！迎面而來的是時速180的賽車，還有小說裡那個眼神冷到結冰、嘴巴淬毒的霸總思野……等等！我的貓呢？我的香氛蠟燭呢？宇宙是不是給我開了一個太致命的玩笑？！",
    "#短劇 #穿書 #霸道總裁 #虐戀 #反差萌"
  ],
  "link": {
    "href": "https://youtube.com/shorts/-UFlzjJ8Mf8?si=PVDD3KmVoIwfKdU1",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-happy-together",
  "title": "兩個人在一起的時候是快樂的…",
  "date": "2026-05-23",
  "tag": "最新短片",
  "youtubeId": "HLP3BaIZNUM",
  "excerpt": "兩個人在一起的時候是快樂的…",
  "body": [
    "兩個人在一起的時候是快樂的…",
    "#愛情 #inmyfeelings #拍出电影感 #情绪短片 #人间清醒"
  ],
  "link": {
    "href": "https://youtube.com/shorts/HLP3BaIZNUM?si=A0frG0RarfFML1Iu",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-turning-into-mango",
  "title": "你也會吃到自己變芒果嗎？",
  "date": "2026-05-22",
  "tag": "最新短片",
  "youtubeId": "sNfKcrndYnw",
  "excerpt": "你也會吃到自己變芒果嗎？",
  "body": [
    "你也會吃到自己變芒果嗎？",
    "#inmyfeelings #拍出电影感 #情绪短片 #人间清醒"
  ],
  "link": {
    "href": "https://youtube.com/shorts/sNfKcrndYnw?si=TtI3wrOmKbrcqCf4",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "short-rational-hurt",
  "title": "用最理性的姿態，做著最傷人的事。",
  "date": "2026-05-21",
  "tag": "最新短片",
  "youtubeId": "MQGQpmFsZGI",
  "excerpt": "有些人最厲害的，不是多愛你，而是用最理性的姿態，做著最傷人的事。",
  "body": [
    "有些人最厲害的，不是多愛你\n而是用最理性的姿態，做著最傷人的事。",
    "@dreamstar_illustration @aibi_0219 @aifeiler_taros @sleepabby.0219",
    "#愛情 #inmyfeelings #拍出電影感 #情緒短片 #人間清醒"
  ],
  "link": {
    "href": "https://youtube.com/shorts/MQGQpmFsZGI?si=9ZSC-cgmYrtTpeiw",
    "label": "前往 YouTube 觀看短片 →"
  }
},
{
  "id": "abby-siye-character-introduction",
  "title": "只穿睡衣的艾比｜艾比與思野角色介紹",
  "date": "2026-05-21",
  "tag": "最新短片",
  "image": "/images/articles/abby-character-profile.webp",
  "galleryImages": [
    {
      "src": "/images/articles/abby-character-profile.webp",
      "alt": "艾比 Abby 角色設定與日常穿搭介紹",
      "aspect": "portrait"
    },
    {
      "src": "/images/articles/siye-character-profile.webp",
      "alt": "思野 SIYE 男主角角色設定介紹",
      "aspect": "portrait"
    }
  ],
  "excerpt": "艾飛樂新人物 IP 設計：只穿睡衣的艾比。認識 AI 真人短劇女主角艾比 Abby，以及男主角思野 SIYE。",
  "body": [
    "艾飛樂新人物 IP 設計｜艾比「只穿睡衣的艾比」。AI 真人短劇人物角色介紹。",
    "【女主角｜艾比 Abby】",
    "生日：1995/02/19；星座：雙魚座；職業：塔羅占卜師。",
    "性格：溫柔、細膩、直覺力強、善解人意。專長：塔羅占卜、能量療癒、心靈諮詢。",
    "喜歡：咖啡、香氛、旅行、貓咪、書籍。討厭：虛偽、負能量、被催促。",
    "口頭禪：「宇宙會給你最好的安排。」最喜歡的人：思野 SIYE。",
    "【男主角｜思野 SIYE】",
    "出生日期：1987/07/17；身高：180 cm；星座：巨蟹座；職業：賽車手／自營工作室老闆。",
    "性格：外冷內熱、理性克制、嘴硬心軟。代表色：深灰色。",
    "喜歡：老車、黑咖啡、音樂、安靜。討厭：被誤會、情緒勒索、吵架。",
    "最怕的事：把艾比弄哭。"
  ],
  "link": {
    "href": "https://www.instagram.com/imabby_0219?psln=OTdra3N2eDg2Y3hj&utm_source=qr",
    "label": "前往艾比 Abby 的 Instagram →"
  }
},
{
  "id": "quote-redefining-adulthood",
  "title": "成為大人的定義",
  "date": "2026-11-08",
  "tag": "最新語錄",
  "image": "/images/articles/quote-redefining-adulthood.webp",
  "heroImage": "/images/articles/quote-redefining-adulthood.webp",
  "excerpt": "我們一直都在幫別人的花園澆水，卻任憑自己的荒野長滿雜草。",
  "body": [
    "我們常以為，長大就是學會把自己削成適合各種模樣的木塞，去填補別人生涯裡的空缺。為了撐起別人的期待，我們把眼裡原本的光，折疊成漆黑夜裡默默點燃的蠟燭，一滴滴耗盡自己的燭淚。",
    "我們忙著走在一條條由他人鋪好的軌道上，卻忘了腳下那雙鞋，其實早已磨破了雙腳。我們習慣了為了換取平穩，而主動鬆開那些能讓靈魂起飛的風箏。",
    "直到被現實的濃霧困住，才猛然驚醒，原來我們一直都在幫別人的花園澆水，卻任憑自己的荒野長滿雜草。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/1Ca7EZvss7/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
{
  "id": "quote-clear-eyes-calm-heart",
  "title": "眼明是天賦，心靜是修養",
  "date": "2026-11-07",
  "tag": "最新語錄",
  "image": "/images/articles/quote-clear-eyes-calm-heart.webp",
  "heroImage": "/images/articles/quote-clear-eyes-calm-heart.webp",
  "excerpt": "看透世界是一回事，如何與這個透徹的世界相處又是另一回事。",
  "body": [
    "成為心靈療癒師之後，聽過無數故事，才發現人世間的執念、焦慮與渴求，剝離了外表的包裝後，本質其實大同小異。不知不覺間，這些沉澱下來的記憶，在心中砌成了一座無聲的資料庫。",
    "當我重新回到日常人群中時，卻無意間發現自己的視線變了。旁人講話時的一句停頓、眼神轉瞬即逝的閃爍、甚至是一個微小的下意識動作，背後的意圖、隱瞞與防衛，突然間都變得無所遁形。",
    "誰在逞強、誰在表演、誰說了謊，一眼就能看穿。世界瞬間變得無比透徹，卻也變得有些太過安靜。後來才漸漸明白，看透世界是一回事，如何與這個透徹的世界相處又是另一回事。眼明是一種天賦，但心靜才是修養。",
    "在看穿謊言時學會給人留一份餘地，在看破紅塵後依然選擇對生活抱持溫柔，或許才是這種「看透」最終帶給我的意義。"
  ]
},
{
  "id": "quote-nothing-to-lose",
  "title": "走過烈火的人，從不跟灰燼妥協。",
  "date": "2026-10-26",
  "tag": "最新語錄",
  "image": "/images/articles/quote-nothing-to-lose.webp",
  "heroImage": "/images/articles/quote-nothing-to-lose.webp",
  "excerpt": "人生最解脫的瞬間，不是得到了一切，而是發現自己再也沒有什麼可以失去。",
  "body": [
    "人生最解脫的瞬間，不是得到了一切，\n而是發現自己再也沒有什麼可以失去。",
    "當妳獨自走過無人的深淵，一步一步把破碎的自己拼湊起來，妳就不再是等待救贖的弱者，而是自己王國的女王。",
    "前方是懸崖還是平原，都不再重要。因為從地獄爬起來的人，沒有什麼會怕的事，只有想，與不想。"
  ],
  "link": {
    "href": "https://www.facebook.com/share/p/19vHeRPpiB/?mibextid=wwXIfr",
    "label": "前往 Facebook 原貼文 →"
  }
},
  {
    id: "line-brand-collaboration-2025",
    title: "LINE 品牌合作邀約｜一份驚喜的肯定",
    date: "2025-12-08",
    tag: "服務資訊",
    image: "/images/articles/line-brand-collaboration-2025.webp",
    heroImage: "/images/articles/line-brand-collaboration-2025.webp",
    excerpt: "早上打開郵件，突然收到 LINE 台灣總部品牌合作團隊的邀約。",
    body: [
      "早上打開郵件，突然收到 LINE 公司的品牌合作邀約。",
      "這份來自 LINE 台灣總部品牌合作團隊的聯繫，是一份驚喜，也是一份珍貴的肯定。",
      "謝謝每一次被看見的機會，期待繼續用創作、設計與溫度，為更多品牌打造有記憶點的數位體驗。",
    ],
    link: { href: "https://www.facebook.com/share/p/1J8xFSZuxG/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "custom-crystal-bracelet-2025",
    title: "專屬於你的命定水晶｜客製化能量手鍊",
    date: "2025-10-28",
    tag: "服務資訊",
    image: "/images/articles/crystal-bracelet-1.webp",
    heroImage: "/images/articles/crystal-bracelet-1.webp",
    galleryImages: [
      { src: "/images/articles/crystal-bracelet-2.webp", alt: "命定水晶手鍊介紹", aspect: "square" },
      { src: "/images/articles/crystal-bracelet-3.webp", alt: "生命靈數與五行能量客製手鍊", aspect: "square" },
      { src: "/images/articles/crystal-bracelet-4.webp", alt: "客製化水晶手鍊價格資訊", aspect: "square" },
    ],
    excerpt: "透過生命靈數與五行能量，量身打造獨一無二的水晶手鍊。",
    body: [
      "每個人都有屬於自己的能量密碼。透過生命靈數與五行能量，為你量身打造一條獨一無二的水晶手鍊；它不只是飾品，更是專屬的守護力量。",
      "生命靈數客製化手鍊會依出生資訊解析生命靈數，補足天生欠缺的特質、強化天賦優勢；五行能量客製化手鍊則結合命理，找出適合的喜用神與五行水晶。",
      "價格依手圍尺寸、選用水晶種類與配件不同而異：女生 NT$1,800 起、男生 NT$2,800 起，單價約 NT$1,800 至 NT$4,000。歡迎透過 LINE @153yhemn 洽詢客製服務。",
    ],
    link: { href: "https://www.facebook.com/share/p/1SHJUCr7QN/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "custom-wine-label-2025",
    title: "客製酒標服務｜把心意與回憶收藏在瓶身",
    date: "2025-07-24",
    tag: "服務資訊",
    image: "/images/articles/custom-wine-label-1.webp",
    heroImage: "/images/articles/custom-wine-label-1.webp",
    galleryImages: [
      { src: "/images/articles/custom-wine-label-2.webp", alt: "客製化酒標服務與訂購流程", aspect: "square" },
      { src: "/images/articles/custom-wine-label-3.webp", alt: "酒款品項與報價單", aspect: "square" },
    ],
    excerpt: "將插畫、品牌識別或重要時刻的照片，變成獨一無二的瓶身設計。",
    body: [
      "不只是酒，更是一份心意的延伸與一段回憶的收藏。客製酒標服務能將珍藏插畫、品牌識別與重要時刻照片，轉化為獨一無二的瓶身設計。",
      "適合生日、婚禮、企業贈禮、網紅聯名與節慶包裝等場合；可選無氣泡紅酒、無酒精氣泡飲或多款澳洲酒，也支援自備圖檔或協助設計，少量也能客製。",
      "訂購流程：加入官方 LINE @153yhemn、選擇酒款並提供圖檔或討論設計，確認內容與付款後等待製作完成，準備把驚喜送出。",
    ],
    link: { href: "https://www.facebook.com/share/p/18akhgLU9P/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "lucky-plants-2025",
    title: "艾飛樂開運小盆栽｜新品上市",
    date: "2025-07-14",
    tag: "服務資訊",
    image: "/images/articles/lucky-plants-1.webp",
    heroImage: "/images/articles/lucky-plants-1.webp",
    galleryImages: [
      { src: "/images/articles/lucky-plants-2.webp", alt: "開運小盆栽介紹", aspect: "square" },
      { src: "/images/articles/lucky-plants-3.webp", alt: "黃金葛與開運竹介紹", aspect: "square" },
      { src: "/images/articles/lucky-plants-4.webp", alt: "發財樹與文竹介紹", aspect: "square" },
      { src: "/images/articles/lucky-plants-5.webp", alt: "開運竹商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-6.webp", alt: "開運竹三吋盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-7.webp", alt: "發財樹盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-8.webp", alt: "發財樹水泥盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-9.webp", alt: "文竹盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-10.webp", alt: "黃金葛盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-11.webp", alt: "黃金葛玻璃盆栽商品資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-12.webp", alt: "黃金葛盆栽款式資訊", aspect: "square" },
      { src: "/images/articles/lucky-plants-13.webp", alt: "開運小盆栽購買須知", aspect: "square" },
    ],
    excerpt: "讓綠意走進生活，在日常中悄悄種下幸福的種子。",
    body: [
      "每一盆植物不只可以淨化空氣、柔和空間的線條，也有獨特的象徵力量。文竹帶來書香與靜謐、開運竹象徵好運連連、發財樹寓意財源滾滾，黃金葛則代表生命力與招財能量。",
      "不論是送禮、辦公擺設，或是療癒自己的日常，這些小小的綠植都是最溫柔的陪伴。小盆栽輕鬆入手，療癒又不佔空間。",
      "植物均為實物拍攝；運送途中可能有些許葉子受損或枯黃，屬正常情況，稍微修剪即可。若收到商品有大面積受損，請於 2 小時內拍照聯繫。官方 LINE：@153yhemn。",
    ],
    link: { href: "https://www.facebook.com/aibi0219/posts/pfbid02LixgmxacHAtPmd7wQYBear3o8tRDwZk9FzU1LoQ4jAhXVkQwX1RZi8E6nauY1d4bl", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "qixi-video-offer-2025",
    title: "七夕限定優惠｜30 秒短影音剪輯方案",
    date: "2025-08-09",
    tag: "最新活動",
    image: "/images/articles/qixi-video-2025.webp",
    heroImage: "/images/articles/qixi-video-2025.webp",
    excerpt: "七夕情人節限時推出 30 秒短影音剪輯優惠，告白與放閃的珍貴瞬間一次收藏。",
    body: [
      "七夕情人節倒數中！本月特別推出 30 秒短影音剪輯限時方案，讓告白或放閃回憶能用更輕鬆的方式留存。",
      "優惠方案擇一：單支甜甜價 85 折為 $1,699／支；放閃成雙包 8 折為 $3,200／2 支，平均 $1,600／支。",
      "下單剪輯 30 秒短影音，可用 $520 加購主題社群封面／Banner 1 張。活動期間為 8/9 12:00 至 8/31 23:59，限量 7 組；報名諮詢：@153yhemn。",
    ],
    link: { href: "https://www.facebook.com/share/p/1FHpR7SMC8/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "phone-cases-2026",
    title: "AF480 預購款｜艾飛樂療癒插畫手機殼新上市",
    date: "2026-06-30",
    tag: "服務資訊",
    image: "/images/articles/phone-cases-2026.webp",
    heroImage: "/images/articles/phone-cases-2026.webp",
    excerpt: "把一句溫柔的話、一幅療癒插畫，放進每天都會拿在手上的日常裡。",
    body: [
      "艾飛樂手機殼新上市 2026。這次推出 9 款療癒插畫手機殼：星夜、森林、月光、花束、玫瑰與留白幾何，每一款都有不同的情緒與陪伴感。",
      "高透 TPU 軟殼保留手機原本質感，搭配四角氣囊防摔設計，柔軟好握、輕薄不厚重；溫柔耐看的插畫，也很適合送禮、自用與日常穿搭。",
      "系列款式包含：星夜微光、森語微光、月光薰語、暖杏自愛、留白幾何、玫瑰信箋、森林漫步、春日花束與彎月夢境。願你在平凡日常裡，也能好好喜歡自己、慢慢前進、看見小小光亮。",
    ],
    link: { href: "https://s.shopee.tw/4fuEeAdGXE", label: "前往蝦皮選購 →" },
  },
  {
    id: "love-stickers-launch",
    title: "新貼圖心動上市｜相愛相殺日常",
    date: "2026-06-29",
    tag: "服務資訊",
    image: "/images/articles/love-stickers-launch.webp",
    heroImage: "/images/articles/love-stickers-launch.webp",
    excerpt: "新人物「小艾男友」正式現身，將戀愛萬用語與可愛日常小劇場通通收進貼圖裡。",
    body: [
      "好久不見，謝謝你們一直都在！這陣子悄悄設計了好多新圖，最棒的是，新人物「小艾男友」這次終於要正式現身、大展身手啦！",
      "除了大家最愛的戀愛萬用語，這次也融入滿滿讓人感同身受的生活與小劇場：怕冷、想放假、撒嬌、貼貼，還有各種日常心情。",
      "保證這次回歸，依舊好用、依舊可愛、依舊貼近你的生活。",
    ],
    link: { href: "https://www.facebook.com/share/p/1JXQmdkvpc/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "graphic-design-service",
    title: "不想做廣告圖文方案？我幫你完成",
    date: "2026-06-26",
    tag: "服務資訊",
    image: "/images/articles/graphic-service-1.webp",
    heroImage: "/images/articles/graphic-service-1.webp",
    galleryImages: [
      { src: "/images/articles/graphic-service-2.webp", alt: "圖文外包服務適用情境", aspect: "square" },
      { src: "/images/articles/graphic-service-3.webp", alt: "IG 輪播圖多頁式包組方案", aspect: "square" },
      { src: "/images/articles/graphic-service-4.webp", alt: "單月多篇式包月方案", aspect: "square" },
      { src: "/images/articles/graphic-service-5.webp", alt: "圖文設計合作流程", aspect: "square" },
    ],
    excerpt: "社群圖文、IG 輪播、活動 DM、品牌視覺與廣告素材，交給專業完成。",
    body: [
      "每次到了發文或跑活動的檔期，還要寫文案、找素材、修圖嗎？把寶貴的時間留給更重要的品牌決策，圖文設計就交給艾飛樂。",
      "可承接社群圖文、IG 多頁輪播、活動 DM、品牌視覺與廣告素材，提供單次合作、包組或包月等彈性方案，並依預算與實際需求客製報價。",
      "從需求討論、素材提供、文案整理到設計製作與完稿交付，一次協助完成；讓內容不只好看，也具有吸引人的商業價值。",
    ],
    link: { href: "https://www.facebook.com/share/p/1F2h5Jgccb/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "ai-video-earlybird",
    title: "艾飛樂 AI 宣傳影片｜新品早鳥體驗",
    date: "2026-06-22",
    tag: "服務資訊",
    image: "/images/articles/ai-video-earlybird.webp",
    heroImage: "/images/articles/ai-video-earlybird.webp",
    excerpt: "不用露臉、不用拍攝、不用自己剪片，產品也能擁有高質感 AI 宣傳影片。",
    body: [
      "不用露臉、不用拍攝、也不用自己剪片，你的產品也可以擁有一支高質感 AI 宣傳影片。適合品牌宣傳、產品介紹、活動曝光與社群廣告素材。",
      "新品早鳥體驗提供 3 支廣告套餐組：30 秒影片 NT$5,500、1 分鐘影片 NT$8,800，平均一支不到 NT$3,000；也提供單支影片方案。",
      "合作流程從下單、討論影片內容、提供素材、圖片確認與腳本確認開始，再進入影片製作。早鳥活動至 7/31 23:59 截止。",
    ],
    link: { href: "https://www.facebook.com/share/p/19egHNoK3Y/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "tarot-referral-campaign",
    title: "塔羅好友推薦活動｜成功介紹回饋二選一",
    date: "2026-06-22",
    tag: "最新活動",
    image: "/images/articles/tarot-referral.webp",
    heroImage: "/images/articles/tarot-referral.webp",
    excerpt: "朋友成功報名塔羅占卜套餐後，介紹人可選免費套餐占卜一次或介紹獎金 300 元。",
    body: [
      "只要朋友成功報名塔羅占卜套餐，請朋友在預約時提供您的姓名作為介紹人；也可以私訊提供朋友姓名協助確認。",
      "確認朋友完成報名與付款後，即可領取介紹回饋二選一：免費套餐占卜體驗一次，或介紹獎金 300 元。",
      "活動期間為即日起至 6/30；歡迎透過官方 LINE @153yhemn 預約諮詢。",
    ],
    link: { href: "https://www.facebook.com/share/p/1Ewf2zKb1L/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "line-account-service",
    title: "LINE 官方帳號 2.0｜服務報價與客製規劃",
    date: "2026-06-01",
    tag: "服務資訊",
    image: "/images/articles/line-service-1.webp",
    heroImage: "/images/articles/line-service-1.webp",
    galleryImages: [
      { src: "/images/articles/line-service-2.webp", alt: "LINE 官方帳號一次性建置方案", aspect: "square" },
      { src: "/images/articles/line-service-3.webp", alt: "LINE 官方帳號單項加購與月租代操方案", aspect: "square" },
      { src: "/images/articles/line-service-4.webp", alt: "LINE 官方帳號服務說明", aspect: "square" },
    ],
    excerpt: "從歡迎訊息到圖文選單，打造視覺一致、有質感也有溫度的 LINE 經營系統。",
    body: [
      "艾飛樂數位文創不只是幫你建置工具，更是品牌成長路上的數位夥伴。從最初的歡迎訊息到精緻的圖文選單，都以視覺色系一致化為核心，打造有質感、有溫度的 LINE 經營系統。",
      "服務可依需求規劃基礎建置、進階行銷或客製化全能規劃，也能加購多頁選單、自動回覆、系統指令、外部網站連結與優惠活動設定。",
      "無論是剛起步的微型創業，或準備大展身手的電商夥伴，都有彈性客製方案可選。官方 LINE：@153yhemn。",
    ],
    link: { href: "https://www.facebook.com/share/p/1GzAxgbv7W/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "line-tarot-guide",
    title: "官方 LINE 領取教學｜大眾占卜與心理測驗",
    date: "2026-05-29",
    tag: "工具小幫手",
    image: "/images/articles/line-guide-1.webp",
    heroImage: "/images/articles/line-guide-1.webp",
    galleryImages: [
      { src: "/images/articles/line-guide-2.webp", alt: "官方 LINE 尋找大眾占卜主題教學", aspect: "square" },
      { src: "/images/articles/line-guide-3.webp", alt: "官方 LINE 輸入關鍵字教學", aspect: "square" },
      { src: "/images/articles/line-guide-4.webp", alt: "官方 LINE 查看自動回覆內容教學", aspect: "square" },
    ],
    excerpt: "加入官方 LINE 後，依照關鍵字與圖文選單，就能領取大眾占卜與心理測驗內容。",
    body: [
      "加入艾飛樂官方 LINE @153yhemn 後，先點選聊天進入對話室；往下滑動訊息即可找到大眾占卜 New 或最新心理測驗貼文。",
      "也可以開啟下方圖文選單，直接找到大眾占卜分類與其他主題內容。閱讀貼文題目與對應關鍵字後，將選好的關鍵字完整輸入聊天室並送出。",
      "系統會自動回覆專屬內容，點開圖片或訊息即可閱讀完整解答。若沒有收到回覆，請先確認是否已加入好友，以及關鍵字是否輸入正確。",
    ],
    link: { href: "https://www.facebook.com/share/p/1KR38gfSUr/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "brand-song-course",
    title: "公司／個人主題曲設計體驗課",
    date: "2026-03-05",
    tag: "最新活動",
    image: "/images/articles/brand-song-course-1.webp",
    heroImage: "/images/articles/brand-song-course-1.webp",
    galleryImages: [
      { src: "/images/articles/brand-song-course-2.webp", alt: "主題曲設計課程應用用途", aspect: "square" },
      { src: "/images/articles/brand-song-course-3.webp", alt: "主題曲設計課程四大特色", aspect: "square" },
      { src: "/images/articles/brand-song-course-4.webp", alt: "主題曲設計體驗課資訊", aspect: "square" },
    ],
    excerpt: "從歌詞到旋律，零基礎也能完成專屬的公司、品牌或個人主題曲。",
    body: [
      "每個品牌都有故事，而你的故事值得被唱出來。跟著艾飛樂，從製作歌詞開始，慢慢走進旋律、節奏與情感的世界。",
      "即使沒有音樂基礎，也能親手創作專屬品牌旋律；它可以是公司主題曲、週年慶活動曲或宣傳影片配樂，讓更多人聽見你的品牌。",
      "課程採預約制，預計 2 至 2.5 小時，可透過 Zoom 或其他 app 線上進行。作曲體驗費用為 1,500 元／人，也可加購動畫 MV 製作含剪輯。",
    ],
    link: { href: "https://lin.ee/mgmbdpc", label: "加入官方 LINE 報名 →" },
  },
  {
    id: "claude-teacher-prep-tool",
    title: "Claude AI：教師備課與文件製作的新神器",
    date: "2026-07-31",
    tag: "工具小幫手",
    image: "/images/articles/claude-teacher-tool-1.webp",
    heroImage: "/images/articles/claude-teacher-tool-1.webp",
    galleryImages: [
      { src: "/images/articles/claude-teacher-tool-2.webp", alt: "Claude 製作 PowerPoint、Excel 與 Word 文件示意", aspect: "portrait" },
    ],
    excerpt: "從備課簡報到 Word、Excel 與 PDF，讓 AI 成為教師與工作者更省時的文件小幫手。",
    body: [
      "覺得生在 AI 時代很幸運。雖然有人說 AI 會取代人，但我反而覺得它幫了我很多忙，也在過程中教會我許多事情。",
      "尤其是做專案簡報這一塊，Claude 能協助把想法整理成大綱、轉成可編輯的 PowerPoint，讓備課與提案少了很多重複作業的時間。",
      "不只是簡報，Word 文件、Excel 表格分析與 PDF 輸出也能透過自然語言指令一起處理。從無中生有、教材轉化到舊檔翻新，都能依照需要選擇合適的做法。",
      "AI 不是取代老師或創作者，而是把時間還給真正重要的思考、教學與交流。",
    ],
    link: { href: "https://www.facebook.com/share/p/14q9mDN2W2Q/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "ai-web-design-service-launch",
    title: "AI 浪潮來襲！艾飛樂網站設計服務正式上線",
    date: "2026-07-31",
    tag: "工具小幫手",
    image: "/images/articles/web-design-service-1.webp",
    heroImage: "/images/articles/web-design-service-1.webp",
    galleryImages: [
      { src: "/images/articles/web-design-service-2.webp", alt: "銀河檔案館網站首頁設計示意", aspect: "landscape" },
      { src: "/images/articles/web-design-service-3.webp", alt: "銀河檔案館案件選擇介面示意", aspect: "landscape" },
      { src: "/images/articles/web-design-service-4.webp", alt: "銀河檔案館互動案件頁面示意", aspect: "landscape" },
    ],
    excerpt: "將 AI Agent 智慧輔助融入網站設計流程，打造兼具質感、故事感與高效體驗的數位門面。",
    body: [
      "擁抱 AI 趨勢，艾飛樂也跟上潮流了！我們將 AI Agent 智慧輔助融入網站設計流程，精準提升開發效率，打造兼具質感、故事感與高效體驗的數位門面。",
      "現在正式開放「企業網頁設計」接案。無論是品牌形象官網、產品銷售一頁式，或是客製化 Web 介面，都能依品牌需求規劃，幫企業建立更有吸引力的數位門面。",
      "從視覺設計、內容結構到互動體驗，會先理解品牌想說的故事，再將它做成好看、好用，也方便後續維護的網站。",
      "想了解更多或預約諮詢，歡迎加入官方 LINE 洽詢。LINE ID：@153yhemn。",
    ],
    link: { href: "https://lin.ee/9wCw26N", label: "加入官方 LINE 諮詢 →" },
  },
  {
    id: "quote-failure-first-step",
    title: "失敗，是比成功更可貴的經歷",
    date: "2026-10-01",
    tag: "最新語錄",
    image: "/images/articles/quote-failure-first-step.webp",
    heroImage: "/images/articles/quote-failure-first-step.webp",
    excerpt: "不用畏懼一時的失敗，它會是成功路上的最佳養分，更紀錄下我們跨出第一步的勇氣。",
    body: [
      "凡走過必留痕跡。曾經努力過的身影也是如此。",
      "我們都不喜歡失敗的滋味，但不可否認，或許我們從這樣寶貴的經驗當中會學習到更多。",
      "不用畏懼一時的失敗，它會是成功路上的最佳養分，更紀錄下我們跨出第一步的勇氣。",
      "#自我成長 #金句語錄 #語錄分享 #勇敢跨出第一步 #失敗為成功之母",
    ],
    link: { href: "https://www.facebook.com/share/p/1J3o5PN7Ng/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-accepting-goodbye",
    title: "不是不想念了，只是終於接受",
    date: "2026-09-19",
    tag: "最新語錄",
    image: "/images/articles/quote-accepting-goodbye.webp",
    heroImage: "/images/articles/quote-accepting-goodbye.webp",
    excerpt: "我們的故事適合被記得，卻不適合再繼續。",
    body: [
      "在人生的旅途中，我們總會遇見幾個人，他們的出現像是一場突如其來的暴雨，既打亂了原本的平靜，卻也滋潤了心底最深處的土壤。",
      "那段時間，我們習慣了彼此的溫度，分享過深夜的秘密，甚至以為這份連結會一直延續下去。然而，命運的轉折往往比想像中更輕巧也更殘酷。不知從何時開始，訊息的回覆越來越慢，空氣中的沉默越來越重，最後，關係在沒有正式告別的安靜中，走向了斷聯。",
      "剛開始的時候，內心總充滿了不甘與拉扯。我們反覆檢視過去的對話，試圖在每一個眼神與細節裡，尋找「是不是自己做錯了什麼」的答案。我們甚至會勇敢地試圖回頭，想要去觸碰那個熟悉的舊環境、舊身影，寄望著時間能撫平過去的僵局與傷痕。",
      "但慢慢地，我們終究會在一次次的冷漠、防備與距離感中清醒過來。原來，有些門一旦關上，就真的不必再強行推開；有些人一旦錯過，強求重逢只會讓彼此更加疲憊。",
      "承認「回不去了」，並不是一種懦弱，而是一場深度的覺醒。",
      "我們之所以還會想念，並不是因為自己不夠堅強，而是因為我們曾經全心全意地投入過。那些一起走過的路、感受過的善意與遺憾，都是真實存在過的痕跡。我們不需要刻意去否定過去，也不需要逼迫自己立刻撕掉所有回憶。允許自己偶爾懷念，那是對曾經重情重義的自己，一份最坦然的尊重。",
      "過客之所以稱為過客，是因為他們的使命只是陪我們走過某一程特定的風景，教會我們如何去愛、如何面對失望，然後轉身離去。",
      "當我們終於願意收回期盼的目光，不再把喜怒哀樂寄托在對方的回應上時，才會發現——原來主導權一直都在自己手裡。把過去留給回憶，把界線還給彼此，騰出充滿疑慮與焦慮的雙手，我們才能在未來的日子裡，坦然地擁抱真正屬於自己的陽光與自由。",
      "謝謝你曾來過我的世界，但這一次，我要一個人勇敢地往前走了。",
    ],
    link: { href: "https://www.facebook.com/share/p/18kpkiXifm/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-life-is-change",
    title: "人生唯一不變的，就是變。",
    date: "2026-08-29",
    tag: "最新語錄",
    image: "/images/articles/quote-life-is-change.webp",
    heroImage: "/images/articles/quote-life-is-change.webp",
    excerpt: "真正重要的，不是祈禱人生永遠不要出事，而是事情發生時，我有沒有能力接住自己。",
    body: [
      "婚姻會變、感情會變、身邊的人會變，連我們自己都一直在變。",
      "所以真正重要的，從來不是祈禱人生永遠不要出事，而是事情發生時，我有沒有能力接住自己。",
    ],
    link: { href: "https://www.facebook.com/share/p/19qofAns55/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-kindness-with-edges",
    title: "善良很珍貴，但必須帶點鋒芒。",
    date: "2026-08-10",
    tag: "最新語錄",
    image: "/images/articles/quote-kindness-with-edges.webp",
    heroImage: "/images/articles/quote-kindness-with-edges.webp",
    excerpt: "把醜話說在前面，不是難搞，而是給彼此設立最健康的安全距離。",
    body: [
      "有時候還是得適當學會「把醜話說在前面」。這句話常被誤解為難相處或缺乏團隊精神，於是習慣把委屈往肚裡吞，總覺得默默做好、不破壞和諧就是成熟。但現實是，當一次次咬牙扛下不合理的負擔、替別人填補一個個漏洞，換來的往往不是感謝，而是理所當然的消耗。",
      "直到把困難與界線攤在陽光下，才恍然大悟，把醜話說在前面，不是難搞，而是給彼此設立最健康的安全距離。在面對資源不足、非自身專業的重擔，或是他人因思慮不周留下的爛攤子，默默承受只會傳遞出「自己很好拿捏」的訊號，讓壓力無限傾倒在自己身上。",
      "真正的成熟，是把話在事前說清楚。就像行車保持安全距離，不是為了攻擊，而是為了在狀況發生時有空間煞車，不至於互相甩鍋、撞得頭破血流。當不再害怕說實話、不再無條件吞委屈，用客觀事實把決策權交回給該負責的人，會發現，周遭的人反而學會了客氣與尊重。",
      "善良很珍貴，但必須帶點鋒芒；配合很難得，但不能以犧牲自己為代價。當不再委屈自己去填補別人的漏洞，把主動權拿回手裡，生活沒有變難，反而因為有了清晰的界線，變得乾淨、踏實而自在。",
    ],
    link: { href: "https://www.facebook.com/share/p/1aArMpYqkB/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-cherish-understanding",
    title: "珍惜那些，真正懂得你好的人",
    date: "2026-07-19",
    tag: "最新語錄",
    image: "/images/articles/quote-cherish-understanding.webp",
    heroImage: "/images/articles/quote-cherish-understanding.webp",
    excerpt: "不是每一份善良，都會立刻得到回報。",
    body: [
      "不是每一份善良，都會立刻得到回報。",
      "但真正值得的人，會在很久很久以後，告訴你：「謝謝你，當時沒有放棄對我好。」",
    ],
    link: { href: "https://www.facebook.com/share/p/17EkNoPJeY/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-last-dignity",
    title: "轉身，是最後的體面",
    date: "2026-07-13",
    tag: "最新語錄",
    image: "/images/articles/quote-last-dignity.webp",
    heroImage: "/images/articles/quote-last-dignity.webp",
    excerpt: "如果毫無保留的結果依然是原地踏步，那轉身，就是我能留給這段關係最後的體面。",
    body: [
      "若有一天你看見這篇時，那就代表你和我一樣都還很在意彼此。",
      "但假如有一天我不再主動去找你，不是因為突然不在意了，而是我已經把能給的溫柔、耐心與努力，毫無保留地給了你。",
      "如果毫無保留的結果依然是原地踏步，那轉身，就是我能留給這段關係，最後的體面。",
    ],
    link: { href: "https://www.facebook.com/share/p/1JFw4pAMub/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-strong-by-enduring",
    title: "沒人天生是強者",
    date: "2026-07-10",
    tag: "最新語錄",
    image: "/images/articles/quote-strong-by-enduring.webp",
    heroImage: "/images/articles/quote-strong-by-enduring.webp",
    excerpt: "所有的獨自升級，都只是為了在最後，能成為那個給你最真誠擁抱的人。",
    body: [
      "披著獅子的皮，假裝無所畏懼，不是為了去征服多麼瘋狂的世界，而是在失序的現實裡，學會獨自消化、面對與反省。",
      "所有的獨自升級，都只是為了在最後，能成為那個給你最真誠擁抱的人。",
    ],
    link: { href: "https://www.facebook.com/share/p/1FRXxm64wL/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-comfort-zone",
    title: "真正的危機，不是眼前的困難。",
    date: "2026-07-06",
    tag: "最新語錄",
    image: "/images/articles/quote-comfort-zone.webp",
    heroImage: "/images/articles/quote-comfort-zone.webp",
    excerpt: "真正的危機，是因為太舒服，而失去了看清現實、改變自己的能力。",
    body: [
      "最近經歷了種種現實後瞬間被打醒，決定又回去補習進修，或許人最可怕的，不是沒能力，而是有時候當待在舒適圈太久，連現實都看不清了。",
      "人一旦習慣了安逸，就像溫水裡的青蛙。水溫一點一滴升高，卻因為變化太慢，漸漸失去了警覺；生活也是如此，當一切都太舒服時，人很容易誤以為現況會永遠不變。",
      "日子久了不再學習、不再成長、不再提升自己，甚至開始聽不進別人的提醒，也看不見外面的世界早已改變。真正可怕的，不是競爭對手變強，而是自己還活在昨天，以為一切都和從前一樣。",
      "這個世界每天都在進步，你停在原地，就已經是在退步。舒適圈可以讓人休息，卻不能讓人久留。適時接受新的挑戰、學習新的能力、接觸不同的觀點，你才會發現，不是世界變得殘酷，而是自己曾經看得太少。",
      "真正的危機，不是眼前的困難，而是因為太舒服，而失去了看清現實、改變自己的能力。",
      "願我們都能保持一份清醒，不被安逸麻痺，不被習慣困住，在每一次突破中，成為更好的自己。",
    ],
    link: { href: "https://www.facebook.com/share/p/19Y3UofNJ8/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-workplace-chess",
    title: "既是棋子，也是棋手",
    date: "2026-07-03",
    tag: "最新語錄",
    image: "/images/articles/quote-workplace-chess.webp",
    heroImage: "/images/articles/quote-workplace-chess.webp",
    excerpt: "看懂人性，所以能並肩作戰；看透價值，所以從不迷失方向。",
    body: [
      "在職場的大棋盤上，我們每天都能看見兩種人。一種人像「完美的齒輪」，他們擁有極高的能力、純熟的技術，日復一日地精準運作。然而，齒輪終究是可以被複製與取代的。",
      "另一種人，則是「獨一無二的靈魂」，他們不一定事必躬親，但腦中的想法與觀點，卻是任何範本與 AI 都無法量產的珍貴資產。",
      "最近，我常常在思考，自己屬於哪一種？後來我發現，真正的強者，從不讓自己被單一標籤給框限。因為多數人進入職場，拿的是「員工思維」的劇本。計較付出的工時、抱怨不公的體制，在被動的框架裡尋求安全感。",
      "但我不同，在員工的軀殼裡，我同時裝著一個「商人」的心智。身為員工的我深諳人性，知道基層的痛點與成本，明白一條政令下去會引起什麼樣的漣漪，所以我懂得如何與人並肩作戰。但身為商人的我看透價值，不再把工作當成「拿時間換薪水」的消耗，而是當成一場「資產投資」的賽局。我在乎投報率，更在乎我的能力要如何精準地賣在最高點。",
      "這種雙重視角，讓我能用員工的雙腳踩穩大地，同時用商人的雙眼看清局勢。",
      "在職場的賽局裡，我既是下棋的棋子，也是佈局的棋手。看懂人性，所以能並肩作戰；看透價值，所以從不迷失方向。",
      "當組織需要執行力時，我可以是那顆最精準、最無懈可擊的棋子，把事情做到極致；但在心態上，我從未卸下棋手的帽子。",
      "我站在高處，冷靜地觀察每一次資源的流動、每一次利益的交換、以及每一個決策背後的底牌。",
      "我不悲觀，因為我懂遊戲規則；我也不盲目，因為我知道終點在哪。",
      "我覺得能力或許是籌碼，因為它讓你拿到入場券；但想法就像是演算法，它決定你能走多遠。",
      "在這個滿是完美齒輪的世界裡，有能力的人很多，但能看見盲點、定義方向的人卻寥寥無幾。我不擔心自己被定價，因為當你同時看懂人性與價值，你就不再只是體制下被動的生存者，而是這場職場賽局裡，那個暗中佈局、獨一無二的操盤手。",
    ],
    link: { href: "https://www.facebook.com/share/p/1A5vQEuHe7/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-solitude",
    title: "獨處，是溫柔的體貼",
    date: "2026-07-02",
    tag: "最新語錄",
    image: "/images/articles/quote-solitude.webp",
    heroImage: "/images/articles/quote-solitude.webp",
    excerpt: "最讓我感到安心的容身之處，其實是自己的內心。",
    body: [
      "我是一個喜歡一個人的人。這並非出於孤僻，也不是對世界的抗拒，而是在無數次與人交錯的瞬間後，我終於發現，最讓我感到安心的容身之處，其實是自己的內心。",
      "我喜歡自己規劃一趟旅行，沒有妥協，只有隨心所欲的風景；我喜歡一個人逛街，不必遷就別人的步伐，停走全憑心意。當我待在屬於自己的空間裡，看一本書、聽一首歌，或僅僅只是安靜地看著窗外發呆，那種不需迎合、不需閱讀空氣的自在，是世界上最奢侈的充電方式。",
      "當然，生活總有不得不妥協的時刻。職場上的應酬、社交場合的寒暄，有時像一場突如其來的雨，總會帶給我一絲不自在與莫名的壓力。在那些時刻，我必須穿上外向的盔甲，努力扮演一個合群的社會人。",
      "說實話，我偶爾也會渴望陪伴。看到有趣的迷因、讀到觸動心弦的句子時，也會希望有個懂我的朋友能陪我聊聊天。但更多時候，當喧囂散去，我依然會深深覺得，還是回到一個人的狀態最為踏實。",
      "因為，在一個人的世界裡，我不需要去猜測別人的心思，也不用擔心自己的沉默會冷場。",
      "每個人都有自己與世界相處的頻率。別人喜歡在人群中發光，而我，只想在自己的角落裡安安靜靜地生活。喜歡獨處，是我對自己最溫柔的體貼。",
    ],
    link: { href: "https://www.facebook.com/share/p/1DrEyhLZ7w/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-distant-admiration",
    title: "遠遠看花開",
    date: "2026-07-01",
    tag: "最新語錄",
    image: "/images/articles/quote-distant-admiration.webp",
    heroImage: "/images/articles/quote-distant-admiration.webp",
    excerpt: "有一種更高級的深情，叫「遠遠欣賞」。",
    body: [
      "長大後才明白，有一種更高級的深情，叫「遠遠欣賞」。因為摘下來，它就會枯萎。",
      "很多美好的關係，一旦非要強求一個結果、一個名分，反而在現實的柴米油鹽或拉扯中，磨掉了最初的心動。因為喜歡是佔有，而愛是成全。",
      "只要看著你在你的世界裡閃閃發光、笑得燦爛，那對我來說，就是最好的結局。我的世界有沒有你，其實沒那麼重要了。",
      "因為遺憾，有時候比圓滿更深刻。得不到的，永遠在記憶裡保持著最完美的姿態。",
      "我的喜歡，與你無關。它是我心底的一場海嘯，也是我轉身時的一陣微風。",
      "把喜歡留在心裡，不是懦弱，也不是退縮。而是我用最溫柔的方式，保護了你，也保全了這份情感最初的純粹。",
      "謝謝你曾驚艷過我的時光。接下來的路，你就繼續盛開吧，而我會帶著這份美好的記憶，繼續往前走。",
      "不摘花，是因為我希望你永遠是那朵，開得最驕傲的花。",
    ],
    link: { href: "https://www.facebook.com/share/p/1NVZ3TMYwD/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-not-perfect",
    title: "你不需要向世界證明你有多完美。",
    date: "2026-06-29",
    tag: "最新語錄",
    image: "/images/articles/quote-not-perfect.webp",
    heroImage: "/images/articles/quote-not-perfect.webp",
    excerpt: "敢於展現脆弱的勇氣，才是真正的強大。",
    body: [
      "你不需要向世界證明你有多完美。",
      "坦然接受自己的不完美，懂得在需要時求助，在迷茫時停下，這種敢於展現脆弱的勇氣，才是真正的強大。",
    ],
    link: { href: "https://www.facebook.com/share/p/1EtnEDnUFJ/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-after-levels-bloom",
    title: "關卡之後，便是繁花盛開。",
    date: "2026-06-23",
    tag: "最新語錄",
    image: "/images/articles/quote-after-levels-bloom.webp",
    heroImage: "/images/articles/quote-after-levels-bloom.webp",
    excerpt: "那些走過的路，每一步都算數；回頭望去，輕舟已過萬重山。",
    body: [
      "人生有時候就像一場停不下來的遊戲，是一關又一關的突破。小時候總以為長大就是終點，後來才發現，長大只是拿到了更多隱藏關卡的入場券。",
      "每一次面對未知的挑戰，我們都像是一個裝備還不夠齊全的冒險者，帶著一身的青澀與笨拙，硬著頭皮往前衝。跌倒過、質疑過，也曾看著別人的耀眼，心疼起自己的不完美。",
      "過去的不足，如今都變成了最扎實的底氣。那些走過的路，每一步都算數。如果沒有經歷過那些「不夠好」的時刻，我們大概很難學會如何優雅地轉身，更無法體會關關難過關關過之後的豁然開朗。",
      "曾經的迷惘變成了現在做決定時的果斷。曾經的脆弱鍛造出如今百毒不侵的堅韌。曾經的遺憾讓我們更懂得珍惜眼前的每一個當下。",
      "原來，那些我們曾急著想掩蓋的笨拙與缺失，並不是人生的污點。它們更像是土壤裡的養分，默默地在黑暗中滋養著根系，直到有一天，撐起了一整片繁花似錦的自己。",
      "敬，此時此刻的自己。回頭望去，輕舟已過萬重山。那些過去的不足，不再是絆腳石，而是變成了一座座階梯，讓我們站得更高、看得更遠；它們也化作胸前隱形的勳章，無聲地證明著：「看啊，我真的挺過來了。」",
      "這一路上的破關斬將，你辛苦了。不需要去羨慕別人的劇本，因為你正在寫的這一本，經歷過低谷，反彈得更高，無疑是最精彩的一章。",
      "#艾飛樂 #語錄 #illustration",
    ],
    link: { href: "https://www.facebook.com/share/p/1BUZvqHtWw/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-grateful-today",
    title: "感謝現在擁有的這一天",
    date: "2026-06-19",
    tag: "最新語錄",
    image: "/images/articles/quote-grateful-today.webp",
    heroImage: "/images/articles/quote-grateful-today.webp",
    excerpt: "與其去害怕失去，不如去感謝我們現在擁有的這一天。",
    body: ["與其去害怕失去，不如去感謝我們現在擁有的這一天。"],
    link: { href: "https://www.facebook.com/share/p/1BwDxSGifH/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-tide-in-heart",
    title: "想你的潮水",
    date: "2026-06-16",
    tag: "最新語錄",
    image: "/images/articles/quote-tide-in-heart.webp",
    heroImage: "/images/articles/quote-tide-in-heart.webp",
    excerpt: "你的一句冷淡，就讓我退回岸邊。",
    body: [
      "每個人的心中都住著一個人。你的一句冷淡，就讓我退回岸邊。",
      "可你不知道，在浪真的湧向你之前，我已經把想你的潮水，壓回心裡好多遍。",
    ],
    link: { href: "https://www.facebook.com/share/p/1BwDxSGifH/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-hidden-cracks",
    title: "湖面下碎裂的光",
    date: "2026-04-22",
    tag: "最新語錄",
    image: "/images/articles/quote-hidden-cracks.webp",
    heroImage: "/images/articles/quote-hidden-cracks.webp",
    excerpt: "那些看不見的裂痕，仍在水底，慢慢作痛。",
    body: [
      "表面像一面無波的湖，底下卻藏著碎裂的光。",
      "那些看不見的裂痕，仍在水底，慢慢作痛。",
    ],
    link: { href: "https://www.facebook.com/share/p/1CgJhRx6ER/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-tide-and-warmth",
    title: "潮汐與餘溫",
    date: "2026-04-17",
    tag: "最新語錄",
    image: "/images/articles/quote-tide-and-warmth.webp",
    heroImage: "/images/articles/quote-tide-and-warmth.webp",
    excerpt: "你是自由的，不該是一場永無止盡的守望。",
    body: [
      "我們都曾是那座在月光下沈睡的舊港口，懷揣著一疊泛黃的信件，守著那艘早已駛離、卻又不斷在夢裡返航的老船。",
      "手裡的繩索勒出了深紅的痕跡，你以為那是命運的紅線，於是你站在礁石上，奮力揮舞著帶火的長矛，試圖擋住那些湧向遺憾的浪。",
      "但親愛的，你看那海上的迷霧正漸漸散去，那些曾讓你窒息的幽暗，不過是為了掩蓋一場即將乾涸的雨。",
      "當你終於放下了緊握的舵，不再試圖用受傷的意志去馴服整片海洋，你會發現，那份最深的眷戀，從來不是為了把你困在過去的深淵，而是為了在下一個黎明到來前，提醒你是自由的，不該是一場永無止盡的守望。",
    ],
    link: { href: "https://www.facebook.com/share/p/19TE6WZ9Ef/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-cocoon",
    title: "破繭",
    date: "2026-04-08",
    tag: "最新語錄",
    image: "/images/articles/quote-cocoon.webp",
    heroImage: "/images/articles/quote-cocoon.webp",
    excerpt: "破繭，不是為了變得更強，而是願意放下防備，去觸碰仍然存在的溫柔。",
    body: [
      "有時候，我們像被困在透明殼裡的人。外面的世界很吵，我們卻只能安靜地呼吸，學著用剛剛好的理性說話，把真正的情緒，一層一層封在裡面。",
      "你在你的殼裡，我在我的這一端。看起來靠近，其實始終隔著一層看不見的距離。",
      "我曾在人群裡看著你，看見你在兩種重量之間搖晃：一邊是責任，一邊是心。你把自己撐得很穩，像什麼都能承受；可我知道，那層殼底下，早就堆滿了無聲的疲憊。",
      "而我也是。我也曾把話收回去，把情緒吞進去，用沉默假裝自己不需要誰。只是那樣的我們，都太用力了。用力到，連靠近都變得困難。",
      "可是我記得那些殼與殼之間，曾經有一道光。很微弱，卻很真實。在最混亂的時候，還能辨認彼此的溫度，像在黑暗裡找到一點不該存在的柔軟。",
      "我一直以為，只要再靠近一點，就能碰到你。可後來才明白，不是距離太遠，而是我們都還沒準備好讓殼裂開。",
      "於是我們一邊渴望，一邊退後；一邊靠近，一邊防備。直到某一天你開始累了，我也不再那麼堅持。那些銳利的邊角，慢慢鬆動。不是因為誰贏了，而是終於承認我們都只是想被好好對待的人。",
      "於是殼開始出現裂痕，光慢慢滲進來。也許我們回不去從前，也許那些錯過，無法被時間完全修補。但在那一刻，我們終於不再躲。",
      "原來破繭，不是為了變得更強，而是願意放下防備，伸出手，去觸碰那份仍然存在的溫柔。如果你也還在那裡，那我們就一起，慢慢走出來。",
    ],
    link: { href: "https://www.facebook.com/share/p/1PZE5XWcgq/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "ivy-digital-portfolio",
    title: "Ivy 的數位創作作品集 電子書",
    date: "2026-09-11",
    tag: "工具小幫手",
    image: "/images/articles/ivy-digital-portfolio-cutout.webp",
    heroImage: "/images/articles/ivy-digital-portfolio-dm.webp",
    excerpt: "把 11 年以上的工作經歷、AI 應用、社群經營、影音與視覺設計，整理成一冊可以線上翻閱的電子作品集。",
    body: [
      "這次，我把自己的工作經歷與創作成果整理成一份線上作品集。從國際貿易、行政與專案管理的實務背景，到數位文創、社群內容、平面設計、影片剪輯與 AI 工具應用，這些看似不同的能力，慢慢組成了現在的我。",
      "作品集中收錄艾飛樂品牌經營、Facebook 與 Instagram 成效、官方 LINE、影片剪輯與動畫、AI 真人 IP 企劃，以及電商視覺、DM、Banner、LINE 貼圖、似顏繪、客製商品等設計作品。",
      "另外也整理了 AR／VR 線上策展、互動闖關與 3D 角色建模成果，呈現我如何運用不同工具，把一個想法從企劃、素材製作一路完成到可以實際觀看與操作的成品。",
      "這份作品集採用電子書方式呈現，不需要下載檔案就能直接翻頁，也可以依照章節快速瀏覽或放大觀看，希望讓每位面試主管都能更清楚地看見我的能力與工作方式。",
    ],
    link: { href: "/story#story-portfolio", label: "翻閱完整電子作品集 →" },
  },
  {
    id: "accounting-helper-launch",
    title: "艾飛樂會計小幫手上線了！",
    date: "2026-09-09",
    tag: "工具小幫手",
    image: "/images/articles/accounting-helper-cutout.webp",
    heroImage: "/images/articles/accounting-helper-dm.webp",
    excerpt: "把接案、周邊、占卜服務的記帳難題，變成點兩下就能算完的小事。",
    body: [
      "經營工作室這幾年，我發現插畫接案跟開店最頭痛的，往往不是畫圖，而是後面那一堆數字：這張圖報價多少才划算？平台抽成扣一扣還剩多少利潤？發票要開多少稅額？勞健保又該怎麼算？",
      "所以我做了「艾飛樂會計小幫手」，把這些常常卡住我的問題，整理成一頁就能用的工具站。",
      "裡面有 8 個小幫手：利潤小幫手、成本小幫手、分潤小幫手、發票小幫手、營業稅小幫手、薪資小幫手、勞健保小幫手，還有帶你一步步了解流程的公司設立小幫手。輸入數字，馬上看到結果，不用再拿計算機慢慢按。",
      "首頁還有一個 AI 問答框，遇到不知道怎麼算、或想先了解方向的問題，都可以直接問我；如果是比較複雜的勞資或法規問題，也會幫你指向對應的官方網站（勞動部、勞保局、健保署等），不用自己大海撈針。",
      "所有試算都只是參考，正式金額還是要以帳務資料為準；遇到特殊情況，也建議再找專業會計師確認。但日常那些「先抓個大概」的計算，現在艾飛樂可以幫你一起算了。",
    ],
    link: { href: "/accounting", label: "前往會計小幫手 →" },
  },
  {
    id: "service-rate-card-launch",
    title: "影片剪輯與平面設計，2026 服務報價",
    date: "2026-09-10",
    tag: "服務資訊",
    image: "/images/articles/service-rate-card.webp",
    heroImage: "/images/articles/service-rate-card.webp",
    excerpt: "接案價格到底怎麼算？這次把插畫、剪輯、設計的報價全部攤開來給你看，還能線上試算。",
    body: [
      "常常有人私訊問我：「畫一張語錄圖卡大概多少錢？」「剪一支影片要抓多久？」每次都要重新報價、來回溝通，說真的蠻花時間的，你我都是。",
      "所以這次我把語錄插畫設計、短影音剪輯、平面設計、AI 短影音等服務的價格，整理成一頁「服務報價單」公開給大家看，照 2026 年接案行情定價，報價公開沒有隱藏加購，初稿確認後也提供 2 次免費修改。",
      "最方便的是最上面那個「自動報價試算」——不用等我回覆，自己選需要的項目跟數量，就能馬上看到預估金額，喜歡的話可以直接透過 LINE 把試算結果送出來詢問，省掉來回對報價的時間。",
      "如果你也在想「這個服務大概多少錢」，歡迎直接進去點點看，有任何問題也可以直接跟我聊聊 💬",
    ],
    link: { href: "/works/catalog/", label: "查看商品服務方案 →" },
  },
  {
    id: "tarot-service-menu-launch",
    title: "塔羅占卜服務項目更新了",
    date: "2026-09-10",
    tag: "服務資訊",
    image: "/images/articles/tarot-service-pricing.webp",
    excerpt: "一次占卜、5 個問題，指引方向、看見答案；單次服務跟 VIP 包月方案這次一次整理給你看。",
    body: [
      "很多人第一次找我占卜，都會問：「我只是想問一個問題，也可以嗎？」「如果想常常來問，有沒有比較划算的方案？」這次把大家常問的整理成一頁服務項目，單次到長期都有對應的選擇。",
      "單次服務的部分：單題占卜 $400／1 個問題；套餐占卜 $1000／5 個問題（限問一主題、不追加）；另外還有比較輕量的字卡訊息、正念卡各 $300，適合想快速抓一個方向、或單純想抽張卡看看現在的自己在想什麼的人。",
      "如果想要比較長期的陪伴，這次也推出 VIP 包月方案：Light VIP（輕療癒）$2999／月，每月可占卜 3 次；Healing VIP（深度療癒）$4999／月，每月 6 次、還有每月運勢分析；Premium VIP（專屬陪伴）$7999／月，每月 9 次、優先回覆、專屬陪伴解析。適合正在經歷感情、工作轉折，需要持續追蹤與陪伴的人。",
      "所有服務預約後 48 小時內回覆，以文字解析為主，忙碌時也會依序回覆，不會漏掉你的提問。想看完整服務內容與價格，歡迎直接進塔羅占卜頁面看看 🔮",
    ],
    link: { href: "/tarot", label: "查看塔羅占卜服務 →" },
  },
  {
    id: "tarot-testimonials-update",
    title: "塔羅占卜客戶回饋心得分享",
    date: "2026-09-10",
    tag: "服務資訊",
    image: "/images/articles/tarot-testimonials-feedback.webp",
    excerpt: "每一則留言都認真看過，也整理成一頁分享給還在猶豫的你，看看其他人怎麼說。",
    body: [
      "占卜這件事很私人，很多人第一次來之前，都會猶豫：「這真的準嗎？」「花這筆錢值得嗎？」比起我自己說再多，不如讓真的來過的人告訴你。",
      "這次把過去收到的客戶回饋整理成一頁，裡面有 31 則真實留言，很多人分享自己容易內耗、負面情緒一來就想很多，透過占卜把混亂的心情梳理出方向，也有人特別提到回應速度快、建議務實不會太直接冷冰冰，聽完會覺得心情鬆了不少。",
      "也有人提到，之前找過算命老師，講話比較直接、聽完反而壓力更大，花錢買心情差更糟糕；相比之下希望艾飛樂的占卜能給的是陪伴跟具體方向，而不是單純的斷言。",
      "這些留言我都一則一則看過，也是每次接下一張牌前，提醒自己要更用心的原因。如果你也想知道占卜是不是適合現在的你，歡迎進頁面看看其他人的真實回饋，也可以直接到 Google 評論看更完整的內容 💌",
    ],
    link: { href: "/tarot", label: "查看客戶真實回饋 →" },
  },
  {
    id: "quote-new-beginning",
    title: "新的開始，從改變自己開始。",
    date: "2026-03-29",
    tag: "最新語錄",
    image: "/images/articles/quote-new-beginning.webp",
    heroImage: "/images/articles/quote-new-beginning.webp",
    excerpt: "如果還帶著舊有的習慣與情緒，回頭不過是再走一次曾經走過的路。",
    body: [
      "有些人以為，只要重新開始，一切就會不一樣。但其實，如果還帶著舊有的習慣、舊有的情緒、舊有那個不敢面對自己的自己，那麼回頭，不過是再走一次曾經走過的路。",
      "那些讓人受傷的，從來不是相遇，而是沒有被改變的相處方式。我們都很努力去愛，卻忘了去學會怎麼好好愛。於是一次又一次，在同樣的地方跌倒，在同樣的問題裡迷路。",
      "直到有一天，你終於願意停下來，不再急著抓住誰，而是先看清自己。當你開始改變，開始理解、開始放下、開始長出新的樣子，那時候，新的開始才會真正出現。",
    ],
  },
  {
    id: "quote-no-one-wins",
    title: "誰也沒有贏",
    date: "2026-03-24",
    tag: "最新語錄",
    image: "/images/articles/quote-no-one-wins.webp",
    heroImage: "/images/articles/quote-no-one-wins.webp",
    excerpt: "其實我們都懂對方想要的是什麼，只是誰也不願意先退一步。",
    body: [
      "他有他的想法和感受，我有我的堅持與不安。我們都在說話，卻好像從來沒有真正聽見彼此。你不知道我要的是什麼，我也不確定你想留下還是離開。",
      "我們很像，一樣倔強、一樣不願低頭。好的時候，好到以為可以走很遠；壞的時候，卻傷得連回頭都覺得累。",
      "其實我們都懂，對方想要的是什麼。只是誰也不願意，先退一步。於是愛變成了拉扯，靠近變成了對抗，到最後，誰也沒有贏。只剩下兩個人，在彼此的世界裡，慢慢失去彼此。",
    ],
    link: { href: "https://www.facebook.com/aibi0219/posts/pfbid0BPw8xhF4td4r7haQzR5EJyrwMvxDs35AFdfuJqcjZQ7AWc815XxBvi6XMwLWy1s8l", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-tenderness-and-indifference",
    title: "溫柔與冷漠",
    date: "2026-03-16",
    tag: "最新語錄",
    image: "/images/articles/quote-tenderness-and-indifference.webp",
    heroImage: "/images/articles/quote-tenderness-and-indifference.webp",
    excerpt: "如果你不珍惜，我也可以給你全世界的冷漠。",
    body: ["我可以給你全世界的溫柔，但如果你不珍惜，我也可以給你全世界的冷漠。"],
    link: { href: "https://www.facebook.com/share/p/1DZyo3ivqT/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-countdown-to-leaving",
    title: "我們其實早就站在離開的路上。",
    date: "2026-03-09",
    tag: "最新語錄",
    image: "/images/articles/quote-countdown-to-leaving.webp",
    heroImage: "/images/articles/quote-countdown-to-leaving.webp",
    excerpt: "有些離開從來不是突然發生的，它其實早就悄悄開始倒數了。",
    body: [
      "明知道不會有結果，明知道這可能是一場錯誤。原以為自己已經做好心理準備，隨時都能抽身離開。可當一切真正開始時，才發現自己還是忍不住像飛蛾一樣，一次又一次撲向那團光。",
      "有些離開，從來不是突然發生的。它其實早就悄悄開始倒數了。從訊息回得越來越慢的那一天，從沉默漸漸多過對話的那一刻，從我們都開始學會假裝沒有那麼在意的時候。",
      "時間沒有停下來等任何人，它只是很安靜地一秒一秒往前走。好像有人在心裡按下了一個看不見的倒數鍵。而我們，其實早就站在離開的路上。",
    ],
    link: { href: "https://www.facebook.com/share/p/18a4stADdR/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-let-time-answer",
    title: "把答案交給時間。",
    date: "2026-03-05",
    tag: "最新語錄",
    image: "/images/articles/quote-let-time-answer.webp",
    heroImage: "/images/articles/quote-let-time-answer.webp",
    excerpt: "讓那些無法說清的情緒，慢慢沉澱，慢慢淡忘。",
    body: [
      "人來人往的世界裡，我們早已習慣相遇與離開。只是偶爾，會有那麼一兩個意外，在毫無防備的時候，悄悄走進生命。",
      "於是開始放不下，想離開，卻又捨不得。在矛盾與糾結之間反覆猶豫、反覆拉扯，最後只能把答案交給時間。讓那些無法說清的情緒，慢慢沉澱，慢慢淡忘。",
    ],
    link: { href: "https://www.facebook.com/share/p/19r3Bt2AJ6/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-facing-truth",
    title: "面對真相，是復原的開始",
    date: "2026-02-28",
    tag: "最新語錄",
    image: "/images/articles/quote-facing-truth.webp",
    heroImage: "/images/articles/quote-facing-truth.webp",
    excerpt: "真正讓人疲憊的，從來不是答案本身，而是逃避。",
    body: [
      "有時候，我們不是不知道真相，只是害怕承認。害怕一旦看清，那些自我安慰的幻想就會碎裂；害怕一旦誠實，就再也回不到從前的天真。",
      "可其實真正讓人疲憊的，從來不是答案本身，而是逃避。面對真相雖然痛，那種痛像冷風吹進傷口，刺得人紅了眼眶。",
      "但也正因為看清，我們才終於停止欺騙自己；也正因為承認，傷口才有機會真正癒合。有些離開，是為了不再消耗；有些清醒，是為了重新開始。痛，不代表失敗。痛，是身體在告訴你你正在復原。當你願意看見真實的那一刻，其實你已經，比昨天更勇敢了一點。",
    ],
    link: { href: "https://www.facebook.com/share/p/18ywdRVwg9/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-mature-reunion",
    title: "成熟後，再次選擇彼此",
    date: "2026-02-27",
    tag: "最新語錄",
    image: "/images/articles/quote-mature-reunion.webp",
    heroImage: "/images/articles/quote-mature-reunion.webp",
    excerpt: "真正的復合不是回到從前，而是彼此都變得更好後重新選擇彼此。",
    body: [
      "真正的復合不是回到從前，而是彼此都變得更好後重新選擇彼此。不是因為寂寞，不是因為不甘心，更不是因為習慣了對方的存在。",
      "而是在分開的日子裡，各自學會了誠實、學會了溝通，也學會了怎麼在愛裡保護自己。你不再逃避，我不再試探。你不再冷淡，我不再慌張。",
      "當兩個人都能好好站穩自己，再伸出手的那一刻——不是回頭，而是成熟之後的再一次選擇。那樣的重逢，才值得。如果沒有重逢，也沒關係。因為真正變好的人，終究會遇見同樣成熟的愛。",
    ],
    link: { href: "https://www.facebook.com/share/p/1J85uyNQM7/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-push-away-but-reluctant",
    title: "想把你推遠，卻捨不得。",
    date: "2026-02-25",
    tag: "最新語錄",
    image: "/images/articles/quote-push-away-but-reluctant.webp",
    heroImage: "/images/articles/quote-push-away-but-reluctant.webp",
    excerpt: "我把你推遠不是因為不愛，而是太害怕最後被留下。",
    body: [
      "有時候不是不在乎才把人推開，而是太在乎才會慌亂。像握著一杯溫水，明明剛好卻害怕它終究會冷，於是手指鬆開，假裝是自己不要的。",
      "我嘴上說著「那就算了吧」，心裡卻一遍一遍問：如果那天我不要那麼衝動，如果那時我多給你一點空間，是不是就不會走到沉默。",
      "人有時候很矛盾，想要被抱緊卻又先後退一步，想靠近卻又提前道別。我把你推遠不是因為不愛，而是太害怕最後被留下。可當你真的離開，我才發現，原來我推開的不是你，是那份我好不容易才遇見的溫柔。",
    ],
    link: { href: "https://www.facebook.com/aibi0219/posts/pfbid0dX1L3YKa15Tw87iGzUHvmtSpvyud2vjMd6DNtypdhUTr9V5EktGdD4BgLm3q5kcSl", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-different-temperatures",
    title: "那時候的快樂很真",
    date: "2026-02-14",
    tag: "最新語錄",
    image: "/images/articles/quote-different-temperatures.webp",
    heroImage: "/images/articles/quote-different-temperatures.webp",
    excerpt: "那時候的快樂很真，只是我們感受著不同的溫度。",
    body: ["那時候的快樂很真，只是我們感受著不同的溫度。"],
    link: { href: "https://www.facebook.com/share/p/1FF9XAyoS6/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-choose-happiness",
    title: "一念之間，我選快樂",
    date: "2026-01-20",
    tag: "最新語錄",
    image: "/images/articles/quote-choose-happiness.webp",
    heroImage: "/images/articles/quote-choose-happiness.webp",
    excerpt: "願意多做一點、少計較一點，只要心是自在的，就值得。",
    body: ["人生不必太計較公平，因為真正的公平，本來就不存在。願意多做一點、少計較一點，只要心是自在的，就值得。很多煩惱，其實只是一念之間，所以我選快樂。"],
    link: { href: "https://www.facebook.com/share/p/1BwuKWTxJd/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-heart-shell",
    title: "我的心包有一層硬殼。",
    date: "2026-01-06",
    tag: "最新語錄",
    image: "/images/articles/quote-heart-shell.webp",
    heroImage: "/images/articles/quote-heart-shell.webp",
    excerpt: "能破殼而入的東西極其有限，所以我才不能對人一往情深。",
    body: ["或許我的心包有一層硬殼，能破殼而入的東西是極其有限的。所以我才不能對人一往情深。"],
    link: { href: "https://www.facebook.com/aibi0219/posts/pfbid03746Qi8fZ3fw3McfRqSXeLmDdAqi3kVHoqsWarVwgmBAfmYeKoWvBA32pCc75x2KMl", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-new-year-gentleness",
    title: "願每一步都離自己更近",
    date: "2026-01-01",
    tag: "最新語錄",
    image: "/images/articles/quote-new-year-gentleness.webp",
    heroImage: "/images/articles/quote-new-year-gentleness.webp",
    excerpt: "在害怕的時候，還願意慢慢往前走，那就已經很好了。",
    body: ["這一年，我們沒有一定要變得多厲害，也沒有一定要馬上想清楚方向。只要在害怕的時候，還願意慢慢往前走，那就已經很好了。", "願新的一年，你能被世界溫柔對待，也能在某些安靜的時刻，學會抱緊自己。新年快樂，願你走的每一步，都離自己更近一點。"],
    link: { href: "https://www.facebook.com/share/v/1JuuQsRSKy/", label: "前往 Facebook 原貼文 →" },
  },
  {
    id: "quote-right-place",
    title: "站對位置，世界就鬆開了",
    date: "2025-12-25",
    tag: "最新語錄",
    image: "/images/articles/quote-right-place.webp",
    heroImage: "/images/articles/quote-right-place.webp",
    excerpt: "留下的，不是遺憾，而是一種剛剛好的安放。",
    body: [
      "世界很大，位置站對了，很多事情自然會鬆開。留下的，不是遺憾，而是一種剛剛好的安放。有些關係走到後來，才發現真正需要調整的，從來不是距離，而是站的位置。",
      "當節奏不同、狀態不一樣，再靠近也只會彼此拉扯，於是沉默反而成了保護，而不是拒絕。曾經以為，把話說清楚就能讓事情回到原點，後來才懂，有些誤會不是語言能解決的，而是需要時間讓視角慢慢拉開。",
      "於是開始學會把重心收回來，把情緒整理好，把界線放在剛剛好的地方。不急著證明什麼，也不再勉強靠近。不是冷淡，而是理解到，真正舒服的互動，從來不需要用力維持。",
      "如果未來有一天，能在更平靜的狀態下再次對話，那會是一種成熟之後的相遇；如果沒有，也能帶著尊重，各自把路走穩。不是所有關係都需要一個結果，有些存在，本身就已經完成了它的意義。",
    ],
    link: { href: "https://www.facebook.com/share/v/1GZQ3j7ifQ/", label: "前往 Facebook 原貼文 →" },
  },
];
