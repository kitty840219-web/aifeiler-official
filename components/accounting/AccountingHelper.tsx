"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { askAccountingAi } from "@/lib/accounting/ai";
import {
  calcBusinessTax,
  calcCost,
  calcInvoiceFromTaxIncluded,
  calcInvoiceFromUntaxed,
  calcLaborInsurance,
  calcPayroll,
  calcProfit,
  calcRentalWithholding,
  calcSplit,
  type CostItem,
  type SplitShare,
} from "@/lib/accounting/calculators";
import { exportNodeAsJpg, exportRowsAsExcel, type ExportRow } from "@/lib/accounting/export";
import { loadAccountingHistory, saveAccountingRecord, type AccountingRecord } from "@/lib/accounting/history";
import { ACCOUNTING_RESOURCES } from "@/lib/accounting/resources";
import { ACCOUNTING_TOOLS, type AccountingToolId } from "@/lib/accounting/tools";
import DailyLedger from "./DailyLedger";
import styles from "./Accounting.module.css";

const fmt = (n: number) => "NT$ " + Math.round(n).toLocaleString("en-US");

const SUGGESTED_PROMPTS = ["如何開發票？", "怎麼算利潤？", "如何成立公司？"];

function NumberField({ label, value, onChange, suffix }: { label: string; value: string; onChange: (v: string) => void; suffix?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-paper/60">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-base text-paper outline-none"
          placeholder="0"
        />
        {suffix && <span className="shrink-0 text-xs text-paper/50">{suffix}</span>}
      </div>
    </label>
  );
}

function ResultRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex min-w-0 items-start justify-between gap-3 py-1.5 ${strong ? "text-base font-bold text-gold-light" : "text-sm text-paper"}`}>
      <span className={strong ? "" : "text-paper/60"}>{label}</span>
      <span className="min-w-0 break-words text-right font-mono">{value}</span>
    </div>
  );
}

function num(v: string) {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

// 檔名須用英數字：中文檔名交給瀏覽器的 <a download> 屬性在部分環境會被忽略，
// 導致存下來的檔案沒有副檔名、也打不開。標題文字（顯示在 Excel 內容裡）維持中文即可。
function CalculateButton({ resultRef }: { resultRef: React.RefObject<HTMLDivElement | null> }) {
  return <button type="button" onClick={() => resultRef.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} className="w-full rounded-xl bg-gold px-4 py-3 text-base font-bold text-night-dark focus-visible:outline focus-visible:outline-2">立即試算</button>;
}

function ExportButtons({
  nodeRef,
  slug,
  title,
  rows,
}: {
  nodeRef: React.RefObject<HTMLElement | null>;
  slug: string;
  title: string;
  rows: ExportRow[];
}) {
  const [savingJpg, setSavingJpg] = useState(false);

  async function handleJpg() {
    if (!nodeRef.current || savingJpg) return;
    setSavingJpg(true);
    try {
      await exportNodeAsJpg(nodeRef.current, slug);
    } finally {
      setSavingJpg(false);
    }
  }

  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={handleJpg}
        disabled={savingJpg}
        className="flex-1 rounded-full border border-gold/30 py-2.5 text-xs font-semibold text-gold-light transition hover:border-gold/60 disabled:opacity-50"
      >
        {savingJpg ? "產生中…" : "📷 下載 JPG"}
      </button>
      <button
        type="button"
        onClick={() => exportRowsAsExcel(slug, title, rows)}
        className="flex-1 rounded-full border border-gold/30 py-2.5 text-xs font-semibold text-gold-light transition hover:border-gold/60"
      >
        📊 下載 Excel
      </button>
    </div>
  );
}

function ProfitTool({ onDone, project = false }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void; project?: boolean }) {
  const [price, setPrice] = useState(project ? "10000" : "899");
  const [cost, setCost] = useState(project ? "3500" : "320");
  const [feePercent, setFeePercent] = useState(project ? "0" : "8");
  const [shipping, setShipping] = useState(project ? "0" : "60");
  const [ad, setAd] = useState(project ? "0" : "30");
  const result = calcProfit(num(price), num(cost), num(feePercent), num(shipping), num(ad));
  const resultRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-3">
      <NumberField label={project ? "接案收入" : "商品售價"} value={price} onChange={setPrice} suffix="元" />
      <NumberField label={project ? "預估總成本" : "成本"} value={cost} onChange={setCost} suffix="元" />
      <NumberField label="平台抽成（選填）" value={feePercent} onChange={setFeePercent} suffix="%" />
      <NumberField label="物流費（選填）" value={shipping} onChange={setShipping} suffix="元" />
      <NumberField label="廣告費（選填）" value={ad} onChange={setAd} suffix="元" />
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
        <ResultRow label="平台抽成金額" value={fmt(result.platformFee)} />
        <ResultRow label="預估利潤" value={fmt(result.profit)} strong />
        <ResultRow label="利潤率" value={`${result.margin}%`} strong />
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="profit-calc"
        title="利潤試算"
        rows={[
          { label: project ? "接案收入" : "商品售價", value: fmt(num(price)) },
          { label: "成本", value: fmt(num(cost)) },
          { label: "平台抽成", value: `${feePercent}%` },
          { label: "物流費", value: fmt(num(shipping)) },
          { label: "廣告費", value: fmt(num(ad)) },
          { label: "平台抽成金額", value: fmt(result.platformFee) },
          { label: "預估利潤", value: fmt(result.profit) },
          { label: "利潤率", value: `${result.margin}%` },
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "profit",
            toolLabel: "利潤小幫手",
            title: `售價 ${fmt(num(price))} 利潤試算`,
            resultLabel: "利潤",
            resultValue: `${fmt(result.profit)}（${result.margin}%）`,
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function CostTool({ onDone, product = false }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void; product?: boolean }) {
  const [items, setItems] = useState<CostItem[]>(product ? [{ label: "商品總成本", amount: 2400 }] : [
    { label: "材料工具", amount: 150 },
    { label: "平台抽成", amount: 72 },
    { label: "物流費", amount: 60 },
  ]);
  const [price, setPrice] = useState(product ? "" : "899");
  const [quantity, setQuantity] = useState(product ? "30" : "1");
  const result = calcCost(items, num(price));
  const unit = Math.max(0, Math.floor(num(quantity))) > 0 ? result.total / Math.floor(num(quantity)) : null;
  const resultRef = useRef<HTMLDivElement>(null);

  function updateItem(i: number, patch: Partial<CostItem>) {
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...patch } : item)));
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-paper/60">成本項目</p>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={item.label}
            onChange={(e) => updateItem(i, { label: e.target.value })}
            className="w-1/2 rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
          />
          <input
            type="number"
            value={item.amount}
            onChange={(e) => updateItem(i, { amount: num(e.target.value) })}
            className="w-1/2 rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => setItems((prev) => [...prev, { label: "新項目", amount: 0 }])}
        className="text-xs font-semibold text-gold-light"
      >
        ＋ 新增一項
      </button>
      {product && <NumberField label="商品件數" value={quantity} onChange={setQuantity} suffix="件" />}
      <NumberField label="商品／接案總售價（選填，用來算成本率）" value={price} onChange={setPrice} suffix="元" />
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
        <ResultRow label="總成本" value={fmt(result.total)} strong />
        {product && unit !== null && <ResultRow label="單件成本" value={`NT$ ${unit.toLocaleString("en-US", { maximumFractionDigits: 2 })}`} strong />}
        {num(price) > 0 && <ResultRow label="成本率" value={`${result.ratio}%`} />}
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="cost-calc"
        title="成本試算"
        rows={[
          ...items.map((item) => ({ label: item.label, value: fmt(item.amount) })),
          { label: "商品售價", value: fmt(num(price)) },
          { label: "總成本", value: fmt(result.total) },
          ...(product && unit !== null ? [{ label: "商品件數", value: String(Math.floor(num(quantity))) }, { label: "單件成本", value: `NT$ ${unit.toFixed(2)}` }] : []),
          ...(num(price) > 0 ? [{ label: "成本率", value: `${result.ratio}%` }] : []),
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "cost",
            toolLabel: "成本小幫手",
            title: "成本試算",
            resultLabel: "總成本",
            resultValue: fmt(result.total),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function SplitTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [total, setTotal] = useState("120000");
  const [shares, setShares] = useState<SplitShare[]>([
    { label: "成員 A", percent: 25 },
    { label: "成員 B", percent: 25 },
    { label: "成員 C", percent: 25 },
    { label: "成員 D", percent: 25 },
  ]);
  const result = calcSplit(num(total), shares);
  const resultRef = useRef<HTMLDivElement>(null);

  function updateShare(i: number, patch: Partial<SplitShare>) {
    setShares((prev) => prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  }

  return (
    <div className="space-y-3">
      <NumberField label="總金額" value={total} onChange={setTotal} suffix="元" />
      <p className="text-xs font-semibold text-paper/60">分潤比例</p>
      {shares.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={s.label}
            onChange={(e) => updateShare(i, { label: e.target.value })}
            className="w-1/2 rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
          />
          <div className="flex w-1/2 items-center gap-1 rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5">
            <input
              type="number"
              value={s.percent}
              onChange={(e) => updateShare(i, { percent: num(e.target.value) })}
              className="w-full bg-transparent text-sm text-paper outline-none"
            />
            <span className="text-xs text-paper/50">%</span>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => setShares((prev) => [...prev, { label: `成員 ${prev.length + 1}`, percent: 0 }])}
        className="text-xs font-semibold text-gold-light"
      >
        ＋ 新增一位
      </button>
      {result.percentSum !== 100 && <p className="text-xs text-blush">目前比例總和 {result.percentSum}%，建議調整到 100%</p>}
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 space-y-1 rounded-xl bg-night-light/25 p-4">
        {result.results.map((r) => (
          <ResultRow key={r.label} label={`${r.label}（${r.percent}%）`} value={fmt(r.amount)} />
        ))}
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="split-calc"
        title="分潤試算"
        rows={[
          { label: "總金額", value: fmt(num(total)) },
          ...result.results.map((r) => ({ label: `${r.label}（${r.percent}%）`, value: fmt(r.amount) })),
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "split",
            toolLabel: "分潤小幫手",
            title: "團隊分潤計算",
            resultLabel: "總金額",
            resultValue: `${fmt(num(total))}（${shares.length} 位成員）`,
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function InvoiceTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [mode, setMode] = useState<"taxIncluded" | "untaxed">("untaxed");
  const [amount, setAmount] = useState("1000");
  const [sellerName, setSellerName] = useState("");
  const [sellerId, setSellerId] = useState("");
  const [buyerType, setBuyerType] = useState<"company" | "individual">("individual");
  const [buyerName, setBuyerName] = useState("");
  const [buyerId, setBuyerId] = useState("");
  const result = mode === "taxIncluded" ? calcInvoiceFromTaxIncluded(num(amount)) : calcInvoiceFromUntaxed(num(amount));
  const resultRef = useRef<HTMLDivElement>(null);
  const isTriplicate = buyerType === "company";

  return (
    <div className="space-y-3">
      <div className="flex rounded-xl border border-gold/20 p-1">
        <button
          type="button"
          onClick={() => setMode("taxIncluded")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold ${mode === "taxIncluded" ? "bg-gold text-night-dark" : "text-paper/60"}`}
        >
          已知含稅金額
        </button>
        <button
          type="button"
          onClick={() => setMode("untaxed")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold ${mode === "untaxed" ? "bg-gold text-night-dark" : "text-paper/60"}`}
        >
          已知未稅金額
        </button>
      </div>
      <NumberField label={mode === "taxIncluded" ? "含稅金額" : "未稅金額"} value={amount} onChange={setAmount} suffix="元" />

      <p className="pt-1 text-xs font-semibold text-paper/60">賣方（試算資料，可選填）</p>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-paper/60">賣方名稱／抬頭</span>
        <input
          value={sellerName}
          onChange={(e) => setSellerName(e.target.value)}
          placeholder="例如：艾飛樂數位文創個人工作室"
          className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-paper/60">賣方統一編號</span>
        <input
          value={sellerId}
          onChange={(e) => setSellerId(e.target.value)}
          placeholder="12345678"
          inputMode="numeric"
          maxLength={8}
          className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
        />
      </label>

      <p className="pt-1 text-xs font-semibold text-paper/60">買受人</p>
      <div>
        <div className="flex">
          <button
            type="button"
            onClick={() => setBuyerType("company")}
            className={`flex-1 pb-2 text-center transition ${buyerType === "company" ? "text-gold-light" : "text-paper/60"}`}
          >
            <span className="block text-sm font-bold">公司買受人</span>
            <span className="block text-[11px]">三聯式發票</span>
          </button>
          <button
            type="button"
            onClick={() => setBuyerType("individual")}
            className={`flex-1 pb-2 text-center transition ${buyerType === "individual" ? "text-gold-light" : "text-paper/60"}`}
          >
            <span className="block text-sm font-bold">個人買受人</span>
            <span className="block text-[11px]">二聯式發票</span>
          </button>
        </div>
        <div className="relative h-1 overflow-hidden rounded-full bg-night-light/30">
          <div
            className={`absolute inset-y-0 w-1/2 rounded-full bg-gold transition-all duration-300 ${buyerType === "company" ? "left-0" : "left-1/2"}`}
          />
        </div>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-paper/60">{isTriplicate ? "買受人名稱／抬頭" : "買受人姓名（選填）"}</span>
        <input
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          placeholder={isTriplicate ? "例如：○○有限公司" : "選填，僅呈現在本機試算結果"}
          className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
        />
      </label>
      {isTriplicate && (
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-paper/60">買受人統一編號</span>
          <input
            value={buyerId}
            onChange={(e) => setBuyerId(e.target.value)}
            placeholder="12345678"
            inputMode="numeric"
            maxLength={8}
            className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
          />
        </label>
      )}

      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
        {(sellerName || sellerId) && (
          <>
            <ResultRow label="賣方" value={[sellerName, sellerId].filter(Boolean).join("　統編：")} />
            <div className="my-2 h-px bg-gold/15" />
          </>
        )}
        {(buyerName || buyerId) && (
          <>
            <ResultRow label="買受人" value={[buyerName, buyerId && `統編：${buyerId}`].filter(Boolean).join("　")} />
            <div className="my-2 h-px bg-gold/15" />
          </>
        )}
        <ResultRow label="未稅金額" value={fmt(result.untaxed)} />
        <ResultRow label="營業稅額（5%）" value={fmt(result.tax)} />
        <ResultRow label="含稅總額" value={fmt(result.taxIncluded)} strong />
      </div>
      <p className="text-[11px] leading-[var(--site-leading-body)] text-paper/50">＊{isTriplicate ? "三聯式發票" : "二聯式發票"}：{isTriplicate ? "實際開立資格與必要欄位須依主管機關規定確認。" : "僅試算一般應稅交易，不代表有開立發票資格。"}</p>
      <ExportButtons
        nodeRef={resultRef}
        slug="invoice-calc"
        title="發票試算"
        rows={[
          ...(sellerName ? [{ label: "賣方名稱", value: sellerName }] : []),
          ...(sellerId ? [{ label: "賣方統編", value: sellerId }] : []),
          { label: "發票種類", value: isTriplicate ? "三聯式" : "二聯式" },
          ...(buyerName ? [{ label: "買受人名稱", value: buyerName }] : []),
          ...(buyerId ? [{ label: "買受人統編", value: buyerId }] : []),
          { label: "未稅金額", value: fmt(result.untaxed) },
          { label: "營業稅額（5%）", value: fmt(result.tax) },
          { label: "含稅總額", value: fmt(result.taxIncluded) },
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "invoice",
            toolLabel: "發票小幫手",
            title: isTriplicate ? "三聯式發票試算" : "二聯式發票試算",
            resultLabel: "含稅",
            resultValue: fmt(result.taxIncluded),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function TaxTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [salesTax, setSalesTax] = useState("15000");
  const [purchaseTax, setPurchaseTax] = useState("2550");
  const result = calcBusinessTax(num(salesTax), num(purchaseTax));
  const resultRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-3">
      <NumberField label="銷項稅額（本期銷貨）" value={salesTax} onChange={setSalesTax} suffix="元" />
      <NumberField label="進項稅額（本期進貨／費用）" value={purchaseTax} onChange={setPurchaseTax} suffix="元" />
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
        {result.payable > 0 ? (
          <ResultRow label="本期應繳稅額" value={fmt(result.payable)} strong />
        ) : (
          <ResultRow label="暫估溢付額（非核准退稅）" value={fmt(result.refundable)} strong />
        )}
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="vat-calc"
        title="營業稅試算"
        rows={[
          { label: "銷項稅額", value: fmt(num(salesTax)) },
          { label: "進項稅額", value: fmt(num(purchaseTax)) },
          result.payable > 0
            ? { label: "本期應繳稅額", value: fmt(result.payable) }
            : { label: "暫估溢付額（非核准退稅）", value: fmt(result.refundable) },
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "tax",
            toolLabel: "營業稅小幫手",
            title: "營業稅試算",
            resultLabel: result.payable > 0 ? "應繳稅額" : "暫估溢付額",
            resultValue: fmt(result.payable || result.refundable),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function PayrollTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [base, setBase] = useState("35000");
  const [bonus, setBonus] = useState("0");
  const [insurance, setInsurance] = useState("1200");
  const [tax, setTax] = useState("0");
  const result = calcPayroll(num(base), num(bonus), num(insurance), num(tax));
  const resultRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-3">
      <NumberField label="底薪" value={base} onChange={setBase} suffix="元" />
      <NumberField label="加班費／獎金" value={bonus} onChange={setBonus} suffix="元" />
      <NumberField label="勞健保自付額" value={insurance} onChange={setInsurance} suffix="元" />
      <NumberField label="代扣所得稅" value={tax} onChange={setTax} suffix="元" />
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
        <ResultRow label="應發薪資" value={fmt(result.gross)} />
        <ResultRow label="扣除金額" value={fmt(num(insurance) + num(tax))} />
        <ResultRow label="實領薪資" value={fmt(result.netPay)} strong />
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="payroll-calc"
        title="薪資試算"
        rows={[
          { label: "底薪", value: fmt(num(base)) },
          { label: "加班費／獎金", value: fmt(num(bonus)) },
          { label: "勞健保自付額", value: fmt(num(insurance)) },
          { label: "代扣所得稅", value: fmt(num(tax)) },
          { label: "應發薪資", value: fmt(result.gross) },
          { label: "實領薪資", value: fmt(result.netPay) },
        ]}
      />
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "payroll",
            toolLabel: "薪資小幫手",
            title: "薪資試算",
            resultLabel: "實領",
            resultValue: fmt(result.netPay),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function LaborInsuranceTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [salary, setSalary] = useState("32000");
  const [dependents, setDependents] = useState("0");
  const [year, setYear] = useState<2026 | 2027>(() => new Intl.DateTimeFormat("en", {timeZone: "Asia/Taipei", year: "numeric"}).format(new Date()) === "2026" ? 2026 : 2027);
  const result = calcLaborInsurance(num(salary), num(dependents), year);
  const resultRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-3">
      <label className="block"><span className="mb-1.5 block text-xs font-semibold text-paper/60">試算年度</span><select value={year} onChange={e => setYear(e.target.value === "2026" ? 2026 : 2027)} className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-base text-paper"><option value="2026">2026（115 年）</option><option value="2027">2027（116 年）</option></select></label>
      <NumberField label="投保薪資（自行填寫適用級距）" value={salary} onChange={setSalary} suffix="元" />
      <NumberField label="健保眷屬人數" value={dependents} onChange={setDependents} suffix="人" />
      <CalculateButton resultRef={resultRef} />
      <div ref={resultRef} className="mt-4 space-y-1 rounded-xl bg-night-light/25 p-4">
        <ResultRow label="勞保及就保（員工負擔）" value={fmt(result.laborEmployee)} />
        <ResultRow label="健保費（員工負擔）" value={fmt(result.healthEmployee)} />
        <ResultRow label="員工自付合計" value={fmt(result.employeeTotal)} strong />
        <div className="my-2 h-px bg-gold/15" />
        <ResultRow label="勞退提撥（雇主 6%）" value={fmt(result.pensionEmployer)} />
        <ResultRow label="公司負擔合計" value={fmt(result.employerTotal)} strong />
      </div>
      <ExportButtons
        nodeRef={resultRef}
        slug="labor-insurance-calc"
        title="勞健保試算"
        rows={[
          { label: "投保薪資", value: fmt(num(salary)) },
          { label: "健保眷屬人數", value: `${num(dependents)}人` },
          { label: "勞保及就保（員工負擔）", value: fmt(result.laborEmployee) },
          { label: "健保費（員工負擔）", value: fmt(result.healthEmployee) },
          { label: "員工自付合計", value: fmt(result.employeeTotal) },
          { label: "勞退提撥（雇主 6%）", value: fmt(result.pensionEmployer) },
          { label: "公司負擔合計", value: fmt(result.employerTotal) },
        ]}
      />
      <p className="text-[11px] leading-[var(--site-leading-body)] text-paper/50">
        ＊以一般受僱者同時參加勞保及就保為例；2026 勞保普通事故 11.5%＋就保 1%；2027 勞保 12%＋就保 1%。健保費率 5.17%，眷屬最多3位，雇主平均計入0.56位。未含職災保險等，勞保、健保、勞退級距可能不同，請依各主管機關實際核定。
      </p>
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "laborInsurance",
            toolLabel: "勞健保小幫手",
            title: "勞健保試算",
            resultLabel: "員工自付",
            resultValue: fmt(result.employeeTotal),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

function RentalTool({ onDone }: { onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  const [rent, setRent] = useState("25000");
  const [landlordType, setLandlordType] = useState<"individual" | "company" | "companyNoInvoice">("individual");
  const [landlordName, setLandlordName] = useState("");
  const [landlordId, setLandlordId] = useState("");
  const result = calcRentalWithholding(num(rent), landlordType);
  const resultRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-3">
      <div className="flex rounded-xl border border-gold/20 p-1">
        <button
          type="button"
          onClick={() => setLandlordType("individual")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold ${landlordType === "individual" ? "bg-gold text-night-dark" : "text-paper/60"}`}
        >
          境內居住個人
        </button>
        <button
          type="button"
          onClick={() => setLandlordType("company")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold ${landlordType === "company" ? "bg-gold text-night-dark" : "text-paper/60"}`}
        >
          境內營業人（有發票）
        </button>
      </div>
      {landlordType !== "individual" && <label className="block text-sm text-paper"><input type="checkbox" checked={landlordType === "company"} onChange={e => setLandlordType(e.target.checked ? "company" : "companyNoInvoice")} /> 房東依法開立統一發票</label>}
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-paper/60">房東姓名／抬頭（選填）</span>
        <input
          value={landlordName}
          onChange={(e) => setLandlordName(e.target.value)}
          placeholder={landlordType === "individual" ? "房東姓名" : "例如：○○有限公司"}
          className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-paper/60">
          {landlordType === "individual" ? "房東身分證字號（選填，本機試算用）" : "房東統一編號（選填）"}
        </span>
        <input
          value={landlordId}
          onChange={(e) => setLandlordId(e.target.value)}
          placeholder={landlordType === "individual" ? "A123456789" : "12345678"}
          className="w-full rounded-xl border border-gold/20 bg-night-light/20 px-3 py-2.5 text-sm text-paper outline-none"
        />
      </label>
      <NumberField label="每月租金" value={rent} onChange={setRent} suffix="元" />
      <CalculateButton resultRef={resultRef} />
      {result.needsWithholding ? (
        <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
          {(landlordName || landlordId) && (
            <>
              <ResultRow label="房東" value={[landlordName, landlordId].filter(Boolean).join("　")} />
              <div className="my-2 h-px bg-gold/15" />
            </>
          )}
          <ResultRow label="租金所得扣繳稅額（10%）" value={fmt(result.withholding)} />
          <ResultRow
            label={landlordType !== "individual" ? "個人補充保費（不適用）" : num(rent) >= 20000 ? "二代健保補充保費（2.11%）" : "二代健保補充保費（未達門檻免收）"}
            value={fmt(result.supplementaryPremium)}
          />
          <ResultRow label="實付房東金額" value={fmt(result.netPayment)} strong />
        </div>
      ) : (
        <div ref={resultRef} className="mt-4 rounded-xl bg-night-light/25 p-4">
          {(landlordName || landlordId) && (
            <>
              <ResultRow label="房東" value={[landlordName, landlordId].filter(Boolean).join("　")} />
              <div className="my-2 h-px bg-gold/15" />
            </>
          )}
          <p className="text-sm leading-[var(--site-leading-body)] text-paper/80">房東為境內營利事業依法開立統一發票時，這個租金所得試算以免扣繳處理。</p>
        </div>
      )}
      <ExportButtons
        nodeRef={resultRef}
        slug="rental-withholding-calc"
        title="租金扣繳試算"
        rows={[
          ...(landlordName ? [{ label: "房東姓名／抬頭", value: landlordName }] : []),
          ...(landlordId ? [{ label: landlordType === "individual" ? "房東身分證字號" : "房東統一編號", value: landlordId }] : []),
          { label: "每月租金", value: fmt(num(rent)) },
          { label: "房東類型", value: landlordType === "individual" ? "個人" : "公司／行號" },
          ...(result.needsWithholding
            ? [
                { label: "租金所得扣繳稅額（10%）", value: fmt(result.withholding) },
                { label: "二代健保補充保費（2.11%）", value: fmt(result.supplementaryPremium) },
                { label: "實付房東金額", value: fmt(result.netPayment) },
              ]
            : [{ label: "備註", value: "境內營利事業依法開立統一發票者免扣繳" }]),
        ]}
      />
      <p className="text-[11px] leading-[var(--site-leading-body)] text-paper/50">
        ＊限境內居住個人／境內固定營業場所一般租金；10% 每次應扣稅額不超過2,000元免扣，境內營利事業依法開發票者免扣。個人租金單次達20,000元，補充保費2.11%（單次費基上限1,000萬元）；特殊免扣、非居住者、另代負擔租稅等情況請查正式規定。
      </p>
      <button
        type="button"
        onClick={() =>
          onDone({
            tool: "rental",
            toolLabel: "租金扣繳小幫手",
            title: `租金 ${fmt(num(rent))}（${landlordType === "individual" ? "個人房東" : "公司房東"}）`,
            resultLabel: "實付金額",
            resultValue: fmt(result.netPayment),
          })
        }
        className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-night-dark transition hover:bg-gold-light"
      >
        儲存這筆試算
      </button>
    </div>
  );
}

const COMPANY_STEPS = [
  { title: "公司名稱預查", desc: "到經濟部「公司名稱及所營事業預查系統」查詢並保留特取名稱。" },
  { title: "準備登記文件", desc: "章程、股東名冊、資本額存款證明、負責人身分證明等。" },
  { title: "資本額存入銀行", desc: "依設立程序開立籌備戶、存入資本額；公司資本額應經會計師查核簽證。" },
  { title: "線上一站式申請", desc: "至「公司設立一站式線上申請作業」送件（公司登記＋稅籍登記＋工商憑證）。" },
  { title: "領取核准函與統編", desc: "完成審核後取得公司登記核准函及統一編號。" },
  { title: "刻公司大小章、開戶", desc: "刻製公司大小章，並以核准文件開立公司銀行帳戶。" },
  { title: "確認發票與稅籍", desc: "向國稅局確認稅籍及使用統一發票資格後依核定辦理。" },
];

const COMPANY_QA = [
  { q: "成立公司好還是行號比較好？", a: "行號設立較簡單、記帳相對單純，但負責人須負無限清償責任；公司（有限公司）則是股東以出資額為限負責，日後也能視經營規模再由行號改組為公司。" },
  { q: "資本額要準備多少？", a: "法規並未硬性規定最低資本額，但建議至少要能支應開辦初期的必要費用，資本額過低仍可能被承辦人員要求補充說明或退件。" },
  { q: "統一編號可以自己選嗎？", a: "統一編號由主管機關核配，若要變更請直接向登記機關確認適用規定。" },
  { q: "公司登記後還沒開始營業，需要繳稅嗎？", a: "只要完成登記即取得稅籍，仍需依規定辦理相關申報；實際是否須繳稅則視當期有無銷售額與所得而定，建議先與會計師確認。" },
  { q: "可以用自己的住家登記公司地址嗎？", a: "須先確認登記地址、建物使用用途、租約或使用同意書，以及相關地方規定；請向登記主管機關確認。" },
];

const ACCOUNTING_FAQ = [
  { q: "還沒辦理稅籍登記，被國稅局查獲前後有差嗎？", a: "透過網路銷售貨物或勞務，當月銷售額未達起徵點（銷售貨物 10 萬元、銷售勞務 5 萬元）可以暫免辦理稅籍登記；一旦達到起徵點，應於次月底前完成登記。建議達到起徵點立即辦理；補稅及裁罰依具體情況及最新財政部規定判斷。" },
  { q: "什麼時候一定要開始開立統一發票？", a: "只要被國稅局核定為應使用發票的營業人，或原本免用發票、但每月銷售額超過20萬元，除依法免用統一發票者外，原則上由國稅局核定使用統一發票。" },
  { q: "買家棄標或殺價成交，銷售額要怎麼算？", a: "可以向拍賣平台申請出具交易證明，或提供實際匯款紀錄等佐證資料，經國稅局審核認定後，就能把實際少收的差額從銷售額中扣除。" },
  { q: "只做網路銷售，商業登記要怎麼辦？", a: "如果本身已有實體店面、只是同時在網路上販售，登記方式跟一般實體商家相同；純網路銷售也應依實際經營項目及主管機關要求填列網路銷售資料。" },
  { q: "網拍商品的發票要什麼時候寄給買家？", a: "開立及交付時間視交易型態、收款、出貨與發票種類而異，請依統一發票使用辦法及國稅局公告確認。" },
];

function QaAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-2.5">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border transition ${open ? "border-gold/40 bg-night-light/30" : "border-gold/10 bg-night-light/15"}`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-start gap-3 p-3.5 text-left"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-night-dark">?</span>
              <span className="flex-1 text-sm font-semibold leading-5 text-paper">{item.q}</span>
              <span className={`mt-0.5 shrink-0 text-gold-light transition-transform ${open ? "rotate-90" : ""}`}>›</span>
            </button>
            {open && <p className="px-3.5 pb-3.5 pl-[3.25rem] text-xs leading-[var(--site-leading-body)] text-paper/70">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

function CompanyGuide() {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-5">
      <div ref={contentRef}>
        <p className="text-xs leading-[var(--site-leading-body)] text-paper/60">7 個步驟，帶你了解成立公司的大致流程（實際文件與規定請以最新公告為準）。</p>
        <ol className="mt-3 space-y-3">
          {COMPANY_STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold-light">{i + 1}</span>
              <div>
                <p className="text-sm font-semibold text-paper">{s.title}</p>
                <p className="mt-0.5 text-xs leading-[var(--site-leading-body)] text-paper/60">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-xs font-semibold tracking-[0.1em] text-gold-light">常見問題 Q&amp;A</p>
        <div className="mt-3">
          <QaAccordion items={COMPANY_QA} />
        </div>
      </div>
      <ExportButtons
        nodeRef={contentRef}
        slug="company-setup-guide"
        title="公司設立指南"
        rows={[
          ...COMPANY_STEPS.map((s, i) => ({ label: `步驟${i + 1}．${s.title}`, value: s.desc })),
          ...COMPANY_QA.map((item) => ({ label: `Q．${item.q}`, value: `A．${item.a}` })),
        ]}
      />
    </div>
  );
}

function ToolBody({ id, onDone, category }: { id: AccountingToolId; category: string; onDone: (r: Omit<AccountingRecord, "id" | "date">) => void }) {
  if (id === "profit") return <ProfitTool onDone={onDone} project={category === "project"} />;
  if (id === "cost") return <CostTool onDone={onDone} product={category === "product"} />;
  if (id === "split") return <SplitTool onDone={onDone} />;
  if (id === "invoice") return <InvoiceTool onDone={onDone} />;
  if (id === "tax") return <TaxTool onDone={onDone} />;
  if (id === "payroll") return <PayrollTool onDone={onDone} />;
  if (id === "laborInsurance") return <LaborInsuranceTool onDone={onDone} />;
  if (id === "rental") return <RentalTool onDone={onDone} />;
  return <CompanyGuide />;
}

type CategoryId = "project" | "product" | "tax" | "payroll";
const CATEGORIES: { id: CategoryId; number: string; title: string; summary: string; intro: string; tools: AccountingToolId[]; prompt: string }[] = [
  { id: "project", number: "01", title: "接案與報價", summary: "成本／分潤／利潤", intro: "從成本出發，讓每一次報價更有把握。", tools: ["profit", "split", "cost"], prompt: "我想要提高利潤，有什麼方法？" },
  { id: "product", number: "02", title: "商品與廣告", summary: "售價／抽成／成本", intro: "先弄清楚成本，再決定商品價格。", tools: ["cost", "profit", "split"], prompt: "如何把廣告費分攤到每件商品？" },
  { id: "tax", number: "03", title: "發票與稅務", summary: "發票／營業稅／租金", intro: "先試算，再依你的身分與適用規則辦理。", tools: ["invoice", "tax", "rental"], prompt: "我該怎麼確認自己的開票資格？" },
  { id: "payroll", number: "04", title: "薪資與設立", summary: "薪資／勞健保／公司", intro: "從薪資估算到設立準備，一次找到入口。", tools: ["payroll", "laborInsurance", "company"], prompt: "我需要準備哪些公司設立資料？" },
];
const TOOL_NAMES: Record<AccountingToolId, string> = { profit: "利潤試算", split: "分潤試算", cost: "成本試算", invoice: "發票試算", tax: "營業稅試算", rental: "租金扣繳", payroll: "薪資試算", laborInsurance: "勞健保試算", company: "公司設立" };
const TOOL_INTROS: Record<AccountingToolId, string> = { profit: "估算收入扣除成本及費用後的結果。", cost: "輸入成本項目、金額及件數，快速掌握成本。", split: "填入總金額和各成員比例，確認分潤。", invoice: "以一般應稅交易 5% 進行含稅、未稅金額試算；此處不會開立正式發票。", tax: "以自行填入的銷項及可扣抵進項稅額估算，不等同正式申報。", rental: "一般境內租金扣繳及補充保費估算。", payroll: "輸入薪資及自行確認的扣除金額，預覽結果。", laborInsurance: "輸入適用投保金額及年度，試算一般受僱者負擔。", company: "了解公司設立的準備與正式申請流程。" };
const SOURCE_LINKS: Partial<Record<AccountingToolId, {label: string; url: string}[]>> = {
  invoice: [{label: "財政部：網路交易課稅說明", url: "https://www.etax.nat.gov.tw/etwmain/tax-info/network-transaction-taxtation-area/seller/notice"}],
  tax: [{label: "財政部：營業稅與網路交易", url: "https://www.etax.nat.gov.tw/etwmain/tax-info/network-transaction-taxtation-area/q-and-a"}],
  rental: [{label:"財政部：租賃所得扣繳",url:"https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/withheld-rule/rule/zNMxNQQ"},{label:"健保署：補充保險費計算公式",url:"https://www.nhi.gov.tw/ch/cp-4516-74b0f-2613-1.html"},{label:"全國法規資料庫：各類所得扣繳率標準",url:"https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0340028"}],
  payroll: [{label:"財政部：薪資所得扣繳",url:"https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/withheld-rule/rule/NM11BZY"}],
  laborInsurance: [{label:"勞保局：勞保、就保及災保試算",url:"https://www.bli.gov.tw/0014162.html"},{label:"勞保局：116年費率調整",url:"https://www.bli.gov.tw/0110278.html"},{label:"健保署：保險費計算公式",url:"https://www.nhi.gov.tw/ch/cp-3277-6c895-2588-1.html"},{label:"勞保局：勞退開始提繳",url:"https://www.bli.gov.tw/0012967.html"}],
  company: [{label:"經濟部商工行政服務入口網",url:"https://gcis.nat.gov.tw/mainNew/longdesc/subclassN633.html"},{label:"新創圓夢網：公司及商業登記",url:"https://startup.sme.gov.tw/home/modules/faq/detial.php?sId=201"}],
};

export default function AccountingHelper() {
  const [view, setView] = useState<"home" | "howto" | "category" | "ledger">("home");
  const [category, setCategory] = useState<CategoryId>("project");
  const [openTool, setOpenTool] = useState<AccountingToolId>("profit");
  const [history, setHistory] = useState<AccountingRecord[]>([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<{ text: string; suggested: AccountingToolId | ""; resource: string } | null>(null);
  const [asked, setAsked] = useState("");
  const [askError, setAskError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const askLock = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLElement>(null);

  useEffect(() => {
    queueMicrotask(() => setHistory(loadAccountingHistory()));
  }, []);

  function moveView(next: typeof view) {
    setView(next);
    setSavedMessage("");
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({block: "start", behavior: "auto"}));
  }

  function openCategory(next: CategoryId, preselected?: AccountingToolId) {
    const entry = CATEGORIES.find(c => c.id === next)!;
    setCategory(next);
    setOpenTool(preselected && entry.tools.includes(preselected) ? preselected : entry.tools[0]);
    moveView("category");
  }

  function openSuggested(id: AccountingToolId) {
    const entry = CATEGORIES.find(c => c.tools.includes(id));
    if (entry) openCategory(entry.id, id);
  }

  function handleDone(record: Omit<AccountingRecord, "id" | "date">) {
    const next = saveAccountingRecord(record);
    const stored = loadAccountingHistory();
    if (stored[0]?.id === next[0]?.id) { setHistory(stored); setSavedMessage("已加入本裝置的最近試算紀錄。"); }
    else { setSavedMessage("本機儲存空間不可用，試算結果未儲存，請先下載備份。"); }
  }

  async function handleAsk(q?: string) {
    const text = (q ?? question).trim();
    if (!text || askLock.current) return;
    askLock.current = true;
    setAsked(text);
    setAsking(true);
    setAskError("");
    setAnswer(null);
    try {
      const result = await askAccountingAi(text);
      setAnswer({ text: result.answer, suggested: result.suggestedTool, resource: result.suggestedResource });
    } catch (e) {
      setAskError(e instanceof Error ? e.message : "小幫手暫時無法回答，請稍後再試");
    } finally {
      askLock.current = false;
      setAsking(false);
    }
  }

  function suggestQuestion(prompt: string) {
    setQuestion(prompt);
    moveView("home");
    void handleAsk(prompt);
    requestAnimationFrame(() => aiRef.current?.scrollIntoView({block: "start", behavior: "auto"}));
  }

  const activeCategory = CATEGORIES.find(c => c.id === category)!;
  const resource = answer?.resource ? ACCOUNTING_RESOURCES.find(r => r.name === answer.resource) : undefined;
  const suggested = answer?.suggested ? ACCOUNTING_TOOLS.find(t => t.id === answer.suggested) : undefined;

  return (
    <div className={styles.root} ref={rootRef} data-accounting-root data-accounting-view={view}>
      <div className={styles.container}>
        {view === "home" ? (
          <>
            <header className={styles.intro}>
              <p className={styles.eyebrow}>ACCOUNTING · AIFEILER</p>
              <h1>會計小幫手</h1>
              <p>給創作者與小型品牌的財務工具</p>
            </header>
            <section ref={aiRef} className={styles.aiHero} aria-label="小艾會計 AI 助手">
              <div className={styles.heroCopy}>
                <div><h2>把複雜的帳務，<br />變簡單一點。</h2><p>有問題，先問小艾。</p></div>
                <Image src={asset("/images/services/pricing-guide-cutout.webp")} alt="艾飛樂原創角色小艾戴草帽，藍色雙辮、粉色上衣與綠色吊帶褲，拿著清單" width={140} height={170} className={styles.mascot} sizes="(max-width: 420px) 100px, 140px" />
              </div>
              <form className={styles.askForm} onSubmit={e => { e.preventDefault(); void handleAsk(); }}>
                <label className="sr-only" htmlFor="accounting-question">輸入會計問題</label>
                <input id="accounting-question" value={question} onChange={e => setQuestion(e.target.value)} placeholder="輸入你的會計問題…" maxLength={1000} />
                <button type="submit" disabled={asking || !question.trim()}>送出</button>
              </form>
              <p className={styles.privacy}>問題送出才會交給 AI 服務；請勿輸入個資、帳密、實際帳本或交易明細。 <a className={styles.sourceLink} href="/ask/">改用小艾查證問答（附來源）</a></p>
            </section>
            <section className={styles.prompts} aria-label="建議問題">
              <h2>你可以這樣問</h2>
              <div>{SUGGESTED_PROMPTS.map(p => <button key={p} type="button" disabled={asking} onClick={() => {setQuestion(p);void handleAsk(p);}}>{p}</button>)}</div>
            </section>
            {(asked || asking || answer || askError) && <section className={styles.answerPanel} aria-live="polite">
              <h2>小艾會計 AI 助手</h2>
              {asked && <p className={styles.userBubble}>{asked}</p>}
              {asking && <p className={styles.loading} role="status">小艾正在查詢與整理<span>…</span></p>}
              {askError && <p className={styles.error} role="alert">{askError}</p>}
              {answer && <><div className={styles.answerText}>{answer.text}</div>{suggested && <button type="button" className={styles.primary} onClick={() => openSuggested(suggested.id)}>開啟{TOOL_NAMES[suggested.id]}工具 →</button>}
                {resource && <a className={styles.sourceLink} href={resource.url} target="_blank" rel="noopener noreferrer">官方延伸查詢：{resource.name} ↗</a>}
                <p className={styles.privacy}>AI 回答是一般操作指引，不是經查核的正式帳務或稅務意見；有適用費率與條件時請以主管機關為準。</p></>}
            </section>}
            <section className={styles.toolbox} aria-labelledby="accounting-tools">
              <div className={styles.headingRow}><h2 id="accounting-tools">工具百寶箱</h2><span>快速試算 · 點開使用</span></div>
              <div className={styles.categoryGrid}>
                {CATEGORIES.map(c => <button key={c.id} type="button" data-tone={c.id} onClick={() => openCategory(c.id)} className={styles.categoryCard}>
                  <span className={styles.number}>{c.number}</span><strong>{c.title}</strong><span>{c.summary}</span><span aria-hidden="true" className={styles.arrow}>→</span>
                </button>)}
                <button type="button" data-tone="ledger" className={styles.categoryCard} onClick={() => moveView("ledger")}><span className={styles.number}>05</span><strong>每日記帳</strong><span>收入／支出／本機紀錄</span><span aria-hidden="true" className={styles.arrow}>→</span></button>
              </div>
            </section>
            <section className={styles.history} aria-label="最近的試算">
              <div className={styles.headingRow}><h2>最近的試算</h2><span>本裝置 · 非實際帳本</span></div>
              {history.length === 0 ? <p>目前還沒有試算紀錄。試算後可儲存並下載 Excel／JPG。</p> : <div className="space-y-2">{history.map(r => <button key={r.id} type="button" onClick={() => openSuggested(r.tool)} className={styles.historyRow}><span><small>{r.toolLabel} · {r.date}</small><strong>{r.title}</strong></span><span>{r.resultLabel}<b>{r.resultValue}</b></span></button>)}</div>}
            </section>
            <button type="button" onClick={() => moveView("howto")} className={styles.secondary}>使用說明與官方查詢 →</button>
            <p className={styles.disclaimer}>AI 是操作指引，試算結果不是正式帳務或稅務文件。此公開工具不會載入工作平台後台的私人帳務或資料。</p>
          </>
        ) : view === "category" ? (
          <section className={styles.detail}>
            <button type="button" onClick={() => moveView("home")} className={styles.back}>‹ 返回工具首頁</button>
            <header className={styles.categoryHeader} data-tone={category}><p>{activeCategory.number} / 工具百寶箱</p><h1>{activeCategory.title}</h1><p>{activeCategory.intro}</p></header>
            <div className={styles.tabs} role="group" aria-label="切換試算工具">{activeCategory.tools.map(id => <button type="button" key={id} aria-pressed={openTool === id} onClick={() => {setOpenTool(id);setSavedMessage("");}}>{TOOL_NAMES[id]}</button>)}</div>
            <h2>{TOOL_NAMES[openTool]}</h2><p className={styles.description}>{TOOL_INTROS[openTool]}</p>
            <div className={styles.toolForm}><ToolBody key={category + openTool} id={openTool} onDone={handleDone} category={category} /></div>
            {savedMessage && <p className={styles.savedNotice} role="status">{savedMessage}</p>}
            {SOURCE_LINKS[openTool] && <div className={styles.official}><h3>官方資料與適用規則</h3>{SOURCE_LINKS[openTool]!.map(x => <a key={x.url} href={x.url} target="_blank" rel="noopener noreferrer">{x.label} ↗</a>)}<p>來源核對：2026-12-28。試算非正式申報、扣繳憑單或發票；特例請再向主管機關核實。</p></div>}
            <div className={styles.categoryHeader} data-tone={category}><h3>小艾會計 AI 助手</h3><p>{activeCategory.prompt}</p><button type="button" className={styles.aiHint} onClick={() => suggestQuestion(activeCategory.prompt)}>點一下提問，回到 AI 助手 →</button></div>
            <p className={styles.disclaimer}>這裡是參考試算；請自行確認輸入資料，未填入的費用不會包含在計算內。</p>
          </section>
        ) : view === "ledger" ? (
          <section className={styles.detail}><button type="button" onClick={() => moveView("home")} className={styles.back}>‹ 返回工具首頁</button><DailyLedger /></section>
        ) : (
          <section className={styles.detail}>
            <button type="button" onClick={() => moveView("home")} className={styles.back}>‹ 返回工具首頁</button>
            <h1>使用說明</h1>
            <ol className={styles.steps}><li>選擇工具分類與試算功能。</li><li>輸入要計算的金額與資料。</li><li>確認即時試算結果，再儲存或下載 XLS 相容 CSV／JPG。</li><li>每日記帳獨立儲存於本機；請定期匯出備份。</li></ol>
            <h2>官方資源</h2><div className={styles.official}>{ACCOUNTING_RESOURCES.map(r => <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer">{r.name} · {r.note} ↗</a>)}</div>
            <h2>常見問題</h2><QaAccordion items={ACCOUNTING_FAQ} />
            <p className={styles.disclaimer}>所有試算僅供參考。正式開票、稅務申報及勞健保費用請依主管機關規定辦理。</p>
          </section>
        )}
      </div>
    </div>
  );
}
