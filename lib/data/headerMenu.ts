import { NAV } from "@/lib/data/site";
import { ARCADE_GAMES } from "@/lib/games/catalog";
import { LEARNING_GAMES } from "@/lib/learning/catalog";

export type HeaderMenuLink = { kind: "link"; href: string; label: string; external?: boolean };
type GameGroup = { id: string; label: string; links: HeaderMenuLink[] };
type PlaygroundLink = HeaderMenuLink & { groups: GameGroup[] };
export type HeaderMenuGroup = { kind: "group"; id: string; label: string; children: HeaderMenuLink[]; playground?: PlaygroundLink };

function existing(href: string, label?: string): HeaderMenuLink {
  const item = NAV.find(link => link.href === href);
  if (!item) throw new Error(`Missing existing navigation entry: ${href}`);
  return { kind: "link", href, label: label || item.label };
}

const playground: PlaygroundLink = {
  ...existing("/learn", "星光遊樂園（線上學習網站與互動遊戲）"),
  groups: [
    { id: "arcade", label: "線上互動遊戲", links: ARCADE_GAMES.map(game => ({kind: "link", href: "/games/" + game.slug, label: game.title})) },
    { id: "language", label: "語言學習遊戲", links: LEARNING_GAMES.filter(game => game.ready).map(game => ({kind: "link", href: "/learn/" + game.id, label: game.title})) },
  ],
};

export const HEADER_MENU: (HeaderMenuLink | HeaderMenuGroup)[] = [
  existing("/story", "關於作者"),
  existing("/works"),
  existing("/works/catalog"),
  { kind: "group", id: "services", label: "商品服務與工具介紹", children: [existing("/pricing"), existing("/line-guide", "如何使用 LINE"), existing("/accounting"), {kind: "link", href: "/ask", label: "小艾 AI 問答"}] },
  existing("/videos", "影音作品"),
  { kind: "group", id: "healing", label: "心靈探索館（互動遊戲）", children: [existing("/shop"), existing("/horoscope"), existing("/tarot")], playground },
  { kind: "group", id: "contact", label: "合作與聯絡", children: [{kind: "link", href: "/website-collaboration", label: "品牌與網站合作案例"}, existing("/shop#collaboration"), existing("/contact")] },
  { kind: "link", label: "工作平台（後台）", href: "https://aifeiler-work-signoff.kitty840219.chatgpt.site/daily", external: true },
];
