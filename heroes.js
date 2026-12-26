// The four heroes: their looks, weapons, abilities, the choice screen and the Skills page.
Object.assign(LOOKS,{rowan:LOOKS.hero,
  hale:person({skin:'#8a5636',hair:'#2a1c1c',top:'#b8862e',topD:'#8c6220',cape:'#6a2f2a',beard:'#2a1c1c',scarf:'#e8dcc0'}),
  ivy:person({skin:'#d9a277',hair:'#c8502c',top:'#4f8a4a',topD:'#386a38',cape:'#2f5236',scarf:'#d8c04a',long:1}),
  linnet:person({skin:'#f0c8a4',hair:'#dfe4f4',top:'#6a4fa8',topD:'#4c3a80',cape:'#38407c',hat:'#4c3a80',band:'#ffd466',long:1})});
// pw: weapon power, cd: time between swings, hp and mg: health and spell power, sp: walking speed, far: attacks from a distance
// Abilities unlock in order as the story goes on. t(r) describes the ability at rank r, from 1 to 3
const pcs=(...a)=>r=>a[r-1],HEROES={
  rowan:{n:'Rowan',role:'The Blade',noun:'sword',col:'#ff8468',pw:1,cd:.9,hp:1,mg:1,sp:1,like:'Quick and close. Best if you like being in the thick of it.',
    bio:'Rowan crossed the sea to pay off a debt, and has been looking for a better reason to stay ever since.',
    ab:[{id:'gale',n:'Whirling blade',cd:9,i:'M12 12c0-5 3-8 8-8-1 5-4 8-8 8zM12 12c5 0 8 3 8 8-5-1-8-4-8-8zM12 12c0 5-3 8-8 8 1-5 4-8 8-8zM12 12c-5 0-8-3-8-8 5 1 8 4 8 8z',t:r=>`Spin for a second and hit everything around you, for ${pcs(40,55,70)(r)}% of your attack each time.`},
      {id:'keen',n:'Keen edge',t:r=>`${pcs(22,29,36)(r)}% of your swings are critical hits, instead of 10%.`,say:'My hands have stopped shaking. When did that happen?'},
      {id:'cut',n:'Dash cut',t:r=>`Dash through monsters to cut them for ${pcs(90,120,150)(r)}% of your attack.`,say:'The stag taught me something. Do not stop. Go through.'},
      {id:'blood',n:'Second breath',t:r=>`Each monster you beat restores ${pcs(4,6,8)(r)}% of your health.`,say:'I came here because I owed somebody money. That feels like a long time ago.'},
      {id:'whirl',n:'Whirlwind',t:r=>`Your third swing in a row hits everything around you${r>1?`, ${pcs(0,25,50)(r)}% harder`:''}.`,say:'Three tongues. I keep counting them. I have never finished anything before.'},
      {id:'wave',n:'Sky cutter',t:r=>`Every swing sends out a cutting wave for ${pcs(35,50,65)(r)}% of your attack.`,say:'The debt is paid. I checked. So now I am staying because I want to.'}]},
  hale:{n:'Hale',role:'The Shield',noun:'hammer',col:'#ffd466',pw:1.3,cd:1.35,hp:1.15,mg:.9,sp:.97,like:'Slow and very tough. Best for a first journey.',
    bio:'Hale kept the harbour wall at Saltwick for eleven years, until the night the fog walked straight over it.',
    ab:[{id:'block',n:'Shield',i:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',t:r=>`Hold to block ${pcs(65,75,85)(r)}% of damage. You move slowly while blocking.`},
      {id:'skin',n:'Tough hide',t:r=>`Take ${pcs(12,18,24)(r)}% less damage from everything.`,say:'That would have knocked me flat a week ago. Good.'},
      {id:'parry',n:'Perfect block',t:r=>`Raise your shield ${pcs('just','shortly','a moment')(r)} before a hit lands to take no damage. It stuns the attacker, or sends a shot back.`,say:'You can hear them breathe in before they swing. Stags too.'},
      {id:'slam',n:'Hammer fall',t:r=>`Your third swing in a row shakes the ground, hitting everything nearby and stunning monsters for ${pcs('0.6','1','1.4')(r)} seconds.`,say:'I built walls for eleven years. Turns out I am also good at the other thing.'},
      {id:'rise',n:'Get back up',t:r=>`A blow that would knock you out leaves you with 35% health instead. Ready again after ${pcs(150,110,70)(r)} seconds.`,say:'The night the wall failed, I ran. I have decided not to do that again.'},
      {id:'quake',n:'Shockwave',t:r=>`Your shield stores each hit it blocks. Lower it to let them out as a ${pcs('blast','bigger blast','huge blast')(r)}.`,say:'The fog is gone from the harbour. I looked at the wall. It held after all, more or less.'}]},
  ivy:{n:'Ivy',role:'The Hunter',noun:'bow',far:165,col:'#8fe06a',pw:.69,cd:1.4,hp:.9,mg:1,sp:1.06,like:'Fights from far away, with a bow and traps. Keep moving.',
    bio:'Ivy grew up in Mosswood and can track anything, except the brother who walked into the fog and did not leave footprints.',
    ab:[{id:'snare',n:'Snare',cd:10,i:'M3 7.5a9 5.5 0 0 1 18 0l-3 3.5-3-3.5-3 3.5-3-3.5-3 3.5zM3 16.5a9 5.5 0 0 0 18 0l-3-3.5-3 3.5-3-3.5-3 3.5-3-3.5z',t:r=>`Leave a trap on the ground. It hurts monsters and holds them still for ${pcs('2','2.6','3.2')(r)} seconds. Bosses break out sooner.`},
      {id:'pierce',n:'Straight through',t:r=>`Arrows go through ${pcs('one monster','two monsters','three monsters')(r)} and hit the next.`,say:'Line them up, breathe out, let go. My brother taught me that.'},
      {id:'split',n:'Fan of arrows',t:r=>`Every third shot is ${pcs('three','four','five')(r)} arrows at once.`,say:'The stag had an old arrow in its shoulder. One of ours. So he came this way.'},
      {id:'roll',n:'Quick draw',t:r=>`Your first shot after a dash hits ${pcs(60,100,140)(r)}% harder.`,say:'There were footprints in the sand by the vault. They just stop. I am not finished looking.'},
      {id:'mark',n:'Hunter\u2019s mark',t:r=>`Each arrow in the same monster hits ${pcs(5,7,9)(r)}% harder than the last, up to five times.`,say:'Inga saw him. Last winter, walking north, humming. He was alive.'},
      {id:'rain',n:'Arrow rain',t:r=>`When your snare closes, ${pcs(6,8,10)(r)} arrows fall on it.`,say:'A letter came on the first boat. He is on the mainland, and he is sorry, and I am going to shout at him.'}]},
  linnet:{n:'Linnet',role:'The Stormcaller',noun:'staff',far:120,col:'#b79cff',pw:.62,cd:1.3,hp:.92,mg:.95,sp:1,like:'Strong spells and plenty of magic, but easily hurt. The hardest to play.',
    bio:'Linnet was the bellmaker\u2019s last student. The lessons stopped the day the great bell cracked, and nobody would say why.',
    ab:[{id:'star',n:'Starfall',cd:10,i:'M12 2l2.6 6.4L21 9l-5 4.4L17.6 20 12 16.4 6.4 20 8 13.4 3 9l6.4-.6z',t:r=>`Call down ${pcs('four','six','eight')(r)} stars on the monsters near you. It uses no magic.`},
      {id:'well',n:'Deep well',t:r=>`Your magic refills ${pcs(50,80,110)(r)}% faster.`,say:'Oh. It was never about pulling harder. You just have to listen for it.'},
      {id:'chain',n:'Chain spark',t:r=>`Spark jumps to ${pcs('two','three','four')(r)} more monsters nearby.`,say:'The tongue is humming one of our lesson songs. I should not know the second verse.'},
      {id:'scorch',n:'Scorch',t:r=>`Your spells set monsters alight, for ${pcs(35,50,65)(r)}% more damage over three seconds.`,say:'The bellmaker scratched a note inside this one. It says: too loud. I thought that was a joke.'},
      {id:'ward',n:'Magic shield',t:r=>`${pcs(28,36,44)(r)}% of the damage you take uses up magic instead of health.`,say:'I know why the lessons stopped now. The bell was not broken by accident.'},
      {id:'surge',n:'Star surge',t:r=>`Every third spell is free and hits ${pcs('twice','2.4 times','2.8 times')(r)} as hard. The spell button glows when it is ready.`,say:'I rang it. After all those years of being told not to touch it, I rang it.'}]}};
const ATKI={rowan:'M20 3 9 14M20 3l-1 5-9 8-2-2 8-9zM5 13l6 6M8 16l-4 4',hale:'M11 11 4 20M9 5l5-3 7 7-3 5zM12 8l4 4',ivy:'M6 3c10 1 14 5 15 15M6 3l15 15M3 21 14 10M14 10h-4M14 10v4',linnet:'M4 21 14 9M16 3l1.4 3.1L21 7l-2.600 2.400L19 13l-3-1.700L13 13l.6-3.600L11 7l3.600-.9z'};
const HK=Object.keys(HEROES),hr=()=>HEROES[S.who]||HEROES.rowan,ABCOST=[0,0,2,3];
// Rank of an ability: 0 while it is locked
const rk=id=>{const i=hr().ab.findIndex(a=>a.id==id);return i<0||i>=S.abn?0:1+(S.ab[id]|0)},has=id=>rk(id)>0;
const by=(id,...v)=>v[rk(id)-1];
// How many abilities the story has earned so far
const ABWHEN=['','at level 3','when you beat your first keeper','when you beat your second keeper','when you beat your third keeper','when you ring the Great Bell'];
const abDue=()=>S.ng?6:Math.max(S.q.main>=4?6:0,1+(S.lvl>=3?1:0)+(S.lvl>=3?['stag','scarab','owl'].filter(k=>S.dead[k]).length:0));
function heroLoad(){const obj=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{};if(!HEROES[S.who])S.who='';S.ab=obj(S.ab);for(const k in S.ab)S.ab[k]=clamp(S.ab[k]|0,0,2);S.abn=clamp(S.abn|0,0,6);if(S.who&&!S.abn)S.abn=1;Object.assign(pl,{gale:0,sig:0,rolled:0,mkf:null,mk:0,shot:0});snares=[];stars=[];shut=[]}
// Points that older saves put into the skill paths
const OLDCOST={keen:1,whirl:1,cut:2,blood:2,wave:3,block:1,skin:1,parry:2,rise:2,quake:3,well:1,chain:1,scorch:2,ward:2,surge:3};
const abSpent=()=>Object.values(S.ab).reduce((a,n)=>a+(n>0?2:0)+(n>1?3:0),0);
function beHero(id){const back=S.perks.reduce((a,k)=>a+(OLDCOST[k]||0),0)+(S.who!=id?abSpent():0);if(S.who!=id)S.ab={};S.perks=[];S.pts+=back;S.who=id;S.abn=Math.max(S.abn|0,abDue());S.hp=Math.min(S.hp,maxHp());S.mp=Math.min(S.mp,maxMp());heroLoad();hud();return back}
function rankUp(id){const r=rk(id),c=ABCOST[r+1];if(!r||r>2||S.pts<c)return;S.pts-=c;S.ab[id]=r;sfx('win');toast(`${hr().ab.find(a=>a.id==id).n} is now level ${r+1}`);return 1}
// ---------- weapons ----------
// Everyone carries the same finds, shaped to suit them: a sword, a hammer, a bow or a staff
for(const id in WEAPONS)shape(id);
function shape(id){const w=WEAPONS[id],n=w.n;Object.defineProperty(w,'n',{enumerable:true,configurable:true,get:()=>S.who&&S.who!='rowan'?n.replace(/\b(sword|blade|cutlass|sabre|falchion|edge)\b/,hr().noun):n})}
const HWM={};function weaponMesh(who,id){id=id.split('~')[0];if(who=='rowan'||!SWT[id])return SWM[id];const key=who+id;if(HWM[key])return HWM[key];const[a,b,g]=SWT[id],o={glow:g?.45:0},t=T();
  if(who=='hale')t.add(C8,'#6b3a20',0,-.62,0,.04,.82,.04).add(B,a,0,-.66,0,.25,.24,.46,o).add(B,b,0,-.66,.2,.28,.27,.08).add(B,b,0,-.66,-.2,.28,.27,.08).add(S1,b,0,.2,0,.055);
  else if(who=='ivy'){for(let i=-4;i<=4;i++)t.add(B,Math.abs(i)>2?b:a,.24-i*i*.017,i*.115,0,.05,.135,.055,{rz:i*.13,...o});t.add(B,'#f3ead6',-.03,0,0,.012,.92,.012)}
  else t.add(C8,'#6b4a34',0,-.5,0,.035,1.2,.035).add(Tor(.22,10,5),b,0,.8,0,.13,.13,.13,{rx:1.57}).add(S1,a,0,.8,0,.1,.1,.1,{glow:.8}).add(S1,b,0,-.5,0,.05);
  return HWM[key]=t.mesh()}
const gearOf=(who,id,up)=>who=='ivy'?{bow:[weaponMesh(who,id),0,-.31,0,'armL']}:{sword:[weaponMesh(who,id),0,-.31,0,'armR'],...(who=='hale'?{shield:up?[SHIELD,.36,.24,-.06,'body']:[SHIELD,-.24,.24,0,'body']}:{})};
// ---------- fighting ----------
// One hit from the hero's own weapon, with every bonus that weapons and charms add
function landHit(f,mult,kb){const eye=S.charm=='eye',crit=R()<(by('keen',.22,.29,.36)||.1)+(eye?.15:0)+(wt()=='keen'?.12:0);if(has('mark')){pl.mk=pl.mkf==f?Math.min(5,pl.mk+1):0;pl.mkf=f;mult*=1+pl.mk*by('mark',.05,.07,.09)}
  const hd=power()*rnd(.85,1.15)*mult*(crit?eye?2.3:1.7:1);if(wt()=='frost'&&R()<.12)f.ice=f.boss?.4:1.4;if(wt()=='leech')S.hp=Math.min(maxHp(),S.hp+Math.max(1,hd*.025));wound(f,hd,pl,kb,crit);if(S.charm=='ember'||wt()=='ember')burn(f,power()*.9,1)}
function shootWeapon(){pl.hitDone=1;const h=hr(),f=nearest(h.far),bow=S.who=='ivy',end=pl.combo==2;if(f)face(f.x-pl.x,f.y-pl.y);const a=Math.atan2(pl.fy,pl.fx),n=end&&bow&&has('split')?by('split',3,4,5):1,v=bow?300:230;let m=(end?1.35:1)*(n>1?.75:1);if(pl.rolled&&has('roll')){m*=by('roll',1.6,2,2.4);say(pl.x,pl.y,'Quick draw','#a5ec84',9)}pl.rolled=0;
  for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*.16;shots.push({x:pl.x+pl.fx*9,y:pl.y+pl.fy*9,vx:Math.cos(q)*v,vy:Math.sin(q)*v,own:1,wpn:m,kb:end?160:45,r:bow?3.5:5,d:0,l:h.far/v+.12,c:bow?'#d8f0a0':'#c8b4ff',pc:bow?rk('pierce'):0})}
  sfx(bow?'swing':'spark')}
