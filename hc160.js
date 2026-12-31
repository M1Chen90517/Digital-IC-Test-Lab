'use strict';
function step160(q,{mr,pe,cep,cet,d,edge}){
 if(![q,d].every(v=>Number.isInteger(v)&&v>=0&&v<=9)||![mr,pe,cep,cet].every(v=>v===0||v===1)||typeof edge!=='boolean')throw RangeError('BCD / control');
 let why='等待上升沿';
 if(!mr){q=0;why='异步清零'}
 else if(edge){
  if(!pe){q=d;why='同步置数'}
  else if(cep&&cet){q=(q+1)%10;why=q?'加一':'回零'}
  else why='禁止计数';
 }
 return {q,tc:Number(q===9&&cet===1),why};
}
if(typeof module!=='undefined')module.exports={step160};
