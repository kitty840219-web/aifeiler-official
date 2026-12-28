"use client";

import { useEffect, useState } from "react";
import styles from "./Accounting.module.css";
import { type LedgerEntry, type LedgerKind, ledgerTotals, parseLedgerAmount, readLedger, writeLedger, exportLedgerCsv, localTaipeiDate } from "@/lib/accounting/ledger";

const MONEY = (cents: number) => "NT$ " + (cents / 100).toLocaleString("zh-TW", { maximumFractionDigits: 2 });

export default function DailyLedger() {
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [date, setDate] = useState(localTaipeiDate);
  const [filter, setFilter] = useState(localTaipeiDate);
  const [kind, setKind] = useState<LedgerKind>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [storageError, setStorageError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try { setEntries(readLedger()); }
      catch { setStorageError("本機帳本無法讀取。為避免覆蓋既有資料，暫時不接受儲存。"); }
      setReady(true);
    });
  }, []);

  const visible = entries.filter(e => !filter || e.date === filter).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  const totals = ledgerTotals(visible);

  function persist(next: LedgerEntry[], success: string) {
    try { writeLedger(next); setEntries(next); setMessage(success); }
    catch { setStorageError("無法寫入瀏覽器儲存空間。這次變更未完成，原紀錄保留；請先備份。"); return false; }
    return true;
  }

  function clearForm() {
    setAmount(""); setCategory(""); setNote(""); setEditingId(null); setDeleteId(null);
  }

  function save() {
    const cents = parseLedgerAmount(amount);
    if (!ready || storageError) return;
    if (cents === null || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !category.trim()) {
      setMessage("請輸入日期、有效大於零的金額與分類。"); return;
    }
    const old = entries.find(e => e.id === editingId);
    if (editingId && !old) { setMessage("找不到原紀錄，請重新選擇。"); return; }
    const entry: LedgerEntry = { id: old?.id ?? crypto.randomUUID(), date, kind, cents, category: category.trim(), note: note.trim(), createdAt: old?.createdAt ?? Date.now() };
    const next = old ? entries.map(e => e.id === old.id ? entry : e) : [...entries, entry];
    if (persist(next, old ? "已更新這筆紀錄。" : "已儲存這筆紀錄。")) { setFilter(date); clearForm(); }
  }

  function edit(entry: LedgerEntry) {
    setEditingId(entry.id); setDeleteId(null); setDate(entry.date); setKind(entry.kind); setAmount(String(entry.cents / 100)); setCategory(entry.category); setNote(entry.note); setMessage("正在編輯原紀錄。");
    document.getElementById("daily-ledger-form")?.scrollIntoView({block:"nearest"});
  }

  function remove(id: string) {
    if (persist(entries.filter(e => e.id !== id), "已刪除所選紀錄。")) {
      setDeleteId(null); if (editingId === id) clearForm();
    }
  }

  return (
    <>
      <header className={styles.categoryHeader} data-tone="ledger"><p>05 / 工具百寶箱</p><h1>每日記帳</h1><p>把每一筆收入與支出記下來，整理自己的日常帳務。</p></header>
      <div className={styles.privacyBox}>這個帳本只存在你現在使用的瀏覽器，不會同步到其他裝置、AI 助手或工作平台後台；共用裝置上的其他使用者可能看得到。清除瀏覽器資料可能造成遺失，請定期匯出備份。</div>
      {storageError && <p className={styles.error} role="alert">{storageError}</p>}
      <form id="daily-ledger-form" className={styles.ledgerForm} onSubmit={e => {e.preventDefault(); save();}}>
        <h2>{editingId ? "編輯交易" : "新增交易"}</h2>
        <label>日期<input type="date" value={date} required onChange={e => setDate(e.target.value)} /></label>
        <div role="group" aria-label="收支類型" className={styles.tabs}>
          <button type="button" aria-pressed={kind === "income"} onClick={() => setKind("income")}>收入</button>
          <button type="button" aria-pressed={kind === "expense"} onClick={() => setKind("expense")}>支出</button>
        </div>
        <label>金額（NT$）<input type="number" inputMode="decimal" min="0.01" max="999999999" step="0.01" value={amount} required placeholder="0.00" onChange={e => setAmount(e.target.value)} /></label>
        <label>分類<input value={category} maxLength={60} required placeholder="例如：接案、材料、交通" list="ledger-categories" onChange={e => setCategory(e.target.value)} /><datalist id="ledger-categories">{["接案","商品銷售","材料","廣告","交通","餐飲","租金","工具訂閱","其他"].map(x=><option key={x} value={x} />)}</datalist></label>
        <label>備註（選填）<textarea rows={2} value={note} maxLength={300} placeholder="不必輸入個人身分或付款資訊" onChange={e => setNote(e.target.value)} /></label>
        <button type="submit" disabled={!ready || !!storageError} className={styles.primary}>{editingId ? "更新這筆紀錄" : "儲存這筆紀錄"}</button>
        {editingId && <button type="button" onClick={clearForm} className={styles.secondary}>取消編輯</button>}
        {message && <p role="status" className={styles.savedNotice}>{message}</p>}
      </form>
      <section className={styles.ledgerResults} aria-label="記帳明細">
        <div className={styles.headingRow}><h2>收支總覽</h2><button type="button" onClick={() => setFilter(localTaipeiDate())}>今天</button></div>
        <label>依日期篩選<input aria-label="篩選日期" type="date" value={filter} onChange={e => setFilter(e.target.value)} /></label>
        <button type="button" className={styles.textButton} onClick={() => setFilter("")}>查看全部日期</button>
        <div className={styles.ledgerTotals}><div><small>收入</small><b>{MONEY(totals.income)}</b></div><div><small>支出</small><b>{MONEY(totals.expense)}</b></div><div><small>結餘</small><b>{MONEY(totals.balance)}</b></div></div>
        {visible.length === 0 ? <p className={styles.description}>這個日期尚無記帳紀錄。</p> : <ul className={styles.ledgerList}>{visible.map(e => <li key={e.id}><div><small>{e.date} · {e.kind === "income" ? "收入" : "支出"}</small><strong>{e.category}</strong>{e.note && <p>{e.note}</p>}</div><div><b>{e.kind === "expense" ? "−" : "+"}{MONEY(e.cents)}</b><div className={styles.ledgerActions}><button type="button" onClick={() => edit(e)}>編輯</button><button type="button" onClick={() => setDeleteId(e.id)} disabled={!!storageError}>刪除</button></div></div>{deleteId === e.id && <div className={styles.confirmDelete} role="alert"><p>確定刪除「{e.category}」這筆 {MONEY(e.cents)}？此動作無法復原。</p><button type="button" onClick={() => remove(e.id)}>確認刪除</button><button type="button" onClick={() => setDeleteId(null)}>取消</button></div>}</li>)}</ul>}
        <button type="button" className={styles.secondary} disabled={visible.length === 0} onClick={() => exportLedgerCsv(visible, filter || "all")}>下載目前記帳 CSV（Excel 可開啟）</button>
        <button type="button" className={styles.secondary} disabled={entries.length === 0} onClick={() => exportLedgerCsv(entries, "backup")}>下載全帳本 CSV 備份</button>
      </section>
    </>
  );
}
