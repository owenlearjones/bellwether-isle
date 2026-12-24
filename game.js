// Bellwether Isle: play loop, combat, drawing, menus and saving.
const $=i=>document.getElementById(i),R=Math.random,rnd=(a,b)=>a+R()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NC=N/4;
const STONEPOS={};for(const id of['salt','bell','dune','high','hut','moss']){const p=P[id];STONEPOS[id]={x:p.x+(id=='bell'?3:0),y:p.y+(id=='bell'?2:0)};block[at(STONEPOS[id].x,STONEPOS[id].y)]=1}
PEOPLE.forEach(p=>{p.x=(P[p.at].x+p.dx)*TS+8;p.y=(P[p.at].y+p.dy)*TS+12;p.dir=0});
const fresh=()=>({v:1,x:88*TS+8,y:133*TS,hp:74,mp:38,lvl:1,xp:0,pts:0,str:0,vig:1,spi:1,bonus:0,gold:20,pot:1,eth:0,weapon:'drift',armour:'coat',charm:'none',weapons:['drift'],armours:['coat'],charms:['none'],spells:[],spell:'',q:{},k:{},it:{},dead:{},way:['salt'],home:'salt',chests:[],herbs:{},found:[],seen:'',time:.3,side:'',diff:1,played:0,savedAt:0,tut:{}});
let S=fresh(),mode='title',seen=new Uint8Array(NC*NC),foes=[],shots=[],zones=[],parts=[],texts=[],boss=null,shake=0,stop=0,busy=false,place='',clock=0;
const pl={x:0,y:0,fx:0,fy:1,dir:0,flip:0,walk:0,at:0,acd:0,combo:0,dash:0,dcd:0,inv:0,scd:0,smax:1,flash:0,dead:0,vx:0,vy:0};
let lvT=0,lesson=0;
// Difficulty belongs to each journey (S.diff). dmg scales hits on the hero, hp scales monster and boss health
const DIFF=[{n:'Easy',t:'Monsters hit softer and fall sooner',dmg:.6,hp:.75},{n:'Normal',t:'A fair fight',dmg:1,hp:1},{n:'Hard',t:'Monsters hit harder and last longer',dmg:1.5,hp:1.4}];
const diff=()=>DIFF[S.diff]||DIFF[1];
// Monsters already on the field keep the same share of their health
function setDiff(i){S.diff=i;for(const f of new Set(boss?[...foes,boss]:foes)){const m=Math.round(f.d.hp*diff().hp);f.hp=f.hp>0?Math.max(1,f.hp*m/f.max):f.hp;f.max=m}}
const maxHp=()=>60+S.vig*14+(S.lvl-1)*6+S.bonus+(S.charm=='coral'?40:0),maxMp=()=>30+S.spi*8+(S.lvl-1)*2,power=()=>WEAPONS[S.weapon].a+S.str*2+(S.lvl-1)*.8,magic=()=>(10+S.spi*4+S.lvl*1.5)*(S.charm=='moon'?1.4:1),guard=()=>ARMOURS[S.armour].d,need=()=>Math.round(20*Math.pow(S.lvl,1.45));

// ---------- sound ----------
let AC,master,musicG;const opt=(()=>{try{return JSON.parse(localStorage.getItem('bellwether-opt'))||{}}catch{return{}}})();opt.sfx??=1;opt.music??=1;opt.gMain??=opt.trail??1;opt.gSide??=opt.trail??1;
const saveOpt=()=>{try{localStorage.setItem('bellwether-opt',JSON.stringify(opt))}catch{}};
function wake(){if(!AC){try{AC=new(window.AudioContext||webkitAudioContext)();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination)}catch{return}}if(AC.state!='running')AC.resume?.().catch(()=>{})}
function tone(f,t=0,d=.12,type='square',v=.12,to){if(!AC||AC.state!='running')return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.008);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g);g.connect(master);o.start(s);o.stop(s+d+.02)}
function sfx(n){if(!opt.sfx)return;({swing:()=>tone(420,0,.09,'triangle',.12,160),hit:()=>{tone(180,0,.1,'square',.14,60);tone(90,0,.12,'sawtooth',.1,40)},hurt:()=>tone(300,0,.22,'sawtooth',.14,70),die:()=>{tone(260,0,.12,'square',.1,120);tone(150,.08,.2,'square',.1,40)},coin:()=>{tone(988,0,.06,'square',.06);tone(1318,.06,.14,'square',.06)},dash:()=>tone(200,0,.14,'triangle',.12,620),spark:()=>tone(900,0,.16,'sawtooth',.08,240),boom:()=>{tone(120,0,.4,'sawtooth',.2,30);tone(70,0,.5,'square',.14,28)},drink:()=>{tone(420,0,.08,'sine',.2);tone(560,.08,.08,'sine',.2);tone(740,.16,.14,'sine',.2)},level:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.25,'square',.09)),quest:()=>[392,523,587].forEach((f,i)=>tone(f,i*.1,.25,'triangle',.18)),win:()=>[523,523,784,1047].forEach((f,i)=>tone(f,i*.12,.3,'triangle',.2)),bell:()=>[196,392,587,784].forEach((f,i)=>tone(f,0,3.5-i*.6,'sine',.28)),tap:()=>tone(600,0,.04,'square',.05)})[n]?.()}
let beat=0;setInterval(()=>{if(!AC||!opt.music||mode=='title'&&!AC||document.hidden)return;beat++;const fight=!!boss,b=mode=='title'?GRASS:bio[at(clamp(pl.x>>4,0,N-1),clamp(pl.y>>4,0,N-1))]||GRASS,root={[GRASS]:262,[WOOD]:220,[MARSH]:196,[DESERT]:233,[SNOW]:294}[b],sc=b==DESERT?[0,1,4,5,7,10]:b==MARSH?[0,3,5,6,10]:[0,2,4,7,9];const n=k=>root*Math.pow(2,(sc[((k%sc.length)+sc.length)%sc.length]+12*Math.floor(k/sc.length))/12);
  if(fight){tone(n(0)/4,0,.2,'triangle',.22);if(beat%2)tone(n([0,2,3,1][beat>>1&3])/2,0,.16,'square',.05)}else{if(beat%8==0)tone(n(0)/2,0,1.8,'sine',.12);if(beat%8==4)tone(n(beat%16==4?3:2)/2,0,1.6,'sine',.1);if(hash(beat%64>>0,b,SEED)>.55)tone(n(hash(beat%32,b,5)*7|0),0,.9,'triangle',.06)}},300);

// ---------- input ----------
const held={},keys={},stick={x:0,y:0,on:0,run:0};
const KEY={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyZ:'zl',KeyX:'zr'};
addEventListener('keydown',e=>{wake();if(e.repeat)return;const c=e.code;if(!$('talk').hidden){if(['Space','Enter','KeyE'].includes(c)&&document.activeElement?.parentElement?.id!='opts'){e.preventDefault();$('opts').firstChild?.click()}return}
  if(!$('panel').hidden){if(['Escape','KeyI','KeyM'].includes(c))closePanel();return}if(mode!='play')return;
  if(KEY[c]){keys[KEY[c]]=1;e.preventDefault()}if(c=='Space'||c=='KeyJ'){held.a=1;e.preventDefault()}if(c.startsWith('Shift'))keys.run=1;if(c=='KeyK')dash();if(c=='KeyL')cast();if(c=='KeyH')drink();if(c=='KeyQ')cycle();if(c=='KeyE'||c=='Enter')interact();if(c=='KeyM')openPanel('Map');if(c=='KeyI'||c=='Escape')openPanel('Hero')});
addEventListener('keyup',e=>{const k=KEY[e.code];if(k)keys[k]=0;if(e.code.startsWith('Shift'))keys.run=0;if(e.code=='Space'||e.code=='KeyJ')held.a=0});
const letGo=()=>{for(const k in keys)keys[k]=0;held.a=0;stick.on=stick.x=stick.y=stick.run=0;$('stick').className='';$('stick').hidden=true};
addEventListener('blur',letGo);
{const v=$('view'),orb=new Map();let id=null,ox=0,oy=0,moved=0,pinch=0;
  const spin=(dx,dy)=>{orbit.yaw-=dx*.008;orbit.pitch=clamp(orbit.pitch+dy*.005,.38,1.35)};
  v.addEventListener('pointerdown',e=>{wake();if(mode!='play'||busy)return;try{v.setPointerCapture(e.pointerId)}catch{}if(e.pointerType=='mouse'||e.clientX>innerWidth*.5||id!=null){orb.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pinch=0;return}id=e.pointerId;ox=e.clientX;oy=e.clientY;stick.on=1;const s=$('stick');s.hidden=false;s.style.left=ox+'px';s.style.top=oy+'px';s.firstChild.style.transform=''});
  v.addEventListener('pointermove',e=>{const o=orb.get(e.pointerId);if(o){const dx=e.clientX-o[0],dy=e.clientY-o[1];orb.set(e.pointerId,[e.clientX,e.clientY]);if(busy)return;moved+=Math.abs(dx)+Math.abs(dy);if(orb.size==2){const[a,b]=[...orb.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)orbit.zoom=clamp(orbit.zoom*pinch/d,.55,1.35);pinch=d}else if(moved>4)spin(dx,dy);return}
    if(e.pointerId!=id||!stick.on)return;let dx=e.clientX-ox,dy=e.clientY-oy,d=Math.hypot(dx,dy),m=Math.min(d,64);stick.run=d>(stick.run?44:52)?1:0;$('stick').className=stick.run?'run':'';if(d<7){stick.x=stick.y=0}else{stick.x=dx/d*Math.min(1,m/32);stick.y=dy/d*Math.min(1,m/32)}$('stick').firstChild.style.transform=d?`translate(${dx/d*m}px,${dy/d*m}px)`:''});
  const up=e=>{if(orb.delete(e.pointerId)){pinch=0;if(e.type=='pointerup'&&e.pointerType=='mouse'&&moved<5&&!busy)swing()}if(e.pointerId!=id)return;id=null;stick.on=stick.x=stick.y=stick.run=0;$('stick').className='';$('stick').hidden=true};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
  v.addEventListener('wheel',e=>{e.preventDefault();if(mode=='play')orbit.zoom=clamp(orbit.zoom*(1+Math.sign(e.deltaY)*.08),.55,1.35)},{passive:false});
  const press=(b,dn,upf)=>{const el=$(b);el.addEventListener('pointerdown',e=>{e.preventDefault();wake();el.classList.add('on');dn()});for(const n of['pointerup','pointercancel','pointerleave'])el.addEventListener(n,()=>{el.classList.remove('on');upf?.()});el.addEventListener('click',e=>{if(e.detail==0){dn();setTimeout(()=>upf?.(),120)}})};
  press('bA',()=>held.a=1,()=>held.a=0);press('bD',dash);press('bS',cast);press('bC',cycle);press('bP',drink);
  addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault())}
