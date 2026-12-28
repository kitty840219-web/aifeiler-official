"use client";
import { useEffect, useRef, useState } from "react";
const GATEWAY = "https://aifeiler-ask-xiaoai.kitty840219.chatgpt.site";
type Reply={status?:"pending"|"answered";answer?:string;message?:string;error?:string;ticket?:string;code?:string;sources?:{title:string;url:string}[];verifiedAt?:string};
type Message={id:string;question?:string;reply?:Reply;ticket?:string;code?:string};
const validTicket=(value:string)=>/^[a-f0-9]{64}$/.test(value);
const storageKey="aifeiler-kb-chat-v2";
async function request(path:"ask"|"status",data:unknown):Promise<Reply>{
  const r=await fetch(GATEWAY+"/api/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const answer:Reply=await r.json();
  if(!r.ok)return {error:answer.error||"目前暫時無法回覆。"};
  return answer;
}
export default function VisitorQuestion(){
  const [question,setQuestion]=useState("");const [consent,setConsent]=useState(false);
  const [messages,setMessages]=useState<Message[]>([]);const [ready,setReady]=useState(false);
  const [busy,setBusy]=useState(false);const lock=useRef(false);
  const checking=useRef(new Set<string>());const log=useRef<HTMLDivElement>(null);
  useEffect(()=>{queueMicrotask(()=>{try{
    const restored:Message[]=JSON.parse(localStorage.getItem(storageKey)||"[]");
    const safe=Array.isArray(restored)?restored.filter(m=>m&&typeof m.id==="string"&&(!m.ticket||validTicket(m.ticket))).slice(-20):[];
    const old=localStorage.getItem("aifeiler-kb-ticket");
    if(old&&validTicket(old)&&!safe.some(m=>m.ticket===old)){safe.push({id:"legacy",ticket:old,reply:{status:"pending",message:"正在查看先前的回覆…"}});localStorage.removeItem("aifeiler-kb-ticket")}
    setMessages(safe);
  }catch{/* storage is optional */}setReady(true)});},[]);
  useEffect(()=>{if(!ready)return;try{localStorage.setItem(storageKey,JSON.stringify(messages.filter(m=>m.reply?.status==="answered"||m.ticket).slice(-20)))}catch{/* optional */}},[messages,ready]);
  useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[messages]);
  const pending=messages.filter(m=>m.ticket&&m.reply?.status!=="answered"&&!m.reply?.error);
  const pendingKey=pending.map(m=>m.id+":"+m.ticket).join("|");
  useEffect(()=>{
    if(!pendingKey)return;
    const pairs=pendingKey.split("|").map(pair=>pair.split(":"));
    async function check(){
      for(const [id,ticket] of pairs){if(checking.current.has(ticket))continue;checking.current.add(ticket);
        try{const reply=await request("status",{ticket});setMessages(prev=>prev.map(m=>m.id===id&&m.ticket===ticket?{...m,code:reply.code||m.code,reply,ticket:reply.status==="answered"?undefined:ticket}:m));}catch{/* leave accepted pending message visible */}finally{checking.current.delete(ticket)}
      }
    }
    void check();const timer=window.setInterval(()=>void check(),5000);return()=>window.clearInterval(timer);
  },[pendingKey]);
  async function submit(){
    if(lock.current||!consent||question.trim().length<2)return;
    lock.current=true;setBusy(true);const id=crypto.randomUUID(),q=question.trim();setQuestion("");
    setMessages(prev=>[...prev,{id,question:q,reply:{message:"小艾正在找答案…"}}]);
    try{const reply=await request("ask",{question:q,consent:true,geminiConsent:true});setMessages(prev=>prev.map(m=>m.id===id?{...m,reply,ticket:reply.ticket&&validTicket(reply.ticket)?reply.ticket:undefined,code:reply.code}:m))}
    catch{setMessages(prev=>prev.map(m=>m.id===id?{...m,reply:{error:"目前未確認送出，請稍後重試。"}}:m))}
    finally{lock.current=false;setBusy(false)}
  }
  return <div className="mt-6 overflow-hidden rounded-3xl border border-[#dccdb4] bg-[#faf7ee] text-left text-[#263e36] shadow-lg">
    <div ref={log} role="log" aria-live="polite" className="flex min-h-[160px] max-h-[52vh] flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-6">
      <div className="max-w-[90%] self-start rounded-2xl bg-white p-4 shadow-sm"><p className="mb-1 text-sm font-bold">小艾</p><p>你好！今天想問我什麼？已查證的問題會立即回覆，並附上來源。</p></div>
      {messages.map(m=><div key={m.id} className="flex flex-col gap-2">
        {m.question&&<div className="max-w-[88%] self-end break-words rounded-2xl bg-[#45614c] px-4 py-3 text-white">{m.question}</div>}
        {m.reply&&<div className="max-w-[92%] self-start break-words rounded-2xl bg-white p-4 shadow-sm"><p className="mb-1 text-sm font-bold">小艾</p>
          <p className="whitespace-pre-wrap leading-relaxed">{m.reply.answer||m.reply.message||m.reply.error}</p>
          {m.code&&<p className="mt-2 text-sm text-[#525d54]">案件 {m.code}</p>}
          {m.reply.sources?.length?<ul className="mt-3 space-y-1 text-sm"><li className="font-bold">查證來源</li>{m.reply.sources.filter(s=>s.url.startsWith("https://")).map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.title||s.url}</a></li>)}</ul>:null}
        </div>}
      </div>)}
    </div>
    <form className="border-t border-[#dccdb4] p-4 sm:p-5" onSubmit={e=>{e.preventDefault();void submit()}}>
      <label htmlFor="visitor-question" className="mb-2 block text-sm font-bold">傳訊息給小艾</label>
      <div className="flex items-end gap-2"><textarea id="visitor-question" value={question} onChange={e=>setQuestion(e.target.value)} maxLength={500} required rows={2} className="min-w-0 flex-1 resize-y rounded-xl border border-[#bac6bb] bg-white p-3 text-base text-[#263e36]" placeholder="例如：商品型錄在哪裡？"/>
        <button type="submit" disabled={busy||!consent||question.trim().length<2} className="shrink-0 rounded-xl bg-[#45614c] px-4 py-3 font-bold text-white disabled:opacity-50">送出</button></div>
      <label className="mt-3 flex items-start gap-2 text-sm leading-relaxed"><input type="checkbox" className="mt-1" required checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>同意匿名問題供查證及知識庫改善，必要時交由 Google Gemini 比對（免費方案可能用於改善服務）；請勿提供個人資料。</span></label>
      <p className="mt-3 text-sm leading-relaxed text-[#525d54]">未查證問題會在本對話更新；可能需較久。急件請使用官網聯絡方式。案件資訊保留7天。</p>
      <p className="mt-2 text-sm"><a href={GATEWAY} className="underline" target="_blank" rel="noopener noreferrer">獨立問答入口</a></p>
    </form>
  </div>;
}
