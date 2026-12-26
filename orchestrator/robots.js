/* Thirty old robots, all different. robot(i) returns an SVG string. Each one combines a head, a hat, glasses, a shawl, feet and something in her hand. */
{
const INK='#2e0b1a';
const BODY=['#e4572e','#f0b429','#5fa8a0','#f7a1b5','#b7c36b','#c9896b','#8f6fae','#f58f4b','#d9c7a0','#6f9bd1'];
const YARN=['#127475','#b83b5e','#f0b429','#ffe9df','#7a4a8c','#e4572e','#2f6b4f'];
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const l=(d,c=INK,w=2.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2.5"/>`;
// heads fill about x 36-84, y 32-72
const HEAD=[
 b=>p('M38 34h44v38H38z',b)+l('M44 66h32'),
 b=>p('M44 33h32l9 39H35z',b)+c(33,56,4,'#ffe9df')+c(87,56,4,'#ffe9df'),
 b=>p('M30 38h60v32H30z',b)+l('M82 45v3M82 53v3'),
 b=>p('M46 32h28l12 20-12 20H46L34 52z',b),
 b=>p('M36 72V50q0-18 24-18t24 18v22z',b)+l('M36 66h48'),
 b=>p('M40 36q20-7 40 0v33q-20 7-40 0z',b)+l('M40 44q20 6 40 0'),
 b=>p('M42 32h36v10h8v30H34V42h8z',b)];
const EYES=[l('M47 53q4 4 8 0M65 53q4 4 8 0'),l('M47 50l7 6M54 50l-7 6M66 53h8'),l('M46 52h9M65 52h9')+l('M46 47l9 2M74 47l-9 2'),c(51,53,3,INK)+l('M65 54q4-5 8 0'),l('M47 55q4-6 8 0M65 55q4-6 8 0')];
const MOUTH=[l('M52 66q8 5 16 0'),l('M51 66l4-3 4 3 4-3 4 3 3-3'),p('M52 63h16v5H52z','#ffe9df')+l('M57 63v5M63 63v5'),l('M54 67q6-5 12 0'),l('M53 65h14')+l('M67 65l3-2')];
const GLASS=[
 l('M42 53a8 8 0 1 0 16 0a8 8 0 1 0-16 0M62 53a8 8 0 1 0 16 0a8 8 0 1 0-16 0M58 53h4'),
 l('M43 53h15q0 8-7 8t-8-8zM62 53h15q0 8-7 8t-8-8zM58 53h4')+l('M43 53q-12 16-4 34','#f0b429',2),
 l('M41 46h18v14H41zM61 46h18v14H61z',INK,4),
 l('M59 53a10 10 0 1 0 20 0a10 10 0 1 0-20 0',INK,3.5)+l('M78 60l9 14',INK,3.5),
 l('M42 56a7 6 0 1 0 14 0a7 6 0 1 0-14 0M64 56a7 6 0 1 0 14 0a7 6 0 1 0-14 0M56 56h8')+l('M43 42a7 5 0 1 0 14 0a7 5 0 1 0-14 0M63 42a7 5 0 1 0 14 0a7 5 0 1 0-14 0M57 42h6','#b83b5e')];
const HAT=[
 y=>p('M36 35q2-20 24-20t24 20q-24 6-48 0z',y)+c(60,13,6,'#ffe9df')+l('M46 21l3 13M60 18v17M74 21l-3 13',INK,1.8),
 y=>p('M26 34q34 8 68 0-6-5-16-5-2-14-18-14t-18 14q-10 0-16 5z','#f3d27a')+l('M43 27q17 5 34 0',y,5)+c(77,23,5,'#e4572e'),
 y=>c(60,20,13,y)+l('M49 15q12 4 21 14M52 28q10-3 19-12M60 7q-4 12 2 26','#ffe9df',2)+l('M38 6l36 27M82 6L48 33','#c9896b',3),
 y=>p('M46 12h28l12 22H34z',y)+l('M52 13l-6 20M60 13v20M68 13l6 20','#ffe9df',2)+l('M37 36v4M45 36v4M53 36v4M67 36v4M75 36v4M83 36v4',y,3),
 y=>p('M42 33V18h36v15z','#d9c7a0')+l('M78 22h15','#7a3b22',5)+p('M39 18h42l-3-5H42z','#d9c7a0')+c(60,11,3,y),
 y=>p('M37 33q5-18 23-18t23 18q-4-4-8 0-4-4-8 0-4-4-7 0-4-4-8 0-4-4-8 0-3-4-7 0z','#ffe9df')+c(50,24,2,y)+c(60,21,2,y)+c(70,24,2,y),
 y=>p('M24 30Q28 4 60 4t36 26q-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0z',y)+l('M60 4V1M60 28v6'),
 y=>p('M40 33q3-14 20-14t20 14z',y)+p('M77 24q10 0 8 9H75z',y)+p('M43 26q-10-3-9 4t8 5z',y)+c(60,17,3,'#ffe9df')+l('M52 25h2M60 23v2M68 25h2')];
const body=(b,y,k)=>{const f={0:l('M46 88h28M42 97h36','#ffe9df',2),1:c(48,92,2,'#ffe9df')+c(60,97,2,'#ffe9df')+c(72,92,2,'#ffe9df'),2:l('M42 90l6 7 6-7 6 7 6-7 6 7 6-7','#ffe9df',2)}[k%3];
 return p('M56 72h8v8h-8z','#d9c7a0')+p('M38 82h44l5 46H33z',b)+c(60,116,4,'#ffe9df')+p('M34 80q26-9 52 0l7 20-10 6q-12-4-23 2-11-6-23-2l-10-6z',y)+f+l('M29 101v6M35 106v6M44 106v6M53 107v6M67 107v6M76 106v6M85 106v6M91 101v6',y,3)};
const FEET=[
 y=>p('M36 142q0-8 9-8h9v10H36zM66 144v-10h9q9 0 9 8v2z',y)+c(42,137,2.5,'#ffe9df')+c(78,137,2.5,'#ffe9df')+l('M48 128v6M72 128v6'),
 ()=>c(44,137,8,INK)+c(76,137,8,INK)+c(44,137,3,'#ffe9df')+c(76,137,3,'#ffe9df'),
 y=>l('M46 128l6 3-10 3 10 3-10 3 8 4')+p('M66 144v-10h9q9 0 9 8v2z',y)+l('M72 128v6'),
 ()=>p('M34 131h52v7H34z','#7a3b22')+c(41,141,4,'#b7c36b')+c(60,141,4,'#b7c36b')+c(79,141,4,'#b7c36b')];
const arm=l('M86 92q10 4 12 14',INK,5),armL=l('M34 92q-9 5-11 14',INK,5);
const ITEM=[
 y=>arm+armL+l('M100 143V100q0-9 8-9t8 8','#7a3b22',5),
 y=>arm+armL+p('M88 106h22v20H88z',y)+l('M88 111h22M88 116h22M88 121h22','#ffe9df',1.8)+l('M84 100l24 10M114 100l-24 10','#c9896b',3)+c(110,138,6,y)+l('M108 126q8 4 3 8',y,2),
 y=>arm+armL+p('M91 104h18l-3 13H94z','#ffe9df')+l('M109 107q7 1 4 6h-5')+l('M96 99q-3-4 0-7M103 99q-3-4 0-7','#ffe9df',2),
 y=>arm+armL+p('M88 114h26l3 22H85z',y)+l('M94 114q1-12 7-12t7 12')+c(101,121,2.5,'#f0b429'),
 y=>arm+armL+p('M95 92h11v24H95z',INK)+c(100.5,97,2,'#e4572e')+l('M98 103h5M98 108h5','#ffe9df',2)+l('M112 92q4 3 0 7M116 88q7 7 0 15','#ffe9df',2),
 y=>arm+armL+p('M100 112L84 92q16-14 32 0z',y)+l('M100 112l-9-24M100 112V84M100 112l9-24M100 112v10',INK,1.8),
 y=>arm+armL+p('M85 110h30v4H85z','#ffe9df')+p('M89 110q2-13 11-13t11 13z','#c9896b')+l('M94 104q6 4 12 0',INK,1.8),
 y=>arm+armL+p('M80 98l16 4 18-5v22l-18 5-16-4z','#ffe9df')+l('M96 102v22M84 105l8 2M84 111l8 2M101 106l9-2M101 112l9-2',INK,1.6),
 y=>arm+armL+p('M92 118h16l-2 14H94z','#c9593a')+l('M100 118v-16','#2f6b4f',3)+p('M100 108q-12-2-12-12 12 0 12 12zM100 104q11-3 11-13-11 1-11 13z','#6fae6b'),
 y=>arm+armL+l('M100 106V94','#7a3b22',4)+c(100,88,8,'#d9c7a0')+l('M95 85h10M94 89h12',INK,1.5)+l('M110 80l5-4M111 88h6','#ffe9df',2)];
const JEWEL=[y=>[[44,79],[49,84],[55,87],[61,88],[67,87],[73,84],[78,79]].map(([a,b])=>c(a,b,3,y)).join(''),
 y=>c(60,84,5.5,y)+c(60,84,2,'#ffe9df')];
const EAR=y=>c(34,68,3,y)+c(86,68,3,y);
window.robot=i=>{i=((i%30)+30)%30;const b=BODY[(i*3+(i/10|0))%10],y=YARN[(i*2+(i/7|0)+1)%7];
 return `<svg viewBox="0 0 122 150" aria-hidden="true">${FEET[(i+(i/4|0))%4](y)}${body(b,y,i)}${ITEM[i%10](YARN[(i+4)%7])}${JEWEL[i%3?0:1](YARN[(i*2+(i/7|0)+3)%7])}${HEAD[i%7](b)}${EAR(YARN[(i+2)%7])}${EYES[(i*2+1)%5]}${MOUTH[(i*3+2)%5]}${GLASS[(i+(i/5|0))%5]}${HAT[i%8](YARN[(i*2+3+(i/8|0))%7])}</svg>`};
}
