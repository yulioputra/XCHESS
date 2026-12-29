const ambil=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}},simpan=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
const tambah=k=>{const m=ambil('caturMisi',{});m[k]=(m[k]||0)+1;simpan('caturMisi',m)};
const MISI=[['main','Selesaikan 3 pertandingan',3],['menang','Kalahkan komputer 1 kali',1],['makan','Makan 20 bidak',20],['rokade','Lakukan rokade 2 kali',2],['petunjuk','Pakai petunjuk 3 kali',3]];
function render(p){const m=ambil('caturMisi',{}),done=MISI.filter(([k,,n])=>(m[k]||0)>=n).length;
 halo.textContent='Halo, '+ambil('caturNama','Pemain')+'. Level '+(done+1);
 if(p=='misi')mlist.innerHTML=MISI.map(([k,t,n])=>{const v=Math.min(n,m[k]||0);return `<div class="card"><b>${t}</b><progress max="${n}" value="${v}"></progress><small>${v}/${n}${v==n?' · selesai':''}</small></div>`}).join('');
 if(p=='profil'){pname.value=ambil('caturNama','Pemain');pinfo.textContent=`Level ${done+1} · ${done}/${MISI.length} misi selesai · ${m.main||0} pertandingan`}}
pname.oninput=()=>simpan('caturNama',pname.value.replace(/[<>&"]/g,'')||'Pemain');
for(const k of['suara','efek','atas']){const c=document.getElementById('o_'+k);c.checked=ambil('caturOpsi',{})[k]??k!='atas';c.onchange=()=>simpan('caturOpsi',{...ambil('caturOpsi',{}),[k]:c.checked})}
render('menu');
function go(p){if(p!='game'&&window.stop3d)stop3d();for(const i of['menu','setup','cara','riwayat','profil','misi','opsi','replay','puzzle','game'])document.getElementById(i).hidden=i!=p;if(p=='menu')document.getElementById('resume').hidden=!saved();if(p=='riwayat')show();render(p)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();if(a.dataset.lawan){lawan.value=a.dataset.lawan;lv.hidden=wr.hidden=a.dataset.lawan!='ai';nm2.hidden=!wr.hidden;n1.value=ambil('caturNama','Pemain')}go(a.dataset.go)});
function saved(){try{return JSON.parse(localStorage.caturSave)}catch(e){}}
function show(){let t=[0,0,0];try{t=JSON.parse(localStorage.caturStat)||t}catch(e){}stat.textContent=`Lawan komputer: ${t[0]} menang, ${t[1]} kalah, ${t[2]} remis`;let a=[];try{a=JSON.parse(localStorage.catur||"[]")}catch(e){}list.textContent=a.length?"":"Belum ada pertandingan. Mainkan satu dulu.";a.forEach(g=>{const p=document.createElement(g.mv?'button':'p');p.className='item';p.textContent=g.text||g;if(g.mv)p.onclick=()=>{go('replay');putar(g)};list.append(p)})}
del.onclick=()=>{if(!confirm("Hapus semua riwayat dan statistik?"))return;try{localStorage.removeItem("catur");localStorage.removeItem("caturStat")}catch(e){}show()};
document.getElementById('resume').hidden=!saved();
document.getElementById('resume').onclick=()=>{const d=saved();if(d&&window.resume3d){go('game');resume3d(d)}};
form.onsubmit=e=>{e.preventDefault();if(!window.begin3d)return alert(window.THREE?'Game gagal dimuat. Kirim pesan ini: '+(window.galat||'tidak diketahui'):'File three.min.js tidak ditemukan. Upload folder js/vendor ke GitHub, lalu muat ulang.');go('game');begin3d(new FormData(form))};