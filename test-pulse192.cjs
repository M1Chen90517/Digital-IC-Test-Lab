const assert=require('node:assert/strict');
const {pulse192}=require('./pulse192'),run=require('./ls192');
for(let i=0;i<10;i++)for(const dir of ['UP','DN']){
 const [a,b,c]=pulse192(i,dir);
 assert.equal(a.q,i);assert.equal(b.q,i);
 assert.equal(c.q,run(['L'+i,dir])[1].q);
 assert.equal(b.up,Number(dir==='DN'));assert.equal(b.dn,Number(dir==='UP'));
 assert.equal(b.co,Number(!(i===9&&dir==='UP')));assert.equal(b.bo,Number(!(i===0&&dir==='DN')));
 for(const s of [a,c])assert.deepEqual([s.up,s.dn,s.co,s.bo],[1,1,1,1]);
 assert.equal(pulse192(c.q,dir==='UP'?'DN':'UP')[2].q,i);
}
for(const q of [-1,10,1.1])assert.throws(()=>pulse192(q,'UP'));
assert.throws(()=>pulse192(9,'down'));
console.log('20 complete pulses / 60 phases and reverse count OK');
