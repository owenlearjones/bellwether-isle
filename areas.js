// Hidden places: five areas reached from ruins on the isle. Entering one swaps its map into the
// same tile, object, block and height grids the isle uses, so movement, combat and drawing carry on unchanged.
const ICE=13;
// ---------- new gear, monsters and guardians ----------
Object.assign(WEAPONS,{cinder:{n:'Cinder cleaver',a:21},storm:{n:'Stormcaller',a:34}});
Object.assign(ARMOURS,{prism:{n:'Prism mail',d:20}});
Object.assign(CHARMS,{
  spore:{n:'Spore heart',t:'Health slowly returns, even in a fight'},
  tide:{n:'Tide bell',t:'Spells cost a quarter less'},
  ember:{n:'Ember core',t:'Your swings set monsters alight'},
  eye:{n:'Prism eye',t:'More critical hits, and they hit much harder'},
  feather:{n:'Storm feather',t:'Dash twice as often'}});
Object.assign(FOES,{
  shroom:{n:'Spore cap',hp:42,a:11,s:30,xp:19,g:9,ai:'hop'},
  monk:{n:'Drowned monk',hp:56,a:10,s:34,xp:27,g:13,ai:'spit',fly:1,pc:'#7ff0c8'},
  imp:{n:'Cinder imp',hp:84,a:20,s:50,xp:38,g:17,ai:'lunge'},
  shard:{n:'Shardling',hp:124,a:30,s:58,xp:55,g:22,ai:'melee'},
  gale:{n:'Gale hawk',hp:128,a:29,s:62,xp:70,g:26,ai:'lunge',fly:1}});
Object.assign(BOSSES,{
  morel:{n:'Mother Morel',hp:740,a:14,s:28,xp:190,g:130,col:'#d58cff',call:'shroom',mv:['wave','call','roots','ring']},
  abbot:{n:'The Drowned Abbot',hp:960,a:12,s:38,xp:300,g:190,col:'#7ff0c8',call:'monk',mv:['spiral','cross','call','blink']},
  cinder:{n:'Cinderjaw',hp:1650,a:23,s:44,xp:460,g:260,col:'#ff8a3a',call:'imp',mv:['charge','rain','wave','fan']},
  heart:{n:'The Prism Heart',hp:2350,a:31,s:36,xp:700,g:380,col:'#8fe8ff',call:'shard',fly:1,mv:['ring','cross','spiral','rain','call']},
  herald:{n:'The Storm Herald',hp:3300,a:35,s:56,xp:1000,g:560,col:'#ffe27a',call:'gale',fly:1,mv:['dive','cross','fan','rain','charge','wave']}});
// ---------- the areas ----------
// rooms: [x, y, half width, half height]. ents: things in them. links: [room, room]
const AREAS={
  under:{n:'The Underwood',ruin:'The Rooted Hall',where:'in the western forest',lv:4,seed:101,boss:'morel',foes:['shroom','shroom','wisp'],trap:10,
    text:'Warm air drifts up between the roots, smelling of rain. Far below, something is glowing.',
    rooms:[[88,122,6,5],[78,106,8,7],[98,95,9,7],[66,90,7,6],[116,106,7,6],[84,74,10,8],[104,50,12,10],[74,44,7,6],[134,46,7,6],[104,19,12,10],[52,106,7,6],[138,92,7,6]],links:[[0,1],[1,2],[1,3],[2,4],[2,5],[3,5],[5,6],[6,7],[6,8],[6,9],[1,10],[10,3],[4,11]],lair:9,hold:{7:'shroom',8:'bigjel'},gate2:[104,35],
    pools:[[101,97,3,2],[80,77,3,2],[74,108,2,2],[110,45,3,2],[97,55,2,2],[111,14,3,2],[97,24,2,2]],gate:[93,63],
    ents:[{k:'cap',x:62,y:89},{k:'cap',x:120,y:105},{k:'cap',x:96,y:91},{k:'cap',x:87,y:70},{k:'chest',x:66,y:86,loot:{g:90,pot:2}},{k:'chest',x:116,y:102,loot:{g:70,eth:2}},{k:'chest',x:104,y:14,after:1,loot:{ch:'spore',g:120}},{k:'cap',x:48,y:105},{k:'cap',x:142,y:91},{k:'rest',x:104,y:51},{k:'chest',x:52,y:102,loot:{g:80,pot:1}},{k:'chest',x:138,y:43,loot:{g:110,eth:1}}],
    sun:[.16,.10,.26],sky:[.20,.16,.36],gnd:[.07,.12,.12],fog:'#1a1438',top:'#0a0818',liq:[.10,.85,.75,.75],lamp:[.55,1.0,.95],mote:[150,255,225],bio:WOOD,
    pal:{9:['#4a3a5c','#55446a','#614f78'],11:['#5a4c70','#66577e','#72638c'],8:['#251c38','#2d2344','#372b52'],1:['#123c44','#164a50','#1a565a']}},
  choir:{n:'The Drowned Choir',ruin:'The Sunken Chapel',where:'in the marsh to the south-west',lv:6,seed:202,boss:'abbot',foes:['monk','bones','bones'],trap:14,hall:1,
    text:'Steps lead down into black water. Under the dripping, you can hear singing.',
    rooms:[[88,126,4,4],[88,106,7,11],[64,106,7,6],[112,106,7,6],[88,78,10,8],[62,80,6,6],[114,80,6,6],[88,48,12,11],[56,48,7,6],[120,48,7,6],[88,16,12,10],[40,106,7,6],[136,106,7,6]],links:[[0,1],[1,2],[1,3],[1,4],[2,5],[3,6],[5,4],[4,7],[7,8],[7,9],[7,10],[2,11],[3,12]],lair:10,hold:{8:'monk',9:'hexer'},gate2:[88,31],
    pools:[[83,101,1.3,3],[93,101,1.3,3],[83,111,1.3,3],[93,111,1.3,3],[64,108,2,1.5],[112,108,2,1.5],[80,44,2,3],[96,44,2,3],[80,81,1.4,3],[96,81,1.4,3],[80,14,2,3],[96,14,2,3]],gate:[88,64],
    ents:[{k:'bell',x:82,y:74,i:0},{k:'bell',x:86,y:73,i:1},{k:'bell',x:90,y:73,i:2},{k:'bell',x:94,y:74,i:3},{k:'tablet',x:88,y:80},{k:'chest',x:62,y:76,loot:{g:140,pot:2}},{k:'chest',x:114,y:76,loot:{g:110,eth:3}},{k:'chest',x:88,y:11,after:1,loot:{ch:'tide',g:180}},{k:'key',x:38,y:104,i:0},{k:'key',x:138,y:104,i:1},{k:'rest',x:88,y:50},{k:'chest',x:52,y:46,loot:{g:130,pot:1}},{k:'chest',x:124,y:46,loot:{g:150}}],
    spikes:[[76,105,1,3],[79,105,1,3],[100,105,1,3],[97,105,1,3],[64,95,0,3],[64,92,0,3],[112,95,0,3],[112,92,0,3],[52,106,1,3],[124,106,1,3],[67,48,1,3],[72,48,1,3],[104,48,1,3],[109,48,1,3],[88,34,0,3]],
    sun:[.12,.22,.24],sky:[.14,.26,.32],gnd:[.06,.10,.10],fog:'#0c2a2e',top:'#041014',liq:[.03,.30,.28,.6],lamp:[1.25,.85,.4],mote:[150,230,210],bio:MARSH,
    pal:{9:['#4c5c5a','#566865','#617370'],11:['#4f605e','#5a6d6a','#667a76'],8:['#1e2c30','#26363a','#2e4044'],1:['#143034','#18383c','#1c4044']}},
  ember:{n:'Emberdeep',ruin:'The Buried Gate',where:'in the eastern desert',lv:9,seed:303,boss:'cinder',foes:['imp','imp','bones'],trap:19,
    text:'The stone is hot to the touch. A red light breathes in and out, a long way down.',
    rooms:[[54,88,5,5],[74,88,9,8],[76,64,7,6],[76,112,7,6],[102,88,9,8],[104,112,7,6],[104,64,7,6],[134,88,13,11],[134,122,7,6],[160,108,7,6],[134,40,13,11],[48,62,7,6],[50,114,7,6]],links:[[0,1],[1,2],[1,3],[1,4],[4,5],[4,6],[4,7],[7,8],[7,9],[7,10],[2,11],[3,12]],lair:10,hold:{8:'imp',9:'warden'},gate2:[134,65],
    pools:[[70,83,3,2],[78,94,3,2],[98,94,3,2],[106,82,3,2],[80,62,2,2],[72,114,2,2],[130,81,3,2],[138,95,3,2],[108,110,2,2],[128,34,3,2],[141,46,3,2]],
    bands:[[86,83,88,93],[113,83,115,93],[118,83,119,93],[116,83,117,93]],
    ents:[{k:'lever',x:76,y:60,i:0},{k:'lever',x:76,y:116,i:1},{k:'lever',x:104,y:116,i:2},{k:'chest',x:104,y:60,loot:{w:'cinder',g:160}},{k:'chest',x:80,y:110,loot:{g:130,pot:3}},{k:'chest',x:134,y:34,after:1,loot:{ch:'ember',g:260}},{k:'lever',x:46,y:59,i:3},{k:'rest',x:134,y:89},{k:'chest',x:46,y:112,loot:{g:170,eth:1}},{k:'chest',x:164,y:106,loot:{g:180,pot:1}}],
    spikes:[[75,75,0,3],[75,78,0,3],[75,100,0,3],[75,103,0,3],[103,75,0,3],[132,69,0,7],[132,60,0,7],[62,60,1,7],[62,111,1,7],[132,107,0,7]],haz:{c:'#ff7a2a',r:20},
    sun:[.42,.18,.08],sky:[.34,.16,.12],gnd:[.32,.12,.05],fog:'#3a1008',top:'#140404',liq:[2.6,.75,.10,.94],lamp:[1.7,.62,.18],mote:[255,150,60],bio:DESERT,
    pal:{9:['#4e3a38','#5a4440','#664e48'],11:['#3e3434','#48403e','#524a48'],8:['#231618','#2c1c1c','#362222'],1:['#5a1c0c','#6a2410','#7a2c12']}},
  crystal:{n:'The Crystal Deep',ruin:'The Bellmaker\u2019s Tomb',where:'in the snow to the north',lv:12,seed:404,boss:'heart',foes:['shard','shard','rime'],trap:24,
    text:'Your breath freezes on the stair. The dark below is full of small, cold lights.',
    rooms:[[88,128,5,5],[88,106,12,10],[62,106,7,6],[114,106,7,6],[88,78,12,8],[88,46,13,11],[54,48,8,7],[122,48,8,7],[88,16,12,10],[36,102,7,6],[140,102,7,6]],links:[[0,1],[1,2],[1,3],[1,4],[4,5],[5,6],[5,7],[5,8],[2,9],[3,10]],lair:8,hold:{6:'shard',7:'lancer'},gate2:[88,30],spikes:[[68,45,1,7],[108,45,1,7]],ice:[1,5],
    pools:[],gate:[88,62],beam:{x:78,y:84,d:0,to:[83,71]},
    ents:[{k:'prism',x:93,y:84,d:1},{k:'prism',x:93,y:75,d:0},{k:'prism',x:83,y:75,d:1},{k:'chest',x:58,y:106,loot:{ar:'prism',g:200}},{k:'chest',x:118,y:106,loot:{g:240,pot:3,eth:2}},{k:'chest',x:88,y:11,after:1,loot:{ch:'eye',g:340}},{k:'key',x:33,y:101,i:0},{k:'key',x:143,y:101,i:1},{k:'rest',x:88,y:47},{k:'chest',x:50,y:46,loot:{g:260,pot:1}},{k:'chest',x:126,y:46,loot:{g:240,eth:1}}],
    pillars:[[82,102],[94,102],[85,109],[92,111],[79,107],[98,107]],haz:{c:'#8fe8ff',r:18},
    sun:[.24,.36,.52],sky:[.26,.38,.58],gnd:[.12,.16,.26],fog:'#12284a',top:'#060e22',liq:[.05,.3,.5,.4],lamp:[.45,.95,1.4],mote:[200,240,255],bio:SNOW,
    pal:{9:['#56688a','#627698','#7084a6'],11:['#5c6e90','#687c9e','#768aac'],8:['#22304e','#2a3a5c','#34466a'],13:['#8fc4e0','#a4d6ee','#c0e8fa'],1:['#1c3a5a','#20426a','#244a74']}},
  sky:{n:'The Shattered Sky',ruin:'Lastlight Post',where:'in the far northern snow',lv:14,seed:505,boss:'herald',foes:['gale','gale','wisp'],trap:28,void:1,
    text:'A column of still air stands in the broken tower. Your cloak lifts. Then your boots do.',
    rooms:[[88,126,6,5],[72,112,6,5],[104,110,6,5],[60,92,7,6],[116,90,7,6],[88,96,7,6],[88,72,7,6],[88,42,13,11],[136,72,6,5],[40,74,6,5],[52,42,7,6],[124,42,7,6],[88,14,13,10],[30,104,7,6],[146,104,7,6]],lair:12,hold:{10:'gale',11:'lancer'},links:[[0,1],[0,2],[1,3],[2,4],[1,5],[2,5]],
    pools:[],pads:[[88,92,88,75],[88,77,88,99],[88,67,88,50,1],[88,52,88,70],[119,86,133,74],[137,75,117,92],[57,88,43,76],[39,77,59,94],[79,40,56,42],[48,42,81,45],[97,40,120,42],[128,42,95,45],[88,34,88,21,2],[93,20,88,38],[37,72,30,101],[26,104,42,72],[139,71,146,101],[150,104,133,72]],
    ents:[{k:'key',x:57,y:93,i:0},{k:'key',x:119,y:91,i:1},{k:'key',x:92,y:71,i:2},{k:'chest',x:136,y:69,loot:{w:'storm',g:300}},{k:'chest',x:40,y:71,loot:{g:380,pot:4,eth:3}},{k:'chest',x:88,y:9,after:1,loot:{ch:'feather',g:500}},{k:'key',x:32,y:106,i:3},{k:'key',x:144,y:106,i:4},{k:'rest',x:88,y:43},{k:'chest',x:52,y:39,loot:{g:320,pot:1}},{k:'chest',x:124,y:39,loot:{g:340,eth:1}}],
    haz:{c:'#ffe27a',r:19},
    sun:[1.25,.82,.62],sky:[.60,.50,.78],gnd:[.42,.28,.40],fog:'#f0a890',top:'#5a4aa8',liq:[0,0,0,0],lamp:[1.0,.8,.3],mote:[255,240,215],bio:GRASS,dark:.12,
    pal:{9:['#7ba864','#8ab870','#9ac67e'],11:['#b8a89c','#c6b6a8','#d2c4b6'],8:['#8a7484','#968092','#a48e9e'],0:['#8f6c78','#9c7886','#aa8694'],1:['#8f6c78','#9c7886','#aa8694']}}};
