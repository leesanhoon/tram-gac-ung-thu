// Độ bền: mỗi đêm chơi với 6 cách rơi hàng khác nhau, nâng cấp vừa phải, thua thì được trợ sức như trong game.
const SIM=require('../game/sim.js'),C=require('../game/campaign.js'),good=require('./bot.cjs');
for(let i=1;i<=10;i++)require('../game/ch'+i+'.js');
let worst=0;const line=[];
C.DAYS.forEach((D,n)=>{const l=Math.min(5,Math.floor(n/12)),up={dmg:l,wall:l,energy:l,spray:l};let first=0,max=0;
for(let s=0;s<6;s++){let t=0;for(;t<9;t++){const S=SIM.create({...D.night,seed:D.night.seed+s*1000},up,Math.max(0.35,1-0.1*t));let i=0;while(!S.over&&i<108000){if(i++%30===0)good(S);SIM.step(S);S.events.length=0;}if(S.over==='win')break;}first+=t===0;max=Math.max(max,t);}
worst=Math.max(worst,max);if(first<6)line.push(`${D.id}: qua ngay ${first}/6, thua nhiều nhất ${max}`);});
console.log(line.join('\n')||'đêm nào cũng qua ngay');console.log('thua liên tiếp nhiều nhất',worst);process.exit(worst>5?1:0);