'use strict';
const signalPins=[1,2,3,4,5,6,7,10,11,12,13,14,15,16];
function auditLog(text){
 const pins=Object.fromEntries(signalPins.map(n=>[n,{status:'缺测',rows:[]}]));
 const extra=[];
 text.split(/\r?\n/).forEach((line,i)=>{
  if(!line.trim())return;
  const fields=line.trim().split(/[,，\t]/).map(s=>s.trim());
  const p=Number(fields[0]);
  if(!/^\d+$/.test(fields[0])||!signalPins.includes(p)){extra.push(i+1);return}
  const pin=pins[p];pin.rows.push(i+1);
  if(pin.rows.length>1){pin.status='重复';return}
  const valid=s=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)&&Number.isFinite(Number(s));
  if(fields.length!==3||!fields.slice(1).every(valid)){pin.status='格式';return}
  const [,a,b]=fields.map(Number);
  pin.status=a<0||b>0?'极性':a<0.2||a>1.3||b< -1.3||b> -0.2?'越界':'正常';
 });
 return {pins,extra,pass:Object.values(pins).filter(p=>p.status==='正常').length};
}
if(typeof module!=='undefined')module.exports={signalPins,auditLog};
