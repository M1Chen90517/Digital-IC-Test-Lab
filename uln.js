'use strict';
// PDIP-16. Z refers to the driver, X to an unbiased node.
function channels(inputs,pulls){
 for(const m of [inputs,pulls])if(!Number.isInteger(m)||m<0||m>127)throw RangeError('需要七位掩码');
 return Array.from({length:7},(_,i)=>{
  const input=inputs>>i&1,pull=pulls>>i&1;
  return {pin:i+1,out:16-i,input,pull,driver:input?'L':'Z',node:input?'L':pull?'H':'X'};
 });
}
if(typeof module!=='undefined')module.exports=channels;
