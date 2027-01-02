"use client";
import NewBadge, { productTime } from "@/components/NewBadge";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CATALOG, catalogGroupKey, groupCatalog, type CatalogItem } from "@/lib/data/catalog";
export function CatalogCard({item}: {item: CatalogItem}) {
  const variants=CATALOG.filter(i=>catalogGroupKey(i)===catalogGroupKey(item));
  const cover=item.groupCover || item.image;
  return <Link href={`/works/catalog/${item.id}/`} className="overflow-hidden rounded-[18px] border border-[#d9c6a1] bg-[#fffdf8] text-left text-[#3a3564] shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a97c30]">
    <div className="relative aspect-square overflow-hidden bg-[#eeeae4]"><Image src={cover.startsWith("https://") ? cover : asset(cover)} alt={item.name} fill sizes="(min-width: 900px) 25vw, 50vw" className="object-contain"/></div>
    <div className="p-3"><p className="flex flex-wrap items-center gap-1 text-[11px] font-bold text-[#a97c30]"><NewBadge time={productTime(variants.map(i=>i.id))} /><span className="rounded-full bg-[#f1e8d6] px-2 py-1 text-[10px] font-bold text-[#3a3564]">{item.category}</span></p><h3 className="mt-1 font-serif text-sm font-bold leading-relaxed">{item.name}</h3>{item.id==="ai-game-website-ebook" && <p className="mt-2 text-xs font-semibold text-[#786e91]">即將推出｜免費試閱</p>}{item.price && <p className="mt-2 text-base font-bold text-[#a97c30]">{item.price}</p>}<p className="mt-2 text-xs font-bold text-[#a97c30]">查看商品</p></div>
  </Link>;
}
export default function ProductCatalog() {
 const items=groupCatalog(CATALOG);
 const seriesOrder = ["內在小孩", ...new Set(items.map(item=>item.series).filter(series=>series!=="內在小孩"))];
 const priorityIds = ["custom-web-design", "line-official-account-design", "custom-record-card", "social-content-design", "ai-game-website-ebook"];
 const orderedItems = [...priorityIds.flatMap(id=>items.filter(item=>item.id===id)), ...seriesOrder.flatMap(series=>items.filter(item=>item.series===series && !priorityIds.includes(item.id)))];
 return <section className="mx-auto max-w-5xl text-[#3a3564]">
  <div className="relative mb-5 overflow-hidden rounded-[18px] border border-[#d9c6a1]"><Image src={asset("/images/catalog/banner.webp")} alt="艾飛樂限時限定預購新品" width={1200} height={480} className="h-auto w-full" priority/></div>
  <div className="mb-3 flex items-baseline justify-between gap-2"><h2 className="font-serif text-xl font-bold">商品一覽</h2><span className="text-xs text-[#786e91]">共 {items.length} 個項目</span></div>
  {items.length ? <div role="group" aria-label="商品一覽" className="grid grid-cols-2 gap-3 lg:grid-cols-4">{orderedItems.map(item=><CatalogCard item={item} key={item.id}/>)}</div> : <p className="rounded-2xl border border-[#d9c6a1] bg-[#fffdf8] p-8 text-center">商品即將更新。</p>}
 </section>;
}