const ENTR={};for(const id in AREAS){const A=AREAS[id],r=RUINS.find(r=>r.name==A.ruin);A.id=id;if(r){ENTR[id]={x:r.x,y:r.y+1};obj[at(r.x,r.y+1)]=0;block[at(r.x,r.y+1)]=1}for(const k in A.pal)A.pal[k]=A.pal[k].map(hex)}
// ---------- scenery ----------
Object.assign(FLAT,{21:1,26:1,28:1,31:1});
const glowcap=(c,l,s,h)=>{const t=T();for(let i=0;i<3;i++){const a=i*2.1+s,r=i?.42:0,k=i?.5:1;t.add(Cyl(.7,7),'#e6dcf4',Math.cos(a)*r,0,Math.sin(a)*r,.14*k,h*k,.14*k,{rz:i?.15:0}).add(Cyl(.12,10),c,Math.cos(a)*r,h*k*.9,Math.sin(a)*r,.72*k,.42*k,.72*k,{glow:.5,vary:.1});for(let j=0;j<4;j++){const b=j*1.6+s;t.add(Ico(0),l,Math.cos(a)*r+Math.cos(b)*.42*k,h*k*.9+.17*k,Math.sin(a)*r+Math.sin(b)*.42*k,.09*k,.06*k,.09*k,{glow:1})}}return t};
const gems=(c,l,s,big)=>{const t=T();for(let i=0;i<(big?6:4);i++){const a=i*2.4+s,r=i?(big?.36:.22):0,h=(big?1.7:.4)*(i?.45+hash(i,s)*.4:1);t.add(Cyl(.75,5,1),c,Math.cos(a)*r,-.05,Math.sin(a)*r,(big?.2:.07),h*.75,(big?.2:.07),{rx:Math.sin(a)*(i?.4:0),rz:-Math.cos(a)*(i?.4:0),glow:.3,vary:.2}).add(Cyl(0,5,1),l,Math.cos(a)*r+(i?Math.cos(a)*h*.29:0),h*.68,Math.sin(a)*r+(i?Math.sin(a)*h*.29:0),(big?.16:.055),h*.34,(big?.16:.055),{glow:.5})}return t};
Object.assign(SCN,{
  20:[glowcap('#8a4ad8','#d8ffff',0,1.5),glowcap('#2f9ac0','#e8fff0',1,1.9),glowcap('#c04a9a','#ffe8ff',2,1.2)],
  21:[0,1].map(s=>{const t=T();for(let i=0;i<4;i++){const x=(hash(i,s,3)-.5)*.7,z=(hash(i,s,4)-.5)*.7;t.add(C8,'#d8ccec',x,0,z,.025,.14,.025).add(Cyl(.1,7),s?'#6fe8ff':'#c89aff',x,.12,z,.1,.09,.1,{glow:1})}return t}),
  22:[T().add(B,'#3c3a44',0,.06,0,.44,.12,.44).add(C8,'#4c4a56',0,.1,0,.07,.95,.07).add(Cyl(1.5,8),'#5a5864',0,1.02,0,.18,.14,.18).add(Cyl(0,7),'#ffb84a',0,1.13,0,.14,.38,.14,{glow:1}).add(Cyl(0,6),'#fff0b0',0,1.13,0,.07,.24,.07,{glow:1})],
  24:[0,1].map(s=>T().add(Cyl(.15,6,1),'#3a2a2c',0,-.15,0,.5,1.5+s*.5,.46,{vary:.25}).add(RK(s),'#4a3636',.35,.1,.2,.32,.34,.3,{vary:.2}).add(Ico(0,1),'#ff7a2a',.18,.42,.24,.07,.16,.05,{glow:1}).add(Ico(0,1),'#ff9a3a',-.2,.7,.2,.05,.13,.05,{glow:1})),
  25:[gems('#4a9ad0','#d4f6ff',0,1),gems('#7a7ae0','#e4e0ff',2,1),gems('#3ab4c8','#d8fff8',4,1)],
  26:[gems('#5aaade','#dcf8ff',1),gems('#8a8aea','#ece8ff',3)],
  27:[0,1].map(s=>T().add(B,'#cabcae',0,.12,0,.8,.24,.8).add(Cyl(.92,8),'#dccfc0',0,.24,0,.3,s?1.7:.8,.3).add(Tor(.2,10,4),'#e8b84a',0,.4,0,.31,.2,.31).add(R0(s),'#8ab870',.1,(s?1.95:1.05),0,.34,.12,.3)),
  28:[0,1].map(s=>{const t=T();for(let i=0;i<4;i++)t.add(C5,'#cfc8b4',(hash(i,s,5)-.5)*.5,.05,(hash(i,s,6)-.5)*.5,.035,.34,.035,{rz:1.5,ry:i*1.3});return t.add(S1,'#d8d0bc',.1,.12,.1,.13,.12,.12)}),
  29:[0,1].map(s=>T().add(B,'#4a3a34',0,.3,0,1,.1,.34).add(B,'#54443c',0,.55,-.16,1,.5,.08).add(B,'#3e302c',-.42,.15,0,.08,.3,.34).add(B,'#3e302c',.42,.15,0,.08,.3,.34).add(R0(s),'#3f7a62',.2,.4,.05,.24,.08,.16)),
  30:[0,1].map(s=>oak('#c86a9a','#ffc4dc',s+21)),
  31:[flower(['#fff0b0','#ffb0d0'],5),tuft('#7ba864','#b4dc8c',.3,8,71)]});
