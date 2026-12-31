'use strict';
const standard=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];
function decode4511(prev,data,le,bl,lt){
 if(![prev,data].every(v=>Number.isInteger(v)&&v>=0&&v<=15)||![le,bl,lt].every(v=>v===0||v===1))throw RangeError('invalid bus');
 const value=le?prev:data;
 const force=!lt?'1111111':!bl||value>9?'0000000':null;
 const std=force||standard[value];
 const ti=force||(value===6?'0011111':value===9?'1110011':std);
 return {value,ti,std};
}
if(typeof module!=='undefined')module.exports={decode4511};