$('act').onclick=()=>{wake();interact()};$('mini').onclick=()=>openPanel('Map');$('menuB').onclick=()=>openPanel('Hero');$('coach').onclick=()=>{const go=$('coach').dataset.go;if(go=='hunt'){if(S.tut.fight)S.tut.low=S.lvl;S.tut.fight=1;$('coach').hidden=true;startHunt()}else{if(tipK)tipDone(tipK);openPanel(go)}};$('closeP').onclick=()=>closePanel();$('leave').onclick=()=>leave();

// ---------- physics ----------
const solid=(x,y,fly)=>{const tx=x>>4,ty=y>>4;if(tx<1||ty<1||tx>N-2||ty>N-2)return 1;const i=at(tx,ty);if(!block[i])return 0;if(fly)return tile[i]==ROCK||obj[i]==9;return 1};
const free=(x,y,r,fly)=>!solid(x-r,y-r*.5,fly)&&!solid(x+r,y-r*.5,fly)&&!solid(x-r,y+r*.4,fly)&&!solid(x+r,y+r*.4,fly);
function move(e,dx,dy,r=4,fly){let ok=0;if(dx&&free(e.x+dx,e.y,r,fly)){e.x+=dx;ok=1}if(dy&&free(e.x,e.y+dy,r,fly)){e.y+=dy;ok=1}
  if(!ok&&e==pl&&(dx||dy)){if(Math.abs(dx)>Math.abs(dy)){for(const s of[-1,1])if(free(e.x+dx,e.y+s*7,r)&&free(e.x,e.y+s*.9,r)){e.y+=s*.9;break}}else for(const s of[-1,1])if(free(e.x+s*7,e.y+dy,r)&&free(e.x+s*.9,e.y,r)){e.x+=s*.9;break}}return ok}
const puff=(x,y,n,c,sp=50,z=0)=>{for(let i=0;i<n&&parts.length<260;i++){const a=R()*6.3,v=rnd(.2,1)*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vh:rnd(.6,2.2)+z/16,g:7,h:rnd(.3,.9),t:rnd(.25,.6),c:Array.isArray(c)?c[R()*c.length|0]:c,s:R()>.6?2:1})}};
const say=(x,y,t,c='#fff',s=8,h=1.7)=>texts.push({x,y,t,c,s,h,l:.8});

// ---------- hero actions ----------
const nearest=(r,o=pl)=>{let b,m=r;for(const f of foes){if(f.hide)continue;const d=dist(f,o)-(f.r||6);if(d<m){m=d;b=f}}return b};
function face(x,y){const d=Math.hypot(x,y)||1;pl.fx=x/d;pl.fy=y/d;if(Math.abs(x)>Math.abs(y)*1.1){pl.dir=2;pl.flip=x<0}else{pl.dir=y<0?1:0;pl.flip=0}}
function swing(){if(pl.acd>0||pl.dash>0)return;const f=nearest(42);if(f)face(f.x-pl.x,f.y-pl.y);pl.combo=pl.since<.55?(pl.combo+1)%3:0;pl.since=0;pl.at=.24;pl.acd=pl.combo==2?.46:.3;pl.hitDone=0;sfx('swing')}
function strike(){pl.hitDone=1;const reach=pl.combo==2?34:28,a=Math.atan2(pl.fy,pl.fx);let any=0;for(const f of[...foes]){if(f.hide)continue;const d=dist(f,pl);if(d>reach+(f.r||6))continue;let q=Math.abs(Math.atan2(f.y-pl.y,f.x-pl.x)-a);if(q>Math.PI)q=6.283-q;if(q>1.35&&d>14)continue;const crit=R()<.1;wound(f,power()*rnd(.85,1.15)*(pl.combo==2?1.5:1)*(crit?1.7:1),pl,pl.combo==2?210:120,crit);any=1}
  for(let i=0;i<shots.length;i++)if(!shots[i].own&&dist(shots[i],pl)<reach){puff(shots[i].x,shots[i].y,4,'#fff');shots.splice(i--,1)}
  const tx=(pl.x+pl.fx*14)>>4,ty=(pl.y+pl.fy*12)>>4,o=inb(tx,ty)&&obj[at(tx,ty)];if(o==13||o==12||o==11)puff(tx*16+8,ty*16+10,5,['#8cc458','#5a9a46'],40,30);if(any){stop=.045;if(!calm)shake=Math.max(shake,pl.combo==2?3:1.5)}}
function dash(){if(mode!='play'||busy||pl.dcd>0||pl.dead)return;let x=pl.vx,y=pl.vy;if(!x&&!y){x=pl.fx;y=pl.fy}const d=Math.hypot(x,y)||1;pl.dx=x/d;pl.dy=y/d;pl.dash=.2;pl.dcd=.7;pl.inv=Math.max(pl.inv,.3);sfx('dash');puff(pl.x,pl.y,6,['#e8dcc0','#c4b494'],36)}
function drink(){if(mode!='play'||busy||pl.dead)return;if(!S.pot)return toast('No potions left');if(S.hp>=maxHp())return toast('Already at full health');S.pot--;const h=Math.round(maxHp()*.45);S.hp=Math.min(maxHp(),S.hp+h);say(pl.x,pl.y,'+'+h,'#a4f08a');puff(pl.x,pl.y-8,12,['#a4f08a','#fff'],40,40);sfx('drink');hud()}
function cycle(){if(S.spells.length<2)return;S.spell=S.spells[(S.spells.indexOf(S.spell)+1)%S.spells.length];sfx('tap');toast(SPELLS[S.spell].n);hud()}
function cast(){if(mode!='play'||busy||pl.dead||!S.spell||pl.scd>0)return;const s=SPELLS[S.spell];
  if(S.mp<s.c){if(S.eth){S.eth--;S.mp=maxMp();sfx('drink');say(pl.x,pl.y,'Ether','#8fd6f2')}else return toast('Not enough magic')}
  S.mp-=s.c;pl.scd=pl.smax=s.cd;const m=magic();
  if(S.spell=='spark'||S.spell=='flare'){const f=nearest(150);if(f)face(f.x-pl.x,f.y-pl.y);const v=S.spell=='spark'?230:125;shots.push({x:pl.x+pl.fx*8,y:pl.y+pl.fy*8,vx:pl.fx*v,vy:pl.fy*v,own:1,r:S.spell=='spark'?4:7,d:m*(S.spell=='spark'?1.1:1.2),l:1.3,c:S.spell=='spark'?'#fff3a8':'#ff9a3a',boom:S.spell=='flare'?38:0});sfx('spark')}
  if(S.spell=='thorn'){sfx('boom');for(let i=0;i<14;i++){const a=i/14*6.283;for(let j=0;j<5;j++)parts.push({x:pl.x+Math.cos(a)*(14+j*7),y:pl.y+Math.sin(a)*(14+j*7),vx:0,vy:0,h:.05,vh:3.6-j*.3,g:9,t:.6,s:3,c:j%2?'#4f9a4a':'#b5e070'})}blast(pl.x,pl.y,48,m*1.7,'#93d060',1)}
  if(S.spell=='frost'){sfx('boom');puff(pl.x,pl.y,34,['#fff','#a6d2e8','#6fb4e0'],130);for(const f of[...foes])if(dist(f,pl)<72+(f.r||0)){f.ice=f.boss?1.2:3;wound(f,m*1.1,pl,0)}}
  hud()}
function blast(x,y,r,d,c,own){puff(x,y,18,[c,'#fff'],r*2.2);parts.push({x,y,ring:r,t:.3,c});if(own)for(const f of[...foes])if(!f.hide&&Math.hypot(f.x-x,f.y-y)<r+(f.r||6))wound(f,d*rnd(.9,1.1),{x,y},150)}
function wound(f,d,src,kb,crit){if(f.hp<=0)return;d=Math.max(1,Math.round(d));f.hp-=d;f.flash=.1;f.angry=6;say(f.x+rnd(-5,5),f.y,d+(crit?'!':''),crit?'#ffd23f':'#fff',crit?11:8,MHGT[f.k]*.85);puff(f.x,f.y-f.r*.6,5,['#fff',f.col||'#e8dcc0'],70);const a=Math.atan2(f.y-src.y,f.x-src.x);if(!f.boss&&!f.d.big){f.kx=Math.cos(a)*kb;f.ky=Math.sin(a)*kb;if(f.st=='wind')f.st='chase'}sfx('hit');if(f.hp<=0)slay(f)}
function slay(f){foes=foes.filter(x=>x!=f);puff(f.x,f.y-6,f.boss?60:14,['#fff','#e8dcc0',f.col||'#8c7a94'],f.boss?170:80);sfx('die');S.gold+=Math.round(f.d.g*rnd(.8,1.3));S.k[f.k]=(S.k[f.k]||0)+1;
  if(f.k=='scorp'&&S.q.ore==1&&(S.it.ore||0)<5){S.it.ore=(S.it.ore||0)+1;toast(`Sun-iron ${S.it.ore} of 5`)}
  if(f.k=='crab'&&S.q.crab==1&&S.k.crab<=5)toast(`Rock crabs ${S.k.crab} of 5`);if(f.k=='rime'&&S.q.wolf==1&&S.k.rime<=6)toast(`Rimewolves ${S.k.rime} of 6`);
  if(!f.boss&&R()<.07){S.pot++;toast('Found a potion')}say(f.x,f.y,'+'+f.d.xp+' XP','#ffc94a',8,.5);S.tut.fight=1;gainXp(f.d.xp);if(f.boss)bossDown(f);hud()}
