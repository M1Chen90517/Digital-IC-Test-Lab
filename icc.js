'use strict';
// Scale the decimal text to integer nA before comparing boundaries.
const ICC=(()=>{
  const scale={mA:6,uA:3,'μA':3,'µA':3};
  function parse(text){
    const match=/^([+-]?)(\d+)(?:\.(\d+))?\s*(mA|uA|μA|µA)$/.exec(text.trim());
    if(!match)throw Error('格式应为 5200 uA 或 5.2 mA');
    const [,sign,whole,fraction='',unit]=match;
    const places=scale[unit], tail=fraction.replace(/0+$/,'');
    if(tail.length>places)throw Error('最小分辨率为 1 nA');
    const n=Number(whole+tail.padEnd(places,'0'));
    if(!Number.isSafeInteger(n))throw Error('读数超出可表示范围');
    return sign==='-'?-n:n;
  }
  function evaluate(text,minimum,maximum){
    const lo=parse(minimum+' mA'),hi=parse(maximum+' mA');
    if(!(lo<hi))throw Error('下限应小于上限');
    const rows=[];
    text.split(/\r?\n/).forEach((input,i)=>{
      if(!input.trim())return;
      try{
        const na=parse(input);
        const status=na<=lo?'LOW':na>hi?'HIGH':'PASS';
        rows.push({line:i+1,na,status});
      }catch(e){rows.push({line:i+1,status:'INVALID',reason:e.message})}
    });
    if(!rows.length)throw Error('请填入至少一条带单位的读数');
    return rows;
  }
  function csv(rows){
    return ['line,current_nA,current_mA,status',...rows.map(({line,na,status})=>
      [line,na??'',na===undefined?'':(na/1e6).toFixed(6),status].join(','))].join('\n');
  }
  return {parse,evaluate,csv};
})();
if(typeof module!=='undefined')module.exports=ICC;
