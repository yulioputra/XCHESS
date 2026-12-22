importScripts('engine.js');
onmessage=e=>{const{id,s,level,mv}=e.data;
 if(!mv)return postMessage({id,move:bestMove(s,level)});
 let p=startState();mv.forEach((m,i)=>{postMessage({i,r:analyzeMove(p,m)});p=apply(p,m)});postMessage({done:true})};
