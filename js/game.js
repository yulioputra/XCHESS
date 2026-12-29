const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search);
let AI,LV,MIN,INC,TH={w:0xf4ead5,b:0x33393e,n:['Putih','Hitam']},running=false,HUM='w',CFG,hint=null;
const name=c=>!CFG?'':AI?(c==HUM?CFG.n1:'Bot'):CFG[c=='w'?'n1':'n2'];
let R,tanpa3d=false;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){tanpa3d=true;R={domElement:document.createElement('canvas'),shadowMap:{},setPixelRatio(){},setSize(){},render(){}}}R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;$('view').append(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);
scene.add(new THREE.HemisphereLight(0xffffff,0x55656b,.85));
const sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(4,10,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const lamps=[6,-6].map(z=>{const l=new THREE.PointLight(0xffffff,.8,14);l.position.set(0,2,z);scene.add(l);return l});
const mat=(color,o={})=>new THREE.MeshStandardMaterial({color,metalness:.2,roughness:.22,...o});
function mesh(g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
scene.add(mesh(box(9,.4,9),mat(0x6b4a33),0,-.25,0));
const tiles=[];
for(let i=0;i<64;i++){const t=mesh(box(.97,.1,.97),mat((i%8+(i>>3))%2?0x6f9079:0xeee3c8),i%8-3.5,0,(i>>3)-3.5);t.userData.i=i;tiles.push(t);scene.add(t)}
const PROF={p:[.3,.14,.2,.55,0],r:[.34,.2,.25,.7,.32],n:[.34,.18,.22,.35,0],b:[.33,.15,.17,.75,0],q:[.37,.17,.15,.95,.27],k:[.38,.19,.17,1.05,.25]};
function piece(t,c){
 const g=new THREE.Group(),m=mat(TH[c],{emissive:TH[c],emissiveIntensity:.05});
 const[b,n,w,h,top]=PROF[t];
 g.add(mesh(new THREE.LatheGeometry([[0,0],[b,0],[b,.1],[n+.06,.17],[w*.75,h*.55],[n,h],[n+.1,h+.05],[0,h+.07]].map(p=>new THREE.Vector2(...p)),32),m));
 const ball=(r,y)=>g.add(mesh(new THREE.SphereGeometry(r,24,18),m,0,y,0));
 if(t=='p')ball(.17,h+.2);
 if(t=='b'){const s=mesh(new THREE.SphereGeometry(.18,24,18),m,0,h+.28,0);s.scale.y=1.6;g.add(s);ball(.06,h+.6)}
 if(t=='r'||t=='q'){g.add(mesh(new THREE.CylinderGeometry(top,.2,.2,32),m,0,h+.15,0));for(let i=0;i<(t=='r'?4:8);i++){const a=i*Math.PI/(t=='r'?2:4);g.add(mesh(box(.1,.14,.1),m,Math.cos(a)*(top-.06),h+.31,Math.sin(a)*(top-.06)))}if(t=='q')ball(.11,h+.36)}
 if(t=='k'){ball(.18,h+.16);g.add(mesh(box(.09,.34,.09),m,0,h+.46,0),mesh(box(.26,.09,.09),m,0,h+.49,0))}
 if(t=='n'){const s=new THREE.Shape();[[-.22,0],[-.14,.3],[0,.42],[-.32,.34],[-.36,.48],[-.06,.74],[-.02,.9],[.1,.76],[.26,.55],[.24,0]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
  const head=mesh(new THREE.ExtrudeGeometry(s,{depth:.18,bevelThickness:.05,bevelSize:.04,bevelSegments:3}),m,0,h,-.09);g.add(head);g.rotation.y=c=='w'?-Math.PI/2:Math.PI/2}
 g.userData={t,c};return g;
}
const at=i=>new THREE.Vector3(i%8-3.5,.05,(i>>3)-3.5);
let S,hist,sel=null,over=false,paused=false,token=0,clock,tick=performance.now(),sound=true,ac;
const objs=new Map(),marks=new THREE.Group(),parts=[],tw=[];scene.add(marks);
function beep(f,d=.12){if(!sound)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const bit=box(.08,.08,.08),ringG=new THREE.TorusGeometry(.4,.04,8,48);let shake=0,intro=1,hover=null,lastMove=null;
function spark(p,color,v,l){const o=new THREE.Mesh(bit,new THREE.MeshBasicMaterial({color,transparent:true,blending:THREE.AdditiveBlending}));o.position.copy(p);o.userData={v,l,m:l};scene.add(o);parts.push(o)}
function wave(p,color){const o=new THREE.Mesh(ringG,new THREE.MeshBasicMaterial({color,transparent:true,blending:THREE.AdditiveBlending}));o.rotation.x=Math.PI/2;o.position.copy(p).setY(.12);o.userData={ring:true,l:40,m:40};scene.add(o);parts.push(o)}
const rnd=k=>(Math.random()-.5)*k;
function burst(p,color){for(let i=0;i<30;i++)spark(p.clone().setY(.5),i%4?color:0xffffff,new THREE.Vector3(rnd(.28),Math.random()*.2,rnd(.28)),50+Math.random()*40);wave(p,color);shake=.08}
const dust=new THREE.BufferGeometry();dust.setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:900},(_,i)=>i%3==1?Math.random()*7:rnd(18)),3));
const embers=new THREE.Points(dust,new THREE.PointsMaterial({color:0xffc978,size:.06,transparent:true,opacity:0,blending:THREE.AdditiveBlending}));scene.add(embers);
function sync(){
 const alive=new Set();
 S.b.forEach((p,i)=>{if(!p)return;alive.add(p.id);let o=objs.get(p.id);
  if(o&&o.userData.t!=p.t){scene.remove(o);o=null}
  if(!o){o=piece(p.t,p.c);o.position.copy(at(i));objs.set(p.id,o);scene.add(o)}
  const to=at(i);if(sel==i)to.y+=.3;
  if(o.position.distanceTo(to)>.01){const old=tw.findIndex(a=>a.o==o);if(old>=0)tw.splice(old,1);tw.push({o,from:o.position.clone(),to,t:performance.now()})}
 });
 objs.forEach((o,id)=>{if(!alive.has(id)){burst(o.position,TH[o.userData.c]);scene.remove(o);objs.delete(id)}});
 marks.clear();
 const l=moves(S),chk=inCheck(S,S.turn);
 const ring=(i,color)=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.34,.045,8,32),new THREE.MeshBasicMaterial({color}));r.rotation.x=Math.PI/2;r.position.copy(at(i)).setY(.09);marks.add(r)};
 if(sel!=null){ring(sel,0xffffff);l.filter(m=>m.f==sel).forEach(m=>ring(m.t,S.b[m.t]||m.ep!=null?0xff3b67:0xffa000))}
 if(hint){ring(hint.f,0x2f80ff);ring(hint.t,0x2f80ff)}
 if(!over)try{localStorage.caturSave=JSON.stringify({CFG,S,hist,clock})}catch(e){}
 if(chk)ring(S.b.findIndex(p=>p&&p.t=='k'&&p.c==S.turn),0xff0030);
 $('status').textContent=`Giliran ${name(S.turn)}${chk?' (skak!)':''} · langkah ${Math.floor(hist.length/2)+1}`;
 if(!l.length)end(chk?`Skakmat! ${name(opp(S.turn))} menang`:'Remis: pat');
 else if(S.half>=100)end('Remis: aturan 50 langkah');
 else if(S.b.filter(p=>p&&p.t!='k').every(p=>'bn'.includes(p.t))&&S.b.filter(Boolean).length<4)end('Remis: bidak tidak cukup');
 else if(hist.filter(h=>key(h.s)==key(S)).length>=2)end('Remis: posisi berulang');
}
function dialog(title,buttons){$('dt').textContent=title;$('db').textContent='';buttons.forEach(([t,f])=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=()=>{$('dlg').close();f()};$('db').append(b)});if(!$('dlg').open)$('dlg').showModal()}
$('dlg').addEventListener('cancel',e=>e.preventDefault());
function end(text){if(over)return;over=true;token++;shout(text.startsWith('Remis')?'Remis!':'Menang!');for(let i=0;i<30;i++){const f=document.createElement('i');f.className='fetti';f.style.cssText=`left:${Math.random()*100}%;background:hsl(${[35,15,150,45][i%4]} 60% 62%);animation-delay:${Math.random()}s`;document.body.append(f);setTimeout(()=>f.remove(),4200)}try{localStorage.removeItem('caturSave');if(AI){const t=JSON.parse(localStorage.caturStat||'[0,0,0]');t[text.startsWith('Remis')?2:text.includes(name(HUM)+' menang')?0:1]++;localStorage.caturStat=JSON.stringify(t)}}catch(e){}for(let k=0;k<6;k++)setTimeout(()=>{if(running)burst(new THREE.Vector3(rnd(6),1,rnd(6)),[0xffd58a,0xff6b4a,0x2fd6c3][k%3])},k*250);beep(660,.6);
 simpanGame(`${new Date().toLocaleString('id')}: ${text} (${AI?'lawan komputer':'main berdua'}, ${hist.length} giliran)`);
 $('status').textContent=text;setTimeout(()=>running&&dialog(text,[['Main lagi',start],['Lihat papan',()=>{}],['Menu',()=>go('menu')]]),800)}
