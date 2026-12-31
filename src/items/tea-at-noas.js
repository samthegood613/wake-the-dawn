/* ===== TEA AT NOA'S: challah, meat and milk, Mincha, and she remembers what really happened =====
   Sam: "very sweet but doesn't do much", so the visit has mitzvot to do, and what she remembers is the talk while we do them.
   After Tuesday, Noa's invitation waits next to the story, and it can be left.
   What she says comes from dawn_mem_<who>: mez (I put up her mezuzot), dv (what I shared with her), shop (I found her food).
   Only the story writes there. With nothing to remember she talks about her own week, and nobody is told off.
   Halachah: only Peninei Halakha, noted beside each rule as book and chapter:section.
   Kashrut 11 is challah and Tefila 24 and 17 are Mincha (ph.yhb.org.il/en). Meat and milk is Kashrut 26, read in the Hebrew (ph.yhb.org.il/17-26-SS).
   The cheesecake's bracha is Berakhot 8:3 and 9:5, Hebrew; it has a thin base, and Borei Nefashot follows it, with nothing for tea that is sipped (Sam, 31 December). The Hebrew of the prayers is the siddur's (Sefaria, Psalms 84:5, 51:17, Deuteronomy 32:3) */

/* ---- the numbers a custom could change, for Sam ---- */
/* hours after meat before milk. Sam, 31 December: "My family custom is to wait 3 hours, 5 hours, or 6 hours", and the player chooses. All three are right.
   It is asked once and kept in dawn_wait_<who>. Counted in full (Kashrut 26:3) */
const TN_CUSTOMS=[3,5,6],
 TN_NOBRACHA=1.25,          /* kg of white flour: from here challah is taken, without a bracha (Kashrut 11:6, table) */
 TN_BRACHA=1.55,            /* kg of white flour: from here it is taken with a bracha (Kashrut 11:6, table) */
 TN_NUSACH=['לְהַפְרִישׁ חַלָּה מִן הָעִסָּה','lehafrish challah min ha’issa','to separate challah from the dough.'], /* many Ashkenazim (Kashrut 11:5) */
 TN_LUNCH={3:[720,780,870,885],5:[660,720,780,810],6:[660,675,720,780]},/* when I might have had my chicken, for each custom: after the first two I may have milk by teatime, after the last two I may not yet */
 TN_SUNSET=19*60+45;        /* sunset on this summer day in Cape Town */
const tn_hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
Object.assign(SAY,{
 tnChalla:{n:'The bracha for challah',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],TN_NUSACH]},
 /* only how it begins, like SAY.daven. Ashrei before the Amidah (Tefila 24:2); three steps forward (17:2), feet together and no leaning (17:4); Ki shem before Hashem sefatai (17:2) */
 tnMincha:{n:'Mincha',part:['Mincha begins with Ashrei. This is how it starts. All of it is in the siddur.','I take three steps forward and stand with my feet together. This is how the Amidah begins at Mincha. All of it is in the siddur.'],ph:[['אַשְׁרֵי יוֹשְׁבֵי בֵיתֶךָ, עוֹד יְהַלְלוּךָ סֶּלָה','Ashrei yoshvei veitecha, od yehalelucha selah','Happy are those who live in Your house. They will always praise You.'],['כִּי שֵׁם ה׳ אֶקְרָא, הָבוּ גֹדֶל לֵאלֹהֵינוּ','Ki shem Hashem ekra, havu godel l’Eloheinu','When I call out Hashem’s name, give greatness to our God.'],['ה׳ שְׂפָתַי תִּפְתָּח, וּפִי יַגִּיד תְּהִלָּתֶךָ','Hashem, sefatai tiftach, ufi yagid tehilatecha','Hashem, open my lips, and my mouth will declare Your praise.']]}});
PAGES.tnChalla=[1,1,1];PAGES.tnMincha=[1,2];
const mem=()=>{const m=LS.get('mem_'+S.who,{});return LS.get('mz_'+S.who,0)?{...m,mez:1}:m},
 remember=(k,v=1)=>LS.set('mem_'+S.who,{...LS.get('mem_'+S.who,{}),[k]:v});
