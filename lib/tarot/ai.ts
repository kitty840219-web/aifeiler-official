import { CardDraw } from "./cards";
import { ReadingReport, ReadingStyle } from "./reading";

// Gemini 金鑰只會留在 Cloudflare Worker 的加密密鑰中，不會送到瀏覽器。
export const TAROT_API_URL = process.env.NEXT_PUBLIC_TAROT_API_URL || "https://claude.kitty840219.workers.dev";

export type BirthInfo = {
  self: { name?: string; gender?: string; date: string; time?: string };
  partner?: { name?: string; gender?: string; date: string };
};

const POSITION_LABELS = ["過去", "現在", "未來"];
export const RELATIONSHIP_POSITION_LABELS = ["目前關係能量高低", "未來三個月感情運勢", "對方對你的看法", "對方對這段關係的想法", "目前阻礙和關鍵點"];

function positionLabels(count: number) {
  if (count === 5) return RELATIONSHIP_POSITION_LABELS;
  if (count === 3) return POSITION_LABELS;
  return ["核心訊息"];
}

function payloadCards(draws: CardDraw[], customPositions?: string[]) {
  const labels = customPositions?.length === draws.length ? customPositions : positionLabels(draws.length);
  return draws.map((draw, index) => {
    const orientation = draw.isReversed ? draw.card.reversed : draw.card.upright;
    return {
      position: labels[index] ?? `第 ${index + 1} 張`,
      name: draw.card.name,
      isReversed: draw.isReversed,
      keywords: orientation.keywords,
      meaning: orientation.meaning,
    };
  });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function postReading(body: string): Promise<ReadingReport> {
  const response = await fetch(TAROT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || "解牌服務暫時無法使用");
  return data as ReadingReport;
}

export async function requestAiReading(
  draws: CardDraw[],
  question: string,
  styles: ReadingStyle[],
  followUp?: string,
  birthInfo?: BirthInfo,
  positions?: string[],
): Promise<ReadingReport> {
  const body = JSON.stringify({ question, followUp, styles, cards: payloadCards(draws, positions), birthInfo });
  try {
    return await postReading(body);
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    await sleep(800);
    try {
      return await postReading(body);
    } catch (retryError) {
      if (!(retryError instanceof TypeError) || !draws.length) throw retryError;
      return interpretSpread(draws, question, styles, followUp, positions);
    }
  }
}

// Match by label because three-question spreads can be selected in any order.
const prompts: Record<string, string> = {
  "目前對方對我的真實想法": "對方可能還在衡量，和你說真話時能不能安心。觀察對方是否願意談起分開的原因。",
  "目前對方對復合的想法": "願意回訊息和願意重新交往有段距離。對方若主動談到重新相處的條件，才比較接近復合的意願。",
  "分開後真正的問題點": "回想最後一次爭執，誰的需要一直沒被聽見？這可能就是重來後最容易再碰到的問題。",
  "未來三個月的復合機會": "三個月內若能從偶爾寒暄走到一起討論怎麼改，復合才有著力點。只有懷舊的話，先保留期待。",
  "我該如何提升復合可能性": "若彼此仍願意聯絡，挑一件自己能改的事說清楚，再留空間讓對方決定。",
  "目前這段關係的能量狀態": "看最近三次互動，誰在開話題、安排見面，又是誰在收拾情緒？這能看出投入是否對等。",
  "未來三個月的感情走勢": "未來三個月，留意忙碌時雙方還會不會替彼此安排時間。這比熱絡時的甜言蜜語更能看出走勢。",
  "對方現在如何看待我": "對方怎麼理解你，可以從你表達不同意見後，對方還願不願意聽下去看出端倪。",
  "對方如何看待這段關係": "對方若開始把你的需求放進自己的安排，這段關係才逐漸有了共同的方向。",
  "這段關係的阻礙與關鍵點": "試著各自說出對聯絡頻率的期待，看看彼此是不是一直在用不同的標準衡量在乎。",
  "目前對方對我的感覺": "曖昧裡的靠近可能出於好奇。看看話題結束後，對方會不會主動再找你。",
  "對方是否有喜歡我的傾向": "如果對方記得你提過的小事，也願意為你留時間，好感就有了更具體的線索。",
  "未來是否有機會正式交往": "能否交往，要看雙方是否都願意談清楚想要的關係，並讓相處方式跟著改變。",
  "目前關係停滯的主要原因": "如果聊天一直熱絡卻約不出來，可能是彼此對下一步的期待不同。",
  "我該如何拉近彼此的距離": "提出一次時間明確、容易拒絕的邀請。若對方不方便，看看會不會提出別的時間。",
  "目前影響我脫單的原因": "留意你是不是在還不熟時就急著判斷結果，或總把不適合的人留在身邊。",
  "近期三個月的桃花運勢": "接下來三個月，能固定見到同一群人的活動，會讓你有機會慢慢看清彼此。",
  "下一段對象可能具備的特質": "把這項特質當成認識人的線索，從對方怎麼對待臨時變動來確認。",
  "未來三個月的脫單機會": "若已經遇到聊得來的人，下一個訊號是雙方都願意主動安排第二次見面。",
  "我該如何提升戀愛能量": "這週選一個你本來就喜歡的活動，試著和一個新朋友延續話題。",
  "我們分手或斷聯的核心原因": "回想斷聯前最後幾次對話，找出那個反覆出現、卻沒有談完的需求。",
  "對方目前對我的想法與感受": "沉默可能是整理情緒，也可能代表想保持距離。單靠沉默無法確認對方還有沒有感情。",
  "對方是否可能主動聯繫我": "看動態或按讚不足以預測聯絡。等對方直接開口，再決定你願意回應多少。",
  "未來三個月是否有復合機會": "三個月內即使恢復聯絡，也先看當初分開的原因有沒有改變，才適合談重來。",
  "我該如何做才能增加轉機": "如果對方要求空間，先尊重這條界線。寫下再次接觸前，你希望彼此做到的一件事。",
  "目前三個月的工作運勢": "接下來三個月，值得留意的是責任增加時，資源和決策權有沒有一起跟上。",
  "這份工作是否適合我繼續發展": "比較半年前和現在的能力、待遇與負荷，看看留下來還能換到什麼。",
  "主管或重要合作對象如何看待我": "主管交給你哪種任務、願意讓你決定到哪一步，比一句稱讚更能看出信任程度。",
  "目前職場最需要留意的人際關係": "特別留意交接時誰負責驗收，口頭說好的分工最好再用文字確認。",
  "我該如何提升工作運與發展機會": "選一項能量化的成果，在下次會議提出，並問清楚下一階段的評估標準。",
  "目前的財運能量與狀態": "先扣掉固定支出和即將到期的款項，剩餘金額才是目前能調度的空間。",
  "未來三個月的財運趨勢": "把未來三個月的收款日和繳款日排在一起，找出最吃緊的一週。",
  "近期主要的財源與機會": "從最近真正收到款項的案子回推，找出能重複帶來收入的客源或技能。",
  "目前容易漏財或破財的原因": "翻一下上個月的帳單，特別看自動續費、臨時加購和替人墊款。",
  "我該如何改善並提升財運": "先記一週非必要支出，再選一項不影響生活品質的費用調整。",
  "目前家庭或人際關係的狀態": "家裡有事時，誰習慣先退讓？這往往比表面的和氣更能呈現現在的關係。",
  "彼此之間尚未說開的課題": "有些期待被當成理所當然。問問彼此，哪些忙其實是勉強答應的。",
  "未來三個月關係會如何變化": "未來三個月可以觀察，一次意見不合後，雙方能否主動修補關係。",
  "目前溝通最需要注意的地方": "把「你總是」換成最近發生的一件事，再說明它對你的影響。",
  "我可以如何改善這段關係": "選一件小事重新分工，約好一週後再談哪些地方需要調整。",
  "目前的學習能量與狀態": "合上書後能不能自己講出重點，會比坐在書桌前多久更能反映理解程度。",
  "近期考試或評量的整體趨勢": "最近兩次限時練習中，反覆出錯的題型最值得優先補強。",
  "目前最容易卡關的地方": "挑一道錯題，分清楚是概念不熟、讀題失誤，還是時間不夠。",
  "接下來的讀書效率與進展": "隔天不看答案重做一次，能獨立完成的題數就是進展。",
  "我該如何調整以提升表現": "今天只練一種弱項，做完後用自己的話寫下判斷步驟。",
  "目前我的內在狀態與核心需求": "想想最近讓你感到鬆一口氣的時刻，當時得到的可能正是你缺少的東西。",
  "我現在最值得發揮的優勢與天賦": "回想別人常找你幫忙的事，裡面可能藏著你習以為常的能力。",
  "目前限制我前進的信念或習慣": "把腦中那句「我一定要」寫下來，看看它保護了你什麼，又讓你錯過什麼。",
  "未來三個月適合發展的方向": "接下來三個月，挑一個願意每週投入時間的小計畫，先試兩週再決定。",
  "我該如何提升並整合自己的能量": "每天留十分鐘記下什麼讓你恢復精神，一週後替最有效的那件事騰出時間。"
};

const majorThemes = [
  "試著踏出第一步", "把想法化為行動", "給自己時間看清細節", "照顧彼此的需要",
  "釐清責任和界線", "檢視習以為常的規則", "確認彼此重視的事", "決定前進的方向",
  "在壓力下保留耐心", "留點獨處的空間", "為變化預留彈性", "衡量付出與回報",
  "換個角度重新理解", "放下已不合適的做法", "找到能維持的節奏", "辨認依賴和執著",
  "重新檢查原本的假設", "慢慢重建信心", "區分直覺和擔憂", "讓事情變得透明",
  "重新檢視過去的決定", "整理這一階段的成果",
];

function interpretSpread(draws: CardDraw[], question: string, styles: ReadingStyle[], followUp?: string, positions?: string[]): ReadingReport {
  const topic = question.match(/^占卜主題：([^\n]+)/)?.[1] || "";
  const love = /復合|感情|曖昧|桃花|斷聯/.test(topic);
  const labels = positions?.length === draws.length ? positions : positionLabels(draws.length);
  const cards = draws.map(({ card, isReversed }, i) => {
    const label = followUp || labels[i];
    const face = isReversed ? card.reversed : card.upright;
    const suitFocus = card.suit ? {
      swords: love ? "把猜測和對方說過的話分開" : "用事實釐清判斷",
      cups: love ? "分辨一時心動與持續的關心" : "看見情緒對決定的影響",
      wands: "看看熱情能維持多久", pentacles: "核對實際投入的時間與心力",
    }[card.suit] : majorThemes[card.id];
    const courtFocus = card.court && {
      page: ["從小地方試探新的可能", "核對消息來源，別急著下結論"],
      knight: ["把意願化成一次實際行動", "放慢步調，避免替別人決定"],
      queen: ["照顧自己的感受，也守住界線", "留意自己是否因自我保護而拒絕溝通"],
      king: ["想清楚自己願意承擔多少責任", "分辨負責與控制的差別"],
    }[card.court][Number(isReversed)];
    const theme = courtFocus || suitFocus;
    const name = card.name + (isReversed ? "逆位" : "正位");
    const key = face.keywords[0];
    let message = name + "帶出「" + key + "」的主題。" + (isReversed
      ? "這裡值得停下來，" : "可以先") + theme + "。";
    if (card.rank) {
      const angles = [
        "剛出現的機會值得試探，但還需要時間驗證。",
        "兩種期待同時存在，先弄清楚自己最不想犧牲什麼。",
        "留意身邊人的意見，有哪些真正符合你的經驗？",
        "熟悉的做法能帶來安全感，也可能讓你忽略別的選擇。",
        "遇到落差時，先分清楚自己能改變的部分。",
        "回頭看看，過去哪一次經驗能給你現在的選擇作參考？",
        "當眼前的訊息不完整，先留一點重新選擇的空間。",
        "觀察每天都在重複的小事，它們正把你帶往哪裡？",
        "走到這裡，你還有多少力氣繼續現在的做法？",
        "一個階段走到尾聲，有什麼值得帶進下一個階段？",
      ];
      message = name + "的重點是「" + key + "」。" + angles[card.rank - 1];
    }
    let cue = prompts[label];
    if (love && card.suit === "swords" && card.court === "queen" && /對我|看待我|想法|怎麼想/.test(label)) {
      message = name + (isReversed
        ? "像是一場還帶著刺的對話。對方可能把你的試探聽成質問，也可能怕一開口又回到爭執。"
        : "比較像是對方在保持距離、冷靜觀察。比起你有多想念這段關係，對方可能更在意，如果重新靠近，過去讓彼此不舒服的事會不會再發生。");
      if (/對我的真實想法/.test(label)) cue = isReversed
        ? "若最近一談到過去就互相防衛，先讓情緒沉澱。冷淡本身不能證明對方仍有留戀。"
        : "如果對方願意回覆，卻只談近況、避開感情，先把這理解成一道界線。願意談起當初的分歧，才是值得留意的轉變。";
    }
    if (followUp) {
      const context = followUp.trim().slice(0, 48);
      message = "針對「" + context + (followUp.trim().length > 48 ? "…" : "") + "」，" + message;
    }
    if (!cue) {
      const focus = label + " " + topic;
      cue = /聯絡|傳訊|主動|找他|找她/.test(focus) ? "若對方沒有要求斷聯，可以問一次是否方便聊聊。沒有回應就先停下來。"
        : /多久|何時|什麼時候/.test(label) ? "牌面無法給出確切日期。先訂一個回顧時間，看看期間有沒有具體進展。"
        : love ? "留意下次互動時，雙方是否都能說出需求，也能尊重拒絕。"
        : "回想最近一次類似的選擇，當時哪個細節影響了結果？";
    }
    return { name, key, theme, message: message + "\n\n" + cue };
  });
  const first = cards[0];
  const emphasis = styles.includes("roast") ? "說直接點，" : styles.includes("intuitive") ? "靜下來想想，" : "";
  const links = cards.map(c => c.name + "的「" + c.key + "」");
  const themes = Array.from(new Set(cards.map(c => c.theme)));
  const pattern = cards.length === 1 ? "" :
    "從" + links.slice(0, -1).join("、") + "到" + links[links.length - 1] + "，" +
    (themes.length === 1 ? "幾張牌都提醒你" + first.theme + "。" :
      "可以分兩步看。先" + first.theme + "，再" + themes[themes.length - 1] + "。") + "\n";
  const action: Record<string, string> = {
    "復合": "先別急著問「我們還有機會嗎」。若雙方都願意聊，可以試著問「回頭看那段關係，有沒有什麼是你希望我當時就能理解的？」聽完再決定彼此適不適合重來。",
    "感情發展": "找一天各自說出一件希望對方多做的小事，過兩週看看彼此是否都願意配合。",
    "曖昧關係": "給彼此一次把好感落實成見面的機會。若總是只有你在安排，就把投入放慢一些。",
    "脫單桃花": "下次見面後，先問自己能不能自在做自己，再考慮對方喜不喜歡你。",
    "分手斷聯": "把想說的話先寫下來，隔天再讀一次。若對方已表明不想聯絡，就把這封信留給自己。",
    "工作事業": "把下個月最想爭取的一項改變寫下來，和主管確認需要交出什麼成果。",
    "金錢財運": "用最近一個月的實際收支檢查判斷，尚未入帳的款項先別排進可用預算。",
    "家庭人際": "下次談話只處理一件事，先問「你希望我聽你說，還是一起想辦法？」",
    "學業考試": "一週後用相同難度的新題目測一次，依錯題分布決定下一輪複習順序。",
    "自我成長": "把最想改的習慣縮小到忙碌時也做得到的程度，連續試七天。",
  };
  return {
    title: "牌陣解讀",
    paragraphs: cards.map(c => c.message),
    summary: pattern + emphasis + (followUp ? "先" + first.theme + "，再回頭看原本的問題，有哪些地方需要重新判斷？" : action[topic] || "先" + first.theme + "，再決定下一步。") +
      "\n\n本次為牌義備援解讀，AI 未連線，未分析出生資料與補充說明。",
  };
}
