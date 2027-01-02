/* ===== TISHA B'AV: the last meal, a low seat, Eichah, and what was lost =====
   Sam, 31 December: "Choose a couple foods, go sit by yourself. Choose where to sit, but it won't let you sit with Ezra on the chair at the table."
   "We learn about the [destruction]." His rule: do, then show, then tell, and what I choose has a consequence later.
   Rebuilt on 1 January 2027, so that I do it and don't read it (team/play-not-read.md). It stays quiet: every action is small and slow, and none of it is a game.
   I fill my plate, sit down on the floor, pack, put four things away, turn the lights down, follow Eichah with a light, turn the stones, turn the pages of the
   kinot, and wait for midday and for the stars. People on the floor: Painter's tisha-floor.png (tools/prep_play5.py). They wear canvas shoes, so those are the ones I put on.
   Shul at night: tisha-shul-night.png is being painted again. When it comes, cut it as tbn, 1000 by 1000, with the bimah in the middle, and it is used at once in place of the floor.
   Halachah: team/sources/tisha-bav-tu-bishvat.md only. Peninei Halacha, Zemanim 6:3 and 6:4 (what happened), 9:1 to 9:3 (the meals, sitting),
   10:2 to 10:4 (the five things, who doesn't fast), 10:8 (shoes), 10:10 (learning), 10:11 (greetings), 10:13 (sitting low), 10:15 (the shul),
   10:16 and 10:17 (tallit, tefillin, kinot, Nachem), 10:19 (afterwards). The verse is Eichah 1:1, from Sefaria.
   Each time I eat, it is played. The earlier meal is the shared meal (meal.js), with no meat, as in the Nine Days (Zemanim 8:13). The last meal, on the floor, uses its parts:
   with bread I wash, say Hamotzi and bentsh (Berakhot 2:11, 2:13, 3:2, 3:6); without, each food has its bracha in order and Borei Nefashot follows (9:8, 10:4).
   An egg is Shehakol (8:3). After the fast the water is alone in front of me, so its Shehakol comes first (9:8, end), then Ha'etz on the apple, and one
   Borei Nefashot for both (10:4, 10:10) */
