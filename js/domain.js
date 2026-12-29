// ===== tata letak The Grandmaster's Domain =====
const JUDUL={setup:['LAWAN KOMPUTER','Uji nalarmu.','Pilih tingkat tantangan. Setiap lawan punya ritme bermain berbeda.'],profil:['PROFIL PEMAIN','Nama dibangun lewat langkah.','Identitas, statistik, dan pencapaianmu.'],misi:['MISI','Target di depan mata.','Selesaikan misi dan naikkan level.'],puzzle:['PUZZLE','Temukan langkah kunci.','Latihan taktik, satu soal tiap hari.'],riwayat:['RIWAYAT','Setiap langkah tercatat.','Buka, putar ulang, dan analisis.'],replay:['PUTAR ULANG','Pelajari jalannya laga.','Telusuri langkah demi langkah.'],opsi:['PENGATURAN','Atur arenamu.','Suara, bahasa, papan, dan grafis.'],cara:['PANDUAN','Kenali permainannya.','Aturan singkat dan kontrol.']};
for(const[id,[k,j,s]]of Object.entries(JUDUL)){const p=document.getElementById(id),h=document.createElement('div');h.className='tajuk';h.innerHTML=`<small>${k}</small><h1>${j}</h1><p>${s}</p>`;p.prepend(h);p.querySelectorAll(':scope>h2,:scope>.lambang').forEach(e=>{if(id!='puzzle'&&id!='replay')e.hidden=true})}
const kop=document.createElement('header');kop.id='kop';kop.innerHTML='<a href="#" data-go="menu"><i>♞</i><b>XCHESS</b></a><small>THE GRANDMASTER’S DOMAIN</small><a href="#" data-go="cara" class="tl">Panduan</a><a href="#" data-go="opsi" aria-label="Pengaturan">☰</a>';document.body.prepend(kop);
const go5=go;go=p=>{go5(p);if(p=='setup'){const t=document.querySelector('#setup .tajuk'),ai=lawan.value!='teman';t.querySelector('small').textContent=ai?'LAWAN KOMPUTER':'MAIN BERDUA';t.querySelector('h1').textContent=ai?'Uji nalarmu.':'Satu papan, dua pikiran.'}};
menu.querySelector('.atas').insertAdjacentHTML('afterend','<div class="tajuk"><small>BERANDA</small><h1>Satu langkah.<br>Seribu kemungkinan.</h1><p>Pilih arena, asah insting, dan bangun reputasimu sebagai pemain.</p></div>');
menu.querySelector('.sapa').innerHTML='<small>THE GRANDMASTER’S DOMAIN</small><h2>Think beyond<br>the next move.</h2><p>Masuki arena strategi XCHESS.</p><a class="go" href="#" data-go="setup" data-lawan="ai">MULAI BERMAIN</a>';
const kartuN=menu.querySelector('nav.stack');kartuN.insertAdjacentHTML('beforeend','<a class="item" href="#" data-go="misi"><b>Misi</b><small>Target dan pencapaian</small></a>');

// ===== arena 3D sinematik (tidak dipakai pada grafis Performa) =====
if(mutu=='tinggi'){const cahaya=(g,c,o)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:2}));scene.add(m);return m};
 const cincin=[[6.3,.022,0x9a7436,.6],[6.75,.01,0x3f6f64,.6],[7.3,.007,0x8a6a34,.35]].map(([r,t,c,o])=>{const m=cahaya(new THREE.TorusGeometry(r,t,8,160,Math.PI*1.7),c,o);m.rotation.x=Math.PI/2;m.position.y=-.45;return m});
 const n=260,pos=new Float32Array(n*3).map((_,i)=>i%3==1?Math.random()*5:(Math.random()-.5)*13),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const debu=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd28a,size:.05,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(debu);
 const sorot=cahaya(new THREE.CylinderGeometry(.25,.46,3.2,32,1,true),0xffd28a,.16),jejak=[0,1].map(()=>cahaya(new THREE.PlaneGeometry(.94,.94),0xd7ad69,.28));jejak.forEach(m=>m.rotation.x=-Math.PI/2);
 const lampu=new THREE.SpotLight(0xffe2b0,.9,22,.6,.7);lampu.position.set(0,11,0);scene.add(lampu);
 setInterval(()=>{if(!running||d2||document.hidden)return;const t=performance.now()/1000;cincin.forEach((m,i)=>m.rotation.z=t*(i%2?-.22:.14));debu.rotation.y=t*.03;debu.position.y=Math.sin(t*.5)*.25;
  sorot.visible=sel!=null;if(sel!=null){sorot.position.copy(at(sel)).setY(1.6);sorot.material.opacity=.13+Math.sin(t*5)*.05}
  jejak.forEach((m,i)=>{m.visible=!!lastMove;if(lastMove)m.position.copy(at(i?lastMove.t:lastMove.f)).setY(.062)});bangun(80)},42)}
// Menyerah dan Remis masuk panel "Lainnya" supaya tidak menutupi papan
serah.innerHTML='<i>⚑</i><span>Menyerah</span>';remis.innerHTML='<i>½</i><span>Remis</span>';$('sheet').append(serah,remis);document.getElementById('akhiri').remove();
