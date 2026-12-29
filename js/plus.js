// ===== grafis HD =====
const opsi=()=>ambil('caturOpsi',{}),lin=c=>new THREE.Color(c).convertSRGBToLinear();
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.82;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setPixelRatio(opsi().hemat?1:Math.min(devicePixelRatio,3));
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.intensity=1.3;scene.children.filter(o=>o.isHemisphereLight).forEach(h=>h.intensity=.35);
if(!tanpa3d){const e=new THREE.Scene();e.background=lin(0x1a2a30);[[0xffffff,0,9,0,8,1,8],[0xffd59a,-9,3,0,1,5,9],[0x9fdcff,9,3,0,1,5,9],[0xffffff,0,4,-9,6,3,1]].forEach(([c,x,y,z,w,h,d])=>{const m=new THREE.Mesh(box(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);e.add(m)});scene.environment=new THREE.PMREMGenerator(R).fromScene(e,.04).texture}
function marmer(dasar,urat){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle=dasar;g.fillRect(0,0,512,512);g.strokeStyle=urat;
 for(let i=0;i<60;i++){g.globalAlpha=Math.random()*.3;g.lineWidth=Math.random()*3;g.beginPath();let x=Math.random()*512,y=Math.random()*512;g.moveTo(x,y);for(let k=0;k<8;k++)g.lineTo(x+=Math.random()*70-20,y+=Math.random()*70-35);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const TEMA_PAPAN={marmer:[['#c2ab7e','#8a7248'],['#173f36','#6fa893']],kayu:[['#d9b57e','#9a6a35'],['#6b4023','#2c170a']],obsidian:[['#b9c3c9','#56636b'],['#151b20','#56707c']]};
function papan3d(){const t=TEMA_PAPAN[opsi().papan||'kayu'].map(a=>marmer(...a));tiles.forEach((m,i)=>m.material=new THREE.MeshPhysicalMaterial({map:t[(i%8+(i>>3))%2],roughness:.2,metalness:.05,clearcoat:1,clearcoatRoughness:.1}))}
const emas=new THREE.MeshStandardMaterial({color:lin(0xe8b96a),metalness:1,roughness:.22});
const kayuTua=new THREE.MeshStandardMaterial({color:lin(0x3a2012),roughness:.4,metalness:.15});
[[9.2,.16,.14,0,4.55],[9.2,.16,.14,0,-4.55],[.14,.16,9.2,4.55,0],[.14,.16,9.2,-4.55,0]].forEach(([w,h,d,x,z])=>scene.add(mesh(box(w,h,d),kayuTua,x,0,z)));
scene.add(mesh(new THREE.CylinderGeometry(5.9,6.2,.3,96),new THREE.MeshStandardMaterial({color:lin(0x0d181c),metalness:.7,roughness:.3}),0,-.62,0));
const TINGGI={p:.62,r:.78,n:.6,b:.95,q:1.2,k:1.32};
piece=function(t,c){const g=new THREE.Group(),warna=+CFG?.tema?TH[c]:c=='w'?0xe6c68e:0x2b190e;
 const m=new THREE.MeshPhysicalMaterial({color:lin(warna),roughness:c=='w'?.22:.14,metalness:c=='w'?.08:.45,clearcoat:1,clearcoatRoughness:.08});
 const h=TINGGI[t],r={p:.3,r:.35,n:.35,b:.34,q:.38,k:.39}[t];
 const putar=(pts,mm=m)=>g.add(mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),72),mm));
 putar([[0,0],[r,0],[r+.015,.04],[r,.09],[r*.82,.11],[r*.86,.16],[r*.62,.2],[r*.46,.3],[r*.34,h*.55],[r*.32,h*.8],[r*.56,h*.84],[r*.58,h*.88],[r*.34,h*.93],[r*.3,h],[0,h]]);
 const cincin=(rad,y)=>{const o=mesh(new THREE.TorusGeometry(rad,.018,12,64),emas,0,y,0);o.rotation.x=Math.PI/2;g.add(o)};cincin(r*.86,.13);cincin(r*.54,h*.86);
 const bola=(rad,y,mm=m,sy=1)=>{const o=mesh(new THREE.SphereGeometry(rad,48,32),mm,0,y,0);o.scale.y=sy;g.add(o)};
 if(t=='p')bola(.17,h+.13);
 if(t=='b'){bola(.17,h+.2,m,1.45);bola(.055,h+.5,emas)}
 if(t=='r'){putar([[0,h],[.24,h],[.29,h+.08],[.29,h+.2],[.21,h+.2],[.2,h+.1],[0,h+.1]]);for(let i=0;i<6;i++){const a=i*Math.PI/3,o=mesh(box(.11,.1,.08),m,Math.sin(a)*.25,h+.24,Math.cos(a)*.25);o.rotation.y=a;g.add(o)}}
 if(t=='q'){putar([[0,h],[.16,h],[.28,h+.22],[.2,h+.2],[0,h+.22]]);for(let i=0;i<10;i++){const a=i*Math.PI/5,o=mesh(new THREE.SphereGeometry(.035,16,12),emas,Math.sin(a)*.27,h+.24,Math.cos(a)*.27);g.add(o)}bola(.09,h+.3,emas)}
 if(t=='k'){putar([[0,h],[.17,h],[.25,h+.2],[.12,h+.24],[0,h+.26]]);g.add(mesh(box(.07,.3,.07),emas,0,h+.4,0),mesh(box(.22,.07,.07),emas,0,h+.43,0))}
 if(t=='n'){const s=new THREE.Shape();s.moveTo(-.2,0);s.bezierCurveTo(-.2,.22,.02,.26,.02,.4);s.bezierCurveTo(-.08,.36,-.18,.3,-.28,.3);s.quadraticCurveTo(-.4,.34,-.37,.46);s.bezierCurveTo(-.26,.54,-.18,.68,-.08,.76);s.lineTo(-.04,.92);s.lineTo(.06,.8);s.bezierCurveTo(.3,.74,.36,.4,.25,0);
  const o=mesh(new THREE.ExtrudeGeometry(s,{depth:.16,bevelThickness:.07,bevelSize:.045,bevelSegments:8,curveSegments:40}),m,0,h-.06,-.08);g.add(o);
  for(const z of[-.155,.155])g.add(mesh(new THREE.SphereGeometry(.028,16,12),emas,-.13,h+.62,z));
  for(let i=0;i<5;i++){const k=mesh(new THREE.ConeGeometry(.045,.17,12),emas,.2+i*.02,h+.72-i*.13,0);k.rotation.z=-1.1-i*.1;g.add(k)}
  g.rotation.y=c=='w'?-Math.PI/5:Math.PI/5}
 g.userData={t,c};return g};