const DECOR={under:[20,20,21],choir:[10,29,28],ember:[24,24,28],crystal:[25,25,26],sky:[30,27,31]};
// ---------- objects ----------
const bellCol=['#e0503c','#f0b53c','#5cc46a','#4a9ae8'],BELLSZ=[1.25,1.08,.92,.78];
Object.assign(OBM,Object.fromEntries(Object.entries({
  door:(()=>{const t=T().add(B,'#6a6470',0,.1,0,1.5,.2,1).add(Tor(.16,18,6),'#8a8494',0,.95,0,.72,.72,.72,{rx:1.5708});for(let i=0;i<8;i++){const a=i*.785;t.add(Ico(0,1),'#c89aff',Math.cos(a)*.73,.95+Math.sin(a)*.73,.12,.07,.07,.05,{glow:1})}return t})(),
  swirl:T().add(Cyl(1,20),'#b08aff',0,0,-.03,.62,.04,.62,{rx:1.5708,glow:1}).add(Tor(.12,16,4),'#f0e4ff',0,0,.02,.36,.36,.36,{rx:1.5708,glow:1}).add(S1,'#ffffff',.2,.12,.04,.06,.06,.03,{glow:1}).add(S1,'#ffffff',-.28,-.1,.04,.05,.05,.03,{glow:1}),
  cap0:T().add(Cyl(.7,8),'#a89cb8',0,0,0,.22,.7,.22).add(Cyl(.12,12),'#4a3c5c',0,.62,0,.85,.5,.85,{vary:.1}),
  cap1:T().add(Cyl(.7,8),'#e8fff4',0,0,0,.22,.7,.22,{glow:.5}).add(Cyl(.12,12),'#4affd0',0,.62,0,.85,.5,.85,{glow:1}).add(S1,'#ffffff',.4,.86,.2,.1,.06,.1,{glow:1}).add(S1,'#ffffff',-.3,.9,.3,.08,.05,.08,{glow:1}),
  frame:T().add(B,'#4a4048',0,.06,0,1.1,.12,.6).add(C8,'#6b5a50',-.45,.1,0,.06,1.6,.06).add(C8,'#6b5a50',.45,.1,0,.06,1.6,.06).add(B,'#5a4a42',0,1.7,0,1.12,.12,.14),
  base:T().add(B,'#4e4a54',0,.12,0,.8,.24,.6).add(Tor(.2,10,4),'#e0a83a',0,.26,0,.2,.16,.2),rod:T().add(C8,'#8a8490',0,0,0,.05,.8,.05).add(S1,'#ff6a3a',0,.84,0,.13,.13,.13,{glow:1}),
  plinth:T().add(B,'#5a6a88',0,.14,0,.8,.28,.8).add(Cyl(.8,6),'#6a7c9c',0,.28,0,.3,.36,.3),
  prism:T().add({v:[[-.3,0,-.34],[-.3,0,.34],[.48,0,0],[-.3,.5,-.34],[.48,.5,0],[-.3,.5,.34],[-.3,0,.34],[.48,0,0],[.48,.5,0],[-.3,0,.34],[.48,.5,0],[-.3,.5,.34],[-.3,0,-.34],[.48,0,0],[.48,.5,0],[-.3,0,-.34],[.48,.5,0],[-.3,.5,-.34],[-.3,0,-.34],[-.3,0,.34],[-.3,.5,.34],[-.3,0,-.34],[-.3,.5,.34],[-.3,.5,-.34]],flat:1,c:[0,.25,0]},'#b4ecff',0,.66,0,1,1,1,{glow:.5}),
  beam:T().add(B,'#e8ffff',0,0,0,1,.07,.07,{glow:1}),eye0:T().add(Tor(.25,12,5),'#5a6a88',0,1.1,0,.36,.36,.36,{rx:1.5708}).add(S1,'#33435f',0,1.1,0,.24),eye1:T().add(Tor(.25,12,5),'#d4f6ff',0,1.1,0,.36,.36,.36,{rx:1.5708,glow:1}).add(S1,'#ffffff',0,1.1,0,.24,.24,.24,{glow:1}),
  key:T().add(Tor(.25,12,5),'#ffd84a',0,.16,0,.2,.2,.2,{rx:1.5708,glow:1}).add(B,'#ffd84a',0,-.18,0,.08,.42,.08,{glow:1}).add(B,'#ffd84a',.1,-.32,0,.16,.07,.07,{glow:1}).add(B,'#ffd84a',.1,-.2,0,.12,.06,.07,{glow:1}),
  bars:T().add(B,'#4a4450',0,1.5,0,1.02,.16,.24).add(B,'#4a4450',0,.5,0,1.02,.1,.16).add(Cyl(.0,5),'#7a7484',-.33,.1,0,.08,2,.08).add(Cyl(.0,5),'#7a7484',0,.1,0,.08,2.1,.08).add(Cyl(.0,5),'#7a7484',.33,.1,0,.08,2,.08).add(Ico(0,1),'#c89aff',0,1.5,.14,.12,.12,.06,{glow:1}),
  spikes:(()=>{const t=T();for(const x of[-.28,0,.28])for(const z of[-.28,0,.28])t.add(Cyl(0,5,1),'#c4ccd8',x,0,z,.08,.72,.08);return t})(),holes:T().add(B,'#2a2830',0,.02,0,.92,.04,.92),
  pad:T().add(Cyl(1,14),'#d8c8a8',0,.0,0,.8,.1,.8).add(Tor(.08,18,4),'#ffe27a',0,.12,0,.62,.4,.62,{glow:1}).add(Cyl(0,4,1,.7854),'#fff6c8',0,.1,0,.2,.3,.2,{glow:1}),
  pad0:T().add(Cyl(1,14),'#8a8078',0,.0,0,.8,.1,.8).add(Tor(.08,18,4),'#6a6470',0,.12,0,.62,.4,.62)}).map(([k,t])=>[k,mesh(t)])));
