const assert=require('node:assert/strict'),{parse,evaluate,csv}=require('./icc');
const input='-1 uA\n0 mA\n0.001 uA\n\n6999.999 μA\n7000 µA\n7.000001 mA\nbad\n=1+2';
const result=evaluate(input,'0','7');
assert.deepEqual(result.map(x=>x.status),['LOW','LOW','PASS','PASS','PASS','HIGH','INVALID','INVALID']);
assert.equal(result[3].line,5);
assert.equal(result[2].na,1);
assert(!csv(result).includes('=1+2'));
assert.equal(csv(result).split('\n').length,9);
for(let i=0;i<=8000;i++){
  const a=i+' uA',b=(i/1000).toFixed(3)+' mA';
  assert.equal(parse(a),parse(b));
  const expected=i<=80?'LOW':i>7000?'HIGH':'PASS';
  assert.equal(evaluate(a,'0.08','7')[0].status,expected);
}
for(const invalid of ['5','NaN mA','1,2 mA','1 A','0.0001 uA','7.0000001 mA','1e3 uA','<b>1</b> mA'])
  assert.throws(()=>parse(invalid));
assert.throws(()=>evaluate('','0','7'));
assert.throws(()=>evaluate('1 mA','7','7'));
console.log('PASS | 8001 unit pairs, open/closed boundaries, invalid rows and CSV');
