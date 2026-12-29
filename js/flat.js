// ===== mode papan 2D: lebih jelas di HP dan ringan =====
const flat=document.createElement('div');flat.id='flat';flat.className='mini';flat.hidden=true;$('game').append(flat);
const tombol=document.createElement('button');tombol.id='dua';$('bot').insertBefore(tombol,$('more'));
let d2=tanpa3d||rendah||!!ambil('caturOpsi',{}).dua;
function lukis2d(){flat.hidden=!d2;$('view').style.visibility=d2?'hidden':'';tombol.innerHTML=`<i><b>${d2?'3D':'2D'}</b></i><span>Papan</span>`;
 if(!d2||!S)return;papan(flat,S,click,sel!=null?[sel]:[]);flat.classList.toggle('balik',AI&&HUM=='b');
 if(sel!=null&&!(AI&&LV==3)&&ambil('caturOpsi',{}).arah!==false)moves(S).filter(m=>m.f==sel).forEach(m=>flat.children[m.t].classList.add('mv'));
 if(inCheck(S,S.turn))flat.children[S.b.findIndex(p=>p&&p.t=='k'&&p.c==S.turn)].classList.add('skak')}
if(tanpa3d)tombol.hidden=true;
tombol.onclick=()=>{d2=!d2;simpan('caturOpsi',{...ambil('caturOpsi',{}),dua:d2});lukis2d();bangun()};
const sync3=sync;sync=function(){sync3();lukis2d()};
const gbr3=R.render;R.render=(s,c)=>{if(!d2)gbr3(s,c)};
