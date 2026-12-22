const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
function papan(el,s,klik,tanda=[]){el.textContent='';s.b.forEach((p,i)=>{const b=document.createElement(klik?'button':'div');b.className=((i%8+(i>>3))%2?'d':'l')+(tanda.includes(i)?' on':'')+(p?' '+p.c:'');b.textContent=p?GL[p.t]+'\uFE0E':'';b.setAttribute('aria-label','abcdefgh'[i%8]+(8-(i>>3))+(p?' '+(p.c=='w'?'putih ':'hitam ')+p.t:''));if(klik)b.onclick=()=>klik(i);el.append(b)})}
let RS=[],RM=[],ry=0;
function putar(g){RS=[startState()];RM=g.mv.filter(Boolean);RM.forEach(m=>RS.push(apply(RS.at(-1),m)));ry=0;rt.textContent=g.text;gambar()}
function gambar(){const m=RM[ry-1];papan(rb,RS[ry],null,m?[m.f,m.t]:[]);ri.textContent=`Langkah ${ry} dari ${RM.length}`;prev.disabled=!ry;next.disabled=ry==RM.length}
prev.onclick=()=>{ry--;gambar()};next.onclick=()=>{ry++;gambar()};
const PUZ=['6k1/5ppp/8/8/8/8/8/R5K1 w -','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq','6rk/6pp/8/6N1/8/8/8/6K1 w -'];
let pz=Math.floor(Date.now()/864e5)%PUZ.length,PS,pick=null,solved=false;
const isMat=m=>{const n=apply(PS,m);return inCheck(n,n.turn)&&!moves(n).length};
function soal(){PS=fromFEN(PUZ[pz]);pick=null;solved=false;pi.textContent='Putih jalan. Ketuk bidak, lalu petak tujuan.';lukis()}
function lukis(){papan(pb,PS,jawab,pick==null?[]:[pick])}
function jawab(i){if(solved)return;if(PS.b[i]?.c=='w'){pick=i;return lukis()}
 const m=moves(PS).find(m=>m.f==pick&&m.t==i);if(!m)return;
 if(isMat(m)){PS=apply(PS,m);solved=true;pi.textContent='Benar, skakmat!'}else pi.textContent='Belum skakmat. Coba lagi.';pick=null;lukis()}
ph.onclick=()=>{if(solved)return;pick=moves(PS).find(isMat).f;lukis();pi.textContent='Gerakkan bidak yang disorot.'};
pn.onclick=()=>{pz=(pz+1)%PUZ.length;soal()};soal();
const cek=()=>net.hidden=navigator.onLine;addEventListener('online',cek);addEventListener('offline',cek);cek();

const sq_=i=>'abcdefgh'[i%8]+(8-(i>>3));
let game_,AR=[],aw;
function grafik(v,max,judul){const y=x=>50-Math.max(-max,Math.min(max,x))/max*46,n=Math.max(1,v.length-1);
 return `<svg class="chart" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="${judul}"><line x1="0" x2="300" y1="50" y2="50"/><polyline points="${v.map((x,i)=>i/n*300+','+y(x)).join(' ')}"/></svg>`}
const putar0=putar;putar=g=>{aw?.terminate();game_=g;AR=[];ar.textContent='';an.disabled=false;putar0(g)};
const gambar0=gambar;gambar=()=>{gambar0();const r=AR[ry-1];av.hidden=!r;if(r)av.textContent=`${r.label}. Saran mesin: ${sq_(r.best.f)} ke ${sq_(r.best.t)}.`};
function ringkas(){const hit=w=>{const c={};AR.forEach((r,i)=>{if(i%2==w)c[r.label]=(c[r.label]||0)+1});return Object.entries(c).map(([k,n])=>k+' '+n).join(', ')||'-'};
 ar.innerHTML=`<div class="card"><b>Grafik evaluasi (atas: putih unggul)</b>${grafik([0,...AR.map(r=>r.white)],800,'Grafik evaluasi')}</div><div class="card"><b>Putih</b><p>${hit(0)}</p><b>Hitam</b><p>${hit(1)}</p><small>Mesin ringan kedalaman 3, jadi hasilnya perkiraan.</small></div>`}
an.onclick=()=>{an.disabled=true;AR=[];const gagal=()=>{ar.textContent='Analisis butuh aplikasi dibuka lewat alamat web (https atau localhost).';an.disabled=false};
 try{aw?.terminate();aw=new Worker('js/worker.js')}catch(e){return gagal()}aw.onerror=gagal;
 aw.onmessage=e=>{if(e.data.done){ringkas();gambar()}else{AR[e.data.i]=e.data.r;ar.textContent=`Menganalisis ${e.data.i+1}/${RM.length}…`}};aw.postMessage({mv:RM})};
const show0=show;show=()=>{show0();const a=ambil('catur',[]).filter(g=>g.res).reverse(),n=a.length;
 if(!n){stat.innerHTML+='<br>Grafik muncul setelah kamu menyelesaikan pertandingan melawan komputer.';return}
 const baris=(t,f)=>{const x=a.filter(f),c=r=>x.filter(g=>g.res==r).length;return x.length?`<p>${t}: ${x.length} main, ${c('m')} menang, ${c('k')} kalah, ${c('r')} remis (${Math.round(c('m')/x.length*100)}% menang)</p>`:''};
 let skor=0;const d=Math.round(a.reduce((t,g)=>t+g.dur,0)/n);
 stat.innerHTML=`<b>Statistik lawan komputer</b>${baris('Total',()=>true)}${['Santai','Sedang','Sulit'].map((t,i)=>baris(t,g=>g.lv==i+1)).join('')}${baris('Sebagai putih',g=>g.warna=='w')}${baris('Sebagai hitam',g=>g.warna=='b')}<p>Rata-rata durasi: ${Math.floor(d/60)} menit ${d%60} detik</p><b>Perkembangan (menang naik, kalah turun)</b>${grafik([0,...a.map(g=>skor+=g.res=='m'?1:g.res=='k'?-1:0)],Math.max(3,n),'Grafik perkembangan')}`};
