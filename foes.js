// Monsters that each fight in their own way, and the potions you can carry.
Object.assign(FOES,{
  puff:{n:'Fusecap',hp:30,a:15,s:34,xp:17,g:8,ai:'special'},
  bigjel:{n:'Great jelly',hp:62,a:9,s:24,xp:24,g:14,ai:'special',big:1},
  magpie:{n:'Thieving magpie',hp:26,a:5,s:78,xp:16,g:10,ai:'special',fly:1},
  hexer:{n:'Marsh hexer',hp:44,a:12,s:36,xp:30,g:18,ai:'special',pc:'#c8f06a'},
  maw:{n:'Sandmaw',hp:92,a:21,s:70,xp:40,g:20,ai:'special'},
  warden:{n:'Gate warden',hp:112,a:27,s:46,xp:44,g:24,ai:'special'},
  lancer:{n:'Frost lancer',hp:86,a:25,s:40,xp:52,g:24,ai:'special',pc:'#bfeaff'}});
Object.assign(MHGT,{puff:1.2,bigjel:1.9,magpie:1.4,hexer:2,maw:1.7,warden:2.1,lancer:2.2});
Object.assign(MDROP,{puff:'gel',bigjel:'gel',magpie:'dust',hexer:'dust',maw:'shell',warden:'iron',lancer:'crystal'});
// Where they turn up. Each waits until the hero is close to its level
const SPECIAL={[GRASS]:['bigjel','magpie'],[WOOD]:['puff','bigjel','magpie'],[MARSH]:['hexer','puff'],[DESERT]:['maw','warden','puff'],[SNOW]:['lancer','warden']};
const pickFoe=(k,b)=>{const l=(SPECIAL[b]||[]).filter(q=>LV[q]<=S.lvl+1&&foes.filter(f=>f.k==q).length<2);return l.length&&R()<.34?l[R()*l.length|0]:k};
AREAS.under.foes.push('puff');AREAS.choir.foes.push('hexer');AREAS.ember.foes.push('puff','warden');AREAS.crystal.foes.push('lancer');AREAS.sky.foes.push('lancer');
// A champion is a bigger, stronger monster that always drops gear
function crown(f){f.elite=1;f.d={...f.d,n:'Champion '+f.d.n.toLowerCase(),hp:f.d.hp*2.2,a:f.d.a*1.2,xp:f.d.xp*3,g:f.d.g*3};f.hp=f.max=Math.round(f.d.hp*diff().hp)}
const walkF=(f,x,y,sp,dt)=>{const q=Math.hypot(x,y)||1;x/=q;y/=q;for(const o of foes)if(o!=f){const e=dist(o,f);if(e<16&&e>0){x+=(f.x-o.x)/e*.8;y+=(f.y-o.y)/e*.8}}if(!move(f,x*sp*dt,y*sp*dt,5,f.d.fly))move(f,-y*sp*dt,x*sp*dt,5,f.d.fly)};
const FUSE=1.5,FUSER=44,TELL=1.15;
function explode(f){foes=foes.filter(x=>x!=f);blast(f.x,f.y,FUSER,0,'#ff8a3a');puff(f.x,f.y,30,['#ff8a3a','#ffd23f','#fff'],150,40);sfx('boom');if(!calm)shake=Math.max(shake,6);if(dist(f,pl)<FUSER+4)hurt(f.d.a*1.6,f);for(const o of[...foes])if(!o.hide&&dist(o,f)<FUSER+(o.r||6))wound(o,f.d.a*3,f,150)}
const SP={
  // Swells when you stay close. Step away and it calms down; stay and it goes off, hurting monsters too
  puff(f,dt,dx,dy,d){f.fuse=f.fuse||0;if(d<40){const was=f.fuse*4|0;f.fuse+=dt;if((f.fuse*4|0)!=was&&opt.sfx)tone(420+f.fuse*380,0,.06,'square',.06)}else f.fuse=Math.max(0,f.fuse-dt*.9);if(d>18)walkF(f,dx,dy,f.d.s*(f.fuse>.2?.8:1.25),dt);if(f.fuse>=FUSE)explode(f)},
  // Leaps onto the spot where you stood. Splits into small jellies when beaten
  bigjel(f,dt,dx,dy,d){if(f.st=='wind'){f.z=Math.sin(clamp(1-f.t/.8,0,1)*3.14)*38;move(f,(f.tx-f.x)*Math.min(1,dt*4),(f.ty-f.y)*Math.min(1,dt*4),5);if(f.t<0){f.z=0;f.st='chase';f.t=rnd(1.1,1.8)}return}if(d>20)walkF(f,dx,dy,f.d.s*(Math.sin(f.a*6)>0?1.6:.3),dt);if(d<95&&f.t<0){f.st='wind';f.t=.8;f.ax=dx/d;f.ay=dy/d;f.tx=pl.x;f.ty=pl.y;zone(pl.x,pl.y,25,.8,f.d.a,'#8fe06a')}},
  // Swoops in, takes gold and flies off. Beat it before it gets away to win the gold back
  magpie(f,dt,dx,dy,d){if(f.loot!=null){f.run2-=dt;walkF(f,-dx,-dy,f.d.s*1.05,dt);if(R()<.2)parts.push({x:f.x,y:f.y,vx:0,vy:0,h:1,g:4,t:.5,c:'#ffd23f',s:2});if(f.run2<0){foes=foes.filter(x=>x!=f);puff(f.x,f.y,12,['#fff','#2a2a3a'],60,40);toast(`The magpie got away with ${f.loot} gold`)}return}
    if(f.t>0){walkF(f,-dy+dx*.2,dx+dy*.2,f.d.s*.7,dt);return}walkF(f,dx,dy,f.d.s*1.35,dt);if(d<14){f.t=rnd(1.4,2.2);if(pl.inv>0||pl.block)return;hurt(f.d.a,f);const g=Math.min(S.gold,Math.round(8+S.lvl*5));if(g>4){S.gold-=g;f.loot=g;f.run2=7;say(pl.x,pl.y,`-${g} gold`,'#ffd23f',9,2.2);sfx('coin');hud()}}},
  // Hangs back and heals other monsters. A strong hit stops the spell
  hexer(f,dt,dx,dy,d){f.ht=(f.ht??2)-dt;if(f.st=='wind'){if(f.t<0){f.st='chase';f.t=rnd(1.4,2);if(f.heal){f.ht=6;for(const o of foes)if(o!=f&&!o.hide&&dist(o,f)<130&&o.hp<o.max){const h=Math.round(Math.min(o.max-o.hp,o.max*.2));o.hp+=h;say(o.x,o.y,'+'+h,'#c8f06a');puff(o.x,o.y,8,['#c8f06a','#fff'],40,30)}parts.push({x:f.x,y:f.y,ring:60,t:.4,c:'#c8f06a'})}else for(const q of[-.22,.22])shoot(f,Math.atan2(dy,dx)+q,105,f.d.a,f.d.pc)}return}
    if(d<72)walkF(f,-dx,-dy,f.d.s*1.15,dt);else if(d>120)walkF(f,dx,dy,f.d.s,dt);f.heal=f.ht<0&&foes.some(o=>o!=f&&dist(o,f)<130&&o.hp<o.max*.85)?1:0;if(f.heal||f.t<0&&d<150){f.st='wind';f.t=f.heal?1.1:.6;f.ax=dx/d;f.ay=dy/d}},
  // Swims under the sand where you cannot hit it, then bursts up from below
  maw(f,dt,dx,dy,d){if(f.st=='wind'){f.hide=1;if(R()<.6)puff(f.x,f.y,1,['#eec380','#a86a2c'],50);if(f.t<0){f.hide=0;f.st='up';f.t=2.1;sfx('boom');puff(f.x,f.y,26,['#eec380','#a86a2c'],120,50)}return}
    if(f.st=='up'){f.hide=0;if(d<22&&(f.bite=(f.bite||0)-dt)<0){f.bite=1.1;f.ax=dx/d;f.ay=dy/d;hurt(f.d.a*.6,f)}if(f.t<0){f.st='chase';f.t=rnd(1.2,2);puff(f.x,f.y,14,['#eec380','#a86a2c'],60)}return}
    f.hide=1;if(R()<.5)puff(f.x,f.y,1,['#eec380','#a86a2c'],30);if(d>6){move(f,dx/d*f.d.s*dt,0,5,1);move(f,0,dy/d*f.d.s*dt,5,1)}if(f.t<0&&d<20&&free(f.x,f.y,5)){f.st='wind';f.t=.7;f.ax=dx/d;f.ay=dy/d;zone(f.x,f.y,28,.7,f.d.a,'#eec380')}},
  // Turns slowly behind a shield. Get behind it, or break the shield with a third swing
  warden(f,dt,dx,dy,d){const to=Math.atan2(dy,dx);f.face??=to;f.brk=(f.brk||0)-dt;let q=(to-f.face)%6.2832;if(q>3.1416)q-=6.2832;if(q<-3.1416)q+=6.2832;if(f.st=='wind'){if(f.t<0){f.st='hit';f.t=.2;f.done=0}return}if(f.st=='hit'){move(f,f.ax*150*dt,f.ay*150*dt,5);if(!f.done&&d<f.r+13){f.done=1;hurt(f.d.a,f)}if(f.t<0){f.st='chase';f.t=rnd(1,1.6)}return}
    f.face+=clamp(q,-2.3*dt,2.3*dt);if(f.brk>0)return;if(d>24)walkF(f,Math.cos(f.face),Math.sin(f.face),f.d.s,dt);else if(f.t<0&&Math.abs(q)<.7){f.st='wind';f.t=.45;f.ax=Math.cos(f.face);f.ay=Math.sin(f.face)}},
  // Draws a line towards you, holds it, then throws a very fast lance along it
  lancer(f,dt,dx,dy,d){if(f.st=='wind'){if(f.t>.38){f.ax=dx/d;f.ay=dy/d}if(f.t<0){shots.push({x:f.x+f.ax*10,y:f.y+f.ay*10,vx:f.ax*380,vy:f.ay*380,r:6,d:f.d.a*1.2,l:.7,c:f.d.pc});sfx('spark');f.st='chase';f.t=rnd(1.5,2.4)}return}if(d<80)walkF(f,-dx,-dy,f.d.s*1.1,dt);else if(d>170)walkF(f,dx,dy,f.d.s,dt);if(f.t<0&&d<200){f.st='wind';f.t=TELL;f.ax=dx/d;f.ay=dy/d}}};
