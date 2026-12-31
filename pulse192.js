'use strict';
function pulse192(q,dir){
 if(!Number.isInteger(q)||q<0||q>9||!['UP','DN'].includes(dir))throw RangeError('BCD / direction');
 const idle=n=>({q:n,up:1,dn:1,co:1,bo:1});
 const low=idle(q);
 if(dir==='UP'){low.up=0;if(q===9)low.co=0}
 else {low.dn=0;if(q===0)low.bo=0}
 return [idle(q),low,idle((q+(dir==='UP'?1:9))%10)];
}
if(typeof module!=='undefined')module.exports={pulse192};
