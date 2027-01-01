"""Refresh free publicly reusable bank prices, preserve last verified prices on errors.

Land Bank: official quoted rate page (government open-data declaration).
TBB: official closing rates only (free citation permitted, attributed).
Bank of Taiwan: manually verified public snapshot; automated endpoint returned
a verification challenge. Do not bypass or repeatedly request the blocked source.
"""
from datetime import datetime
from zoneinfo import ZoneInfo
from urllib.request import urlopen, Request
from urllib.error import HTTPError, URLError
import json, sys, re, html, pathlib, math, time
import travel_fx_extra as extra

TAIPEI=ZoneInfo("Asia/Taipei")
LAND="https://rate.landbank.com.tw/zh-TW/Foreign/"
TBB="https://www.tbb.com.tw/zh-tw/personal/deposits/inquiry/exchange-rate/current"
KEYS=("cashBuy","cashSell","spotBuy","spotSell")
CODES=set("USD HKD GBP AUD CAD SGD CHF JPY ZAR SEK NZD THB PHP IDR EUR KRW VND MYR CNY".split())

def now():
    return datetime.now(TAIPEI).isoformat(timespec="seconds")

def text(s):
    return " ".join(html.unescape(re.sub(r"<[^>]+>"," ",s)).split())

def date_from(s):
    m=re.search(r"(\d{4})[/-](\d{1,2})[/-](\d{1,2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?",s)
    if not m: raise ValueError("missing official quote time")
    y,mon,d,h,mi,sec=m.groups()
    return datetime(*map(int,(y,mon,d,h,mi,sec or 0)),tzinfo=TAIPEI).isoformat(timespec="seconds")

def num(x):
    if x in {"-","--","—",""}: return None
    if not re.fullmatch(r"\d+(?:\.\d+)?",x): raise ValueError("invalid rate field")
    n=float(x)
    if not math.isfinite(n) or n<=0: raise ValueError("invalid numeric rate")
    return n

def rows(table):
    for tr in re.findall(r"<tr\b[^>]*>.*?</tr>",table,re.S|re.I):
        yield [text(x) for x in re.findall(r"<td\b[^>]*>(.*?)</td>",tr,re.S|re.I)]

def ensure(rates):
    if len(rates)<10 or not {"JPY","USD","EUR"}.issubset(rates):
        raise ValueError("insufficient currency rows")
    for row in rates.values():
        if set(row)!=set(KEYS): raise ValueError("missing rate keys")
        for mode in ("cash","spot"):
            buy,sell=row[mode+"Buy"],row[mode+"Sell"]
            if buy is not None and sell is not None and buy>sell:
                raise ValueError("buy rate exceeds sell rate")
    if not all(rates["JPY"][k] for k in KEYS):
        raise ValueError("JPY quote fields missing")
    return rates

def code(s):
    m=re.search(r"\b([A-Z]{3})\b",s)
    return m.group(1) if m and m.group(1) in CODES else None

def land_parse(body):
    mt=re.search(r"更新時間\s*[：:]\s*(\d{4}/\d{1,2}/\d{1,2}\s+\d{1,2}:\d{2}(?::\d{2})?)",text(body))
    if not mt: raise ValueError("missing Land quote time")
    tables=re.findall(r"<table\b[^>]*>.*?</table>",body,re.S|re.I)
    table=next((t for t in tables if 'table_rate' in t and 'id="sight"' in t and 'id="cash"' in t),None)
    if not table or table.index('id="sight"')>table.index('id="cash"'): raise ValueError("Land schema changed")
    rates={}
    for r in rows(table):
        if not r: continue
        c=code(r[0])
        if not c: continue
        if len(r)!=6 or c in rates: raise ValueError("Land unexpected row")
        spot_b,spot_s,cash_b,cash_s=map(num,r[1:5])
        rates[c]=dict(spotBuy=spot_b,spotSell=spot_s,cashBuy=cash_b,cashSell=cash_s)
    return date_from(mt.group(1)),ensure(rates)

def tbb_parse(body):
    # The dynamic quote has a JS template, not public static numbers.
    # Use the clearly labelled closing section, never forward rates or USD small-amount variant.
    marks=list(re.finditer(r"收盤時間\s*[：:]\s*(?:<[^>]+>\s*)?(\d{4}/\d{1,2}/\d{1,2}\s+\d{1,2}:\d{2}(?::\d{2})?)",body))
    if len(marks)!=2: raise ValueError("TBB closing timestamps not found")
    dates=[date_from(m.group(1)) for m in marks]
    if dates[0]!=dates[1]: raise ValueError("TBB closing timestamps differ")
    # Titles in the public page place 即期 before 現鈔. Require closing table headers.
    rates={}
    counts=[]
    for mode,m in zip(("spot","cash"),marks):
        t=re.search(r"<table\b[^>]*>.*?</table>",body[m.end():],re.S|re.I)
        if not t: raise ValueError("TBB missing closing table")
        table=t.group()
        if "幣別" not in table or "買入" not in table or "賣出" not in table or "期別" in table:
            raise ValueError("TBB closing schema changed")
        count=0
        for r in rows(table):
            if not r: continue
            c=code(r[0])
            if not c or "小額" in r[0]: continue
            if len(r)!=3: raise ValueError("TBB unexpected row")
            row=rates.setdefault(c,{k:None for k in KEYS})
            if row[mode+"Buy"] is not None: raise ValueError("duplicate TBB currency")
            row[mode+"Buy"],row[mode+"Sell"]=map(num,r[1:3]); count+=1
        counts.append(count)
    if counts[0]<10 or counts[1]<4:raise ValueError("TBB closing rows changed")
    return dates[0],ensure(rates)

