// Bounties: after the Fog King, Rook at the Great Bell hands out one hunt after another. Each has its own
// quarry, and the level goes up every time one is brought in. The first thirty are written by hand; after that they are mixed.
LOOKS.rook=person({hair:'#2a2030',top:'#a8322c',topD:'#7c2320',cape:'#7c2320',hat:'#3a2a2a',band:'#f0b53c',skin:'#c08a5c'});
// [model, name, land, moves in the order they are learned, colour, size, what Rook says about it]
const QUARRY=[
 ['crab','Old Nipper',GRASS,['charge','slam','fan','ring','leap'],'#ff8468',2.6,'A crab the size of a cart. He has eaten two carts.'],
 ['bigjel','The Duke of Jelly',GRASS,['leap','ring','slam','call','rain'],'#8fe06a',1.5,'He bounces. Do not be underneath.','slime'],
 ['wolf','Greyfang',WOOD,['charge','leap','call','fan','slam'],'#c8ccd0',2.1,'The wolf the other wolves are afraid of.','wolf'],
 ['toad','Bellow',MARSH,['fan','leap','rain','spiral','slam'],'#a3d05a',2.4,'You will hear him before you see him. Then you will wear him.'],
 ['scorp','Madam Sting',DESERT,['lance','charge','burrow','fan','cross'],'#ffb04a',2,'She strikes in a straight line. Step off it.'],
 ['shroom','Creeping Tom',WOOD,['roots','spiral','call','blink','ring'],'#d58cff',2.7,'Pops up where you were not looking.','puff'],
 ['magpie','Jack Glimmer',GRASS,['dive','fan','charge','cross','rain'],'#ffd23f',2.6,'Stole the mayor\u2019s chain. The mayor was wearing it.','magpie'],
 ['bones','Sir Hollow',DESERT,['wave','charge','slam','lance','call'],'#e8dcc0',1.9,'He died guarding a door. Nobody told him to stop.','bones'],
 ['hexer','Granny Mire',MARSH,['spiral','blink','roots','call','cross'],'#c8f06a',1.8,'She is somebody\u2019s granny. Not yours.','toad'],
 ['rime','The White Widow',SNOW,['charge','lance','ring','leap','call'],'#bfeaff',1.9,'Hunts alone. Used to hunt with a husband.','rime'],
 ['puff','Big Bertha',WOOD,['rain','leap','slam','call','ring'],'#ff8a3a',2.7,'Short fuse. Enormous fuse, really, but short.','puff'],
 ['imp','Scorch and Sons',DESERT,['wave','charge','rain','call','fan'],'#ff7a2a',2.2,'The sons turn up later.','imp'],
 ['wisp','The Lamplighter',MARSH,['blink','cross','spiral','ring','call'],'#a8d8ff',2.6,'Follow the light, they said. They are still out there.','wisp'],
 ['golem','Old Man Winter',SNOW,['slam','wave','rain','charge','leap'],'#8fb8dc',1.7,'Slow. So is an avalanche, at first.'],
 ['maw','The Dune Mother',DESERT,['burrow','slam','call','rain','burrow'],'#eec380',1.9,'If the ground hums, move.','maw'],
 ['monk','Brother Silence',MARSH,['cross','blink','lance','spiral','call'],'#7ff0c8',1.8,'He took a vow. It was not a nice one.','monk'],
 ['warden','The Turnkey',SNOW,['charge','slam','lance','wave','call'],'#c8a040',1.7,'He locked up a whole town once. From the outside.','warden'],
 ['gale','Stormcrow',GRASS,['dive','lance','fan','cross','rain'],'#8aa8ff',2.2,'Brings the weather with him.','gale'],
 ['shard','Glint',SNOW,['spiral','leap','ring','lance','rain'],'#a48aff',2.4,'Pretty. That is how it gets you.','shard'],
 ['lancer','The Pale Duellist',SNOW,['lance','blink','cross','lance','slam'],'#dff4ff',1.7,'Never lost a duel. Never fought a fair one.','lancer'],
 ['stag','The Red Stag',WOOD,['charge','roots','leap','ring','slam'],'#e0503c',1.1,'Brother of the one you met. He has heard about you.','wolf'],
 ['scarab','Queen Obsidian',DESERT,['burrow','lance','fan','slam','call'],'#8a6aff',1.1,'Her shell turned away a cannon ball. We only had the one.','scorp'],
 ['morel','The Rot Queen',WOOD,['roots','rain','call','wave','spiral'],'#c04a9a',1.05,'Where she walks, nothing else does.','puff'],
 ['owl','Midnight',SNOW,['dive','spiral','blink','ring','lance'],'#6a6aff',1.1,'You will not hear it. I am telling you so that you know.','rime'],
 ['abbot','The Unforgiven',MARSH,['cross','lance','call','slam','spiral'],'#4affd0',1.05,'He is still taking confessions.','hexer'],
 ['cinder','Furnace',DESERT,['charge','slam','rain','wave','leap'],'#ff5a2a',1.05,'Bring water. It will not help, but bring it.','imp'],
 ['heart','The Cold Star',SNOW,['spiral','cross','rain','lance','ring'],'#8fe8ff',1.05,'It fell last winter. It has been getting angrier.','shard'],
 ['herald','The Thunder King',GRASS,['dive','cross','lance','slam','rain'],'#ffe27a',1.05,'When he lands, count to one.','gale'],
 ['slime','The First Jelly',GRASS,['leap','slam','spiral','rain','cross'],'#4affa0',4.2,'All the others came from this one. It wants them back.','bigjel'],
 ['king','The Last Shadow',GRASS,['blink','lance','slam','spiral','rain'],'#b06aff',1.1,'You put the Fog King to rest. This is what he was afraid of.','wisp']];