function start(){token++;objs.forEach(o=>scene.remove(o));objs.clear();tw.length=0;
 const b=Array(64).fill(null);let id=0;[...'rnbqkbnr'].forEach((t,x)=>[[0,t,'b'],[1,'p','b'],[6,'p','w'],[7,t,'w']].forEach(([y,t,c])=>b[y*8+x]={t,c,id:id++}));
 S={b,turn:'w',ep:null,half:0};if(CFG)CFG.dur=0;lastMove=null;intro=1;hist=[];sel=null;over=paused=false;clock={w:MIN*60,b:MIN*60};sync()}
function play(m){const cap=S.b[m.ep??m.t];const L={n:'N',b:'B',r:'R',q:'Q',k:'K',p:''},sq=i=>'abcdefgh'[i%8]+(8-(i>>3));hist.push({s:S,clock:{...clock},n:m.rf!=null?(m.t%8>4?'O-O':'O-O-O'):L[S.b[m.f].t]+sq(m.f)+(cap?'x':'-')+sq(m.t)+(m.promo?'='+L[m.promo]:'')});hint=null;clock[S.turn]+=INC;S=apply(S,m);sel=null;beep(cap?160:420);if(cap)beep(90,.35);lastMove=m;sync();if(!over){if(inCheck(S,S.turn))shout('Skak!');else if(cap)shout('Bidak dimakan')}think()}
function think(){if(!AI||over||paused||S.turn==HUM)return;const t=++token;
 setTimeout(()=>{if(t!=token)return;let best,bv=-Infinity;for(const m of order(S,moves(S))){const v=-search(apply(S,m),LV-1,-Infinity,-bv+8)+Math.random()*8;if(v>bv){bv=v;best=m}}play(best)},700)}
