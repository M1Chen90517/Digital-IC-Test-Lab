'use strict';
// 位序沿用 lab.js，最低位对应 A 或 Y0。
const nets = ['A','B','C','/G2A','/G2B','G1','Y0','Y1','Y2','Y3','Y4','Y5','Y6','Y7'];
const pins = [1,2,3,4,5,6,15,14,13,12,11,10,9,7];
const faults = nets.flatMap((name,i)=>[0,1].map(value=>({name,pin:pins[i],i,value})));
const addresses = Array.from({length:8},(_,i)=>32+i);
const minimal = [...addresses,0,40,48];

function decode(input){
  if(!Number.isInteger(input)||input<0||input>63) throw RangeError('需要六位输入');
  const enable = (input & 56)===32;
  return enable ? 255 - 2**(input&7) : 255;
}
function force(word,bit,value){
  return value ? word | (1<<bit) : word & ~(1<<bit);
}
function inject(input,fault){
  const good = decode(input);
  return fault.i<6 ? decode(force(input,fault.i,fault.value))
                   : force(good,fault.i-6,fault.value);
}
function coverage(inputs){
  const vectors=[...new Set(inputs)];
  const results=faults.map(fault=>{
    const hits=vectors.filter(v=>decode(v)!==inject(v,fault));
    return {fault,hits};
  });
  return {results,count:results.filter(r=>r.hits.length).length};
}
if(typeof module!=='undefined')module.exports={decode,inject,faults,coverage,addresses,minimal};
