// Items, monsters, people and quests.
const WEAPONS={drift:{n:'Driftwood blade',a:5},iron:{n:'Iron sword',a:9,c:60},cut:{n:'Reaver cutlass',a:13,c:190},sun:{n:'Sun-iron sword',a:18},rime:{n:'Rimeglass blade',a:23,c:460},bell:{n:'Bellmaker\u2019s edge',a:28}};
const ARMOURS={coat:{n:'Oilskin coat',d:1},leather:{n:'Boiled leather',d:4,c:55},mail:{n:'Ring mail',d:7,c:180},scarab:{n:'Scarab plate',d:10},wolf:{n:'Rimewolf cloak',d:13},glass:{n:'Glacier plate',d:16,c:520}};
const CHARMS={none:{n:'No charm',t:'Nothing worn'},hare:{n:'Hare\u2019s foot',t:'Move 15% faster'},coral:{n:'Coral ring',t:'40 more health'},moon:{n:'Moon pin',t:'Spells hit 40% harder'},lamp:{n:'Tam\u2019s lantern',t:'See further at night, magic returns faster'}};
// Skill tree. Each path is unlocked from top to bottom; c is the cost in skill points
const PATHS={
  blade:{n:'Blade',t:'Fast sword fighting that keeps you in the thick of it.',col:'#ff8468',p:[
    {id:'keen',n:'Keen edge',c:1,t:'One swing in four is a critical hit, instead of one in ten.'},
    {id:'whirl',n:'Whirlwind',c:1,t:'Every third swing spins and hits everything around you.'},
    {id:'cut',n:'Dash cut',c:2,t:'Dash through monsters to cut them.'},
    {id:'blood',n:'Second breath',c:2,t:'Each monster you kill restores 5% of your health.'},
    {id:'wave',n:'Sky cutter',c:3,t:'Every swing sends out a cutting wave that hits from a distance.'}]},
  guardian:{n:'Guardian',t:'A shield, and the patience to use it.',col:'#ffd466',p:[
    {id:'block',n:'Shield',c:1,t:'Hold the shield button (F on a keyboard) to block 70% of damage. You move slowly while blocking.'},
    {id:'skin',n:'Tough hide',c:1,t:'Take 15% less damage from everything.'},
    {id:'parry',n:'Perfect block',c:2,t:'Raise your shield just before a hit lands to take no damage. It stuns the attacker, or sends a shot back.'},
    {id:'rise',n:'Get back up',c:2,t:'A blow that would knock you out leaves you with 35% health instead. Ready again after two minutes.'},
    {id:'quake',n:'Shockwave',c:3,t:'Your shield stores each hit it blocks. Lower it to let them out as a blast around you.'}]},
  caster:{n:'Spellcaster',t:'Stronger spells, and the magic to keep casting.',col:'#b79cff',p:[
    {id:'well',n:'Deep well',c:1,t:'Your magic refills almost twice as fast.'},
    {id:'chain',n:'Chain spark',c:1,t:'Spark jumps to two more monsters nearby.'},
    {id:'scorch',n:'Scorch',c:2,t:'Your spells set monsters alight, for 40% more damage over three seconds.'},
    {id:'ward',n:'Magic shield',c:2,t:'A third of the damage you take uses up magic instead of health.'},
    {id:'surge',n:'Star surge',c:3,t:'Every third spell is free and hits twice as hard. The spell button glows when it is ready.'}]}};
