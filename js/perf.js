// ===== performa: tingkat grafis, render hanya saat perlu, bersihkan memori GPU =====
const MODE=ambil('caturOpsi',{}).grafis||'auto';
const AUTO=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3?'hemat':matchMedia('(pointer:coarse)').matches?'seimbang':'tinggi';
const G={hemat:[1,0],seimbang:[1.2,512],tinggi:[2,2048]}[MODE=='auto'?AUTO:MODE];
const mutu=MODE=='auto'?AUTO:MODE;
const rendah=(MODE=='auto'?AUTO:MODE)=='hemat';
R.setPixelRatio(Math.min(devicePixelRatio,G[0]));R.shadowMap.enabled=!!G[1];if(G[1])sun.shadow.mapSize.set(G[1],G[1]);
embers.visible=false;
let kotor=0,ukuran='',kamera='',lalu=0;
const bangun=(ms=600)=>kotor=Math.max(kotor,performance.now()+ms);
const atur=R.setSize.bind(R);R.setSize=(w,h)=>{if(ukuran!=w+'x'+h){ukuran=w+'x'+h;atur(w,h);bangun()}};
const gbr=R.render.bind(R);R.render=(s,c)=>{const t=performance.now(),k=c.position.toArray().map(v=>v.toFixed(3))+'';
 const gerak=tw.length||parts.length||k!=kamera,santai=sel!=null||hover!=null||merah.intensity>0;
 if(gerak||t<kotor||(santai&&t-lalu>33)){kamera=k;lalu=t;gbr(s,c)}};
['pointerdown','pointermove','pointerup','wheel'].forEach(e=>R.domElement.addEventListener(e,()=>bangun(),{passive:true}));
addEventListener('resize',()=>bangun());document.addEventListener('visibilitychange',()=>bangun());
const sync2=sync;sync=function(){marks.children.forEach(o=>{o.geometry.dispose();o.material.dispose()});sync2();bangun(1200)};
const label0=window.label;window.label=()=>{label0();bangun()};
// layar tegak: kamera lebih dari atas dan lebih dekat agar papan besar dan jelas
const tegak=f=>(...a)=>{f(...a);if(innerHeight>innerWidth&&pitch<1.4){pitch=.98;zoom=1.04;bangun(3000)}};
window.begin3d=tegak(window.begin3d);window.resume3d=tegak(window.resume3d);
// layar mendatar: mundurkan kamera agar papan dan nama tidak terpotong
const datar=f=>(...a)=>{f(...a);if(innerWidth>=innerHeight){zoom=1.22;bangun(3000)}};
window.begin3d=datar(window.begin3d);window.resume3d=datar(window.resume3d);

// mode selain Kualitas: material ringan, lampu tambahan mati, bayangan hanya dihitung saat bidak bergerak
if(mutu!='tinggi'){const ringan=o=>o.traverse(m=>{if(m.material?.clearcoat){m.material.clearcoat=0;m.material.needsUpdate=true}});
 lamps.forEach(l=>l.visible=false);merah.visible=false;R.shadowMap.autoUpdate=false;
 const piece2=piece;piece=(t,c)=>{const g=piece2(t,c);ringan(g);return g};
 const bayang=()=>R.shadowMap.needsUpdate=true,sync6=sync;let dulu='';
 sync=function(){sync6();tiles.forEach(ringan);const k=S.b.map(p=>p?p.id:'-').join();if(k!=dulu){dulu=k;bayang();setTimeout(()=>{bayang();bangun(100)},700)}};
 // turunkan resolusi otomatis bila gambar masih tersendat
 let t0=0,lambat=0;const gbr9=R.render;R.render=(s,c)=>{const t=performance.now();if(tw.length){if(t0&&t-t0>45&&++lambat==12){R.setPixelRatio(1);ukuran=''}t0=t}else t0=0;gbr9(s,c)}}