/* what she has done since with the thing I told her */
const SINCE={
 road:['“You told me about the six books. I bought the first one, and I’m reading a few lines every evening.”',''],
 mez:['“You told me what’s written inside the mezuzah. I stopped at my door yesterday and thought about it.”','The day I shared it, she said she’d been rushing past.'],
 kel:['“You told me about new dishes. I took my pots to the mikveh on Sunday.”','“I peeled all the price tags off first.”'],
 order:['“You told me about the apple and the yoghurt. Now I sit down, and I look at my plate first.”','She used to eat standing up.'],
 rav:['“You told me to judge people favourably. My neighbour didn’t greet me this week, and I remembered.”','“It turned out she hadn’t heard me.”'],
 say:['“You told me I don’t have to finish the whole job. I’ve opened one box every day since then.”','“There are only three left.”'],
 bless:['“You told me why we say thank you after we eat. On Shabbat I stayed at the table a little longer.”',''],
 thanks:['“You told me about the first words of the day. This morning I said Modah Ani before I looked at my phone.”','']};
/* sitting with Noa at her kitchen table: full, two mugs of tea on it; pour, she's pouring */
/* For Daniel the afternoon is a gathering: Leah and Josh sit at the table with Noa (Sam's ruling on who meets alone) */
const tnTab=()=>S.who==='m'&&IMG.ntab_g?'ntab_g':'ntab';
function noaTable(full,drink,pour){const mug=(x,y,w,i)=>`<g transform="translate(${x} ${y}) scale(${w/150})"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".28"/>${pic('k_mug',0,0,150,135)}<ellipse cx="55" cy="20" rx="44" ry="8" fill="${drink==='mint'?'#c9b458':'#a8431f'}" opacity=".85"/><g class="stm" style="animation-delay:${-i*.9}s"><path d="M55 -8q-16 -24 0 -46t0 -44M92 -8q-16 -24 0 -46t0 -44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></g></g>`;
 view(pour?'npour':'ntab',450,full&&!pour?mug(500,690,92,0)+mug(370,885,128,1):'');lookAt(450,pour?720:640,pour?980:1010)}
