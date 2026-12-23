const fs=require('fs'),path=require('path'),SIM=require('../game/sim.js'),C=require('../game/campaign.js'),good=require('./bot.cjs');
for(let i=1;i<=10;i++)require('../game/ch'+i+'.js');
const z={dmg:0,wall:0,energy:0,spray:0},lost=[];
for(const D of C.DAYS){const S=SIM.create(D.night,z);let i=0;while(!S.over&&i<108000){if(i++%30===0)good(S);SIM.step(S);S.events.length=0;}if(S.over!=='win')lost.push(D.id);}
console.log('không nâng cấp, bot khá thua:',lost.join(' ')||'không đêm nào');