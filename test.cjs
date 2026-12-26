const {chips,compare}=require('./lab.js'),assert=require('node:assert/strict');
let total=0,flips=0;
for(const [name,c] of Object.entries(chips)){
 const values=c.rows.map(x=>x[1]);
 assert.deepEqual(compare(name,values),[]);
 assert.throws(()=>compare(name,values.slice(1)));
 assert.throws(()=>compare(name,values.map(()=>'?')));
 c.rows.forEach(([input,out],i)=>{
  let ref='';
  if(name==='74HC138'){
   ref='11111111';
   if(input.startsWith('100')){
    let j=7-parseInt(input.slice(3),2);ref=ref.slice(0,j)+'0'+ref.slice(j+1);
   }
  }
  if(name==='74LS00')for(let k=0;k<8;k+=2)ref+=Number(!(Number(input[k])&&Number(input[k+1])));
  if(name==='CD4511'){
   const seg=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][i]||'';
   ref=[...'abcdefg'].map(x=>Number(seg.includes(x))).join('');
  }
  if(name==='74HC160'){
   const n=[0,0,1,2,3,4,5,6,7,8,9,9,9,0,1,2,3,4,5,6,7,8,9,0,0][i];
   ref=n.toString(2).padStart(4,'0')+Number([10,11,22].includes(i));
  }
  assert.equal(out,ref);total++;
  for(let j=0;j<out.length;j++){
   values[i]=out.slice(0,j)+(1-Number(out[j]))+out.slice(j+1);
   assert.deepEqual(compare(name,values),[{row:i+1,pin:c.out.split(' ')[j],expected:out[j],actual:values[i][j]}]);
   values[i]=out;flips++;
  }
 });
 console.log(name,c.rows.length);
}
console.log('PASS',total,'vectors',flips,'single-bit faults');
