const assert=require('node:assert/strict');
const {decode4511}=require('./latch4511');
const rows=require('./lab').chips.CD4511.rows;
const masks=[126,48,109,121,51,91,31,112,127,115,0,0,0,0,0,0];
for(let p=0;p<16;p++)for(let d=0;d<16;d++)for(let k=0;k<8;k++){
 const r=decode4511(p,d,k>>2,(k>>1)&1,k&1),v=k<4?d:p;
 assert.equal(r.value,v);
 assert.equal(parseInt(r.ti,2),!(k&1)?127:!(k&2)?0:masks[v]);
 assert.equal(r.std,!(k&1)?'1111111':!(k&2)?'0000000':rows[v][1]);
}
assert.throws(()=>decode4511(0,16,0,1,1));
console.log('4511: 2048 latch and display combinations OK');
