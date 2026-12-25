// Materials, found gear with special powers, and crafting.
const MATS={
  gel:{n:'Jelly',t:'Jellies, toads and spore caps'},hide:{n:'Hide',t:'Wolves of every kind'},shell:{n:'Shell',t:'Crabs and scorpions'},
  iron:{n:'Iron scrap',t:'Barrow guards and imps, sometimes others'},dust:{n:'Glow dust',t:'Wisps, monks and gale hawks'},crystal:{n:'Crystal',t:'Ice golems and shardlings'},core:{n:'Keeper heart',t:'One from each boss and guardian'}};
const MDROP={slime:'gel',toad:'gel',shroom:'gel',wolf:'hide',rime:'hide',crab:'shell',scorp:'shell',bones:'iron',imp:'iron',wisp:'dust',monk:'dust',gale:'dust',golem:'crystal',shard:'crystal'};
const RAR=['','Fine','Rare','Legendary'],RCOL=['#fff','#8fe06a','#5cc4ff','#ffb020'];
Object.assign(WEAPONS,{b0:{n:'traveller\u2019s sword',a:7},b1:{n:'corsair sabre',a:12},b2:{n:'dune falchion',a:17},b3:{n:'frost sabre',a:22},b4:{n:'skyglass sword',a:28},dawn:{n:'Dawnbringer',a:42}});
Object.assign(ARMOURS,{a0:{n:'traveller\u2019s vest',d:3},a1:{n:'corsair coat',d:6},a2:{n:'dune mail',d:9},a3:{n:'frost mail',d:12},a4:{n:'skyglass mail',d:16}});
Object.assign(CHARMS,{crown:{n:'Keeper\u2019s crown',t:'Attack and spell power up by a fifth'}});
const TRAIT={
  w:{ember:['embers','Sets monsters alight'],leech:['thirst','Heals you a little with every hit'],swift:['haste','Swings a fifth faster'],keen:['the eye','More critical hits'],frost:['frost','Sometimes freezes what it hits'],gold:['fortune','Monsters drop half as much gold again']},
  a:{thorns:['thorns','Hurts monsters that hit you'],stout:['the bear','30 more health'],sage:['the sage','25 more magic'],warm:['mending','Health slowly returns, even in a fight'],light:['the wind','Move a little faster'],luck:['luck','Monsters drop loot more often']}};
// Found gear is named by its parts, like b1~2~ember: base, rarity, power
function reg(id){id=String(id);const own=(o,k)=>Object.hasOwn(o,k);if(own(WEAPONS,id)||own(ARMOURS,id))return 1;const m=/^([ba][0-4])~([123])~(\w+)$/.exec(id);if(!m)return 0;const w=m[1][0]=='b',T=TRAIT[w?'w':'a'];if(!own(T,m[3]))return 0;const r=+m[2],t=T[m[3]],b=w?WEAPONS[m[1]]:ARMOURS[m[1]],n=`${RAR[r]} ${b.n} of ${t[0]}`,v=x=>Math.round(x*(1+r*.1))+r;
  if(w){WEAPONS[id]={n,a:v(b.a),r,t:t[1]};SWM[id]=SWM[m[1]];globalThis.shape?.(id)}else ARMOURS[id]={n,d:v(b.d),r,t:t[1]};return 1}
