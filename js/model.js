// pemuat .glb ringan untuk model bidak buatan sendiri (posisi, normal, indeks)
const GEO={};
async function muat(t){const buf=await (await fetch(`assets/models/${t}.glb`)).arrayBuffer(),d=new DataView(buf),n=d.getUint32(12,true),
 j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n))),awal=28+n;
 const baca=(i,T,per)=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView];return new THREE.BufferAttribute(new T(buf.slice(awal+v.byteOffset,awal+v.byteOffset+v.byteLength)),per)};
 GEO[t]=j.meshes[0].primitives.map(p=>{const g=new THREE.BufferGeometry();g.setAttribute('position',baca(p.attributes.POSITION,Float32Array,3));g.setAttribute('normal',baca(p.attributes.NORMAL,Float32Array,3));g.setIndex(baca(p.indices,Uint32Array,1));return g})}
const piece0=piece;piece=function(t,c){if(!GEO[t])return piece0(t,c);const g=new THREE.Group(),warna=+CFG?.tema?TH[c]:c=='w'?0xe6c68e:0x2b190e;
 const badan=new THREE.MeshPhysicalMaterial({color:lin(warna),roughness:c=='w'?.22:.14,metalness:c=='w'?.08:.2,clearcoat:1,clearcoatRoughness:.08,side:THREE.DoubleSide});
 GEO[t].forEach((geo,i)=>g.add(mesh(geo,i?emas:badan)));if(t=='n')g.rotation.y=c=='w'?-Math.PI/5:Math.PI/5;g.userData={t,c};return g};
Promise.all([...'prnbqk'].map(muat)).then(()=>{if(running){objs.forEach(o=>scene.remove(o));objs.clear();sync()}}).catch(e=>console.warn('Model .glb tidak termuat, memakai bidak cadangan',e));