// ===== efek =====
const kilat=()=>{if(opsi().efek===false)return;const d=document.createElement('div');d.className='flash';document.body.append(d);setTimeout(()=>d.remove(),500)};
const burst1=burst;burst=function(p,c){burst1(p,c);if(opsi().efek===false)return;kilat();
 const tiang=mesh(new THREE.CylinderGeometry(.34,.34,6,32,1,true),new THREE.MeshBasicMaterial({color:0xffd28a,transparent:true,blending:THREE.AdditiveBlending,side:2,depthWrite:false}),p.x,3,p.z);tiang.castShadow=false;tiang.userData={ring:true,l:30,m:30};scene.add(tiang);parts.push(tiang);
 for(let i=0;i<3;i++)setTimeout(()=>wave(p,0xffd28a),i*110)};
const merah=new THREE.PointLight(0xff3020,0,6);scene.add(merah);
setInterval(()=>{if(!running||!S)return;const k=inCheck(S,S.turn);if(k)merah.position.copy(at(S.b.findIndex(p=>p&&p.t=='k'&&p.c==S.turn))).setY(1.4);merah.intensity=k?1.5+Math.sin(Date.now()/110):0},40);
// ===== mode sulit: tanpa penunjuk arah & petunjuk =====
const sync1=sync;sync=function(){sync1();if((AI&&LV==3)||opsi().arah===false)marks.children.filter(r=>[0xffa000,0xff3b67].includes(r.material.color.getHex())).forEach(r=>marks.remove(r))};
const siap=f=>(...a)=>{papan3d();f(...a);$('hint').disabled=AI&&LV==3;objs.forEach(o=>scene.remove(o));objs.clear();sync()};
window.begin3d=siap(window.begin3d);window.resume3d=siap(window.resume3d);
beep=function(f,d=.12){const v=(opsi().volume??70)/100;if(!sound||!v)return;try{ac=ac||new AudioContext();[1,1.5].forEach((k,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.04;o.type=i?'sine':'triangle';o.frequency.value=f*k;g.gain.setValueAtTime(.2*v,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.6);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.6)})}catch(e){}};