const EPITHET=['Reborn','the Twice Killed','the Unending','of the Black Tide','the Hollow','the Ravenous','of Broken Stone','the Sleepless'];
const RANKS=['Stray catcher','Tracker','Hunter','Night hunter','Slayer','Master slayer','Legend of the isle'];
const TRICKS={quick:'It never rests for long.',burning:'The ground burns wherever you stand still.',mending:'It heals if you stop hitting it.',stone:'Its hide is like stone until it is half beaten.',calling:'It keeps calling for help.'};
const rank=n=>RANKS[Math.min(RANKS.length-1,(n-1)/5|0)];
// Everything about the bounty at a given level. The same level always gives the same quarry
const bounty=n=>{const lap=(n-1)/QUARRY.length|0,q=QUARRY[(n-1+lap*7)%QUARRY.length],known=n<4?2:n<9?3:n<16?4:5,all=Object.keys(TRICKS),t=n<5?0:n<13?1:n<25?2:3,tr=[];for(let i=0;tr.length<t;i++){const k=all[(n*2+i*3)%5];if(!tr.includes(k))tr.push(k)}
  let mv=q[3];if(lap){const o=QUARRY[(n*11+5)%QUARRY.length][3];mv=[...new Set([q[3][0],o[0],q[3][1],o[1],o[2],...q[3]])]}
  return{k:q[0],n:q[1]+(lap?' '+EPITHET[(n*3)%EPITHET.length]:''),land:q[2],mv:mv.slice(0,known),col:q[4],sc:q[5],say:q[6],call:q[7]||'wolf',tr,hp:3800+n*620,a:23+n*1.35,s:42+Math.min(20,n)}};
const LAND={[GRASS]:'the Low Meadows',[WOOD]:'Mosswood',[MARSH]:'Heron Marsh',[DESERT]:'the Amber Waste',[SNOW]:'the White Reach'};
// A clear piece of open ground in the right land, away from towns, ruins and the last hunt
const lair=n=>openGround(bounty(n).land,n,S.bty);
function openGround(b,n,o){const ok=(x,y,need)=>{const i=at(x,y);if(!REACH[i]||bio[i]!=b||tile[i]==BRIDGE||near(x,y,9)||RUINS.some(r=>Math.hypot(r.x-x,r.y-y)<8)||CHESTS.some(c=>Math.hypot(c.x-x,c.y-y)<5)||o.x&&Math.hypot(o.x-x,o.y-y)<16)return 0;let c=0,t=0;for(let j=-5;j<=5;j++)for(let k=-5;k<=5;k++)if(j*j+k*k<=26){t++;if(inb(x+k,y+j)&&REACH[at(x+k,y+j)])c++}return c/t>=need};
  for(const need of[.9,.8,.65,.4])for(let i=0;i<900;i++){const x=12+hash(n,i,61)*(N-24)|0,y=12+hash(n,i,62)*(N-24)|0;if(ok(x,y,need))return{x,y}}return{x:88,y:110}}
