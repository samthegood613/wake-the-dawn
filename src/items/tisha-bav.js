/* ===== TISHA B'AV: the last meal, a low seat, Eichah, and what was lost =====
   Sam, 31 December: "Choose a couple foods, go sit by yourself. Choose where to sit, but it won't let you sit with Ezra on the chair at the table."
   "We learn about the [destruction]." His rule: do, then show, then tell, and what I choose has a consequence later.
   Built in wireframe: the rooms and people we have stand in, and the small things are drawn here.
   Halachah: team/sources/tisha-bav-tu-bishvat.md only. Peninei Halacha, Zemanim 6:3 and 6:4 (what happened), 9:1 to 9:3 (the meals, sitting),
   10:2 to 10:4 (the five things, who doesn't fast), 10:8 (shoes), 10:10 (learning), 10:11 (greetings), 10:13 (sitting low), 10:15 (the shul),
   10:16 and 10:17 (tallit, tefillin, kinot, Nachem), 10:19 (afterwards). The verse is Eichah 1:1, from Sefaria.
   Each time I eat, it is played. The earlier meal is the shared meal (meal.js), with no meat, as in the Nine Days (Zemanim 8:13). The last meal, on the floor, uses its parts:
   with bread I wash, say Hamotzi and bentsh (Berakhot 2:11, 2:13, 3:2, 3:6); without, each food has its bracha in order and Borei Nefashot follows (9:8, 10:4).
   An egg is Shehakol (8:3). After the fast the water is alone in front of me, so its Shehakol comes first (9:8, end), then Ha'etz on the apple, and one
   Borei Nefashot for both (10:4, 10:10) */