function gainXp(n){S.xp+=n;while(S.xp>=need()){S.xp-=need();S.lvl++;S.pts+=2;S.hp=maxHp();S.mp=maxMp();sfx('level');toast(`Level ${S.lvl}! 2 skill points to spend`);lvT=clock+10;puff(pl.x,pl.y-8,30,['#f0b53c','#fff3a8'],90,60);parts.push({x:pl.x,y:pl.y,ring:46,t:.5,c:'#f0b53c'})}hud()}
function hurt(d,src){if(pl.inv>0||pl.dead||busy||mode!='play')return;d=Math.max(1,Math.round((d*rnd(.85,1.15)-guard()*.6)*diff().dmg));S.hp-=d;pl.inv=.75;pl.flash=.12;say(pl.x,pl.y,d,'#ff8468',10);if(src){const a=Math.atan2(pl.y-src.y,pl.x-src.x);pl.kx=Math.cos(a)*140;pl.ky=Math.sin(a)*140}if(!calm)shake=4;sfx('hurt');hud();if(S.hp<=0)fall()}
const wait=t=>new Promise(r=>setTimeout(r,t));
async function fall(){S.hp=0;pl.dead=1;letGo();puff(pl.x,pl.y,24,['#d8432f','#fff'],80);await wait(900);$('fade').style.opacity=1;await wait(450);const lost=Math.floor(S.gold*.1);S.gold-=lost;goTo(S.home);S.tut.low=0;S.hp=maxHp();S.mp=maxMp();pl.dead=0;pl.inv=2;$('fade').style.opacity=0;toast(`You wake at ${P[S.home].name}${lost?`, ${lost} gold lighter`:''}`);hud();save()}
function goTo(id){const s=STONEPOS[id];pl.x=s.x*TS+8;pl.y=(s.y+1)*TS+10;foes=[];shots=[];zones=[];boss=null;$('boss').hidden=true;cam.x=pl.x;cam.y=pl.y;draw.jump=1}

// ---------- monsters ----------
function spawn(k,x,y){const d=FOES[k],q=k=='golem',h=Math.round(d.hp*diff().hp);foes.push({k,d,x,y,hp:h,max:h,r:q?11:7,st:'idle',t:rnd(0,2),kx:0,ky:0,flip:0,a:R()*9,col:d.pc})}
let spT=0;
function population(dt){spT-=dt;if(spT>0)return;spT=.7;const far=Math.hypot(view.w,view.h)*.5+120;foes=foes.filter(f=>f.boss||dist(f,pl)<far);const dark=night(),cap=dark>.5?9:6;if(boss||foes.length>=cap)return;
  const a=R()*6.283,d=Math.hypot(view.w,view.h)*.5+rnd(10,60),x=pl.x+Math.cos(a)*d,y=pl.y+Math.sin(a)*d,tx=x>>4,ty=y>>4;if(!inb(tx,ty)||block[at(tx,ty)])return;const t=tile[at(tx,ty)];if(t<2||t==BRIDGE||near(tx,ty,3))return;const b=t==BEACH?BEACH:bio[at(tx,ty)];let k=SPAWN[b][R()*SPAWN[b].length|0];if(dark>.6&&b!=BEACH&&b!=GRASS&&R()<.25)k=b==WOOD?'wisp':b==MARSH?'bones':k;if(b==SNOW&&S.q.wolf==1&&R()<.4)k='rime';if(free(x,y,7))spawn(k,x,y)}
function guards(){for(let i=0;i<CHESTS.length;i++){const c=CHESTS[i];if(!c.ruin||S.chests.includes(i)||c.up)continue;const x=c.x*16+8,y=c.y*16+8;if(Math.hypot(pl.x-x,pl.y-y)<190){c.up=1;const b=bio[at(c.x,c.y)],k=b==GRASS?'slime':b==WOOD?'wolf':b==MARSH?'bones':b==DESERT?'bones':'rime';spawn(k,x-22,y+26);spawn(k,x+22,y+26);if(b==SNOW)spawn('golem',x,y+36)}}
  for(const c of CHESTS)if(c.up&&Math.hypot(pl.x-c.x*16,pl.y-c.y*16)>520)c.up=0}
const shoot=(f,a,v,d,c,r=4)=>shots.push({x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,d,l:2.6,c});
function foeStep(f,dt){f.a+=dt;f.flash-=dt;f.t-=dt;if(f.ice>0){f.ice-=dt;return}
  if(f.kx||f.ky){move(f,f.kx*dt,f.ky*dt,5,f.d.fly);f.kx*=.86;f.ky*=.86;if(Math.abs(f.kx)+Math.abs(f.ky)<8)f.kx=f.ky=0}
  const dx=pl.x-f.x,dy=pl.y-f.y,d=Math.hypot(dx,dy)||1,home=near(pl.x>>4,pl.y>>4,-1)?.kind=='town';f.angry-=dt;
  if(f.st=='idle'){if(f.t<0){f.t=rnd(1,2.6);const a=R()*6.283;f.wx=R()<.4?0:Math.cos(a);f.wy=f.wx?Math.sin(a):0}move(f,(f.wx||0)*f.d.s*.35*dt,(f.wy||0)*f.d.s*.35*dt,6,f.d.fly);if(f.wx)f.flip=f.wx<0;if((d<(night()>.5?125:100)||f.angry>0)&&!home&&!pl.dead)f.st='chase'}
  else if(f.st=='chase'){if(d>210||home||pl.dead){f.st='idle';return}f.flip=dx<0;const ai=f.d.ai,want=ai=='spit'?70:ai=='lunge'?46:16+f.r*.4;let sx=dx/d,sy=dy/d;if(ai=='spit'&&d<52){sx=-sx;sy=-sy}for(const o of foes)if(o!=f){const q=dist(o,f);if(q<16&&q>0){sx+=(f.x-o.x)/q*.8;sy+=(f.y-o.y)/q*.8}}
    const sp=f.d.s*(ai=='hop'?(Math.sin(f.a*6)>0?1.7:.2):1);if(d>want||ai=='spit'&&d<52){if(!move(f,sx*sp*dt,sy*sp*dt,5,f.d.fly))move(f,-sy*sp*dt,sx*sp*dt,5,f.d.fly)}if(d<=want+10&&f.t<0){f.st='wind';f.t=ai=='lunge'?.5:ai=='spit'?.55:.42;f.ax=dx/d;f.ay=dy/d}}
  else if(f.st=='wind'){if(f.t<0){f.st='hit';f.t=f.d.ai=='lunge'?.28:.14;f.done=0;if(f.d.ai=='spit'){const a=Math.atan2(dy,dx);shoot(f,a,f.k=='wisp'?95:120,f.d.a,f.d.pc);f.done=1}}}
  else if(f.st=='hit'){const v=f.d.ai=='lunge'?230:f.d.ai=='spit'?0:110;move(f,f.ax*v*dt,f.ay*v*dt,5,f.d.fly);if(!f.done&&d<f.r+9){f.done=1;hurt(f.d.a,f)}if(f.t<0){f.st='chase';f.t=rnd(.7,1.3)}}}