const SPELLS={spark:{n:'Spark',c:8,t:'A quick bolt at the nearest foe',i:'M13 2 5 14h6l-1 8 9-13h-6z',cd:.45},thorn:{n:'Thornburst',c:16,t:'Roots erupt all around you',i:'M12 21V9M12 13 6 7M12 15l6-6M6 7V3M18 9V4M12 9l-2-5',cd:1.6},flare:{n:'Sunflare',c:20,t:'A slow fireball that explodes',i:'M12 3c4 5 6 7 6 11a6 6 0 0 1-12 0c0-3 2-4 3-7 1 1 2 2 3 4z',cd:1.4},frost:{n:'Frost ring',c:22,t:'Freezes foes near you for three seconds',i:'M12 2v20M3 7l18 10M21 7 3 17M9 4l3 3 3-3M9 20l3-3 3 3',cd:2.4}};
const FOES={
  slime:{n:'Meadow jelly',hp:16,a:5,s:26,xp:6,g:4,ai:'hop'},crab:{n:'Rock crab',hp:22,a:7,s:30,xp:8,g:5,ai:'melee'},
  wolf:{n:'Grey wolf',hp:38,a:10,s:52,xp:15,g:7,ai:'lunge'},toad:{n:'Bog toad',hp:52,a:13,s:28,xp:21,g:10,ai:'spit',pc:'#a3d05a'},
  wisp:{n:'Marsh wisp',hp:34,a:12,s:38,xp:19,g:11,ai:'spit',fly:1,pc:'#a8d8ff'},scorp:{n:'Dune scorpion',hp:78,a:18,s:42,xp:32,g:15,ai:'lunge'},
  bones:{n:'Barrow guard',hp:84,a:20,s:44,xp:30,g:18,ai:'melee'},rime:{n:'Rimewolf',hp:104,a:23,s:58,xp:46,g:18,ai:'lunge'},golem:{n:'Ice golem',hp:190,a:29,s:24,xp:74,g:34,ai:'melee',big:1},
};
const SPAWN={[BEACH]:['crab'],[GRASS]:['slime','slime','crab'],[WOOD]:['wolf','wolf','slime'],[MARSH]:['toad','wisp'],[DESERT]:['scorp','scorp','bones'],[SNOW]:['rime','rime','golem']};
const BOSSES={
  stag:{n:'The Mossback Stag',hp:420,a:15,s:40,xp:170,g:120,sp:'thorn',col:'#93b860'},
  scarab:{n:'Old Glasswing',hp:820,a:22,s:44,xp:330,g:220,sp:'flare',col:'#f0c04a'},
  owl:{n:'The Pale Owl',hp:1250,a:29,s:50,xp:520,g:320,sp:'frost',col:'#d6f2fc'},
  king:{n:'The Fog King',hp:3500,a:38,s:46,xp:1200,g:800,col:'#a4b4c8'},
};
const QUESTS={
  main:{n:'The three tongues',d:()=>S.q.main==1?`${tongues()} of 3 tongues. Next: ${!S.dead.stag?'the stag, west (level 5)':!S.dead.scarab?'the beetle, south-east (level 8)':'the owl, north-west (level 11)'}.`:S.q.main==2?'Hang the tongues in the Great Bell and ring it.':S.q.main==3?'Put the Fog King to rest at the Great Bell.':'The bell rings again over the isle.',end:4},
  crab:{n:'Crab supper',d:()=>`Bess needs 5 rock crabs from the beach: ${Math.min(5,S.k.crab||0)} of 5.`,goal:()=>(S.k.crab||0)>=5,who:'bess'},
  lamp:{n:'Tam\u2019s lantern',d:()=>S.it.lantern?'Bring the lantern back to Tam in Saltwick.':'Find Tam\u2019s lantern in the Sunken Chapel, out in the marsh.',goal:()=>S.it.lantern,who:'tam'},
  herb:{n:'Moonwort',d:()=>`Gather moonwort in the marsh and forest for Wren: ${Math.min(6,S.it.herb||0)} of 6.`,goal:()=>(S.it.herb||0)>=6,who:'wren'},
  letter:{n:'A letter for Safi',d:()=>'Carry Odo\u2019s letter to Safi in Dunmarrow, east of the bell.',goal:()=>1,who:'safi'},
  ore:{n:'Sun-iron',d:()=>`Scorpions swallow sun-iron. Bring Bram 5 pieces: ${Math.min(5,S.it.ore||0)} of 5.`,goal:()=>(S.it.ore||0)>=5,who:'bram'},
  wolf:{n:'Wolves at the door',d:()=>`Thin the rimewolves around Highcairn: ${Math.min(6,S.k.rime||0)} of 6.`,goal:()=>(S.k.rime||0)>=6,who:'inga'},
  ways:{n:'Every stone awake',d:()=>`Touch all six waystones for Pell: ${S.way.length} of 6.`,goal:()=>S.way.length>=6,who:'pell'},
};
// Who gives each side quest, where to find them, and a rough level for it
const HINTS={crab:['bess','Bess, the trader on the square in Saltwick',1],lamp:['tam','Tam, the fisherman on the square in Saltwick',3],letter:['odo','Odo, the postman on the south side of Saltwick',2],herb:['wren','Wren, the herbalist in Wren\u2019s Hollow, west of Saltwick',3],ore:['bram','Bram, the smith in Dunmarrow, the desert town to the east',6],wolf:['inga','Inga, the huntmaster in Highcairn, the snow town to the north',9],ways:['pell','Pell, the mapmaker in Highcairn, the snow town to the north',4]};
const tongues=()=>['stag','scarab','owl'].filter(b=>S.dead[b]).length;
const offer=async(p,id,ask,yes,later='Come back if you change your mind.')=>{if(await choose(p,ask,['I\u2019ll do it','Not now'])==0){S.q[id]=1;S.side=id;sfx('quest');toast('New quest: '+QUESTS[id].n);await tell(p,yes);return 1}await tell(p,later)};
const finish=(id,xp,g)=>{S.q[id]=9;S.gold+=g;sfx('win');toast(`${QUESTS[id].n} complete: ${g} gold`);gainXp(xp);save()};
const PEOPLE=[
  {id:'maud',name:'Maud, bell keeper',at:'salt',dx:1,dy:-2,async talk(p){
    if(!S.q.main){await tell(p,'You\u2019re up. Good. Look out past the harbour. See that white line? That\u2019s fog, and it is closer than yesterday.');
      await tell(p,'Our Great Bell kept it asleep for three hundred years. Last night the bell broke, and its three tongues were carried off by the old keepers: a stag, a beetle and an owl.');
      if(await choose(p,'I\u2019m too old to walk the isle. Will you bring them back?',['I will','What\u2019s in it for me?'])==1)await tell(p,'Not drowning, mostly. And this.');
      S.q.main=1;gain('pot',2);S.spells.push('spark');S.spell='spark';sfx('quest');hud();await tell(p,'Here: two potions and a word of power. Say it and it sparks. The stag is nearest, in the western forest. The beetle sits in the eastern desert. Leave the owl for last.');toast('Learned Spark');save();return}
    if(S.q.main==1)return tell(p,tongues()?`That\u2019s ${tongues()} safe. I can almost hear it. Each tongue teaches you something when you lift it, so use it.`:'West for the stag, in the Antler Court. Grow a little stronger first. The jellies in the meadow won\u2019t mind. Well, they will.');
    if(S.q.main==2)return tell(p,'All three. Take the north road up to the Great Bell and ring it. Something in that fog will hear you, so go ready.');
    if(S.q.main==3)return tell(p,'He\u2019s awake, and he\u2019s at the bell. Finish it.');
    return tell(p,'Listen to that. Three hundred more years, I should think. The isle is yours to wander.')}},
  {id:'bess',name:'Bess, trader',at:'salt',dx:-4,dy:1,shop:['pot','eth','iron','leather'],async talk(p){
    if(S.q.crab==1&&QUESTS.crab.goal()){await tell(p,'Five! They\u2019re still pinching. Supper is on me tonight, and so is this.');gain('pot',2);return finish('crab',40,45)}
    const o=['Trade',S.q.crab?null:'Any work going?','Goodbye'].filter(Boolean),c=o[await choose(p,S.q.crab==1?'No crabs, no supper. The beach is south of here, love.':'Everything on the table is for sale. The table too.',o)];
    if(c=='Trade')shop(p);if(c=='Any work going?')await offer(p,'crab','The beach is crawling with rock crabs and my pot is empty. Bring down five?','Go for the back of the shell. Fronts bite.')}},
  {id:'tam',name:'Tam, fisherman',at:'salt',dx:4,dy:2,async talk(p){
    if(S.q.lamp==1&&S.it.lantern){await tell(p,'That\u2019s her! Forty years on my bow. You know what, you walk darker roads than I do. Keep her.');S.charms.push('lamp');S.charm='lamp';toast('Now wearing Tam\u2019s lantern');return finish('lamp',90,40)}
    if(!S.q.lamp)return offer(p,'lamp','I rowed into the marsh for eels and came out without my lantern. Something with cold hands took it into the Sunken Chapel. Would you look?','West along the coast road, past Wren\u2019s Hollow. Mind the pools.');
    return tell(p,S.q.lamp==1?'Still dark out on that water. The chapel is in the marsh, west of here.':'She throws a good light, doesn\u2019t she?')}},
  {id:'odo',name:'Odo, postman',at:'salt',dx:-2,dy:4,async talk(p){if(!S.q.letter)return offer(p,'letter','I have one letter, two bad knees and a desert in the way. Would you take it to Safi in Dunmarrow?','East road from the bell. She\u2019s the one in orange. Don\u2019t read it. It\u2019s only a little romantic.');return tell(p,S.q.letter==1?'Has she got it yet? No reason. Just asking.':'She wrote back. She wrote BACK.')}},
  {id:'wren',name:'Wren, herbalist',at:'hut',dx:2,dy:1,shop:['pot','eth'],async talk(p){
    if(S.q.herb==1&&QUESTS.herb.goal()){S.it.herb-=6;S.bonus+=25;await tell(p,'Six stems, still glowing. Drink this. It tastes of ditch, but your heart will be the stronger for it.');toast('Maximum health up by 25');return finish('herb',120,50)}
    const o=['Trade',S.q.herb?null:'You look busy','Goodbye'].filter(Boolean),c=o[await choose(p,S.q.herb==1?'Look for pale flowers on the ground. They shine after dark.':'Hm. A visitor. Wipe your feet before you step in the mud.',o)];
    if(c=='Trade')shop(p);if(c=='You look busy')await offer(p,'herb','I need moonwort. Six stems. My eyes are no good at night, and that is when it shows itself. Will you gather it?','Anywhere damp or shady. Leave the roots.')}},
  {id:'safi',name:'Safi, caravan master',at:'dune',dx:-3,dy:2,shop:['pot','eth','cut','mail'],async talk(p){
    if(S.q.letter==1){await tell(p,'From Odo? He could have walked it here himself. He could have done that any time these six years.');await tell(p,'Take this for your trouble, and wait while I write something back.');return finish('letter',80,90)}
    if(await choose(p,'Shade is free. Steel is not. The Glass Pit is south of town, if you came here to be eaten.',['Trade','Goodbye'])==0)shop(p)}},
  {id:'bram',name:'Bram, smith',at:'dune',dx:3,dy:3,async talk(p){
    if(S.q.ore==1&&QUESTS.ore.goal()){S.it.ore-=5;S.weapons.push('sun');S.weapon='sun';await tell(p,'Stand back. Further. There: it holds the noon heat in the edge. Swing it like you mean it.');toast('Now wielding the Sun-iron sword');return finish('ore',160,20)}
    if(!S.q.ore)return offer(p,'ore','The scorpions here swallow sun-iron. Bring me five pieces and I will forge you a blade nobody can buy. Deal?','They strike straight. Step aside, then hit.');
    return tell(p,S.q.ore==1?'Five pieces. Four makes a very nice spoon.':'Keep the edge dry.')}},
  {id:'inga',name:'Inga, huntmaster',at:'high',dx:-2,dy:3,async talk(p){
    if(S.q.wolf==1&&QUESTS.wolf.goal()){S.armours.push('wolf');S.armour='wolf';await tell(p,'Quiet nights again. We stitched this from the ones you left us. Wear it up to the Roost.');toast('Now wearing the Rimewolf cloak');return finish('wolf',260,120)}
    if(!S.q.wolf)return offer(p,'wolf','Rimewolves come down to our doors every night now. Take six and the pack will move on. Can you?','They circle, then leap. Dash through the leap.');
    return tell(p,S.q.wolf==1?'I still hear them.':'The Pale Owl nests west of here. It makes no sound at all. That\u2019s the trouble with it.')}},
  {id:'pell',name:'Pell, mapmaker',at:'high',dx:3,dy:1,shop:['pot','eth','rime','glass'],async talk(p){
    if(S.q.ways==1&&QUESTS.ways.goal()){await tell(p,'All six? Then my map is finished, and I need a new hobby. Take the hobby money.');S.pts+=2;toast('Gained 2 skill points');return finish('ways',220,200)}
    const o=['Trade',S.q.ways?null:'What are you drawing?','Goodbye'].filter(Boolean),c=o[await choose(p,'Cold ink, warm gloves. What do you need?',o)];
    if(c=='Trade')shop(p);if(c=='What are you drawing?')await offer(p,'ways','The six waystones and the lines between them. Someone has to touch each one to prove it wakes. Would that be you?','One in each town, one at the bell, one with Wren and one in Mosswood.')}},
];
