export type LedgerKind = "income" | "expense";
export type LedgerEntry = {id: string; date: string; kind: LedgerKind; cents: number; category: string; note: string; createdAt: number };
const KEY = "aifeiler.accounting.daily-ledger.v1";

export function localTaipeiDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {timeZone:"Asia/Taipei", year:"numeric", month:"2-digit",day:"2-digit"}).formatToParts(now);
  return ["year","month","day"].map(k=>parts.find(p=>p.type===k)!.value).join("-");
}
export function parseLedgerAmount(value: string): number | null {
  const text = value.trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const cents = Math.round(Number(text) * 100);
  return Number.isSafeInteger(cents) && cents > 0 && cents <= 99999999900 ? cents : null;
}
function isEntry(value: unknown): value is LedgerEntry {
  if (!value || typeof value !== "object") return false;
  const v = value as LedgerEntry;
  return typeof v.id === "string" && typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date)
    && (v.kind === "income" || v.kind === "expense") && Number.isSafeInteger(v.cents) && v.cents > 0 && v.cents <= 99999999900
    && typeof v.category === "string" && typeof v.note === "string" && Number.isFinite(v.createdAt);
}
export function readLedger(storage: Pick<Storage, "getItem"> = localStorage): LedgerEntry[] {
  const raw = storage.getItem(KEY);
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || !parsed.every(isEntry)) throw new Error("Invalid stored ledger");
  return parsed;
}
export function writeLedger(entries: LedgerEntry[], storage: Pick<Storage,"setItem"> = localStorage) {
  if (!entries.every(isEntry)) throw new Error("Invalid ledger entries");
  storage.setItem(KEY, JSON.stringify(entries));
}
export function ledgerTotals(entries: LedgerEntry[]) {
  const income = entries.filter(e => e.kind === "income").reduce((sum,e)=>sum+e.cents,0);
  const expense = entries.filter(e => e.kind === "expense").reduce((sum,e)=>sum+e.cents,0);
  return {income,expense,balance:income-expense};
}
// Escape spreadsheet formulas in user-entered category and note fields.
function csvText(value: string) {
  const safe = /^[\s]*[=+\-@]/.test(value) || /^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replace(/"/g, '""') + '"';
}
export function ledgerCsv(entries: LedgerEntry[]) {
  return "\uFEFF日期,類型,金額（NT$）,分類,備註\r\n" + entries.map(e => [csvText(e.date), csvText(e.kind === "income" ? "收入" : "支出"), (e.cents / 100).toFixed(2), csvText(e.category), csvText(e.note)].join(",")).join("\r\n");
}
export function exportLedgerCsv(entries: LedgerEntry[], slug: string) {
  const blob = new Blob([ledgerCsv(entries)], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "daily-ledger-" + slug.replace(/[^a-zA-Z0-9-]/g, "") + ".csv";
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