// ---------- bosses ----------
function raise(k){const d=BOSSES[k],h=Math.round(d.hp*diff().hp),p=k=='king'?P.bell:P[k];boss={k,d,boss:1,x:p.x*16+8,y:p.y*16+(k=='king'?56:0),hp:h,max:h,r:17,st:'rest',t:1.6,a:0,flip:1,col:d.col,hx:p.x*16+8,hy:p.y*16+(k=='king'?20:0),kx:0,ky:0};foes=[boss];$('bossN').textContent=d.n;$('boss').hidden=false;sfx('boom')}
const zone=(x,y,r,t,d,c)=>zones.push({x,y,r,t,m:t,d,c});
const MOVES={stag:['charge','roots','charge','ring'],scarab:['burrow','fan','charge'],owl:['dive','ring','fan','roots','call'],king:['blink','roots','spiral','charge','call','ring']};
function bossStep(b,dt){b.a+=dt;b.flash-=dt;if(b.ice>0){b.ice-=dt;return}const rage=b.hp<b.max*.5,dx=pl.x-b.x,dy=pl.y-b.y,d=Math.hypot(dx,dy)||1,A=b.d.a;b.t-=dt*(rage?1.25:1);
  if(Math.hypot(pl.x-b.hx,pl.y-b.hy)>(b.k=='king'?260:200)||pl.dead){boss=null;foes=[];zones=[];shots=shots.filter(s=>s.own);$('boss').hidden=true;if(!pl.dead)toast(b.d.n+' lets you go');return}
  const step=(x,y)=>{const X=b.x+x,Y=b.y+y;if(Math.hypot(X-b.hx,Y-b.hy)<108){b.x=X;b.y=Y;return 1}};
  if(b.st=='rest'){b.flip=dx<0;if(d>34)step(dx/d*b.d.s*dt,dy/d*b.d.s*dt);if(d<b.r+8)hurt(A*.7,b);if(b.t<0){const m=MOVES[b.k];b.i=((b.i??-1)+1)%m.length;b.st=m[b.i];b.n=0;b.t={charge:.75,roots:.2,ring:.6,burrow:1.5,fan:.55,dive:1,blink:.5,spiral:.5,call:.6}[b.st];b.ax=dx/d;b.ay=dy/d}return}
  const rest=t=>{b.st='rest';b.t=t;b.hide=0;b.z=0};
  if(b.st=='charge'){if(!b.n){b.ax=dx/d;b.ay=dy/d;b.flip=dx<0;if(b.t<0){b.n=1;b.t=.7;b.done=0;sfx('dash')}}else{const ok=step(b.ax*235*dt,b.ay*235*dt);puff(b.x,b.y,1,'#e8dcc0',30);if(!b.done&&d<b.r+10){b.done=1;hurt(A*1.2,b)}if(!ok||b.t<0){if(!ok){if(!calm)shake=5;sfx('boom')}rest(rage?.8:1.4)}}}
  else if(b.st=='roots'){if(b.t<0){zone(pl.x+pl.vx*20,pl.y+pl.vy*20,20,.85,A,b.d.col);if(b.k!='stag')for(let i=0;i<3;i++)zone(pl.x+rnd(-70,70),pl.y+rnd(-60,60),18,1,A,b.d.col);b.t=.4;if(++b.n>(rage?6:4))rest(1.2)}}
  else if(b.st=='ring'){if(b.t<0){const n=b.k=='stag'?10:16;for(let i=0;i<n;i++)shoot(b,(i+b.n*.5)/n*6.283,85,A*.8,b.d.col);sfx('spark');b.t=.55;if(++b.n>=(rage?3:2))rest(1.3)}}
  else if(b.st=='fan'){if(b.t<0){const a=Math.atan2(dy,dx);for(let i=-2;i<=2;i++)shoot(b,a+i*.24,120,A*.8,b.d.col);sfx('spark');b.t=.5;if(++b.n>=(rage?4:3))rest(1.3)}}
  else if(b.st=='burrow'){b.hide=1;if(!b.n){puff(b.x,b.y,2,['#eec380','#a86a2c'],40);step(dx/d*105*dt,dy/d*105*dt);if(b.t<.0){b.n=1;b.t=.65;zone(b.x,b.y,34,.65,A*1.3,b.d.col)}}else if(b.t<0){puff(b.x,b.y,40,['#eec380','#a86a2c'],130,60);rest(1.7)}}
  else if(b.st=='dive'){b.z=Math.min(70,(b.z||0)+190*dt);b.hide=b.z>30;if(!b.n){step(dx/d*150*dt,dy/d*150*dt);if(b.t<0){b.n=1;b.t=.7;zone(b.x,b.y,36,.7,A*1.3,b.d.col)}}else if(b.t<0){puff(b.x,b.y,30,['#fff','#a6d2e8'],140);rest(1.6)}}
  else if(b.st=='blink'){if(!b.n){b.hide=1;puff(b.x,b.y-10,2,['#a4b4c8','#66748f'],50);if(b.t<0){const a=R()*6.283;b.x=clamp(pl.x+Math.cos(a)*60,b.hx-90,b.hx+90);b.y=clamp(pl.y+Math.sin(a)*50,b.hy-60,b.hy+90);b.n=1;b.t=.35;puff(b.x,b.y-10,26,['#a4b4c8','#d6fff0'],90)}}else{b.hide=0;if(b.t<0){for(let i=0;i<12;i++)shoot(b,i/12*6.283,95,A*.8,'#d6fff0');sfx('spark');rest(1)}}}
  else if(b.st=='spiral'){if(b.t<0){for(let i=0;i<3;i++)shoot(b,b.n*.33+i*2.094,90,A*.8,'#d6fff0');b.t=.12;if(++b.n>(rage?28:20))rest(1.6)}}
  else if(b.st=='call'){if(b.t<0){if(foes.length<4)for(const s of[-1,1])spawn(b.k=='king'?'wisp':'rime',b.x+s*34,b.y+18);if(b.k=='owl')foes.forEach(f=>{if(!f.boss&&f.hp==f.max)f.hp*=.5});rest(1.2)}}}
async function bossDown(b){boss=null;foes=[];zones=[];shots=[];S.dead[b.k]=1;$('boss').hidden=true;if(!calm)shake=9;sfx('boom');save();await wait(900);
  if(b.k!='king'){const s=SPELLS[b.d.sp];sfx('win');if(!S.spells.includes(b.d.sp))S.spells.push(b.d.sp);S.spell=b.d.sp;checkMain();hud();await tell({name:'A bell tongue',pic:'tongue'},`It is warm and hums in your hands. You have learned ${s.n}. ${s.t}.`);save()}
  else{S.q.main=4;S.time=.24;hud();sfx('bell');save();await tell({name:'The Great Bell',pic:'bell'},'The note rolls down to the harbour and out across the water. The fog lifts off the sea like a sheet from a bed.');await tell({name:'The Great Bell',pic:'bell'},`You reached level ${S.lvl} and finished the tale in ${Math.max(1,Math.round(S.played/60))} minutes. The isle is still yours to explore.`)}}
function checkMain(){if(S.q.main==1&&tongues()==3){S.q.main=2;toast('All three tongues found. Go to the Great Bell')}}

// ---------- things to touch ----------
let focus=null;
function findFocus(){let b=null,m=27;const t=(x,y,label,go,r=0)=>{const d=Math.hypot(pl.x-x,pl.y-y)-r;if(d<m){m=d;b={x,y,label,go}}};if(boss){focus=null;return}
  for(const p of PEOPLE)t(p.x,p.y,'Talk to '+p.name.split(',')[0],()=>talkTo(p));
  CHESTS.forEach((c,i)=>{if(!S.chests.includes(i))t(c.x*16+8,c.y*16+10,'Open chest',()=>openChest(c,i))});
  HERBS.forEach((h,i)=>{if(herbUp(i))t(h.x*16+8,h.y*16+10,'Pick moonwort',()=>{S.herbs[i]=S.played;S.it.herb=(S.it.herb||0)+1;sfx('coin');toast(`Moonwort: ${S.it.herb}`);puff(h.x*16+8,h.y*16+8,8,['#c8d4ff','#fff'],40,30);hud()})});
  for(const id in STONEPOS){const s=STONEPOS[id];t(s.x*16+8,s.y*16+12,S.way.includes(id)?'Rest at waystone':'Wake waystone',()=>stoneAt(id))}
  if(S.q.main==2||S.q.main==3)t(P.bell.x*16,P.bell.y*16-22,S.q.main==2?'Ring the bell':'Ring again',ringBell,16);focus=b}
const herbUp=i=>S.herbs[i]==null||S.played-S.herbs[i]>600;
function interact(){if(mode=='play'&&!busy&&!pl.dead&&focus){const f=focus;focus=null;f.go()}}
async function talkTo(p){face(p.x-pl.x,p.y-pl.y);const dx=pl.x-p.x,dy=pl.y-p.y;p.ang=Math.atan2(dy,dx);await p.talk(p);if(p.id=='maud')checkMain();hud()}
function openChest(c,i){S.chests.push(i);const l=c.loot,out=[];sfx('win');puff(c.x*16+8,c.y*16+6,16,['#f0d24a','#fff3a8'],60,60);if(l.g){S.gold+=l.g;out.push(l.g+' gold')}if(l.pot){S.pot+=l.pot;out.push(l.pot>1?l.pot+' potions':'a potion')}if(l.eth){S.eth+=l.eth;out.push(l.eth>1?l.eth+' ethers':'an ether')}
  if(l.w){S.weapons.push(l.w);out.push(WEAPONS[l.w].n);if(WEAPONS[l.w].a>WEAPONS[S.weapon].a)S.weapon=l.w}if(l.ar){if(!S.armours.includes(l.ar))S.armours.push(l.ar);out.push(ARMOURS[l.ar].n);if(ARMOURS[l.ar].d>guard())S.armour=l.ar}if(l.ch){S.charms.push(l.ch);out.push(CHARMS[l.ch].n);if(S.charm=='none')S.charm=l.ch}if(l.it){S.it[l.it]=1;if(!S.q.lamp)S.q.lamp=1;out.push('Tam\u2019s lantern')}
  toast('Found '+out.join(', '));hud();save()}
async function stoneAt(id){const nw=!S.way.includes(id);if(nw){S.way.push(id);gainXp(20);toast(P[id].name+' waystone wakes')}S.home=id;S.hp=maxHp();S.mp=maxMp();sfx('quest');parts.push({x:pl.x,y:pl.y,ring:50,t:.6,c:'#7ff0dc'});hud();save();
  const others=S.way.filter(w=>w!=id);if(!others.length){await tell({name:'Waystone',pic:'stone'},'You are healed, and you will wake here if you fall. Find more stones to travel between them.');return}
  if(await choose({name:'Waystone',pic:'stone'},'You are healed, and your journey is saved. Travel to another stone?',['Travel','Stay'])==0)openPanel('Travel',id)}
async function ringBell(){if(S.q.main==2)await tell({name:'The Great Bell',pic:'bell'},'The three tongues lock together with a click. You pull the rope.');S.q.main=3;sfx('bell');if(!calm)shake=8;hud();save();await wait(900);raise('king');toast('The Fog King rises')}

// ---------- talk ----------
function dialog(p,t,opts){busy=true;letGo();$('talk').hidden=false;$('who').textContent=p.name;$('say').textContent=t;portrait(p,$('face'));
  return new Promise(r=>{const o=$('opts');o.textContent='';opts.forEach((l,i)=>{const b=document.createElement('button');b.className='btn'+(i?' alt':'');b.textContent=l;b.onclick=()=>{sfx('tap');$('talk').hidden=true;busy=false;r(i)};o.append(b)})})}
const tell=(p,t)=>dialog(p,t,['Next']),choose=(p,t,o)=>dialog(p,t,o);
const toast=t=>{const b=$('toasts');while(b.children.length>2)b.firstChild.remove();const d=document.createElement('div');d.textContent=t;b.append(d);setTimeout(()=>d.remove(),2600)};

