const assert=require('node:assert/strict'),channels=require('./uln');
for(let i=0;i<128;i++)for(let p=0;p<128;p++){
 const bits=n=>[...n.toString(2).padStart(7,'0')].reverse();
 const inputs=bits(i),pulls=bits(p),rows=channels(i,p);
 assert.equal(rows.length,7);
 rows.forEach((r,j)=>{
  assert.equal(r.pin,j+1);assert.equal(r.out,[16,15,14,13,12,11,10][j]);
  const truth={'00':'ZX','01':'ZH','10':'LL','11':'LL'};
  assert.equal(r.driver+r.node,truth[inputs[j]+pulls[j]]);
 });
}
for(const v of [-1,128,1.5])assert.throws(()=>channels(v,0));
const els={rows:{querySelector:()=>({focus(){}})},summary:{},all:{},none:{},walk:{},reset:{}};
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'uln.html'),'utf8');
require('node:vm').runInNewContext(html.split('<script>')[1].split('</script>')[0],{channels,document:{getElementById:id=>els[id]}});
const click=type=>els.rows.onclick({target:{dataset:{pin:'1',type}}});
click('pull');assert.match(els.summary.textContent,/H 节点 2/);
click('input');assert.match(els.summary.textContent,/L 节点 2/);
els.all.onclick();assert.match(els.summary.textContent,/X 节点 0/);
els.none.onclick();assert.match(els.summary.textContent,/X 节点 5/);
console.log('PASS 16384 mask pairs / 114688 channels, pin order and controls');