function click(i){if(over||paused||(AI&&S.turn!=HUM))return;
 const c=moves(S).filter(m=>m.f==sel&&m.t==i);
 if(c.length>1)return dialog('Promosi jadi apa?',c.map(m=>[{q:'Ratu',r:'Benteng',b:'Gajah',n:'Kuda'}[m.promo],()=>play(m)]));
 if(c.length)return play(c[0]);
 sel=S.b[i]&&S.b[i].c==S.turn&&sel!=i?i:null;sync()}
let yaw=0,goal=0,pitch=.95,zoom=1,drag,pinch;const fingers=new Map(),el=R.domElement,ray=new THREE.Raycaster();
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e);drag={x:e.clientX,y:e.clientY,moved:fingers.size>1};pinch=null};
el.onpointermove=e=>{if(e.pointerType=='mouse'){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const h=ray.intersectObjects(tiles)[0];hover=h?h.object.userData.i:null}if(!fingers.has(e.pointerId))return;const o=fingers.get(e.pointerId);fingers.set(e.pointerId,e);
 if(fingers.size==2){const[a,b]=[...fingers.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)zoom=Math.min(1.6,Math.max(.6,zoom*pinch/d));pinch=d;return}
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8)drag.moved=true;
 if(drag.moved){goal-=(e.clientX-o.clientX)*.008;pitch=Math.min(1.5,Math.max(.4,pitch+(e.clientY-o.clientY)*.006))}};