// ---------- panels ----------
let tab='',ctx=null;const TABS=['Hero','Gear','Quests','Map','Options'];
function openPanel(t,c){if(mode!='play'||pl.dead||busy&&$('panel').hidden)return;tab=t;ctx=c;busy=true;letGo();$('panel').hidden=false;drawPanel();$('body').scrollTop=0}
function closePanel(){lesson=0;$('panel').hidden=true;busy=false;sfx('tap');hud()}
function shop(p){openPanel('Trade',p)}
const row=(n,t,b,act,off,done)=>`<div class="it${done?' done':''}"><div><b>${n}</b><span>${t}</span></div>${b?`<button class="btn" data-a="${act}"${off?' disabled':''}>${b}</button>`:''}</div>`;
const STOCK=k=>k=='pot'?{n:'Potion',t:`Restores 45% health. You have ${S.pot}`,c:20,own:0}:k=='eth'?{n:'Ether',t:`Refills magic. You have ${S.eth}`,c:25,own:0}:WEAPONS[k]?{...WEAPONS[k],t:'Attack '+WEAPONS[k].a+', yours is '+WEAPONS[S.weapon].a,own:S.weapons.includes(k)}:{...ARMOURS[k],t:'Armour '+ARMOURS[k].d+', yours is '+guard(),own:S.armours.includes(k)};
function drawPanel(){const special=tab=='Trade'||tab=='Travel',B=$('body');$('foot').hidden=special;$('tabs').innerHTML=(special?[tab]:TABS).map(t=>`<button role="tab" aria-selected="${t==tab}" data-t="${t}">${t}</button>`).join('');let h='';
  if(tab=='Hero'){h=`<h2>Level ${S.lvl}</h2><div class="stats"><div><b>${Math.round(power())}</b>Attack</div><div><b>${guard()}</b>Armour</div><div><b>${Math.round(magic())}</b>Spell power</div><div><b>${maxHp()}</b>Health</div><div><b>${maxMp()}</b>Magic</div><div><b>${need()-S.xp}</b>XP to go</div></div>${S.pts&&!S.tut.lvl?`<div class="tip"><b>Spend your skill points</b>Each level gives you 2. Tap Add beside a skill to put a point in it. Not sure? One in Vigour and one in Might is a good start.</div>`:lesson?`<div class="tip"><b>Your hero is stronger</b>That is all there is to it. When Menu shows a gold number, you have points to spend here. Better swords and armour are in the Gear tab and in shops.<br>Want to level up again? Fight more monsters for XP.<span class="two"><button class="btn" data-a="hunt">Show me</button><button class="btn alt" data-a="back">Back to the game</button></span></div>`:''}<h3>${S.pts?`${S.pts} skill point${S.pts>1?'s':''} to spend`:'Skills'}</h3>`+row('Might '+S.str,S.pts?`Hit harder. Attack ${Math.round(power())} becomes ${Math.round(power()+2)}`:'Hit harder with your sword',S.pts?'Add':'','str')+row('Vigour '+S.vig,S.pts?`Survive longer. Health ${maxHp()} becomes ${maxHp()+14}`:'Survive longer',S.pts?'Add':'','vig')+row('Spirit '+S.spi,S.pts?`Stronger spells, and more of them. Magic ${maxMp()} becomes ${maxMp()+8}`:'Stronger spells, and more of them',S.pts?'Add':'','spi')+`<h3>How to level up</h3><p>Kill monsters to earn XP. Tougher ones give more, and finished quests give a lot at once. The thin gold bar under your magic shows how close you are.</p><p>At level ${S.lvl}, a good place to fight is ${hunt()}.</p>${training?'<button class="btn" data-a="nohunt">Hide green arrows</button>':'<button class="btn" data-a="hunt">Show me</button>'}`+`<h3>Spells</h3>`+(S.spells.map(k=>row(SPELLS[k].n,`${SPELLS[k].t}. Costs ${SPELLS[k].c}`,S.spell==k?'Ready':'Use','sp:'+k,S.spell==k)).join('')||'<p>None yet. Talk to Maud in Saltwick.</p>')}
  if(tab=='Gear'){const sec=(t,o,l,cur,k,f)=>`<h3>${t}</h3>`+l.map(i=>row(o[i].n,f(o[i]),cur==i?'Worn':'Wear',k+':'+i,cur==i)).join('');h='<h2>Your gear</h2>'+row('Potions: '+S.pot,'Restores 45% health',S.pot?'Drink':'','drink',S.hp>=maxHp())+row('Ethers: '+S.eth,'Refills magic. Drunk by itself when a spell needs it','')+sec('Weapons',WEAPONS,S.weapons,S.weapon,'weapon',o=>'Attack '+o.a)+sec('Armour',ARMOURS,S.armours,S.armour,'armour',o=>'Armour '+o.d)+sec('Charms',CHARMS,S.charms,S.charm,'charm',o=>o.t)}
  if(tab=='Quests'){const all=Object.keys(QUESTS),on=all.filter(q=>q=='main'?S.q.main!=4:S.q[q]==1),dn=all.filter(q=>q=='main'?S.q.main==4:S.q[q]==9);S.tut.guide=1;const guided=q=>q=='main'?opt.gMain:opt.gSide&&S.side==q,btn=q=>[guided(q)?'Hide':'Show me',(guided(q)?'hide:':'show:')+q],line=q=>row(QUESTS[q].n,q=='main'&&!S.q.main?'Talk to Maud, the bell keeper, in Saltwick.':esc(QUESTS[q].d()),...btn(q)),act=on.filter(q=>q!='main'),wait=Object.keys(HINTS).filter(q=>S.q[q]!=1&&S.q[q]!=9).sort((a,b)=>HINTS[a][2]-HINTS[b][2]);h='<h2>Quests</h2><p>Show me turns on arrows to a quest, and Hide turns them off. You can also switch the main and side guides on or off in Options.</p>'+(on.includes('main')?'<h3><i class="pin"></i>Main quest</h3>'+line('main'):'')+(act.length?'<h3 class="side"><i class="pin side"></i>Side quests you have taken</h3>'+act.map(line).join(''):'')+(wait.length?'<h3 class="side"><i class="pin side"></i>Side quests to find</h3>'+wait.map(q=>row(QUESTS[q].n,`Ask ${HINTS[q][1]}. Good from level ${HINTS[q][2]}`,...btn(q))).join(''):'')+(dn.length?'<h3>Finished</h3>'+dn.map(q=>row(QUESTS[q].n,q=='main'?QUESTS.main.d():'Done','','',0,1)).join(''):'')+`<h3>Around the isle</h3>`+row('Chests',`${S.chests.length} of ${CHESTS.length} opened`)+row('Waystones',`${S.way.length} of 6 awake`)}
  if(tab=='Map')h=`<h2>The isle</h2><div class="maprel"><canvas class="map" width="${N}" height="${N}" id="bigmap"></canvas>${PLACES.filter(p=>S.found.includes(p.id)||p.kind=='lair'&&S.q.main).map(p=>`<span style="left:${clamp(p.x/N*100,20,80)}%;top:${p.y/N*100}%;${p.kind=='lair'?`color:${S.dead[p.id]?'#9dbb9f':'#ff9a80'}`:''}">${p.name}</span>`).join('')}${(()=>{const g=[];for(const o of sidePins()){const x=o.t.x/16/N*100,y=o.t.y/16/N*100,m=g.find(a=>Math.hypot(a.x-x,a.y-y)<6);m?m.n++:g.push({x,y,n:1})}const t=targetOf('main');return g.map(a=>`<i class="pin side" style="left:${a.x}%;top:${a.y}%">${a.n>1?a.n:''}</i>`).join('')+(t?`<i class="pin" style="left:${t.x/16/N*100}%;top:${t.y/16/N*100}%"></i>`:'')})()}</div><p class="key"><i class="pin"></i>Main quest</p><p class="key"><i class="pin side"></i>Side quests. A number means there are several there</p><p>The gold and blue lines are the easiest ways to your main and side quest. You can turn each guide off in Options. You are the white arrow, and red names are the bosses.</p>`;
  if(tab=='Options')h=`<h2>Options</h2><h3 id="dfH">Difficulty</h3><div class="diff" role="group" aria-labelledby="dfH">${DIFF.map((o,i)=>`<button class="btn${o==diff()?'':' alt'}" aria-pressed="${o==diff()}" data-a="diff:${i}">${o.n}</button>`).join('')}</div><p>${diff().t}. You can change this at any time.</p>`+row('Sound effects',opt.sfx?'On':'Off',opt.sfx?'Turn off':'Turn on','o:sfx')+row('Music',opt.music?'On':'Off',opt.music?'Turn off':'Turn on','o:music')+row('Main quest guide',opt.gMain?'On. Gold arrows lead to the main quest':'Off. No arrows for the main quest',opt.gMain?'Turn off':'Turn on','o:gMain')+row('Side quest guide',opt.gSide?S.side?'On. Blue arrows lead to '+QUESTS[S.side].n:'On. Pick a side quest in the Quests tab to see blue arrows':'Off. No arrows for side quests',opt.gSide?'Turn off':'Turn on','o:gSide')+row('Save now',cloudOK?'Kept with your Claude account and on this device':'Kept on this device','Save','save')+(earlier?row('Earlier journey',`Level ${+earlier.lvl||1}, replaced by a new game`,'Load','old'):'')+`<h3>Controls</h3><p>Touch: drag on the left to move, and drag further out to run. Drag on the right to turn the camera. Pinch on the right to zoom. Hold the red button to keep swinging. The small arrows button changes spell.</p><p>Keyboard: WASD to move, hold Shift to run, Space to attack, K to dash, L to cast, Q to change spell, H to drink, Z and X (or drag) to turn the camera, scroll to zoom, E to talk, M for the map, I for this menu.</p>`;
  if(tab=='Trade')h=`<h2>${ctx.name}</h2><p>You have ${S.gold} gold.</p>`+ctx.shop.map(k=>{const o=STOCK(k);return row(o.n,o.t,o.own?'Owned':o.c+' gold','buy:'+k,o.own||S.gold<o.c)}).join('');
  if(tab=='Travel')h='<h2>Travel to</h2>'+S.way.filter(w=>w!=ctx).map(w=>row(P[w].name,{town:'Town',bell:'The heart of the isle',hut:'Herbalist in the marsh',way:'Near the Antler Court'}[P[w].kind],'Go','go:'+w)).join('');
  B.innerHTML=h;if(tab=='Map')paintMap($('bigmap'))}