const isW=id=>!!WEAPONS[id],found1=id=>id.includes('~'),trait=id=>id.split('~')[2]||'',wt=()=>trait(S.weapon),at1=()=>trait(S.armour);
const upOf=id=>S.up[id]||0,atk=(id,u=upOf(id))=>WEAPONS[id].a+u*Math.max(1,Math.round(WEAPONS[id].a*.08)),arm=(id,u=upOf(id))=>ARMOURS[id].d+u,val=(id,u)=>isW(id)?atk(id,u):arm(id,u);
const nameOf=id=>(isW(id)?WEAPONS:ARMOURS)[id].n+(upOf(id)?' +'+upOf(id):''),brewOn=k=>(S.brew[k]||0)>S.played;
const roll=min=>{const q=R()*(at1()=='luck'?.8:1);return Math.max(min||1,q<.05?3:q<.3?2:1)};
const makeGear=(tier,min,kind)=>{const w=kind?kind=='w':R()<.5,k=Object.keys(TRAIT[w?'w':'a']),id=`${w?'b':'a'}${tier}~${roll(min)}~${k[R()*k.length|0]}`;reg(id);return id};
const getMat=(k,n=1)=>{S.mat[k]=(S.mat[k]||0)+n};
const scrap=id=>{const r=(isW(id)?WEAPONS:ARMOURS)[id].r||1,o={[isW(id)?'iron':'hide']:1+r};if(r>1)o.crystal=r-1;return o};
const matText=o=>Object.keys(o).map(k=>o[k]+' '+MATS[k].n.toLowerCase()).join(', ');
// Put gear in the bag. A second copy of the same thing is broken down for materials
function takeGear(id){const l=isW(id)?S.weapons:S.armours;if(l.includes(id)){const o=scrap(id);for(const k in o)getMat(k,o[k]);return matText(o)}l.push(id);return nameOf(id)+(val(id)>val(isW(id)?S.weapon:S.armour)?', better than yours':'')}
let drops=[];
const TIER={stag:1,scarab:2,owl:3,king:4,morel:1,abbot:1,cinder:2,heart:3,herald:4};
function dropLoot(f){if(f.bty)return;if(f.boss){getMat('core');const g=takeGear(makeGear(TIER[f.k]||0,2));toast('Found a Keeper heart');toast('Found '+g);return}
  const luck=at1()=='luck'?1.5:1,x=f.d.xp,tier=x<16?0:x<28?1:x<40?2:x<60?3:4;let k=R()<.6*luck?MDROP[f.k]:R()<.2?'iron':'';if(k){getMat(k);say(f.x,f.y,'+1 '+MATS[k].n,'#cfe8d8',7,1.1)}
  if(R()<.06*luck){const id=makeGear(tier);if(free(f.x,f.y,4))drops.push({x:f.x,y:f.y,id,t:0});else toast('Found '+takeGear(id))}}
const grab=d=>{drops=drops.filter(q=>q!=d);sfx('coin');puff(d.x,d.y,12,[RCOL[+d.id.split('~')[1]],'#fff'],60,30);toast('Found '+takeGear(d.id));save()};
const grabAll=()=>{for(const d of[...drops])grab(d)};
function lootStep(dt){for(const d of[...drops]){d.t+=dt;if(d.t>.4&&dist(d,pl)<15&&!pl.dead)grab(d);else if(dist(d,pl)>500)grab(d)}for(const k in S.brew)if(!brewOn(k)){delete S.brew[k];toast(BREWS[k]+' has worn off')}}
const BREWS={might:'Might brew',stone:'Stone brew'};
// ---------- crafting ----------
const heroTier=()=>S.lvl<4?0:S.lvl<7?1:S.lvl<10?2:S.lvl<13?3:4;
const RECIPES={
  pot:{n:'Potion',t:'Restores 40% health',m:{gel:6,dust:1},off:()=>S.pot>=CARRY,go(){S.pot++}},
  eth:{n:'Ether',t:'Refills magic',m:{dust:5},off:()=>S.eth>=CARRY,go(){S.eth++}},
  might:{n:'Might brew',t:'Hit a quarter harder for three minutes',m:{gel:3,shell:4},off:()=>count('might')>=CARRY,go(){addItem('might',1)}},
  stone:{n:'Stone brew',t:'Take a fifth less damage for three minutes',m:{shell:3,hide:5},off:()=>count('stone')>=CARRY,go(){addItem('stone',1)}},
  forgeW:{n:'Forge a weapon',t:()=>`A surprise ${WEAPONS['b'+heroTier()].n} with a random power. It could be Fine, Rare or Legendary`,m:()=>({iron:4+heroTier(),shell:2}),g:()=>40+heroTier()*50,go(){return takeGear(makeGear(heroTier(),1,'w'))}},
  forgeA:{n:'Forge armour',t:()=>`A surprise ${ARMOURS['a'+heroTier()].n} with a random power. It could be Fine, Rare or Legendary`,m:()=>({hide:4+heroTier(),iron:2}),g:()=>40+heroTier()*50,go(){return takeGear(makeGear(heroTier(),1,'a'))}},
  crown:{n:'Keeper\u2019s crown',t:'A charm. Attack and spell power up by a fifth',m:{core:2,dust:8},g:()=>300,off:()=>S.charms.includes('crown'),go(){S.charms.push('crown')}},
  dawn:{n:'Dawnbringer',t:'Attack 42. The strongest weapon on the isle',m:{core:4,crystal:12,iron:10},g:()=>800,off:()=>S.weapons.includes('dawn'),go(){S.weapons.push('dawn')}}};