el.onpointerup=e=>{fingers.delete(e.pointerId);if(drag.moved)return;
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
 const hit=ray.intersectObjects([...tiles,...objs.values()],true)[0];if(!hit)return;let o=hit.object;
 while(o.parent!=scene&&o.userData.i==null)o=o.parent;
 if(o.userData.i!=null)return click(o.userData.i);
 const id=[...objs].find(([,v])=>v==o)[0];click(S.b.findIndex(p=>p&&p.id==id))};
el.onpointercancel=e=>fingers.delete(e.pointerId);
el.onwheel=e=>zoom=Math.min(1.6,Math.max(.6,zoom+e.deltaY*.001));
$('flip').onclick=()=>goal+=Math.PI;
$('again').onclick=()=>dialog('Ulang dari awal?',[['Ya, ulang',start],['Lanjut main',()=>{}]]);
$('pause').onclick=()=>{if(over)return;paused=true;token++;dialog('Permainan dijeda',[['Lanjutkan',()=>{paused=false;think()}]])};
$('snd').onclick=e=>{sound=!sound;e.currentTarget.classList.toggle('off',!sound)};
$('undo').onclick=()=>{if(over||!hist.length)return;token++;over=false;let h;do{h=hist.pop();S=h.s;clock=h.clock}while(AI&&S.turn!=HUM&&hist.length);hint=null;sel=null;lastMove=null;sync();think()};
const fmt=s=>MIN?`${Math.floor(Math.ceil(s)/60)}:${String(Math.ceil(s)%60).padStart(2,'0')}`:'∞';
const taken=c=>{const have=S.b.filter(p=>p&&p.c!=c).map(p=>p.t);return[...'qrrbbnnpppppppp'].filter(t=>{const i=have.indexOf(t);if(i<0)return true;have.splice(i,1);return false}).map(t=>({q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}[t])).join('')};
function frame(now){const dt=(now-tick)/1000;tick=now;if(CFG&&!over&&!paused)CFG.dur=(+CFG.dur||0)+Math.max(0,dt);
 if(MIN&&!over&&!paused&&hist.length){clock[S.turn]=Math.max(0,clock[S.turn]-Math.max(0,dt));if(!clock[S.turn])end(`Waktu habis! ${name(opp(S.turn))} menang`)}
 for(const c of'wb'){const e=$('c'+c);e.style.setProperty('--c','#'+TH[c].toString(16).padStart(6,'0'));e.classList.toggle('me',c==(AI?HUM:'w'));const html=`<span><u></u>${name(c)}<em>${taken(c)}</em></span><b>${fmt(clock[c])}</b>`;if(e._h!=html)e.innerHTML=e._h=html;e.classList.toggle('low',MIN&&clock[c]<20);e.classList.toggle('on',S.turn==c&&!over)}
 for(let i=tw.length-1;i>=0;i--){const a=tw[i],k=Math.min(1,Math.max(0,(now-a.t)/550)),e=k*k*(3-2*k);a.o.position.lerpVectors(a.from,a.to,e);a.o.position.y+=Math.sin(k*Math.PI)*.9;if(k<1)spark(a.o.position.clone().setY(a.o.position.y+.3),TH[a.o.userData.c],new THREE.Vector3(rnd(.02),.01,rnd(.02)),25);else wave(a.to,TH[a.o.userData.c]);if(k==1)tw.splice(i,1)}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i],u=p.userData;if(u.ring)p.scale.setScalar(1+(u.m-u.l)*.06);else{p.position.add(u.v);u.v.y-=.006;p.scale.setScalar(.3+u.l/u.m)}p.material.opacity=u.l/u.m;if(--u.l<=0){p.material.dispose();scene.remove(p);parts.splice(i,1)}}
 yaw+=(goal-yaw)*.08;intro=intro<.01?0:intro*Math.exp(-Math.min(dt,.5)*4);shake*=.9;embers.rotation.y=now*.00004;embers.position.y=Math.sin(now*.0007)*.4;
 marks.children.forEach((r,i)=>r.scale.setScalar(1+Math.sin(now*.006+i)*.09));
 objs.forEach(o=>{if(tw.some(a=>a.o==o))return;const i=(Math.round(o.position.z+3.5))*8+Math.round(o.position.x+3.5);o.position.y=i==sel?.35+Math.sin(now*.005)*.1:.05});
 tiles.forEach((t,i)=>t.material.emissive.setHex(i==hover?0x3a2a08:lastMove&&(lastMove.f==i||lastMove.t==i)?0x4a3206:0));
 const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;if(w>=850)cam.setViewOffset(w,h,155,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();
 const d=14*(zoom+intro*.9)*Math.max(1,.95/cam.aspect),a=yaw-intro*2.2;
 cam.position.set(Math.sin(a)*Math.cos(pitch)*d+rnd(shake),Math.sin(pitch)*d+rnd(shake),Math.cos(a)*Math.cos(pitch)*d);cam.lookAt(0,0,0);
 R.render(scene,cam);if(running)requestAnimationFrame(frame)}