function special(f,dt,dx,dy,d,home){if((d>240||home||pl.dead)&&f.loot==null){f.st='idle';f.hide=0;f.z=0;f.fuse=0;return}SP[f.k](f,dt,dx,dy,d)}
// The warden's shield: hits from the front barely hurt until it is broken
function shielded(f,d,src,kb,crit){if(f.boss)return f.tr?.includes('stone')&&f.hp>f.max*.5?d*.65:d;if(f.k!='warden'||f.brk>0||f.st=='idle')return d;let q=Math.atan2(src.y-f.y,src.x-f.x)-(f.face||0);q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(q>1.2)return d*1.4;if(kb>=150){f.brk=2.4;f.st='chase';f.t=1;say(f.x,f.y,'Shield broken','#ffd466',9,2.2);sfx('boom');puff(f.x,f.y,14,['#c8ccd0','#ffd466'],90);return d}puff(f.x+Math.cos(f.face)*8,f.y+Math.sin(f.face)*8,4,['#fff','#ffd466'],60);say(f.x,f.y,'Blocked','#c8ccd0',7,2.1);return d*.12}
function fallen(f){if(f.loot){S.gold+=f.loot;toast(`You got your ${f.loot} gold back`)}if(f.k=='bigjel')for(let i=0;i<3;i++){const a=i*2.1+R(),x=f.x+Math.cos(a)*14,y=f.y+Math.sin(a)*14;if(free(x,y,6)){spawn('slime',x,y);const s=foes[foes.length-1];s.kid=1;s.low=f.low;s.st='chase';s.t=rnd(.6,1.4);s.kx=Math.cos(a)*90;s.ky=Math.sin(a)*90}}if(f.elite&&!f.sum){const id=makeGear(f.d.xp<100?1:f.d.xp<150?3:4,R()<.4?2:1);drops.push({x:f.x,y:f.y,id,t:0})}}
// ---------- models ----------
Object.assign(RIG,{
  puff:()=>{const b=eyes(T().add(S2,'#d8553a',0,.32,0,.34,.33,.34,{top:'#ffb04a'}).add(C8,'#6b4630',0,.58,0,.1,.12,.1).add(Tor(.3,10,4),'#8a2c24',0,.12,0,.28,.24,.28),.28,.36,.12,.055).add(B,LINE,.34,.22,0,.03,.03,.12);for(let i=0;i<6;i++)b.add(Ico(0,1),'#ffe08a',Math.cos(i*1.05+.5)*.29,.42+i%2*.08,Math.sin(i*1.05+.5)*.29,.05,.05,.05,{glow:1});const s=mesh(T().add(C5,'#e8dcc0',0,0,0,.025,.18,.025).add(Ico(0,1),'#fff3a8',0,.22,0,.07,.09,.07,{glow:1}));return{s:1.15,h:1.1,parts:{body:[mesh(b),0,0,0],fuse:[s,0,.68,0,'body']},pose:(f,t,r)=>{const q=(f.fuse||0)/FUSE,k=1+q*.55+(q?Math.sin(t*(14+q*26))*.07*q:Math.sin(t*5)*.04);return{body:[0,0,0,0,Math.abs(Math.sin(t*7))*.08*r,0,k,k*(1+q*.1),k],fuse:[Math.sin(t*9)*.2,0,.2]}}}},
  bigjel:()=>({...RIG.slime(),s:2.05}),
  magpie:()=>birdR('#23233a','#f4f4f8','#8a8a9a',1.05,1.1),
  hexer:monkR('#5a7030','#8a9a44',1.15,1.7,1),
  maw:()=>{const c='#c98a4a',seg=r=>mesh(T().add(S2,c,0,0,0,r,r*.8,r,{top:'#eec380'}).add(Tor(.18,12,4),'#8a5428',0,-.04,0,r*.98,r*.6,r*.98)),h=T().add(S2,c,0,.05,0,.36,.34,.36,{top:'#eec380'}).add(S1,'#7a1f28',.2,.1,0,.2,.24,.24);for(let i=0;i<8;i++){const a=i*.785;h.add(K6,'#fff6dc',.34,.1+Math.sin(a)*.2,Math.cos(a)*.2,.045,.16,.045,{rz:-1.5})}eyes(h,.12,.32,.2,.05,'#ffe07a',1);return{s:1.35,h:1.6,parts:{a:[seg(.4),0,.1,0],b:[seg(.36),0,.36,0,'a'],c:[seg(.33),.03,.32,0,'b'],head:[mesh(h),.08,.32,0,'c']},pose:(f,t,r,w)=>{const s=Math.sin(t*3)*.13;return{a:[0,0,s*.4],b:[s,0,s],c:[-s,0,-s-.1],head:[0,Math.sin(t*2)*.2,w?.5:-.35+s]}}}},
  warden:()=>{const M='#6a6f80',D='#454a5a',G='#c8a040',b=T().add(Cyl(.8,8),M,0,-.08,0,.27,.56,.25).add(Tor(.2,10,4),G,0,.06,0,.25,.2,.23).add(S1,D,0,.42,.28,.15,.13,.15).add(S1,D,0,.42,-.28,.15,.13,.15),h=T().add(Cyl(.86,8),M,0,0,0,.2,.34,.2).add(B,'#ff8a4a',.18,.2,0,.05,.045,.22,{glow:1}).add(K6,'#a83a2c',-.04,.32,0,.07,.32,.12),a=mesh(T().add(C5,D,0,-.32,0,.07,.34,.07)),l=mesh(T().add(C5,D,0,-.38,0,.09,.4,.09).add(B,M,.05,-.36,0,.24,.09,.16)),sh=T().add(B,'#7a4a2c',0,0,0,.08,.86,.62).add(B,G,.03,.41,0,.06,.07,.66).add(B,G,.03,-.41,0,.06,.07,.66).add(B,G,.03,0,.3,.06,.86,.06).add(B,G,.03,0,-.3,.06,.86,.06).add(S1,'#f0c04a',.05,0,0,.08,.14,.14);return{s:1.35,h:1.9,parts:{body:[mesh(b),0,.48,0],head:[mesh(h),0,.5,0,'body'],armR:[a,0,.4,.3,'body'],mace:[mesh(T().add(C8,'#6b4630',0,-.5,0,.035,.6,.035).add(Ico(0,1),M,0,-.56,0,.14)),0,-.28,0,'armR'],shield:[mesh(sh),.38,.16,-.06,'body'],legR:[l,0,.44,.13],legL:[l,0,.44,-.13]},pose:(f,t,r,w)=>{const s=r*sw(t,.45),o=f.brk>0;return{body:[0,0,o?.18:-.05],head:[o?Math.sin(t*9)*.2:0,0,0],armR:[0,0,w?2.7:f.st=='hit'?.9:.35],mace:[0,0,w?.5:1.1],shield:o?[1.4,0,0,-.1,-.42,-.35]:[0,0,0],legR:[0,0,s],legL:[0,0,-s]}}}},
  lancer:()=>{const r=monkR('#7fa6cc','#e8f6ff',1.25,1.9)();r.parts.spear=[mesh(T().add(C5,'#dff4ff',0,-.8,0,.035,1.5,.035,{glow:.5}).add(K6,'#ffffff',0,.68,0,.09,.4,.09,{glow:1})),0,-.4,0,'armR'];const p=r.pose;r.pose=(f,t,u,w)=>({...p(f,t,u,0),armR:[0,0,w?2.2:.8],armL:[0,0,w?1.5:.4],spear:[0,0,w?-3.6:-.5]});return r}});
