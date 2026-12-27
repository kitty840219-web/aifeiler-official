"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CATALOG, type CatalogItem } from "@/lib/data/catalog";
import { CatalogCard } from "@/components/ProductCatalog";
export default function ProductDetail({item}:{item:CatalogItem}) {
 const [tab,setTab]=useState<"product"|"delivery">("product");
 const [zoom,setZoom]=useState(false);
 const [saved,setSaved]=useState(false);
 const touch=useRef<number>(0);
 const recommended=[...CATALOG.filter(i=>i.id!==item.id && i.category===item.category),...CATALOG.filter(i=>i.id!==item.id && i.category!==item.category)].slice(0,4);
 async function share(){try{if(navigator.share)await navigator.share({title:item.name,url:location.href});else {await navigator.clipboard.writeText(location.href);alert("商品連結已複製");}}catch{}}
 return <section className="mx-auto max-w-3xl bg-[#fdf9f0] pb-12 text-[#3a3564]">
 <div className="flex items-center justify-between border-b border-[#e3d7bf] px-4 py-3"><Link className="font-bold text-[#a97c30]" href="/works/?category=catalog">‹ 商品型錄</Link><button onClick={share} aria-label="分享商品" className="rounded-full border border-[#d9c6a1] px-3 py-1 text-sm">分享</button></div>
 <div className="relative mx-auto aspect-square max-w-[600px] overflow-hidden bg-[#fffdf8]" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{if(Math.abs(e.changedTouches[0].clientX-touch.current)>35)setZoom(v=>!v)}}>
 <Image src={asset(item.image)} alt={item.name} fill sizes="(min-width: 700px) 600px, 100vw" className={`object-contain transition-transform ${zoom?"scale-[1.45]":""}`} priority/><span className="absolute bottom-3 right-3 rounded-full bg-[#fffdf8]/90 px-3 py-1 text-xs">{zoom?"商品局部放大":"商品原圖"}</span></div>
 <div className="flex justify-center gap-2 py-3">{[false,true].map(z=><button key={String(z)} aria-label={z?"商品局部放大":"商品原圖"} aria-pressed={zoom===z} onClick={()=>setZoom(z)} className={`h-2.5 w-2.5 rounded-full ${zoom===z?"bg-[#3a3564]":"bg-[#d9ccb2]"}`}/>)}</div>
 <div className="border-y border-[#e3d7bf] bg-[#fffdf8] px-5 py-5"><p className="text-xs font-bold tracking-wide text-[#a97c30]">{item.category} ｜ 艾飛樂語錄</p><h1 className="mt-2 font-serif text-2xl font-bold leading-snug">{item.name}</h1>{item.price?<p className="mt-4 text-2xl font-bold text-[#a97c30]">{item.price}</p>:null}<div className="mt-5 flex items-center gap-3 border-t border-[#e3d7bf] pt-4"><Image src={asset("/images/nav/nav-about.webp")} alt="" width={38} height={38} className="rounded-full border border-[#e3d7bf]"/><strong className="text-sm">艾飛樂數位文創工作室</strong></div></div>
 <div className="border-b border-[#e3d7bf] bg-[#fffdf8] px-5 py-4 text-sm text-[#786e91]">✦ 小艾原創插畫系列</div>
 <div className="m-4 overflow-hidden rounded-xl border border-[#e3d7bf]"><Image src={asset("/images/catalog/banner.webp")} alt="艾飛樂限時限定預購新品" width={1200} height={480} className="h-auto w-full"/></div>
 <div role="tablist" className="sticky top-0 z-20 flex border-b border-[#e3d7bf] bg-[#fffdf8]">{(["product","delivery"] as const).map(t=><button key={t} type="button" role="tab" aria-selected={tab===t} onClick={()=>setTab(t)} className={`flex-1 border-b-[3px] py-4 text-sm font-bold ${tab===t?"border-[#3a3564]":"border-transparent text-[#786e91]"}`}>{t==="product"?"商品資訊":"配送資訊"}</button>)}</div>
 <div role="tabpanel" className="bg-[#fffdf8] p-5 text-sm leading-relaxed">
 {tab==="product"?<><h2 className="mb-3 font-serif text-xl font-bold">商品介紹</h2><p className="mb-4 whitespace-pre-line">{item.description || "完整商品介紹整理中。"}</p><dl className="space-y-2">{[["商品名稱",item.name],["插畫系列",item.series],["商品分類",item.category],["尺寸",item.size],["材質",item.material]].filter(([,v])=>v).map(([k,v])=><div className="grid grid-cols-[84px_1fr] gap-2 border-t border-[#e3d7bf] pt-2" key={k}><dt className="text-[#786e91]">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></>:<><h2 className="mb-3 font-serif text-xl font-bold">配送資訊</h2><p>運費、配送方式、預計出貨時間、退換貨規則，請以蝦皮商品頁及結帳畫面為準。</p></>}
 </div>
 <section className="p-4"><h2 className="mb-3 font-serif text-xl font-bold">更多推薦商品</h2><div className="grid grid-cols-2 gap-3">{recommended.map(i=><CatalogCard key={i.id} item={i}/>)}</div></section>
 <div className="fixed bottom-0 left-1/2 z-[70] flex w-full max-w-[430px] -translate-x-1/2 items-center gap-3 border-t border-[#e3d7bf] bg-[#fdf9f0] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-lg">
 <button type="button" aria-label={saved?"取消收藏":"收藏商品"} aria-pressed={saved} onClick={()=>setSaved(s=>!s)} className="min-w-[48px] text-center"><span className="block text-2xl">{saved?"♥":"♡"}</span><span className="block text-[11px]">{saved?"已收藏":"收藏"}</span></button>
 {item.shopeeUrl?<a className="flex-1 rounded-xl bg-[#3a3564] py-3.5 text-center text-base font-bold text-white" href={item.shopeeUrl} target="_blank" rel="noopener noreferrer">前往蝦皮</a>:<button disabled className="flex-1 rounded-xl bg-[#3a3564] py-3 text-base font-bold text-white opacity-65">前往蝦皮<span className="block text-[11px] font-normal text-[#f3dfa7]">連結待上架</span></button>}
 </div>
 </section>;
}
