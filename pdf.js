function examPDF(p,kind='paper'){
 const objs=[null,'',''],add=o=>objs.push(o)-1,hex=n=>n.toString(16).padStart(4,'0'),stream=(v,t='')=>'<< '+t+' /Length '+v.length+' >>\nstream\n'+v+'\nendstream',pg=[];
 const fonts=typefaces.map(({raw,glyphs,widths},idx)=>{
 let file=atob(raw),embed=add(stream(file,'/Length1 '+file.length)),name='DejaVuSans'+(idx?'-Bold':''),desc=add('<< /Type /FontDescriptor /FontName /'+name+' /Flags 32 /FontBBox [-1100 -500 2200 1400] /ItalicAngle 0 /Ascent 928 /Descent -236 /CapHeight 730 /StemV 90 /FontFile2 '+embed+' 0 R >>');
 let map=Object.entries(glyphs).map(([c,k])=>'<'+hex(k)+'> <'+hex(c.codePointAt(0))+'>'),body='';
 for(let i=0;i<map.length;i+=90){let chunk=map.slice(i,i+90);body+=chunk.length+' beginbfchar\n'+chunk.join('\n')+'\nendbfchar\n'}
 let un=add(stream('/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n'+body+'endcmap\nCMapName currentdict /CMap defineresource pop\nend end'));
 let child=add('<< /Type /Font /Subtype /CIDFontType2 /BaseFont /'+name+' /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor '+desc+' 0 R /CIDToGIDMap /Identity /W [0 ['+widths.join(' ')+']] >>');
 return add('<< /Type /Font /Subtype /Type0 /BaseFont /'+name+' /Encoding /Identity-H /DescendantFonts ['+child+' 0 R] /ToUnicode '+un+' 0 R >>')
 });
 const ink='.07 .14 .24',blue='.04 .29 .61',mid='.23 .32 .43',pale='.74 .8 .86',light='.94 .967 .99',white='1 1 1',N=p.items.length,pass=Math.ceil(N*.75),titles={paper:'QUESTION PAPER',key:'ANSWER KEY',sheet:'ANSWER SHEET'};
 let buf='',y=0;
 const width=(s,z,b=0)=>Array.from(String(s)).reduce((r,c)=>r+typefaces[b].widths[typefaces[b].glyphs[c]]*z/1000,0);
 function txt(x,y,str,z=10,b=0,color=ink,align=0,tilt=false){
 let s=String(str),w=width(s,z,b);if(!Number.isFinite(w))throw Error('Unsupported character in '+s);
 x-=w*align;if(!tilt&&(x<20||x+w>576||y>827||y<20))throw Error('Outside margin '+x+' '+y+' '+s);
 buf+='BT /F'+b+' '+z+' Tf '+color+' rg '+(tilt?'0.7071 0.7071 -0.7071 0.7071':'1 0 0 1')+' '+x.toFixed(2)+' '+(842-y).toFixed(2)+' Tm <'+Array.from(s,c=>hex(typefaces[b].glyphs[c])).join('')+'> Tj ET\n'
 }
 function wrap(s,max,z,b=0){let arr=[],a='';for(let v of s.split(/\s+/)){if(a&&width(a+' '+v,z,b)>max){arr.push(a);a=''}a+=(a?' ':'')+v}if(a)arr.push(a);return arr}
 const line=(x,y,X,Y,c=pale,w=.65)=>{buf+=c+' RG '+w+' w '+x+' '+(842-y)+' m '+X+' '+(842-Y)+' l S\n'},
 box=(x,y,w,h,c,fill=true)=>{buf+=c+(fill?' rg ':' RG 0.8 w ')+x+' '+(842-y-h)+' '+w+' '+h+' re '+(fill?'f':'S')+'\n'};
 function newPage(){
 buf='';let first=!pg.length;
 txt(114,631,'AviAura66',88,1,'.951 .961 .973',0,true);
 box(34,31,527,first?105:55,ink,false);box(34,31,527,3,blue);
 buf+=blue+' rg 45 778 m 56 796 l 62 796 l 51 778 l f 55 778 m 62 790 l 68 778 l 63 778 l 61 782 l 60 778 l f\n';
 txt(73,61,'AviAura66',11,1);txt(46,75,titles[kind],7.3,1,blue);
 let rows=wrap(p.title,264,11.6,1);rows.forEach((r,i)=>txt(301,61-(rows.length-1)*7+i*14,r,11.6,1,ink,.5));
 line(157,42,157,79);line(441,42,441,79);txt(452,53,'QUESTIONS',7,1,mid);txt(550,54,N,10,1,blue,1);
 txt(452,73,'TIME',7,1,mid);txt(550,74,duration(p.seconds),9,1,ink,1);
 if(first){line(34,88,561,88);txt(47,105,'CANDIDATE NAME',7.5,1,mid);line(47,124,324,124,mid);txt(342,105,'PAPER ID',7.5,1,mid);txt(342,123,p.code,10,1);txt(464,105,'DATE',7.5,1,mid);line(464,124,548,124,mid);
 txt(35,157,kind==='key'?'MARKING GUIDE':'EXAM CONDITIONS',9,1,blue);txt(560,157,p.level,9,1,blue,1);
 txt(35,174,kind==='key'?'Check the paper ID before marking. Award one point for each correct response.':'Choose one answer per question. Work independently. No notes or calculator.',10);
 txt(35,189,'No negative marking. Unanswered questions score zero. Target: '+pass+' correct out of '+N+' (75% minimum).',9.6);
 box(34,201,527,30,light);['Correct  ______','Errors  ______','Blank  ______','Score  ______ %'].forEach((s,i)=>txt(46+i*131,220,s,9,1));
 y=254
 }else y=108
 }
 function close(){pg.push(buf)}
 if(kind==='paper'){
 newPage();p.items.forEach(({i,order},j)=>{
 const q=bank[i],h=wrap(q[1],480,10.6,1),a=order.map(k=>wrap(q[k],456,10.4)),height=h.length*14.3+a.reduce((r,l)=>r+14*l.length+3,0)+21;
 if(y+height>797){close();newPage()}
 txt(36,y,String(j+1).padStart(2,'0')+'.',10,1,blue);
 h.forEach(t=>{txt(69,y,t,10.6,1);y+=14.3});y+=4;
 a.forEach((r,k)=>{txt(70,y,'ABC'[k]+'.',10,1,blue);r.forEach(t=>{txt(92,y,t,10.4);y+=14});y+=3});
 line(36,y-4,559,y-4);y+=17
 });close()
 }else{
 let start=0;while(start<N){newPage();let cols=N>84?5:4,spacing=cols===5?20:24,step=cols===5?106:133,count=Math.min(N-start,125),rowCount=Math.ceil(count/cols);
 for(let col=0;col<cols&&col*rowCount<count;col++){let x=35+col*step;box(x,y-10,step-6,20,light);txt(x+6,y+4,'NO.',8,1,blue);
 if(kind==='key'){txt(x+30,y+4,'KEY',8,1,blue);txt(x+60,y+4,'TOPIC',8,1,blue)}else for(let k=0;k<3;k++)txt(x+38+23*k,y+4,'ABC'[k],9,1,blue,.5);
 for(let row=0;row<rowCount;row++){let j=start+col*rowCount+row;if(j>=start+count)break;let Y=y+27+row*spacing,{i,order}=p.items[j];txt(x+6,Y,j+1,9,1);
 if(kind==='key'){txt(x+38,Y,'ABC'[order.indexOf(2)],11,1,blue,.5);txt(x+58,Y,bank[i][0],9)}else for(let k=0;k<3;k++)box(x+32+23*k,Y-10,12,12,mid,false);
 line(x,Y+7,x+step-6,Y+7)
 }}start+=count;close()}
 }
 let links=pg.map((v,j)=>{buf=v;line(34,800,561,800,mid);txt(34,816,'© AviAura66 · All rights reserved',7.6,0,mid);txt(297,816,'Page '+(j+1)+' / '+pg.length,8,1,ink,.5);txt(561,816,p.code+'  ·  Independent practice',7.6,0,mid,1);
 let content=add(stream(buf));return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F0 '+fonts[0]+' 0 R /F1 '+fonts[1]+' 0 R >> >> /Contents '+content+' 0 R >>')+' 0 R'});
 objs[1]='<< /Type /Catalog /Pages 2 0 R >>';objs[2]='<< /Type /Pages /Count '+pg.length+' /Kids ['+links.join(' ')+'] >>';
 let pdf='%PDF-1.5\n%ÿÿÿÿ\n',offsets='0000000000 65535 f \n';for(let j=1;j<objs.length;j++){offsets+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=j+' 0 obj\n'+objs[j]+'\nendobj\n'}
 pdf+='xref\n0 '+objs.length+'\n'+offsets+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n';return Uint8Array.from(pdf,c=>c.charCodeAt(0))
}
function downloadExam(kind){
 const bytes=examPDF(paper,kind),url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');
 a.href=url;a.download='AviAura66_'+paper.code+'_'+kind+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
