const F=[...document.querySelectorAll('#slider figure')],dots=document.querySelector('.dots');let n=0,timer,x0;
function show_(i){n=(i+F.length)%F.length;F.forEach((f,j)=>f.classList.toggle('on',j==n));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j==n));clearInterval(timer);timer=setInterval(()=>show_(n+1),5000)}
F.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>show_(i);dots.append(b)});show_(0);
slider.onpointerdown=e=>x0=e.clientX;slider.onpointerup=e=>{if(Math.abs(e.clientX-x0)>40)show_(n+(e.clientX<x0?1:-1))};
let prompt_;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e});
install.onclick=()=>{if(prompt_){prompt_.prompt();prompt_=null}else{install.textContent='Lihat menu browser';}};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(reg=>{if(!reg)return;const tawar=w=>{if(!w||!navigator.serviceWorker.controller)return;const b=document.createElement('button');b.id='baru';b.textContent='Versi baru tersedia, ketuk untuk memuat';b.onclick=()=>{navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});w.postMessage('pakai-baru')};document.body.append(b)};tawar(reg.waiting);reg.onupdatefound=()=>{const w=reg.installing;w.onstatechange=()=>w.state=='installed'&&tawar(w)}});
