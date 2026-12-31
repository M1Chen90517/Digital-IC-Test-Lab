const assert=require('node:assert/strict');
const {signalPins,auditLog:f}=require('./pinlog');
assert.equal(signalPins.length,14);
const full=signalPins.map(p=>p+',0.20,-1.3').join('\r\n');
assert.equal(f(full).pass,14);
for(const n of signalPins){
 for(const [input,status] of [['1.3,-0.2','正常'],['0.19,-0.2','越界'],['1.31,-0.3','越界'],['0.6,-1.31','越界'],['1,-0.19','越界'],['-1,-1','极性'],['1,1','极性'],[',','格式'],['NaN,0','格式'],['0,1,2','格式']]){
  assert.equal(f(n+','+input).pins[n].status,status);
 }
 assert.equal(f(full+'\n'+n+',1,-1').pass,13);
}
assert.deepEqual(f('8,1,-1\n9,1,-1\n17,1,-1\n0,1,-1').extra,[1,2,3,4]);
assert.equal(f('1，0.2，-0.4\n2\t0.2\t-0.2').pass,2);
console.log('14 pins, windows, duplicates, polarity, bad fields OK');