// Marks on the ground: how close a fusecap is to going off, and where a lance will fly
function foeMarks(){taleMarks();for(const f of foes){const y=heightAt(f.x,f.y)+.05;if(f.fuse>.05)decal(0,trs(f.x/16,y,f.y/16,0,0,0,FUSER/16),[1,.45,.1,1],Math.min(1,f.fuse/FUSE));if(f.bty)decal(1,trs(f.x/16,y,f.y/16,0,0,0,1.7+Math.sin(clock*3)*.1),[...c3(f.col).map(v=>v/255),.9]);if(f.k=='lancer'&&f.st=='wind'||f.st=='lance'){const a=Math.atan2(f.ay,f.ax),n=f.t<.38;decal(4,trs((f.x+f.ax*105)/16,y,(f.y+f.ay*105)/16,0,-a,0,6.4,1,.3),n?[1,.25,.15,1]:[.6,.85,1,.6])}if(f.elite)decal(1,trs(f.x/16,y,f.y/16,0,0,0,1.1),[1,.76,.23,.9])}}
// ---------- potions ----------
const CARRY=5,ITEMS={
  pot:{n:'Potion',c:'#e0503c',t:'Restores 40% health',i:'M9 3h6M10 3v6l-5 8a3 3 0 0 0 3 4h8a3 3 0 0 0 3-4l-5-8V3M7 15h10'},
  eth:{n:'Ether',c:'#3f9fd0',t:'Refills your magic',i:'M9 3h6M10 3v4a7 7 0 1 0 4 0V3M6 14h12'},
  might:{n:'Might brew',c:'#d8752f',t:'Hit a quarter harder for three minutes',i:'M7 3h10l-1 5 2 3v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-3zM12 11v7M9.500 14l2.500-3 2.500 3'},
  stone:{n:'Stone brew',c:'#8a8f7a',t:'Take a fifth less damage for three minutes',i:'M7 3h10l-1 5 2 3v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-3zM9 12h6v3l-3 3-3-3z'}};
