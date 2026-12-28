"use client";
import { useEffect, useRef, useState } from "react";
const GATEWAY = "https://aifeiler-ask-xiaoai.kitty840219.chatgpt.site";
type Reply = {status?: "pending"|"answered"; answer?: string; message?: string; error?: string; ticket?: string; sources?: {title:string;url:string}[]; verifiedAt?:string};
function safeTicket(value:string) {return /^[a-f0-9]{64}$/.test(value);}
export default function VisitorQuestion() {
  const [question,setQuestion]=useState("");
  const [consent,setConsent]=useState(false);
  const [ticket,setTicket]=useState("");
  const [waiting,setWaiting]=useState("");
  const [reply,setReply]=useState<Reply|null>(null);
  const [busy,setBusy]=useState(false);
  const lock=useRef(false);
  useEffect(()=>{try{const saved=localStorage.getItem("aifeiler-kb-ticket");if(saved&&safeTicket(saved))queueMicrotask(()=>setTicket(saved))}catch{/* available without storage */}},[]);
  async function call(path:"ask"|"status",payload:unknown,auto=false) {
    if(lock.current)return;
    lock.current=true;
    if(!auto){setBusy(true);setReply({message:"稍等一下…"});}
    try {
      const r=await fetch(GATEWAY+"/api/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const d:Reply=await r.json();
      if(!r.ok){setWaiting("");setReply({error:d.error||"服務暫時忙碌，請稍後再試。"});return;}
      setReply(d);
      if(d.ticket&&safeTicket(d.ticket)){setTicket(d.ticket);setWaiting(d.ticket);try{localStorage.setItem("aifeiler-kb-ticket",d.ticket)}catch{/* optional */}}
      if(d.status==="answered")setWaiting("");
    } catch {if(!auto)setReply({error:"目前無法確認連線，請稍後再試。"});}
    finally{lock.current=false;if(!auto)setBusy(false);}
  }
  useEffect(()=>{
    if(!waiting)return;
    const timer=window.setInterval(()=>{void call("status",{ticket:waiting},true)},20000);
    return()=>window.clearInterval(timer);
  },[waiting]);
  return <div className="mt-6 rounded-3xl border border-[#dccdb4] bg-[#faf7ee] p-5 text-left text-[#263e36] shadow-lg sm:p-7">
    <form onSubmit={e=>{e.preventDefault();setWaiting("");void call("ask",{question,consent})}}>
      <label htmlFor="visitor-question" className="block text-lg font-bold">想問小艾什麼？</label>
      <textarea id="visitor-question" value={question} onChange={e=>setQuestion(e.target.value)} maxLength={500} required rows={4} className="my-3 w-full rounded-xl border border-[#bac6bb] bg-white p-3 text-base text-[#263e36]" placeholder="例如：艾飛樂的最新文章在哪裡看？"/>
      <label className="flex items-start gap-2 text-sm leading-relaxed"><input type="checkbox" className="mt-1" required checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>我同意匿名問題供查證及知識庫改善。請勿提供姓名、電話、地址、帳號、帳本或其他私人資訊。</span></label>
      <button type="submit" disabled={busy||!consent||question.trim().length<2} className="mt-4 w-full rounded-xl bg-[#45614c] px-4 py-3 font-bold text-white disabled:opacity-50">詢問小艾</button>
    </form>
    {reply&&<section aria-live="polite" className="mt-5 break-words rounded-xl bg-white p-4">
      <p className="whitespace-pre-wrap leading-relaxed">{reply.answer||reply.message||reply.error}</p>
      {reply.status==="pending"&&<p className="mt-3 text-sm">已受理。保留下方查詢編號，新題安排約每30分鐘巡查，可能需較久查證。</p>}
      {reply.sources?.length? <ul className="mt-4 space-y-2 text-sm"><li className="font-bold">查證來源</li>{reply.sources.filter(s=>s.url.startsWith("https://")).map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.title||s.url}</a></li>)}</ul>:null}
      {reply.verifiedAt&&<p className="mt-3 text-xs">查證時間：{new Intl.DateTimeFormat("zh-TW",{timeZone:"Asia/Taipei",dateStyle:"medium",timeStyle:"short"}).format(new Date(reply.verifiedAt))}</p>}
    </section>}
    <form className="mt-6 border-t border-[#dccdb4] pt-5" onSubmit={e=>{e.preventDefault();if(safeTicket(ticket)){setWaiting(ticket);void call("status",{ticket})}}}>
      <label htmlFor="visitor-ticket" className="block font-semibold">查詢先前的回覆</label>
      <input id="visitor-ticket" type="text" value={ticket} onChange={e=>setTicket(e.target.value.trim())} maxLength={64} className="mt-2 w-full rounded-xl border border-[#bac6bb] bg-white p-3 text-sm" placeholder="64位查詢編號" autoComplete="off"/>
      <button type="submit" disabled={busy||!safeTicket(ticket)} className="mt-3 w-full rounded-xl border border-[#45614c] px-4 py-3 font-bold disabled:opacity-50">查詢進度</button>
    </form>
    <p className="mt-5 text-sm leading-relaxed text-[#525d54]">已核實的相同問題會立即回答；新題查證後回覆，不保證即時。查詢編號保留7天。無法連線時，可直接前往 <a href={GATEWAY} className="font-semibold underline" target="_blank" rel="noopener noreferrer">獨立問答入口</a>。</p>
  </div>;
}