let snares=[],stars=[],shut=[];
// Ivy's trap: a steel jaw trap, pegged to the ground by a chain. shut holds the ones that have just closed
const TRAP=(()=>{const b=T(),j=T(),R=.56;b.add(C8,'#4a3826',0,0,0,.68,.035,.68).add(B,'#59636e',0,.06,0,1.3,.05,.14).add(B,'#59636e',0,.06,0,.14,.05,.8).add(C8,'#2e3640',0,.08,0,.21,.03,.21).add(C8,'#e0503a',0,.1,0,.17,.04,.17,{glow:.25});
  for(const s of[1,-1])b.add(B,'#8a96a2',s*.68,.1,0,.2,.1,.3).add(C8,'#d9a441',s*.6,.06,0,.06,.14,.06);
  for(let i=0;i<4;i++)b.add(Tor(.24,8,5),i%2?'#8a96a2':'#6d7884',.84+i*.12,.06,.05+i*.05,.085,.085,.06,{ry:-.4,rx:i%2?.9:0});b.add(C8,'#8a5c38',1.34,-.1,.25,.07,.42,.07,{rz:-.2}).add(C8,'#c8a468',1.42,.31,.25,.085,.05,.085,{rz:-.2});
  for(let i=0;i<=10;i++){const a=i/10*Math.PI,x=Math.cos(a)*R,z=Math.sin(a)*R;j.add(B,i%2?'#aeb9c4':'#98a4b0',x,0,z,.2,.08,.09,{ry:Math.PI/2-a});if(i&&i<10)j.add(K6,'#f2f6fa',x,.03,z,.06,.24,.06)}
  return{b:b.mesh(),j:j.mesh()}})();