YEAR.av={n:'Tisha B’Av',s:'A last meal, a low seat and Eichah',b:'Peninei Halacha',src:'Zemanim 6, 9 and 10',c:'#4a4458',own:1,p:[],go:tishaBav};
THUMB.av=()=>`<img src="${IMG.shul3}" alt="" style="object-position:50% 58%;filter:brightness(.34) saturate(.5)"><svg viewBox="-60 -70 120 120"><circle r="52" fill="#ff9d3c2e"/><image href="${IMG.cand}" x="-7" y="-14" width="14" height="64"/><image href="${IMG.flame}" x="-8" y="-46" width="16" height="36"/></svg>`;
function tishaBav(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',pal=W?'Noa':'Ezra',ME=W?'w':'m',PL=W?'n':'e';let q;
 const pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#fade').style.opacity=1;await pause(700);if(gone())return;S.t=t;$('#panel').innerHTML='';cap('');fn&&fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await pause(300)},
  oops=(ui,c,s='')=>{helped('av');ui.say(c,s,1)},low1=(f,d=.9)=>A.tone(f,d,.06,0,'triangle'),
  say=(c,s)=>{cap(c,s||'');shulFit()},
  roomB=(n,x='')=>`<rect x="-3000" y="-3000" width="7000" height="3005" fill="${n?'#4d5877':'#efe6d6'}"/>${tw_deep('living'+n,1200,800,60)}${roomPic('living',n)}${x}`,
  /* the shoes without leather, laid over the ones the weekday figure is painted in (tools/prep_canvas.py). x, y is the floor under me, and h how tall I am */
  cv=(x,y,h)=>{const[a,b]=META[ME+'_stand'],[,c]=META[ME+'_cv'],w=h*a/b;return`<g${o.feet==='rubber'?' style="filter:brightness(.6)"':''}>${pic(ME+'_cv',x-w/2,y-h*c/b,w,h*c/b)}</g>`},
  meCv=(x,y)=>whoAt('living',ME+'_stand',x,y)+cv(x,y,tallAt('living',ME+'_stand',x,y,1)),
  room=(n,x,box)=>boxed(1200,800,roomB(n,x),box),
  /* our shul behind the book that I hold: k the painting, c and a how dark it is */
  over5=(k,c,a)=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="${k==='tbn'?'#1f120c':k==='living'?'#efe6d6':'#a8672c'}"/>${k==='tbn'?pic(k,-120,-620,940,1713):k==='living'?`<g transform="translate(-560 -330) scale(1.35)">${tw_deep('living',1200,800,60)}${roomPic('living','')}</g>`:pic(k,-170,-560,1040,1560)}<rect x="-3000" y="-3000" width="7000" height="7000" fill="${c}" opacity="${a}"/>`,
  dim=a=>`<rect x="-3000" y="-3000" width="9000" height="9000" fill="#0c1545" opacity="${a}" pointer-events="none"/>`,
  has=k=>o.bag.includes(k),
  /* Painter's cushion, lying on the floor: x, y is the middle of its front edge */
  cush=(x,y,w)=>`<ellipse cx="${x}" cy="${y+4}" rx="${w*.54}" ry="${w*.07}" fill="#0a0f2a" opacity=".4"/>${pic('tb_cushion',x-w/2,y-w*.42,w,w*.46,'preserveAspectRatio="none"')}`,
  /* somebody sitting on the floor. back: seen from behind. on: on a cushion */
  sit=(n,x,y,h,back,on,ex='')=>(n===ME&&o.feet==='rubber'&&(back=1),0)||/* the figures seen from the front wear canvas */`<ellipse cx="${x}" cy="${y-2}" rx="${h*.4}" ry="${h*.06}" fill="#0a0f2a" opacity=".35"/>${on?cush(x,y,h*.58):''}<g ${ex}>${figW((back?'tfb_':'tf_')+n,x,y-(on?h*.07:0),h)}</g>`,
  candle=(x,y,lit=1)=>`${lit?`<circle cx="${x}" cy="${y-84}" r="90" fill="#ffb84a" opacity=".2"/>`:''}<ellipse cx="${x}" cy="${y}" rx="22" ry="6" fill="#b08a3e" stroke="#3a2417" stroke-width="3"/>${pic('cand',x-9,y-72,18,70)}${lit?pic('flame',x-12,y-108,24,46):''}`,
  /* Painter's book, with its cover in another colour. x, y is its middle; 80 wide at s 1 */
  book=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="27" rx="44" ry="6" fill="#0a0f2a" opacity=".3"/>${pic('tb_book',-40,-29,80,57.4)}${c?`<path d="M0 -28.5L39.5 -18.5L1.5 19.5L-39.5 8z" fill="${c}" opacity=".72"/>`:''}</g>`,
  glassS=(x,y,full=1)=>`<g transform="translate(${x} ${y})"><ellipse cy="50" rx="32" ry="7" fill="#3a2417" opacity=".25"/><path d="M-26 -48h52l-7 96h-38z" fill="#dff1ff99" stroke="#3a5a70" stroke-width="4"/>${full?'<path d="M-22 -16h44l-4 60h-36z" fill="#7fc1e8"/>':''}</g>`;
 S.L=S.Ls=1;NO=0;

 /* ---- 1. The afternoon before: an ordinary meal first (9:1) ---- */
 await next(780,()=>room('',thingS('sofa','The window seat',70,420,210,170)+thingS('table','The table',440,440,330,190),[40,160,780,600]));if(gone())return;
 await tapFor('av','It’s the afternoon before Tisha B’Av. Tonight and tomorrow we remember that both Temples were destroyed.','The fast begins at sunset, and I’m hungry now.',['table'],{sofa:'I don’t save myself for one big meal at the end. I eat properly now. The last meal is small and plain.'});if(gone())return;
 {const r=await meal({at:'home',bread:'loaf',food:['soup','salad'],teach:1,k:'av'});if(gone()||!r||r.left)return}

 /* ---- the last meal: I fill my plate by hand. One cooked dish, no meat, no fish, no wine ---- */
 const EGP=[442,665,292],AT={bread:[524,520],egg:[599,511],lentils:[676,520],veg:[513,574],fruit:[591,581],potato:[668,579]},
  ON={bread:[122,120],egg:[332,130],lentils:[545,120],veg:[760,120],fruit:[122,330],chicken:[332,330],fish:[545,330],potato:[760,330],wine:[800,600]},
  NMF={bread:'The bread',egg:'The boiled egg',lentils:'The lentils',veg:'The raw salad',fruit:'The apple',chicken:'The chicken',fish:'The fish',potato:'The potatoes',wine:'The wine'},COOK={egg:'the egg',lentils:'the lentils',potato:'the potatoes'},
  fd=k=>{const g=s=>`<g stroke="#4a2c1c" stroke-width="3" stroke-linejoin="round">${s}</g>`;
   return k==='bread'?pic('tb_bread',-46,-32,92,61.6):k==='fruit'?pic('tb_apple',-34,-38,68,72.4):k==='egg'?pic('tb_egg',-27,-36,54,64.9):k==='lentils'?pic('tb_lentils',-43,-36,86,68):
   k==='veg'?g('<path d="M-44 10L22 -22q14 2 10 16z" fill="#ef8a2c"/><ellipse cx="14" cy="16" rx="34" ry="13" fill="#7fae4a"/><circle cx="-16" cy="-14" r="15" fill="#d9493c"/>'):
   k==='chicken'?pic('ml_chick',-62,-44,124,88):
   k==='fish'?pic('fy_fish',-64,-38,128,75.5):
   k==='potato'?g('<ellipse cx="-18" cy="6" rx="24" ry="19" fill="#d9a04a"/><ellipse cx="20" cy="8" rx="23" ry="18" fill="#e3ae57"/><ellipse cx="2" cy="-14" rx="22" ry="17" fill="#cf9440"/>'):
   pic('sh_wine',-26,-130,52,190)},
  food=k=>`<g transform="translate(${AT[k][0]} ${AT[k][1]})">${fd(k)}</g>`,
  plateS=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="12" rx="140" ry="96" fill="#3a2417" opacity=".25"/>${pic('tb_plate',-138,-99.5,276,199)}</g>`;
 {const on=new Set;await next(1035);if(gone())return;
  o.meal=(await byHand({W:900,H:860,box:[50,40,830,790],say:'Just before sunset comes the seudah mafseket, the last meal. It’s small and plain.',sub:'I put a couple of things on my plate, and then pick it up.',back:()=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#8a5c38"/><path d="M-3000 60h7000M-3000 420h7000M-3000 860h7000" stroke="#6b452a" stroke-width="5"/>${Object.entries(ON).map(([k,[x,y]])=>k==='wine'||k==='bread'||k==='lentils'?'':`<ellipse cx="${x}" cy="${y+30}" rx="98" ry="32" fill="#3a2417" opacity=".2"/>${pic('tb_plate',x-99,y-42,198,120,'preserveAspectRatio="none"')}`).join('')}<ellipse cx="${ON.bread[0]}" cy="${ON.bread[1]+30}" rx="64" ry="12" fill="#3a2417" opacity=".3"/><ellipse cx="${ON.wine[0]}" cy="${ON.wine[1]+58}" rx="34" ry="8" fill="#3a2417" opacity=".3"/>${plateS(420,650,1.25)}`,
    things:()=>[...Object.keys(ON).map(k=>{const i=on.has(k),[x,y]=i?[420+(AT[k][0]-595)*1.25,650+(AT[k][1]-545)*1.25]:ON[k];return{k,x:x-(i?60:95),y:k==='wine'?y-160:y-(i?55:75),w:i?120:190,h:k==='wine'?250:i?105:150,art:`<g transform="translate(${x} ${y}) scale(${(k==='chicken'?1:1.15)*(i?1:1.3)})">${fd(k)}</g>`,name:NMF[k]+(i?', on my plate':''),dot:i?0:undefined}}),
     on.size&&{k:'plate',x:240,y:730,w:360,h:96,name:'Pick up my plate',tap:ui=>{if(on.size<2)return oops(ui,'I’m fasting until tomorrow night.','I put at least two things on my plate.');A.good(2);ui.done(Object.keys(NMF).filter(k=>on.has(k)).join(','))}}],
    places:k=>on.has(k)?{back:[ON[k][0]-80,ON[k][1]-70,160,140,'Back in its place']}:{plate:[200,510,440,240,'My plate']},
    drop:(k,p,ui)=>{if(p==='back'){on.delete(k);ui.say('');return 1}
     const bad={chicken:['No meat at the last meal.','The chicken goes back in the fridge.'],fish:['No fish at the last meal either.'],wine:['No wine at the last meal.']}[k];if(bad){oops(ui,...bad);return 0}
     const c=[...on].find(z=>COOK[z]);if(COOK[k]&&c){oops(ui,'Only one cooked dish.',`${COOK[c][0].toUpperCase()+COOK[c].slice(1)} and ${COOK[k]} are both cooked.`);return 0}on.add(k);A.cloth();ui.say('');return 1}})).split(',');if(gone())return}

 /* ---- 2. where to sit: on the floor, and alone (9:3) ---- */
 const plate5=(x,y)=>`<g transform="translate(${x} ${y}) scale(.43)">${plateS(0,0)}<g transform="translate(-595 -545)">${o.meal.map(food).join('')}</g></g>`;
 await next(1045,()=>room('',whoAt('living',W?'noa1':'ez1',860,745)+thingS('tp','The chair beside '+pal,690,500,90,150)+thingS('tm','A chair on my own',430,500,100,140)+thingS('fp','The floor beside '+pal,930,690,120,90)+thingS('fm','The floor in the corner, on my own',170,660,170,110),[130,190,930,600]));if(gone())return;
 await tapFor('av',`${pal} has come round. “Come, sit with me at the table.”`,'I have my plate. Where do I sit?',['fm'],{tp:'Not at the table tonight. For this meal I sit on the floor, and on my own.',fp:'The floor is right. But for this meal each of us sits alone, even in the same house.',tm:'On my own is right. But for this meal I sit low, on the floor.'});if(gone())return;
 /* seen from behind, because they still have their own shoes on */
 const corners=()=>room('',sit(ME,255,760,250,1)+plate5(430,752)+sit(PL,930,752,245,1)+thingS('pl','My plate',345,680,170,115,'',[430,722]),[100,300,980,490]);
 A.cloth();corners();await pickOne(`${pal}: “Of course. I’ll take the other corner.”`,'We sit apart, and we don’t chat.',[]);if(gone())return;
 {const BR={egg:'shehakol',lentils:'haadamah',veg:'haadamah',fruit:'haetz',potato:'haadamah'},
   /* Painter's floor, close up. Its plate is emptied, and what I chose lies on it */
   floor=(l,cup)=>box7(900,1350,`${[1,2699].map(y=>`<g transform="matrix(1 0 0 -1 0 ${y})">${pic('egg_floor',0,0,900,1350)}</g>`).join('')}${pic('egg_floor',0,0,900,1350)}${pic('egg_bare',EGP[0]-EGP[2],EGP[1]-EGP[2],EGP[2]*2,EGP[2]*2)}<g transform="translate(${EGP[0]} ${EGP[1]}) scale(1.75) translate(-595 -545)">${l.map(k=>`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${NMF[k]}">${food(k)}<rect x="${AT[k][0]-50}" y="${AT[k][1]-45}" width="100" height="90" fill="transparent"/></g>`).join('')}</g>${cup?`<ellipse cx="760" cy="1180" rx="88" ry="15" fill="#3a2417" opacity=".3"/>${pic('o_natla',655,1008,202,177.6)}${TP('cup',650,1000,212,190,'The washing cup')}`:''}`,cup?[90,340,800,880]:[90,340,710,680],2),
   left=[...o.meal],munch=k=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8);left.splice(left.indexOf(k),1);floor(left)};
  if(left.includes('bread')){floor(left,1);await tapFor('av','There’s bread, so I wash first.','',['cup'],{bread:'I wash my hands before Hamotzi.',x:'The bread comes first, and before it I wash my hands.'});if(gone())return;
   await mealWash(1,'av');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
   floor(left);await tapFor('av','','',['bread'],{x:'First the bread.'});if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;munch('bread');
   let c='Hamotzi covers everything I eat with the bread.';while(left.length){q=await tapFor('av',c,'',left);if(gone())return;c='';munch(q)}
   cap('');await mealBentsh([],{});if(gone())return}
  else{await nosh(gone,{k:'av',things:left.map(k=>[k,BR[k]]),draw:l=>floor(l)});if(gone())return}}

 /* ---- what I take to shul, while there's still time ---- */
 const bottle='<ellipse cy="52" rx="28" ry="6" fill="#0a0f2a" opacity=".3"/><g stroke="#241a20" stroke-width="3"><rect x="-22" y="-34" width="44" height="86" rx="14" fill="#8fc4d8"/><rect x="-11" y="-50" width="22" height="18" fill="#2f6fd6"/></g>';
 {const IT={eichah:['A book of Eichah',420,book(0,14,0,1)],cushion:['A low cushion',590,cush(0,40,144)],torch:['A small torch',760,`<g transform="translate(-760 -690)">${thingAt('living','tb_torch',760,735,1)}</g>`],water:['A bottle of water',890,bottle]},in1=new Set;await next(1075);if(gone())return;
  o.bag=(await byHand({W:1200,H:800,box:[330,330,720,460],say:'In a little while I’ll walk to shul. It will be dark there, and we’ll sit low.',sub:'I put what I want in my bag, and then pick it up.',back:()=>roomB(''),
   things:()=>[...Object.entries(IT).filter(([k])=>!in1.has(k)).map(([k,[name,x,art]])=>({k,x:x-65,y:640,w:130,h:110,art:`<g transform="translate(${x} 690)">${art}</g>`,name})),{k:'bag',x:930,y:560,w:120,h:200,art:`<ellipse cx="990" cy="752" rx="70" ry="10" fill="#0a0f2a" opacity=".3"/><path d="M956 640Q958 570 990 570T1024 640" fill="none" stroke="#3a2417" stroke-width="12"/><path d="M956 640Q958 570 990 570T1024 640" fill="none" stroke="#8f7a55" stroke-width="6"/><path d="M930 630H1050L1040 750H940z" fill="#c9b184" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>${in1.size?'<path d="M944 632Q990 608 1036 632z" fill="#4a3a5c" stroke="#3a2417" stroke-width="3"/>':''}`,name:'My bag. I’m ready',dot:[990,690],tap:ui=>{A.cloth();ui.done([...in1].join(',')||'none')}}],
   places:()=>({bag:[925,550,130,215,'My bag']}),drop:(k,p,ui)=>{if(k==='water'){oops(ui,'The water stays here.','From sunset I don’t drink until the stars come out tomorrow.');return 0}in1.add(k);A.cloth();ui.say('');return 1}})).split(',');if(gone())return}

 /* ---- 3. sunset. The five things: four of them I put away (10:2) ---- */
 {const sh=W?'o_flats':'o_shoes',T={water:['My glass of water',560,g=>`<g transform="translate(0 3) scale(.52)">${glassS(0,0)}</g>`,490],soap:['The soap and towel',655,()=>'<path d="M-44 -4h88v22h-88z" fill="#a9c4cf" stroke="#3a2417" stroke-width="3"/><path d="M-44 7h88" stroke="#fff" stroke-width="3"/><rect x="-24" y="-24" width="48" height="20" rx="9" fill="#f3e3a6" stroke="#3a2417" stroke-width="3"/>',490],
    cream:['The hand cream',745,()=>'<rect x="-24" y="-12" width="48" height="30" rx="5" fill="#f4f0e6" stroke="#3a2417" stroke-width="3"/><rect x="-27" y="-24" width="54" height="14" rx="4" fill="#d59aa6" stroke="#3a2417" stroke-width="3"/>',490],leather:['My leather shoes',640,()=>W?pic(sh,-44,-58,88,104):`<g transform="translate(-640 -700)">${thingAt('living','tb_leather',640,744,1)}</g>`,700],
    eichah:['The book of Eichah',780,()=>book(0,8,0,1.03),715],cushion:['The low cushion',500,()=>cush(0,26,146),715]},away=new Set,
   WHY={eichah:['We read Eichah tonight.','It isn’t one of the five.'],cushion:['A low seat is fine.','It’s how we sit until midday.']},SAYS={water:'Eating and drinking.',soap:'Washing.',cream:'Creams and oils.',leather:'Leather shoes.'};
  await next(1092);if(gone())return;
  await byHand({W:1200,H:800,box:[300,290,620,500],say:'The sun is going down. From now until the stars come out tomorrow, five things wait.',sub:'Four of them are here. I put them away in the cupboard.',back:()=>roomB('_n')+'<rect x="470" y="508" width="350" height="26" rx="8" fill="#6e4b34" stroke="#241a20" stroke-width="4"/><path d="M500 534V664M790 534V664" stroke="#4f3424" stroke-width="16" stroke-linecap="round"/>',
   things:()=>Object.entries(T).filter(([k])=>!away.has(k)).map(([k,[name,x,art,y]])=>({k,x:x-46,y:y-62,w:92,h:118,art:`<g transform="translate(${x} ${y})">${art()}</g>`,name})),places:()=>({cup:[325,478,145,120,'The cupboard']}),
   drop:(k,p,ui)=>{if(WHY[k]){oops(ui,...WHY[k]);return 0}away.add(k);A.door();low1(262-away.size*18);ui.say(SAYS[k],away.size===4?'The fifth is for married people: husband and wife don’t come close tonight.':'');if(away.size===4)ui.wait(3600).then(()=>ui.done('away'));return 1}});if(gone())return}
 /* shoes without leather (10:8) */
 {const pair=(k,n,x)=>thingS(k,n,x-62,560,124,112,`<ellipse cx="${x}" cy="638" rx="46" ry="6" fill="#0a0f2a" opacity=".35"/><g data-cm="3.2">${nearAt(3.2,'tb_'+k,x,642)}</g>`,[x,604]);
  await next(1094,()=>room('_n',`<path d="M400 636H840V666H400z" fill="#6e4b34" stroke="#241a20" stroke-width="4"/><path d="M420 666V764M820 666V764" stroke="#4f3424" stroke-width="14"/><path d="M406 742H834" stroke="#4f3424" stroke-width="10"/>`+pair('leather','The brown pair',484)+pair('canvas','The canvas shoes',620)+pair('rubber','The rubber sandals',756),[380,470,480,330]));if(gone())return;
  o.feet=await tapFor('av','I’m in my socks. What do I put on?','',['canvas','rubber'],{leather:'These are leather too.'});if(gone())return;A.cloth();
  room('_n',sit(ME,600,765,280,0),[330,330,580,450]);say(o.feet==='rubber'?'Rubber sandals. No leather in them.':'Canvas shoes. No leather in them.','Someone who is ill doesn’t fast, and nor does a woman who had a baby in the last thirty days.');await pause(4200);if(gone())return}

 /* ---- 4. night in shul. The lights go down before Eichah, and the curtain comes off the ark before Ma'ariv (10:15, 10:17) ---- */
 const LAMP=[[265,'l1'],[372,'l2'],[628,'l3'],[735,'l4']],
  lampS=(x,on)=>`<path d="M${x} -400V52" stroke="#5a4220" stroke-width="4"/>${on?`<circle cx="${x}" cy="84" r="86" fill="#ffd98a" opacity=".38"/>`:''}<path d="M${x-26} 74Q${x} 34 ${x+26} 74z" fill="#b08a3e" stroke="#3a2417" stroke-width="3"/><path d="M${x-22} 74H${x+22}Q${x+16} 104 ${x} 106Q${x-16} 104 ${x-22} 74z" fill="${on?'#fff3c4':'#5f5a5c'}" stroke="#3a2417" stroke-width="3"/>`,
  doorsS='<path d="M440 56H560V207H440z" fill="#8a5a33" stroke="#3a2417" stroke-width="3"/><path d="M500 56V207M452 70h36v56h-36zM512 70h36v56h-36zM452 138h36v56h-36zM512 138h36v56h-36z" fill="none" stroke="#3a2417" stroke-width="3"/><path d="M493 128v12M507 128v12" stroke="#d9b25f" stroke-width="5" stroke-linecap="round"/>',
  kidChair=(x,y)=>`<ellipse cx="${x}" cy="${y+2}" rx="38" ry="7" fill="#0a0f2a" opacity=".4"/><path d="M${x-26} ${y}V${y-36}M${x+26} ${y}V${y-36}M${x-26} ${y-36}V${y-84}M${x+26} ${y-36}V${y-84}" stroke="#3a2417" stroke-width="9" stroke-linecap="round"/><path d="M${x-26} ${y}V${y-36}M${x+26} ${y}V${y-36}M${x-26} ${y-36}V${y-84}M${x+26} ${y-36}V${y-84}" stroke="#c98a42" stroke-width="5" stroke-linecap="round"/><path d="M${x-32} ${y-44}H${x+32}V${y-32}H${x-32}zM${x-28} ${y-82}H${x+28}V${y-68}H${x-28}z" fill="#c98a42" stroke="#3a2417" stroke-width="3"/>`,
  night=(bare,x='',lamps=[])=>floor5(1,0)+SIDE5(1)+MECH5(1)+(bare?doorsS:'')+LAMP.map(([a,k])=>lampS(a,lamps.includes(k))).join('')+x;
 {const on=new Set(['l1','l2','l4']);await next(1130);if(gone())return;
  const sky=()=>night(0,'',[...on,'l3'])+dim(.42-on.size*.13);
  await byHand({W:1000,H:1000,box:[150,20,700,560],say:'I’m early, and the gabbai asks me to turn down the lights.',sub:'He leaves one on, so that people can find their way.',back:sky,things:()=>[...on].map(k=>({k,x:LAMP.find(a=>a[1]===k)[0]-50,y:30,w:100,h:110,name:'A lamp',dot:[LAMP.find(a=>a[1]===k)[0],88],tap:ui=>{on.delete(k);low1(200+on.size*30,1.4);ui.draw();if(!on.size){ui.say('');ui.wait(900).then(()=>ui.done('dim'))}}}))});if(gone())return;
  if(!W){boxed(1000,1000,night(0,thingS('cur','The curtain of the ark',436,50,128,160),['l3'])+dim(.3),[250,20,500,460]);await pickOne('The curtain comes off the ark for tonight.','I take it down.',[]);if(gone())return;A.cloth();
   boxed(1000,1000,night(1,manS('m_stand',600,420,190)+cv(600,420,190),['l3'])+dim(.36),[250,20,500,460]);cap('');shulFit();await pause(2200);if(gone())return}}
 /* a low seat (10:13) */
 /* Painter's shul on this night (tbn, 1024 wide): women on the left and men on the right of the mechitza, low and facing the bare ark. I sit in front, on my own side */
 const MX=W?225:755,MY=1800,big=(x,y,z,a)=>`<g transform="translate(${x} ${y}) scale(${z}) translate(${-x} ${-y})">${a}</g>`,
  shul5=(me,x='',bx)=>boxed(1024,1866,pic('tbn',0,0,1024,1866)+me+x,bx||[W?0:500,1180,W?470:524,686],1),
  seatMe=()=>o.seat==='chair'?big(MX,MY,2.5,kidChair(MX,MY))+sit(ME,MX,MY-50,330,1):sit(ME,MX,MY,340,1,o.seat==='cushion');
 await next(1140);if(gone())return;
 {const Y=MY-20,spots=[['chair','A child’s chair',MX-130],has('cushion')?['cushion','My cushion',MX+10]:['floor','The bare floor',MX+10]];
  shul5('',`<svg x="${MX+100}" y="${Y-150}" width="140" height="150" viewBox="0 0 74 69" preserveAspectRatio="none">${pic('pewb',0,0,318,69,'style="filter:brightness(.55)"')}</svg>`+thingS('pew','A pew by the wall',MX+90,Y-170,150,190,'')+spots.map(([k,n,x])=>thingS(k,n,x-68,Y-150,136,170,k==='chair'?big(x,Y,1.9,kidChair(x,Y)):k==='cushion'?cush(x,Y,140):'',[x,Y-60])).join(''));
  q=await tapFor('av',W?'The curtain is off the ark tonight. Where do I sit?':'Where do I sit?','',['chair','cushion','floor'],{pew:'Not up on the bench tonight. We sit low.'});if(gone())return;o.seat=q}
 A.cloth();shul5(seatMe()+(W?sit(PL,400,MY-16,310,1,1):sit(PL,935,MY+6,320,1,1)),'',[W?0:500,1330,W?470:524,520]);
 /* no greetings (10:11). These are words, so they're buttons */
 {const PK=[['bright','“Hi! Good, thanks, and you?”'],['soft','“Hello,” quietly, with a nod'],['none','I look away and say nothing']];
  await until('av',`${pal} comes in late and leans over. “Hi! How are you?”`,'',PK,'soft',{bright:'Today we don’t greet each other. If someone greets me, I answer softly.',none:'If someone greets me, I answer softly.'});if(gone())return;
  low1(196);say(`${pal} nods back, and sits down.`);await pause(1800);if(gone())return}
 /* Eichah: one light, and I move it along with the reader (1:1, from Sefaria) */
 {const L=[['a','אֵיכָה יָשְׁבָה בָדָד','Eichah yashvah vadad','How lonely sits'],['b','הָעִיר רַבָּתִי עָם','ha’ir rabati am','the city that was full of people.'],['c','הָיְתָה כְּאַלְמָנָה','hayetah ke’almanah','She has become like a widow.']],
   pg=n=>boxed(700,pageH(3)+60,`${over5('tbn','#0c1030',.5)}`+pageS(30,L.map((l,i)=>[...l,0,i>=n]),'Eichah 1:1')+`<defs><radialGradient id="tl5" gradientUnits="userSpaceOnUse" cx="361" cy="${168+Math.max(0,n-1)*142}" r="${has('torch')?330:250}" gradientTransform="translate(0 ${(168+Math.max(0,n-1)*142)*.5}) scale(1 .5)"><stop offset="0" stop-color="#0c1030" stop-opacity="${n?0:.4}"/><stop offset=".45" stop-color="#0c1030" stop-opacity="${n?.05:.4}"/><stop offset="1" stop-color="#0c1030" stop-opacity=".58"/></radialGradient></defs><rect x="-3000" y="-3000" width="7000" height="7000" fill="url(#tl5)" pointer-events="none"/>${L.map((l,i)=>i===n?`<circle cx="650" cy="${168+n*142}" r="10" fill="#fff" stroke="#ffffff66" stroke-width="9" pointer-events="none"/>`:'').join('')}`,[0,0,700,pageH(3)+60]);
  await next(1150,()=>pg(0));if(gone())return;let c=has('eichah')?(has('torch')?'After Ma’ariv we read Eichah. I move my torch along with the reader.':'After Ma’ariv we read Eichah. We share one small light, and I move it along with the reader.'):`After Ma’ariv we read Eichah. I didn’t bring a book, so ${pal} holds ${W?'hers':'his'} between us, and I move the light.`;
  for(let n=0;n<3;){q=await pickOne(c,'',[]);if(gone())return;if(q!==L[n][0]){A.no();helped('av');wrongCap();c='The reader isn’t there yet.';continue}n++;c='';[196,175,165].forEach((f,i)=>A.tone([f,f*.94,f*.84][n-1]||f,1.1,.05,i*.55,'triangle'));pg(n);await pause(1900);if(gone())return}
  say('He reads on, to the end of the book.');await pause(2200);if(gone())return}

 /* ---- 5. learning about what was lost (10:10) ---- */
 const BOOK={mel:['Melachim','“Melachim” tells of the first Temple, how it stood and how it was destroyed.','#3f4a72'],git:['Gittin','In Gittin, the Gemara tells stories of how Jerusalem and the second Temple were lost.','#6a3f3a'],iyov:['Iyov','Iyov loses everything he has, and asks why.','#3d5a4a'],laws:['Mourning','The laws of mourning: what a person does after someone close has died.','#4a3a5c'],fun:['Funny stories','','#d08a2e']};
 {const K=shuffle(Object.keys(BOOK));await next(1200,()=>boxed(900,760,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#4a3526"/><path d="M60 40H840V720H60z" fill="#3a2a1e" stroke="#241a14" stroke-width="6"/><path d="M40 366H860V394H40zM40 704H860V732H40z" fill="#7a5638" stroke="#241a14" stroke-width="4"/>`+K.map((k,i)=>{const r=i<3?0:1,x=i<3?100+i*240:220+(i-3)*240,y=r?434:96,[n,,c]=BOOK[k];return thingS(k,n,x,y,210,270,`<path d="M${x} ${y}H${x+210}V${y+270}H${x}z" fill="${c}" stroke="#1d1710" stroke-width="4" stroke-linejoin="round"/><path d="M${x+20} ${y}V${y+270}" stroke="#1d1710" stroke-width="3" opacity=".6"/><path d="M${x+36} ${y+20}H${x+194}V${y+250}H${x+36}z" fill="none" stroke="#e0c36a" stroke-width="3" opacity=".8"/>${n.split(' ').map((w,j,a)=>`<text x="${x+115}" y="${y+146-(a.length-1)*18+j*38}" text-anchor="middle" font-size="31" fill="#f4e6bd" font-family="Lexend,sans-serif">${w}</text>`).join('')}`,[x+115,y+214])}).join(''),[40,20,820,720]));if(gone())return;
  o.book=await tapFor('av','At home, I learn a little before bed.','What do I take from the shelf?',['mel','git','iyov','laws'],{fun:'Not today. We only learn sad things.'});if(gone())return;A.page()}
 /* five fallen stones, for the five things that happened (6:3). I turn them over in whatever order I like */
 const STONE=[['wild',190,590,'The|wilderness','After Egypt, a whole generation was told that it would not go into the Land.'],['one',360,590,'First|Temple','The first Temple, in Jerusalem, was destroyed.'],['two',530,590,'Second|Temple','It was built again. On the same day, the second Temple was destroyed too.'],
  ['beitar',272,710,'Beitar','The city of Beitar fell.'],['plough',448,710,'Jerusalem','Jerusalem was ploughed over, like a field.']],seen=new Set();
 const stones=now=>{const wall=[[120,420,110],[232,420,96],[120,372,90],[212,372,70],[120,324,62],[490,420,120],[612,420,100],[560,372,86],[648,372,64],[640,324,72],[330,452,60]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="#a8906a" stroke="#4a3a2c" stroke-width="3"/>`).join('');
  boxed(720,900,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#1a1d3c"/><rect x="-2000" y="470" width="5000" height="3000" fill="#4a3c36"/>${wall}${STONE.map(([k,x,y,n])=>{const r=seen.has(k);return`<path d="M${x-72} ${y+40}l8 -68l44 -20l72 8l20 40l-10 42z" fill="${r?'#e0c794':'#8d7a62'}" stroke="${k===now?'#ffc75e':'#2e241e'}" stroke-width="${k===now?7:3}" stroke-linejoin="round"/>${r?`<text text-anchor="middle" font-size="21" font-weight="700" fill="#3a2417">${n.split('|').map((t,i,a)=>`<tspan x="${x+4}" y="${y+14-(a.length-1)*13+i*26}">${t}</tspan>`).join('')}</text>`:''}${!r?TP(k,x-72,y-50,144,92,'A fallen stone'):''}`}).join('')}`,now===0?[90,520,540,245]:[90,310,540,470])};
 {await next(1210,()=>stones());if(gone())return;let c=BOOK[o.book][1],s1='Five things happened on this day. I turn over the stones.';
  while(seen.size<5){q=await pickOne(c,s1,[]);if(gone())return;const s=STONE.find(v=>v[0]===q);if(!s)continue;seen.add(q);low1(147,.8);stones(q);c=s[4];s1=''}
  say(c);await pause(2600);if(gone())return;say('Hatred for no reason weakened Jerusalem.');await pause(2600);if(gone())return;stones(0)}
 o.kind=await pickOne('Have I been cold to someone, for no good reason?','',[['write','“Yes. After the fast I’ll write to them.”'],['talk','“I’ll watch how I talk about people.”'],['think','“I’m not sure. I’ll think about it.”']]);if(gone())return;
 await next(1230,()=>room('_n',sit(ME,540,755,270,0,has('cushion'))+book(740,742,BOOK[o.book][2],1.05)+thingS('can','The candle',810,600,120,170,candle(870,752),[870,620]),[330,330,660,460]));if(gone())return;
 await pickOne('I close the book, and put out the light.','',[]);if(gone())return;A.noise(900,.3,.04,0,.6);room('_n',sit(ME,540,755,270,0,has('cushion'))+book(740,742,BOOK[o.book][2],1.05)+candle(870,752,0)+dim(.5),[330,330,660,460]);cap('');shulFit();await pause(1700);if(gone())return;

 /* ---- 6. the morning. Tallit and tefillin wait until Mincha (10:17) ---- */
 const KIN='#5a2f3c',onB=x=>roomB('',/* the painted top, close to me */tw_table(584,1700,-230)+x),
  T6=(k,n,x,a)=>thingS(k,n,x-60,500,120,112,`<ellipse cx="${x}" cy="610" rx="50" ry="6" fill="#3a2417" opacity=".3"/><g data-cm="4.5">${a}</g>`,[x,560]),sidA=x=>pic('o_siddur',x-54,508,108,100),tefA=x=>pic('o_tefillin',x-62,520,124,89);
 if(W){await next(480,()=>boxed(1200,800,roomB('',meCv(620,760)+thingS('home','A low place on the floor',230,640,170,130,`${has('cushion')?cush(315,750,146):''}${book(390,714,KIN,1)}`,[315,710])+thingS('door','The front door',1030,160,130,480)),[200,210,960,580]));if(gone())return;
  q=await pickOne('In the morning I sit low again, and say kinot. Here, or in shul?','',[]);if(gone())return;o.at=q==='door'?'shul':'home';if(q==='door')A.door()}
 else{o.at='shul';const got=new Set,dr=()=>boxed(1200,800,onB((got.has('tef')?'':T6('tef','My tefillin',470,tefA(470)))+(got.has('sid')?'':T6('sid','My siddur',620,sidA(620)))+(got.has('kin')?'':T6('kin','The kinot',770,`<g data-cm="3.2">${book(770,578,KIN,1.08)}</g>`))),[360,330,530,450]);
  await next(480,dr);if(gone())return;let c='It’s morning. What do I take for Shacharit?';
  while(got.size<2){q=await pickOne(c,'',[]);if(gone())return;if(q==='tef'){A.no();helped('av');wrongCap();o.reached=1;c='Not this morning. Tallit and tefillin wait until Mincha today.';continue}if(q!=='sid'&&q!=='kin')continue;got.add(q);A.cloth();dr();c=''}}
 /* the kinot: I turn the pages, and the morning goes by. The first page is the opening of Eli Tziyon */
 {const P=[545,590,640,690],pg=n=>{const L=!n?[['a','אֱלִי צִיּוֹן וְעָרֶיהָ','Eli Tziyon ve’areha','Weep, Zion, with your cities,'],['b','כְּמוֹ אִשָּׁה בְּצִירֶיהָ','kemo ishah betzireha','like a woman giving birth.']]:[],H=pageH(2);
    boxed(700,H+60,`${over5(o.at==='home'?'living':'tbn','#3a3550',[.34,.24,.14,.06][n])}`+(n?`<path d="M14 22H686V${H+38}H14z" fill="${KIN}" stroke="#1d1710" stroke-width="4"/><path d="M30 30H670V${H+30}H30z" fill="#fbf3dc" stroke="#8a7750" stroke-width="3"/><path d="M30 30H52V${H+30}H30z" fill="#e6d8b4"/><path d="${[...Array(9)].map((_,i)=>`M${600-(i%3===2?0:0)} ${86+i*34}H${110+(i*n*71)%190}`).join('')}" stroke="#8d8069" stroke-width="9" stroke-linecap="round" opacity=".55"/>`:pageS(30,L,'Kinot').replace('#27406e',KIN))+(n<3?thingS('turn','Turn the page',30,H-90,140,120,`<path d="M30 ${H-60}L120 ${H+30}H30z" fill="#e6d8b4" stroke="#8a7750" stroke-width="3"/>`,[72,H]):''),[0,0,700,H+60])};
  /* Painter's shul by day: the same people in the same places as last night, and the sun on the floor */
  if(o.at==='shul'){await next(P[0],()=>{view('ti_day',W?300:740,TP('me',...(W?[232,1240,200,275,'My place on the floor']:[610,1250,225,275,'My place on the floor'])));lookAt(W?300:740,1130,620)});if(gone())return;
   await pickOne('','',[]);if(gone())return;A.cloth()}
  await next(P[0],()=>pg(0));if(gone())return;let c=o.at==='shul'?'We say kinot: sad poems, for what was lost.':'I daven Shacharit at home, sit low, and say kinot: sad poems, for what was lost.',s1='';
  for(let n=0;n<3;){q=await pickOne(c,s1,[]);if(gone())return;n++;A.page();low1([196,175,165][n-1],1.2);S.t=P[n];$('#clk').textContent=clock();pg(n);c='';s1='';cap('');await pause(900);if(gone())return}}
 /* midday: I sit low until then (10:13). In Cape Town midday is at about ten to one at this time of year */
 {let t=700;const hand=()=>{const m=t%60*6,h=(t/60%12)*30;return`<circle cx="720" cy="190" r="56" fill="#fbf3dc" stroke="#3a2417" stroke-width="7"/>${[...Array(12)].map((_,i)=>`<path d="M720 145v7" transform="rotate(${i*30} 720 190)" stroke="#3a2417" stroke-width="4"/>`).join('')}<path d="M720 190V163" transform="rotate(${h} 720 190)" stroke="#3a2417" stroke-width="7" stroke-linecap="round"/><path d="M720 190V150" transform="rotate(${m} 720 190)" stroke="#3a2417" stroke-width="4" stroke-linecap="round"/><circle cx="720" cy="190" r="5" fill="#3a2417"/>`},
   chairS=(x,y,r)=>`<ellipse cx="${x}" cy="${y+4}" rx="76" ry="10" fill="#3a2417" opacity=".3"/><g transform="translate(${x} ${y}) ${r?'translate(-70 -44) rotate(90) translate(0 -20)':''}"><path d="M-44 0V-92M44 0V-92M-44 -92V-210M44 -92V-210" stroke="#3a2417" stroke-width="15" stroke-linecap="round"/><path d="M-44 0V-92M44 0V-92M-44 -92V-210M44 -92V-210" stroke="#a5713f" stroke-width="9" stroke-linecap="round"/><path d="M-54 -104H54V-84H-54zM-46 -206H46V-182H-46zM-46 -160H46V-142H-46z" fill="#a5713f" stroke="#3a2417" stroke-width="3"/></g>`,
   dr=up=>room('',hand()+(up?meCv(560,760):sit(ME,500,755,260,0,has('cushion')))+(up?chairS(800,750,0):thingS('chair','The chair, lying on its side',690,620,230,140,chairS(765,748,1),[790,690])+thingS('clock','The clock',650,125,140,140,'',[720,190])),[330,120,640,670]);
  S.t=700;await next(700,()=>dr(0));if(gone())return;let c='How long do I sit low?',s1='';
  for(;;){q=await pickOne(c,s1,[]);if(gone())return;s1='';if(q==='chair'){if(t>=772)break;A.no();helped('av');wrongCap();c='Not yet. We sit low until midday.';continue}
   if(t<772){t=Math.min(772,t+24);S.t=t;$('#clk').textContent=clock();A.noise(2400,.05,.03);dr(0);c=t>=772?'It’s midday: the middle of the daylight, not twelve o’clock.':'';if(t<772){cap('')}}else c='It’s midday.'}
  A.noise(300,.2,.08);dr(1);say('From now on I may sit on it.','I’m still fasting.');await pause(3000);if(gone())return}

 /* Mincha. The curtain goes back before it, and the tallit and tefillin are for now (10:17) */
 if(!W){await next(1010,()=>boxed(1000,1000,floor5(0,0)+doorsS+manS('m_stand',620,420,190)+cv(620,420,190)+thingS('ark','The ark',436,50,128,160),[250,20,500,460]));if(gone())return;
  await pickOne('Before Mincha, the curtain goes back on the ark.','',[]);if(gone())return;A.cloth();boxed(1000,1000,floor5(0,0)+manS('m_stand',620,420,190)+cv(620,420,190),[250,20,500,460]);cap('');shulFit();await pause(1400);if(gone())return;
  await next(1020,()=>boxed(1200,800,`${pic('shul3',330,-226,600,900)}<path d="M-3000 572H4000V720H-3000z" fill="#b9732f" stroke="#5a3214" stroke-width="4"/><path d="M-3000 720H4000V3000H-3000z" fill="#9a5c22"/>`+T6('tef','My tefillin',500,tefA(500)).replace(/cy="610"/,'cy="612"')+T6('sid','My siddur',720,sidA(720)),[360,430,500,330]));if(gone())return;
  await tapFor('av','What do I take up first?','',['tef'],{sid:'The siddur comes too. But something has waited since this morning.'});if(gone())return;A.cloth();o.tef=1;/* the men in this shul have theirs on, and so have I */await next(1022,()=>shulView(0,'wd'));if(gone())return;say('I put on my tefillin, with their brachot, as I do on any weekday.');await pause(2200);if(gone())return}
 {const L=[['daat','חוֹנֵן הַדָּעַת','chonen hada’at','giver of knowledge'],['yer','בּוֹנֵה יְרוּשָׁלַיִם','boneh Yerushalayim','who builds Jerusalem'],['shom','שׁוֹמֵעַ תְּפִלָּה','shomea tefillah','who listens to prayer']],
   pg=ok=>boxed(700,pageH(3)+60,`${over5(W&&o.at==='home'?'living':'shul3','#3a2417',.32)}`+pageS(30,L.map(l=>[...l,ok&&l[0]==='yer',!ok]),'The Amidah'),[0,0,700,pageH(3)+60]);
  await next(1025,()=>pg(0));if(gone())return;
  await tapFor('av','At Mincha I add Nachem. It asks Hashem to comfort Jerusalem, and those who mourn for it.','Which bracha does it go in?',['yer'],{daat:'That bracha asks for knowledge. Nachem is about Jerusalem.',shom:'Aneinu, for a fast day, goes there. Nachem is about Jerusalem.'});if(gone())return;
  A.good(2);pg(1);say('“Boneh Yerushalayim.” I say Nachem there.');await pause(2600);if(gone())return}

 /* ---- 7. the end of the fast: three stars (10:19 for what comes after) ---- */
 {let st=0;const ST=[[140,190],[196,262],[92,290]],out=new Set;await next(1100);if(gone())return;
  await byHand({W:1200,H:800,box:[20,120,760,640],say:'The sun has set, and I’m thirsty.',sub:'I look out of the window.',back:()=>roomB('_n',meCv(345,772)+`<rect x="440" y="560" width="350" height="26" rx="8" fill="#6e4b34" stroke="#241a20" stroke-width="4"/><path d="M470 586V720M760 586V720" stroke="#4f3424" stroke-width="16" stroke-linecap="round"/>`)+ST.slice(0,st).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#fff6d8" opacity=".25"/><circle cx="${x}" cy="${y}" r="6" fill="#fff6d8"/>`).join(''),
   things:()=>[st<3&&{k:'win',x:36,y:120,w:200,h:270,name:'The window',dot:[130,350],tap:ui=>{st++;low1(330+st*60,1);S.t=1100+st*8;$('#clk').textContent=clock();ui.draw();ui.say(['','One star.','Two.','Three stars. The fast is over.'][st])}},
    {k:'water',x:450,y:440,w:100,h:124,art:`<g transform="translate(500 537) scale(.52)">${glassS(0,0)}</g>`,name:'The glass of water',tap:ui=>{if(st<3)return oops(ui,'Not quite yet.','The fast lasts until three stars are out.');A.tick();ui.done('water')}},
    {k:'chick',x:560,y:470,w:120,h:94,art:`<ellipse cx="620" cy="564" rx="36" ry="5" fill="#0a0f2a" opacity=".3"/><g data-cm="2.9">${nearAt(2.9,'ml_chick',620,566)}</g>`,name:'The chicken',tap:ui=>oops(ui,'Not the chicken.','Until midday tomorrow, Ashkenazim eat no meat and drink no wine.')},
    {k:'wine',x:695,y:370,w:80,h:194,art:`<ellipse cx="735" cy="565" rx="18" ry="4" fill="#0a0f2a" opacity=".3"/><g data-cm="2.9">${nearAt(2.9,'sh_wine',735,567)}</g>`,name:'The wine',tap:ui=>oops(ui,'Not the wine.','Until midday tomorrow, Ashkenazim eat no meat and drink no wine.')}].filter(Boolean)});if(gone())return}
 {const tab=(l,sip)=>boxed(1200,800,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#6e4b34"/><path d="M-3000 430h7000M-3000 690h7000" stroke="#543722" stroke-width="5"/>`+(l.includes('water')||sip?`<g ${sip?'':'class="tp" data-g="water" tabindex="0" role="button" aria-label="The glass of water"'}>${glassS(560,540,!sip)}<rect x="512" y="486" width="96" height="108" fill="transparent"/></g>`:'')+(l.includes('apple')?`<g class="tp" data-g="apple" tabindex="0" role="button" aria-label="The apple"><ellipse cx="665" cy="574" rx="40" ry="7" fill="#3a2417" opacity=".3"/>${pic('tb_apple',633,505,64,68)}<rect x="616" y="500" width="98" height="84" fill="transparent"/></g>`:''),[430,440,350,190]);
  await nosh(gone,{k:'av',things:[['water','shehakol',1]],draw:l=>tab(l,!l.length),after:[]});if(gone())return;
  await nosh(gone,{k:'av',things:[['apple','haetz']],draw:l=>tab(l,1)});if(gone())return}
 /* from nightfall I may wear leather again */
 await next(S.t,()=>room('_n',`<g data-cm="3.2"><ellipse cx="620" cy="742" rx="46" ry="6" fill="#0a0f2a" opacity=".35"/>${thingS('pair','My leather shoes',558,664,124,112,W?pic('o_flats',576,642,88,104):nearAt(3.2,'tb_leather',620,746),[620,708])}</g>`,[330,330,580,450]));if(gone())return;
 await tapFor('av','I may wear leather shoes again.','',['pair']);if(gone())return;A.cloth();room('_n','',[330,330,580,450]);
 if(o.kind==='write'){boxed(700,900,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#6e4b34"/><ellipse cx="350" cy="862" rx="230" ry="20" fill="#2a1a10" opacity=".4"/><rect x="130" y="40" width="440" height="810" rx="46" fill="#1d1a22" stroke="#0e0c12" stroke-width="6"/><rect x="152" y="90" width="396" height="700" rx="18" fill="#e9e2d2"/><path d="M184 250H516Q530 250 530 268V470Q530 488 516 488H184Q170 488 170 470V268Q170 250 184 250z" fill="#cfe6c4" stroke="#7d9a70" stroke-width="3"/>${['I’ve been distant,','and there was no','good reason.','I’m sorry.'].map((t,i)=>`<text x="192" y="${300+i*48}" font-size="32" fill="#2a1a10" font-family="Lexend,sans-serif">${t}</text>`).join('')}`+thingS('send','Send it',420,640,110,110,'<circle cx="475" cy="695" r="46" fill="#3f7d4a" stroke="#244a2c" stroke-width="4"/><path d="M456 674L502 695L456 716L464 695z" fill="#fff"/>',0),[120,30,460,830]);
  await pickOne('I pick up my phone, and write to them.','',[]);if(gone())return;A.tone(880,.12,.08);say('Sent.');await pause(1500);if(gone())return}

 const names={bread:'bread',egg:'a hard-boiled egg',lentils:'lentils',veg:'raw vegetables',fruit:'an apple',potato:'potatoes'},l=o.meal.map(k=>names[k]);
 yearEnd('After Tisha B’Av',[`I ate ${l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]}, alone on the floor.`,
  `In ${o.feet==='rubber'?'rubber sandals':'canvas shoes'}, I sat low for Eichah.`,
  W?`I said kinot ${o.at==='shul'?'in shul':'at home'}, and Nachem.`:'I said kinot. At Mincha, tefillin and Nachem.',
  {write:'I wrote to someone I’d been cold to.',talk:'I want to watch how I talk about people.',think:'I’m still thinking about someone.'}[o.kind]],'Live this day again',()=>openYear(S.who,'av'))})()}
