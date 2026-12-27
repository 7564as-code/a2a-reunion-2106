/* Everything on these pages is knitted: a picture is a grid of letters, and every letter is one stitch of that colour. */
{
const YARN={n:'#232a63',N:'#2d3678',k:'#141a45',w:'#fff8ef',r:'#e2506a',R:'#a92d4c',y:'#ffc545',o:'#f0803c',t:'#35a79c',T:'#1d6f6b',u:'#b79be8',U:'#6b479f',p:'#f7a8c4',b:'#6fb1ec',g:'#9ccb5a',d:'#8a5236',l:'#e9defb',s:'#aab4d6'};
const RATIO=.86,cache={};
const mix=(h,to,a)=>{const n=parseInt(h.slice(1),16),m=parseInt(to.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(((n>>s)&255)*(1-a)+((m>>s)&255)*a).toString(16).padStart(2,'0')).join('')};
/* one stitch: two leaves of yarn that meet at the bottom */
function stitch(c,s){const key=c+s;if(cache[key])return cache[key];
 const h=s*RATIO,e=document.createElement('canvas');e.width=Math.ceil(s);e.height=Math.ceil(h*1.6);const x=e.getContext('2d'),col=YARN[c]||c;
 for(const m of[-1,1]){x.save();x.translate(s/2+m*s*.235,h*.72);x.rotate(m*.5);
  x.beginPath();x.ellipse(0,0,s*.215,h*.74,0,0,7);x.fillStyle=mix(col,'#0b0f33',.3);x.fill();
  x.beginPath();x.ellipse(-s*.02,-h*.05,s*.175,h*.67,0,0,7);x.fillStyle=col;x.fill();
  if(s>9){x.beginPath();x.ellipse(-s*.06,-h*.12,s*.05,h*.42,0,0,7);x.fillStyle=mix(col,'#ffffff',.35);x.fill()}x.restore()}
 return cache[key]=e}
/* g: rows of letters, '.' is a hole. s: width of one stitch in device pixels */
function knit(g,s,canvas){const w=Math.max(...g.map(r=>r.length)),h=g.length,c=canvas||document.createElement('canvas'),H=s*RATIO;c.width=Math.round(w*s);c.height=Math.round(h*H+H*.55);
 const x=c.getContext('2d');
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=g[j][i];if(!k||k==='.')continue;x.fillStyle=mix(YARN[k]||k,'#0b0f33',.5);x.fillRect(Math.floor(i*s),Math.floor(j*H+H*.3),Math.ceil(s)+.5,Math.ceil(H)+.5)}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=g[j][i];if(k&&k!=='.')x.drawImage(stitch(k,s),i*s,j*H)}
 return c}
const grid=(w,h,c='.')=>Array.from({length:h},()=>Array(w).fill(c));
const box=(g,x,y,w,h,c)=>{for(let j=Math.max(0,y);j<Math.min(g.length,y+h);j++)for(let i=Math.max(0,x);i<Math.min(g[0].length,x+w);i++)g[j][i]=c};
const disc=(g,cx,cy,r,c,not)=>{for(let j=0;j<g.length;j++)for(let i=0;i<g[0].length;i++){const a=i-cx,b=(j-cy)*RATIO;if(a*a+b*b<=r*r&&!(not&&not(i,j)))g[j][i]=c}};
const put=(g,x,y,rows)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&g[y+j]&&x+i>=0&&x+i<g[0].length)g[y+j][x+i]=c}));
/* a decorative strip, seven rows high */
const BAND=['rrrrrrrrrrrr','wwwwwwwwwwww','wwwttttwwwww','wwttyyttwwuw','wwttyyttwuuu','wwwttttwwwuw','wwwwwwwwwwww','rrrrrrrrrrrr'];
const band=(g,y)=>BAND.forEach((r,j)=>{if(g[y+j])for(let i=0;i<g[0].length;i++)g[y+j][i]=r[i%12]});
/* words in stitches: the text is painted small, and every dark dot becomes a stitch */
function words(text,size,font='"Playpen Sans Hebrew",Arial'){const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),k=4,f=`800 ${size*k}px ${font}`;x.font=f;const w=Math.ceil(x.measureText(text).width/k)+2,h=Math.ceil(size*1.22/RATIO);
 c.width=w*k;c.height=Math.ceil(h*k*RATIO);x.font=f;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillText(text,c.width/2,c.height/2);
 const d=x.getImageData(0,0,c.width,c.height).data,out=[];
 for(let j=0;j<h;j++){let r='';for(let i=0;i<w;i++){let a=0,n=0;for(let v=Math.floor(j*k*RATIO);v<Math.min(c.height,(j+1)*k*RATIO);v++)for(let u=i*k;u<(i+1)*k;u++){a+=d[(v*c.width+u)*4+3];n++}r+=n&&a/n>118?'#':'.'}out.push(r)}
 while(out.length&&!out[0].includes('#'))out.shift();while(out.length&&!out[out.length-1].includes('#'))out.pop();return out}
