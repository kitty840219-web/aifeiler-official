import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat, mkdir } from "node:fs/promises";
import { resolve, join, extname } from "node:path";
import { chromium } from "playwright";

const root=resolve("out");
const mime={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".woff2":"font/woff2",".txt":"text/plain; charset=utf-8",".json":"application/json"};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    let file=resolve(root,"."+path);
    if(!file.startsWith(root))throw Error("outside root");
    if((await stat(file)).isDirectory())file=join(file,"index.html");
    res.writeHead(200,{"content-type":mime[extname(file)]||"application/octet-stream"});res.end(await readFile(file));
  }catch{res.writeHead(404);res.end("Not found");}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/accounting/";
await mkdir("accounting-screenshots",{recursive:true});
let b;
try{
  b=await chromium.launch({headless:true});
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,acceptDownloads:true,reducedMotion:"reduce"});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  // Tests use a synthetic response only to exercise UI and error state without using live AI or private data.
  let requestCount=0,fail=false;
  await p.route("https://claude.kitty840219.workers.dev/**", async route=>{
    if(route.request().method()==="OPTIONS")return route.fulfill({status:204,headers:{"access-control-allow-origin":"*","access-control-allow-headers":"content-type"}});
    requestCount++;
    const body=route.request().postDataJSON();
    assert.deepEqual(Object.keys(body).sort(),["question","type"]);assert.equal(body.type,"accounting_qa");
    if(fail)return route.fulfill({status:403,headers:{"access-control-allow-origin":"*"},json:{error:"測試：AI 連線失敗"}});
    return route.fulfill({status:200,headers:{"access-control-allow-origin":"*"},json:{answer:"測試回答：預估利潤為600元。",suggestedTool:"利潤小幫手",suggestedResource:"財政部稅務入口網"}});
  });
  const back=()=>p.getByRole("button",{name:"‹ 返回工具首頁"}).click();
  const width=async()=>assert.equal(await p.locator("[data-accounting-root]").evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  await p.goto(url);
  await p.getByRole("heading",{name:"會計小幫手"}).waitFor();
  const mascot=p.getByAltText(/艾飛樂原創角色小艾/);await mascot.waitFor();
  await p.waitForFunction(()=>{const i=document.querySelector('img[alt^="艾飛樂原創角色小艾"]');return i&&i.complete&&i.naturalWidth>0;});
  await width();
  assert.equal(await p.getByRole("heading",{name:"會計小幫手"}).evaluate(el=>getComputedStyle(el).textAlign),"center");
  assert.equal(await p.getByRole("button",{name:/接案與報價/}).evaluate(el=>getComputedStyle(el).textAlign),"center");
  assert.equal(await p.locator('nav[aria-label="浮動快捷連結"]').isVisible(),false);
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({path:"accounting-screenshots/mobile-home.png",fullPage:true});
  await p.screenshot({path:"accounting-screenshots/mobile-home-viewport.png"});
  await p.getByRole("button",{name:/接案與報價/}).click();await p.getByRole("heading",{name:"利潤試算"}).waitFor();
  await p.getByText("NT$ 6,500",{exact:true}).waitFor();await p.getByLabel("接案收入").fill("12000");await p.getByText("NT$ 8,500",{exact:true}).waitFor();
  await p.getByRole("button",{name:"立即試算"}).click();await p.getByRole("button",{name:"儲存這筆試算"}).click();await p.getByRole("status").filter({hasText:"已加入"}).waitFor();
  let dl=p.waitForEvent("download");await p.getByRole("button",{name:/下載 Excel/}).click();assert.ok((await dl).suggestedFilename().endsWith(".csv"));
  dl=p.waitForEvent("download");await p.getByRole("button",{name:/下載 JPG/}).click();assert.ok((await dl).suggestedFilename().endsWith(".jpg"));
  await width();await p.screenshot({path:"accounting-screenshots/mobile-project.png",fullPage:true});
  for(const label of ["分潤試算","成本試算"]){await p.getByRole("button",{name:label,exact:true}).click();await p.getByRole("heading",{name:label,exact:true}).waitFor();}
  await back();await p.getByRole("button",{name:/商品與廣告/}).click();await p.getByText("NT$ 80",{exact:true}).waitFor();await p.getByLabel("商品件數").fill("20");await p.getByText("NT$ 120",{exact:true}).waitFor();
  await width();await p.screenshot({path:"accounting-screenshots/mobile-product.png",fullPage:true});
  await back();await p.getByRole("button",{name:/發票與稅務/}).click();await p.getByText("NT$ 1,050",{exact:true}).waitFor();await p.getByText(/此處不會開立正式發票/).waitFor();
  await width();await p.screenshot({path:"accounting-screenshots/mobile-tax.png",fullPage:true});
  for(const label of ["營業稅試算","租金扣繳"]){await p.getByRole("button",{name:label,exact:true}).click();await p.getByRole("heading",{name:label,exact:true}).waitFor();}
  await back();await p.getByRole("button",{name:/薪資與設立/}).click();await p.getByText("NT$ 33,800",{exact:true}).waitFor();
  await width();await p.screenshot({path:"accounting-screenshots/mobile-payroll.png",fullPage:true});
  for(const label of ["勞健保試算","公司設立"]){await p.getByRole("button",{name:label,exact:true}).click();await p.getByRole("heading",{name:label,exact:true}).waitFor();}
  await back();await p.getByRole("button",{name:/每日記帳/}).click();await p.getByRole("heading",{name:"每日記帳"}).waitFor();
  await p.getByRole("button",{name:"收入",exact:true}).click();await p.getByLabel("金額（NT$）").fill("100.25");await p.getByLabel("分類",{exact:true}).fill("測試收入");await p.getByRole("button",{name:"儲存這筆紀錄"}).click();
  await p.getByText("NT$ 100.25",{exact:true}).first().waitFor();
  await p.getByRole("button",{name:"編輯",exact:true}).click();await p.getByLabel("金額（NT$）").fill("200.50");await p.getByRole("button",{name:"更新這筆紀錄"}).click();await p.getByText("NT$ 200.5",{exact:true}).first().waitFor();
  await p.reload();await p.getByRole("button",{name:/每日記帳/}).click();await p.getByText("測試收入",{exact:true}).waitFor();
  dl=p.waitForEvent("download");await p.getByRole("button",{name:/下載全帳本/}).click();assert.ok((await dl).suggestedFilename().includes("backup"));
  await width();await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:"accounting-screenshots/mobile-ledger.png",fullPage:true});assert.equal(requestCount,0);
  await p.getByRole("button",{name:"刪除",exact:true}).click();await p.getByRole("button",{name:"取消",exact:true}).click();await p.getByText("測試收入",{exact:true}).waitFor();
  await p.getByRole("button",{name:"刪除",exact:true}).click();await p.getByRole("button",{name:"確認刪除"}).click();await p.getByText("這個日期尚無記帳紀錄。").waitFor();
  await back();await p.getByLabel("輸入會計問題").fill("合成測試問題");await p.getByRole("button",{name:"送出",exact:true}).click();await p.getByText("測試回答：預估利潤為600元。").waitFor();await p.getByRole("button",{name:/開啟利潤試算工具/}).click();await p.getByRole("heading",{name:"利潤試算"}).waitFor();
  await back();fail=true;await p.getByLabel("輸入會計問題").fill("測試錯誤");await p.getByRole("button",{name:"送出",exact:true}).click();await p.getByRole("alert").filter({hasText:"測試：AI 連線失敗"}).waitFor();
  assert.equal(requestCount,2);assert.deepEqual(errors,[]);
  const d=await b.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1});
  await d.goto(url);await d.getByRole("heading",{name:"會計小幫手"}).waitFor();await d.screenshot({path:"accounting-screenshots/desktop-home.png",fullPage:true});
  assert.equal(await d.locator("[data-accounting-root]").evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  console.log("Accounting mobile/desktop smoke, all 9 tools, ledger storage/edit/delete/export, existing historical export, synthetic AI/error handling passed");
}finally{await b?.close();server.close();}