for(let i=0;i<4;i++)OBM['chime'+i]=bellT(bellCol[i],bellCol[i]).add(Tor(.06,12,4),'#fff0c0',0,-1.36,0,.92,.92,.92,{glow:.5}).mesh();
// ---------- monster models ----------
Object.assign(MHGT,{shroom:1.3,monk:2,imp:1.4,shard:1.4,gale:1.6,morel:4.2,abbot:4.2,cinder:4,heart:4,herald:4});
const capR=(c,l,s,h,big)=>()=>{const b=eyes(T().add(Cyl(.8,10),'#f0e6d4',0,0,0,.3,.55,.3).add(B,LINE,.29,.2,0,.03,.03,.1),.27,.34,.12,.055),cp=T().add(Cyl(.15,12),c,0,0,0,.62,.46,.62,{vary:.08}).add(Cyl(1.3,12),'#e8d8f0',0,-.06,0,.46,.08,.46);for(let i=0;i<8;i++){const a=i*2.4,r=.18+i%3*.12;cp.add(Ico(0),l,Math.cos(a)*r,.4-r*.62,Math.sin(a)*r,.08,.05,.08,{glow:1})}
  if(big)for(let i=0;i<9;i++){const a=i*.698;b.add(C5,'#d8c8b8',Math.cos(a)*.3,-.02,Math.sin(a)*.3,.08,.2,.08).add(Cyl(.12,7),i%2?'#8a4ad8':'#d05aa8',Math.cos(a)*.52,.14,Math.sin(a)*.52,.13,.1,.13,{glow:.5})}
  return{s,h,parts:{body:[mesh(b),0,0,0],cap:[mesh(cp),0,.52,0,'body']},pose:(f,t,r,w)=>{const q=Math.sin(f.a*(big?2.5:6)),k=w?.72:1+q*.09;return{body:[0,0,0,0,!big&&q>0?q*.3*r:0,0,1/Math.sqrt(k),k,1/Math.sqrt(k)],cap:[Math.sin(t*2)*.06,0,w?.25:Math.sin(t*2.6)*.07]}}}};
const monkR=(c,d,s,h,big)=>()=>{const b=T().add(Cyl(.42,10),c,0,-.55,0,.44,1.05,.4,{vary:.06}).add(S1,d,0,.42,0,.28,.16,.32).add(B,'#c8b070',.24,.1,0,.05,.5,.08),hd=T().add(S2,c,-.04,.16,0,.27,.3,.26).add(S1,'#0c1a1c',.1,.13,0,.19,.21,.18);eyes(hd,.26,.15,.07,.04,'#8affda',1);if(big)hd.add(Cyl(.3,4,1,.7854),'#d8c48a',-.03,.36,0,.24,.5,.2).add(B,'#7ff0c8',.16,.56,0,.04,.26,.06,{glow:1}).add(B,'#7ff0c8',.16,.6,0,.04,.06,.18,{glow:1});
  const a=mesh(T().add(Cyl(1.5,7),c,0,-.42,0,.09,.45,.09).add(S1,'#9ac0b4',0,-.46,0,.08)),p={body:[mesh(b),0,.75,0],head:[mesh(hd),0,.5,0,'body'],armR:[a,.05,.36,.3,'body'],armL:[a,.05,.36,-.3,'body']};if(big)p.staff=[mesh(T().add(C8,'#6b5030',0,-.9,0,.045,2,.045).add(Tor(.16,12,5),'#d8c48a',0,1.2,0,.2,.2,.2,{rx:1.5708}).add(S1,'#7ff0c8',0,1.2,0,.12,.12,.12,{glow:1})),0,-.42,0,'armR'];
  return{s,h,parts:p,pose:(f,t,r,w)=>({body:[0,Math.sin(t)*.06,-.08*r,0,Math.sin(t*2)*.07],head:[0,Math.sin(t*1.3)*.15,0],armR:[0,0,w?2.4:.7+Math.sin(t*2)*.1],armL:[0,0,w?2.4:.6-Math.sin(t*2)*.1],staff:[0,0,w?-2.2:-.6]})}};
Object.assign(RIG,{shroom:capR('#a04ad0','#ffe8ff',1.1,1.1),morel:capR('#7a3ab8','#9affe8',3.3,4,1),monk:monkR('#2c5a5c','#3e7472',1.15,1.7),abbot:monkR('#1e4650','#8a7440',2.3,4,1),
  imp:()=>{const c='#3a2624',b=T().add(S2,c,0,.12,0,.26,.3,.24).add(Ico(0,1),'#ff8a2a',.2,.12,0,.1,.16,.12,{glow:1}),h=eyes(T().add(S2,c,0,.14,0,.24,.21,.23).add(K6,'#ffb04a',.02,.28,.14,.06,.26,.06,{rx:.4,glow:.5}).add(K6,'#ffb04a',.02,.28,-.14,.06,.26,.06,{rx:-.4,glow:.5}).add(B,'#ffb04a',.22,.04,0,.05,.04,.18,{glow:1}),.2,.17,.09,.05,'#ffe07a',1),a=mesh(T().add(C5,c,0,-.3,0,.06,.32,.06).add(S1,'#ff7a2a',0,-.32,0,.09,.08,.09,{glow:1})),l=mesh(T().add(C5,c,0,-.26,0,.07,.28,.07).add(S1,c,.05,-.25,0,.11,.05,.08)),tl=mesh(T().add(Cyl(.2,5),c,0,0,0,.05,.5,.05,{rz:1.9}).add(Cyl(0,5),'#ff8a2a',-.46,-.16,0,.08,.2,.08,{rz:1.5,glow:1}));
    return{s:1.2,h:1.2,parts:{body:[mesh(b),0,.32,0],head:[mesh(h),0,.38,0,'body'],armR:[a,0,.3,.24,'body'],armL:[a,0,.3,-.24,'body'],tail:[tl,-.18,.02,0,'body'],legR:[l,0,.27,.11],legL:[l,0,.27,-.11]},pose:(f,t,r,w)=>{const s=r*sw(t,.7);return{body:[0,0,w?.25:-.12*r],armR:[0,0,w?2.6:-s+.3],armL:[0,0,w?2.6:s+.3],tail:[0,Math.sin(t*5)*.4,0],legR:[0,0,s],legL:[0,0,-s]}}}},
  cinder:()=>{const c='#38282a',b=T().add(R0(3),c,0,.4,0,.62,.55,.7,{top:'#5a4040',vary:.12}).add(S2,'#ff7a1e',.24,.34,0,.42,.38,.46,{glow:1});for(let i=0;i<7;i++)b.add(K6,i%2?'#4a3434':'#ff9a3a',-.35+i*.06,.75,(i-3)*.16,.1,.5-Math.abs(i-3)*.07,.1,{rz:.5,glow:i%2?0:1});for(let i=0;i<6;i++)b.add(RK(i),'#4a3636',.42,.1+i%3*.22,(i-2.5)*.2,.13,.13,.13);
    const h=eyes(T().add(R0(5),c,.05,.2,0,.4,.28,.38,{top:'#5a4040'}).add(K6,'#d8b48a',0,.36,.3,.1,.55,.1,{rx:.7}).add(K6,'#d8b48a',0,.36,-.3,.1,.55,.1,{rx:-.7}),.36,.26,.17,.07,'#fff0a0',1),j=T().add(R0(6),'#2c1e20',.1,-.06,0,.38,.13,.34).add(B,'#ff8a2a',.12,.05,0,.5,.06,.42,{glow:1});for(let i=0;i<5;i++)j.add(K6,'#e8d8b8',.42,.02,(i-2)*.13,.045,.16,.045);
    const a=mesh(T().add(R0(1),c,0,-.12,0,.24,.3,.24).add(R0(2),'#4a3434',.05,-.58,0,.3,.32,.3,{top:'#5a4040'}).add(Ico(0,1),'#ff8a2a',.2,-.36,0,.08,.14,.08,{glow:1})),l=mesh(T().add(R0(4),c,0,-.2,0,.25,.32,.26));
    return{s:2.05,h:3.6,parts:{body:[mesh(b),0,.4,0],head:[mesh(h),.36,.82,0,'body'],jaw:[mesh(j),.08,0,0,'head'],armR:[a,.1,.66,.74,'body'],armL:[a,.1,.66,-.74,'body'],legR:[l,0,.46,.28],legL:[l,0,.46,-.28]},pose:(f,t,r,w)=>{const s=r*Math.sin(t*5)*.4;return{body:[s*.15,0,w?.25:-.06,0,Math.sin(t*2)*.02],jaw:[0,0,w?-.55:-.12-Math.abs(Math.sin(t*1.5))*.12],armR:[0,0,w?2.6:.25-s],armL:[0,0,w?2.6:.25+s],legR:[0,0,s],legL:[0,0,-s]}}}},
  shard:()=>{const b=eyes(T().add(Ico(0,1),'#4a9ad0',0,.42,0,.34,.32,.34,{top:'#c8f2ff'}).add(Ico(0,1),'#e8ffff',.1,.44,0,.2,.2,.24,{glow:1}),.33,.46,.1,.05,'#1a2a6a',1);for(let i=0;i<6;i++){const a=i*1.05;b.add(K6,i%2?'#a8e4ff':'#7a8ae8',Math.cos(a)*.14-.08,.6,Math.sin(a)*.16,.09,.42,.09,{rx:Math.sin(a)*.7,rz:-Math.cos(a)*.7+.2,glow:.4})}const l=mesh(T().add(Cyl(.0,4,1),'#6ab4e0',0,0,0,.07,.62,.07,{rx:2.35}).add(Ico(0,1),'#a8e4ff',0,0,0,.09)),p={body:[mesh(b),0,0,0]};for(let i=0;i<6;i++)p['l'+i]=[l,(i%3-1)*.2,.44,i<3?.24:-.24,'body'];
    return{s:1.3,h:1.3,parts:p,pose:(f,t,r,w)=>{const o={body:[0,0,w?.35:0,0,Math.sin(t*3)*.03]};for(let i=0;i<6;i++)o['l'+i]=[i<3?0:0,(i<3?0:3.1416)+(i%3-1)*(i<3?-.4:.4)+Math.sin(t*12+i*2)*.35*r,0];return o}}},
  heart:()=>{const c=T().add(Ico(1,1),'#5ab4f0',0,0,0,.56,.78,.56,{top:'#e4fbff',glow:.4}).add(S2,'#ffffff',.2,.02,0,.42,.34,.4,{glow:1}).add(S1,'#2a3a9a',.55,.02,0,.1,.2,.14,{glow:1}),o=T(),q=T().add(Tor(.05,24,4),'#a8e4ff',0,0,0,1.15,1.15,1.15,{glow:1});for(let i=0;i<7;i++){const a=i/7*6.283;o.add(Ico(0,1),i%2?'#a48aff':'#8fe8ff',Math.cos(a)*1.05,Math.sin(a*2)*.12,Math.sin(a)*1.05,.13,.4,.13,{glow:.5})}
    return{s:1.75,h:3.6,parts:{core:[mesh(c),0,1.05,0],orb:[mesh(o),0,1.05,0],ring:[mesh(q),0,1.05,0]},pose:(f,t,r,w)=>{const k=w?1.18:1+Math.sin(t*3)*.03;return{core:[0,0,Math.sin(t)*.08,0,Math.sin(t*1.6)*.1,0,k],orb:[.2,t*(w?5:1.5),0],ring:[Math.sin(t*.8)*.7,t*.7,.4]}}}},
  gale:()=>birdR('#8aa8d8','#e8f2ff','#ffd84a',1.25,1.1),herald:()=>birdR('#4a4a7a','#d8d0f4','#ffe27a',3.1,3.4,1)});