/* the biggest size at which the words still fit */
const fit=(text,size,room)=>{let r=words(text,size);while(r[0].length>room&&size>7)r=words(text,--size);return r};
const title=(g,text,size,y,x0=2,x1=g[0].length-2)=>{const r=fit(text,size,x1-x0),x=x0+((x1-x0-r[0].length)>>1);box(g,x-2,y-2,r[0].length+4,r.length+4,'n');write(g,r,x,y,'y','R')};
const write=(g,rows,x,y,c,shade)=>{if(shade)put(g,x,y+1,rows.map(r=>r.replace(/#/g,shade)));put(g,x,y,rows.map(r=>r.replace(/#/g,c)))};
/* a small seamless piece for CSS backgrounds */
const tile=(c,s=10)=>{const g=Array.from({length:8},()=>c.repeat(4)),k=knit(g,s*2),e=document.createElement('canvas'),H=Math.round(s*2*RATIO*4);e.width=s*8;e.height=H;e.getContext('2d').drawImage(k,0,-Math.round(s*2*RATIO*2));return {url:`url(${e.toDataURL()})`,size:`${s*4}px ${H/2}px`}};
function dress(el,c,s){const t=tile(c,s);el.style.backgroundImage=t.url;el.style.backgroundSize=t.size}

/* pictures of the questions, 11 x 13 stitches */
const PIC={
 name:['..kkkkkkk..','..kwwwwwk..','..kwbbbwk..','..kwbbbwk..','..kwwwwwk..','..kwrrwwk..','..kwwwwwk..','..kwwttwk..','..kwwwwwk..','..kwrrwwk..','..kwwwwwk..','..kkkykkk..','..kkkkkkk..'],
 acc:['wwwwwwwwwww','wwwwwwwwrww','wssssssssww','wwwwwwwwwww','wkkkkkkkkkw','...........','.b...b...b.','..b...b...b','.b...b...b.','b...b...b..','.b...b...b.','..b...b...b','.b...b...b.'],
 eight:['...rrrrr...','..rwwkwwr..','.rwwwwwwwr.','.rwwwkwwwr.','rwwwwkwwwwr','rwwwwkwwwwr','rkwwwkwwwkr','rwwwkwwwwwr','rwwkwwwwwwr','.rwwwwwwwr.','.rwwwwwwwr.','..rwwkwwr..','...rrrrr...'],
 pupil:['........pp.','.......pppp','......ssppp','.....yysss.','.....yyyss.','....yyoyy..','....yoyyy..','...yyoyy...','...yoyyy...','..wwoyy....','..wwwy.....','.kww.......','.k.........'],
 j1:['...ooooo...','..ooooooo..','.ooo...ooo.','.oo.....oo.','........oo.','.......ooo.','......ooo..','.....ooo...','.....oo....','.....oo....','...........','.....oo....','.....oo....'],
 role:['....yyy....','....yyy....','...rrrrr...','..rrrrrrr..','...........','.ttt...uuu.','.ttt...uuu.','bbbbb.ppppp','bbbbb.ppppp','bbbbb.ppppp','...........','.wwwwwwwww.','wwwwwwwwwww'],
 fight:['......yyyy.','.....yyyy..','....yyyy...','...yyyy....','..yyyyyyyy.','..yyyyyyy..','.....yyyy..','....yyyy...','....yyy....','...yyy.....','...yy......','..yy.......','..y........'],
 p1:['.wwwwwwwww.','wwwwwwwwwww','wwrrwwwrrww','wrrrwwrrrww','wrrwwwrrwww','wrrrwwrrrww','wwrrwwwrrww','wwwwwwwwwww','.wwwwwwwww.','...www.....','...ww......','..ww.......','..w........'],
 detail:['...ttttt...','..tlllllt..','.tllwwlllt.','tllwllllllt','tllwllllllt','tlllllllllt','tlllllllllt','.tlllllllt.','..tlllllt..','...tttttd..','........dd.','.........dd','..........d'],
 ang:['..w..w..w..','.w..w..w...','..w..w..w..','...........','....rrr....','...kkkkk...','..rrrrrrr..','.rrrrrrrrr.',' rrrrrrrrrr','rrrkrrrkrrr','rrrrkkkrrrr','.rrrrrrrrr.','..rrrrrrr..'].map(r=>r.replace(' ','r')),
 tale:['...yyyyy...','..yyyyyyy..','.yyyyyyyyy.','.ykkyyykky.','ykyykykyyky','yyyyyyyyyyy','yykkkkkkkyy','yykrrrrrkyy','byykrrrkyyb','byyykkkyyyb','.byyyyyyyb.','..yyyyyyy..','...yyyyy...'],
 s:['...........','wwrwwwwwwww','..r........','...........','wwwwwwwtwww','.......t...','...........','wwwwywwwwww','....y......','...........','wwwwwwwwuww','........u..','...........'],
 wrong:['.yyyyyyyyy.','yyyyyyyyyyy','ybbbybbbyyy','ybbbybbbybb','ybbbybbbybb','yyyyyyyyyyy','rrrrrrrrrrr','yyyyyyyyyyy','yykkyyykkyy','.kkkk.kkkk.','..kk...kk..','...........','sssssssssss'],
 ugly:['..rr...rr..','.r..r.r..r.','..rrr.rrr..','....rrr....','uuuuurruuuu','uuuuurruuuu','UUUUUrrUUUU','.uuuurruuu.','.uyuurruyu.','.uuuurruuu.','.uuyurruuu.','.uuuurruyu.','.uuuurruuu.'],
 heart:['...........','.rrr...rrr.','rrrrr.rrrrr','rpprrrrrrrr','rprrrrrrrrr','rrrrrrrrrrr','rrrrrrrrrrr','.rrrrrrrrr.','..rrrrrrr..','...rrrrr...','....rrr....','.....r.....','...........'],
 hob:['...........','.tttt.tttt.','twwwwtwwwwt','twsswtwsswt','twwwwtwwwwt','twsswtwsswt','twwwwtwwwwt','twsswtwsswt','twwwwtwwwwt','twwwwtwwwwt','tttttttttt.','.....t.....','...........'].map((r,i)=>i===10?'ttttttttttt':r),
 exc:['....www....','..wwwwwww..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wkkkkkw..','..wrrrrrw..','..wrrrrrw..','..wwwwwww..'],
 cancel:['..s.....s..','rrrrrrrrrrr','rrrrrrrrrrr','wwwwwwwwwww','wwwwwwwwwww','wwkwwwwwkww','wwwkwwwkwww','wwwwkwkwwww','wwwwwkwwwww','wwwwkwkwwww','wwwkwwwkwww','wwkwwwwwkww','wwwwwwwwwww'],
 good:['ttttttttttt','twwwwwwwwwt','twwyyyyywwt','twyyyyyyywt','twykyyykywt','twyyyyyyywt','twykyyykywt','twyykkkyywt','twwyyyyywwt','twwwwwwwwwt','ttttttttttt','...t...t...','..t.....t..'],
 bag:['...ddddd...','..d.....d..','..d.....d..','.ooooooooo.','ooooooooooo','ooooooooooo','oddddddddDo','oooooyooooo','oooooyooooo','ooooooooooo','ooooooooooo','ooooooooooo','.ooooooooo.'].map(r=>r.replace('D','d')),
 exam:['wwwwwwwwww.','wwwwwwwwwww','wrwwrrwrrww','wrwrwrrwrww','wrwrwrrwrww','wrwrwrrwrww','wrwwrrwrrww','wwwwwwwwwww','wssssssssww','wwwwwwwwwww','wsssssswwww','wwwwwwwwwww','wwwwwwwwwww'],
 arg:['...sssss...','..skskskS..','..ksksksk..','..sksksks..','..ksksksk..','...sssss...','...yyyyy...','....ooo....','....ooo....','....oro....','....ooo....','....ooo....','....ooo....'].map(r=>r.replace('S','s')),
 advice:['.dd.....dd.','.ddddddddd.','.dwwwdwwwd.','.dwkwdwkwd.','.dwwwdwwwd.','.ddddoddddd','ddddooodddd','dduuuuuuudd','dduuluuludd','dduuuuuuudd','.duuluuluD.','..ddddddd..','...oo.oo...'].map(r=>r.slice(0,11).replace('D','d')),
 dream:['.....r.....','....rrr....','....www....','...wwwww...','...wbbbw...','...wbbbw...','...wwwww...','...wwwww...','..rwwwwwr..','.rrwwwwwrr.','.r..yyy..r.','....yoy....','.....y.....'],
 old:['...yyyyy...','..yy...yy..','..y.....y..','..yy...yy..','...yyyyy...','.....y.....','.....y.....','.....y.....','.....yyy...','.....y.....','.....yyyy..','.....yyy...','...........'],
 fr:['....r.r....','....rrr....','....rrr....','..rrrrrrr..','.rrrrrrrrr.','rrrwwwwrrrr','rrwRRRRwrrr','rrwRwRRwrrr','rrwRRwRwrrr','rrrwRRwrrrr','.rrrwwrrrr.','..rrrrrrr..','...rrrrr...'],
 no:['...sssss...','..ss...ss..','..s.....s..','..s.....s..','.yyyyyyyyy.','.yyyyyyyyy.','.yyyykyyyy.','.yyykkkyyy.','.yyyykyyyy.','.yyyykyyyy.','.yyyyyyyyy.','.yyyyyyyyy.','...........']};
const GROUND=['U','T','n','R','k'];
/* one 13 x 15 square of the mosaic: a picture if answered, a plain piece if not */
const square=(id,n,on)=>{const g=grid(13,15,on?GROUND[(n*2+Math.floor(n/9))%5]:'N');
 if(on){put(g,1,1,PIC[id]||PIC.heart)}else{box(g,0,0,13,1,'n');box(g,0,14,13,1,'n');box(g,0,0,1,15,'n');box(g,12,0,1,15,'n')}return g};
/* a full-width knitted picture: draw(g, columns, rows) fills the grid; redrawn when the width changes */
function scene(el,rows,size,draw){let last=0;const go=()=>{const w=el.clientWidth;if(!w||w===last)return;last=w;const s=size(w),n=Math.ceil(w/s),d=Math.min(2,devicePixelRatio||1),R=typeof rows==='function'?rows(w,n):rows,g=grid(n,R,'n');draw(g,n,R,w);
  knit(g,s*d,el);el.style.height=el.height/d+'px';el.style.width=n*s+'px';el.style.maxWidth='none'};
 const box=el.parentNode;const ro=new ResizeObserver(()=>{el.style.width='100%';go()});ro.observe(box);(document.fonts?.load?document.fonts.load('800 60px "Playpen Sans Hebrew"','אב').catch(()=>{}):Promise.resolve()).then(()=>{last=0;el.style.width='100%';go()});return ()=>{last=0;el.style.width='100%';go()}}
const stars=(g,n,rows,k=17)=>{for(let i=3;i<n;i+=k){const y=2+(i*7)%Math.max(3,rows-4);if(g[y]?.[i]==='n'){g[y][i]='w';if(i%2)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(g[y+b]?.[i+a]==='n')g[y+b][i+a]='s'}}};
const moon=(g,x,y,r)=>disc(g,x,y,r,'y',(i,j)=>{const a=i-x+r*.55,b=(j-y+r*.35)*RATIO;return a*a+b*b<r*r*.8});
window.Knit={title,scene,stars,moon,YARN,knit,grid,box,disc,put,band,words,write,tile,dress,square,RATIO,mix};
}