$('tabs').onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;sfx('tap');drawPanel();$('body').scrollTop=0}};
$('body').onclick=e=>{const a=e.target.dataset?.a;if(!a)return;const[k,v]=a.split(':');sfx('tap');
  if(['str','vig','spi'].includes(k)&&S.pts){S.pts--;S[k]++;if(k=='vig')S.hp+=14;if(k=='spi')S.mp+=8;sfx('level');if(!S.pts&&!S.tut.lvl){S.tut.lvl=1;lesson=1;$('body').scrollTop=0}save()}if(k=='back'){closePanel();return}if(k=='hunt'){S.tut.fight=1;closePanel();startHunt();save();return}if(k=='nohunt')training=null;if(k=='diff'){setDiff(+v);save()}if(k=='show'){if(v=='main')opt.gMain=1;else{S.side=v;opt.gSide=1}saveOpt();closePanel();toast(v=='main'?'Follow the gold arrows. Turn them off in Options':'Follow the blue arrows. Turn them off in Options');save();return}if(k=='hide'){opt[v=='main'?'gMain':'gSide']=0;saveOpt()}if(k=='sp')S.spell=v;if(['weapon','armour','charm'].includes(k)){S[k]=v;S.hp=Math.min(S.hp,maxHp())}if(k=='o'){opt[v]=opt[v]?0:1;saveOpt()}
  if(k=='drink'&&S.pot){S.pot--;S.hp=Math.min(maxHp(),S.hp+Math.round(maxHp()*.45));sfx('drink')}if(k=='save'){save();toast('Saved');e.target.textContent='Saved';return}if(k=='old'&&earlier){const o=earlier;earlier=pack();load(o);closePanel();save();return}
  if(k=='buy'){const o=STOCK(v);if(S.gold>=o.c&&!o.own){S.gold-=o.c;sfx('coin');if(v=='pot'||v=='eth')S[v]++;else if(WEAPONS[v]){S.weapons.push(v);if(WEAPONS[v].a>WEAPONS[S.weapon].a)S.weapon=v}else{S.armours.push(v);if(ARMOURS[v].d>guard())S.armour=v}}}
  if(k=='go'){closePanel();$('fade').style.opacity=1;busy=true;setTimeout(()=>{goTo(v);S.home=v;busy=false;$('fade').style.opacity=0;save()},380);return}drawPanel();hud()};
function targetOf(id){const w=who=>{const p=PEOPLE.find(p=>p.id==who);return{x:p.x,y:p.y}},pt=(x,y)=>({x:x*16+8,y:y*16+8}),pl2=p=>pt(p.x,p.y);if(id=='main'){const m=S.q.main;if(!m)return w('maud');if(m==1){const b=['stag','scarab','owl'].find(b=>!S.dead[b]);return b?pl2(P[b]):w('maud')}return m<4?pl2(P.bell):null}
  const q=QUESTS[id];if(S.q[id]==9||!q)return null;if(S.q[id]!=1)return w(HINTS[id][0]);if(q.goal())return w(q.who);if(id=='crab')return CRABS;if(id=='lamp'){const r=RUINS.find(r=>r.name=='The Sunken Chapel');return r&&pl2(r)}const cl=l=>l.sort((a,b)=>dist(a,pl)-dist(b,pl))[0];if(id=='herb')return cl(HERBS.filter((h,i)=>herbUp(i)).map(pl2));if(id=='ways')return cl(Object.keys(STONEPOS).filter(k=>!S.way.includes(k)).map(k=>pl2(STONEPOS[k])));if(id=='ore')return pt(136,104);if(id=='wolf')return pt(108,30)}
const CRABS=(()=>{let b,m=1e9;for(let y=128;y<N-2;y++)for(let x=60;x<116;x++)if(tile[at(x,y)]==BEACH){const d=Math.hypot(x-88,y-146);if(d<m){m=d;b={x:x*16+8,y:y*16+8}}}return b||{x:88*16,y:146*16}})();

// ---------- easiest route ----------
// Distances spread out from the target. Roads are cheap, rough ground costs more, and undefeated keepers are avoided.
const REACH=(()=>{const r=new Uint8Array(N*N),q=[at(88,133)];r[q[0]]=1;for(let k=0;k<q.length;k++)for(const d of[1,-1,N,-N]){const j=q[k]+d;if(!r[j]&&!block[j]){r[j]=1;q.push(j)}}return r})();
const GCOST=new Float32Array(N*N);for(let i=0;i<N*N;i++)if(REACH[i]){const t=tile[i];let c=t==ROAD||t==BRIDGE||t==STONES?1:t==MARSH||t==SNOW?2.8:2.2;for(const d of[1,-1,N,-N])if(block[i+d])c+=.35;GCOST[i]=c}
const routes={};
function plan(t,which){const route=routes[which]||{};const tx=t.x>>4,ty=t.y>>4,danger=['stag','scarab','owl'].filter(b=>!S.dead[b]&&Math.hypot(P[b].x-tx,P[b].y-ty)>7),key=tx+','+ty+danger;if(route.key==key)return route;
  const D=new Float64Array(N*N).fill(1e9),F=new Int32Array(N*N).fill(-1),n=new Uint16Array(N*N),H=[],push=(d,i)=>{let k=H.length;H.push(0);while(k){const q=k-1>>1;if(H[q][0]<=d)break;H[k]=H[q];k=q}H[k]=[d,i]},pop=()=>{const top=H[0],l=H.pop(),m=H.length;if(m){let k=0;for(;;){let c=2*k+1;if(c>=m)break;if(c+1<m&&H[c+1][0]<H[c][0])c++;if(l[0]<=H[c][0])break;H[k]=H[c];k=c}H[k]=l}return top};
  let r=0;for(;r<8&&!H.length;r++)for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(Math.max(Math.abs(x),Math.abs(y))==r&&inb(tx+x,ty+y)){const i=at(tx+x,ty+y);if(REACH[i]){D[i]=0;push(0,i)}}
  const cost=i=>{let c=GCOST[i];for(const b of danger)if(Math.hypot(i%N-P[b].x,(i/N|0)-P[b].y)<9)c+=40;return c};
  while(H.length){const[d,i]=pop();if(d>D[i])continue;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){if(!x&&!y)continue;const j=i+x+y*N;if(!REACH[j]||x&&y&&(!REACH[i+x]||!REACH[i+y*N]))continue;const e=d+cost(j)*(x&&y?1.414:1);if(e<D[j]){D[j]=e;F[j]=i;n[j]=n[i]+1;push(e,j)}}}
  return routes[which]={key,D,F,n}}
// Tiles from the hero to the target, at most max of them
const GCOL={main:'#f0b53c',side:'#5cc4ff',hunt:'#8fe06a'};
const goal=which=>mode!='play'?null:which=='hunt'?training:which=='main'?opt.gMain?targetOf('main'):null:opt.gSide&&S.side?targetOf(S.side):null;
function path(which,max=N*N){const t=goal(which);if(!t||dist(t,pl)<34)return null;const r=plan(t,which);let i=-1,b=1e9;const x=pl.x>>4,y=pl.y>>4;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(inb(x+a,y+c)){const j=at(x+a,y+c),d=r.D[j]+Math.hypot(a,c)*3;if(REACH[j]&&d<b){b=d;i=j}}if(i<0)return null;const out=[];out.left=r.n[i];while(i>=0&&out.length<max){out.push(i);i=r.F[i]}return out}

// ---------- maps ----------
function paintMap(c){const x=c.getContext('2d');x.drawImage(MAP,0,0);for(let j=0;j<NC;j++)for(let i=0;i<NC;i++)if(!seen[j*NC+i]){x.fillStyle=(i+j)&1?'#1c4c58':'#194652';x.fillRect(i*4,j*4,4,4)}
  x.fillStyle='#7ff0dc';for(const w of S.way){const s=STONEPOS[w];x.fillRect(s.x-1,s.y-1,3,3)}for(const b of['stag','scarab','owl'])if(S.q.main){x.fillStyle=S.dead[b]?'#9dbb9f':'#d8432f';x.fillRect(P[b].x-2,P[b].y-2,5,5)}
  for(const g of['hunt','side','main']){const w=path(g),o=g=='side'?1.3:g=='hunt'?-1.3:0,c=GCOL[g];if(w){x.lineJoin='round';x.beginPath();w.forEach((i,k)=>x[k?'lineTo':'moveTo'](i%N+.5+o,(i/N|0)+.5+o));x.strokeStyle=LINE;x.lineWidth=3;x.stroke();x.strokeStyle=c;x.lineWidth=1.4;x.stroke()}}
  const a=Math.atan2(pl.fy,pl.fx);x.save();x.translate(pl.x/16,pl.y/16);x.rotate(a);x.fillStyle='#fff';x.strokeStyle=LINE;x.lineWidth=1;x.beginPath();x.moveTo(5,0);x.lineTo(-4,-3.5);x.lineTo(-2,0);x.lineTo(-4,3.5);x.closePath();x.stroke();x.fill();x.restore()}
