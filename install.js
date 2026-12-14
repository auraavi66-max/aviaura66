(()=>{
 const button=document.getElementById('installBtn'),state=document.getElementById('offlineState'),guide=document.getElementById('installGuide'),hint=document.getElementById('installHint');
 const local=location.protocol==='file:',appMode=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 let promptEvent=null,available=false;
 function update(){
   state.classList.toggle('ready',available);
   state.textContent=local?'Local preview':available?(navigator.onLine?'✓ Offline ready':'✓ Offline study mode'):(navigator.onLine?'Preparing offline lessons…':'Offline cache unavailable');
 }
 button.hidden=!!appMode;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e});
 window.addEventListener('appinstalled',()=>{promptEvent=null;button.hidden=true});
 button.onclick=async()=>{
   if(promptEvent){const e=promptEvent;promptEvent=null;try{await e.prompt();await e.userChoice;return}catch{}}
   hint.textContent=local?'Installation requires the hosted HTTPS website.':"Use the same website address to keep your progress together.";
   guide.showModal();
 };
 guide.querySelector('button').onclick=()=>guide.close();
 update();
 if(!local&&window.isSecureContext&&'serviceWorker' in navigator){
   navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(async registration=>{
     const ready=await navigator.serviceWorker.ready;
     function check(){if(ready.active)ready.active.postMessage('STATUS')}
     navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.type==='CACHE_STATUS'){available=e.data.ready;update();if(!available)state.textContent='Reconnect to refresh offline files'}});
     check();window.addEventListener('online',check);window.addEventListener('offline',check);
     function upgrade(){if(registration.waiting&&navigator.serviceWorker.controller)state.textContent='Update ready · close all app windows to apply'}
     upgrade();registration.addEventListener('updatefound',()=>registration.installing?.addEventListener('statechange',upgrade));
   }).catch(()=>{state.textContent='Online only · offline setup unavailable'});
 }else if(!local)state.textContent='Online only';
 const view=new URLSearchParams(location.search).get('open');
 if(view==='exams')exams();else if(view==='notes')shelf();
})();
