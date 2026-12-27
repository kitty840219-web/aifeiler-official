import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATALOG } from "@/lib/data/catalog";
import ProductDetail from "@/components/ProductDetail";
export function generateStaticParams(){return CATALOG.map(item=>({id:item.id}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const {id}=await params;const item=CATALOG.find(i=>i.id===id);return {title:item?`${item.name}｜艾飛樂商品型錄`:"商品型錄｜艾飛樂"};}
export default async function CatalogProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const item=CATALOG.find(i=>i.id===id);if(!item)notFound();return <ProductDetail item={item}/>;}