function mini(){const c=$('miniC').getContext('2d'),sx=(pl.x/16|0)-23,sy=(pl.y/16|0)-23;c.fillStyle='#1c6579';c.fillRect(0,0,46,46);c.drawImage(MAP,-sx,-sy);for(const w in STONEPOS){const s=STONEPOS[w];c.fillStyle=S.way.includes(w)?'#7ff0dc':'#4a4658';c.fillRect(s.x-sx-1,s.y-sy-1,3,3)}for(const g of['hunt','side','main']){const w=path(g,60),o=g=='side'?1:g=='hunt'?-1:0;$({main:'dist',side:'dist2',hunt:'dist3'}[g]).textContent=w?w.left+' paces away':'';if(w){c.fillStyle=GCOL[g];for(const i of w)c.fillRect(i%N-sx+o,(i/N|0)-sy+o,1,1)}}for(const f of foes){c.fillStyle='#d8432f';c.fillRect((f.x>>4)-sx,(f.y>>4)-sy,f.boss?4:2,f.boss?4:2)}
  for(const o of sidePins()){const X=(o.t.x>>4)-sx,Y=(o.t.y>>4)-sy;if(X>1&&Y>1&&X<44&&Y<44){c.fillStyle=LINE;c.fillRect(X-2,Y-2,5,5);c.fillStyle='#5cc4ff';c.fillRect(X-1,Y-1,3,3)}}const t=goal('main');if(t){c.fillStyle='#f0b53c';c.fillRect(clamp((t.x>>4)-sx,2,43)-1,clamp((t.y>>4)-sy,2,43)-1,4,4)}c.fillStyle=LINE;c.fillRect(21,21,5,5);c.fillRect(22+Math.round(pl.fx*3),22+Math.round(pl.fy*3),3,3);c.fillStyle='#fff';c.fillRect(22,22,3,3);c.fillRect(23+Math.round(pl.fx*3),23+Math.round(pl.fy*3),1,1)}
function hud(){$('lv').textContent='Level '+S.lvl;$('gold').textContent=S.gold+' gold';$('hp').style.width=clamp(S.hp/maxHp()*100,0,100)+'%';$('mp').style.width=clamp(S.mp/maxMp()*100,0,100)+'%';$('xp').style.width=S.xp/need()*100+'%';$('potN').textContent=S.pot;$('pts').textContent=S.pts?'+'+S.pts:'';$('bS').hidden=!S.spell;$('bC').hidden=S.spells.length<2;if(S.spell)$('spI').innerHTML=`<path d="${SPELLS[S.spell].i}"/>`;
  if(!S.side||S.q[S.side]==9||!HINTS[S.side])S.side=Object.keys(HINTS).find(q=>S.q[q]==1)||'';
  const left=Object.keys(HINTS).some(q=>S.q[q]!=9),end=S.q.main==4;$('kind').textContent=end?left&&!S.side?'Side quests':'':'Main quest';$('kind').className=end?'side':'';$('menuB').classList.toggle('pulse',S.pts>0);
  $('trackT').textContent=!S.q.main?'Talk to Maud, the bell keeper.':!end?QUESTS.main.d():left&&!S.side?'Some are still waiting. See Menu, then Quests.':'';
  $('track3').hidden=!training;if(training)$('trackH').textContent=`Fight monsters in ${training.name}.`;
  $('track2').hidden=!S.side;if(S.side)$('trackS').textContent=S.q[S.side]==1?QUESTS[S.side].d():(p=>`Talk to ${p.name.split(',')[0]} in ${P[p.at].name}.`)(PEOPLE.find(p=>p.id==HINTS[S.side][0]))}
// Side quests on the map: people with work to give, and the places that jobs you have taken lead to
const sidePins=()=>Object.keys(HINTS).filter(q=>S.q[q]!=9).map(q=>({q,t:targetOf(q)})).filter(o=>o.t);
// A small pointer by the Menu button that teaches one thing at a time
// Where monsters give good XP for the hero's level, and the level each boss suits
const hunt=()=>S.lvl<3?'the Low Meadows and beaches, for jellies and crabs (6 to 8 XP each)':S.lvl<5?'Mosswood in the west, for grey wolves (15 XP each)':S.lvl<7?'Heron Marsh in the south-west, for toads and wisps (about 20 XP each)':S.lvl<9?'the Amber Waste in the east, for scorpions and barrow guards (about 30 XP each)':'the White Reach in the north, for rimewolves and ice golems (46 to 74 XP each)';
const tooLow=()=>{if(S.q.main!=1)return null;const b=['stag','scarab','owl'].find(b=>!S.dead[b]),r={stag:5,scarab:8,owl:11}[b];return b&&S.lvl<r&&Math.hypot(pl.x/16-P[b].x,pl.y/16-P[b].y)<45?{b,r}:null};let lowT=0;
// "Show me" for levelling up: green arrows to the nearest good fighting ground for the hero's level
let training=null;
function startHunt(){const[b,name]=S.lvl<3?[GRASS,'the Low Meadows']:S.lvl<5?[WOOD,'Mosswood']:S.lvl<7?[MARSH,'Heron Marsh']:S.lvl<9?[DESERT,'the Amber Waste']:[SNOW,'the White Reach'];let best=null,m=1e9;
  for(let y=6;y<N-6;y++)for(let x=6;x<N-6;x++){const i=at(x,y);if(bio[i]!=b||!REACH[i]||tile[i]!=b)continue;const d=Math.hypot(x-pl.x/16,y-pl.y/16);if(d>=m||near(x,y,6))continue;let ok=0;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(REACH[at(x+a,y+c)]&&bio[at(x+a,y+c)]==b)ok++;if(ok>=20){m=d;best={x:x*16+8,y:y*16+8}}}
  if(!best)return;training={...best,name,b};if(!arrived())toast('Follow the green arrows to '+name);hud()}
function arrived(){if(!training||dist(training,pl)>48)return 0;const t=training;training=null;toast('Monsters roam here. Fight them for XP');
  if(foes.filter(f=>dist(f,pl)<190).length<2){let n=0;for(let k=0;k<40&&n<2;k++){const a=R()*6.283,x=pl.x+Math.cos(a)*115,y=pl.y+Math.sin(a)*115;if(free(x,y,7)&&!near(x>>4,y>>4,2)){spawn(SPAWN[t.b][0],x,y);n++}}}hud();return 1}
// Hints that show once: they go when tapped, or after a while on screen
let tipT=0,tipK='';const tipDone=k=>{S.tut[k]=k=='rew'?Math.max(1,S.played):1;tipT=0;tipK='';save()};
const sideTaken=()=>Object.keys(HINTS).some(q=>S.q[q]);
function coach(){const c=$('coach'),calmNow=!busy&&!$('toasts').children.length&&!boss&&!pl.dead&&!foes.some(f=>f.st!='idle'&&dist(f,pl)<130);let t='',go='',once='';
  if(S.pts>0&&(!S.tut.lvl||clock<lvT)){t=S.tut.lvl?`Level ${S.lvl}! Tap Menu to spend ${S.pts} skill points.`:`You levelled up! Tap Menu to spend ${S.pts} skill points and get stronger.`;go='Hero'}
  else if(S.q.main>=1&&!S.tut.fight&&S.lvl<3){t='Fight monsters around the isle. Each one gives XP, and enough XP levels you up.';go='hunt'}
  else if(S.tut.low!=S.lvl&&tooLow()){const o=tooLow();t=`${BOSSES[o.b].n} is near, and suits level ${o.r}. You are level ${S.lvl}. Fight more monsters for XP first.`;go='hunt';if(calmNow&&(lowT+=.15)>14){lowT=0;S.tut.low=S.lvl}}
  else if(S.q.main>=1&&!S.tut.guide&&!training){t='Gold arrows lead to the main quest, blue to side quests. Turn either one on or off in Menu, then Options.';go='Quests';once='guide'}
  else if(S.q.main>=1&&!S.tut.rew&&!training){t='Each side quest gives a different reward, like better gear, more health or skill points.';go='Quests';once='rew'}
  else if(S.tut.rew&&!S.tut.rew2&&!sideTaken()&&S.played-S.tut.rew>480&&!training){t='You have not tried a side quest yet. Their rewards can make the bosses much easier.';go='Quests';once='rew2'}
  if(once!=tipK){tipK=once;tipT=0}if(once&&t&&calmNow&&(tipT+=.15)>18){tipDone(once);t=''}
  c.hidden=!t||!calmNow;if(!c.hidden){if($('coachT').textContent!=t)$('coachT').textContent=t;c.dataset.go=go}}

// ---------- saving ----------
let earlier=null,cloud=null,cloudOK=false,cloudRead=false,cloudBusy=0,cloudNext=null,base=0;const LS='bellwether-save';
const good=s=>s&&typeof s=='object'&&s.v==1&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&WEAPONS[s.weapon]&&ARMOURS[s.armour]&&CHARMS[s.charm]&&s.lvl>0;
const pack=()=>{S.x=pl.x;S.y=pl.y;S.seen=seen.join('');S.savedAt=Date.now();return JSON.parse(JSON.stringify(S))};
function load(o){S={...fresh(),...JSON.parse(JSON.stringify(o))};if(S.track&&S.track!='main'&&!S.side)S.side=S.track;delete S.track;if(S.dead.stag&&S.dead.scarab&&S.dead.owl)checkMain();seen=new Uint8Array(NC*NC);for(let i=0;i<S.seen.length&&i<seen.length;i++)seen[i]=S.seen[i]=='1'?1:0;pl.x=S.x;pl.y=S.y;if(!free(pl.x,pl.y,4)){goTo(P[S.home]?S.home:'salt')}Object.assign(pl,{at:0,acd:0,dash:0,dcd:0,inv:1.5,scd:0,dead:0,kx:0,ky:0});training=null;draw.jump=1;pl.gh=null;pl.fa=null;if(S.hp<=0)S.hp=maxHp();foes=[];shots=[];zones=[];boss=null;$('boss').hidden=true;place='';cam.x=pl.x;cam.y=pl.y;hud()}
function store(k,o){try{localStorage.setItem(k,JSON.stringify(o));return 1}catch{return 0}}
let kept=0;function save(){if(mode!='play'||pl.dead)return;const o=pack();kept=store(LS,o);push(o);return o}
function leave(){if(mode!='play'||pl.dead)return;if(boss)goTo(S.home);best=save();base=best.savedAt;closePanel();letGo();mode='title';pick(0);foes=[];shots=[];zones=[];boss=null;focus=null;$('boss').hidden=true;$('hud').hidden=true;$('title').hidden=false;showCont();$('hint').textContent=kept||cloudOK?'Your journey is saved. You can close the game now.':'This browser would not keep the save. Leave this page open to carry on.';draw.jump=1}
async function push(o){if(!cloud||!cloudRead)return;cloudNext=o;if(cloudBusy)return;cloudBusy=1;while(cloudNext){const n=cloudNext;cloudNext=null;try{await cloud.set({save:JSON.stringify(n),earlier:earlier?JSON.stringify(earlier):'',at:n.savedAt});cloudOK=true}catch{cloudOK=false;break}}cloudBusy=0}
function readLocal(){try{const o=JSON.parse(localStorage.getItem(LS));if(good(o))return o}catch{}return null}
let best=readLocal();try{const e=JSON.parse(localStorage.getItem(LS+'-old'));if(good(e))earlier=e}catch{}
const showCont=()=>{$('cont').hidden=!best;if(best)$('cont').textContent=`Continue, level ${+best.lvl||1}`};showCont();
(async()=>{try{const c=window.claude;if(!c?.use)return;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const doc=db.doc('data/users/'+id+'/save');const s=await doc.get();if(!s.exists&&s.metadata?.fromCache)return;cloud=doc;cloudRead=true;cloudOK=true;
  if(s.exists){const d=s.data();let o=null;try{o=JSON.parse(d.save)}catch{}if(!earlier&&d.earlier)try{const e=JSON.parse(d.earlier);if(good(e))earlier=e}catch{}
    if(good(o)){if(mode=='title'){if(!best||o.savedAt>best.savedAt){best=o;showCont()}}else if(o.savedAt>base){earlier=o;store(LS+'-old',o);toast('Found a save from another device. Load it in Options')}}}
  if(mode=='play')save()}catch{}})();
