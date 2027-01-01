"""Parse public, unauthenticated bank HTML only; factual numerical fields, no page copying.
Bank terms/source review dated 2027-01-02:
HwaTai robots empty (HTTP200); ordinary public rate page accessible, privacy policy:
https://www.hwataibank.com.tw/public/privacy-2/
Entie robots404; ordinary public accessibility rate page accessible.
FEIB robots404; public rate and cash pages accessible; copyright restrictions refer to
copyright-protected content (https://www.feib.com.tw/detail?id=311). Extract only
numeric facts, not design/wording. Never request login/verification or retry blocks.
"""
import html, re, math
from datetime import datetime
from zoneinfo import ZoneInfo
TZ=ZoneInfo("Asia/Taipei")
HWA="https://www.hwataibank.com.tw/personal/rate01-01/"
ENTIE="https://aebanking.entiebank.com.tw/AccessibleWebBank/exchangeRate"
FEIB="https://ebank.feib.com.tw/APPMBK/FinancialInfo/exchangeRate"
FEIB_CASH=FEIB+"?rateType=cash"
KEYS=("cashBuy","cashSell","spotBuy","spotSell")
CODES=set("USD HKD GBP AUD CAD SGD CHF JPY ZAR SEK NZD THB PHP IDR EUR KRW VND MYR CNY".split())
def text(s):return " ".join(html.unescape(re.sub(r"<[^>]+>"," ",s)).split())
def timestamp(s,label):
    m=re.search(label+r"\s*[：:]\s*(\d{4})[/-](\d{1,2})[/-](\d{1,2})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?",text(s))
    if not m:raise ValueError("bank timestamp missing")
    y,mon,d,h,mi,sec=m.groups()
    return datetime(*map(int,(y,mon,d,h,mi,sec or 0)),tzinfo=TZ).isoformat(timespec="seconds")
def table(s,pattern,headers):
    matches=[t for t in re.findall(r"<table\b[^>]*>.*?</table>",s,re.S|re.I) if re.search(pattern,t,re.I)]
    if len(matches)!=1:raise ValueError("bank table not uniquely identified")
    t=matches[0]; heading=" ".join(text(x) for x in re.findall(r"<th\b[^>]*>(.*?)</th>",t,re.S|re.I))
    if not all(h in heading for h in headers):raise ValueError("bank column labels changed")
    return t
def num(x):
    if x in ("","-","--","－","—"):return None
    if not re.fullmatch(r"\d+(?:\.\d+)?",x):raise ValueError("invalid rate cell")
    v=float(x)
    if not math.isfinite(v) or v<=0:raise ValueError("invalid rate")
    return v
def rows(t,n):
    out={}
    for tr in re.findall(r"<tr\b[^>]*>.*?</tr>",t,re.S|re.I):
        c=[text(x) for x in re.findall(r"<td\b[^>]*>(.*?)</td>",tr,re.S|re.I)]
        if not c:continue
        m=re.search(r"([A-Z]{3})(?:\]|\))?$",c[0])
        if not m or m.group(1) not in CODES:raise ValueError("unexpected currency row")
        code=m.group(1)
        if code in out or len(c)!=n:raise ValueError("duplicate or unexpected row")
        out[code]=c[1:]
    if len(out)<10 or not {"JPY","USD","EUR"}.issubset(out):raise ValueError("incomplete rate table")
    return out
def validate(rates):
    for r in rates.values():
        if set(r)!=set(KEYS):raise ValueError("missing key")
        for m in ("spot","cash"):
            b,s=r[m+"Buy"],r[m+"Sell"]
            if (b is None)!=(s is None) or (b is not None and b>s):raise ValueError("inconsistent spread")
    if not all(rates["JPY"][k] for k in KEYS):raise ValueError("JPY fields missing")
    return rates
def four(s,pattern,headers,label):
    rates={}
    for code,cells in rows(table(s,pattern,headers),5).items():
        spot_b,spot_s,cash_b,cash_s=map(num,cells)
        rates[code]={"spotBuy":spot_b,"spotSell":spot_s,"cashBuy":cash_b,"cashSell":cash_s}
    t=timestamp(s,label)
    return t,validate(rates),{"spot":t,"cash":t}
def hwa_parse(s):return four(s,r'aria-label="外匯匯率表格"',("即時匯率","現金匯率","買入","賣出"),"資料讀取時間")
def entie_parse(s):return four(s,r'class="tds"',("幣別","買入","賣出","買入 (現鈔)","賣出 (現鈔)"),"更新日期時間")
def feib_parse(spot,cash):
    a=rows(table(spot,r"Spot Rate_Buying",("即期買入","即期賣出")),4)
    b=rows(table(cash,r"現鈔買入",("現鈔買入","現鈔賣出")),3)
    if set(a)!=set(b):raise ValueError("cash/spot currency sets differ")
    rates={}
    for code,c in a.items():
        spot_b,spot_s=map(num,c[:2]);cash_b,cash_s=map(num,b[code])
        rates[code]={"spotBuy":spot_b,"spotSell":spot_s,"cashBuy":cash_b,"cashSell":cash_s}
    times={"spot":timestamp(spot,r"查詢時間\s*\(Quoted Date\)"),"cash":timestamp(cash,r"查詢時間\s*\(Quoted Date\)")}
    if abs((datetime.fromisoformat(times["spot"])-datetime.fromisoformat(times["cash"])).total_seconds())>180:
        raise ValueError("cash/spot query times too far apart")
    return min(times.values()),validate(rates),times
