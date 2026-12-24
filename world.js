// The island: generated once from a fixed seed, so everyone explores the same place.
const N=176,TS=16,SEED=41;
const DEEP=0,SHAL=1,BEACH=2,GRASS=3,WOOD=4,MARSH=5,DESERT=6,SNOW=7,ROCK=8,ROAD=9,BRIDGE=10,STONES=11,BOG=12;
const at=(x,y)=>y*N+x,inb=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
const vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=hash(i,j,s),b=hash(i+1,j,s),c=hash(i,j+1,s),d=hash(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,s)=>vn(x,y,s)*.55+vn(x*2.1,y*2.1,s+1)*.3+vn(x*4.3,y*4.3,s+2)*.15;
const PLACES=[
  {id:'salt',name:'Saltwick',x:88,y:130,r:10,kind:'town',style:'salt',houses:[[-9,-3],[-5,-7],[3,-7],[7,-3],[-9,4],[6,4]]},
  {id:'bell',name:'The Great Bell',x:88,y:84,r:9,kind:'bell'},
  {id:'dune',name:'Dunmarrow',x:136,y:88,r:9,kind:'town',style:'dune',houses:[[-8,-3],[-4,-7],[3,-7],[6,-2],[-8,4]]},
  {id:'high',name:'Highcairn',x:96,y:36,r:9,kind:'town',style:'high',houses:[[-8,-3],[-4,-7],[3,-7],[6,-2],[6,4]]},
  {id:'hut',name:"Wren's Hollow",x:46,y:116,r:6,kind:'hut',style:'hut',houses:[[-1,-4]]},
  {id:'moss',name:'Mosswood Stones',x:52,y:86,r:5,kind:'way'},
  {id:'stag',name:'The Antler Court',x:32,y:66,r:10,kind:'lair',boss:'stag'},
  {id:'scarab',name:'The Glass Pit',x:142,y:120,r:10,kind:'lair',boss:'scarab'},
  {id:'owl',name:'The Silent Roost',x:58,y:28,r:10,kind:'lair',boss:'owl'},
];
const P=Object.fromEntries(PLACES.map(p=>[p.id,p]));
const tile=new Uint8Array(N*N),bio=new Uint8Array(N*N),obj=new Uint8Array(N*N),block=new Uint8Array(N*N),HOUSES=[],CHESTS=[],HERBS=[],RUINS=[];
const near=(x,y,pad=0)=>PLACES.find(p=>Math.hypot(x-p.x,y-p.y)<p.r+pad);
{
  // land and biomes
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=at(x,y),r=Math.hypot(x-88,y-88)/84;let e=1-Math.pow(r,2.4)+(fbm(x/17,y/17,SEED)-.5)*1.05;
    for(const p of PLACES)e+=.75*Math.exp(-((x-p.x)**2+(y-p.y)**2)/(p.r*p.r*1.5));
    const wx=x+(fbm(x/14,y/14,7)-.5)*26,wy=y+(fbm(x/14,y/14,17)-.5)*26;
    let b=GRASS;if(wy<52)b=SNOW;else if(wx>112&&wy>62)b=DESERT;else if(wx<68&&wy>100)b=MARSH;else if(wx<70||fbm(x/11,y/11,27)>.64)b=WOOD;
    bio[i]=b;tile[i]=e<.3||x<3||y<3||x>N-4||y>N-4?DEEP:b;
    if(tile[i]!=DEEP){const rg=1-Math.abs(fbm(x/15,y/15,33)*2-1);if(rg>(b==SNOW?.84:b==MARSH?.99:.915)&&e>.42&&!near(x,y,2))tile[i]=ROCK;
      if(b==MARSH&&fbm(x/5,y/5,51)>.6&&!near(x,y,1))tile[i]=BOG}
  }
  const wet=(x,y,q)=>{for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(inb(x+i,y+j)&&tile[at(x+i,y+j)]==DEEP)return 1};
  const beach=[],shal=[];
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const t=tile[at(x,y)];if(t>2&&t!=ROCK&&t!=BOG&&bio[at(x,y)]!=SNOW&&bio[at(x,y)]!=MARSH&&wet(x,y,hash(x>>1,y>>1,4)>.5?2:1))beach.push(at(x,y));
    if(t==DEEP){let l=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(inb(x+i,y+j)&&tile[at(x+i,y+j)]>2)l=1;if(l)shal.push(at(x,y))}}
  beach.forEach(i=>tile[i]=BEACH);shal.forEach(i=>tile[i]=SHAL);
  // built places
  for(const p of PLACES){
    const R=p.kind=='lair'?8:p.kind=='bell'?6:p.kind=='town'?3.3:2.2;
    for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++){const d=Math.hypot(x,y),i=at(p.x+x,p.y+y);if(!inb(p.x+x,p.y+y))continue;
      if(d<p.r&&(tile[i]==ROCK||tile[i]<2||tile[i]==BOG))tile[i]=bio[i];
      if(d<=R)tile[i]=STONES;
      if(p.kind=='lair'&&d>8&&d<=9.6)tile[i]=ROCK}
    for(const[hx,hy]of p.houses||[]){const h={x:p.x+hx,y:p.y+hy,s:p.style};HOUSES.push(h);for(let a=0;a<3;a++)for(let b=0;b<2;b++)block[at(h.x+a,h.y-b)]=1}
    if(p.kind=='lair')for(let a=0;a<8;a++){const q=a*Math.PI/4+.39;obj[at(Math.round(p.x+Math.cos(q)*6.4),Math.round(p.y+Math.sin(q)*6.4))]=10}
    if(p.kind=='bell'){for(const a of[-2,-1,0,1])block[at(p.x+a,p.y-2)]=block[at(p.x+a,p.y-3)]=1;for(let a=0;a<8;a++){const q=a*Math.PI/4+.39;obj[at(Math.round(p.x+Math.cos(q)*6),Math.round(p.y+Math.sin(q)*6))]=10}}
  }
  // roads: cheapest path between places, bridging water and cutting through rock
  const road=(a,b)=>{const D=new Float64Array(N*N).fill(1e9),F=new Int32Array(N*N).fill(-1),heap=[],s=at(a.x,a.y+1),g=at(b.x,b.y+1);
    const push=(d,i)=>{heap.push([d,i]);let k=heap.length-1;while(k){const q=k-1>>1;if(heap[q][0]<=heap[k][0])break;[heap[q],heap[k]]=[heap[k],heap[q]];k=q}};
    const pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let k=0;for(;;){let c=2*k+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[k][0]<=heap[c][0])break;[heap[k],heap[c]]=[heap[c],heap[k]];k=c}}return t};
    D[s]=0;push(0,s);while(heap.length){const[d,i]=pop();if(i==g)break;if(d>D[i])continue;const x=i%N,y=i/N|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<3||Y<3||X>N-4||Y>N-4)continue;const j=at(X,Y);if(block[j]||obj[j]==10||block[at(X+1,Y)])continue;const t=tile[j],c=t<2?9:t==ROCK?14:t==BOG?5:t==ROAD||t==BRIDGE?.4:1+hash(X>>2,Y>>2,8)*3;if(d+c<D[j]){D[j]=d+c;F[j]=i;push(d+c,j)}}}
    for(let i=g;i>=0;i=F[i])for(const k of[i,i+1])if(!block[k]){if(tile[k]<2||tile[k]==BOG)tile[k]=BRIDGE;else if(tile[k]!=STONES&&tile[k]!=BRIDGE)tile[k]=ROAD;if(obj[k])obj[k]=0}};
  road(P.salt,P.bell);road(P.bell,P.dune);road(P.bell,P.high);road(P.salt,P.hut);road(P.bell,P.moss);road(P.hut,P.moss);road(P.moss,P.stag);road(P.dune,P.scarab);road(P.high,P.owl);road(P.salt,P.dune);
  // plants and rocks
  for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=at(x,y),t=tile[i];if(obj[i]||block[i])continue;
    if(t==ROCK){if(hash(x,y,3)<.34&&tile[i+N]==ROCK&&tile[i-1]==ROCK&&tile[i+1]==ROCK)obj[i]=9;continue}
    if(t<2||t>7)continue;const p=near(x,y,0),h=hash(x,y,11),c=fbm(x/6,y/6,61);
    if(p){if(p.kind!='lair'&&h<.1&&Math.hypot(x-p.x,y-p.y)>5)obj[i]=t==SNOW||t==DESERT?0:h<.05?12:13;continue}
    if(t==GRASS)obj[i]=h<.02+Math.max(0,c-.5)*.9?1:h>.985?7:h>.965?8:h>.9?12:h>.72?13:0;
    if(t==WOOD)obj[i]=h<.12+Math.max(0,c-.4)*.9?(hash(x>>3,y>>3,5)>.7?15:h*50%1<.45?2:1):h>.97?8:h>.94?14:h>.72?13:0;
    if(t==MARSH)obj[i]=h<.09?6:h<.12?2:h>.7?11:h>.67?14:0;
    if(t==DESERT)obj[i]=h<.035?5:h>.975?7:h>.965?6:0;
    if(t==SNOW)obj[i]=h<.05+Math.max(0,c-.45)*.8?3:h>.98?7:0;
    if(t==BEACH)obj[i]=h<.045?4:h>.985?7:0}
  for(let i=0;i<N*N;i++)if(tile[i]<2||tile[i]==ROCK||tile[i]==BOG||(obj[i]&&!FLAT[obj[i]]))block[i]=1;
  // which ground can be walked to from the start
  const seen=new Uint8Array(N*N),q=[at(88,131)];seen[q[0]]=1;for(let k=0;k<q.length;k++)for(const d of[1,-1,N,-N]){const j=q[k]+d;if(!seen[j]&&!block[j]){seen[j]=1;q.push(j)}}
  const spots=q.filter(i=>!near(i%N,i/N|0,4)&&tile[i]>1&&tile[i]<8).sort((a,b)=>hash(a,1,77)-hash(b,1,77)),used=[];
  const take=(b,gap,open)=>{for(const i of spots){const x=i%N,y=i/N|0;if(bio[i]!=b||used.some(u=>Math.hypot(u[0]-x,u[1]-y)<gap))continue;if(open){let ok=1;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(!seen[at(x+a,y+c)]&&!(obj[at(x+a,y+c)]&&tile[at(x+a,y+c)]!=ROCK))ok=0;if(!ok)continue}used.push([x,y]);return[x,y]}};
  // ruins hold the good things
  for(const[b,loot,nm]of[[GRASS,{g:40,pot:1,ar:'leather'},'Shepherd\u2019s Folly'],[WOOD,{ch:'hare',g:35},'The Rooted Hall'],[WOOD,{g:90,pot:2},'Hunter\u2019s Rest'],[MARSH,{it:'lantern',g:30},'The Sunken Chapel'],[MARSH,{ch:'moon',g:50},'Heron Steps'],[DESERT,{ar:'scarab',g:80},'The Buried Gate'],[DESERT,{g:160,eth:3},'The Tax House'],[SNOW,{w:'bell',g:120},'The Bellmaker\u2019s Tomb'],[SNOW,{ch:'coral',g:120},'Lastlight Post']]){
    const s=take(b,15,1);if(!s)continue;const[x,y]=s;RUINS.push({x,y,b,name:nm});
    for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const i=at(x+a,y+c);if(tile[i]>9)continue;tile[i]=STONES;obj[i]=0;block[i]=0;if((Math.abs(a)==2&&Math.abs(c)==2)||(c==-2&&a%2==0)){obj[i]=10;block[i]=1}}
    CHESTS.push({x,y:y-1,loot,ruin:1})}
  const tier={[GRASS]:1,[WOOD]:1.6,[MARSH]:2,[DESERT]:3,[SNOW]:4};
  for(const b of[GRASS,GRASS,GRASS,WOOD,WOOD,WOOD,MARSH,MARSH,DESERT,DESERT,DESERT,SNOW,SNOW,SNOW]){const s=take(b,8);if(s)CHESTS.push({x:s[0],y:s[1],loot:{g:Math.round(18*tier[b]+hash(s[0],s[1])*20*tier[b]),pot:hash(s[1],2)>.4?1:0,eth:hash(s[1],3)>.6?1:0}});}
  CHESTS.forEach(c=>{const i=at(c.x,c.y);obj[i]=0;block[i]=1});
  for(let k=0;k<26;k++){const s=take(k%3?MARSH:WOOD,5);if(s){HERBS.push({x:s[0],y:s[1]});obj[at(...s)]=0}}
}
// Ground painting, one 256px chunk at a time
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const GROUND=[['#1a5f74','#1c6579','#1f6c80'],['#2f93a0','#38a0aa','#46adb2'],['#dcc488','#e8d39a','#f1e0ae'],['#639f4a','#74b052','#84bd5b'],['#3f7a45','#4a8a4b','#579650'],['#5a6b40','#687a47','#77894f'],['#dba660','#e6b56e','#eec380'],['#d3e1ea','#e4eef3','#f5fafb'],['#827d88','#918c94','#a19ca0'],['#b3905c','#c19e68','#ceac76'],['#8a5c38','#9c6a42','#ab784c'],['#8f8a8c','#a09a98','#aea8a2'],['#3a5a4c','#426553','#4b705a']].map(a=>a.map(hex));
const TEX=new Float32Array(128*128),WOB=new Int8Array(128*128*2);
{const tn=(x,y,f,s)=>{const w=128/f,m=v=>((v%w)+w)%w,i=Math.floor(x/f),j=Math.floor(y/f);let u=x/f-i,v=y/f-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(a,b)=>hash(m(a),m(b),s);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
for(let y=0;y<128;y++)for(let x=0;x<128;x++){const i=y*128+x;TEX[i]=tn(x,y,16,1)*.5+tn(x,y,4,2)*.32+hash(x,y,3)*.18;WOB[i*2]=Math.round((tn(x,y,8,5)-.5)*13);WOB[i*2+1]=Math.round((tn(x,y,8,6)-.5)*13)}}
const typeAt=(gx,gy)=>{const w=((gy&127)*128+(gx&127))*2,x=gx+WOB[w]>>4,y=gy+WOB[w+1]>>4;return x<0||y<0||x>=N||y>=N?0:tile[y*N+x]};
const CH=256;
function paint(cx,cy){
  const c=cv(CH,CH),x=c.getContext('2d'),im=x.createImageData(CH,CH),d=im.data;let o=0;
  for(let py=0;py<CH;py++)for(let px=0;px<CH;px++,o+=4){
    const gx=cx*CH+px,gy=cy*CH+py,tx=gx>>4,ty=gy>>4;let t=typeAt(gx,gy);if(t==BRIDGE)t=SHAL;
    const n=TEX[(gy&127)*128+(gx&127)]*.7+TEX[((gy>>2)+31&127)*128+((gx>>2)&127)]*.3;let col=(area?.pal[t]||GROUND[t])[n<.42?0:n<.6?1:2],m=.96+n*.1;
    if(t==ROCK){const sn=!area&&tx>=0&&tx<N&&ty>=0&&ty<N&&bio[ty*N+tx]==SNOW;if(sn&&n>.36)col=[226,236,242];m*=.9+TEX[((gx*3)&127)*128+((gy*3)&127)]*.2}
    else if(t==STONES){const row=gy>>3,ox=gx+(row&1)*6;m=(gy&7)==0||ox%12==0?.74:.93+hash(ox/12|0,row,2)*.14}
    else if(t==DESERT){const s=Math.sin((gy+Math.sin(gx/19)*7)/5);if(s>.8)m*=1.05;else if(s<-.85)m*=.95}
    else if(t==ROAD){if(hash(gx>>1,gy>>1,4)>.97)m*=.84}
    d[o]=Math.min(255,col[0]*m);d[o+1]=Math.min(255,col[1]*m);d[o+2]=Math.min(255,col[2]*m);d[o+3]=255}
  x.putImageData(im,0,0);return c}
// Height of the land, in tiles, on a half-tile grid
const M2=N*2+1,VH=new Float32Array(M2*M2),SHORE=new Uint8Array(N*N*4);
{const dW=new Int16Array(N*N).fill(-1),dL=new Int16Array(N*N).fill(-1),isW=i=>tile[i]<2||tile[i]==BOG||tile[i]==BRIDGE,bfs=(D,ok)=>{const q=[];for(let i=0;i<N*N;i++)if(ok(i)){D[i]=0;q.push(i)}for(let k=0;k<q.length;k++){const i=q[k],x=i%N,y=i/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(inb(x+a,y+b)&&D[at(x+a,y+b)]<0){D[at(x+a,y+b)]=D[i]+1;q.push(at(x+a,y+b))}}};bfs(dW,isW);bfs(dL,i=>!isW(i));
const hill=(x,y)=>{const d=Math.min(1,(dW[at(clamp0(x),clamp0(y))]-1)/9);return .1+Math.max(0,d)*Math.max(0,fbm(x/13,y/13,71)-.18)*3.4},th=new Float32Array(N*N);function clamp0(v){return v<0?0:v>N-1?N-1:v|0}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=at(x,y);let h=hill(x,y);for(const p of[...PLACES,...RUINS.map(r=>({...r,r:2.5}))]){const d=Math.hypot(x-p.x,y-p.y)-p.r;if(d<5){const w=d<=0?1:1-d/5;h+=(Math.max(.3,hill(p.x,p.y)*.8)-h)*w*w*(3-2*w)}}
  if(isW(i))h=tile[i]==BOG?-.4:tile[i]==DEEP?-1.6:-.55;else if(tile[i]==ROCK)h+=1.3+fbm(x/5,y/5,81)*1.7;else if(tile[i]==BEACH)h=Math.min(h,.14);th[i]=h;
  const s=i*4;SHORE[s]=Math.min(255,Math.max(0,isW(i)?(tile[i]==BRIDGE?1.4:dL[i]):0)*32);SHORE[s+1]=tile[i]==BOG||bio[i]==MARSH&&tile[i]!=DEEP&&tile[i]!=SHAL?255:0;SHORE[s+3]=255}
for(let j=0;j<M2;j++)for(let i=0;i<M2;i++){let l=0,ln=0,r=0,rn=0,w=0,wn=0;for(let y=(j-1)>>1;y<=j>>1;y++)for(let x=(i-1)>>1;x<=i>>1;x++){if((j&1)&&y!=j>>1||(i&1)&&x!=i>>1)continue;if(!inb(x,y)){w-=1.6;wn++;continue}const k=at(x,y);if(isW(k)){w+=th[k];wn++}else if(tile[k]==ROCK){r+=th[k];rn++}else{l+=th[k];ln++}}
  VH[j*M2+i]=ln?(wn?-.03:l/ln):rn?(wn?.35:r/rn):w/wn}}
const rawH=(px,py)=>{let x=px/8,y=py/8;x=x<0?0:x>M2-2?M2-2:x;y=y<0?0:y>M2-2?M2-2:y;const i=x|0,j=y|0,u=x-i,v=y-j,k=j*M2+i;return(VH[k]*(1-u)+VH[k+1]*u)*(1-v)+(VH[k+M2]*(1-u)+VH[k+M2+1]*u)*v};
const heightAt=(px,py)=>{const x=px>>4,y=py>>4;return inb(x,y)&&tile[at(x,y)]==BRIDGE?.22:Math.max(rawH(px,py),-.05)};
// World map picture
const MAP=cv(N,N);{const x=MAP.getContext('2d'),im=x.createImageData(N,N);for(let i=0;i<N*N;i++){let c=GROUND[tile[i]][1],m=1;const o=obj[i];if(o==1||o==2||o==3||o==15)m=.72;if(o==9)m=1.2;if(HOUSES.some(h=>i%N>=h.x&&i%N<h.x+3&&(i/N|0)<=h.y&&(i/N|0)>h.y-2))c=[190,70,50];im.data.set([c[0]*m,c[1]*m,c[2]*m,255],i*4)}x.putImageData(im,0,0)}
