const models={
'1.1':['Percentage increase','Original',80,200,'Increase (%)',15,100,'New total','', (x,y)=>x*(1+y/100),'original × (1 + percentage/100)'],
'1.2':['Solve ax + b = 24','Coefficient a',3,12,'Constant b',9,23,'x','',(x,y)=>(24-y)/x,'(24 − b) ÷ a'],
'2.2':['Constant speed','Speed (m/s)',8,40,'Time (s)',4,20,'Distance','m',(x,y)=>x*y,'speed × time'],
'2.2.1':['Moment about a pivot','Force (N)',30,100,'Perpendicular arm (m)',2,10,'Moment','N·m',(x,y)=>x*y,'force × perpendicular arm'],
'2.2.2':['Starting from rest','Acceleration (m/s²)',2,12,'Time (s)',3,20,'Distance','m',(x,y)=>x*y*y/2,'½ × acceleration × time²'],
'2.2.3':['Newton’s second law','Force (N)',12,60,'Mass (kg)',4,20,'Acceleration','m/s²',(x,y)=>x/y,'force ÷ mass'],
'2.2.4':['Steady liquid flow','Flow (L/s)',20,100,'Area (cm²)',50,200,'Speed','m/s',(x,y)=>10*x/y,'10 × flow in L/s ÷ area in cm²'],
'2.3':['Temperature rise','Water mass (kg)',2,10,'Change (K)',5,50,'Heat','kJ',(x,y)=>4.18*x*y,'4.18 × water mass × change in temperature'],
'2.5':['Sound at 340 m/s','Frequency (Hz)',170,1000,'Number of waves',1,8,'Total length','m',(x,y)=>340*y/x,'340 × number of waves ÷ frequency'],
'3.3':['Charge flow','Charge (C)',12,100,'Time (s)',4,20,'Current','A',(x,y)=>x/y,'charge ÷ time'],
'3.5':['Identical cells in series','Cells',4,12,'Voltage per cell (V)',2,12,'Total voltage','V',(x,y)=>x*y,'number of aiding cells × voltage per cell'],
'3.6':['Ohm’s law','Voltage (V)',24,48,'Resistance (Ω)',6,36,'Current','A',(x,y)=>x/y,'voltage ÷ resistance'],
'3.7':['Series resistors','R1 (Ω)',2,30,'R2 (Ω)',4,30,'Equivalent','Ω',(x,y)=>x+y,'R1 + R2'],
'3.8':['Resistive heating','Current (A)',3,12,'Resistance (Ω)',4,25,'Power','W',(x,y)=>x*x*y,'current² × resistance'],
'3.9':['Stored charge','Capacitance (μF)',10,100,'Voltage (V)',5,48,'Charge','μC',(x,y)=>x*y,'capacitance × voltage'],
'3.11':['Induced voltage magnitude','Inductance (H)',2,8,'Rate (A/s)',4,20,'Voltage','V',(x,y)=>x*y,'inductance × magnitude of rate of change'],
'3.13':['Periodic wave','Frequency (Hz)',400,800,'Cycles',1,10,'Time','ms',(x,y)=>1000*y/x,'1000 × cycles ÷ frequency'],
'3.14':['Series RL circuit','Resistance (Ω)',3,24,'Reactance (Ω)',4,24,'Impedance magnitude','Ω',(x,y)=>Math.hypot(x,y),'√(R² + X²)'],
'3.15':['Ideal transformer at 100 V','Primary turns',200,500,'Secondary turns',50,500,'Secondary voltage','V',(x,y)=>100*y/x,'100 × secondary turns ÷ primary turns'],
'3.17':['Alternator','Pole pairs',3,8,'Rotational speed (rpm)',3000,6000,'Frequency','Hz',(x,y)=>x*y/60,'pole pairs × rpm ÷ 60'],
'4.2':['Copper path','Track length (cm)',8,40,'Resistance per cm (mΩ)',3,20,'Resistance','mΩ',(x,y)=>x*y,'length × resistance per centimetre'],
'4.3':['Position feedback','Demand (°)',30,90,'Measured (°)',24,90,'Signed error','°',(x,y)=>x-y,'demand − measured position'],
'5.3':['Ideal ADC','Bits',3,12,'Voltage span (V)',8,12,'Bin width','V',(x,y)=>y/(2**x),'span ÷ 2 to the power of bits'],
'5.11':['Pixel count','Columns',1280,1920,'Rows',720,1080,'Pixels','',(x,y)=>x*y,'columns × rows'],
'6.7':['Ideal linear spring','Stiffness (N/mm)',20,100,'Deflection (mm)',3,12,'Force','N',(x,y)=>x*y,'stiffness × deflection'],
'6.9':['Driven speed at 900 rpm','Driver teeth',15,80,'Driven teeth',45,80,'Output','rpm',(x,y)=>900*x/y,'900 × driver teeth ÷ driven teeth'],
'7.5':['Drawing at 1 to n','Drawing (mm)',35,100,'Scale n',4,20,'Actual length','mm',(x,y)=>x*y,'drawing length × n'],
'7.8':['Single rivet row','Gaps',4,20,'Pitch (mm)',20,50,'Centre span','mm',(x,y)=>x*y,'number of gaps × pitch'],
'8.1':['Dynamic pressure','Speed (m/s)',50,120,'Density (g/m³)',1200,1500,'q','Pa',(x,y)=>x*x*y/2000,'½ × density in kg/m³ × speed²'],
'8.2':['Lift at CL = 0.6','Pressure (Pa)',500,1000,'Area (m²)',10,80,'Lift','N',(x,y)=>x*y*.6,'q × area × 0.6'],
'8.4':['Mach number','Speed (m/s)',250,500,'Sound speed (m/s)',320,400,'Mach','',(x,y)=>x/y,'speed ÷ local sound speed'],
'11.3.1':['Pressure force','Difference (kPa)',50,100,'Area (dm²)',20,100,'Force','N',(x,y)=>10*x*y,'10 × kPa × area in dm²'],
'11.3.2':['Wing root moment','Point load (kN)',2,20,'Distance (m)',4,15,'Moment','kN·m',(x,y)=>x*y,'point load × perpendicular distance'],
'11.11':['Ideal actuator','Pressure (MPa)',2,20,'Area (cm²)',10,100,'Force','N',(x,y)=>100*x*y,'100 × MPa × area in cm²'],
'12.3':['Blade passage','RPM',240,600,'Blades',3,8,'Frequency','Hz',(x,y)=>x*y/60,'rpm × blade count ÷ 60'],
'13.4':['Slant range','Horizontal (NM)',4,100,'Vertical (NM)',3,10,'DME','NM',(x,y)=>Math.hypot(x,y),'√(horizontal² + vertical²)'],
'13.13':['Mass from volume','Volume (L)',100,500,'Density (g/L)',800,1000,'Fuel mass','kg',(x,y)=>x*y/1000,'volume × grams per litre ÷ 1000'],
'15.2':['Momentum thrust','Air flow (kg/s)',20,100,'Velocity rise (m/s)',80,300,'Thrust','N',(x,y)=>x*y,'flow × speed rise, ignoring pressure thrust'],
'15.4':['Two stages','First ratio × 10',15,30,'Second ratio × 10',14,30,'Overall ratio','',(x,y)=>x*y/100,'(first value ÷ 10) × (second value ÷ 10)'],
'15.16':['Reduction gear','Input rpm',12000,20000,'Reduction factor',10,30,'Output','rpm',(x,y)=>x/y,'input rpm ÷ reduction factor'],
'16.2':['Shaft power','Torque (N·m)',100,500,'RPM',1800,4000,'Power','kW',(x,y)=>x*y*Math.PI/30000,'torque × 2π × rpm ÷ 60,000'],
'16.3':['Single cylinder','Bore (cm)',8,20,'Stroke (cm)',10,20,'Displacement','cm³',(x,y)=>Math.PI*x*x*y/4,'π × bore² × stroke ÷ 4'],
'17.1':['Blade velocity','Radius (cm)',50,150,'Turns per second',10,30,'Speed','m/s',(x,y)=>2*Math.PI*x*y/100,'2π × radius in metres × turns per second']
};
function meter(id){
 let [name,X,a,A,Y,b,B,out,unit,fn,rule]=models[id];
 return `<div class="meter"><small>CHANGE THE VALUES</small><h3>${name}</h3>${[[X,a,A],[Y,b,B]].map(([n,v,m],i)=>`<label>${n}<output id="unit${i}">${v}</output><input type="range" id="m${i}" value="${v}" min="1" max="${m}" oninput="measure('${id}')"></label>`).join('')}<div id="meterOut"></div><p>${out} = ${rule}</p><button onclick="document.querySelector('#m0').value=${a};document.querySelector('#m1').value=${b};measure('${id}')">Reset example</button></div>`
}
function measure(id){
 let [name,X,a,A,Y,b,B,out,unit,fn]=models[id],x=+document.querySelector('#m0').value,y=+document.querySelector('#m1').value,ref=fn(a,b),val=fn(x,y),max=Math.max(Math.abs(ref),Math.abs(val),1e-12);
 document.querySelector('#unit0').value=x;document.querySelector('#unit1').value=y;
 document.querySelector('#meterOut').innerHTML=[['Original',ref],['Your result',val]].map(([l,n])=>`<div class="barTitle">${l} <b>${+n.toPrecision(6)} ${unit}</b></div><div class="rail"><i style="width:${100*Math.abs(n)/max}%"></i></div>`).join('')+(id==='4.3'?'<p>Bar length shows error magnitude. The number carries its sign.</p>':'')
}
let part=0;
function journey(i){
 let v=examples[i];return `<div class="journey"><small>EXAMPLE　/　FOLLOW THE STEPS</small><div class="stages">${v.slice(0,3).map((s,n)=>`<button onclick="stage(${i},${n})"><small>0${n+1}</small><br>${s}</button>`).join('')}</div><div class="track"><i id="marker"></i></div><div id="caption"></div><div class="row"><button onclick="stage(${i},(part+2)%3)">← Back</button><button onclick="stage(${i},(part+1)%3)">Next →</button><button id="auto" onclick="autoRun(${i})">▷ Play</button></div></div>`
}
function stage(i,n,play=false){
 part=n;if(!play){clearInterval(timer);timer=null;document.querySelector('#auto').textContent='▷ Play'}
 let v=examples[i],texts=v.slice(3),el=document.querySelector('#caption');el.innerHTML='<b>'+v[n]+'</b><p>'+texts[n]+'</p>';document.querySelector('#marker').style.left=(n*50)+'%';
 document.querySelectorAll('.stages button').forEach((b,j)=>b.setAttribute('aria-pressed',n===j))
}
function autoRun(i){if(timer){stage(i,part);return}if(part===2)stage(i,0);document.querySelector('#auto').textContent='Ⅱ Pause';timer=setInterval(()=>stage(i,part+1,part<1),5500)}