async function teaTime(){let drink='';const my=++run,gone=()=>my!==run,m=mem(),D=S.who==='m';S.t=940;S.day=2;S.L=S.Ls=1;lit(1);
 const N=(n,x,y,h)=>{const[w,H]=META['noa'+n];return `<ellipse cx="${x+h*w/H/2}" cy="${y+h-6}" rx="${h*.17}" ry="${h*.02}" fill="#3a2417" opacity=".28"/>`+pic('noa'+n,x,y,h*w/H,h)},
  mz=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-22)">${pic('mez',-9.5,-52,19,104)}</g>`,
  hall=n=>{view('noadoor',450,`<g id="noa">${N(n,385,640,600)}</g>`+(m.mez?mz(666,630):''));lookAt(450,860,1000)},
  L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  clk=()=>$('#clk').textContent=clock(),
  /* her kitchen, keeping one part of the painting (box) between the words and the buttons */
  scene=(k,inner,box)=>{easel(900,1350,450,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b9824c"/>${[1400,1480,1560,1640,1720].map(y=>`<path d="M-900 ${y}h2700" stroke="#8a5a34" stroke-width="5"/>`).join('')}${pic(k,0,0,900,1350)}${inner}`);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{sides();const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,z=Math.max(.1,Math.min((vw-8)/w,(b-t)/h,1.4));
    sv.style.cssText=`width:${900*z}px;height:${1350*z}px;left:${vw/2-(x+w/2)*z}px;top:${(t+b)/2-(y+h/2)*z}px;overflow:visible`};shulFit();clk()},
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,

  /* ---- the baking things. Everything stands on the table ---- */
  o={kg:1,stage:'flour',knead:0,bit:'',water:0},
  bag=`<g transform="translate(185 1075)" ${L}><ellipse cy="2" rx="86" ry="14" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-66 0l8 -170h116l8 170z" fill="#f3ead4"/><path d="M-58 -170l14 -30h88l14 30z" fill="#e4d6b6"/><path d="M-50 -118h100v62h-100z" fill="#c9566a" stroke="none"/>${words(0,-76,'FLOUR',28,'#fff')}</g>`,
  jug=`<g transform="translate(735 1070)" ${L}><ellipse cy="2" rx="62" ry="12" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-44 0l-8 -140h90l18 -16l-12 40l-6 116z" fill="#dff1ff"/><path d="M-47 -92h88l-5 86h-76z" fill="#7fc1e8" stroke="none"/><path d="M-52 -112q-46 4 -36 44t42 34" fill="none"/></g>`,
  plate=`<g transform="translate(735 1105)" ${L}><ellipse cy="6" rx="84" ry="26" fill="#fdf6e6"/><ellipse cy="4" rx="54" ry="14" fill="none" stroke="#b9c8da"/></g>`,
  lump=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.72}" fill="#ecd39a" ${L}/>`,
  inBowl=()=>{const h=26+(o.kg-1)*42;return o.stage==='flour'?`<path d="M342 922q108 ${-h*2} 216 0z" fill="#fdf8ea" ${L}/>`+(o.water?'<ellipse cx="450" cy="906" rx="58" ry="11" fill="#a9d6ee"/>':''):o.knead<4?[[-70,10,44],[-8,-12-o.knead*4,56],[62,6,46],[30,-30,30],[-42,-24,32]].slice(0,5-o.knead).map(([x,y,r])=>lump(450+x*(1-o.knead*.18),912+y,r+o.knead*9)).join(''):lump(450,892,98)+'<path d="M394 874q32 -30 78 -26" fill="none" stroke="#fff3d0" stroke-width="10" stroke-linecap="round"/>'},
  bowl=()=>`<ellipse cx="450" cy="1082" rx="170" ry="18" fill="#3a2417" opacity=".25"/><g ${L}><path d="M320 1012h260l22 68h-304z" fill="#c9ccd4"/><path d="M385 1028h130v38h-130z" fill="#1f3326"/></g>${words(450,1057,o.kg.toFixed(2)+' kg',28,'#c8f5b4')}<ellipse cx="450" cy="918" rx="150" ry="30" fill="#2f5f86" ${L}/>${inBowl()}<path d="M300 918q10 96 90 96h120q80 0 90 -96q-70 38 -150 38t-150 -38z" fill="#4b7fa8" ${L}/>`,
  bitAt=()=>o.bit==='plate'?lump(735,1092,34):o.bit==='dough'?`<g id="tnbit" style="cursor:grab;touch-action:none">${lump(540,866,34)}<circle cx="540" cy="866" r="11" fill="#fff" stroke="#ffffff66" stroke-width="8"/></g>`:'',
  bake=(tp='')=>scene(tnTab(),bag+bowl()+(o.water?'':jug)+(o.bit?plate:'')+bitAt()+tp,[90,760,740,380]),
  covered=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})" ${L}><ellipse cy="96" rx="130" ry="16" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-140 0q10 96 90 96h100q80 0 90 -96z" fill="#4b7fa8"/><path d="M-158 8q10 -92 158 -100q148 8 158 100q-40 -20 -70 4q-40 -24 -88 0q-48 -24 -88 0q-30 -24 -70 -4z" fill="#fbf7ee"/><path d="M-90 -46q90 -34 180 0" fill="none" stroke="#c9566a" stroke-width="8"/></g>`,

  /* ---- tea, the cheesecake and the clock, all on the table ---- */
  face=(x,y)=>{const a=(v,len,w)=>`<path d="M0 -90L${(len*Math.sin(v*Math.PI/180)).toFixed(1)} ${(-90-len*Math.cos(v*Math.PI/180)).toFixed(1)}" stroke="#2a1c22" stroke-width="${w}" stroke-linecap="round"/>`;
   return `<g transform="translate(${x} ${y})"><ellipse cy="4" rx="80" ry="13" fill="#3a2417" opacity=".25"/><g ${L}><path d="M-52 0l18 -26M52 0l-18 -26" stroke-width="12" fill="none"/><circle cy="-90" r="82" fill="#8a3f4a"/><circle cy="-90" r="66" fill="#fffaf0"/></g>${[...Array(12)].map((_,i)=>`<path d="M0 -150v${i%3?6:14}" stroke="#2a1c22" stroke-width="4" transform="rotate(${i*30} 0 -90)"/>`).join('')}${a((S.t%720)/2,34,9)}${a(S.t%60*6,52,6)}<circle cy="-90" r="7" fill="#2a1c22"/></g>`},
  cake=(x,y)=>`<g transform="translate(${x} ${y})" ${L}><ellipse cy="24" rx="118" ry="30" fill="#fdf6e6"/><path d="M-78 -26v40q78 36 156 0v-40z" fill="#f6e3a8"/><path d="M-78 6v8q78 36 156 0v-8q-78 36 -156 0z" fill="#b9793a"/><ellipse cy="-26" rx="78" ry="28" fill="#d99a48"/><path d="M0 -26L62 -9M0 -26V2" fill="none"/></g>`,
  milk=`<g transform="translate(450 1235)" ${L}><ellipse cy="2" rx="50" ry="10" fill="#3a2417" opacity=".25" stroke="none"/><path d="M-32 0q-18 -44 0 -76l-6 -16h60l20 -10l-10 30q18 32 0 72z" fill="#fff"/><path d="M-36 -68q-34 6 -26 32t28 20" fill="none"/></g>`,
  mugs=`<g transform="translate(500 690) scale(.61)">${pic('k_mug',0,0,150,135)}</g><g transform="translate(360 1010) scale(.9)">${pic('k_mug',0,0,150,135)}</g>`,
  /* the two paintings have their tables at different heights, so each thing has its place on each */
  table=(cheese,clock,poured,extra='')=>{const p=poured&&drink==='roo',[cx,cy]=p?[200,1190]:[250,1075],[kx,ky]=p?[725,1215]:[690,1105];
   scene(p?'npour':tnTab(),(p?'':covered(215,935,.5))+(poured&&drink==='mint'?mugs:'')+(cheese?cake(cx,cy):'')+(clock?face(kx,ky):'')+extra,p?[90,930,720,330]:[90,830,720,300])},
  ask=(c,sub,b,right,why)=>until('tea',c,sub,b,right,why);
 easel(1200,800,330,roomPic('living',''));cap('');clk();A.buzz();
 await chatWith('Noa',AV.friend,D?'I’ve found the kettle and my cups! I’m making dough for Shabbat, and Leah and Josh are coming. Will you come too, this afternoon?':'I’ve found the kettle and my cups! I’m making dough for Shabbat. Will you come this afternoon?',[{th:'',o:[['I’d love to','I’ll put the kettle on.'],['Yes please. Shall I bring something?','Only yourself. I’ll put the kettle on.']]}],'Go to Noa');if(gone())return;
 S.t=1005;hall(1);clk();A.latch();
 if(m.mez){put('noa',N(1,385,640,600)+TP('ok',596,560,140,150,'The mezuzah I put up'));let q=pickOne('Noa: “Come in! Look, it’s still there.”','I touch the mezuzah and kiss my fingers.',[['ok','Touch the mezuzah',1]]);lookAt(450,860,1000);await q;if(gone())return;put('noa',N(3,420,640,600));A.good(3);await okay('Noa: “I think of you when I come home.”','','Go in');if(gone())return}
 else{await okay('Noa: “Come in! Mind the boxes.”','“My mezuzot are still in their box. When you have a morning, will you help me put them up?”','I’d like that');if(gone())return}
 /* Daniel and Noa meet with friends. Sam */
 if(D){await okay('Leah and Josh are already in the kitchen.','Josh: “Good, another pair of hands.”','Wash my hands and help');if(gone())return}

 /* ================= 1. Challah ================= */
 /* someone else may take it for her, with a bracha, when she asks me to (Kashrut 11:5) */
 bake();await okay('Noa: “The flour’s out. Will you take challah from my dough for me?”','It’s her dough, so I do it only because she asks.','Yes, let’s make it');if(gone())return;
 /* how much flour decides (Kashrut 11:6). Her card says it, and the scale says how much there is */
 const card=`Her card, for white flour: from ${TN_NOBRACHA} kg take challah. From ${TN_BRACHA} kg, with a bracha.`,
  kind=()=>o.kg>=TN_BRACHA?'with':o.kg>=TN_NOBRACHA?'without':'none',
  OPT=[['none','No challah'],['without','Yes, no bracha'],['with','With a bracha']],
  WHY={none:{without:`Under ${TN_NOBRACHA} kg is too little for challah. None is taken.`,with:`Under ${TN_NOBRACHA} kg is too little for challah. None is taken.`},
   without:{none:'This much may already be enough, so I do take it.',with:`It isn’t certainly enough until ${TN_BRACHA} kg, so no bracha yet.`},
   with:{none:'This is plenty. Challah is taken from it.',without:'Now it is certainly enough, so it has its bracha.'}};
 await ask(`If we stopped at ${o.kg} kg, what about challah?`,card,OPT,'none',WHY.none);if(gone())return;
 for(;;){bake(o.kg<2.5?TP('tip',110,870,150,210,'The bag of flour'):'');
  let q=await pickOne(`${o.kg.toFixed(2)} kg in the bowl. How much shall we make?`,card,[...(o.kg<2.5?[['tip','Tip in 250 g more']]:[]),['stop','That’s our dough',1]]);if(gone())return;
  if(q==='tip'){o.kg+=.25;A.noise(900,.25,.12,0,1);continue}
  bake();const k=kind();await ask(`${o.kg.toFixed(2)} kg of flour. What about challah?`,card,OPT,k,WHY[k]);if(gone())return;
  if(k==='with')break;
  if(k==='none'){await okay('Noa: “That’s hardly a loaf, and I want challah for the whole of Shabbat. More flour!”','','Add some more');if(gone())return;continue}
  q=await pickOne('Noa: “Shall we leave it at that, or make more?”','Either is allowed. More flour would bring the bracha.',[['more','Tip in more'],['keep','Leave it there']]);if(gone())return;if(q==='keep')break}
 o.br=kind()==='with';

 /* dough only once flour and water are together; best taken when it is kneaded (Kashrut 11:5) */
 for(;;){bake(TP('water',660,900,150,180,'The jug of water'));const q=await pickOne('Now the water. Or is it time for challah already?','',[['water','Pour in the water',1],['take','Take challah from the flour']]);if(gone())return;
  if(q!=='take')break;A.no();helped('tea');await okay('Dry flour isn’t dough yet. Challah taken now wouldn’t count. It needs flour and water together.','','Go back');if(gone())return}
 o.water=1;A.pour();o.stage='dough';
 while(o.knead<4){bake(TP('knead',330,830,240,130,'The dough'));
  const q=await pickOne(o.knead?'It’s coming together. Push, fold, turn.':'I put my hands in. It’s sticky and lumpy.','',[['knead','Knead',1],...(o.knead?[['take','Take challah now']]:[])]);if(gone())return;
  if(q==='take'){A.no();helped('tea');await okay('It may be done once there is dough, but it’s better to wait until it’s all kneaded together.','','Keep kneading');if(gone())return;continue}
  o.knead++;A.noise(260,.18,.2,0,.8)}

 /* what she remembers is the talk while we work */
 const d=D?null:SINCE[m.dv];bake();/* Daniel told Ezra, so Noa doesn't say he told her */
 if(d)await under('Noa, wiping her hands: '+d[0],d[1],[['ok','I’m glad',1]]);
 else if(m.shop)await okay('Noa: “Those crackers you found were just right. Everyone asked where I got them.”','','I’m glad');
 else await okay('Noa: “I’ve met three of my neighbours this week, and I can only remember one name.”','','I do that too');
 if(gone())return;

 /* the bracha comes before separating, and only for a dough certainly big enough (Kashrut 11:5, 11:6) */
 if(o.br){await ask('The dough is smooth. What comes first?','',shuffle([['bless','Say the bracha'],['pull','Pull off the piece']]),'bless',{pull:'The bracha comes first, and then I separate it.'});if(gone())return;cap('');await sayIt('tnChalla');if(gone())return}
 else{await ask('The dough is smooth. What comes first?','',shuffle([['bless','Say the bracha'],['pull','Pull off the piece']]),'pull',{bless:`This dough is under ${TN_BRACHA} kg of flour, so I take challah without a bracha.`});if(gone())return}
 /* any amount is enough; the Rema's custom is a kezayit (Kashrut 11:4, 11:5) */
 o.bit='dough';
 await kept(()=>new Promise(f=>{bake();let fin=0,held=0;const done=()=>{if(fin||gone())return;fin=1;$('#panel').innerHTML='';f('ok')};
  cap('Now I take a little from the dough and put it on the plate.','Any amount is enough. The custom is a piece about the size of an olive.');panel('<button class="btn" data-n>Put a piece on the plate</button>',0);document.body.className='pan sh';shulFit();on('[data-n]',done);
  const e=$('#shul #tnbit'),sv=$('#shul svg'),pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());let s0;
  e.onpointerdown=v=>{held=1;s0=pt(v);try{e.setPointerCapture(v.pointerId)}catch(x){}v.preventDefault()};
  e.onpointermove=v=>{if(!held)return;const p=pt(v);e.setAttribute('transform',`translate(${p.x-s0.x} ${p.y-s0.y})`)};
  e.onpointerup=v=>{if(!held)return;held=0;const p=pt(v);if(Math.hypot(p.x-735,p.y-1100)<130)return done();e.removeAttribute('transform')}}));if(gone())return;
 o.bit='plate';A.cloth();bake();
 /* saying it is a custom many keep, not a duty (Kashrut 11:5) */
 await pickOne('There it is, on the plate.','Many people say “This is challah”. It isn’t required.',[['say','“This is challah”'],['set','Set it down quietly']]);if(gone())return;
 /* it isn't eaten: burnt, or wrapped and put in the bin (Kashrut 11:4, 11:5) */
 let burnt=0;
 for(let c='What do we do with the piece?';;){const q=await pickOne(c,'',shuffle([['bin','Wrap and bin it'],['burn','Burn in the oven'],['eat','Bake and eat it'],['leave','Leave it out']]));if(gone())return;
  if(q==='bin'||q==='burn'){burnt=q==='burn';break}A.no();helped('tea');c=q==='eat'?'It’s challah now, and it isn’t eaten. What do we do with it?':'Someone might eat it by mistake if it’s left about. What do we do with it?'}
 o.bit='';A.good(3);bake();
 await okay(burnt?'It goes on the floor of the oven by itself, not on a baking tray.':'I wrap it up nicely, and then it goes in the bin.','Now the rest of the dough can be baked and eaten.','Cover the dough to rise');if(gone())return;

 /* ================= 2. Meat and milk ================= */
 /* chicken is waited after like meat (Kashrut 26:2); my family's hours, counted in full by the clock (26:3) */
 S.t=1040;A.cloth();
 /* someone there to remind me, so I may eat before Mincha (Tefila 24:6) */
 table(1,1);await okay('Noa: “While it rises: tea with milk? And I’ve made cheesecake.”',D?'“Eat something. I’ll remind you about Mincha.”':'It smells wonderful.','Think about lunch');if(gone())return;
 /* first what we do at home: said once, kept, and said back the next time */
 let fam=LS.get('wait_'+S.who,0);table(1,1);
 if(TN_CUSTOMS.includes(fam))await okay(`In my family we wait ${fam} hours after meat before milk.`,'','Look at the clock');
 else{fam=+await pickOne('In my family we wait…','How long after meat do we wait before milk?',TN_CUSTOMS.map(h=>[String(h),h+' hours']));if(!gone())LS.set('wait_'+S.who,fam)}
 if(gone())return;
 const L4=TN_LUNCH[fam],lunch=L4[Math.random()*L4.length|0],free=lunch+fam*60;
 const had=`I had chicken for lunch, at ${tn_hm(lunch)}.`,HRS=[1,3,5,6];
 table(1,1);await ask(`${had} From when may I have milk?`,`My family waits ${fam} hours.`,shuffle(HRS.map(h=>[String(lunch+h*60),'From '+tn_hm(lunch+h*60)])),String(free),Object.fromEntries(HRS.map(h=>[String(lunch+h*60),`Chicken counts as meat. I count ${fam} full hours from ${tn_hm(lunch)}.`])));if(gone())return;
 const may=S.t>=free,gap=S.t-lunch;
 await ask(`It’s ${clock()}. May I have milk now?`,had,[['yes','Yes, milk now'],['no','Not yet']],may?'yes':'no',may?{no:`It’s been more than ${fam} hours since ${tn_hm(lunch)}. I may.`}:{yes:`It’s only been ${gap/60|0} hours and ${gap%60} minutes. I wait until ${tn_hm(free)}.`});if(gone())return;
 if(!may){await okay('“Black for me, please. I had chicken at lunch.”',`Noa: “Then I’ll wrap your slice, for after ${tn_hm(free)}.”`,'Thank you');if(gone())return}

 /* tea, and the bracha before it */
 table(may,1);const t=await pickOne('Noa: “Which tea?”','',[['roo','Rooibos'],['mint','Mint from the garden']]);if(gone())return;drink=t;const same=m.tea===t;remember('tea',t);
 const served=(cake=may)=>table(cake,0,1,may&&t==='roo'?milk:'');
 served();A.pour();await okay((same?'Noa: “The same as last time.” ':'')+(t==='roo'?(may?'Noa pours the rooibos, with a splash of milk.':'Noa pours the rooibos, black. It smells like home.'):'Noa picks a few mint leaves and pours the water over them.'),may?'The cheesecake has a thin base. Its bracha is Shehakol too.':'','Say Shehakol');if(gone())return;
 /* cheese is Shehakol (Berakhot 8:3); one bracha covers what else of its kind I have in mind (9:5). The cake is the food, so I hold it */
 await sayIt('shehakol');if(gone())return;
 /* afterwards Borei Nefashot for the cheesecake, and nothing more for tea that was sipped (Sam, 31 December) */
 served();let eaten=0;if(may){await okay('I had the cake and my tea in mind together, so one Shehakol covers both.','','Enjoy them');if(gone())return;
  eaten=1;cap('');table(0,0,1);await new Promise(f=>{after('my cheesecake',()=>{document.body.className='pan sh';f()});document.body.className='pan sh';shulFit()});if(gone())return;
  table(0,0,1);await okay('I sipped my tea slowly, so nothing more is said for it.','','Go on');if(gone())return}
 /* what I say here is hers to use, when she has guests (team/designs/friday-evening.md) */
 served(may&&!eaten);const f=await under('Noa: “I’d love to have people here on a Friday evening, but I’ve never done it. What would you do first?”','',[['ask','Ask the people first'],['few','Start small, with three or four friends'],['food','Choose one thing you cook well']]);if(gone())return;remember('fri',f);
 served(may&&!eaten);await okay({ask:'“You’re right. I’ll ask them this week, before I change my mind.”',few:'“Three or four. I can do that. I have four chairs.”',food:'“My chicken soup. That’s settled, then.”'}[f],D?(f==='few'?'“And you three are the first.”':'“And you’re all coming.”'):f==='few'?'“And you’re one of them.”':'“And you’re coming.”','Of course');if(gone())return;

 /* ================= 3. Mincha, for Daniel ================= */
 if(D){
  const[w,H]=META.m_stand,kit=()=>{view('nr_kit',450,`<ellipse cx="450" cy="1180" rx="90" ry="14" fill="#3a2417" opacity=".25"/>${pic('m_stand',450-560*w/H/2,620,560*w/H,560)}`);lookAt(450,900,800)};
  S.t=1090;kit();clk();A.tone(880,.12,.08);
  await okay(`Noa: “It’s ${clock()}. You asked me to remind you about Mincha.”`,`The sun sets at ${tn_hm(TN_SUNSET)} this evening.`,'Thank you');if(gone())return;
  /* from a little after midday (Tefila 24:3); finished before sunset (24:4) */
  kit();await ask('When is the time for Mincha?','',shuffle([['aft','From after midday until sunset'],['night','Any time before I go to bed'],['morn','Only in the morning']]),'aft',{night:'Mincha is the afternoon prayer. I try to finish it before sunset.',morn:'The morning has Shacharit. Mincha comes after midday.'});if(gone())return;
  kit();await ask('How do I say the Amidah?','',shuffle([['stand','Standing, feet together'],['sit','Sitting at the table']]),'stand',{sit:'The Amidah is said standing, with my feet together, and without leaning on anything.'});if(gone())return;
  cap('');await sayIt('tnMincha');if(gone())return;
  kit();await okay('I finish Mincha with the sun still up.','','Say goodbye');if(gone())return}

 hall(1);clk();const out=[m.mez?'My mezuzah is in her doorway.':'Her mezuzot are waiting for a morning.',`I took challah from her dough, ${o.br?'with':'without'} a bracha.`,may?'My wait after chicken was over, so I had cheesecake.':`After my chicken, milk waits until ${tn_hm(free)}.`,...(D?['I davened Mincha before sunset.']:[]),'I’m invited for a Friday evening.'];
 yearEnd('Tea with Noa',out,'Have tea again',()=>teaAt(S.who))}
function teaAt(who,tale){run++;S=fresh(who,2);S.yr='tea';S.tale=tale;S.pose='up';F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';teaTime()}