const count=k=>k=='pot'?S.pot:k=='eth'?S.eth:S.bag[k]||0,addItem=(k,n)=>{if(k=='pot')S.pot+=n;else if(k=='eth')S.eth+=n;else S.bag[k]=(S.bag[k]||0)+n};
// Adds up to n drinks without passing the carry limit, and says how many fitted
const gain=(k,n)=>{n=clamp(CARRY-count(k),0,n);addItem(k,n);return n};
const price=k=>k=='pot'?50+S.lvl*10:45+S.lvl*8,owned=()=>Object.keys(ITEMS).filter(k=>count(k)>0);
function nextItem(){const l=Object.keys(ITEMS).filter(k=>count(k)>0||k==S.item);S.item=l[(l.indexOf(S.item)+1)%l.length];sfx('tap');toast(`${ITEMS[S.item].n}: ${ITEMS[S.item].t.toLowerCase()}`);hud()}
function useItem(k=S.item){if(mode!='play'||busy||pl.dead)return;const o=ITEMS[k];if(!count(k))return toast(`No ${o.n.toLowerCase()} left`);if(k=='pot'&&S.hp>=maxHp())return toast('Already at full health');if(k=='eth'&&S.mp>=maxMp()-1)return toast('Your magic is already full');if(S.brew[k]&&brewOn(k))return toast(o.n+' is still working');if(pl.potT>0)return toast(`Next drink in ${Math.ceil(pl.potT)} seconds`);
  addItem(k,-1);pl.potT=BAL.potWait;sfx('drink');puff(pl.x,pl.y-8,12,[o.c,'#fff'],40,40);if(k=='pot'){const h=Math.round(maxHp()*BAL.pot*(S.charm=='fork'?1.8:1));S.hp=Math.min(maxHp(),S.hp+h);say(pl.x,pl.y,'+'+h,'#a4f08a')}else if(k=='eth'){S.mp=maxMp();say(pl.x,pl.y,'Magic full','#8fd6f2')}else{S.brew[k]=S.played+180;say(pl.x,pl.y,o.n,'#ffd466')}
  if(!count(k)&&owned().length)S.item=owned()[0];hud()}
function itemHud(){if(!ITEMS[S.item])S.item='pot';const o=ITEMS[S.item],more=owned().some(k=>k!=S.item);$('potN').textContent=count(S.item);$('potI').innerHTML=`<path d="${o.i}"/>`;$('bP').style.background=o.c+'dd';$('bP').setAttribute('aria-label','Drink '+o.n.toLowerCase());$('bI').hidden=!more;if(more&&!S.tut.item&&mode=='play'){S.tut.item=1;toast('Tap the small arrows by your potion to switch drinks')}}
