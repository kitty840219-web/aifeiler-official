"use client";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import CatalogPageContent from "@/components/CatalogPageContent";

// Preserve all previously shared catalog URLs without duplicating product data.
export default function WorksCatalogMode({ children }: { children: ReactNode }) {
  return useSearchParams().get("category") === "catalog" ? <CatalogPageContent /> : children;
}
