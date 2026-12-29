const run=require('./ls192'),check=require('node:assert/strict');
for(let q=0;q<10;q++)for(const op of ['UP','DN']){
 const rows=run(['L'+q,...Array(10).fill(op),'CLR']);
 let expected=q;
 for(const row of rows.slice(0,11)){
  check.equal(row.q,expected);check.equal(parseInt(row.bcd,2),expected);
  expected=op==='UP'?(expected===9?0:expected+1):(expected===0?9:expected-1);
 }
 check.equal(rows.at(-1).q,0);
}
check.deepEqual(run(['CLR','DN','UP','L4','DN']).map(x=>x.q),[0,9,0,4,3]);
for(const s of [['UP'],['L10'],['CLR','BAD']])check.throws(()=>run(s));
console.log('PASS 20 full count cycles, wrap, reversal and preset');
