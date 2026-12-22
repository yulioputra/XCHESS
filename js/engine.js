const VAL={p:100,n:320,b:330,r:500,q:900,k:0},N=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],D=[[1,1],[1,-1],[-1,1],[-1,-1]],O=[[1,0],[-1,0],[0,1],[0,-1]];
const on=(x,y)=>x>=0&&x<8&&y>=0&&y<8,opp=c=>c=='w'?'b':'w';
function attacked(b,s,by){
 const x=s%8,y=s>>3,at=(dx,dy)=>on(x+dx,y+dy)?b[(y+dy)*8+x+dx]:null,is=(p,t)=>p&&p.c==by&&t.includes(p.t);
 const pd=by=='w'?1:-1;
 if(is(at(1,pd),'p')||is(at(-1,pd),'p')||N.some(d=>is(at(...d),'n'))||[...D,...O].some(d=>is(at(...d),'k')))return true;
 return [[D,'bq'],[O,'rq']].some(([ds,t])=>ds.some(([dx,dy])=>{for(let i=1;on(x+dx*i,y+dy*i);i++){const p=at(dx*i,dy*i);if(p)return is(p,t)}return false}));
}
const inCheck=(s,c)=>attacked(s.b,s.b.findIndex(p=>p&&p.t=='k'&&p.c==c),opp(c));
function apply(s,m){
 const b=s.b.slice(),p=b[m.f];
 if(m.ep!=null)b[m.ep]=null;
 b[m.t]={...p,t:m.promo||p.t,m:true};b[m.f]=null;
 if(m.rf!=null){b[m.rt]={...b[m.rf],m:true};b[m.rf]=null}
 return{b,turn:opp(s.turn),ep:m.dbl??null,half:p.t=='p'||s.b[m.t]?0:s.half+1};
}
function moves(s){
 const out=[],b=s.b,c=s.turn;
 b.forEach((p,f)=>{
  if(!p||p.c!=c)return;
  const x=f%8,y=f>>3,add=(t,e={})=>out.push({f,t,...e});
  if(p.t=='p'){
   const d=c=='w'?-1:1,pa=(t,e={})=>(t<8||t>55)?[...'qrbn'].forEach(promo=>add(t,{...e,promo})):add(t,e);
   const one=f+d*8;
   if(!b[one]){pa(one);if(y==(c=='w'?6:1)&&!b[one+d*8])add(one+d*8,{dbl:one})}
   for(const dx of[-1,1])if(on(x+dx,y+d)){const t=one+dx;if(b[t]&&b[t].c!=c)pa(t);else if(t===s.ep)add(t,{ep:t-d*8})}
   return;
  }
  const slide='brq'.includes(p.t),ds=p.t=='n'?N:p.t=='b'?D:p.t=='r'?O:[...D,...O];
  for(const[dx,dy]of ds)for(let i=1;on(x+dx*i,y+dy*i);i++){
   const t=(y+dy*i)*8+x+dx*i;
   if(!b[t]||b[t].c!=c)add(t);
   if(b[t]||!slide)break;
  }
  if(p.t=='k'&&!p.m&&!attacked(b,f,opp(c)))for(const[rx,dir]of[[7,1],[0,-1]]){
   const rf=y*8+rx,r=b[rf];
   if(!r||r.t!='r'||r.c!=c||r.m)continue;
   let free=true;for(let i=x+dir;i!=rx;i+=dir)if(b[y*8+i])free=false;
   if(free&&!attacked(b,f+dir,opp(c)))add(f+2*dir,{rf,rt:f+dir});
  }
 });
 return out.filter(m=>!inCheck(apply(s,m),c));
}
function evalB(s){let v=0;s.b.forEach((p,i)=>{if(!p)return;const x=i%8,y=i>>3,mid=7-Math.abs(x-3.5)-Math.abs(y-3.5);
 let q=VAL[p.t]+(p.t=='k'?-4*mid:4*mid);if(p.t=='p')q+=5*(p.c=='w'?6-y:y-1);v+=p.c==s.turn?q:-q});return v}
const order=(s,l)=>l.sort((a,b)=>(s.b[b.t]?VAL[s.b[b.t].t]+1:0)-(s.b[a.t]?VAL[s.b[a.t].t]+1:0));
function search(s,d,a,b){
 if(!d){const v=evalB(s);if(v>=b)return v;a=Math.max(a,v)}
 let l=moves(s);
 if(!l.length)return inCheck(s,s.turn)?-1e5-d:0;
 if(!d){l=l.filter(m=>s.b[m.t]);
  for(const m of order(s,l)){if(!attacked(apply(s,m).b,m.t,opp(s.turn)))a=Math.max(a,evalB(s)+VAL[s.b[m.t].t]);if(a>=b)break}return a}
 for(const m of order(s,l)){a=Math.max(a,-search(apply(s,m),d-1,-b,-a));if(a>=b)break}
 return a;
}

function fromFEN(f){const[rows,turn,cr]=f.split(' ');const b=[];let id=0;
 for(const ch of rows.replace(/\//g,''))if(+ch)for(let k=0;k<+ch;k++)b.push(null);else b.push({t:ch.toLowerCase(),c:ch<'a'?'w':'b',id:id++,m:true});
 for(const[flag,k,r]of[['K',60,63],['Q',60,56],['k',4,7],['q',4,0]])if(cr.includes(flag)){b[k].m=false;b[r].m=false}
 return{b,turn,ep:null,half:0}}
const startState=()=>fromFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq');
// kunci posisi: hak rokade dan en passant yang benar-benar bisa dilakukan ikut dihitung
const key=s=>s.b.map(p=>p?p.c+p.t:'-').join('')+s.turn
 +[[60,63],[60,56],[4,7],[4,0]].map(([k,r])=>s.b[k]?.t=='k'&&!s.b[k].m&&s.b[r]?.t=='r'&&!s.b[r].m?1:0).join('')
 +(s.ep!=null&&moves(s).some(m=>m.ep!=null)?s.ep:'');
function bestMove(s,level){
 let list=order(s,moves(s)),best=list[0];const end=Date.now()+1800;
 const max=[1,2,4][level-1],noise=[150,12,0][level-1];
 for(let d=1;d<=max;d++){let bv=-Infinity,cur=null;
  for(const m of list){const v=-search(apply(s,m),d-1,-Infinity,noise?Infinity:-bv)+Math.random()*noise;if(v>bv){bv=v;cur=m}
   if(d>2&&Date.now()>end)return best}
  best=cur;list=[cur,...list.filter(m=>m!==cur)]}
 return best}

// nilai dalam centipawn; kerugian = selisih langkah terbaik dengan langkah yang dimainkan
function analyzeMove(s,m,d=3){const lim=v=>Math.max(-2000,Math.min(2000,v));let bv=-Infinity,best;
 for(const x of order(s,moves(s))){const v=-search(apply(s,x),d-1,-Infinity,-bv);if(v>bv){bv=v;best=x}}
 const same=x=>x.f==m.f&&x.t==m.t&&x.promo==m.promo;
 const pv=same(best)?bv:-search(apply(s,m),d-1,-Infinity,Infinity);
 const loss=Math.max(0,lim(bv)-lim(pv));
 const label=same(best)||!loss?'Terbaik':loss<25?'Sangat bagus':loss<60?'Bagus':loss<130?'Kurang tepat':loss<300?'Kesalahan':'Blunder';
 return{label,loss,best,white:lim(pv)*(s.turn=='w'?1:-1)}}
