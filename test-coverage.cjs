const assert=require('node:assert/strict');
const {chips}=require('./lab');
const {decode,inject,faults,coverage,addresses,minimal}=require('./coverage');
const rows=chips['74HC138'].rows;
const bin=(v,w)=>v.toString(2).padStart(w,'0');
for(const [input,out] of rows){
  const x=parseInt(input,2);
  assert.equal(bin(decode(x),8),out);
  for(const f of faults){
    // 独立参照原真值表，用字符替换注入故障。
    const data=(f.i<6?input:out).split('');
    data[data.length-1-(f.i<6 ? f.i : f.i-6)]=String(f.value);
    const exp=f.i<6?rows[parseInt(data.join(''),2)][1]:data.join('');
    assert.equal(bin(inject(x,f),8),exp);
  }
}
assert.equal(coverage([]).count,0);
assert.equal(coverage(addresses).count,25);
assert.equal(coverage(minimal).count,28);
assert.equal(coverage([32,32]).results[12].hits.length,0);
for(const v of minimal)assert.ok(coverage(minimal.filter(w=>w!==v)).count<28);
for(const n of [64,-1,0.5,NaN])assert.throws(()=>decode(n));
console.log('PASS 64 vectors × 28 faults, 11 essential rows');