function begin(f){CFG=Object.fromEntries(f);for(const k of['n1','n2'])CFG[k]=String(CFG[k]||'Pemain').replace(/[<>&"]/g,'')||'Pemain';const wr=f.get('warna')||'w';HUM=CFG.warna=wr=='r'?'wb'[Math.random()*2|0]:wr;hint=null;pitch=1.12;zoom=1;AI=f.get('lawan')!='teman';LV=+f.get('level');MIN=+f.get('waktu');INC=+f.get('inc');
 TH=+f.get('tema')?{w:0xe8795f,b:0x2f9c95,n:['Koral','Toska']}:{w:0xf4ead5,b:0x33393e,n:['Putih','Hitam']};
 lamps.forEach(l=>l.intensity=0);goal=yaw=AI&&HUM=='b'?Math.PI:0;$('sheet').hidden=true;start();label();const op=ambil('caturOpsi',{});sound=op.suara!==false;if(op.atas)pitch=1.5;$('snd').classList.toggle('off',!sound);shout(name('w')+' vs '+name('b'));think();if(!running){running=true;tick=performance.now();requestAnimationFrame(frame)}}
function stop(){running=false;over=true;token++;if($('dlg').open)$('dlg').close()}

function resumeGame(d){begin(new Map(Object.entries(d.CFG)));token++;CFG.dur=d.CFG.dur;S=d.S;hist=d.hist;clock=d.clock;objs.forEach(o=>scene.remove(o));objs.clear();sync();think()}
window.resume3d=resumeGame;
$('hint').onclick=()=>{if(over||(AI&&S.turn!=HUM))return;let bv=-Infinity;for(const m of order(S,moves(S))){const v=-search(apply(S,m),1,-Infinity,-bv);if(v>bv){bv=v;hint=m}}sel=null;sync();beep(880)};
$('log').onclick=()=>{const list=[];for(let i=0;i<hist.length;i+=2)list.push(hist[i].n+'   '+(hist[i+1]?.n||''));dialog('Daftar langkah',[['Salin',()=>navigator.clipboard?.writeText(list.map((t,i)=>i+1+'. '+t).join(' '))],['Tutup',()=>{}]]);const o=document.createElement('ol');list.forEach(t=>{const li=document.createElement('li');li.textContent=t;o.append(li)});$('db').prepend(o)};
$('cam').onclick=()=>{pitch=pitch<1.4?1.5:.95};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
'abcdefgh'.split('').forEach((ch,i)=>[[ch,i-3.5,4.3],[8-i,-4.3,i-3.5]].forEach(([t,x,z])=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ffd58a';g.font='bold 44px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,32,34);const p=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));p.rotation.x=-Math.PI/2;p.position.set(x,-.04,z);scene.add(p)}));

