'use strict';
window.AccountingExports=(()=>{
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
const utf=new TextEncoder();const bytes=s=>utf.encode(s);
function joinBytes(list){const n=list.reduce((s,x)=>s+x.length,0),out=new Uint8Array(n);let p=0;for(const x of list){out.set(x,p);p+=x.length}return out}
function pdfFromCanvas(input){
 const pages=Array.isArray(input)?input:[input],parts=[bytes('%PDF-1.4\n% AIFEILER\n')],pos=[0];let offset=parts[0].length;
 const add=(n,payload)=>{pos[n]=offset;const block=joinBytes([bytes(n+' 0 obj\n'),payload,bytes('\nendobj\n')]);parts.push(block);offset+=block.length};
 add(1,bytes('<< /Type /Catalog /Pages 2 0 R >>'));
 add(2,bytes('<< /Type /Pages /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+pages.length+' >>'));
 pages.forEach((canvas,i)=>{
  const page=3+i*3,img=page+1,stream=page+2;
  const data=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.92).split(',')[1]),c=>c.charCodeAt(0));
  add(page,bytes('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+img+' 0 R >> >> /Contents '+stream+' 0 R >>'));
  add(img,joinBytes([bytes('<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n'),data,bytes('\nendstream')]));
  const cmd=bytes('q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n');add(stream,joinBytes([bytes('<< /Length '+cmd.length+' >>\nstream\n'),cmd,bytes('endstream')]));
 });
 const xref=offset,size=3+3*pages.length;
 parts.push(bytes('xref\n0 '+size+'\n0000000000 65535 f \n'+pos.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+size+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF'));
 return new Blob(parts,{type:'application/pdf'});
}
function crc32(a){let c=0xffffffff;for(const x of a){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
const xml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');
function zip(files){let local=[],central=[],offset=0;for(const [name,data] of Object.entries(files)){let n=bytes(name),b=bytes(data),crc=crc32(b);let h=new Uint8Array(30),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,2048,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);let ch=new Uint8Array(46),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,2048,true);cv.setUint32(16,crc,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);local.push(h,n,b);central.push(ch,n);offset+=h.length+n.length+b.length}let end=new Uint8Array(22),v=new DataView(end.buffer),cs=central.reduce((s,a)=>s+a.length,0);v.setUint32(0,0x06054b50,true);v.setUint16(8,Object.keys(files).length,true);v.setUint16(10,Object.keys(files).length,true);v.setUint32(12,cs,true);v.setUint32(16,offset,true);return new Blob([...local,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
/* True OOXML workbook: typed values, original green header bands, bordered cells and
   editable separate worksheet sections. No external XLSX library or network calls. */
const xlsxNS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const relNS='http://schemas.openxmlformats.org/package/2006/relationships';
const officeRel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const xmlDecl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function colName(n){let s='';for(n++;n>0;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
const xr=(cells,style=0,height=0)=>({cells,style,height});
function worksheetXml(sheet){
 const rows=sheet.rows,cols=sheet.widths,maxCols=Math.max(...rows.map(r=>r.cells.length),cols.length,1);
 return xmlDecl+'<worksheet xmlns="'+xlsxNS+'"><dimension ref="A1:'+colName(maxCols-1)+rows.length+'"/><sheetViews><sheetView workbookViewId="0" showGridLines="1"/></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>'+cols.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'"'+(r.height?' ht="'+r.height+'" customHeight="1"':'')+'>'+r.cells.map((v,j)=>{
  const s=Array.isArray(r.style)?r.style[j]??0:r.style;const addr=colName(j)+(i+1);
  if(v&&typeof v==='object'&&typeof v.formula==='string'&&Number.isFinite(v.value))return '<c r="'+addr+'" s="'+s+'"><f>'+xml(v.formula)+'</f><v>'+v.value+'</v></c>';
  return typeof v==='number'&&Number.isFinite(v)?'<c r="'+addr+'" s="'+s+'"><v>'+v+'</v></c>':'<c r="'+addr+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>'
 }).join('')+'</row>').join('')+'</sheetData>'+(sheet.filter?'<autoFilter ref="'+sheet.filter+'"/>':'')+(sheet.merges?.length?'<mergeCells count="'+sheet.merges.length+'">'+sheet.merges.map(ref=>'<mergeCell ref="'+ref+'"/>').join('')+'</mergeCells>':'')+'<pageMargins left="0.3" right="0.3" top="0.45" bottom="0.45" header="0.2" footer="0.2"/></worksheet>';
}
function workbookXlsx(sheets,name){
 const styles=xmlDecl+'<styleSheet xmlns="'+xlsxNS+'"><fonts count="4"><font><sz val="11"/><name val="Calibri"/><color rgb="FF233C4C"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF174B34"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF914B30"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF216745"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9E8DC"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF2E9"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFCCD9DE"/></left><right style="thin"><color rgb="FFCCD9DE"/></right><top style="thin"><color rgb="FFCCD9DE"/></top><bottom style="thin"><color rgb="FFCCD9DE"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="4" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf><xf numFmtId="4" fontId="2" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const files={'[Content_Types].xml':xmlDecl+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>','_rels/.rels':xmlDecl+'<Relationships xmlns="'+relNS+'"><Relationship Id="rId1" Type="'+officeRel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':xmlDecl+'<workbook xmlns="'+xlsxNS+'" xmlns:r="'+officeRel+'"><bookViews><workbookView/></bookViews><sheets>'+sheets.map((s,i)=>'<sheet name="'+xml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>','xl/_rels/workbook.xml.rels':xmlDecl+'<Relationships xmlns="'+relNS+'">'+sheets.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+officeRel+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="'+officeRel+'/styles" Target="styles.xml"/></Relationships>','xl/styles.xml':styles};
 sheets.forEach((s,i)=>files['xl/worksheets/sheet'+(i+1)+'.xml']=worksheetXml(s));
 download(zip(files),name+'.xlsx');
}
function xlsx(rows,name){workbookXlsx([{name:'AIFEILER DEMO',widths:Array.from({length:Math.max(...rows.map(r=>r.length))},(_,i)=>i===0?36:24),rows:rows.map((row,i)=>xr(row,i===0?1:0,28)),filter:'A1:'+colName(rows[0].length-1)+rows.length}],name)}

function csv(rows,name){const quote=v=>{let s=String(v??'');if(typeof v==='string'&&/^[=+@\-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};download(new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),name+'.csv')}
function pdf(rows,name,title){
 const canvases=[],W=1240,H=1754,L=60,R=1180,limited=1610;let ctx,y;
 const cols=Math.max(1,...rows.map(x=>x.length)),weights=cols===2?[.60,.40]:Array(cols).fill(1/cols),cw=weights.map(w=>Math.round((R-L)*w));
 const font=(sz,bold=false)=>ctx.font=(bold?'700 ':'400 ')+sz+'px "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",Arial,sans-serif';
 function lines(v,w,sz,b=false){font(sz,b);let out=[];for(const t of String(v??'').split(/\r?\n/)){let l='';for(const c of t){if(l&&ctx.measureText(l+c).width>w){out.push(l);l=c}else l+=c}out.push(l)}return out}
 function text(v,x,yy,w,sz,b=false,color='#193b45'){ctx.fillStyle=color;const l=lines(v,w,sz,b);l.forEach((t,i)=>ctx.fillText(t,x,yy+sz+i*(sz+6)));return l.length*(sz+6)}
 function start(){const can=document.createElement('canvas');can.width=W;can.height=H;canvases.push(can);ctx=can.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);text('AIFEILER / ENTERPRISE SOLUTIONS',L,40,R-L,23,true,'#377870');ctx.fillStyle='#133a46';ctx.fillRect(L,90,R-L,100);text(title,L+24,113,R-L-48,38,true,'#ffffff');text('DEMO ONLY ｜ 作品設計示範・非實際帳務／稅務或人資申報文件',L,211,R-L,19,true,'#926031');y=258}
 function row(data,head=false,allowNew=true){let siz=head?20:cols>6?17:21;let h=Math.max(...Array.from({length:cols},(_,i)=>lines(data[i]??'',cw[i]-20,siz,head).length*(siz+6)))+20;if(allowNew&&y+h>limited){start();if(rows.length&&data!==rows[0])row(rows[0],true,false)}let x=L;for(let i=0;i<cols;i++){ctx.fillStyle=head?'#e7efec':'#fff';ctx.fillRect(x,y,cw[i],h);ctx.strokeStyle='#c6d5d7';ctx.lineWidth=1.5;ctx.strokeRect(x,y,cw[i],h);text(data[i]??'',x+10,y+8,cw[i]-20,siz,head);x+=cw[i]}y+=h}
 start();rows.forEach((r,i)=>row(r,i===0));canvases.forEach((c,i)=>{ctx=c.getContext('2d');text('艾飛樂｜虛構資料 · 文件示範版 · '+(i+1)+' / '+canvases.length,L,1670,R-L,18,false,'#526e75')});download(pdfFromCanvas(canvases),name+'.pdf')
}
return {csv,xlsx,pdf};
})();
