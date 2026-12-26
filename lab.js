const bits=(n,w)=>n.toString(2).padStart(w,'0');
const range=n=>Array.from({length:n},(_,i)=>i);
const chips={
 '74HC138':{input:'G1 /G2B /G2A C B A',pins:'6 5 4 3 2 1',output:'Y7…Y0',out:'7 9 10 11 12 13 14 15',
 rows:range(64).map(n=>[bits(n,6),bits((n>>3)===4?255^(1<<(n&7)):255,8)])},
 '74LS00':{input:'A1 B1 A2 B2 A3 B3 A4 B4',pins:'1 2 4 5 9 10 12 13',output:'Y1…Y4',out:'3 6 8 11',
 rows:range(256).map(n=>[bits(n,8),bits(n,8).match(/../g).map(x=>x==='11'?0:1).join('')])},
 'CD4511':{input:'D C B A',pins:'6 2 1 7',output:'a b c d e f g',out:'13 12 11 10 9 15 14',
 rows:range(16).map(n=>[bits(n,4),bits([126,48,109,121,51,91,95,112,127,123][n]||0,7)])},
 '74HC160':{input:'/MR /PE CEP CET D3…D0',pins:'1 9 7 10 6 5 4 3',output:'Q3…Q0 TC',out:'11 12 13 14 15',rows:[]}
};
let q=0;
for(const word of ['00110000',...range(10).map(n=>'1011'+bits(n,4)),'11010000','11100000',...Array(11).fill('11110000'),'00000000']){
 const [mr,pe,cep,cet]=word.split('').map(Number);
 if(!mr)q=0;
 else if(!pe)q=parseInt(word.slice(4),2);
 else if(cep&&cet)q=(q+1)%10;
 chips['74HC160'].rows.push([word,bits(q,4)+Number(q===9&&cet===1)]);
}
function compare(name,values){
 const rows=chips[name].rows;
 if(values.length!==rows.length)throw Error('期望 '+rows.length+' 行，收到 '+values.length+' 行');
 const errors=[];
 values.forEach((value,i)=>{
  const ref=rows[i][1];
  if(!/^[01]+$/.test(value)||value.length!==ref.length)throw Error('第 '+(i+1)+' 行格式错误');
  [...value].forEach((v,j)=>{if(v!==ref[j])errors.push({row:i+1,pin:chips[name].out.split(' ')[j],expected:ref[j],actual:v})});
 });
 return errors;
}
if(typeof module!=='undefined')module.exports={chips,compare};