function begin(o,d=1){wake();if(o){base=o.savedAt||0;load(o)}else{if(best){earlier=best;store(LS+'-old',best);base=best.savedAt||0}load({...fresh(),diff:d});pl.dir=1}mode='play';orbit.yaw=0;orbit.pitch=.88;$('title').hidden=true;$('hud').hidden=false;save()}
$('cont').onclick=()=>begin(best);
// New journey asks for a difficulty first
function pick(on){$('start').hidden=!!on;$('pick').hidden=!on;$('pickNote').textContent=best?`This starts over from level 1. Your level ${+best.lvl||1} journey will be in Options, under Earlier journey.`:'You can change this later in Options.'}
$('levels').innerHTML=DIFF.map((o,i)=>`<button class="btn${i==1?'':' alt'}" data-d="${i}"><b>${o.n}</b><span>${o.t}</span></button>`).join('');
$('levels').onclick=e=>{const b=e.target.closest('[data-d]');if(b){begin(null,+b.dataset.d);pick(0)}};
$('new').onclick=()=>{pick(1);$('levels').children[1].focus({preventScroll:true})};$('pickBack').onclick=()=>{pick(0);$('new').focus({preventScroll:true})};

document.addEventListener('visibilitychange',()=>{if(document.hidden){save();letGo()}});addEventListener('pagehide',save);
if(matchMedia('(hover:hover) and (pointer:fine)').matches)$('hint').textContent='WASD to move, Shift to run, Space to attack, drag to look, E to talk';

// ---------- step ----------
const cam={x:88*16,y:128*16};let autoT=20,miniT=0;
function step(dt){clock+=dt;if(mode=='title'){const a=clock*.05;cam.x=(88+Math.sin(a)*7)*16;cam.y=(128+Math.cos(a*.8)*4)*16;S.time=.27;return}
  if(busy)return;if(stop>0){stop-=dt;return}S.played+=dt;S.time=(S.time+dt/540)%1;
  let x=(keys.r||0)-(keys.l||0),y=(keys.d||0)-(keys.u||0);if(x||y){const d=Math.hypot(x,y);x/=d;y/=d}else{x=stick.x;y=stick.y}{const c=Math.cos(orbit.yaw),s=Math.sin(orbit.yaw),X=x*c+y*s;y=-x*s+y*c;x=X}
  for(const k of['at','acd','dash','dcd','inv','scd','flash'])pl[k]-=dt;pl.since=(pl.since||0)+dt;
  if(!pl.dead){pl.vx=x;pl.vy=y;if((x||y)&&pl.at<=0)face(x,y);let sp=78*(S.charm=='hare'?1.15:1)*(pl.at>0?.45:1);pl.run=(x||y)&&pl.at<=0&&(keys.run||stick.run)?1:0;if(pl.run){sp*=1.7;if(R()<.16)puff(pl.x-pl.fx*5,pl.y-pl.fy*5,1,'#e8dcc0',18)}if(pl.dash>0){x=pl.dx;y=pl.dy;sp=290;if(R()<.7)parts.push({x:pl.x+rnd(-3,3),y:pl.y+rnd(-3,3),vx:0,vy:0,h:rnd(.2,1.1),t:.25,c:'#d8f4ff',s:2})}
    if(x||y){move(pl,x*sp*dt,y*sp*dt);pl.walk+=dt*sp/(pl.run?15:11)}else pl.walk=0;if(Math.abs(pl.kx||0)+Math.abs(pl.ky||0)>8){move(pl,pl.kx*dt,pl.ky*dt);pl.kx*=.84;pl.ky*=.84}
    if(held.a)swing();if(pl.at>0&&pl.at<.17&&!pl.hitDone)strike();S.mp=Math.min(maxMp(),S.mp+dt*(S.charm=='lamp'?4:2.2));if(!boss&&!foes.some(f=>f.st!='idle'))S.hp=Math.min(maxHp(),S.hp+dt*maxHp()*.012)}
  for(const f of[...foes]){if(f.hp<=0)continue;f.boss?bossStep(f,dt):foeStep(f,dt);if(!foes.length)break}
  for(let i=0;i<shots.length;i++){const s=shots[i];s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;let end=s.l<0;const tx=s.x>>4,ty=s.y>>4;if(!inb(tx,ty)||(tile[at(tx,ty)]==ROCK||obj[at(tx,ty)]==10)&&s.l<2.4)end=1;if(s.own){for(const f of foes)if(!f.hide&&Math.hypot(f.x-s.x,f.y-s.y)<f.r+s.r+2){end=1;if(!s.boom)wound(f,s.d*rnd(.9,1.1),pl,90);break}if(end&&s.boom){blast(s.x,s.y,s.boom,s.d*1.3,s.c,1);sfx('boom')}if(R()<.6)parts.push({x:s.x,y:s.y,vx:0,vy:0,h:.75,t:.25,c:s.c,s:s.r>5?2:1})}else if(Math.hypot(pl.x-s.x,pl.y-s.y)<s.r+5&&pl.inv<=0&&!pl.dead){hurt(s.d,s);end=1}if(end){puff(s.x,s.y,5,s.c,40);shots.splice(i--,1)}}
  for(let i=0;i<zones.length;i++){const z=zones[i];z.t-=dt;if(z.t<0){zones.splice(i--,1);blast(z.x,z.y,z.r,0,z.c);sfx('boom');if(!calm)shake=Math.max(shake,3);if(Math.hypot(pl.x-z.x,pl.y-z.y)<z.r+2)hurt(z.d,z)}}
  population(dt);guards();if(training)arrived();findFocus();
  for(const b of['stag','scarab','owl'])if(!S.dead[b]&&!boss&&!pl.dead&&Math.hypot(pl.x/16-P[b].x,pl.y/16-P[b].y)<6.5)raise(b);
  const tx=pl.x>>4,ty=pl.y>>4,cx=tx>>2,cy=ty>>2;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<7&&cx+i>=0&&cy+j>=0&&cx+i<NC&&cy+j<NC)seen[(cy+j)*NC+cx+i]=1;
  const pn=near(tx,ty),rn=!pn&&RUINS.find(r=>Math.hypot(r.x-tx,r.y-ty)<4),nm=pn?.name||rn?.name||{[GRASS]:'The Low Meadows',[WOOD]:'Mosswood',[MARSH]:'Heron Marsh',[DESERT]:'The Amber Waste',[SNOW]:'The White Reach'}[bio[at(tx,ty)]];if(pn&&!S.found.includes(pn.id))S.found.push(pn.id);
  if(nm!=place){pl.pt=(pl.pn==nm?pl.pt||0:0)+dt;pl.pn=nm;if(pl.pt>.8){place=nm;pl.pt=0;$('place').textContent=nm;$('place').style.opacity=1;clearTimeout(step.pt);step.pt=setTimeout(()=>$('place').style.opacity=0,1900)}}
  autoT-=dt;if(autoT<0){autoT=20;if(!boss)save()}cam.x+=(pl.x-cam.x)*Math.min(1,dt*9);cam.y+=(pl.y-cam.y)*Math.min(1,dt*9)}

const night=()=>clamp((Math.cos(S.time*6.283)+.25)*1.5,0,1); // 0 midnight, .5 noon
let last=0,errs=0;function frame(t){requestAnimationFrame(frame);const dt=Math.min(.04,(t-last)/1000||.016);tune(t-last);last=t;try{draw.dt=dt;step(dt);draw();if(mode=='play'){$('hp').style.width=clamp(S.hp/maxHp()*100,0,100)+'%';$('mp').style.width=clamp(S.mp/maxMp()*100,0,100)+'%';if(boss)$('bossH').style.width=clamp(boss.hp/boss.max*100,0,100)+'%';$('cool').style.background=pl.scd>0?`conic-gradient(#0a262fcc ${pl.scd/pl.smax*360}deg,#0000 0)`:'none';const a=$('act'),f=!busy&&focus;a.hidden=!f;if(f&&a.textContent!=f.label)a.textContent=f.label;if((miniT-=dt)<0){miniT=.15;mini();coach()}}}catch(e){if(errs++<3)console.error(e)}}