function drawTraps(dt){const one=(s,q,k)=>{const M=trs(s.x/16,heightAt(s.x,s.y)+.02-(1-k)*.3,s.y/16,0,.5,0,.35+.65*k);put(TRAP.b,M);for(const r of[0,Math.PI])put(TRAP.j,mul(mul(M,trs(0,.1,0,0,r,0)),trs(0,0,0,-.1-q*1.3,0,0)))};
  for(const s of snares)one(s,0,Math.min(1,(25-s.t)*6,s.t*3));for(const s of[...shut]){s.a+=dt;if(s.a>s.t||s.area!=area){shut=shut.filter(q=>q!=s);continue}one(s,Math.min(1,s.a*14),Math.min(1,(s.t-s.a)*4))}}
const sigMax=()=>hr().ab[0].cd||0;
function signature(){if(mode!='play'||busy||pl.dead||pl.leap||pl.sig>0||S.who=='hale'||!S.who)return;dismount();S.tut.sig=1;pl.sig=sigMax();
  if(S.who=='rowan'){pl.gale=1;pl.galeT=0;sfx('dash')}
  if(S.who=='ivy'){snares.push({x:pl.x,y:pl.y,t:25,area});if(snares.length>2)snares.shift();sfx('tap');puff(pl.x,pl.y,8,['#8fe06a','#c8a468'],40)}
  if(S.who=='linnet'){const l=foes.filter(f=>!f.hide&&dist(f,pl)<150).sort((a,b)=>dist(a,pl)-dist(b,pl)),n=by('star',4,6,8);for(let i=0;i<n;i++){const f=l.length?l[i%l.length]:0,a=R()*6.283,d=f?0:rnd(20,60);stars.push({t:.25+i*.13,f,x:f?f.x:pl.x+Math.cos(a)*d,y:f?f.y:pl.y+Math.sin(a)*d,d:magic()*.34,c:'#c8b4ff',r:16})}sfx('spark')}
  hud()}
