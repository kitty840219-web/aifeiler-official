"use client";
import { useState } from "react";
import NewBadge, { productTime } from "@/components/NewBadge";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CATALOG, CATALOG_CATEGORIES, catalogGroupKey, groupCatalog, type CatalogItem } from "@/lib/data/catalog";
export function CatalogCard({item}: {item: CatalogItem}) {
  const variants=CATALOG.filter(i=>catalogGroupKey(i)===catalogGroupKey(item));
  const cover=item.groupCover || item.image;
  return <Link href={`/works/catalog/${item.id}/`} className="overflow-hidden rounded-[18px] border border-[#d9c6a1] bg-[#fffdf8] text-left text-[#3a3564] shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a97c30]">
    <div className="relative aspect-square overflow-hidden bg-[#eeeae4]"><Image src={cover.startsWith("https://") ? cover : asset(cover)} alt={item.name} fill sizes="(min-width: 900px) 25vw, 50vw" className="object-contain"/><span className="absolute left-2 top-2 rounded-full bg-[#fffaf2]/95 px-2 py-1 text-[10px] font-bold">{item.category}</span></div>
    <div className="p-3"><p className="text-[11px] font-bold text-[#a97c30]"><NewBadge time={productTime(variants.map(i=>i.id))} />{item.series}</p>{variants.length>1 && <p className="mt-1 text-xs font-semibold">{variants.length} 種款式可選</p>}<h3 className="mt-1 font-serif text-sm font-bold leading-relaxed">{item.name}</h3>{item.price && <p className="mt-2 text-base font-bold text-[#a97c30]">{item.price}</p>}<p className="mt-2 text-xs font-bold text-[#a97c30]">查看商品</p></div>
  </Link>;
}
export default function ProductCatalog() {
 const [category,setCategory] = useState("全部");
 const [query,setQuery] = useState("");
 const items=groupCatalog(CATALOG.filter(i=>(category==="全部" || i.category===category) && (!query.trim() || [i.name,i.variantName,i.category,i.series].join(" ").includes(query.trim()))));
 return <section className="mx-auto max-w-5xl text-[#3a3564]">
  <p className="text-center text-xs font-bold tracking-[.23em] text-[#a97c30]">EXPLORE</p><h2 className="mb-3 mt-1 text-center font-serif text-xl font-bold">依商品分類瀏覽</h2>
  <div className="flex items-center gap-2.5">
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#d9c6a1] bg-[#fffdf8] px-3 py-2"><span aria-hidden="true" className="text-[#a97c30]">⌕</span><input aria-label="搜尋商品" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#81798a]" placeholder="搜尋商品名稱或關鍵字" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <select aria-label="商品分類" value={category} onChange={e=>setCategory(e.target.value)} className="max-w-[43%] rounded-full border border-[#d9c6a1] bg-[#fffdf8] px-2 py-2 text-xs">{CATALOG_CATEGORIES.map(c=><option key={c} value={c}>{c==="全部"?"商品分類":c}</option>)}</select>
  </div>
  <div className="relative my-5 overflow-hidden rounded-[18px] border border-[#d9c6a1]"><Image src={asset("/images/catalog/banner.webp")} alt="艾飛樂限時限定預購新品" width={1200} height={480} className="h-auto w-full" priority/></div>
  <div className="mb-3 flex items-baseline justify-between gap-2"><h2 className="font-serif text-xl font-bold">商品一覽</h2><span className="text-xs text-[#786e91]">共 {items.length} 個項目</span></div>
  {items.length ? <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{items.map(item=><CatalogCard item={item} key={item.id}/>)}</div> : <p className="rounded-2xl border border-[#d9c6a1] bg-[#fffdf8] p-8 text-center">找不到符合的商品，請試試其他關鍵字。</p>}
 </section>;
}
