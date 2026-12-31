'use strict';
const pins138=[15,14,13,12,11,10,9,7];
function grade(low,high,maxLow,minHigh){
 const empty=x=>x==null||String(x).trim()==='';
 const result=(label,margin=null)=>({label,margin});
 const a=Number(maxLow),b=Number(minHigh);
 if([maxLow,minHigh].some(empty)||![a,b].every(Number.isFinite)||a>=b)return result('无效');
 if([low,high].some(empty))return result('缺测');
 if(![Number(low),Number(high)].every(Number.isFinite))return result('无效');
 const m=Math.min(a-Number(low),Number(high)-b);
 if(!Number.isFinite(m))return result('无效');
 return result(m>=0?'通过':'超限',m);
}
if(typeof module!=='undefined')module.exports={pins138,grade};