function shout(t){const s=document.createElement('span');s.textContent=t;$('pop').replaceChildren(s)}
$('more').onclick=()=>$('sheet').hidden=!$('sheet').hidden;
$('sheet').addEventListener('click',()=>$('sheet').hidden=true);

const sync0=sync;sync=function(){sync0();if(over)return;const me=!AI||S.turn==HUM;
 $('status').textContent=(inCheck(S,S.turn)?'Skak! ':'')+(!me?'Komputer sedang berpikir…':sel!=null?'Pilih petak yang bertanda':AI?'Giliranmu, ketuk bidakmu':`Giliran ${name(S.turn)}, ketuk bidak`)};

const tags=['w','b'].map(c=>{const cv=document.createElement('canvas');cv.width=512;cv.height=96;const t=new THREE.CanvasTexture(cv),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false}));sp.scale.set(3.8,.72,1);sp.position.set(0,c=='w'?.3:1.5,c=='w'?5.1:-5.1);scene.add(sp);return{c,cv,t}});
window.label=()=>tags.forEach(({c,cv,t})=>{const g=cv.getContext('2d');g.clearRect(0,0,512,96);g.fillStyle='#1e2a30dd';g.fillRect(56,8,400,80);g.fillStyle='#e0a458';g.font='bold 42px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(name(c),256,50);t.needsUpdate=true});
const play0=play;play=function(m){if(!AI||S.turn==HUM){if(S.b[m.ep??m.t])tambah('makan');if(m.rf!=null)tambah('rokade')}play0(m)};
const end0=end;end=function(t){if(!over){tambah('main');if(AI&&t.includes(name(HUM)+' menang'))tambah('menang')}end0(t)};
$('hint').addEventListener('click',()=>tambah('petunjuk'));
const burst0=burst;burst=function(p,c){if(ambil('caturOpsi',{}).efek!==false)burst0(p,c)};

window.begin3d=begin;window.stop3d=stop;
function simpanGame(text){const states=[...hist.map(h=>h.s),S];
 const mv=states.slice(1).map((n,i)=>moves(states[i]).find(m=>key(apply(states[i],m))==key(n)));
 let a=ambil('catur',[]);a.unshift({text,mv,at:Date.now(),res:!AI?null:text.startsWith('Remis')?'r':text.includes(name(HUM)+' menang')?'m':'k',lv:AI?LV:0,warna:HUM,dur:Math.round(CFG.dur||0)});a=a.slice(0,50);
 while(a.length){try{localStorage.catur=JSON.stringify(a);return}catch(e){a.pop()}}
 shout('Penyimpanan penuh')}
let worker=null;
think=function(){if(!AI||over||paused||S.turn==HUM)return;const id=++token,t0=Date.now();
 const done=m=>setTimeout(()=>{if(id==token&&!paused&&!over)play(m)},Math.max(0,600-(Date.now()-t0)));
 const local=()=>setTimeout(()=>{if(id==token)done(bestMove(S,LV))},50);
 try{worker?.terminate();worker=new Worker('js/worker.js');worker.onmessage=e=>{if(e.data.id==id)done(e.data.move)};worker.onerror=local;worker.postMessage({id,s:S,level:LV})}catch(e){local()}};
addEventListener('pagehide',()=>{if(running&&!over)try{localStorage.caturSave=JSON.stringify({CFG,S,hist,clock})}catch(e){}});