function birdR(c,l,g,s,h,big){const b=T().add(S2,c,0,0,0,.42,.24,.24,{top:l}).add(S1,l,.12,-.08,0,.3,.17,.19).add(K6,c,-.32,.02,0,.16,.5,.08,{rz:1.75}).add(K6,l,-.32,0,.1,.1,.42,.06,{rz:1.7,rx:.3}).add(K6,l,-.32,0,-.1,.1,.42,.06,{rz:1.7,rx:-.3});if(big)for(let i=0;i<7;i++)b.add(R0(i),i%2?'#6a6a9a':'#8a86b8',Math.cos(i*.9)*.3-.05,.12+i%2*.06,Math.sin(i*.9)*.2,.2,.13,.18);
  const hd=eyes(T().add(S2,c,0,.05,0,.18,.17,.16,{top:l}).add(Cyl(0,6),g,.12,.03,0,.08,.26,.08,{rz:-1.65}),.11,.08,.09,.035,big?'#ffffff':LINE,big?1:0);for(let i=0;i<(big?5:2);i++)hd.add(K6,g,-.06-i*.03,.16,(i-(big?2:.5))*.07,.04,big?.36:.2,.04,{rz:.7,glow:1});
  const w=m=>{const t=T();for(let i=0;i<5;i++)t.add(B,i%2?l:c,-.06-i*.02,.01*i,m*(.18+i*.17),.38-i*.045,.045,.2,{ry:m*i*.09}).add(B,i==4?g:l,-.26-i*.03,0,m*(.2+i*.18),.2,.03,.1,{ry:m*(.2+i*.1),glow:i==4&&big?1:0});return mesh(t)};
  return{s,h,parts:{body:[mesh(b),0,.75,0],head:[mesh(hd),.42,.1,0,'body'],wR:[w(1),.05,.08,.14,'body'],wL:[w(-1),.05,.08,-.14,'body']},pose:(f,t,r,wd)=>{const q=Math.sin(t*(big?5:9))*(wd?.2:.55)+(wd?.9:.1);return{body:[0,0,wd?.4:f.st=='hit'?-.4:0,0,-Math.sin(t*(big?5:9))*.07],head:[0,Math.sin(t)*.2,0],wR:[-q,0,0],wL:[q,0,0]}}}}
// ---------- building an area ----------
function buildArea(A){const n=N*N,t=new Uint8Array(n).fill(A.void?DEEP:ROCK),o=new Uint8Array(n),keep=new Uint8Array(n),room=new Uint8Array(n),fl=A.hall?STONES:ROAD,r=A.rooms;
  const each=(x0,y0,x1,y1,f)=>{for(let y=Math.round(y0);y<=y1;y++)for(let x=Math.round(x0);x<=x1;x++)if(x>2&&y>2&&x<N-3&&y<N-3)f(at(x,y),x,y)};
  const link=(a,b)=>{const w=A.void?1:A.hall?1:1.6;if(A.hall||A.void){const go=(x0,y0,x1,y1)=>each(Math.min(x0,x1)-w,Math.min(y0,y1)-w,Math.max(x0,x1)+w,Math.max(y0,y1)+w,i=>{if(A.void){if(t[i]==DEEP)t[i]=BRIDGE}else t[i]=fl;keep[i]=1});go(a[0],a[1],b[0],a[1]);go(b[0],a[1],b[0],b[1])}
    else{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=0;k<=d;k+=.5){const q=k/d,s=Math.sin(q*3.1416)*(hash(a[0],b[1],A.seed)-.5)*4,x=a[0]+(b[0]-a[0])*q+(b[1]-a[1])/d*s,y=a[1]+(b[1]-a[1])*q-(b[0]-a[0])/d*s;each(x-3,y-3,x+3,y+3,(i,X,Y)=>{const e=Math.hypot(X-x,Y-y);if(e<=w+.4)t[i]=fl;if(e<=1.2)keep[i]=1})}}};
  const fill=()=>r.forEach(([x,y,w,h],k)=>each(x-w-2,y-h-2,x+w+2,y+h+2,(i,X,Y)=>{const u=(X-x)/w,v=(Y-y)/h;if(A.hall?Math.abs(u)<=1&&Math.abs(v)<=1:u*u+v*v<1+(fbm(X/4,Y/4,A.seed)-.5)*.6){t[i]=A.ice?.includes(k)&&u*u+v*v<.8?ICE:fl;room[i]=k+1}}));
  if(A.void){fill();A.links.forEach(([a,b])=>link(r[a],r[b]))}else{A.links.forEach(([a,b])=>link(r[a],r[b]));fill()}
  // a paved circle where each guardian waits
  const br=r[A.lair];A.bx=br[0];A.by=br[1];each(br[0]-4,br[1]-4,br[0]+4,br[1]+4,(i,X,Y)=>{if(Math.hypot(X-br[0],Y-br[1])<4.2)t[i]=STONES});
  each(r[0][0]-2,r[0][1]-2,r[0][0]+2,r[0][1]+2,(i,X,Y)=>{if(Math.hypot(X-r[0][0],Y-r[0][1])<2.4)t[i]=STONES});
  if(A.beam)for(const[x0,y0,x1,y1]of[[78,84,93,84],[93,75,93,84],[83,75,93,75],[83,70,83,75]])each(x0-1,y0-1,x1+1,y1+1,i=>{t[i]=fl;keep[i]=1});
  for(const[x,y,w,h]of A.pools)each(x-w-1,y-h-1,x+w+1,y+h+1,(i,X,Y)=>{const u=(X-x)/w,v=(Y-y)/h;if((A.hall?Math.abs(u)<=1&&Math.abs(v)<=1:u*u+v*v<=1.05)&&t[i]!=ROCK)t[i]=SHAL});
  const E=A.ents;E.unshift({k:'exit',x:r[0][0],y:r[0][1]+(A.rooms[0][3]-2)});for(const e of E)each(e.x-1,e.y-1,e.x+1,e.y+1,i=>{if(t[i]!=fl&&t[i]!=STONES)t[i]=fl;keep[i]=1});
  for(const p of A.pads||[])E.push({k:'pad',x:p[0],y:p[1],to:[p[2],p[3]],locked:p[4]});for(const p of A.pads||[])for(const[x,y]of[[p[0],p[1]],[p[2],p[3]]])each(x-1,y-1,x+1,y+1,i=>{if(t[i]==DEEP)t[i]=fl;keep[i]=1});
  for(const[x,y,v,w]of A.spikes||[])for(let k=-1;k<w-1;k++)if(t[at(x+(v?0:k),y+(v?k:0))]!=ROCK)E.push({k:'spike',x:x+(v?0:k),y:y+(v?k:0),p:(x+y)%6*.43});
  A.spikes&&E.forEach(e=>e.k=='spike'&&(keep[at(e.x,e.y)]=1));
  // scenery and lamps along the edges
  const wall=i=>t[i]==ROCK||t[i]==DEEP,D=DECOR[A.id];A.lamps=[];
  r.forEach(([x,y,w,h],k)=>{for(const[a,b]of[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]]){const X=Math.round(x+a*w),Y=Math.round(y+b*h),i=at(X,Y);if(keep[i]||t[i]<3||wall(i)||(k&&w<8&&a*b<0))continue;o[i]=A.id=='under'?20:A.id=='crystal'?25:22;A.lamps.push([X,Y])}});
  for(const[x,y]of A.pillars||[])if(!keep[at(x,y)])o[at(x,y)]=25;
  each(4,4,N-5,N-5,(i,x,y)=>{if(!room[i]||keep[i]||o[i]||t[i]<3||wall(i)||t[i]==ICE||t[i]==STONES&&!A.hall)return;let e=0;for(const d of[1,-1,N,-N])if(wall(i+d))e++;const h=hash(x,y,A.seed);if(e&&h<.26)o[i]=D[h*50%1<.6?0:1];else if(h>(A.hall?.96:.92))o[i]=D[2]});
  A.T=t;A.O=o;A.floor=fl;const mk=cv(N,N),x=mk.getContext('2d'),im=x.createImageData(N,N);for(let i=0;i<n;i++){const c=t[i]==ROCK||t[i]==DEEP?[14,20,30]:t[i]==BRIDGE?[150,110,70]:t[i]==SHAL?A.liq.slice(0,3).map(v=>Math.min(255,60+v*150)):(A.pal[t[i]]||A.pal[9])[2].map(v=>Math.min(235,v*1.25));im.data.set([...c,255],i*4)}x.putImageData(im,0,0);A.map=mk}
