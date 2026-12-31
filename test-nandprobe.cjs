const assert=require('node:assert/strict');
const {outs,gatePins,failures,probe00}=require('./nandprobe');
const chip=require('./lab').chips['74LS00'];
assert.equal(gatePins.flat().join(' '),chip.pins);
assert.equal(outs.join(' '),chip.out);
for(const row of probe00(outs))assert.equal(row.actual,chip.rows.find(([x])=>x===row.ab.repeat(4))[1]);
for(let k=0;k<16;k++){
 const selected=outs.filter((p,i)=>k&(1<<i));
 for(const f of failures){
  const r=probe00(selected,f);
  assert.equal(r.filter(s=>s.bad.length).length,selected.includes(f.pin)?(f.value?1:3):0);
  for(const s of r)if(s.bad.length)assert.deepEqual(s.bad,[f.pin]);
 }
}
assert.throws(()=>probe00([1]));
console.log('16 probe sets x 8 faults x 4 vectors OK');
