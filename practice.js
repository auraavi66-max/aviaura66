const tiers=['Easy','Normal','Medium','Moderate','Hard'],colors=['#007858','#1661c5','#6746c3','#ad5400','#bd3045'];
function mod(i){return Math.floor(i/125)}
function level(i){return Math.floor(i%125/25)}
function labelQ(i){return codes[mod(i)]+' · '+tiers[level(i)]+' · '+String(i%25+1).padStart(2,'0')}
function refQ(i){let r=bank[i][0],j=lessons.findIndex(l=>l[0]===r);return j<0?'':`<button class="refq" onclick="lesson(${j},${mod(i)})">Study ${r} · ${lessons[j][1]} ↗</button>`}
function attempts(a){return a.filter(i=>data.seen.includes(i)).length}
function chooseQuiz(m=0){
 let a=ids(m),count=attempts(a);
 show(`<div class="bookbar"><button onclick="home()">← Study desk</button><select aria-label="Quiz module" onchange="chooseQuiz(+this.value)">${visible().includes(m)?visible().map(j=>optionM(m,j)).join(''):codes.map((_,j)=>optionM(m,j)).join('')}</select><button onclick="review(${m})">Mistakes · ${a.filter(i=>data.wrong.includes(i)).length}</button></div>
 <div class="shelf practice"><small>${codes[m]}　/　PRACTICE</small><h2>${modules[m]}</h2><p>${count} of 125 attempted · Choose a level or mix all five. Progress reflects your latest answer per question.</p>
 <div class="tierlist">${tiers.map((name,d)=>{let b=a.slice(25*d,25*d+25),n=attempts(b),right=n-b.filter(i=>data.wrong.includes(i)&&data.seen.includes(i)).length;return `<div class="tier" style="--accent:${colors[d]}"><div><small>LEVEL 0${d+1}</small><h3>${name}</h3></div><div><b>${n}/25 attempted</b><progress value="${n}" max="25"></progress><span>${n?right+' correct · '+Math.round(right*100/n)+'% accuracy':'Ready to practise'}</span></div><div class="row"><button onclick="quickSet(${m},${d})">Quick 5</button><button class="on" onclick="start(false,ids(${m}).slice(${25*d},${25*d+25}))">Start 25 →</button></div></div>`}).join('')}</div>
 <div class="row mix"><button onclick="start(false,shuffle(ids(${m})).slice(0,25))">Mixed 25</button><button onclick="exams(${m})">Exams & PDFs</button><button onclick="start(false,ids(${m}))">All 125</button></div><p>Difficulty is estimated for revision. Related concepts recur in different formats. These are independent practice items, not official examination papers.</p></div>`)
}
function optionM(m,j){return '<option value="'+j+'" '+(m===j?'selected':'')+'>'+codes[j]+' · '+modules[j]+'</option>'}
function quickSet(m,d){
 let a=shuffle(ids(m).slice(d*25,d*25+25));let rank=i=>!data.seen.includes(i)?0:data.wrong.includes(i)?1:2;
 start(false,a.sort((x,y)=>rank(x)-rank(y)).slice(0,5))
}
function review(m=-1){
 let bad=data.wrong.filter(i=>m===-1||mod(i)===m);
 show(`<article><small>${m<0?'ALL MODULES':codes[m]}</small><h2>Mistake bank</h2><div class="row"><button onclick="chooseQuiz(${m<0?visible()[0]:m})">Practice levels</button>${m<0?'':'<button onclick="review()">All mistakes</button>'}${bad.length?'<button class="on" onclick="start(false,data.wrong.filter(i=>'+m+'===-1||mod(i)==='+m+'))">Retry '+bad.length+'</button>':''}</div>${bad.length?bad.map(i=>'<details><summary>'+labelQ(i)+' · '+bank[i][1]+'</summary><p>'+bank[i][5]+'</p>'+refQ(i)+'</details>').join(''):'<p>No mistakes to review yet.</p>'}</article>`)
}
function recordQ(i,k){
 if(!data.seen.includes(i))data.seen.push(i);
 data.wrong=data.wrong.filter(x=>x!==i);
 if(k!==2)data.wrong.push(i)
}
function start(t,a=sample()){
 if(!a.length)return;
 exam=t;list=shuffle(a);answers=[];pos=0;end=Date.now()+list.length*75000;question()
}
function question(){
 if(pos===list.length)return finish();
 let i=list[pos],q=bank[i];
 show(`<article class="qbox"><div class=row><small>${exam?'MOCK EXAM':'PRACTICE'} · ${codes[mod(i)]} · ${tiers[level(i)]} · ${pos+1} / ${list.length}</small><time></time></div><progress value=${pos} max=${list.length}></progress><h2>${q[1]}</h2>${shuffle([2,3,4]).map((k,j)=>`<button class=answer onclick="pick(${k},this)"><span>${'ABC'[j]}</span>${q[k]}</button>`).join('')}<div id=feedback aria-live="polite"></div>${exam?'':'<button class="leave" onclick="chooseQuiz('+mod(i)+')">← Levels · progress saved</button>'}</article>`);if(exam){timer=setInterval(tick,300);tick()}}
function pick(k,el){
 if(exam&&Date.now()>=end)return finish();
 if(answers[pos]!==undefined)return;
 let i=list[pos],q=bank[i];answers[pos]=k;el.classList.add('on');document.querySelectorAll('.answer').forEach(e=>e.disabled=true);
 if(!exam){recordQ(i,k);save()}
 document.querySelector('#feedback').innerHTML=(exam?'':`<div class="why"><b>${k===2?'Correct':'Correct answer — '+q[2]}</b><p>${q[5]}</p><small>TOPIC ${q[0]}</small></div>`)+`<button class=on onclick="pos++;question()">${pos+1===list.length?'See results':'Next →'}</button>`
}
function finish(){
 clearInterval(timer);
 let score=answers.filter(x=>x===2).length,pct=score/list.length*100;
 list.forEach((i,j)=>{if(answers[j])recordQ(i,answers[j]);else if(!data.wrong.includes(i))data.wrong.push(i)});
 let same=list.every(i=>mod(i)===mod(list[0])),single=same&&list.every(i=>level(i)===level(list[0])),m=mod(list[0]);
 data.scores.push(new Date().toLocaleDateString()+' · '+(exam?'Timed':'Practice')+' · '+(same?codes[m]:'Mixed')+(single?' '+tiers[level(list[0])]:'')+' · '+score+'/'+list.length);save();
 show(`<article><small>SESSION RESULTS</small><h1>${score}/${list.length} · ${pct.toFixed(1)}%</h1><p>${pct>=75?'Target reached':'Below the 75% target'} · ${list.length-answers.length} unanswered</p>${tiers.map((s,d)=>{let b=list.filter(i=>level(i)===d);return b.length?'<p>'+s+' · '+list.filter((i,j)=>level(i)===d&&answers[j]===2).length+'/'+b.length+'</p>':''}).join('')}<div class="row"><button onclick="home()">Study desk</button><button onclick="chooseQuiz(${m})">${codes[m]} levels</button><button onclick="review(${same?m:-1})">Review mistakes</button></div></article>`+list.map((i,j)=>`<article><small>${labelQ(i)}</small><h3>${answers[j]===2?'✓ Correct':'Review'} · ${bank[i][1]}</h3><p>Your answer — ${bank[i][answers[j]]||'Skipped'}<br>Correct — ${bank[i][2]}</p>${bank[i][5]}<div>${refQ(i)}</div></article>`).join(''))
}