QUESTS.bounty={n:'Bounty',who:'rook',goal:()=>S.bty.got,d(){const b=bounty(S.bty.lv);return S.bty.got?`${b.n} is beaten. Take the proof to Rook at the Great Bell.`:`Hunt ${b.n} in ${LAND[b.land]}.`}};
function bountyLoad(){if(!S.bty||typeof S.bty!='object')S.bty={};const o=S.bty;o.lv=Math.max(1,o.lv|0);if(S.q.bounty==1&&!(REACH[at(o.x|0,o.y|0)]))Object.assign(o,lair(o.lv))}
const bountyPay=n=>({g:180+n*45,xp:Math.round(need()*.55)});
function bountyRows(){if(S.q.main!=4)return'';const n=S.bty.lv;return`<h3>Bounties</h3>`+row(rank(n),`${n-1?`${n-1} brought in. `:''}Your next bounty is level ${n}. Rook gives them out at the Great Bell`)}
// ---------- the hunt ----------
const onLand=(x,y)=>inb(x>>4,y>>4)&&(area?!block[at(x>>4,y>>4)]:REACH[at(x>>4,y>>4)]);
function bountyStep(){const o=S.bty;if(S.q.bounty!=1||o.got||boss||fight||pl.dead||Math.hypot(pl.x-o.x*16-8,pl.y-o.y*16-8)>112)return;const b=bounty(o.lv),hp=Math.round(b.hp*diff().hp),x=o.x*16+8,y=o.y*16+8;
  boss={k:b.k,d:{n:b.n,hp:b.hp,a:b.a,s:b.s,xp:Math.round(need()*.3),g:60+o.lv*8,col:b.col,call:b.call,mv:b.mv,fly:FOES[b.k]?.fly||BOSSES[b.k]?.fly},bty:1,boss:1,tr:b.tr,sc:b.sc,x,y,hp,max:hp,r:17,st:'rest',t:1.8,a:0,flip:1,col:b.col,hx:x,hy:y,kx:0,ky:0};foes=[boss];$('bossN').textContent=`${b.n}, level ${o.lv}`;$('boss').hidden=false;sfx('boom')}
async function bountyDown(b){if(b.tale=='kit')return kitDown();if(b.tale)return shadeDown(b);S.bty.got=1;$('boss').hidden=true;if(!calm)shake=9;sfx('win');S.side='bounty';toast(`${b.d.n} is beaten. Take the proof to Rook`);hud();save()}
function traits(b,dt){if(b.k=='quiet')quietPhase(b);if(onLand(b.x,b.y)){b.gx=b.x;b.gy=b.y}else if(b.st=='rest'){const x=(b.gx??b.hx)-b.x,y=(b.gy??b.hy)-b.y,q=Math.hypot(x,y)||1,v=Math.min(q,160*dt);b.x+=x/q*v;b.y+=y/q*v}
  const has=k=>b.tr.includes(k);if(b.hp<(b.lasthp??b.hp))b.calm=0;b.lasthp=b.hp;b.calm=(b.calm||0)+dt;
  if(has('burning')&&(b.bt=(b.bt??2)-dt)<0){b.bt=2.4;zone(pl.x,pl.y,18,1,b.d.a*.6,'#ff7a2a')}
  if(has('mending')&&b.calm>3&&b.hp<b.max){b.hp=Math.min(b.max,b.hp+b.max*.012*dt);b.lasthp=b.hp;if(R()<.2)parts.push({x:b.x+rnd(-12,12),y:b.y,vx:0,vy:0,h:rnd(.4,1.4),vh:1.2,t:.5,c:'#8fe06a',s:3})}
  if(has('calling')&&(b.ct=(b.ct??7)-dt)<0){b.ct=13;if(foes.length<4)for(const s of[-1,1])spawn(b.d.call,b.x+s*36,b.y+20)}}