const calls=v=>typeof v=='function'?v():v,canPay=(m,g)=>S.gold>=g&&Object.keys(m).every(k=>(S.mat[k]||0)>=m[k]);
const pay=(m,g)=>{S.gold-=g;for(const k in m)S.mat[k]-=m[k]};
const costText=(m,g)=>'<i class="need">'+[...Object.keys(m).map(k=>[MATS[k].n,S.mat[k]||0,m[k]]),...(g?[['Gold',S.gold,g]]:[])].map(([n,h,q])=>`<u class="${h<q?'no':''}">${n} ${Math.min(h,9999)}/${q}</u>`).join('')+'</i>';
function craft(id){const r=RECIPES[id];if(!r)return;const m=calls(r.m),g=calls(r.g)||0;if(r.off?.()||!canPay(m,g))return;pay(m,g);const got=r.go();sfx('win');toast(got?'Made '+got:'Made '+r.n);save()}
const UPMAX={valueOf:()=>5+2*Math.min(3,S.ng||0)},upCost=id=>{const n=upOf(id)+1,m=isW(id)?{iron:2*n}:{hide:2*n,shell:n};if(n>2)m.crystal=n-2;if(n>=5)m.core=1;return[m,Math.round((isW(id)?WEAPONS[id].a:ARMOURS[id].d*2)*2.5*n*(S.ch.dune=='glass'?.5:1))]};
function improve(id){if(id!=S.weapon&&id!=S.armour||upOf(id)>=UPMAX)return;const[m,g]=upCost(id);if(!canPay(m,g))return;pay(m,g);S.up[id]=upOf(id)+1;sfx('level');toast(nameOf(id));save()}
const wornGear=id=>id==S.weapon||id==S.armour,spares=()=>[...S.weapons,...S.armours].filter(id=>found1(id)&&!wornGear(id)&&!upOf(id)&&val(id)<=val(isW(id)?S.weapon:S.armour));
function breakGear(id){if(!found1(id)||wornGear(id))return;const o=scrap(id);S.weapons=S.weapons.filter(x=>x!=id);S.armours=S.armours.filter(x=>x!=id);delete S.up[id];for(const k in o)getMat(k,o[k]);return o}
let gearT='wear';
function gearPanel(){const B=(k,n)=>`<button class="btn${gearT==k?'':' alt'}" aria-pressed="${gearT==k}" data-a="gt:${k}">${n}</button>`,mats=()=>'<h3>Your materials</h3><p>Monsters drop these.</p><div class="mats">'+Object.keys(MATS).map(k=>`<div><b>${MATS[k].n}<em>${S.mat[k]||0}</em></b><span>${MATS[k].t}</span></div>`).join('')+'</div>';
  let h=`<h2>Your gear</h2><div class="diff" role="group" aria-label="Gear">${B('wear','Wear')}${B('improve','Improve')}${B('make','Make')}</div>`;
  if(gearT=='wear'){const line=id=>{const o=(isW(id)?WEAPONS:ARMOURS)[id],k=isW(id)?'weapon':'armour',cur=wornGear(id),d=val(id)-val(S[k]),f=found1(id);return`<div class="it${cur?' done':''}"><div><b${f?` style="color:${RCOL[o.r]}"`:''}>${nameOf(id)}</b><span>${isW(id)?'Attack':'Armour'} ${val(id)}${cur||!d?'':d>0?`, <u class="up">${d} better</u>`:`, ${-d} lower`}${o.t?'. '+o.t:''}</span></div><div class="btns"><button class="btn" data-a="${k}:${id}"${cur?' disabled':''}>${cur?'Worn':'Wear'}</button>${f&&!cur?`<button class="btn alt" data-a="brk:${id}">Break</button>`:''}</div></div>`},sort=l=>[...l].sort((a,b)=>wornGear(b)-wornGear(a)||val(b)-val(a)),sp=spares().length;
    h+=`<h3>Drinks</h3><p>You can carry ${CARRY} of each. ${pl.potT>0?'You just had one, so wait a few seconds before the next.':'There is a short wait between drinks.'}</p>`+Object.keys(ITEMS).filter(k=>k=='pot'||count(k)).map(k=>row(ITEMS[k].n+': '+count(k),ITEMS[k].t,count(k)?'Drink':'','use:'+k,pl.potT>0||k=='pot'&&S.hp>=maxHp()||BREWS[k]&&brewOn(k))).join('')+(sp?row('Spare gear: '+sp,'Break down everything you have found that is no better than what you wear','Break all','brkall'):'')+'<h3>Weapons</h3>'+sort(S.weapons).map(line).join('')+'<h3>Armour</h3>'+sort(S.armours).map(line).join('')+'<h3>Charms</h3>'+S.charms.map(i=>row(CHARMS[i].n,CHARMS[i].t,S.charm==i?'Worn':'Wear','charm:'+i,S.charm==i)).join('')}
  if(gearT=='improve')h+=`<p>Make what you are wearing stronger, up to ${+UPMAX} times.</p>`+[S.weapon,S.armour].map(id=>{const u=upOf(id);if(u>=UPMAX)return row(nameOf(id),(isW(id)?'Attack ':'Armour ')+val(id)+'. As strong as it gets','','',0,1);const[m,g]=upCost(id);return row(nameOf(id),`${isW(id)?'Attack':'Armour'} ${val(id)} becomes ${val(id,u+1)}${costText(m,g)}`,'Improve','imp:'+id,!canPay(m,g))}).join('')+mats();
  if(gearT=='make')h+=Object.keys(RECIPES).map(k=>{const r=RECIPES[k],m=calls(r.m),g=calls(r.g)||0,off=r.off?.();return row(r.n+(ITEMS[k]?': '+count(k):''),calls(r.t)+(off?'':costText(m,g)),off?ITEMS[k]?'Full':'Owned':'Make','make:'+k,off||!canPay(m,g))}).join('')+mats();
  return h}
