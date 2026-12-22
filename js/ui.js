// ===== tata letak sesuai desain =====
const go0=go;go=p=>{go0(p);document.body.classList.toggle('main',p=='game');side.querySelectorAll('a').forEach(a=>a.classList.toggle('aktif',a.dataset.go==p));scrollTo(0,0)};
const HASIL={m:'Menang',k:'Kalah',r:'Remis'};
function baris(g,el){const e=document.createElement(el&&g.mv?'button':'div');e.className='card baris';const teks=g.text||String(g),r=g.res;
 e.innerHTML=`<i>${r=='k'?'♞':'♘'}</i><span></span><em class="${r||''}">${HASIL[r]||''}</em>`;e.querySelector('span').textContent=teks;return e}
const render3=render;render=p=>{render3(p);const h=ambil('catur',[]),m=ambil('caturMisi',{}),t=ambil('caturStat',[0,0,0]),n=t[0]+t[1]+t[2],win=n?Math.round(t[0]/n*100):0;
 rangkum.innerHTML=`<div class="card"><b>Statistik Kamu</b><div class="donat" style="--p:${win}%"></div><small>Win rate</small><strong>${win}%</strong><small>Total main: ${m.main||0}</small></div><div class="card"><b>Aktivitas Terbaru</b><p></p></div>`;
 rangkum.querySelector('p').textContent=h[0]?h[0].text||h[0]:'Belum ada pertandingan.';
 if(p=='profil'){let z=document.getElementById('capai');if(!z){z=document.createElement('div');z.id='capai';z.className='card';profil.append(z)}
  z.innerHTML=`<b>Pencapaian · Win rate ${win}%</b><div class="lencana">${[['Pemula','Main 1 kali',m.main>=1],['Ahli Taktik','10 puzzle',m.puzzle>=10],['Pemenang','Menang 5 kali',m.menang>=5],['Grandmaster','Menang 25 kali',m.menang>=25]].map(([a,b,ok])=>`<div class="${ok?'':'kunci'}"><i>${ok?'★':'🔒'}</i><b>${a}</b><br>${b}</div>`).join('')}</div>`}};
const show1=show;show=()=>{show1();const h=ambil('catur',[]);if(!h.length)return;list.textContent='';h.forEach(g=>{const e=baris(g,true);if(g.mv)e.onclick=()=>{go('replay');putar(g)};list.append(e)})};
// menyerah dan tawaran remis
const akhiri=document.createElement('div');akhiri.id='akhiri';akhiri.innerHTML='<button id="serah">⚑ Menyerah</button><button id="remis">½ Remis</button>';$('game').append(akhiri);
const tawan=document.createElement('div');tawan.id='tawan';$('game').append(tawan);
serah.onclick=()=>{if(over)return;dialog('Yakin menyerah?',[['Ya, menyerah',()=>end(`${name(AI?HUM:S.turn)} menyerah. ${name(opp(AI?HUM:S.turn))} menang`)],['Lanjut main',()=>{}]])};
remis.onclick=()=>{if(over||(AI&&S.turn!=HUM))return;if(!AI)return dialog('Setuju remis?',[['Setuju',()=>end('Remis: kesepakatan')],['Tolak',()=>{}]]);
 if(hist.length>=20&&Math.abs(evalB(S))<80)end('Remis: kesepakatan');else dialog('Bot menolak remis',[['Lanjut main',()=>{}]])};
const sync5=sync;sync=function(){sync5();const sisa=c=>{const a=S.b.filter(p=>p&&p.c==c).map(p=>p.t);return[...'qrrbbnnpppppppp'].filter(t=>{const i=a.indexOf(t);if(i<0)return true;a.splice(i,1)}).map(t=>({q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}[t])).join('')};
 tawan.innerHTML=`<b>Bidak Tertangkap</b><small><br>Putih</small><p>${sisa('w')}</p><small>Hitam</small><p>${sisa('b')}</p>`};
side.querySelector('[data-go=menu]').classList.add('aktif');render('menu');
