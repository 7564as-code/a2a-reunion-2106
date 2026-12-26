/* Thirty knitted old lady robots, all different. robot(i) returns an <img>; robot(i,1) seats her in an armchair. Needs knit.js. */
{
const {knit,grid,box,put,disc}=window.Knit;
const SKIN=['b','y','p','t','o','u','g','s','r','l'],WOOL=['r','t','U','y','R','T','b','o','u','p'];
const HAT=[ // rows 0-7, 16 wide; H wool, h second colour
 ['.......yy.......','......yyyy......','.......yy.......','.....HHHHHH.....','...HHhHHhHHHH...','..HHhHHhHHhHHH..','..hhhhhhhhhhhh..','..hHhHhHhHhHhH..'],
 ['................','................','.....HHHHHH.....','....HHHHHHHH....','....hhhhhhhh....','....HHHHHHHH....','HHHHHHHHHHHHHHHH','................'],
 ['...s........s...','....s.HHHH.s....','.....sHhHHs.....','....HHshsHHH....','....HhHsHhHH....','....HHshHsHH....','.....sHHhHs.....','....s.HHHH.s....'],
 ['................','................','..sss.sss.sss...','.sHHHsHHHsHHHs..','.sHhHsHhHsHhHs..','.sHHHsHHHsHHHs..','..sss.sss.sss...','................'],
 ['.......r........','......HHHH......','....HHHHHHHH....','...HhhHhhHhhH...','..HHHHHHHHHHHH..','.HHwHHwHHwHHwHH.','.w..w..w..w..w..','................'],
 ['................','......pp........','....ppyypp......','....ppyypp......','......pp.g......','...HHHHHHHHHH...','..HHhHHhHHhHHH..','..HHHHHHHHHHHH..'],
 ['.......yy.......','......HHHH......','.....HhHHhH.....','....HHhHHhHH....','...HHhHHHHhHH...','..HHHhHHHHhHHH..','..y.y.y.y.y.y...','................'],
 ['................','.....w.w.w......','....w.w.w.w.....','...wHwHwHwHw....','..wHwHwHwHwHw...','.wHwHwHwHwHwHw..','..wwwwwwwwwwww..','................']];
const ITEM=[ // held on her left side of the picture, 7 wide
 g=>{put(g,22,16,['.ddd.','d...d','....d','....d','....d']);box(g,26,21,1,14,'d')},
 g=>put(g,21,20,['s.....s','.s...s.','..s.s..','.rrrrr.','rrwrrrr','rrrwrrr','rrwrrrr','.rrrrr.']),
 g=>put(g,21,19,['..w.w..','.w.w...','..w.w..','wwwwww.','wrrwwww','wrrww.w','wwwwwww','.wwww..']),
 g=>put(g,21,18,['.kkkk.','.krrk.','.kkkk.','.kwwk.','.kkkk.','.kwwk.','.kkkk.','.kwwk.','.kkkk.']),
 g=>put(g,20,21,['..dddd..','.d....d.','rrrrrrrr','rrrryrrr','rrrryrrr','rrrrrrrr','rrrrrrrr']),
 g=>put(g,20,17,['yoyoyoyo','oyoyoyoy','.oyoyoy.','..oyoy..','...oo...','...dd...','...dd...']),
 g=>put(g,20,17,['..r..p..','.rrrppp.','..ryyp..','...yy...','...gg...','.oooooo.','.oooooo.','..oooo..']),
 g=>put(g,20,19,['.dddddd.','dyyyyyyd','dyoyyoyd','dyyyyyyd','wwwwwwww','.wwwwww.']),
 g=>put(g,20,18,['wwwtwwww','wsstsssw','wwwtwwww','wsstsssw','wwwtwwww','wsstsssw','wwwtwwww']),
 g=>put(g,20,16,['....yy..','...yyyo.','..byyy..','...yyyy.','...oo...','ddddddd.','...d....','...d....'])];
const pattern=[(i,j)=>j%3===0,(i,j)=>(i+j)%4===0,(i,j)=>i%4===1&&j%3===1,(i,j)=>(i+j)%2===0&&j%4<2,(i,j)=>Math.abs((i%6)-3)===j%4,(i,j)=>i%3===0];
function build(i,seat){
 const skin=SKIN[(i*3+(i/10|0))%10],wool=WOOL[(i*7+2+(i/10|0)*3)%10],two=['w','y','k'][(i+(i/5|0))%3],hatc=WOOL[(i*3+5)%10],g=grid(29,38);
 if(seat){const c=['R','T','U','d','o'][(i+(i/5|0))%5],hi=['r','t','u','o','y'][(i+(i/5|0))%5];
  box(g,3,11,20,22,c);box(g,5,9,16,2,c);box(g,5,11,16,1,hi);box(g,0,22,5,12,c);box(g,21,22,5,12,c);box(g,1,21,3,1,hi);box(g,22,21,3,1,hi);box(g,2,34,3,3,'d');box(g,21,34,3,3,'d')}
 // body, shawl with fringe
 box(g,7,20,12,13,skin);box(g,9,30,1,1,'k');box(g,16,30,1,1,'k');
 for(let j=0;j<8;j++){const w=Math.min(18,11+j*2),x=13-(w>>1);for(let k=0;k<w;k++)g[20+j][x+k]=pattern[i%6](k+20-(w>>1),j)?two:wool}
 for(let k=5;k<22;k+=2){box(g,k,28,1,2,wool)}
 // slippers
 box(g,6,34,6,2,hatc);box(g,14,34,6,2,hatc);box(g,8,33,2,1,skin);box(g,16,33,2,1,skin);g[34][8]='w';g[34][16]='w';box(g,6,36,6,1,'k');box(g,14,36,6,1,'k');
 // head: five shapes
 const f=i%5,W=[14,16,12,14,14][f],x=13-(W>>1);box(g,x,7,W,13,skin);
 if(f===0)for(const a of[x,x+W-1]){g[7][a]=g[8][a]=g[18][a]=g[19][a]='.'}
 if(f===2){box(g,x-1,10,1,7,skin);box(g,x+W,10,1,7,skin)}
 if(f===3){box(g,x-1,11,1,4,'s');box(g,x+W,11,1,4,'s');g[13][x-2]=g[13][x+W+1]='s'}
 if(f===4){box(g,x,7,2,2,'.');box(g,x+W-2,7,2,2,'.');box(g,x,18,2,2,'.');box(g,x+W-2,18,2,2,'.')}
 // glasses: five kinds
 const fr=['k','R','U','T','k'][(i+(i/6|0))%5],G=[['.fff..fff.','fwwwffwwwf','fwewffwewf','fwwwf.fwwwf','.fff..fff.'],['fffff.fffff','fwwwfffwwwf','fwewf.fwewf','fffff.fffff'],['f...f.f...f','ffwfffffwff','fwewf.fwewf','.fff...fff.'],['.fff...fff.','fwwwf.fwwwf','fwewfffwewf','fwwwf.fwwwf','.fff...fff.'],['fffffffffff','fwewf.fwewf','fwwwf.fwwwf','.fff...fff.']][(i+(i/5|0))%5];
 if(G[0].length===10)G.splice(0,5,'.fff...fff.','fwwwfffwwwf','fwwwf.fwwwf','feeef.feeef','.fff...fff.');
 put(g,8,10,G.map(r=>r.replace(/f/g,fr).replace(/e/g,'k')));
 // cheeks and mouth
 const ck=skin==='p'||skin==='r'?'o':'p';g[16][8]=g[16][18]=ck;g[16][9]=g[16][17]=ck;
 put(g,10,16,[['.k...k.','..kkk..'],['.......','.kkkkk.'],['..kkk..','..krk..','..kkk..'],['.kkkkk.','.kwwwk.'],['....k..','.kkk...'],['.k.k.k.','..k.k..']][(i*5+(i/6|0))%6]);
 // earrings, beads, hat, and what she holds
 const y=['y','w','r','t'][i%4];if(f!==3){g[17][x-1]=y;g[17][x+W]=y}for(let k=9;k<18;k+=2)g[k===9||k===17?20:21][k]=y;
 put(g,5,0,HAT[(i*3+(i/8|0))%8].map(r=>r.replace(/H/g,hatc).replace(/h/g,hatc===two?'w':two)));
 ITEM[(i+(i/10|0)*3)%10](g);
 return g}
const memo={};
window.robotGrid=build;
window.robot=(i,seat)=>{i=((i%30)+30)%30;const k=i+(seat?'s':'');memo[k]??=knit(build(i,seat),12).toDataURL();return `<img src="${memo[k]}" alt="">`};
}
