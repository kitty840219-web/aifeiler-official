"use client";

import GameMascot from "./GameMascot";
import {gameNotice,gameResult} from "@/lib/games/feedback";
import {useGameRestart} from "./useGameRestart";
import { useEffect, useRef, useState } from "react";
import { updateProgress, useProgress } from "@/lib/games/progress";
import GameShell from "./GameShell";
import GameInstructions from "./GameInstructions";
import styles from "./Games.module.css";

const faces = [
  { name: "翻牌小艾", src: "memory" }, { name: "接星小艾", src: "stars" },
  { name: "花園女孩", src: "garden" }, { name: "探險男孩", src: "mines" },
  { name: "圈叉男孩", src: "tic-tac-toe" }, { name: "積木小艾", src: "tiles" },
];
function deckOf(pairs: number) {
  const deck = Array.from({ length: pairs * 2 }, (_, i) => ({ id: i, face: i % pairs }));
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return deck;
}
export default function MemoryGame() {
  const [pairs, setPairs] = useState(6);
  const [deck, setDeck] = useState<{ id: number; face: number }[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [reward, setReward] = useState(0);
  const lock = useRef(false);
  const memoryFocus=useRef<HTMLDivElement>(null),memoryBoard=useRef<HTMLDivElement>(null),focusFrame=useRef<number|null>(null);
  function alignMemory(){
    const area=memoryFocus.current,board=memoryBoard.current;
    if(!area||!board)return;
    const header=document.querySelector("body > header"),nav=document.querySelector('body > nav[aria-label="主要導覽"]');
    const vp=window.visualViewport,top=(vp?.offsetTop||0)+(header?.getBoundingClientRect().height||0)+12;
    const safe=Math.max(96,(vp?.height||window.innerHeight)-(header?.getBoundingClientRect().height||0)-(nav?.getBoundingClientRect().height||0)-24);
    const extra=Math.max(0,area.offsetHeight-board.offsetHeight);
    const ratio=board.offsetWidth/Math.max(1,board.offsetHeight);
    board.style.maxWidth=`${Math.max(100,(safe-extra-8)*ratio)}px`;
    const rect=area.getBoundingClientRect();
    window.scrollTo({top:Math.max(0,window.scrollY+rect.top-top-Math.max(0,(safe-rect.height)/2)),behavior:"instant"});
  }
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { progress } = useProgress();
  const won = deck.length > 0 && matched.length === deck.length;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => () => {clearTimeout(timeout.current);if(focusFrame.current!==null)window.cancelAnimationFrame(focusFrame.current);}, []);
  function start() {
    clearTimeout(timeout.current); lock.current = false;
    setDeck(deckOf(pairs)); setOpen([]); setMatched([]); setMoves(0); setSeconds(0); setReward(0); setRunning(true);if(focusFrame.current!==null)window.cancelAnimationFrame(focusFrame.current);focusFrame.current=window.requestAnimationFrame(()=>{focusFrame.current=null;alignMemory();});
  }
  useGameRestart("memory",start);
  function flip(id: number) {
    if (!running || lock.current || open.includes(id) || matched.includes(id)) return;
    if (!open.length) { setOpen([id]); return; }
    const first = open[0];
    const attempt = moves + 1; setMoves(attempt); setOpen([first, id]);
    if (deck.find(c => c.id === first)?.face === deck.find(c => c.id === id)?.face) {
      const next = [...matched, first, id]; setMatched(next); setOpen([]);if(next.length<deck.length)gameNotice("memory","success","配對成功，找到相同人物了！");
      if (next.length === deck.length) {
        setRunning(false); const stars = pairs === 6 ? 12 : 8; setReward(stars);
        updateProgress(p => ({ ...p, stars: p.stars + stars, memoryBest: pairs === 6 ? (!p.memoryBest || attempt < p.memoryBest ? attempt : p.memoryBest) : p.memoryBest }));
        gameResult("memory",{outcome:"win",message:"全部配對成功，太棒了！",reward:stars,stats:[{label:"獲得星光",value:`＋${stars}`},{label:"完成配對",value:`${pairs}/${pairs} 對`},{label:"翻牌次數",value:`${attempt} 次`},{label:"遊玩時間",value:`${seconds} 秒`},{label:"模式",value:`${pairs} 對挑戰`}]});
      }
    } else {
      gameNotice("memory","error","這兩張不一樣，再找找看！");
      lock.current = true;
      timeout.current = setTimeout(() => { setOpen([]); lock.current = false; }, 850);
    }
  }
  return <GameShell title="小艾翻翻樂" eyebrow="FIND YOUR LITTLE MATCH" description="把散落的溫柔，一張一張配成對。">
    <GameInstructions game="memory" />
    <div ref={memoryFocus} className={styles.memoryFocus} data-game-active={running?"true":undefined}>
    <div className={styles.metrics}><div><b>{moves}</b><span>翻牌次數</span></div><div><b>{matched.length / 2} / {pairs}</b><span>已配對</span></div><div><b>{seconds}s</b><span>遊玩時間</span></div></div>
    {deck.length === 0 ? <div className={`${styles.panel} ${styles.startPanel}`}>
      <GameMascot game="memory" size={140} /><h2>今天，和小艾見個面。</h2><p>每次翻開兩張卡片，找到相同的小艾。<br />全部配對，就能收集星光。</p>
      <div className={styles.choices} aria-label="選擇難度">{[4, 6].map(n => <button key={n} className={pairs === n ? styles.chosen : ""} onClick={() => setPairs(n)} aria-pressed={pairs === n}>{n === 4 ? "輕鬆 · 4 對" : "挑戰 · 6 對"}</button>)}</div>
      <button className={styles.primary} onClick={start}>開始翻牌 ✦</button>
    </div> : <>
      <div data-game-feedback-target="" className={styles.gameFeedbackSlot}/>
      <div ref={memoryBoard} className={styles.memoryBoard} data-card-count={deck.length} aria-label="翻牌配對遊戲">{deck.map((card, index) => {
        const visible = open.includes(card.id) || matched.includes(card.id);
        const face = faces[card.face]; const done = matched.includes(card.id);
        return <button key={card.id} onClick={() => flip(card.id)} disabled={done || !running} className={`${styles.memoryCard} ${visible ? styles.flipped : ""} ${done ? styles.matched : ""}`} aria-label={visible ? `${face.name}${done ? "，已配對" : ""}` : `翻開第 ${index + 1} 張卡片`}>
          {visible ? <GameMascot game={face.src} alt={face.name} style={{width:"90%",height:"90%"}} /> : <GameMascot game="snake" style={{width:"78%",height:"78%",opacity:.5}} />}
        </button>;
      })}</div>
      <p className={styles.status} aria-live="polite">{won ? "全部配對成功！" : matched.length ? "又找回一點溫柔，繼續吧。" : "翻開任意兩張，找出相同的小艾。"}</p>
      {won && <div className={styles.result} role="status"><span>✦ +{reward}</span><h2>每一次相遇，都有意義。</h2><p>用 {moves} 次翻牌、{seconds} 秒找齊了所有小艾。</p></div>}
      <button className={styles.secondary} onClick={start}>{won ? "再玩一次" : "重新洗牌"}</button>
    </>}
    </div>
    <p className={styles.record}>六對挑戰最佳：{progress.memoryBest ? `${progress.memoryBest} 次翻牌` : "等待你的第一個紀錄"}</p>
  </GameShell>;
}
