'use strict';
// Each event describes a completed pulse. Both count clocks idle high.
function run192(sequence){
 let q=null;
 return sequence.map((op,i)=>{
  if(op==='CLR')q=0;
  else if(/^L[0-9]$/.test(op))q=Number(op[1]);
  else if(q!==null&&(op==='UP'||op==='DN'))q=(q+(op==='UP'?1:9))%10;
  else throw Error('第 '+(i+1)+' 步无效，请先清零或置数');
  return {step:i+1,op,q,bcd:q.toString(2).padStart(4,'0')};
 });
}
if(typeof module!=='undefined')module.exports=run192;