function heroStep(dt){pl.sig-=dt;if(held.g&&S.who!='hale'){held.g=0;signature()}
  if(pl.gale>0){pl.gale-=dt;if((pl.galeT-=dt)<0){pl.galeT=.25;sfx('swing');parts.push({x:pl.x,y:pl.y,ring:40,t:.25,c:'#fff3d8'});for(const f of[...foes])if(!f.hide&&dist(f,pl)<40+(f.r||6))landHit(f,by('gale',.4,.55,.7),70);for(let i=0;i<shots.length;i++)if(!shots[i].own&&dist(shots[i],pl)<40)shots.splice(i--,1)}}
  for(const s of[...snares]){s.t-=dt;if(s.t<0||s.area!=area){snares=snares.filter(q=>q!=s);continue}if(!foes.some(f=>!f.hide&&!f.d.fly0&&dist(f,s)<13+(f.r||6)))continue;snares=snares.filter(q=>q!=s);sfx('boom');puff(s.x,s.y,20,['#8fe06a','#4f9a4a'],80);parts.push({x:s.x,y:s.y,ring:36,t:.4,c:'#8fe06a'});const hold=by('snare',2,2.6,3.2);shut.push({x:s.x,y:s.y,area,t:hold,a:0});for(const f of[...foes])if(!f.hide&&dist(f,s)<36+(f.r||6)){f.stun=Math.max(f.stun||0,f.boss?.7:hold);wound(f,power()*1.1,s,0)}
    if(has('rain')){const n=by('rain',6,8,10);for(let i=0;i<n;i++){const a=R()*6.283,d=R()*30;stars.push({t:.2+i*.14,x:s.x+Math.cos(a)*d,y:s.y+Math.sin(a)*d,d:power()*.4,c:'#d8f0a0',r:18})}}}
  for(const s of[...stars]){s.t-=dt;if(s.f&&s.f.hp>0){s.x=s.f.x;s.y=s.f.y}if(s.t<.2&&!s.drop){s.drop=1;for(let i=0;i<7;i++)parts.push({x:s.x,y:s.y,vx:0,vy:0,g:0,h:1+i*.55,vh:-6,t:.12+i*.03,c:i%2?'#ffffff':s.c,s:2})}if(s.t<0){stars=stars.filter(q=>q!=s);blast(s.x,s.y,s.r,s.d,s.c,has('scorch')?2:1);sfx('hit')}}
  $('cool2').style.background=pl.sig>0?`conic-gradient(#0a262fcc ${pl.sig/sigMax()*360}deg,#0000 0)`:'none';
  if((heroStep.t-=dt)<0){heroStep.t=1;if(S.who&&abDue()>S.abn&&!boss&&!fight&&!pl.dead&&!foes.some(f=>f.st!='idle'))learn()}}heroStep.t=2;