// Attacks only bounties use
const NEWMV={
  // Jumps to where you stand and lands hard
  leap(b,dt,{dx,dy,d,rage,A,rest}){if(!b.lp){if(b.t<0){const q=Math.atan2(pl.y-b.hy,pl.x-b.hx),r=Math.min(105,Math.hypot(pl.x-b.hx,pl.y-b.hy));b.lp={x:b.x,y:b.y,X:b.hx+Math.cos(q)*r,Y:b.hy+Math.sin(q)*r,t:0};if(!onLand(b.lp.X,b.lp.Y)){b.lp.X=b.hx;b.lp.Y=b.hy}b.ax=dx/d;b.ay=dy/d;zone(b.lp.X,b.lp.Y,34,.8,A*1.25,b.d.col);sfx('dash')}return}const l=b.lp;l.t+=dt/.8;const q=Math.min(1,l.t);b.x=l.x+(l.X-l.x)*q;b.y=l.y+(l.Y-l.y)*q;b.z=Math.sin(q*3.1416)*48;if(q>=1){b.lp=null;b.z=0;puff(b.x,b.y,24,['#e8dcc0','#fff'],120);if(++b.n>=(rage?3:2))rest(1.3);else b.t=.35}},
  // Takes aim along a line, holds it, then lets three shots fly down it
  lance(b,dt,{dx,dy,d,rage,A,rest}){if(b.t>.35){b.ax=dx/d;b.ay=dy/d}if(b.t<0){const a=Math.atan2(b.ay,b.ax);for(const q of rage?[-.3,0,.3]:[0])for(let i=0;i<3;i++)shots.push({x:b.x+Math.cos(a+q)*(12+i*13),y:b.y+Math.sin(a+q)*(12+i*13),vx:Math.cos(a+q)*330,vy:Math.sin(a+q)*330,r:6,d:A,l:.9,c:b.d.col});sfx('spark');b.t=.8;if(++b.n>=(rage?4:3))rest(1.2)}},
  // Strikes the ground: circles spread out in rings, with gaps to stand in
  slam(b,dt,{rage,A,rest}){if(b.t<0){const r=34+b.n*30,m=6+b.n*3;for(let i=0;i<m;i++){const a=i/m*6.283+b.n*.4;zone(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r,15,.7,A,b.d.col)}if(!b.n)zone(b.x,b.y,24,.7,A,b.d.col);b.t=.3;if(++b.n>(rage?3:2))rest(1.5)}}};
// ---------- Rook ----------
PEOPLE.push({id:'rook',name:'Rook, bounty keeper',at:'bell',dx:6,dy:5,async talk(p){
  if(S.q.main!=4)return tell(p,'Not hiring. Nobody hunts anything in this fog. Put the bell right, then come and see me. I have a very long list.');
  const o=S.bty;
  if(S.q.bounty==1&&!o.got){const b=bounty(o.lv);return tell(p,`${b.n}. Still out there, in ${LAND[b.land]}. Follow the blue arrows.${b.tr.map(t=>' '+TRICKS[t]).join('')}`)}
  if(o.got){const n=o.lv,b=bounty(n),pay=bountyPay(n),five=n%5==0,was=rank(n);S.q.bounty=0;o.got=0;o.lv++;S.gold+=pay.g;sfx('win');const id=takeGear(makeGear(4,five?3:n>7?2:1));let more='';if(five){S.pts++;getMat('core');more=' Fifth one in a row, so there is a Keeper heart and a skill point in it too.'}
    toast(`Bounty level ${o.lv}`);gainXp(pay.xp);hud();save();await tell(p,`${b.n}! I had money on it eating you. Here: ${pay.g} gold and the ${id}.${more}`);if(rank(o.lv)!=was)await tell(p,`They have started calling you something in the towns. ${rank(o.lv)}. It suits you.`)}
  else if(o.lv==1&&!S.tut.bty)await tell(p,'So you are the one who rang the bell. The fog is gone, and now we can all see what was hiding in it. I pay for each one you bring down. They get worse as you go.');
  S.tut.bty=1;const n=o.lv,b=bounty(n);if(await choose(p,`Bounty level ${n}: ${b.n}, in ${LAND[b.land]}. ${b.say}${b.tr.map(t=>' '+TRICKS[t]).join('')} It pays ${bountyPay(n).g} gold.`,['I\u2019ll take it','Not now'])==0){Object.assign(o,lair(n),{got:0});S.q.bounty=1;S.side='bounty';sfx('quest');toast('Bounty taken: '+b.n);hud();save();opt.gSide?toast('Follow the blue arrows'):toast('Turn on the side quest guide in Options for arrows')}}});