// Heights: walls stand over the floor, liquid lies below it, and the sky drops away
function areaHeights(A){const th=new Float32Array(N*N),isW=i=>tile[i]<2||tile[i]==BRIDGE,low=A.void?-15:-.55;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=at(x,y),t=tile[i];th[i]=isW(i)?low:t==ROCK?1.25+(A.hall?.1:fbm(x/4,y/4,A.seed+9)*.9):.3+(A.hall||t==STONES||t==ICE?0:fbm(x/6,y/6,A.seed+5)*.3-.1);const s=i*4;SHORE[s]=isW(i)?70:0;SHORE[s+1]=0}
  for(let j=0;j<M2;j++)for(let i=0;i<M2;i++){let l=0,ln=0,r=0,rn=0,w=0,wn=0;for(let y=(j-1)>>1;y<=j>>1;y++)for(let x=(i-1)>>1;x<=i>>1;x++){if((j&1)&&y!=j>>1||(i&1)&&x!=i>>1||!inb(x,y))continue;const k=at(x,y);if(isW(k)){w+=th[k];wn++}else if(tile[k]==ROCK){r+=th[k];rn++}else{l+=th[k];ln++}}VH[j*M2+i]=ln?(wn&&!A.void?-.03:l/ln):rn?r/rn:wn?w/wn:1}}
let OW=null,area=null;
const st=()=>S.areas[area.id]||(S.areas[area.id]={f:[]});
// Put the area's current state into the grids: opened gates, cooled lava
function applyArea(){const A=area,s=st();tile.set(A.T);obj.set(A.O);bio.fill(A.bio);(A.bands||[]).forEach(([x0,y0,x1,y1],k)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=at(x,y);if(tile[i]==ROCK)continue;tile[i]=s.f[k]?STONES:SHAL;obj[i]=0}});
  for(let i=0;i<N*N;i++)block[i]=tile[i]<2||tile[i]==ROCK||(obj[i]&&!FLAT[obj[i]])?1:0;
  for(const e of A.ents)if(['chest','lever','bell','prism','cap','tablet','exit','rest','toll'].includes(e.k)&&(!e.after||s.done))block[at(e.x,e.y)]=1;
  if(A.beam)block[at(A.beam.x,A.beam.y)]=1;
  A.bars=[];for(const g of[!s.open&&A.gate,!s.open2&&A.gate2])if(g){const[x,y]=g;for(let k=-7;k<=7;k++){const i=at(x+k,y);if(tile[i]!=ROCK&&!block[i])A.bars.push([x+k,y]);if(tile[i]!=ROCK)block[i]=1}}
  areaHeights(A);freshGround()}
function loadArea(id){grabAll();const A=AREAS[id];if(!OW)OW=[tile,bio,obj,block,VH,SHORE].map(a=>a.slice());if(!A.T)buildArea(A);area=A;applyArea();A.woke=[1];A.t=0;A.hz=5;A.step=0;A.seq=[0,1,2,3].sort(()=>R()-.5);A.seq.push(A.seq[1],A.seq[0]);A.seen??=new Uint8Array(N*N);A.ents.forEach(e=>{e.glow=0;if(e.k=='prism')e.dir=st().open?[3,2,3][A.ents.filter(q=>q.k=='prism').indexOf(e)]:e.d});
  foes=[];shots=[];zones=[];boss=null;$('boss').hidden=true;const r=A.rooms[0],q=st().rest&&A.ents.find(e=>e.k=='rest');Object.assign(pl,{x:(q?q.x:r[0])*16+8,y:q?q.y*16+30:(r[1]-.5)*16,kx:0,ky:0,gh:null,leap:null,dash:0,ix:0,iy:0});face(0,-1);cam.x=pl.x;cam.y=pl.y;draw.jump=1;fogC=lin(A.fog);topC=lin(A.top);place='';training=null}
function leaveArea(){if(!area)return;grabAll();const e=ENTR[area.id];area=null;[tile,bio,obj,block,VH,SHORE].forEach((a,i)=>a.set(OW[i]));freshGround();foes=[];shots=[];zones=[];boss=null;focus=null;$('boss').hidden=true;Object.assign(pl,{x:e.x*16+8,y:e.y*16+26,kx:0,ky:0,gh:null,leap:null,dash:0});face(0,1);cam.x=pl.x;cam.y=pl.y;draw.jump=1;place=''}
async function crossOver(f,msg){busy=true;letGo();$('fade').style.opacity=1;sfx('dash');await wait(400);f();busy=false;$('fade').style.opacity=0;hud();if(msg)toast(msg);save()}
async function enterArea(id){const A=AREAS[id],done=S.areas[id]?.done;const c=await choose({name:A.n,pic:'door'},A.text+(done?' Its guardian is gone.':` It suits level ${lvA(A)}, and you are level ${S.lvl}.`),['Go in','Not now']);if(c==0)await crossOver(()=>loadArea(id),done?'':'Find what lies at the end')}
// ---------- what happens inside ----------
const flags=()=>st().f.filter(Boolean).length;
const areaTask=()=>{const A=area,s=st(),n=flags();if(s.done)return S.chests.includes(A.id+A.ents.findIndex(e=>e.after))?'Finished. Leave by either doorway.':'Open the guardian\u2019s chest.';if(boss)return'Defeat '+boss.d.n+'.';if(s.open2)return'The seal is broken. Face '+BOSSES[A.boss].n.replace(/^The /,'the ')+'.';if(s.open)return`Beat the two champions to break the seal: ${heldN()} of 2.`;
  return{under:`Wake the sleeping glowcaps: ${n} of 6.`,choir:n<2?`Find the torn hymn pages: ${n} of 2.`:'Read the tablet, then ring the bells in the same order.',ember:`Pull the levers to cool the lava: ${n} of 4.`,crystal:n<2?`Find the lost lenses: ${n} of 2.`:'Turn the prisms until the light reaches the eye by the gate.',sky:`Find the storm keys: ${n} of 5.`,hush:`Ring the silent bells: ${n} of 4.`}[A.id]};
