'use strict';
const gatePins=[[1,2],[4,5],[9,10],[12,13]],outs=[3,6,8,11];
const failures=outs.flatMap(pin=>[0,1].map(value=>({pin,value})));
function probe00(selected,f){
 if(!selected.every(p=>outs.includes(p))||f&&(!outs.includes(f.pin)||![0,1].includes(f.value)))throw RangeError('output pin / value');
 return ['00','01','10','11'].map(ab=>{
  const y=ab==='11'?0:1;
  const actual=outs.map(p=>f&&f.pin===p?f.value:y);
  const bad=outs.filter((p,i)=>selected.includes(p)&&actual[i]!==y);
  const sample=selected.length?outs.map((p,i)=>selected.includes(p)?actual[i]:'·').join(''):ab.repeat(4);
  return {ab,expected:String(y).repeat(4),actual:actual.join(''),sample,bad};
 });
}
if(typeof module!=='undefined')module.exports={gatePins,outs,failures,probe00};
