// ===== puzzle mat 1 & mat 2, puzzle harian =====
const hari=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const matiP=n=>inCheck(n,n.turn)&&!moves(n).length,mat1=s=>moves(s).filter(m=>matiP(apply(s,m)));
const paksa=(s,m)=>{const n=apply(s,m),r=moves(n);return r.length>0&&r.every(x=>mat1(apply(n,x)).length)};
let sisa=1,harian=hari()%BANK.length;pz=harian;
const filter=document.createElement('p');pb.before(filter);
soal=()=>{const[n,f]=BANK[pz];sisa=n;PS=fromFEN(f);pick=null;solved=false;pb.classList.remove('win','salah');filter.textContent=`Soal ${pz+1}/${BANK.length} · ${n==1?'Mudah':'Menantang'}${pz==harian?' · Puzzle harian':''}`;pi.textContent=`Putih jalan: skakmat dalam ${n} langkah.`;lukis();puzzle.querySelector('h2').textContent=`Skakmat ${n} langkah`};
jawab=i=>{if(solved)return;if(PS.b[i]?.c=='w'){pick=i;return lukis()}
 const m=moves(PS).find(m=>m.f==pick&&m.t==i);if(!m)return;pick=null;
 if(sisa==2&&paksa(PS,m)){solved=true;PS=apply(PS,m);lukis();pi.textContent='Tepat. Hitam membalas…';beep(420);const id=pz;
  return setTimeout(()=>{if(id!=pz)return;PS=apply(PS,bestMove(PS,2));sisa=1;solved=false;pi.textContent='Sekarang skakmat.';lukis();beep(420)},800)}
 if(sisa==1&&matiP(apply(PS,m))){PS=apply(PS,m);solved=true;lukis();beep(660,.6);tambah('puzzle');pb.classList.add('win');
  if(pz==harian){const s=ambil('caturStreak',{d:0,n:0});if(s.d!=hari())simpan('caturStreak',{d:hari(),n:s.d==hari()-1?s.n+1:1})}
  return pi.textContent='Benar, skakmat!'}
 pb.classList.remove('salah');void pb.offsetWidth;pb.classList.add('salah');pi.textContent='Belum tepat, coba lagi.';lukis()};
ph.onclick=()=>{if(solved)return;const m=sisa==1?mat1(PS)[0]:moves(PS).find(m=>paksa(PS,m));pick=m.f;lukis();pi.textContent='Gerakkan bidak yang disorot.'};
pn.onclick=()=>{pz=(pz+1)%BANK.length;soal()};soal();
// ===== suara kayu =====
beep=(f)=>{const v=(ambil('caturOpsi',{}).volume??70)/100;if(!v||(typeof sound!='undefined'&&!sound))return;try{const A=beep.ac||(beep.ac=new AudioContext()),t=A.currentTime;
 const ketuk=(d,hz,g0)=>{const n=A.sampleRate*.09|0,buf=A.createBuffer(1,n,A.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/(n*.12));const s=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();s.buffer=buf;q.type='bandpass';q.frequency.value=hz;q.Q.value=3;g.gain.value=g0*v;s.connect(q).connect(g).connect(A.destination);s.start(t+d)};
 const nada=(d,hz)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=hz;g.gain.setValueAtTime(.15*v,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);o.connect(g).connect(A.destination);o.start(t+d);o.stop(t+d+.5)};
 if(f==660)[523,659,784,1047].forEach((h,i)=>nada(i*.11,h));else if(f==880)nada(0,880);else if(f<200){ketuk(0,700,2.4);ketuk(.06,420,1.8)}else ketuk(0,1100,1.8)}catch(e){}};
// ===== beranda =====
const info=document.createElement('div');info.className='stack';menu.querySelector('nav.stack').after(info);
const render2=render;render=p=>{render2(p);const s=ambil('caturStreak',{d:0,n:0}),n=s.d>=hari()-1?s.n:0,m=ambil('caturMisi',{}),g=ambil('catur',[])[0];
 info.innerHTML=`<a class="item" href="#" data-go="puzzle"><i>★</i><span><b>Puzzle harian</b><small>${s.d==hari()?'Sudah selesai hari ini':'Belum dikerjakan'} · beruntun ${n} hari</small></span></a><div class="tiga">${[['Main',m.main],['Menang',m.menang],['Puzzle',m.puzzle]].map(([t,v])=>`<div class="card"><strong>${v||0}</strong><small>${t}</small></div>`).join('')}</div>${g?'<div class="card"><b>Pertandingan terakhir</b><p></p></div>':''}`;
 if(g)info.querySelector('p').textContent=g.text||g};render('menu');
// ===== daftar langkah di arena =====
const jalur=document.createElement('div');jalur.id='jalur';$('game').append(jalur);
const sync4=sync;sync=function(){sync4();jalur.textContent='';hist.forEach((h,i)=>{const e=document.createElement('span');e.textContent=(i%2?'':i/2+1+'. ')+h.n;jalur.append(e)});jalur.scrollLeft=1e6};