function gearClick(k,v,bt){if(k=='gt'){gearT=v;$('body').scrollTop=0}if(k=='make')craft(v);if(k=='imp')improve(v);if(k=='brk'||k=='brkall'){if(!bt.dataset.sure){bt.dataset.sure=1;bt.textContent='Tap again to confirm';return 1}const sum={};for(const id of k=='brk'?[v]:spares()){const o=breakGear(id);for(const m in o)sum[m]=(sum[m]||0)+o[m]}if(Object.keys(sum).length)toast('Got '+matText(sum));save()}}
// Old saves start with a Keeper heart for each boss already beaten
function lootLoad(o){const obj=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{};S.mat=obj(S.mat);S.up=obj(S.up);S.brew=obj(S.brew);if(!o.mat)S.mat.core=Object.values(S.dead).filter(Boolean).length;for(const k in S.mat)if(!MATS[k]||!(S.mat[k]>=0))delete S.mat[k];for(const k in S.up)S.up[k]=Math.max(0,Math.min(UPMAX,S.up[k]|0));S.weapons=S.weapons.filter(i=>reg(i)&&WEAPONS[i]);S.armours=S.armours.filter(i=>reg(i)&&ARMOURS[i]);drops=[]}
// ---------- drawing ----------
for(let r=1;r<4;r++)OBM['drop'+r]=mesh(T().add(S2,'#8c6844',0,.2,0,.24,.22,.24).add(Cyl(.6,8),'#a57c50',0,.36,0,.12,.14,.12).add(Tor(.25,10,4),RCOL[r],0,.38,0,.11,.11,.11,{glow:1}).add(Cyl(.2,6),RCOL[r],0,.5,0,.045,1.5+r*.6,.045,{glow:1}));
function drawLoot(light){for(const d of drops){const r=+d.id.split('~')[1],y=heightAt(d.x,d.y);put(OBM['drop'+r],trs(d.x/16,y+Math.abs(Math.sin(clock*3))*.08,d.y/16,0,clock));light(d.x/16,y+1,d.y/16,3.5,c3(RCOL[r]).map(v=>v/255*.9))}}
// ---------- information boxes ----------
const closeX=k=>{sfx('tap');if(k=='hunt')training=null;else{const b=k=='main'&&area?'bArea':k=='main'?'bMain':'bSide';opt[b]=0;saveOpt();if(!S.tut.box){S.tut.box=1;toast('Box hidden. Bring it back in Menu, then Options')}}hud()};
