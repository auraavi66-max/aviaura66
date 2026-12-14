let paper=null,run=null,activeExam=false;
function duration(sec){return [Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(v=>String(v).padStart(2,'0')).join(':')}
function makePaper(m=0,d=-1,n=25,standard=false){
 let seed=66600+125*m;
 function mix(arr){
 if(!standard)return shuffle(arr);
 const v=[...arr];for(let i=v.length-1;i>0;i--){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let j=Math.floor(seed/4294967296*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v
 }
 let group=m<0?visible():[m],pool=group.flatMap(j=>ids(j)).filter(i=>d<0||level(i)===d);
 let items=mix(pool).slice(0,n).map(i=>({i,order:mix([2,3,4])}));
 let title=m<0?'Mixed modules · '+track:codes[m]+' · '+modules[m],lev=standard?'Standard 125 · All levels':d<0?'All levels':tiers[d];
 let hash=2166136261;for(let c of JSON.stringify(items))hash=Math.imul(hash^c.charCodeAt(0),16777619);
 return {m,d,title,standard,level:lev,items,seconds:items.length*75,code:(m<0?'MIX':codes[m])+'-'+(hash>>>0).toString(16).toUpperCase().padStart(8,'0')}
}
function keepExam(){try{localStorage.aviauraExam9=JSON.stringify({paper,run})}catch{document.querySelector('#status').textContent='Exam progress is only available in this tab.'}}
try{let x=JSON.parse(localStorage.aviauraExam9);if(x&&x.paper?.items?.length){paper=x.paper;run=x.run}}catch{}
function exams(m){
 if(run){activeExam=true;return renderExam()}
 if(Number.isInteger(m)||!paper){paper=makePaper(Number.isInteger(m)?m:visible()[0]);keepExam()}
 let p=paper,N=p.items.length;
 show(`<div class="examHub"><div class="top"><h2>Exams</h2><small>17 MODULES · 2,125 MCQs</small></div>
 <p>Build a practice paper once. The online exam and all three PDFs use the same question numbers and answer order.</p>
 <div class="spread"><div class="shelf"><small>01　/　BUILD A PAPER</small>
 <label>Module<select id="em" onchange="setPaper('module')">${codes.map((_,i)=>i).sort((a,b)=>+codes[a].slice(1)-codes[b].slice(1)).map(j=>optionM(p.m,j)).join('')}<option value="-1" ${p.m===-1?'selected':''}>Mixed modules · ${track}</option></select></label>
 <label>Difficulty<select id="ed" onchange="setPaper('level')">${['All levels',...tiers].map((t,i)=>`<option value="${i-1}" ${p.d===i-1?'selected':''}>${t}</option>`).join('')}</select></label>
 <label>Questions<select id="en" onchange="setPaper('count')">${[5,10,18,20,25,40,50,75,100,125].filter(v=>p.m<0||p.d<0||v<=25).map(v=>`<option ${v===N?'selected':''}>${v}</option>`).join('')}</select></label>
 <div class="spec"><div>Time<b>${duration(p.seconds)}</b></div><div>Pass target<b>${Math.ceil(N*.75)} / ${N}</b></div></div><p>75 seconds per question. No negative marks. Review your choices before submitting. The timer continues if you leave the page.</p>
 <button class="on" onclick="beginExam()">Start timed exam →</button><button onclick="setPaper('shuffle')">Shuffle new paper</button>${p.m>=0?'<button onclick="standardPaper()">Load standard 125 · matches print pack</button>':''}</div>
 <div class="shelf"><small>02　/　PRINT AT HOME</small><div class="proof"><small>AviAura66　/　${p.code}</small><h3>${p.title}</h3><b>${p.level} · ${N} questions</b><hr><p>Name ______________________</p><div class="proofLine"></div><div class="proofLine"></div><div class="proofLine"></div></div>
 <button class="on" onclick="downloadExam('paper')">↓ Question paper · A4 PDF</button>
 <button onclick="downloadExam('sheet')">↓ Blank answer sheet</button>
 <details><summary>Mark your paper</summary>Match the ID <b>${p.code}</b> before checking answers.<button onclick="downloadExam('key')">↓ Answer key</button></details>
 <p>Changing a setting creates a new ID. Download the matching files before you shuffle.</p></div></div>
 <div class="row mix"><button onclick="chooseQuiz(${p.m<0?visible()[0]:p.m})">Untimed practice by level</button><button onclick="review()">Mistake bank</button></div></div>`)
}
function standardPaper(){paper=makePaper(paper.m,-1,125,true);keepExam();exams()}
function setPaper(change){
 let m=+document.querySelector('#em').value,d=+document.querySelector('#ed').value,n=+document.querySelector('#en').value;
 paper=makePaper(m,d,n);keepExam();exams()
}
function beginExam(){if(!run)run={until:Date.now()+paper.seconds*1000,pos:0,answers:{},flag:{}};activeExam=true;keepExam();renderExam()}
function examTime(){
 if(!run||!activeExam)return;
 let left=Math.ceil((run.until-Date.now())/1000);if(left<=0)return submitExam(true);
 let el=document.querySelector('#examClock');if(el){el.textContent=duration(left);if(left<=60)el.style.color='#ad322a'}
}
function examMove(n){run.pos=n;keepExam();renderExam()}
function selectAnswer(k){
 if(!run||Date.now()>=run.until)return examTime();
 if(k===-1)delete run.answers[run.pos];else run.answers[run.pos]=k;keepExam();renderExam(true)
}
function flagQuestion(){run.flag[run.pos]=!run.flag[run.pos];keepExam();renderExam(true)}
function renderExam(stay=false){
 if(!run)return;
 if(Date.now()>=run.until)return submitExam(true);
 let y=stay?scrollY:0,N=paper.items.length,j=run.pos,item=paper.items[j],done=Object.keys(run.answers).length,flags=Object.values(run.flag).filter(Boolean).length;
 let nav=paper.items.map((e,k)=>`<button aria-label="Question ${k+1}${run.flag[k]?', flagged':''}${run.answers[k]?', answered':''}" class="${run.answers[k]?'marked':''} ${run.flag[k]?'flagged':''} ${j===k?'here':''}" onclick="examMove(${k})">${k+1}</button>`).join('');
 show(`<div class="liveExam"><div class="clockbar"><div><small>${paper.code}</small><div>${done}/${N} answered · ${flags} flagged</div></div><time id="examClock"></time></div>
 <progress max="${N}" value="${done}"></progress>
 ${item?`<article class="qbox"><small>QUESTION ${j+1} / ${N}　·　${codes[mod(item.i)]}</small><h2>${bank[item.i][1]}</h2>${item.order.map((k,t)=>`<button class="answer ${run.answers[j]===k?'on':''}" aria-pressed="${run.answers[j]===k}" onclick="selectAnswer(${k})"><span>${'ABC'[t]}</span>${bank[item.i][k]}</button>`).join('')}<div class="row"><button onclick="flagQuestion()">${run.flag[j]?'★ Unflag':'☆ Flag'}</button><button onclick="selectAnswer(-1)">Clear choice</button></div>
 <div class="row mix">${j?'<button onclick="examMove('+(j-1)+')">← Previous</button>':''}<button class="on" onclick="examMove(${j+1})">${j===N-1?'Review':'Next'} →</button><button onclick="examMove(${N})">Review & finish</button></div></article>`:`<article><h2>Review before submitting</h2><p>${N-done} unanswered · ${flags} flagged. Choose any question below to change your answer. Submitting ends this attempt.</p><button class="on" onclick="submitExam(false)">Submit exam</button></article>`}
 <article><h3>Question navigator</h3><p>Green = answered · Amber border = flagged · Blue outline = current</p><div class="examNav">${nav}</div></article></div>`,true);
 if(stay)scrollTo(0,y);timer=setInterval(examTime,500);examTime()
}
function submitExam(expired){
 if(!run)return;clearInterval(timer);
 let r=run,N=paper.items.length,answered=Object.keys(r.answers).length,correct=paper.items.filter((it,j)=>r.answers[j]===2).length;
 activeExam=false;run=null;keepExam();exam=true;list=paper.items.map(e=>e.i);answers=[];paper.items.forEach((v,j)=>{if(r.answers[j])answers[j]=r.answers[j]});
 let content=paper.items.map(({i,order},j)=>{let q=bank[i],k=r.answers[j];if(k)recordQ(i,k);else if(!data.wrong.includes(i))data.wrong.push(i);
 return `<details><summary>${j+1}. ${!k?'Unanswered':k===2?'✓ Correct':'Review'} · ${q[1]}</summary><p>Your answer — ${k?'ABC'[order.indexOf(k)]+'. '+q[k]:'Blank'}</p><b>Correct — ${'ABC'[order.indexOf(2)]}. ${q[2]}</b><p>${q[5]}</p>${refQ(i)}</details>`}).join('');
 data.scores.push(new Date().toLocaleDateString()+' · Exam '+paper.code+' · '+correct+'/'+N);save();
 show(`<article class="report"><small>${expired?'TIME EXPIRED':'EXAM COMPLETE'}　/　${paper.code}</small><h2>${paper.title}</h2><h1>${(100*correct/N).toFixed(1)}% · ${correct>=Math.ceil(.75*N)?'Pass':'Below target'}</h1><p>${correct} correct · ${answered-correct} errors · ${N-answered} blank</p><div class="row"><button onclick="exams()">Exams</button><button onclick="downloadExam('paper')">Paper PDF</button><button onclick="downloadExam('key')">Answer key</button></div><h3>Review answers</h3>${content}</article>`)
}