// Two champions hold a seal beyond the first gate. Beating both opens the guardian's lair
const heldN=()=>Object.keys(st().held||{}).length;
function holdStep(){const A=area,s=st();if(boss||pl.dead)return;for(const k in A.hold){if(s.held?.[k]||foes.some(f=>f.keep==k))continue;const[x,y,w,h]=A.rooms[k];if(Math.hypot(pl.x/16-x,pl.y/16-y)>Math.max(w,h)+6)continue;for(let q=0;q<80;q++){const e=.15+q/160,X=(x+rnd(-e,e)*w)*16,Y=(y+rnd(-e,e)*h)*16;if(!free(X,Y,8)||Math.hypot(X-pl.x,Y-pl.y)<60)continue;spawn(A.hold[k],X,Y);const f=foes[foes.length-1];crown(f);f.keep=k;break}}}
function champDown(f){if(!area)return;const s=st();(s.held=s.held||{})[f.keep]=1;if(heldN()<Object.keys(area.hold).length){toast('One champion down. One more holds the seal');hud();save();return}s.open2=1;sfx('win');toast('The seal breaks. The guardian is waiting');if(!calm)shake=5;applyArea();hud();save()}
async function restAt(){const s=st(),A=area,nw=!s.rest;s.rest=1;S.hp=maxHp();S.mp=maxMp();sfx('quest');parts.push({x:pl.x,y:pl.y,ring:50,t:.6,c:'#7ff0dc'});hud();save();if(nw)return tell({name:'Waystone',pic:'stone'},'You are healed. If you fall or leave, you will start again from here.');if(await choose({name:'Waystone',pic:'stone'},'You are healed.',['Stay','Leave '+A.n])==1)crossOver(leaveArea)}
function openWay(msg){const s=st();s.open=1;sfx('win');toast(msg);if(!calm)shake=5;applyArea();hud();save()}
function touch(e){const A=area,s=st();if(e.k=='cap'){const i=A.ents.filter(q=>q.k=='cap').indexOf(e);if(s.f[i])return;s.f[i]=1;sfx('quest');puff(e.x*16+8,e.y*16+8,24,['#4affd0','#fff'],80,40);parts.push({x:e.x*16+8,y:e.y*16+8,ring:40,t:.5,c:'#4affd0'});if(flags()==6)openWay('The roots draw back. The way is open');else{toast(`Glowcaps awake: ${flags()} of 6`);hud();save()}}
  if(e.k=='toll'){if(s.f[e.i])return;s.f[e.i]=1;e.glow=2;chime(e.i);sfx('bell');parts.push({x:e.x*16+8,y:e.y*16+8,ring:60,t:.6,c:'#ffe27a'});if(flags()==4)openWay('All four bells are ringing. The gate shakes open');else{toast(`Bells ringing: ${flags()} of 4. Something heard that`);for(const q of[-1,1]){const x=pl.x+q*70,y=pl.y+rnd(-20,40);if(free(x,y,7)){spawn('hush',x,y);const f=foes[foes.length-1];f.sum=1;f.st='chase'}}hud();save()}}
  if(e.k=='key'){if(s.f[e.i])return;s.f[e.i]=1;sfx('coin');puff(e.x*16+8,e.y*16+8,20,['#ffe27a','#fff'],70,40);const n=flags();if(A.id=='sky'&&n==5)openWay('Five keys. A new wind begins to blow');else{toast(A.id=='sky'?`Storm keys: ${n} of 5`:A.id=='choir'?n<2?'Hymn pages: 1 of 2':'Both pages found. Now the tablet can be read':n<2?'Lenses: 1 of 2':'Both lenses found. Now the prisms will turn');hud();save()}}
  if(e.k=='lever'){if(s.f[e.i])return;s.f[e.i]=1;sfx('boom');if(flags()==4)openWay('The last of the lava turns to stone');else{toast('Somewhere, lava turns to stone');if(!calm)shake=5;applyArea();hud();save()}}
  if(e.k=='prism'){if(s.open)return;if(flags()<2)return toast(`The prism is empty. Lenses found: ${flags()} of 2`);e.dir=(e.dir+1)%4;sfx('tap');if(beamPath().hit)openWay('The eye fills with light. The gate opens')}
  if(e.k=='bell'){if(e.glow>.35||A.play)return;e.glow=.6;chime(e.i);if(s.open)return;if(flags()<2)return toast('Nothing happens. Read the tablet first');if(A.seq[A.step]==e.i){if(++A.step==A.seq.length)openWay('The gate answers the bells')}else{A.step=0;toast('Wrong bell. Something stirs');const x=pl.x+rnd(-50,50),y=pl.y+50;for(let k=0;k<20;k++){const X=pl.x+rnd(-70,70),Y=pl.y+rnd(-60,60);if(free(X,Y,7)&&Math.hypot(X-pl.x,Y-pl.y)>35){spawn('monk',X,Y);puff(X,Y,14,['#7ff0c8','#fff'],50);break}}}}}
const chime=i=>{if(opt.sfx){tone([262,330,392,523][i],0,1.4,'sine',.24);tone([524,660,784,1046][i],0,.7,'triangle',.07)}};
async function listen(){const A=area;if(A.play)return;if(st().open){await tell({name:'The tablet',pic:'stone'},'The words have faded. The gate is already open.');return}if(flags()<2){await tell({name:'The tablet',pic:'stone'},'Half the hymn is torn away. Two pages are missing, one down each side passage.');return}await tell({name:'The tablet',pic:'stone'},'\u201cSing it back to us.\u201d Watch the bells, then ring them in the same order.');A.play=1;A.step=0;for(const i of A.seq){await wait(650);if(area!=A){A.play=0;return}const e=A.ents.find(e=>e.k=='bell'&&e.i==i);e.glow=.6;chime(i)}await wait(500);A.play=0}
// The beam: straight lines from prism to prism. Directions are 0 east, 1 south, 2 west, 3 north
const DX=[1,0,-1,0],DY=[0,1,0,-1];
function beamPath(){const b=area.beam,seg=[];let x=b.x,y=b.y,d=b.d,sx=x,sy=y;for(let n=0;n<90;n++){x+=DX[d];y+=DY[d];if(x==b.to[0]&&y<=b.to[1]+1){seg.push([sx,sy,x,y]);return{seg,hit:1}}const p=area.ents.find(e=>e.k=='prism'&&e.x==x&&e.y==y);if(p||area.T[at(x,y)]==ROCK){seg.push([sx,sy,x,y]);if(!p||seg.length>8)break;sx=x;sy=y;d=p.dir}}return{seg}}
function areaFocus(t){const A=area,s=st();A.ents.forEach((e,i)=>{const x=e.x*16+8,y=e.y*16+10;if(e.k=='exit')t(x,y,'Leave '+A.n,()=>crossOver(leaveArea));if(e.k=='chest'&&(!e.after||s.done)&&!S.chests.includes(A.id+i))t(x,y,'Open chest',()=>openChest(e,A.id+i));
    if(e.k=='cap'&&!s.f[A.ents.filter(q=>q.k=='cap').indexOf(e)])t(x,y,'Wake the glowcap',()=>touch(e));if(e.k=='lever'&&!s.f[e.i])t(x,y,'Pull the lever',()=>touch(e));if(e.k=='prism'&&!s.open)t(x,y,'Turn the prism',()=>touch(e));if(e.k=='bell')t(x,y,'Ring the bell',()=>touch(e));if(e.k=='tablet')t(x,y,'Read the tablet',listen);if(e.k=='toll'&&!s.f[e.i])t(x,y,'Ring the silent bell',()=>touch(e));if(e.k=='rest')t(x,y,s.rest?'Rest at waystone':'Wake waystone',restAt)});
  if(s.done)t(A.bx*16+8,A.by*16+8,'Return to the isle',()=>crossOver(leaveArea))}
const spikeUp=e=>{const q=(area.t+e.p)%2.6;return q<1.3?0:q<1.7?.18:1};
function areaStep(dt){const A=area,s=st();A.t+=dt;for(const e of A.ents)if(e.glow>0)e.glow-=dt;
  // rooms fill with monsters the first time you come near
  A.rooms.forEach(([x,y,w,h],k)=>{if(A.woke[k]||boss||Math.hypot(pl.x/16-x,pl.y/16-y)>Math.max(w,h)+6)return;A.woke[k]=1;if(x==A.bx&&y==A.by)return;const n=3+(w*h>60?1:0)-(s.cl?.[k]||0);let c=0;for(let q=0;q<60&&c<n;q++){const X=(x+rnd(-.7,.7)*w)*16,Y=(y+rnd(-.7,.7)*h)*16;if(!free(X,Y,8)||Math.hypot(X-pl.x,Y-pl.y)<70)continue;spawn(A.foes[(c+k)%A.foes.length],X,Y);foes[foes.length-1].room=k;c++}});
  holdStep();foes=foes.filter(f=>f.boss||f.keep!=null||dist(f,pl)<620);
  if(!s.done&&s.open2&&!boss&&!pl.dead&&!pl.leap&&Math.hypot(pl.x/16-A.bx,pl.y/16-A.by)<7){raise(A.boss);if(A.boss=='quiet')boss.tr=[]}
  for(const e of A.ents){const d=Math.hypot(pl.x-e.x*16-8,pl.y-e.y*16-8);if(e.k=='spike'&&d<11&&spikeUp(e)==1&&pl.dash<=0)hurt(trapOf(A),null);if(e.k=='key'&&d<16)touch(e);if(e.k=='pad'&&d<11&&!pl.leap&&!pl.dead&&!boss&&(!e.locked||(e.locked==2?s.open2:s.open))){pl.leap={x:pl.x,y:pl.y,X:e.to[0]*16+8,Y:e.to[1]*16+8,t:0};letGo();sfx('dash');puff(pl.x,pl.y,20,['#fff','#ffe27a'],70,40)}}
  if(A.haz&&foes.some(f=>f.st!='idle'&&!f.boss)&&(A.hz-=dt)<0){A.hz=rnd(2.5,4.5);zone(pl.x+rnd(-40,40),pl.y+rnd(-40,40),A.haz.r,1.1,trapOf(A)*.8,A.haz.c)}
  for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<50){const x=(pl.x>>4)+i,y=(pl.y>>4)+j;if(inb(x,y))A.seen[at(x,y)]=1}
  if(place!=A.n){place=A.n;$('place').textContent=A.n;$('place').style.opacity=1;clearTimeout(step.pt);step.pt=setTimeout(()=>$('place').style.opacity=0,2200)}}
