const assert=require('node:assert/strict');
const {pins138,grade}=require('./levels');
assert.equal([...pins138].reverse().join(' '),require('./lab').chips['74HC138'].out);
for(let l=-10;l<=10;l++)for(let h=-10;h<=10;h++){
 const r=grade(400-l,2400+h,400,2400);
 assert.equal(r.label,l>=0&&h>=0?'通过':'超限');
 assert.equal(r.margin,Math.min(l,h));
}
for(const missing of [null,'',' ',undefined])assert.equal(grade(missing,3000,400,2400).label,'缺测');
for(const args of [[1,2,500,50],[1,2,'',3],['a',2,1,2],[1,Infinity,1,2]])assert.equal(grade(...args).label,'无效');
console.log('138 pin order and 441 margin pairs OK');