async function learn(){const a=hr().ab[S.abn];S.abn++;save();sfx('level');parts.push({x:pl.x,y:pl.y,ring:46,t:.5,c:hr().col});await tell({name:hr().n,id:S.who},a.say);await tell({name:hr().n,id:S.who},`New ability: ${a.n}. ${a.t(1)}`);hud();save()}
// ---------- choice screen ----------
let cast1='rowan',castGo=null;
const castText=()=>{const h=HEROES[cast1];$('castN').textContent=h.n+', '+h.role;$('castT').innerHTML=`<p>${h.bio}</p><p><b>${h.like}</b></p><p><b>First ability: ${h.ab[0].n}.</b> ${h.ab[0].t(1)}</p><p>Later: ${h.ab.slice(1).map(a=>a.n.toLowerCase().replace('hunter','Hunter')).join(', ')}.</p>`;$('castGo').textContent='Play as '+h.n;for(const b of $('castL').children)b.setAttribute('aria-pressed',b.dataset.h==cast1);$('cast').style.setProperty('--c',h.col)};
function castShow(o){cast1=HEROES[o.from]?o.from:'rowan';castGo=o.go;$('castH').textContent=o.title||'Choose your hero';$('castNote').textContent=o.note||'';$('castNote').hidden=!o.note;$('castBack').hidden=!o.back;castShow.back=o.back;$('cast').hidden=false;
  if(!$('castL').children.length){$('castL').innerHTML=HK.map(k=>`<button data-h="${k}"><canvas></canvas><b>${HEROES[k].n}</b><span>${HEROES[k].role}</span></button>`).join('');for(const b of $('castL').children)portrait({id:b.dataset.h,full:1},b.firstChild);draw.jump=1}castText();$('cast').scrollTop=0;$('castL').querySelector(`[data-h=${cast1}]`).focus({preventScroll:true})}
