"""Refresh licensed public route schedules. No fares, passenger data or reservations."""
import base64,csv,datetime,gzip,hashlib,io,json,re,sys,urllib.request,pathlib
from zoneinfo import ZoneInfo
from collections import Counter
ROOT=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
ROOT.mkdir(parents=True,exist_ok=True)
CODES={'CI','BR','JX','IT','B7','AE','DA'}
SOURCES={
 'caa':('https://www.caa.gov.tw/FileAtt.ashx?id=16679&lang=1','https://data.gov.tw/dataset/9973','民航局國際及兩岸定期班表'),
 'domestic':('https://www.caa.gov.tw/FileAtt.ashx?lang=1&id=16680','https://www.caa.gov.tw/Article.aspx?a=294&lang=1','民航局國內定期航線班機時刻表'),
 'tpe':('https://odp.taoyuan-airport.com/dataset/2022110903?format=csv','https://data.gov.tw/dataset/7869','桃園機場定期航班')}
today=datetime.datetime.now(ZoneInfo('Asia/Taipei')).date().isoformat()
def iso(s):return datetime.date.fromisoformat(s.replace('/','-')).isoformat()
def time(s):
 s=s.strip().replace(':','')
 if len(s)==4 and s.isdigit() and int(s[:2])<24 and int(s[2:])<60:return s[:2]+':'+s[2:]
 if len(s)==6 and s.isdigit() and int(s[:2])<24 and int(s[2:4])<60:return s[:2]+':'+s[2:4]
 raise ValueError(s)
def normalize(key,raw):
 txt=raw.decode('utf-8-sig'); rows=[]
 if key=='tpe':
  table=list(csv.reader(io.StringIO(txt))); expected=['班機性質','航空公司代碼','班次','預定時間','增減日','航班目的地','預定時間','航廈別','起飛或抵達的星期','有效起始日期','有效終止日期','備註']
  if table[0]!=expected:raise ValueError('Unexpected TPE schema')
  for r in table[1:]:
   if len(r)!=12:raise ValueError('Unexpected row')
   typ,code,num,dept,delta,arrival,arrv,terminal,week,start,end,remark=r
   if code not in CODES or arrival=='TPE' or iso(end)<today:continue
   # Aircraft type/direction may be blank in source. Do not assert seat availability, direct service, or return origin.
   if typ and ('貨' in typ or typ.upper() in {'C','CARGO'}):continue
   if not re.fullmatch('[A-Z]{3}',arrival) or not re.fullmatch('[0-9]{7}',week) or not re.fullmatch('[0-9A-Z]{1,6}',num):continue
   try: rows.append([code,code+num,'TPE',arrival,time(dept),time(arrv),iso(start),iso(end),week,delta,typ,''])
   except ValueError:continue
 else:
  table=csv.DictReader(io.StringIO(txt))
  expected={'Airline','FlightNumber','DepartureAirport','ArrivalAirport','DepartureDateTime','ArrivalDateTime','ScheduleStartDate','ScheduleEndDate','WeekDay','Flag'}
  if not expected.issubset(table.fieldnames or []):raise ValueError('Unexpected CAA schema')
  for r in table:
   if r['Airline'] not in CODES or r['Flag']!='A' or iso(r['ScheduleEndDate'])<today:continue
   dep,arr=r['DepartureAirport'],r['ArrivalAirport']
   if not all(re.fullmatch('[A-Z]{3}',v) for v in (dep,arr)) or not re.fullmatch('[0-9]{7}',r['WeekDay']):continue
   stops='・'.join(r.get('TransitAirport_'+str(i),'') for i in range(1,6) if r.get('TransitAirport_'+str(i)))
   try: rows.append([r['Airline'],r['FlightNumber'],dep,arr,time(r['DepartureDateTime']),time(r['ArrivalDateTime']),iso(r['ScheduleStartDate']),iso(r['ScheduleEndDate']),r['WeekDay'],'','',stops])
   except ValueError:continue
 rows=sorted(set(tuple(row) for row in rows)); assert len(rows)>100,'Too few future flights'; assert max(x[7] for x in rows)>=today,'No current schedule'
 return rows
for key,(url,source,label) in SOURCES.items():
 # Download through the official link; no login nor credentials.
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'AifeilerScheduleReader/1.0'}),timeout=40) as f:
  raw=f.read(10_000_001)
 retrieved_at=datetime.datetime.now(ZoneInfo('Asia/Taipei')).isoformat(timespec='seconds')
 if len(raw)>10_000_000:raise ValueError('oversized source')
 rows=normalize(key,raw); sha=hashlib.sha256(raw).hexdigest()
 file=ROOT/('schedule-'+key+'.json')
 # Same raw dataset: preserve original checked timestamp and avoid pointless deployment.
 if file.exists():
  try:
   old=json.loads(file.read_text())
   if old['sourceHash']==sha:
    if not old.get('retrievedAt'):
     old['retrievedAt']=retrieved_at;old['retrievedDate']=retrieved_at[:10];file.write_text(json.dumps(old,ensure_ascii=False,separators=(',',':'))+'\n');print(key,'unchanged, added verified retrieval timestamp',retrieved_at)
    else: print(key,'unchanged',len(rows))
    continue
  except (ValueError,KeyError):pass
 packed=base64.b64encode(gzip.compress(json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode(),mtime=0)).decode()
 meta={'version':1,'key':key,'source':source,'label':label,'license':'政府資料開放授權條款第1版','sourceHash':sha,'retrievedDate':retrieved_at[:10],'retrievedAt':retrieved_at,'start':min(x[6] for x in rows),'end':max(x[7] for x in rows),'count':len(rows),'encoding':'gzip-base64','data':packed}
 file.write_text(json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'\n')
 print(key,len(rows),meta['start'],meta['end'],file.stat().st_size)