def fetch(url):
    req=Request(url,headers={"User-Agent":"Aifeiler travel reference rate display","Accept":"text/html"})
    with urlopen(req,timeout=40) as f:
        if f.status!=200: raise ValueError("official HTTP non-200")
        raw=f.read(2_000_001)
    if len(raw)>2_000_000:raise ValueError("oversized response")
    body=raw.decode("utf-8")
    if "Challenge Validation" in body or "verify you are human" in body.lower() or re.search(r"<title[^>]*>\s*(?:Block\.{0,3}|Access Denied)\s*</title>",body,re.I):
        raise ValueError("source verification challenge; no bypass")
    return body

def fetch_with_retry(url):
    # One controlled retry for ordinary transient transport errors only.
    # Verification or access-denied responses are never retried or bypassed.
    try:
        return fetch(url)
    except HTTPError as e:
        if e.code not in (502,503,504): raise
    except (ConnectionResetError, TimeoutError):
        pass
    except URLError as e:
        if not isinstance(e.reason,(ConnectionResetError,TimeoutError)): raise
    time.sleep(3)
    return fetch(url)

def run(path,require_success=False):
    data=json.loads(path.read_text(encoding="utf-8"))
    if data.get("version")!=1: raise ValueError("unexpected stored snapshot")
    providers={"land":lambda: land_parse(fetch_with_retry(LAND)), "tbb":lambda: tbb_parse(fetch_with_retry(TBB)),
        "hwa":lambda: extra.hwa_parse(fetch(extra.HWA)),
        "entie":lambda: extra.entie_parse(fetch(extra.ENTIE)),
        "feib":lambda: extra.feib_parse(fetch(extra.FEIB),fetch(extra.FEIB_CASH))}
    # Data-only branch migration: append only missing newly verified seed banks.
    # Do not overwrite fresher existing bank snapshots.
    seed=pathlib.Path(__file__).resolve().parents[1]/"public/travel-planner/data/fx-rates.json"
    if seed.exists():
        seed_data=json.loads(seed.read_text(encoding="utf-8"))
        present={b["id"] for b in data["banks"]}
        data["banks"].extend(b for b in seed_data["banks"] if b["id"] in {"hwa","entie","feib"} and b["id"] not in present)
    successes=0
    for b in data["banks"]:
        if b["id"] not in providers:continue
        if b.get("blocked"):continue
        try:
            result=providers[b["id"]](); fetched=now()
            quote,rates=result[:2]
            if datetime.fromisoformat(quote)>datetime.fromisoformat(fetched):raise ValueError("future quote time")
            if datetime.fromisoformat(quote)<datetime.fromisoformat(b["quoteAt"]):raise ValueError("older quote than stored")
            if len(result)>2:
                times=result[2]
                if any(datetime.fromisoformat(t)>datetime.fromisoformat(fetched) for t in times.values()):raise ValueError("future source time")
                if any(k in b.get("sourceTimes",{}) and datetime.fromisoformat(t)<datetime.fromisoformat(b["sourceTimes"][k]) for k,t in times.items()):raise ValueError("older source time")
                b["sourceTimes"]=times
            b.update(quoteAt=quote,retrievedAt=fetched,status="ok",rates=rates)
            b.pop("message",None)
            successes+=1
            print(b["id"],"OK",quote,len(rates),"retrieved",fetched)
        except Exception as e:
            # Preserve last successful timestamp, quote time and numbers.
            b.update(status="failed",message="官方來源本次無法確認，保留最近成功資料。")
            if b["id"] in {"hwa","entie","feib"} and ((isinstance(e,HTTPError) and e.code in (401,403,429)) or "verification challenge" in str(e)):
                b.update(blocked=True,message="官方來源要求驗證或限制自動存取，已停止自動擷取，保留最後成功資料。")
            print(b["id"],"FAILED; kept last verified snapshot",type(e).__name__,str(e)[:140])
    data["checkedAt"]=now()
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if require_success and successes!=len(providers):raise SystemExit("Not all automatic sources succeeded")

if __name__=="__main__":
    run(pathlib.Path(sys.argv[1]),"--require-success" in sys.argv[2:])