function leapStep(dt){const l=pl.leap;l.t+=dt/1.15;const q=Math.min(1,l.t),e=q*q*(3-2*q);pl.x=l.x+(l.X-l.x)*e;pl.y=l.y+(l.Y-l.y)*e;pl.lz=Math.sin(q*3.1416)*4.5;pl.inv=.2;if(R()<.6)parts.push({x:pl.x,y:pl.y,vx:0,vy:0,h:pl.lz,t:.4,c:'#fff',s:2});if(q>=1){pl.leap=null;pl.lz=0;puff(pl.x,pl.y,14,['#fff','#ffe27a'],60)}}
// The guardian falls: a chest appears where it stood, with a relic inside
async function guardianDown(b){const A=area;if(!A)return;applyArea();if(!free(pl.x,pl.y,4)){pl.x=A.bx*16+8;pl.y=A.by*16+24}hud();save();const all=Object.keys(AREAS).filter(k=>S.areas[k]?.done&&!AREAS[k].tale).length;await tell({name:A.n,pic:'door'},{under:'The great cap folds shut. All through the cavern, small lights come out to look at you.',choir:'The singing stops. For the first time in a hundred years, the water is only water.',ember:'Cinderjaw sinks to its knees and cools. The red light goes out of the walls, slowly, like a held breath.',crystal:'The heart cracks once, cleanly. Every crystal in the deep rings with the same note.',sky:'The storm lets go of the islands. Below you, for a moment, you can see the whole isle.'}[A.id]);
  if(all==5){S.pts+=3;await tell({name:'All five places',pic:'door'},'You have walked every hidden place on the isle. Nobody else ever has. You gain 3 skill points.')}toast('A chest and a way out have appeared');hud();save()}
// ---------- drawing ----------
function drawArea(light,near3){const A=area,s=st(),P=(x,y)=>rawH(x*16+8,y*16+8);for(const[x,y]of A.lamps)if(near3(x*16,y*16,26))light(x+.5,P(x,y)+1.5,y+.5,7.5,A.lamp.map(v=>v*(1+Math.sin(clock*7+x)*.06)));
  const door=(x,y)=>{const h=P(x,y);put(OBM.door,trs(x+.5,h,y+.5),0,0,1);put(OBM.swirl,trs(x+.5,h+.95,y+.5,0,0,clock*1.4),0,0,1);light(x+.5,h+1,y+1.3,5,[.7,.45,1.2])};
  let ci=0;A.ents.forEach((e,i)=>{const x=e.x+.5,z=e.y+.5;if(e.k=='cap')ci++;if(!near3(x*16,z*16,34))return;const y=P(e.x,e.y);
    if(e.k=='exit')door(e.x,e.y);
    if(e.k=='chest'&&(!e.after||s.done)){const o=S.chests.includes(A.id+i);put(OBM.chest,trs(x,y,z));put(OBM.lid,trs(x,y+.46,z-(o?.25:0),o?-1.5:0));if(!o){put(OBM.gold,trs(x,y,z));light(x,y+1,z+.6,3.5,[.9,.65,.2])}}
    if(e.k=='cap'){const on=s.f[ci-1];put(OBM[on?'cap1':'cap0'],trs(x,y,z,0,0,0,on?1.15:.95),0,0,1);if(on)light(x,y+1,z,7,[.3,1.4,1.1])}
    if(e.k=='bell'){const g=e.glow>0?e.glow:0,q=BELLSZ[e.i];put(OBM.frame,trs(x,y,z),0,0,1);put(OBM['chime'+e.i],trs(x,y+1.62,z,0,0,g?Math.sin(clock*22)*g*.5:0,.48*q),g?.35+g*.5:0,0,1);if(g)light(x,y+1.2,z+.5,6,c3(bellCol[e.i]).map(v=>v/255*2.2))}
    if(e.k=='toll'){const on=s.f[e.i],g=on?.35+Math.sin(clock*3)*.1:0;put(OBM.frame,trs(x,y,z),0,0,1);put(OBM['chime'+e.i],trs(x,y+1.62,z,0,0,on?Math.sin(clock*3+e.i)*.25:0,.62),g,0,1);light(x,y+1.2,z+.5,on?8:3,on?[1.5,1.1,.45]:[.3,.2,.6])}
    if(e.k=='tablet'){put(OBM.stone1,trs(x,y,z,0,0,0,.8),0,0,1);light(x,y+1,z+.6,3.5,[.1,.7,.65])}
    if(e.k=='rest'){put(OBM.stone1,trs(x,y,z),0,0,1);light(x,y+1,z+.6,s.rest?7:3,[.15,1,.85])}
    if(e.k=='lever'){put(OBM.base,trs(x,y,z));put(OBM.rod,trs(x,y+.25,z,0,0,s.f[e.i]?-.8:.8))}
    if(e.k=='prism'){put(OBM.plinth,trs(x,y,z));put(OBM.prism,trs(x,y,z,0,-(e.a=(e.a??e.dir*1.5708)+(((e.dir*1.5708-(e.a??0))%6.2832+9.4248)%6.2832-3.1416)*Math.min(1,draw.dt*12)),0,1.1));light(x,y+1.1,z,4,[.3,.7,1])}
    if(e.k=='key'&&!s.f[e.i]){put(OBM.key,trs(x,y+.9+Math.sin(clock*2.5)*.1,z,0,clock*2,0,1.5));light(x,y+1,z,5,[1,.8,.25])}
    if(e.k=='pad'){const on=!e.locked||(e.locked==2?s.open2:s.open);put(OBM[on?'pad':'pad0'],trs(x,y,z,0,clock));if(on&&R()<.35)parts.push({x:x*16+rnd(-9,9),y:z*16+rnd(-9,9),vx:0,vy:0,h:.2,vh:rnd(2.5,4.5),t:.6,c:R()<.5?'#fff':'#ffe27a',s:2})}
    if(e.k=='spike'){put(OBM.holes,trs(x,y,z));const u=spikeUp(e);if(u)put(OBM.spikes,trs(x,y-.72+u*.74,z))}});
  for(const[x,y]of A.bars||[])put(OBM.bars,trs(x+.5,P(x,y)-.05,y+.5),0,0,1);
  if(s.done)door(A.bx,A.by);
  if(A.beam){const b=A.beam,h=1.02,y=.3;put(OBM.eye1,trs(b.x+.5,y-.1,b.y+.5,0,1.5708));put(OBM[s.open?'eye1':'eye0'],trs(b.to[0]+.5,y+.1,b.to[1]+1.1),0,0,1);for(const[x0,y0,x1,y1]of beamPath().seg){const L=Math.abs(x1-x0)+Math.abs(y1-y0);if(L)put(OBM.beam,trs((x0+x1)/2+.5,h+y-.2,(y0+y1)/2+.5,0,x0==x1?1.5708:0,0,L,1,1),.4)}light(b.to[0]+.5,1.6,b.to[1]+1.6,5,s.open?[.8,1.3,1.6]:[.1,.2,.35])}}
function areaEnv(){const A=area,k=A.dark??.85;return{nt:k,b:-1,uSunD:norm([.35,.85,.4]),uSun:A.sun,uSky:A.sky===1?[.3,.3,.4]:A.sky,uGnd:A.gnd,uFog:fogC=lin(A.fog),uTop:topC=lin(A.top),uNight:A.void?.25:1}}
function areaMap(c,big){const A=area,x=c.getContext('2d');if(big){const xs=A.rooms.map(r=>r[0]),ys=A.rooms.map(r=>r[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2,z=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))+34,W=c.width,k=W/z;x.imageSmoothingEnabled=false;x.fillStyle='#0e141e';x.fillRect(0,0,W,W);x.save();x.scale(k,k);x.translate(z/2-mx,z/2-my);x.drawImage(A.map,0,0);x.fillStyle='#0e141e';for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(!A.seen[at(i,j)])x.fillRect(i-.2,j-.2,1.4,1.4);marks(x,0,0);x.fillStyle='#fff';x.beginPath();x.arc(pl.x/16,pl.y/16,1.6,0,7);x.fill();x.strokeStyle=LINE;x.lineWidth=.6;x.stroke();x.restore()}
  else{const sx=(pl.x/16|0)-23,sy=(pl.y/16|0)-23;x.fillStyle='#0e141e';x.fillRect(0,0,46,46);x.drawImage(A.map,-sx,-sy);for(let j=0;j<46;j++)for(let i=0;i<46;i++)if(!inb(i+sx,j+sy)||!A.seen[at(i+sx,j+sy)])x.fillRect(i,j,1,1);marks(x,sx,sy);for(const f of foes){x.fillStyle='#ff5a40';x.fillRect((f.x>>4)-sx,(f.y>>4)-sy,f.boss?4:2,f.boss?4:2)}x.fillStyle='#fff';x.fillRect(22,22,3,3)}
  function marks(x,sx,sy){const s=st();let ci=0;A.ents.forEach((e,i)=>{if(e.k=='cap')ci++;if(!A.seen[at(e.x,e.y)])return;const c=e.k=='exit'?'#c89aff':e.k=='chest'&&(!e.after||s.done)&&!S.chests.includes(A.id+i)?'#f0b53c':e.k=='cap'&&!s.f[ci-1]||e.k=='lever'&&!s.f[e.i]||e.k=='toll'&&!s.f[e.i]||e.k=='key'&&!s.f[e.i]||e.k=='prism'&&!s.open||e.k=='tablet'&&!s.open||e.k=='rest'?'#7ff0dc':'';if(c){x.fillStyle=c;x.fillRect(e.x-sx-1,e.y-sy-1,3,3)}});if(A.seen[at(A.bx,A.by)]){x.fillStyle=s.done?'#c89aff':'#d8432f';x.fillRect(A.bx-sx-1,A.by-sy-1,4,4)}}}