YEAR.av={n:'Tisha B’Av',s:'A last meal, a low seat and Eichah',b:'Peninei Halacha',src:'Zemanim 6, 9 and 10',c:'#4a4458',own:1,p:[],go:tishaBav};
THUMB.av=()=>`<img src="${IMG.shul3}" alt="" style="object-position:50% 58%;filter:brightness(.34) saturate(.5)"><svg viewBox="-60 -70 120 120"><circle r="52" fill="#ff9d3c2e"/><image href="${IMG.cand}" x="-7" y="-14" width="14" height="64"/><image href="${IMG.flame}" x="-8" y="-46" width="16" height="36"/></svg>`;
function tishaBav(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',pal=W?'Noa':'Ezra',he=W?'she':'he';let q;
 const clk=()=>$('#clk').textContent=clock(),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await wait(250)},
  /* a picture that keeps a part of itself (w by h, around cx,cy) between the words and the buttons */
  scene1=(Wd,Hd,cx,cy,w,h,inner)=>{easel(Wd,Hd,cx,inner);const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base()};Z=[cx,cy,h];shulFit()},
  room=(k,n,x,cx=600,cy=520,w=640,h=520)=>scene1(ROOMS[k][1],800,cx,cy,w,h,roomPic(k,n)+(x||'')),
  dim=a=>`<rect x="-3000" y="-3000" width="9000" height="9000" fill="#0c1545" opacity="${a}" pointer-events="none"/>`,
  /* several things chosen at once. The words are above, so that the picture stays in sight */
  several=(c,sub,items,on1,cols,label,draw)=>kept(()=>new Promise(f=>{cap(c,sub);panel(`<div class="list duo sm6"${cols===3?' style="grid-template-columns:1fr 1fr 1fr;gap:6px"':''}>${items.map(([k,t])=>`<button class="btn alt"${cols===3?' style="grid-column:auto;justify-content:center"':''} data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">${label}</button>`,0);document.body.className='pan sh';draw&&draw();shulFit&&shulFit();
   on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick();draw&&draw()});on('[data-go]',()=>f([...on1].join(',')||'none'))})),
  wrong=()=>{A.no();helped('av')},

  /* ---- people. There's no picture of anyone sitting on the floor yet: the top of the standing picture, with folded legs drawn under it ---- */
  who1=W?{k:'w_stand',cut:.55,legs:'#3f5f93'}:{k:'m_stand',cut:.54,legs:'#3b4560'},
  who2=W?{k:'noa1',cut:.54,legs:'#6f8462',shoe:'#c8892f'}:{k:'ez1',cut:.52,legs:'#5e6a2c',shoe:'#6b4326'},
  stand=(p,x,floor,H)=>{const[w,h]=META[p.k]||[200,640];return`<ellipse cx="${x}" cy="${floor}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(p.k,x-H*w/h/2,floor-H,H*w/h,H)}`},
  low=(p,x,floor,H,shoe,seat)=>{const[w,h]=META[p.k]||[200,640],base=floor-(seat?H*.06:0),cy=base-H*.11,top=cy-H*p.cut,id='lw'+Math.round(x)+p.k,d=H*.2;
   return`<ellipse cx="${x}" cy="${floor+4}" rx="${H*.27}" ry="${H*.036}" fill="#0a0f2a55"/>${seat?`<rect x="${x-H*.24}" y="${base-H*.02}" width="${H*.48}" height="${H*.08}" rx="${H*.035}" fill="#9b4f46" stroke="#3a2417" stroke-width="3"/>`:''}<clipPath id="${id}"><rect x="${x-H}" y="${top}" width="${H*2}" height="${H*p.cut}"/></clipPath>${pic(p.k,x-H*w/h/2,top,H*w/h,H,`clip-path="url(#${id})"`)}<path d="M${x-H*.085} ${cy-3}H${x+H*.085}Q${x+d*1.25} ${base-H*.09} ${x+d*1.1} ${base-H*.02}Q${x} ${base+H*.035} ${x-d*1.1} ${base-H*.02}Q${x-d*1.25} ${base-H*.09} ${x-H*.085} ${cy-3}Z" fill="${p.legs}" stroke="#2a1c22" stroke-width="3" stroke-linejoin="round"/>${W?'':`<path d="M${x-d*.9} ${base-H*.01}Q${x} ${base-H*.08} ${x+d*.5} ${base-H*.07}M${x+d*.9} ${base-H*.01}Q${x} ${base-H*.05} ${x-d*.5} ${base-H*.06}" fill="none" stroke="#2a1c22" stroke-width="2.5" opacity=".7"/>`}${[-1,1].map(s=>`<ellipse cx="${x+s*d*.62}" cy="${base-H*.004}" rx="${H*.05}" ry="${H*.022}" fill="${shoe||p.shoe||'#3a2b25'}" stroke="#2a1c22" stroke-width="2.5"/>`).join('')}`},

  /* ---- small things ---- */
  SHOE={canvas:'#e6ded0',rubber:'#3d7a86'},
  myShoes=()=>o.shoes?SHOE[o.shoes]:null,
  candle=(x,y)=>`<circle cx="${x}" cy="${y-84}" r="90" fill="#ffb84a" opacity=".2"/>${pic('cand',x-9,y-70,18,70)}${pic('flame',x-12,y-108,24,46)}`,
  book=(x,y,c='#2f4a78',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -28h88v56h-88z" fill="${c}" stroke="#241a20" stroke-width="3" stroke-linejoin="round"/><path d="M-34 -28v56" stroke="#e0c36a" stroke-width="3"/><path d="M-18 -8h48M-18 8h48" stroke="#e0c36a" stroke-width="3" opacity=".7"/></g>`;

 /* ---- 1. The afternoon before: a normal meal first ---- */
 S.t=780;S.L=S.Ls=1;NO=0;
 await next(780,()=>room('living','','' ,600,520,700,560));if(gone())return;
 await okay('It’s the afternoon before Tisha B’Av. The fast begins at sunset.',`Tonight and tomorrow we remember that both Temples were destroyed. ${pal} is coming round.`,'Go on');if(gone())return;
 await until('av','It’s early afternoon, and I’m hungry. What do I do?','',[['eat','Have a proper meal now'],['wait','Wait, and have one big meal just before sunset']],'eat',{wait:'A normal meal is eaten earlier in the afternoon. The last meal, before the fast, is a small and plain one.'});if(gone())return;
 {const r=await meal({at:'home',bread:'loaf',food:['soup','salad'],teach:1,k:'av'});if(gone()||r.left)return}
 room('living','','',600,520,700,560);await okay('There’s one more meal later, the seudah mafseket. It’s the last one before the fast.','','Later that afternoon');if(gone())return;

 /* ---- the last meal: I choose, and the plate shows what I chose ---- */
 const FOOD=[['bread','Bread'],['egg','Boiled egg'],['lentils','Lentils'],['veg','Raw salad'],['fruit','Fruit'],['chicken','Chicken'],['fish','Fish'],['potato','Potatoes'],['wine','Wine']],
  AT={bread:[500,512],egg:[600,500],lentils:[698,512],veg:[488,582],fruit:[590,590],chicken:[706,578],fish:[545,546],potato:[655,546],wine:[802,516]},
  food=k=>{const[x,y]=AT[k],g=s=>`<g transform="translate(${x} ${y})" stroke="#4a2c1c" stroke-width="3" stroke-linejoin="round">${s}</g>`;
   return k==='bread'?pic('br0',x-48,y-36,96,70):k==='fruit'?pic('ap0',x-46,y-34,92,66):
   k==='egg'?g('<ellipse rx="27" ry="35" fill="#fdf6e6"/><circle cy="7" r="14" fill="#f2b82f"/>'):
   k==='lentils'?g('<path d="M-42 -6q4 42 42 42t42 -42z" fill="#8fb0c4"/><ellipse cy="-6" rx="42" ry="17" fill="#b0663a"/><path d="M-22 -9h5M-6 -12h5M12 -8h5M-12 -1h5M6 1h5" stroke="#e8a36a" stroke-width="5" stroke-linecap="round"/>'):
   k==='veg'?g('<path d="M-44 10L22 -22q14 2 10 16z" fill="#ef8a2c"/><ellipse cx="14" cy="16" rx="34" ry="13" fill="#7fae4a"/><circle cx="-16" cy="-14" r="15" fill="#d9493c"/>'):
   k==='chicken'?g('<path d="M-40 16l22 -18" stroke="#f3ead4" stroke-width="13" stroke-linecap="round"/><ellipse cx="10" cy="-10" rx="36" ry="26" transform="rotate(-30)" fill="#c97b34"/>'):
   k==='fish'?g('<path d="M-46 0q34 -34 72 0l22 -18v36l-22 -18q-38 34 -72 0z" fill="#8ea6b8"/><circle cx="-27" cy="-5" r="3" fill="#22303a"/>'):
   k==='potato'?g('<ellipse cx="-18" cy="6" rx="24" ry="19" fill="#d9a04a"/><ellipse cx="20" cy="8" rx="23" ry="18" fill="#e3ae57"/><ellipse cx="2" cy="-14" rx="22" ry="17" fill="#cf9440"/>'):
   g('<path d="M-22 -44h44q4 42 -22 46q-26 -4 -22 -46z" fill="#ffffff55"/><path d="M-20 -26h40q-1 24 -20 26q-19 -2 -20 -26z" fill="#7a1f3d" stroke="none"/><path d="M0 2v34M-18 38h36" fill="none" stroke-width="5"/>')},
  table1=x=>`<rect x="-200" y="380" width="1600" height="620" fill="#8a5c38"/><path d="M-200 430h1600M-200 660q500 30 900 0t700 10" stroke="#6b452a" stroke-width="5" fill="none"/><ellipse cx="600" cy="545" rx="178" ry="112" fill="#f4f0e6" stroke="#4a3a2c" stroke-width="4"/><ellipse cx="600" cy="545" rx="150" ry="90" fill="none" stroke="#c9bfa8" stroke-width="3"/><g id="plate">${x||''}</g>`,
  plate=s=>put('plate',[...s].map(food).join(''));
 const COOK={egg:'the egg',lentils:'the lentils',potato:'the potatoes',chicken:'the chicken',fish:'the fish'},chose=new Set();
 await next(1035,()=>room('living','',table1(),630,545,450,230));if(gone())return;
 {let c='What goes on my plate for the last meal?',sub='I choose a couple of things.';
  for(;;){q=await several(c,sub,FOOD,chose,3,'This is my meal',()=>plate(chose));if(gone())return;const s=new Set(q==='none'?[]:q.split(','));sub='';
   const bad=['chicken','fish','wine'].find(k=>s.has(k));
   if(bad){wrong();c={chicken:'No meat at the last meal. I put the chicken back in the fridge.',fish:'No fish at the last meal either. I put it back.',wine:'No wine at the last meal. I put the glass away.'}[bad];chose.clear();s.delete(bad);s.forEach(k=>chose.add(k));continue}
   const ck=[...s].filter(k=>COOK[k]);
   if(ck.length>1){wrong();c=`Only one cooked dish. ${ck.map(k=>COOK[k]).join(' and ').replace(/^t/,'T')} are cooked, so I choose one of them.`;continue}
   if(s.size<2){wrong();c='I’m fasting until tomorrow night. I put at least two things on my plate.';continue}
   break}}
 o.meal=FOOD.map(f=>f[0]).filter(k=>chose.has(k));A.good(3);

 /* ---- 2. where to sit ---- */
 const names={bread:'bread',egg:'a hard-boiled egg',lentils:'lentils',veg:'raw vegetables',fruit:'fruit',potato:'roast potatoes'},
  list=a=>{const l=a.map(k=>names[k]);return l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]};
 const spots=TP('tp',640,520,110,90,'The chair beside '+pal)+TP('fp',720,700,110,90,'The floor beside '+pal)+TP('tm',450,520,110,90,'A chair on my own')+TP('fm',225,660,120,100,'The floor in the corner, on my own');
 await next(1045,()=>room('living','',stand(who2,790,752,430)+spots,520,540,730,520));if(gone())return;
 await until('av',`${pal}: “Come, sit with me at the table.” Where do I sit?`,'I can tap a place, or choose below.',[['tp',`Table, by ${pal}`],['fp',`Floor, by ${pal}`],['tm','Table, alone'],['fm','Floor, alone']],'fm',{tp:`Not at the table tonight. For this meal I sit on the floor, and on my own.`,fp:'The floor is right. But for this meal each of us sits alone, even in the same house.',tm:'On my own is right. But for this meal I sit low, on the floor.'});if(gone())return;
 const corners=(x='')=>room('living','',low(who1,285,752,430,null)+low(who2,830,752,430)+x,555,590,760,400);
 A.cloth();corners(`<ellipse cx="285" cy="752" rx="54" ry="14" fill="#f4f0e6" stroke="#4a3a2c" stroke-width="3"/><g transform="translate(285 744) scale(.4) translate(-600 -545)">${o.meal.map(food).join('')}</g>`);
 await okay(`${pal}: “Of course. I’ll take the other corner.”`,`I sit low with my plate: ${list(o.meal)}. ${pal} sits across the room. We don’t chat.`,'Eat');if(gone())return;
 /* my plate on the floor, close up. Each thing is tapped. The washing cup stands beside the plate when there is bread */
 {const BR={egg:'shehakol',lentils:'haadamah',veg:'haadamah',fruit:'haetz',potato:'haadamah'},NM={bread:'The bread',egg:'The egg',lentils:'The lentils',veg:'The salad',fruit:'The apple',potato:'The potatoes'},
   floor=(l,cup)=>{scene1(1200,800,cup?655:600,545,cup?620:450,260,`<rect x="-900" y="-900" width="3000" height="2600" fill="#b08a5e"/><path d="M-900 330h3000M-900 470h3000M-900 610h3000M-900 750h3000M150 330v140M760 330v140M420 470v140M1010 470v140M260 610v140M840 610v140" stroke="#8a6a44" stroke-width="4"/><ellipse cx="600" cy="553" rx="184" ry="116" fill="#3a2417" opacity=".25"/><ellipse cx="600" cy="545" rx="178" ry="112" fill="#f4f0e6" stroke="#4a3a2c" stroke-width="4"/><ellipse cx="600" cy="545" rx="150" ry="90" fill="none" stroke="#c9bfa8" stroke-width="3"/>${l.map(k=>`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${NM[k]}">${food(k)}<rect x="${AT[k][0]-48}" y="${AT[k][1]-40}" width="96" height="80" fill="transparent"/></g>`).join('')}${cup?`<g class="tp" data-g="cup" tabindex="0" role="button" aria-label="The washing cup"><ellipse cx="850" cy="604" rx="48" ry="9" fill="#3a2417" opacity=".3"/>${pic('o_natla',795,508,110,96.7)}<rect x="790" y="500" width="120" height="112" fill="transparent"/></g>`:''}`)},
   left=[...o.meal],munch=k=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8);left.splice(left.indexOf(k),1);floor(left)};
  if(left.includes('bread')){floor(left,1);await tapFor('av','There’s bread, so I wash first.','',['cup'],{bread:'I wash my hands before Hamotzi.',x:'The bread comes first, and before it I wash my hands.'});if(gone())return;
   await mealWash(1,'av');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
   floor(left);await tapFor('av','I hold the bread in both hands.','',['bread'],{x:'First the bread.'});if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;munch('bread');
   let c='Hamotzi covers everything I eat with the bread.';while(left.length){q=await tapFor('av',c,'',left);if(gone())return;c='';munch(q)}
   cap('');await mealBentsh([],{});if(gone())return}
  else{await nosh(gone,{k:'av',things:left.map(k=>[k,BR[k]]),draw:l=>floor(l)});if(gone())return}
  corners()}
 await okay('Soon the sun will set.','','Get up');if(gone())return;

 /* ---- what I take to shul, while there's still time ---- */
 const BAG=[['eichah','A book of Eichah'],['cushion','A low cushion'],['torch','A small torch'],['water','A bottle of water']],bag=new Set();
 await next(1075,()=>room('living','',book(470,700,'#4a3a5c',1.4)+`<rect x="560" y="672" width="130" height="56" rx="24" fill="#9b4f46" stroke="#3a2417" stroke-width="4"/><g stroke="#241a20" stroke-width="3"><rect x="716" y="686" width="64" height="24" rx="8" fill="#3d4a66"/><path d="M780 682l24 -8v48l-24 -8z" fill="#8d96a5"/><rect x="830" y="648" width="42" height="80" rx="14" fill="#8fc4d8"/><rect x="840" y="634" width="22" height="16" fill="#2f6fd6"/></g>`,640,690,520,240));if(gone())return;
 {let c='What do I take to shul tonight?',sub='The shul will be dark, and we sit low.';
  for(;;){q=await several(c,sub,BAG,bag,2,'That’s my bag',null);if(gone())return;sub='';if(bag.has('water')){wrong();bag.delete('water');c='From sunset I don’t drink until the stars come out tomorrow. The water stays here.';continue}break}}
 o.bag=[...bag];A.cloth();

 /* ---- 3. sunset: my shoes, and the five things ---- */
 const feet=(x='')=>room('living','_n',stand(who1,520,752,430)+x,540,640,420,330),
  leather=(x,y)=>pic(W?'o_flats':'o_shoes',x-32,y-44,64,80),
  soft=(k,x,y)=>`<g transform="translate(${x} ${y})" stroke="#2a1c22" stroke-width="3">${[-20,20].map(a=>k==='canvas'?`<g transform="translate(${a} 0)"><rect x="-15" y="-30" width="30" height="62" rx="15" fill="${SHOE.canvas}"/><path d="M-8 -6h16M-8 4h16" fill="none"/></g>`:`<g transform="translate(${a} 0)"><rect x="-15" y="-30" width="30" height="62" rx="15" fill="${SHOE.rubber}"/><path d="M-13 -4L0 -18L13 -4" fill="none" stroke="#f1ead8" stroke-width="5"/></g>`).join('')}</g>`;
 /* over the shoes in the painting: socks while I choose, then the pair I chose */
 const onFeet=c=>(W?[[502,744],[538,742]]:[[500,742],[546,744]]).map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="21" ry="11" fill="${c}" stroke="#2a1c22" stroke-width="3"/>`).join('');
 await next(1092,()=>feet(TP('shoes',455,700,130,70,'My shoes')));if(gone())return;
 await pickOne('The sun is going down. There’s one thing to take off.','Tap it.',[]);if(gone())return;A.cloth();
 feet(onFeet('#9aa0b4')+leather(660,740));
 for(let c='My leather shoes are off. What do I put on?';;){q=await pickOne(c,'',[['leather','My smart leather pair'],['canvas','Canvas sneakers'],['rubber','Rubber sandals']]);if(gone())return;if(q!=='leather')break;wrong();c='Those are leather too. Shoes that aren’t leather are allowed.'}
 o.shoes=q;A.good(3);feet(onFeet(SHOE[q])+leather(660,740)+soft(q,400,740));
 await okay(q==='canvas'?'Canvas sneakers. No leather in them.':'Rubber sandals. No leather in them.','The leather pair can stay by the wall until tomorrow night.','Put them on');if(gone())return;

 /* the five things: I pick them out from among others */
 const FIVE=[['walk','Walking to shul'],['eat','Eating and drinking'],['eichah','Reading Eichah'],['wash','Washing'],['cream','Creams and oils'],['soft','Canvas shoes'],['shoes','Leather shoes'],['stool','A low stool'],['close','Being close as husband and wife']],
  OK5=['eat','wash','cream','shoes','close'],pick5=new Set();
 await next(1096,()=>room('living','_n',candle(600,520)));if(gone())return;
 {let c='From sunset until the stars come out tomorrow, five things wait.',sub='I tap all five.';
  for(;;){q=await several(c,sub,FIVE,pick5,2,'These five',null);if(gone())return;const s=new Set(q.split(','));sub='';
   const bad=['walk','eichah','soft','stool'].find(k=>s.has(k));
   if(bad){wrong();pick5.delete(bad);c={walk:'I can walk to shul. Going isn’t one of the five.',eichah:'Eichah is read tonight. It isn’t one of the five.',soft:'Shoes that aren’t leather are allowed.',stool:'A low seat is fine. It’s how we sit until midday.'}[bad];continue}
   const miss=OK5.filter(k=>!s.has(k));if(miss.length){wrong();c=`That’s ${['none','one','two','three','four'][5-miss.length]} of the five. `+{eat:'What makes it a fast?',wash:'Think of the basin.',cream:'Think of what I rub into my skin.',shoes:'Think of my feet.',close:'One of them is for married people.'}[miss[0]];continue}
   break}}
 A.good(4);await okay('Eating and drinking, washing, creams and oils, leather shoes, and being close as husband and wife.','Someone who is ill doesn’t fast, and nor does a woman who had a baby in the last thirty days.','Walk to shul');if(gone())return;

 /* ---- 4. night in shul ---- */
 const curtain=`<g pointer-events="none"><rect x="454" y="818" width="115" height="186" fill="#8a5a33" stroke="#3a2417" stroke-width="4"/><path d="M511.5 820V1002M466 834h34v70h-34zM523 834h34v70h-34zM466 920h34v68h-34zM523 920h34v68h-34z" fill="none" stroke="#3a2417" stroke-width="3"/></g>`,
  /* the shul, darkened, with the curtain of the ark taken down. When I sit low I'm on the floor in front of the pews, where I can be seen */
  myX=W?290:734,meLow=()=>`<g id="melow">${low(who1,myX,1310,430,myShoes(),has('cushion'))}</g>`,
  shulB=(a,down)=>{shulView();const sv=$('#shul svg');sv.querySelector('image').insertAdjacentHTML('afterend',curtain);if(down){const e=$('#shul #you');if(e)e.style.display='none'}sv.insertAdjacentHTML('beforeend',(down?meLow():'')+dim(a));shulFit()},
  arkMid=()=>{shulNear();const sv=$('#shul svg'),s=parseFloat(sv.style.width)/1024;sv.style.left=Math.min(0,Math.max(vw-1024*s,vw/2-511.5*s))+'px'},
  has=k=>o.bag.includes(k);
 const up=p=>{shulFit&&shulFit();return p};
 await next(1140,()=>shulB(.34));if(gone())return;
 await okay('The shul looks different tonight.','Most of the lights are off. After Ma’ariv we’ll read Eichah.','Find my place');if(gone())return;
 $('#shul svg').insertAdjacentHTML('beforeend',dim(.2));shulFit=arkMid;shulFit();
 await okay('The curtain has been taken down from the ark.','The doors are bare.','Go on');if(gone())return;
 shulFit=shulNear;shulFit();
 await until('av','Where do I sit?','',[['seat','In my usual seat'],['low',has('cushion')?'Low down, on my cushion':'Low down, on the floor'],['stand','I’ll stand at the back']],'low',{seat:'Not up on the seat tonight. We sit low.',stand:'Tonight we don’t stand about. We sit, and we sit low.'});if(gone())return;
 A.cloth();{const e=$('#shul #you');if(e)e.style.display='none';$('#shul svg').insertAdjacentHTML('beforeend',meLow()+dim(.34))}await up(okay(has('cushion')?'I put my cushion down and sit low.':'I didn’t bring a cushion, so I sit on the bare floor.','All round me people are sitting low.','Settle down'));if(gone())return;
 q=await pickOne(`${pal} comes in late and leans over. “Hi! How are you?”`,'',[['bright','“Hi! Good, thanks, and you?”'],['soft','Answer softly, with a nod'],['none','Look away and say nothing']]);if(gone())return;
 while(q!=='soft'){wrong();q=await pickOne(q==='bright'?'Today we don’t greet each other. If someone greets me, I answer softly.':`${pal} meant it kindly. I don’t leave ${W?'her':'him'} with nothing. I answer softly.`,'',[['bright','“Hi! Good, thanks, and you?”'],['soft','Answer softly, with a nod'],['none','Look away and say nothing']]);if(gone())return}
 A.good(2);await okay(`I nod, and say quietly, “Hello.” ${pal} remembers, nods back, and sits down.`,'','Open Eichah');if(gone())return;
 cap(has('eichah')?(has('torch')?'My torch is just enough to follow the words.':'It’s too dim to follow easily.'):`I didn’t bring a book. ${pal} holds ${W?'hers':'his'} between us.`,'');
 await kept(()=>new Promise(f=>{panel(`<div class="page mz5" style="--c:#4a4458${has('torch')?'':';filter:brightness(.6)'}"><p class="he">אֵיכָה יָשְׁבָה בָדָד הָעִיר רַבָּתִי עָם הָיְתָה כְּאַלְמָנָה</p><p class="tr">Eichah yashvah vadad ha’ir rabati am, hayetah ke’almanah</p><p class="tr">How lonely sits the city that was full of people. She has become like a widow.</p><p class="tr" style="opacity:.7;font-size:.86em">Eichah 1:1</p></div><button class="btn" data-n style="margin-top:10px">Listen to the rest</button>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f(1)})}));if(gone())return;

 /* ---- 5. learning about what was lost ---- */
 await next(1200,()=>room('living','_n',candle(690,752)+low(who1,510,752,430,myShoes(),has('cushion'))+book(636,736,'#4a3a5c'),590,610,480,380));if(gone())return;
 const BOOK={mel:['Melachim','“Melachim” tells of the first Temple, how it stood and how it was destroyed.'],git:['Gittin','In Gittin, the Gemara tells stories of how Jerusalem and the second Temple were lost.'],iyov:['Iyov','Iyov loses everything he has, and asks why.'],laws:['the laws of mourning','The laws of mourning: what a person does after someone close has died.']};
 {const L=shuffle([['mel','Melachim'],['git','Gittin'],['iyov','Iyov'],['laws','Mourning laws'],['fun','A funny story']]);
  let c='Before bed I’d like to learn a little. What shall I open?';
  for(;;){q=await pickOne(c,'',L);if(gone())return;if(q!=='fun')break;wrong();c='I understand. But today we only learn sad things. What shall I open?'}}
 o.book=q;A.page();await okay(BOOK[q][1],'First I want to know what happened on this day. Five things did.','Show me');if(gone())return;

 /* five fallen stones. I turn them over in whatever order I like */
 const STONE=[['wild',190,590,'The|wilderness','The people had come out of Egypt. In the wilderness, that whole generation was told that it would not go into the Land.'],
  ['one',360,590,'First|Temple','The first Temple, in Jerusalem, was destroyed.'],['two',530,590,'Second|Temple','It was built again. On the same day, the second Temple was destroyed too.'],
  ['beitar',272,710,'Beitar','The city of Beitar fell.'],['plough',448,710,'Jerusalem','Jerusalem was ploughed over, like a field.']],seen=new Set();
 const stones=(now,tap)=>{const wall=[[120,420,110],[232,420,96],[120,372,90],[212,372,70],[120,324,62],[490,420,120],[612,420,100],[560,372,86],[648,372,64],[640,324,72],[330,452,60]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="#a8906a" stroke="#4a3a2c" stroke-width="3"/>`).join('');
  scene1(720,900,360,590,560,480,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#1a1d3c"/><rect x="-2000" y="470" width="5000" height="3000" fill="#4a3c36"/>${wall}${STONE.map(([k,x,y,n])=>{const r=seen.has(k);return`<path d="M${x-72} ${y+40}l8 -68l44 -20l72 8l20 40l-10 42z" fill="${r?'#e0c794':'#8d7a62'}" stroke="${k===now?'#ffc75e':'#2e241e'}" stroke-width="${k===now?7:3}" stroke-linejoin="round"/>${r?`<text text-anchor="middle" font-size="23" font-weight="700" fill="#3a2417">${n.split('|').map((t,i,a)=>`<tspan x="${x+4}" y="${y+14-(a.length-1)*13+i*26}">${t}</tspan>`).join('')}</text>`:''}${tap&&!r?TP(k,x-72,y-50,144,92,'A fallen stone'):''}`}).join('')}`)};
 while(seen.size<5){stones(null,1);q=await pickOne(seen.size?`${5-seen.size===1?'One stone is':['','','Two','Three','Four'][5-seen.size]+' stones are'} still lying face down.`:'Five stones, for five things. I turn over any one of them.','',[]);if(gone())return;const s=STONE.find(v=>v[0]===q);if(!s)continue;seen.add(q);A.tone(147,.6,.07,0,'triangle');stones(q);await okay(s[4],'',seen.size<5?'Turn another':'Why did it happen?');if(gone())return}
 stones();await okay('Baseless hatred weakened Jerusalem. People hating each other for nothing.','','Go on');if(gone())return;
 o.kind=await pickOne('Is there someone I’ve been cold to, for no good reason?','',[['write','Yes. After the fast I’ll write to them'],['talk','I’ll watch how I talk about people'],['think','I’m not sure. I’ll think about it']]);if(gone())return;
 A.page();await okay(...(o.kind==='think'?[`I read a page of ${BOOK[o.book][0]}, close the book, and go to bed.`,'']:[{write:'I know who it is. I won’t do it tonight. I’ll do it when the fast is over.',talk:'Starting with the things I say when somebody isn’t there.'}[o.kind],`I read a page of ${BOOK[o.book][0]}, close the book, and go to bed.`]),'Good night');if(gone())return;

 /* ---- 6. the morning ---- */
 const KIN='#5a2f3c',kinot=(x,y,s)=>book(x,y,KIN,s);
 const atShul=async()=>{await next(540,()=>shulB(.1,1));if(gone())return;
   await up(okay('At Shacharit we sit low again, and we say kinot.','Kinot are sad poems, for what was lost. I follow them page by page.','Say them'));if(gone())return},
  atHome1=async()=>{await next(540,()=>room('living','',low(who1,520,752,430,myShoes(),has('cushion'))+kinot(660,736),560,610,480,380));if(gone())return;
   await okay(has('cushion')?'I daven Shacharit at home, sit on my cushion and open the kinot.':'I daven Shacharit at home, sit on the floor and open the kinot.','Kinot are sad poems, for what was lost. I read them slowly.','Read them');if(gone())return};
 if(W){await next(480,()=>room('living','',stand(who1,520,752,430),560,620,480,400));if(gone())return;
  o.at=await pickOne('It’s morning. I’ll sit low and say kinot. Where?','',[['shul','In shul'],['home','At home']]);if(gone())return;await (o.at==='shul'?atShul:atHome1)();if(gone())return}
 else{o.at='shul';
  const things=()=>room('living','',`<rect x="360" y="600" width="480" height="170" rx="14" fill="#9a6b43" stroke="#4a2c1c" stroke-width="4"/>${pic('o_tefillin',385,625,120,86)}${pic('o_siddur',545,625,112,108)}${kinot(750,676,1.2)}`+TP('tef',385,620,120,110,'My tefillin')+TP('sid',545,620,115,115,'My siddur')+TP('kin',694,636,112,80,'The kinot'),600,665,480,190);
  await next(480,things);if(gone())return;const got=new Set();let c='It’s morning. What do I take for Shacharit?';
  while(got.size<2){q=await pickOne(c,'I tap what I take.',[]);if(gone())return;
   if(q==='tef'){wrong();o.reached=1;c='Not this morning. We don’t wear tallit or tefillin at Shacharit today. They wait until Mincha.';continue}
   if(q!=='sid'&&q!=='kin')continue;got.add(q);A.cloth();c=got.size<2?(q==='sid'?'My siddur. There’s something else I’ll need.':'The kinot. And something to daven from.'):''}
  await atShul();if(gone())return}

 /* midday */
 await next(700,()=>room('living','',low(who1,520,752,430,myShoes(),has('cushion'))+`<g transform="translate(700 690)" fill="none" stroke="#6b452a" stroke-width="12" stroke-linecap="round"><path d="M-45 60V-70M45 60V0M-45 0H45"/></g>`,580,590,440,380));if(gone())return;
 await until('av','I’m still sitting low. Until when?','',[['sunset','Until the fast is over'],['noon','Until midday'],['done','Until I’ve finished the kinot']],'noon',{sunset:'The fast goes on until the stars come out, but the low seat doesn’t. We sit low until midday.',done:'It goes by the time of day. We sit low until midday.'});if(gone())return;
 S.t=780;clk();A.cloth();room('living','',stand(who1,520,752,430),560,590,440,420);
 await okay('It’s past midday. I get up, and I can sit on a chair again.','I’m still fasting.','Wait for Mincha');if(gone())return;

 /* Mincha */
 await next(1020,()=>W?(o.at==='shul'?shulB(.04):room('living','',stand(who1,520,752,430)+kinot(690,640),560,590,440,420)):room('living','',`<rect x="390" y="600" width="420" height="170" rx="14" fill="#9a6b43" stroke="#4a2c1c" stroke-width="4"/>${pic('o_tefillin',430,628,135,97)}${pic('o_siddur',630,625,112,108)}`+TP('tef',430,620,135,110,'My tefillin')+TP('sid',630,620,115,115,'My siddur'),600,665,420,190));if(gone())return;
 if(!W){let c='Mincha. What do I put on first of all?';for(;;){q=await pickOne(c,'I tap it.',[]);if(gone())return;if(q==='tef')break;wrong();c='The siddur comes too. But something waited since this morning.'}
  A.cloth();o.tef=1;await okay('I put on my tefillin, with their brachot, as I do on any weekday.',o.reached?'This morning I reached for them. Now is their time.':'They waited for Mincha.','Daven Mincha');if(gone())return}
 await until('av','In the Amidah at Mincha, something is added today. What is it?','',shuffle([['nachem','Nachem, asking for comfort'],['hallel','Hallel, songs of praise'],['none','Nothing is added']]),'nachem',{hallel:'At Mincha today the addition is Nachem.',none:'At Mincha today we add one prayer, called Nachem.'});if(gone())return;
 A.good(3);await okay('I say Nachem. It asks Hashem to comfort Jerusalem and those who mourn for it.','','Wait for nightfall');if(gone())return;

 /* ---- 7. the end of the fast ---- */
 await next(1100,()=>room('living','_n',stand(who1,520,752,430),560,580,500,440));if(gone())return;
 await until('av','The sun has just set, and I’m very thirsty. When may I drink?','',[['now','Now, the sun is down'],['stars','When the stars come out']],'stars',{now:'Not quite yet. The fast lasts until the stars come out.'});if(gone())return;
 await next(1125,()=>room('living','_n',[[150,200],[196,176],[232,226]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff6d8"/>`).join('')+table1(),600,545,520,330));if(gone())return;
 {let c='The stars are out. What do I have first?';for(;;){q=await pickOne(c,'',[['chicken','A chicken supper'],['water','Water and some fruit'],['wine','A glass of wine']]);if(gone())return;if(q==='water')break;wrong();c='Not yet. Until midday tomorrow, Ashkenazim eat no meat and drink no wine.'}}
 /* the glass stands alone on my table, and the apple comes from the bowl afterwards */
 {const tab=(l,sip)=>{put('plate',(l.includes('water')||sip?`<g ${sip?'':'class="tp" data-g="water" tabindex="0" role="button" aria-label="The glass of water"'}><ellipse cx="560" cy="590" rx="34" ry="8" fill="#3a2417" opacity=".25"/><g transform="translate(560 540)"><path d="M-26 -48h52l-7 96h-38z" fill="#dff1ff99" stroke="#3a5a70" stroke-width="4"/>${sip?'':'<path d="M-22 -16h44l-4 60h-36z" fill="#7fc1e8"/>'}</g><rect x="512" y="486" width="96" height="108" fill="transparent"/></g>`:'')+(l.includes('apple')?`<g class="tp" data-g="apple" tabindex="0" role="button" aria-label="The apple">${pic('ap0',620,510,90,66)}<rect x="616" y="500" width="98" height="84" fill="transparent"/></g>`:''));shulFit()};
  await nosh(gone,{k:'av',things:[['water','shehakol',1]],draw:l=>tab(l,!l.length),after:[]});if(gone())return;
  await nosh(gone,{k:'av',things:[['apple','haetz']],draw:l=>tab(l,1)});if(gone())return}
 await okay('Meat and wine wait until midday tomorrow.','',o.kind==='write'?'Pick up my phone':'Sit a little');if(gone())return;
 if(o.kind==='write'){await okay('I write: “I’ve been distant, and there was no good reason. I’m sorry.”','','Send it');if(gone())return;A.tone(880,.12,.08);await okay('Sent. I put the phone down.','','Sit a little');if(gone())return}

 yearEnd('After Tisha B’Av',[`I ate ${list(o.meal)}, alone on the floor.`,
  `In ${o.shoes==='canvas'?'canvas sneakers':'rubber sandals'}, I sat low for Eichah and learnt what was lost.`,
  W?`I said kinot ${o.at==='shul'?'in shul':'at home'}, and Nachem.`:'I said kinot. At Mincha, tefillin and Nachem.',
  {write:'I wrote to someone I’d been cold to.',talk:'I want to watch how I talk about people.',think:'I’m still thinking about someone.'}[o.kind]],'Live this day again',()=>openYear(S.who,'av'))})()}