$('castL').onclick=e=>{const b=e.target.closest('[data-h]');if(b){cast1=b.dataset.h;sfx('tap');castText()}};
$('castGo').onclick=()=>{$('cast').hidden=true;sfx('win');castGo(cast1)};$('castBack').onclick=()=>{$('cast').hidden=true;castShow.back()};
// For journeys that already began: saves from before heroes existed, and New Game Plus
function askHero(plus){busy=true;letGo();castShow({from:S.who,title:plus?'Who will you be this time?':'Choose your hero',note:plus?'You keep your level and gear. If you change hero, the points you put into abilities come back.':'Heroes have replaced the skill paths. You keep your level, gear and story, and the points you spent on paths come back to you.',go:id=>{const n=beHero(id);busy=false;save();toast(`You are ${hr().n}, ${hr().role.toLowerCase()}`);if(n)toast(`${n} skill points returned. Spend them in Menu`);draw.jump=1}})}
// ---------- Skills page ----------
function skillRows(){const h=hr(),pts=n=>n+' point'+(n==1?'':'s');return`<h3>${h.n}\u2019s abilities</h3><p>The story teaches you new abilities. Use skill points to level each one up, to level 3.</p><ol class="tree" style="--c:${h.col}">`+h.ab.map((a,i)=>{const r=rk(a.id),c=ABCOST[r+1];return`<li class="${r?'own':i==S.abn?'next':'lock'}"><div><b>${a.n}${r?` <i class="pips" aria-label="Level ${r} of 3">${[1,2,3].map(n=>`<i class="${n<=r?'on':''}"></i>`).join('')}</i>`:''}</b><span>${a.t(r||1)}${r&&r<3?`<u>Level ${r+1}: ${a.t(r+1)}</u>`:''}</span></div>${!r?`<em>Learn ${ABWHEN[i]}</em>`:r>2?'<em>Mastered</em>':`<button class="btn" data-a="ab:${a.id}"${S.pts<c?' disabled':''} aria-label="Level up ${a.n} for ${pts(c)}">${S.pts<c?'Needs '+c:'Level up'}<small>${pts(c)}</small></button>`}</li>`}).join('')+'</ol>'}
