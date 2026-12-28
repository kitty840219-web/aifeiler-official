import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
const loadTs = async path => {
  const code = ts.transpileModule(readFileSync(path,"utf8"), {compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
  return import("data:text/javascript;base64,"+Buffer.from(code).toString("base64"));
};
const calc = await loadTs("lib/accounting/calculators.ts");
const ledger = await loadTs("lib/accounting/ledger.ts");

test("profit, cost, split and payroll keep real input calculations", () => {
  assert.deepEqual(calc.calcProfit(10000,3500,0,0,0),{platformFee:0,profit:6500,margin:65});
  assert.equal(calc.calcProfit(899,320,8,60,30).profit,417);
  assert.deepEqual(calc.calcCost([{label:"item",amount:2400}],3000),{total:2400,ratio:80});
  assert.equal(calc.calcSplit(1200,[{label:"A",percent:25},{label:"B",percent:75}]).results[1].amount,900);
  assert.deepEqual(calc.calcPayroll(35000,0,1200,0),{gross:35000,netPay:33800});
});
test("general VAT and invoice tax round-trip (not invoice issuance)", () => {
  assert.deepEqual(calc.calcInvoiceFromUntaxed(1000),{untaxed:1000,tax:50,taxIncluded:1050});
  assert.deepEqual(calc.calcInvoiceFromTaxIncluded(1050),{untaxed:1000,tax:50,taxIncluded:1050});
  assert.deepEqual(calc.calcBusinessTax(15000,2550),{payable:12450,refundable:0});
  assert.deepEqual(calc.calcBusinessTax(200,300),{payable:0,refundable:100});
});
test("labor, employment and health premium years and dependent cap", () => {
  const current = calc.calcLaborInsurance(32000,0,2026);
  const next = calc.calcLaborInsurance(32000,0,2027);
  assert.equal(current.laborEmployee,800); assert.equal(next.laborEmployee,832);
  assert.equal(current.laborEmployer,2800); assert.equal(next.laborEmployer,2912);
  assert.equal(current.pensionEmployer,1920);
  assert.equal(calc.calcLaborInsurance(32000,10,2027).healthEmployee,calc.calcLaborInsurance(32000,3,2027).healthEmployee);
});
test("rent withholding and supplementary premium thresholds, legitimate invoice exemption", () => {
  const small = calc.calcRentalWithholding(19999,"individual");
  assert.equal(small.withholding,0);assert.equal(small.supplementaryPremium,0);
  assert.deepEqual(calc.calcRentalWithholding(20000,"individual"),{withholding:0,supplementaryPremium:422,netPayment:19578,needsWithholding:true});
  assert.deepEqual(calc.calcRentalWithholding(25000,"individual"),{withholding:2500,supplementaryPremium:528,netPayment:21972,needsWithholding:true});
  assert.deepEqual(calc.calcRentalWithholding(25000,"company"),{withholding:0,supplementaryPremium:0,netPayment:25000,needsWithholding:false});
  assert.deepEqual(calc.calcRentalWithholding(25000,"companyNoInvoice"),{withholding:2500,supplementaryPremium:0,netPayment:22500,needsWithholding:true});
});
test("ledger stores cents, rejects invalid input, filters dates, protects spreadsheet text", () => {
  assert.equal(ledger.parseLedgerAmount("100.25"),10025);
  for(const x of ["","-1","12.123","Infinity","abc","9999999999"]) assert.equal(ledger.parseLedgerAmount(x),null);
  assert.equal(ledger.localTaipeiDate(new Date("2026-12-27T17:00:00Z")),"2026-12-28");
  const a={id:"a",date:"2026-12-28",kind:"income",cents:10025,category:"=1+1",note:'example,"quote"',createdAt:1};
  const b={id:"b",date:"2026-12-29",kind:"expense",cents:4025,category:"test expense",note:"",createdAt:2};
  let raw=null;const storage={getItem:()=>raw,setItem:(_,v)=>{raw=v}};
  assert.deepEqual(ledger.readLedger(storage),[]);ledger.writeLedger([a,b],storage);
  assert.deepEqual(ledger.readLedger(storage),[a,b]);assert.deepEqual(ledger.ledgerTotals([a,b]),{income:10025,expense:4025,balance:6000});
  assert.deepEqual(ledger.ledgerTotals([a,b].filter(e=>e.date==="2026-12-28")),{income:10025,expense:0,balance:10025});
  const csv=ledger.ledgerCsv([a]);assert.ok(csv.includes("\"'=1+1\""));assert.ok(csv.includes('example,""quote""'));
  ledger.writeLedger([{...a,cents:20000}],storage);assert.equal(ledger.readLedger(storage)[0].cents,20000);
  ledger.writeLedger([],storage);assert.deepEqual(ledger.readLedger(storage),[]);
  raw="unexpected";assert.throws(()=>ledger.readLedger(storage));
});
