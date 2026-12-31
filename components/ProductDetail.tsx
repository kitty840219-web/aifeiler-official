"use client";
import { useState, useRef } from "react";
import NewBadge, { productTime } from "@/components/NewBadge";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CATALOG, catalogGroupKey, groupCatalog, type CatalogItem } from "@/lib/data/catalog";
import { CatalogCard } from "@/components/ProductCatalog";

const WEB_DESIGN_DEMOS: Readonly<Record<string, { slug: string; label: string }>> = {
  "/images/catalog/web-design/01.webp": { slug: "architecture", label: "建築空間" },
  "/images/catalog/web-design/02.webp": { slug: "coffee", label: "咖啡品牌" },
  "/images/catalog/web-design/03.webp": { slug: "shop", label: "商品型錄" },
  "/images/catalog/web-design/04.webp": { slug: "wellness", label: "預約服務" },
  "/images/catalog/web-design/05.webp": { slug: "portfolio", label: "個人作品集" },
  "/images/catalog/web-design/06.webp": { slug: "travel", label: "旅行主題" },
};

function ProductDemoLink({ demo }: { demo: { slug: string; label: string } }) {
  return <div className="flex justify-center px-3 py-4">
    <a href={`https://www.aifeiler-design.com/demo/web-design/${demo.slug}/`}
       target="_blank" rel="noopener noreferrer"
       aria-label={`商品範本連結：${demo.label}（另開視窗）`}
       className="inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-xl border border-[#d9c6a1] bg-[#3a3564] px-4 py-3 text-center text-sm font-bold text-[#fffdf8] shadow-sm transition-colors hover:bg-[#514a78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3a3564]">
      <span aria-hidden="true">🔗</span> 商品範本連結 <span aria-hidden="true">↗</span>
    </a>
  </div>;
}
export default function ProductDetail({item:initialItem}:{item:CatalogItem}) {
 const variants=CATALOG.filter(i=>catalogGroupKey(i)===catalogGroupKey(initialItem));
 const [selected,setSelected]=useState(initialItem.id);
 const [selectionMade,setSelectionMade]=useState(false);
 const [selectedPlan,setSelectedPlan]=useState<{itemId:string;label:string}|null>(null);
 const item=variants.find(i=>i.id===selected)||initialItem;
 const activePlan=selectedPlan?.itemId===item.id ? item.priceOptions?.find(option=>option.label===selectedPlan.label) : undefined;
 const displayedPrice=activePlan?.price || (selectionMade && item.variantPrice) || item.price;
 const lineDesign = item.id==="line-official-account-design";
 const recordCardDesign = item.id==="custom-record-card";
 const socialDesign = item.id==="social-content-design";
 const offersLineConsultation = item.id==="custom-web-design" || lineDesign || recordCardDesign || socialDesign;
 const [tab,setTab]=useState<"product"|"delivery">("product");
 const sourceGallery=item.gallery?.length ? item.gallery : [item.image];
 const cover=!selectionMade && initialItem.groupCover;
 const gallery=cover && sourceGallery.includes(cover) ? [cover,...sourceGallery.filter(src=>src!==cover)] : sourceGallery;
 const [photo,setPhoto]=useState(0);
 function slide(delta:number){setPhoto(i=>(i+delta+gallery.length)%gallery.length)}
 const [saved,setSaved]=useState(false);
 const touch=useRef<number>(0);
 const other=CATALOG.filter(i=>catalogGroupKey(i)!==catalogGroupKey(item));
 const recommended=groupCatalog([...other.filter(i=>i.category===item.category),...other.filter(i=>i.category!==item.category)]).slice(0,4);
 async function share(){try{if(navigator.share)await navigator.share({title:item.name,url:location.href});else {await navigator.clipboard.writeText(location.href);alert("商品連結已複製");}}catch{}}
 return <section className="mx-auto max-w-3xl bg-[#fdf9f0] pb-12 text-[#3a3564]">
 <div className="flex items-center justify-between border-b border-[#e3d7bf] px-4 py-3"><Link className="font-bold text-[#a97c30]" href="/works/catalog/">‹ 商品型錄</Link><button onClick={share} aria-label="分享商品" className="rounded-full border border-[#d9c6a1] px-3 py-1 text-sm">分享</button></div>
 <div className="relative mx-auto aspect-square max-w-[600px] overflow-hidden bg-[#fffdf8]" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>35)slide(dx<0?1:-1)}}>
 <Image src={gallery[photo].startsWith("https://") ? gallery[photo] : asset(gallery[photo])} alt={`${item.variantName || item.name} 商品圖 ${photo+1}`} fill sizes="(min-width: 700px) 600px, 100vw" className="object-contain" priority/>{gallery.length>1 && <><button type="button" onClick={()=>slide(-1)} aria-label="上一張商品DM" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-[#fffdf8]/90 px-3 py-2 text-xl font-bold shadow-sm">‹</button><button type="button" onClick={()=>slide(1)} aria-label="下一張商品DM" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#fffdf8]/90 px-3 py-2 text-xl font-bold shadow-sm">›</button></>}<span className="absolute bottom-3 right-3 rounded-full bg-[#fffdf8]/90 px-3 py-1 text-xs">{photo+1} / {gallery.length}</span></div>
 <div className="flex flex-wrap justify-center gap-2 px-4 py-3">{gallery.map((src,i)=><button type="button" key={src+i} aria-label={`第 ${i+1} 張商品DM`} aria-pressed={photo===i} onClick={()=>setPhoto(i)} className={`h-2.5 w-2.5 rounded-full ${photo===i?"bg-[#3a3564]":"bg-[#d9ccb2]"}`}/>)}</div>
 <div className="border-y border-[#e3d7bf] bg-[#fffdf8] px-5 py-5"><p className="text-xs font-bold tracking-wide text-[#a97c30]">{item.category} ｜ 艾飛樂語錄</p><h1 className="mt-2 font-serif text-2xl font-bold leading-snug"><NewBadge time={productTime(variants.map(i=>i.id))} />{item.name}</h1>{variants.length>1 && <div className="mt-4"><h2 className="mb-2 text-sm font-bold">{variants.length} 商品選項</h2><div className="grid grid-cols-3 gap-2 sm:grid-cols-5">{variants.map(v=><button type="button" key={v.id} onClick={()=>{setSelected(v.id);setSelectionMade(true);setPhoto(0)}} aria-pressed={selectionMade && selected===v.id} aria-label={v.variantName} className={`overflow-hidden rounded-lg border bg-[#fffdf8] text-center ${selectionMade && selected===v.id?"border-[#a97c30] ring-1 ring-[#a97c30]":"border-[#d9c6a1]"}`}><div className="relative aspect-square"><Image src={asset(v.image)} alt={v.variantName || v.name} fill sizes="100px" className="object-contain"/></div><div className="p-1.5"><span className="block text-[11px] font-semibold leading-snug">{v.variantName}</span></div></button>)}</div>{selectionMade && <p className="mt-2 text-sm text-[#786e91]">已選擇：{item.variantName}{!item.variantPrice && "（單價待核對）"}</p>}</div>}{displayedPrice?<p data-product-price aria-live="polite" className="mt-4 text-2xl font-bold text-[#a97c30]">{displayedPrice}</p>:null}</div>
 {item.priceOptions?.length ? <section className="border-b border-[#e3d7bf] bg-[#fffdf8] px-5 py-5"><h2 className="mb-3 font-serif text-xl font-bold">{socialDesign?"社群圖文設計方案｜起跳價格":recordCardDesign?"客製資料卡設計方案｜起跳價格":lineDesign?"LINE 官方帳號設計方案｜起跳價格":"網頁設計方案｜起跳價格"}</h2><div role="group" aria-label="服務方案選項" data-service-plan-options className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">{item.priceOptions.map(option=>{
 const isSelected=activePlan?.label===option.label;
 return <button type="button" key={option.label} aria-pressed={isSelected} data-plan-option={option.label} onClick={()=>setSelectedPlan({itemId:item.id,label:option.label})} className={`flex min-h-[90px] min-w-0 flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a97c30] ${isSelected?"border-[#a97c30] bg-[#fbf1d9] ring-2 ring-[#a97c30] ring-inset":"border-[#d9c6a1] bg-[#fffdf8] hover:border-[#a97c30]"}`}><span data-plan-label className="w-full break-words text-sm font-semibold leading-snug">{option.label}</span><span data-plan-price className="text-sm font-bold leading-snug text-[#815715]">{option.price}</span></button>;
 })}</div><p data-selected-plan aria-live="polite" className="mt-3 min-h-6 text-sm font-semibold leading-relaxed text-[#3a3564]">{activePlan?`已選擇：${activePlan.label}｜${activePlan.price}`:"請點選服務方案，查看對應起跳價格。"}</p><p className="mt-3 text-sm leading-relaxed text-[#786e91]">{recordCardDesign?"設計費皆為起跳價格，不含印刷費；請先透過官方 LINE 確認需求及正式報價。":(lineDesign || socialDesign)?"各方案皆為起跳價格，請先透過官方 LINE 確認需求、功能、交期與正式報價。":"各方案皆為起跳價格，請先透過蝦皮聊聊確認需求、功能、交期與正式報價後再下單。"}</p></section> : null}
 <div role="tablist" className="sticky top-0 z-20 flex border-b border-[#e3d7bf] bg-[#fffdf8]">{(["product","delivery"] as const).map(t=><button key={t} type="button" role="tab" aria-selected={tab===t} onClick={()=>setTab(t)} className={`flex-1 border-b-[3px] py-4 text-sm font-bold ${tab===t?"border-[#3a3564]":"border-transparent text-[#786e91]"}`}>{t==="product"?"商品資訊":item.digitalService?"交付資訊":"配送資訊"}</button>)}</div>
 <div role="tabpanel" className="bg-[#fffdf8] p-5 text-sm leading-relaxed">
 {tab==="product"?<><div className="mb-3 flex items-center justify-between gap-2" data-product-detail-heading><h2 className="min-w-0 font-serif text-xl font-bold leading-snug">商品詳情</h2>{item.id==="custom-web-design" ? <a href="https://www.aifeiler-design.com/website-collaboration/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#d9c6a1] bg-[#3a3564] px-2.5 py-2 text-center text-[13px] font-bold text-[#fffdf8] shadow-sm transition-colors hover:bg-[#514a78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3a3564] sm:px-4 sm:text-base">更多網站作品連結🔗</a>:null}</div>{item.gallery?.length ? <div className="mb-6 overflow-hidden">{item.gallery.map((src,i)=><div key={src+i}><Image src={src.startsWith("https://") ? src : asset(src)} alt={`${item.variantName || item.name} 介紹DM ${i+1}`} width={1024} height={1024} className="block h-auto w-full" loading="lazy"/>{item.id==="custom-web-design" && WEB_DESIGN_DEMOS[src] ? <ProductDemoLink demo={WEB_DESIGN_DEMOS[src]} /> : null}</div>)}</div> : null}<h2 className="mb-3 font-serif text-xl font-bold">商品介紹</h2><p className="mb-3 whitespace-pre-line text-base">{item.description || "完整商品介紹整理中。"}</p>{item.intro && <p className="mb-4 text-base leading-7">{item.intro}</p>}{item.features?.length ? <ul className="mb-4 space-y-2 text-base leading-7">{item.features.map(f=><li key={f}>★ {f}</li>)}</ul>:null}<dl className="space-y-2">{[["商品名稱",item.name],["插畫系列",item.series],["商品分類",item.category],["商品款式",variants.length>1 && !selectionMade?variants.map(v=>v.variantName).join("、"):item.variantName],["尺寸",item.size],["材質",item.material]].filter(([,v])=>v).map(([k,v])=><div className="grid grid-cols-[84px_1fr] gap-2 border-t border-[#e3d7bf] pt-2" key={k}><dt className="text-[#786e91]">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></>:<><h2 className="mb-3 font-serif text-xl font-bold">{item.digitalService?"交付資訊":"配送資訊"}</h2><p>{recordCardDesign?"本商品為客製化設計服務，設計費不含實體印刷；如需印刷，紙材、印量、交期與配送另行確認報價。":item.digitalService?"本服務採數位交付，無實體寄送。確認需求、報價與交期後設計製作，校稿完成後依雙方確認的內容數位交付。":"運費、配送方式、預計出貨時間、退換貨規則，請以蝦皮商品頁及結帳畫面為準。"}</p></>}
 </div>
 <section className="p-4"><h2 className="mb-3 font-serif text-xl font-bold">更多推薦商品</h2><div className="grid grid-cols-2 gap-3">{recommended.map(i=><CatalogCard key={i.id} item={i}/>)}</div></section>
 <div className={`fixed bottom-0 left-1/2 z-[70] flex w-full max-w-[430px] -translate-x-1/2 items-center border-t border-[#e3d7bf] bg-[#fdf9f0] pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-lg ${offersLineConsultation?"gap-2 px-3":"gap-3 px-4"}`}>
 <button type="button" aria-label={saved?"取消收藏":"收藏商品"} aria-pressed={saved} onClick={()=>setSaved(s=>!s)} className="min-w-[48px] text-center"><span className="block text-2xl">{saved?"♥":"♡"}</span><span className="block text-[11px]">{saved?"已收藏":"收藏"}</span></button>
 {(lineDesign || recordCardDesign || socialDesign) && !item.shopeeUrl ? null : item.shopeeUrl?<a className={`flex-1 rounded-xl bg-[#3a3564] text-center font-bold text-white ${(item.id==="custom-web-design" || recordCardDesign || lineDesign || socialDesign)?"flex h-16 items-center justify-center px-2 text-sm":"py-3.5 text-base"}`} href={item.shopeeUrl} target="_blank" rel="noopener noreferrer">前往蝦皮</a>:<button disabled className="flex-1 rounded-xl bg-[#3a3564] py-3 text-base font-bold text-white opacity-65">前往蝦皮<span className="block text-[11px] font-normal text-[#f3dfa7]">連結待上架</span></button>}
 {offersLineConsultation ? <a aria-label="官方 LINE 諮詢與報價 @153yhemn" href="https://lin.ee/uOHsP7k" target="_blank" rel="noopener noreferrer" className="flex h-16 flex-[1.18] flex-col items-center justify-center rounded-xl bg-[#176e49] px-2 py-1.5 text-center text-sm font-bold leading-tight text-white transition-colors hover:bg-[#12593c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176e49]"><span>官方 LINE</span><span>諮詢與報價</span><span className="mt-0.5 text-[10px] font-medium">@153yhemn</span></a> : null}
 </div>
 </section>;
}
