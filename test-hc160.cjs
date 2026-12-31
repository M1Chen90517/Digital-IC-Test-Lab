const assert=require('node:assert/strict');
const {step160}=require('./hc160');
let q=0;
for(const [input,output] of require('./lab').chips['74HC160'].rows){
 const [mr,pe,cep,cet]=Array.from(input,Number);
 const r=step160(q,{mr,pe,cep,cet,d:parseInt(input.slice(4),2),edge:true});
 q=r.q;assert.equal(q.toString(2).padStart(4,'0')+r.tc,output);
}
for(q=0;q<10;q++)for(let d=0;d<10;d++)for(let s=0;s<32;s++){
 const [mr,pe,cep,cet,clk]=Array.from(s.toString(2).padStart(5,'0'),Number);
 let want=q;
 if(clk&&cep&&cet)want=q===9?0:q+1;
 if(clk&&!pe)want=d;
 if(!mr)want=0;
 const r=step160(q,{d,mr,pe,cep,cet,edge:Boolean(clk)});
 assert.equal(r.q,want);assert.equal(r.tc,want===9?cet:0);
}
assert.throws(()=>step160(0,{d:10,mr:1,pe:0,cep:0,cet:0,edge:true}));
console.log('25 reference rows + 3200 states OK');
