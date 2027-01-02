/* ===== THE WEDDING PRESENTS GO TO THE KELIM MIKVEH =====
   Sam, 1 January 2027: "They should Toivel stuff they got for their wedding, more difficult level of the earlier level". It comes after the morning after the wedding and before our first
   Shabbat, because the Kiddush cup is needed on Friday. New dishes (atMikveh in game.js) taught a glass bowl, a metal pot, a china mug and a wooden spoon. Here are the real cases.
   All of it is Peninei Halacha, Kashrut (book 17) chapter 31, and Sam's ruling in CLAUDE.md: glass and metal with a bracha, china, wood and everything else not.
   31:2  metal is from the Torah and glass from the Sages. China, wood, plastic and everything else: exempt. Metal coated with enamel: with a bracha, because it is essentially metal.
         A metal pot with plastic handles and a knife with a wooden handle: the part that touches the food decides, and the whole of it goes in, handle and all
   31:3  whatever touches food when it's ready to be eaten: a grater yes, a corkscrew no. Jars that food is kept in: yes, with a bracha. Note 2: a lid goes in too. So do oven trays (31:10)
   31:4  the whole of it under at once, and half and then the other half doesn't count. Nothing stuck to it, inside or out: the price label and its glue come off, but a maker's badge that the
         owner wants there stays. In the water I let go of it for a moment; whoever is afraid of dropping it wets a hand in the mikveh first and then may hold on (Rema). Small things go in
         a basket that is shaken in the water. A bottle with a narrow neck has to fill with water
   31:5  "al tevilat kelim", and for one thing "al tevilat keli". Note 7: without interrupting by speech between the bracha and the dipping
   31:6  a thing that Jews made and that was bought from Jews: exempt
   31:9  what is used once and thrown away: exempt. A jar that food was sold in: it may be used as it is, and whoever wants to be strict dips it without a bracha
   31:10 electric: there are grounds to be lenient, and where possible it's right to dip it without a bracha. A simple kettle can go in, and then it dries for more than a day
   Candlesticks aren't named: they stay dry by the rule of 31:3, because they don't touch food. The pictures of most of the things are drawn here until Painter paints them */
YEAR.tovel={n:'The wedding presents',s:'Sixteen of them, and the kelim mikveh',b:'Peninei Halacha',src:'Kashrut 31',c:'#4b7c86',own:1,p:[],go:a=>presents9(a)};
MARRIED.tovel=1;
/* each thing stands with its foot in the middle at 0,0, about 170 high. bare: its label is off */
const ART9=(()=>{const I=(n,w,y=0)=>{const h=w*META[n][1]/META[n][0];return pic(n,-w/2,y-h,w,h)},wood='#b98957',steel='#c9ced2',lab=(x,y,t)=>`<g transform="translate(${x} ${y}) rotate(-7)"><rect x="-27" y="-15" width="54" height="30" rx="3" fill="#fff" ${INK7s}/><path d="M-19 -6H19M-19 1H8M-19 8H15" stroke="#3a2417" stroke-width="2.5"/></g>`,glue=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-7)"><path d="M-25 -12Q0 -17 24 -11Q29 4 21 12Q-4 16 -24 11Q-30 0 -25 -12Z" fill="#a78f5e" opacity=".55"/><path d="M-16 -6L-6 5M-4 -8L8 6M8 -7L17 3" stroke="#7c6738" stroke-width="2.5" opacity=".7"/></g>`,tag=(l,x,y)=>l===0?lab(x,y):l===1?glue(x,y):'';
 return{
 cup:()=>I('sh_kcup',160),
 cand:()=>I('sh_candles0',150),
 plates:()=>[0,1,2,3].map(i=>`<path d="M-92 ${-22-i*13}Q-70 ${-4-i*13} 0 ${-4-i*13}T92 ${-22-i*13}Z" fill="#fdfaf2" ${INK7s}/>`).join('')+`<ellipse cy="-62" rx="92" ry="19" fill="#fffdf6" ${INK7}/><ellipse cy="-62" rx="80" ry="15" fill="none" stroke="#5a7fb0" stroke-width="5"/><ellipse cy="-61" rx="52" ry="8.500" fill="#f3ecdc" stroke="#b9ad98" stroke-width="2"/>`,
 board:()=>`<path d="M-62 -4L-70 -128Q-70 -138 -60 -138H-18V-166Q-18 -178 0 -178T18 -166V-138H60Q70 -138 70 -128L62 -4Q0 4 -62 -4Z" fill="${wood}" ${INK7}/><circle cy="-160" r="7" fill="#6b4323" ${INK7s}/><path d="M-46 -124L-42 -14M-16 -130L-15 -10M16 -130L15 -10M46 -124L42 -14" stroke="#8a5f33" stroke-width="3" opacity=".7"/>`,
 knife:()=>`<g transform="rotate(-24) translate(0 -44)"><path d="M-22 -18H104Q112 6 74 12H-22Z" fill="${steel}" ${INK7}/><path d="M-22 12L-14 6L-6 12L2 6L10 12L18 6L26 12L34 6L42 12L50 6L58 12L66 7L74 12" fill="none" stroke="#3a2417" stroke-width="3"/><path d="M-100 -20Q-106 -4 -96 14Q-60 20 -20 15V-20Q-60 -14 -100 -20Z" fill="#9a6536" ${INK7}/><circle cx="-78" cy="-3" r="5" fill="#e2c16f" ${INK7s}/><circle cx="-44" cy="-3" r="5" fill="#e2c16f" ${INK7s}/></g>`,
 pot:(l,o={})=>`${o.lidless?'':`<path d="M-76 -112Q-64 -146 0 -148T76 -112Z" fill="#d1603d" ${INK7}/><ellipse cy="-153" rx="13" ry="9" fill="#3a2417"/>`}<path d="M-80 -110H80V-26Q78 -2 50 -2H-50Q-78 -2 -80 -26Z" fill="#d1603d" ${INK7}/>${o.lidless?`<ellipse cy="-110" rx="80" ry="15" fill="#f4ead6" ${INK7}/>`:'<path d="M-84 -112H84" stroke="#3a2417" stroke-width="9" stroke-linecap="round"/>'}<path d="M-82 -92Q-112 -94 -108 -74Q-104 -64 -80 -68M82 -92Q112 -94 108 -74Q104 -64 80 -68" fill="none" stroke="#3a2417" stroke-width="12"/><path d="M-82 -92Q-112 -94 -108 -74Q-104 -64 -80 -68M82 -92Q112 -94 108 -74Q104 -64 80 -68" fill="none" stroke="#d1603d" stroke-width="6"/><path d="M-62 -92V-34" stroke="#f0a283" stroke-width="7" stroke-linecap="round" opacity=".8"/><ellipse cx="4" cy="-52" rx="27" ry="15" fill="#e8c46a" ${INK7s}/><path d="M-10 -52H18M-4 -58L4 -46L12 -58" stroke="#3a2417" stroke-width="3" fill="none"/>`,
 lid:()=>`<path d="M-80 -12Q-66 -50 0 -52T80 -12Q0 4 -80 -12Z" fill="#d1603d" ${INK7}/><ellipse cy="-57" rx="13" ry="9" fill="#3a2417"/>`,
 grater:l=>`<path d="M-24 -150Q-22 -182 0 -182T24 -150" fill="none" stroke="#3a2417" stroke-width="15"/><path d="M-24 -150Q-22 -182 0 -182T24 -150" fill="none" stroke="#3f7a6a" stroke-width="9"/><path d="M-34 -150H34L54 -6Q0 6 -54 -6Z" fill="${steel}" ${INK7}/>${[0,1,2,3,4,5].map(r=>[-2,-1,0,1,2].map(c=>`<ellipse cx="${c*(12+r*1.2)+(r%2?4:-2)}" cy="${-132+r*21}" rx="4" ry="5" fill="#7c868c"/>`).join('')).join('')}${tag(l,2,-40)}`,
 cork:()=>`<path d="M-62 -152Q0 -172 62 -152Q66 -136 58 -130Q0 -146 -58 -130Q-66 -136 -62 -152Z" fill="#9a6536" ${INK7}/><path d="M0 -140V-92" stroke="#3a2417" stroke-width="12"/><path d="M0 -140V-92" stroke="${steel}" stroke-width="6"/><path d="M0 -92Q24 -84 0 -74Q-24 -64 0 -56Q24 -46 0 -38Q-20 -30 0 -22L2 -6" fill="none" stroke="#3a2417" stroke-width="11" stroke-linecap="round"/><path d="M0 -92Q24 -84 0 -74Q-24 -64 0 -56Q24 -46 0 -38Q-20 -30 0 -22L2 -6" fill="none" stroke="${steel}" stroke-width="5" stroke-linecap="round"/>`,
 foil:()=>[0,1,2].map(i=>`<path d="M-88 ${-54-i*16}H88L70 ${-4-i*16}H-70Z" fill="#dfe3e6" ${INK7s}/>`).join('')+`<path d="M-96 -92H96V-84H-96Z" fill="#f2f4f5" ${INK7s}/><path d="M-60 -78L-52 -44M-30 -78L-26 -44M0 -78V-44M30 -78L26 -44M60 -78L52 -44" stroke="#8f989e" stroke-width="3"/>`,
 bottle:(l,o={})=>`<path d="M-15 -182H15V-142Q16 -124 36 -108Q46 -98 46 -84V-16Q46 -2 32 -2H-32Q-46 -2 -46 -16V-84Q-46 -98 -36 -108Q-16 -124 -15 -142Z" fill="${o.full?'#7fb9c9':'#cfe6e4'}" fill-opacity="${o.full?.9:.75}" ${INK7}/><path d="M-19 -188H19V-176H-19Z" fill="#e5f1ef" ${INK7s}/><path d="M-32 -84V-24" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>${o.air?`<path d="M-33 -106Q-45 -96 -45 -80V-${40+o.air*30}H45V-80Q45 -96 33 -106Q16 -124 15 -142V-170H-15V-142Q-16 -124 -33 -106Z" fill="#f4fbfa" opacity=".85" stroke="#fff" stroke-width="3"/>`:''}${tag(l,2,-52)}`,
 kettle:()=>`<path d="M-68 -126Q-100 -116 -96 -70Q-94 -34 -70 -28" fill="none" stroke="#3a2417" stroke-width="19"/><path d="M-68 -126Q-100 -116 -96 -70Q-94 -34 -70 -28" fill="none" stroke="#4b5257" stroke-width="12"/><path d="M52 -118L90 -130L66 -76Z" fill="${steel}" ${INK7}/><path d="M-62 -138H56L68 -22H-72Z" fill="${steel}" ${INK7}/><path d="M-62 -138Q-4 -164 56 -138Z" fill="#4b5257" ${INK7}/><ellipse cx="-3" cy="-156" rx="11" ry="7" fill="#3a2417"/><path d="M-80 -22H76V-3H-80Z" fill="#4b5257" ${INK7}/><path d="M76 -10Q104 -14 98 -2T112 4" fill="none" stroke="#3a2417" stroke-width="6"/><path d="M-44 -122L-50 -38" stroke="#f4f7f8" stroke-width="8" stroke-linecap="round"/><circle cx="48" cy="-12" r="5" fill="#d1603d"/>`,
 tray:l=>`<path d="M-102 -74H102L112 -12Q0 6 -112 -12Z" fill="#8f989e" ${INK7}/><path d="M-88 -64H88L95 -22Q0 -10 -95 -22Z" fill="#6f797f" ${INK7s}/><path d="M-70 -56L-74 -28" stroke="#c9ced2" stroke-width="6" stroke-linecap="round"/>${tag(l,30,-42)}`,
 jar:(l,o={})=>`<path d="M-50 -122H50Q62 -116 62 -100V-18Q62 -2 46 -2H-46Q-62 -2 -62 -18V-100Q-62 -116 -50 -122Z" fill="#d5ebe8" fill-opacity=".8" ${INK7}/><path d="M-46 -98V-26" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${o.open?`<ellipse cy="-122" rx="50" ry="9" fill="#eef7f5" ${INK7s}/>`:`<path d="M-56 -148H56V-120H-56Z" fill="${steel}" ${INK7}/><path d="M-56 -134H56" stroke="#7c868c" stroke-width="3"/>`}<text y="-50" text-anchor="middle" font-size="27" font-weight="700" fill="#3a2417">Sugar</text>`,
 jlid:()=>`<path d="M-56 -30H56V-3H-56Z" fill="${steel}" ${INK7}/><ellipse cy="-30" rx="56" ry="9" fill="#e4e8ea" ${INK7s}/>`,
 pan:l=>`<path d="M52 -86L112 -112Q122 -114 124 -106T116 -94L58 -68Z" fill="#33383b" ${INK7}/><path d="M-66 -92Q-56 -116 -4 -118T58 -92Z" fill="${steel}" ${INK7}/><ellipse cx="-4" cy="-122" rx="12" ry="7" fill="#33383b" ${INK7s}/><path d="M-70 -92H62V-20Q60 -2 38 -2H-46Q-68 -2 -70 -20Z" fill="${steel}" ${INK7}/><path d="M-54 -78V-24M44 -78V-30" stroke="#f4f7f8" stroke-width="8" stroke-linecap="round"/>${tag(l,-6,-44)}`,
 jam:()=>`<path d="M-46 -112H46Q56 -106 56 -94V-16Q56 -2 42 -2H-42Q-56 -2 -56 -16V-94Q-56 -106 -46 -112Z" fill="#e3efec" fill-opacity=".85" ${INK7}/><path d="M-50 -136H50V-110H-50Z" fill="#c95f43" ${INK7}/><path d="M-30 -134V-112M-10 -134V-112M10 -134V-112M30 -134V-112" stroke="#f0a283" stroke-width="5"/><path d="M-38 -76H38V-28H-38Z" fill="#fffdf6" ${INK7s}/><ellipse cx="-10" cy="-50" rx="10" ry="12" fill="#b9413a" ${INK7s}/><ellipse cx="12" cy="-48" rx="10" ry="12" fill="#b9413a" ${INK7s}/><path d="M-10 -62Q0 -74 12 -60" fill="none" stroke="#4e7a5a" stroke-width="4"/>`,
 israel:()=>`<path d="M-92 -84Q-84 -4 -24 -2H24Q84 -4 92 -84Z" fill="#c9dfee" fill-opacity=".85" ${INK7}/><ellipse cy="-84" rx="92" ry="17" fill="#e8f3fa" ${INK7}/><path d="M-62 -62Q-54 -26 -30 -18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-10 -58H74V-22H-10Z" fill="#fffdf6" ${INK7s}/><text x="32" y="-34" text-anchor="middle" font-size="19" font-weight="700" fill="#2f4f8a">ישראל</text>`}})(),
 /* what it's called, in one line or two; whether it goes in with a bracha (w), without one (n) or stays dry (d); why; and the place in the chapter. bad: what I did wrong, if that needs its own words */
 KEL9={
 cup:['Silver cup',,'w','Silver is metal.','31:2'],plates:['China plates',,'d','China doesn’t need the mikveh.','31:2'],board:['Wooden board',,'d','Wood doesn’t need the mikveh.','31:2'],knife:['Bread knife','with a wooden handle','w','The blade touches the bread, and the blade is metal.','31:2'],
 pot:['Enamel pot',,'w','Enamel is only a coating. The pot under it is metal.','31:2'],grater:['Grater',,'w','It’s metal, and it touches food that’s ready to eat.','31:3'],cork:['Corkscrew',,'d','It’s metal, but it’s for the cork and not for food.','31:3'],foil:['Foil trays','to use once','d','We use them once and throw them away, so they aren’t lasting dishes.','31:9'],
 bottle:['Glass bottle',,'w','It’s glass, and we’ll pour our water from it.','31:2'],kettle:['Electric kettle',,'nd','For something electric there are grounds to be lenient. If it can go in, it goes in without a bracha.','31:10']/* Sam, 1 January 2027: "Give the option, fine to leave out" */,cand:['Candlesticks',,'d','They’re metal, but they hold candles and not food.','31:3'],tray:['Oven tray',,'w','It’s metal, and the food is baked on it.','31:10'],
 jar:['Sugar jar',,'w','It’s glass, and the sugar is kept in it.','31:3'],pan:['Steel pot','with a plastic handle','w','The part that holds the food is metal.','31:2'],jam:['Jam jar','that we finished','nd','',''],israel:['Glass bowl','made in Yerushalayim','d','Jews made it, and my friends bought it in a Jewish shop there.','31:6']},
 /* how big a drawing is: centimetres to one of its units, so that a corkscrew is smaller than a pot. The ruler of the room (sizes.js) says the rest */
 U9={cup:.1056,plates:.15,board:.18,knife:.165,pot:.15,lid:.15,grater:.132,cork:.1,foil:.15,bottle:.154,kettle:.14,cand:.2,tray:.175,jar:.115,jlid:.115,pan:.16,jam:.106,israel:.13},
 rz9=(k,y)=>U9[k]*cmAt('mikveh',0,y,1),
 WAY9={w:'With a bracha',n:'Without a bracha',d:'Stays dry'};

function presents9(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',K='tovel',pal=W?'Daniel':'Rachel';let q,c,s;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  at=(k,x,y,z,l,o)=>`<g transform="translate(${x} ${y}) scale(${z})"><ellipse cy="-4" rx="74" ry="9" fill="#2a1408" opacity=".3"/>${ART9[k](l,o)}</g>`,
  text=(x,y,t,z,w=600)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="${w}" fill="#3a2417" stroke="#fff6e2" stroke-width="${z*.22}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
 a=await pickUp(K,'I was in the middle of the wedding presents.',a,1);if(gone())return;
 S.L=S.Ls=4;NO=0;

 /* ================= 1. at home: the book, and the boxes ================= */
 const home=(o={})=>{const Y=738,HT=n=>tallAt('home2',n,0,Y,1),bx=(x,w,h,t)=>`<path d="M${x-w/2} ${772-h}H${x+w/2}L${x+w/2-5} 772H${x-w/2+5}Z" fill="#c99a68" ${INK7}/><path d="M${x-w/2-5} ${764-h}H${x+w/2+5}V${782-h}H${x-w/2-5}Z" fill="#d9ae7c" ${INK7}/><path d="M${x} ${764-h}V772" stroke="#b98957" stroke-width="12" opacity=".7"/>${t?tag7(x,772-h*.42,t,23):''}`;
  const book=`<g transform="translate(600 488)"><path d="M-44 -2L-36 -18H40L48 -2V6H-44Z" fill="#4b7c86" ${INK7s}/><path d="M-40 -3L-33 -16H37L44 -3Z" fill="#fffdf6" ${INK7s}/><path d="M2 -16V-3" stroke="#3a2417" stroke-width="2"/></g>`;
  box7(1200,800,`<rect x="-1500" y="-1500" width="4200" height="1510" fill="#efe2cc"/><rect x="-1500" y="790" width="4200" height="1500" fill="#c9975f"/>${pic('home2',0,0,1200,800)}`+(o.tap?thing7('book','The book',530,430,140,84,book+dot7(600,470)):book)
   +whoAt('home2',W?'w_stand':'m_stand',340,Y)+whoAt('home2',W?'m_stand':'w_stand',450,Y)+`<ellipse cx="680" cy="774" rx="200" ry="10" fill="#2a1408" opacity=".3"/>`+(o.tap?thing7('box','The boxes',536,640,300,136,bx(764,140,96)+bx(604,148,108,'From the wedding')+dot7(604,720)):bx(764,140,96)+bx(604,148,108,'From the wedding')),[262,262,580,530],1);still8()};
 const BK=[{b:'Peninei Halacha, Kashrut 31',h:'Which dishes?',t:'<p>New dishes of <b>metal</b> or <b>glass</b> go to the mikveh before we use them, with a bracha. China, wood and plastic don’t.</p><p>A coating doesn’t change what a dish is, and nor does a handle. I look at the part that touches the food.</p>'},
  {b:'Peninei Halacha, Kashrut 31',h:'What is it for?',t:'<p>It’s for things that touch <b>food that’s ready to eat</b>, and for jars that we keep food in. What never touches food stays dry.</p><p>So does what we use <b>once</b> and throw away, and a dish that <b>Jews made</b> and sold to Jews.</p>'},
  {b:'Peninei Halacha, Kashrut 31',h:'Without a bracha',t:'<p>If it’s <b>electric</b>, there are grounds to be lenient. Where it can go in, it goes in without a bracha, and dries for more than a day.</p><p>A <b>jar that food was sold in</b> can be used as it is. Whoever wants to be strict dips it, without a bracha.</p>'},
  {b:'Peninei Halacha, Kashrut 31',h:'In the water',t:'<p>Price labels and glue come off. <b>All of it goes under at once</b>, handle and lid too, and the water has to fill it.</p><p>In the water I <b>let go for a moment</b>. If I’m afraid to drop it, I wet my hand in the mikveh first, and then I can hold on.</p>'}];
 S.t=930;await next(()=>{});if(gone())return;
 /* Painter's box, just opened */
 await byHand({W:1024,H:1536,full:1,box:[0,420,1024,1000],say:'Thursday. We open the first of our wedding presents.',back:()=>pic('wd_box',0,0,1024,1536),things:()=>[{k:'open',x:190,y:560,w:640,h:470,name:'The box of presents. I look inside',tap:ui=>{A.cloth();ui.done(1)}}]});if(gone())return;
 await next(()=>home({tap:1}));if(gone())return;
 c='There are two boxes of them.';s='We want to use them on Shabbat.';let read=0;
 for(;;){home({tap:1});q=await pickOne(c,s,[]);if(gone())return;s='';
  if(q==='book'){A.page();await pages7('#4b7c86',BK,'Close the book');if(gone())return;read=1;c='We take the boxes, and the book.';continue}
  if(!read){A.no();helped(K);wrongCap();c='First I look up which of them go to the mikveh.';continue}break}
 A.cloth();await okay(`${pal}: “I’ll carry the one with the plates.”`,'The kelim mikveh is next to the shul.',W?'“Thank you. I’ll take this one”':'“And I’ll take this one”');if(gone())return;A.door();

 /* ================= 2. by the water: four boxes of four, put down in three places ================= */
/* the words under the things are bigger on a small phone */
 const F=vh<640?1.7:1,pool=(y=0)=>`<rect x="-2400" y="-900" width="5600" height="4800" fill="#cdb48a"/>${[-1,1].map(m=>`<g transform="translate(${m<0?0:1600} 0) scale(-1 1)">${pic('mikveh',0,y,800,1422)}${[1384,1670,1956,2242,2528].map(z=>pic('mikveh_floor',0,y+z,...META.mikveh_floor)).join('')}</g>`).join('')}${pic('mikveh',0,y,800,1422)}${[1384,1670,1956,2242,2528].map(z=>pic('mikveh_floor',0,y+z,...META.mikveh_floor)).join('')}`,
  BOX=[['board','plates','cup','knife'],['pot','grater','cork','foil'],['cand','kettle','bottle','tray'],['jar','pan','jam','israel']],
  FROM=['The cup is from Ezra. Noa gave us the plates, and Leah the board and the knife.','The pot is from Rachel’s mom, and the chazan’s family gave us the other three.',`The candlesticks were ${W?'my':'Rachel’s'} grandmother’s. The rest are from Uncle Norman.`,'The bowl is from friends who live in Yerushalayim. The jam jar is ours. We finished the jam.'],
  TOW={w:[10,1340,780,166],n:[10,1528,780,150],d:[10,1700,780,176]},COL={w:'#a9cfd6',n:'#e9d28f',d:'#e2b3a0'},down={w:[],n:[],d:[]},
  slot=(p,i)=>p==='w'?[80+i*92,1462+(i%2)*12]:p==='n'?[170+i*150,1638]:[92+i*124,1828+(i%2)*12],
  towels=()=>Object.entries(TOW).map(([p,[x,y,w,h]])=>`<path d="M${x+4} ${y+4}Q${x+w/2} ${y-4} ${x+w-4} ${y+4}L${x+w} ${y+h-4}Q${x+w/2} ${y+h+5} ${x} ${y+h-4}Z" fill="${COL[p]}" ${INK7}/><path d="M${x+8} ${y+h-20}H${x+w-8}" stroke="#fffdf6" stroke-width="6"/>`+down[p].map((k,i)=>{const[x,y]=slot(p,i);return at(k,x,y,rz9(k,y))}).join('')+text(x+w/2,y+h-9,WAY9[p],30*F)).join('');
 S.t=990;
 for(let b=0;b<4;b++){const P4=BOX[b],XY=vh<640?[[104,2150],[302,2150],[500,2150],[698,2150]]:[[200,2120],[600,2120],[200,2410],[600,2410]];let out='';if(!b)await next(()=>{easel(800,2300,400,pool());Z=[400,1850,1200];shulFit();still8()});if(gone())return;
  const v=await byHand({W:800,H:2300,box:vh<640?[0,1325,800,890]:[0,1325,800,1120],back:()=>pool()+towels(),
   things:()=>P4.map((k,i)=>{if(Object.values(down).some(l=>l.includes(k)))return 0;const[x,y]=XY[i],[n,n2]=KEL9[k];return{k,x:x-(vh<640?98:190),y:y-250,w:vh<640?196:380,h:292,name:n+(n2?' '+n2:''),art:at(k,x,y-26,rz9(k,y-26))+text(x,y+(n2?2:10)*F,n,vh<640?27:27*F)+(n2?text(x,y+30*F+(vh<640&&i%2?24:0),n2,vh<640?21:23):''),dot:0}}),
   places:()=>({w:[...TOW.w,'With a bracha'],n:[...TOW.n,'Without a bracha'],d:[...TOW.d,'Stays dry']}),
   drop:(k,p,ui)=>{const[,,ok,why,src]=KEL9[k],left=()=>P4.some(z=>!Object.values(down).some(l=>l.includes(z)));
    if(!ok.includes(p)){helped(K);ui.say(k==='jam'?'Food was sold in it, and we only bought the food. So there’s no bracha.':why+(ok==='w'?p==='n'?' So it has a bracha.':' So it goes in, with a bracha.':ok==='d'?' So it stays dry.':''),`Peninei Halacha, Kashrut ${k==='jam'?'31:9':src}`,1);return false}
    down[p].push(k);out+=k+':'+p+' ';if(k==='jam')ui.say(p==='n'?'We dip it to be strict, without a bracha.':'We use it as it is. That’s allowed, because we only bought the jam.','Peninei Halacha, Kashrut 31:9');else ui.say(k==='kettle'&&p==='d'?'For something electric there are grounds to be lenient, so it can stay out.':why,`Peninei Halacha, Kashrut ${src}`);
    if(!left()){ui.busy=1;ui.wait(2300).then(()=>ui.done(out.trim()))}return true},
   say:b?FROM[b]:'I put each thing down by the water, on the towel where it belongs.',sub:b?['','The second box.','The third box.','The last box.'][b]:FROM[0]});if(gone())return;
  v.split(' ').forEach(z=>{const[k,p]=z.split(':');if(k&&!down[p].includes(k))down[p].push(k)})}
 A.good(3);const strict=down.n.includes('jam');

 /* ================= 3. the labels, and what is shut ================= */
 const lb={grater:0,bottle:0,tray:0,pan:0,jar:0},LX={grater:[130,560],bottle:[310,560],tray:[570,560],pan:[160,800],jar:[390,800],pot:[650,800]};
 const bench=`<rect x="-2400" y="-2400" width="5600" height="5600" fill="#e8dcc4"/><path d="M-2400 330H3200" stroke="#c4b492" stroke-width="5"/><path d="M-20 560H820V590H-20Z" fill="#b98957" ${INK7}/><path d="M-20 800H820V830H-20Z" fill="#b98957" ${INK7}/><path d="M20 590V800M780 590V800M20 830V1000M780 830V1000" stroke="#7a4a22" stroke-width="22"/>`;
 await byHand({W:800,H:1000,box:[0,350,800,500],back:()=>bench,things:()=>Object.keys(LX).map(k=>{const[x,y]=LX[k],l=lb[k];return{k,x:x-100,y:y-200,w:200,h:204,name:KEL9[k][0]+(k==='jar'?'’s lid':''),still:1,dot:k==='pot'||l===(k==='jar'?1:2)?0:1,art:(k==='jar'&&l?at('jlid',x+104,y,U9.jlid*7):'')+at(k,x,y,U9[k]*7,l,{open:k==='jar'&&l}),
    tap:ui=>{if(k==='pot')return ui.say('The gold badge is the maker’s name. We like it, and many people leave one on, so it can stay.','Peninei Halacha, Kashrut 31:4');
     if(k==='jar'){if(lb.jar)return;lb.jar=1;A.click();ui.say('The lid comes off, so that the water can get inside. It’s a part of the jar, and it goes in too.');return ui.draw()}
     if(l===2)return;lb[k]=l+1;if(l)A.water();else A.page();ui.say(l?'I rub the glue off with a cloth and some oil.':'The price is off, and the glue is still there.');ui.draw()}}}),
  bar:()=>['They’re ready for the water',ui=>{const m=Object.keys(lb).find(k=>lb[k]<(k==='jar'?1:2));if(m){helped(K);return ui.say(m==='jar'?'The jar is shut. The water has to get inside.':lb[m]?`There’s still glue on the ${KEL9[m][0].toLowerCase()}. It would keep the water away.`:`There’s still a price on the ${KEL9[m][0].toLowerCase()}.`,'Peninei Halacha, Kashrut 31:4',1)}ui.done()}],
  say:'Before they go in, the water has to be able to touch every part.',sub:'I get them ready.'});if(gone())return;

 /* ================= 4. one bracha, and nothing between it and the first one ================= */
 const IN=['cup','knife','grater','pot','bottle','tray','jar','pan'],wet=[],dry9=()=>[...wet],
  hand=(x,y,open,z=1)=>{const n=open?'hL':'hR',w=150*z,h=w*META[n][1]/META[n][0];return open?`<g transform="translate(${x-142*z} ${y}) rotate(-20)">${pic(n,-w/2,-h*.3,w,h)}</g><g transform="translate(${x+142*z} ${y}) rotate(20)">${pic('hR',-w/2,-h*.3,w,h)}</g>`:`<g transform="translate(${x-78*z} ${y}) rotate(24)">${pic('hL',-w/2,-h*.3,w,h)}</g><g transform="translate(${x+78*z} ${y}) rotate(-24)">${pic('hR',-w/2,-h*.3,w,h)}</g>`},
  ring=(x,y,r=1)=>`<g fill="none" stroke="#f2fbfc" stroke-width="5" opacity=".85">${[1,1.35,1.7].map(z=>`<path d="M${x-110*z*r} ${y}a${110*z*r} ${34*z*r} 0 0 0 ${220*z*r} 0"/><path d="M${x+96*z*r} ${y-22*z*r}a${110*z*r} ${34*z*r} 0 0 0 ${-192*z*r} 0" opacity=".6"/>`).join('')}</g>`,
  PX=330,PY=1010,
  /* the pool from the near side, with the bench and whoever is helping me behind it */
  water=(o={})=>pool()+whoAt('mikveh',W?'m_stand':'w_stand',700,830)+wet.map((k,i)=>at(k,508+(i%5)*33+(i>4?16:0),572+(i%5)*13+(i>4?22:0),U9[k]*cmAt('mikveh',600,572+(i%5)*13+(i>4?22:0)))).join(''),
  edge=(l,tap)=>l.map((k,i)=>{const n=l.length>5?i<5?5:l.length-5:l.length,x=400+(i%5-(n-1)/2)*(n>4?147:194),y=l.length>5&&i<5?1420:1545;return{k,x:x-77,y:y-146,w:154,h:154,name:KEL9[k]?KEL9[k][0]:k,art:at(k,x,y,rz9(k,y),2,{open:k==='jar'}),dot:tap?1:0}});
 await until(K,'How does the bracha end?','Eight things go in with a bracha.',[['keli','<span class="he" style="font-size:20px">כֶּלִי</span> …al tevilat keli'],['kelim','<span class="he" style="font-size:20px">כֵּלִים</span> …al tevilat kelim']],'kelim',{keli:'That’s for one thing. One bracha covers all eight, so I say kelim.'});if(gone())return;
 const all=(say,tp)=>{easel(800,2300,400,water()+(tp?thing7('pal',pal,610,430,180,410,dot7(700,640)):'')+edge(IN).map(t=>tp?thing7(t.k,t.name,t.x,t.y,t.w,t.h,t.art):t.art).join(''));Z=[400,1000,1130];shulFit();still8()};
 await next(()=>all());if(gone())return;cap('');await sayIt('tevilah');if(gone())return;
 const why9={pal:'I don’t talk between the bracha and the first one. I’ll answer afterwards.'};
 {const fit=()=>{const c=$('#cap').getBoundingClientRect(),t=c.height?c.bottom+6:62,s=Math.min(vw/800,(vh-90-t)/1160),sv=$('#shul svg');sv.style.cssText=`width:${800*s}px;height:${2300*s}px;left:${vw/2-400*s}px;top:${t-410*s}px;overflow:visible`};
  all(0,1);shulFit=fit;fit();await tap7(K,`${pal}: “Did you lock the car?”`,'I’ve said the bracha.',IN,why9);if(gone())return}
 let first=rewinding()?0:0;

 /* ================= 5. in they go, in any order ================= */
 /* each has its own way: what the picture shows, what I say, and what I tap next */
 let left=[...IN],ans=0;
 const STEP={
  cup:[['It’s in the water, and my fingers are covering a part of it. I open my hands.','hand',{}],['I let go, and take it out again. The water touched all of it.','',{open:1}]],
  knife:0,
  grater:0,
  pot:[['The pot is under, and it’s full. I let go of it.','hand',{}],['Now the lid. It’s a part of the pot.','lid',{open:1,lidon:1}],['The lid is under too, and I let go.','',{open:1,lid:1}]],
  bottle:[['There’s air in it. Where there’s air, the water doesn’t touch the glass. I tip it.','item',{air:2}],['Some of the air came out. I tip it more.','item',{air:1,tip:62}],['It’s full now. I let go.','hand',{tip:88,full:1}],['The water is on every side of it, inside and out.','',{tip:88,full:1,open:1}]],
  tray:[['One end is under and one end is out. If I did one half and then the other, it wouldn’t count. I turn it.','item',{half:1}],['Now all of it is under at once. I let go.','hand',{}],['It’s out, and it was covered from end to end.','',{open:1}]],
  jar:[['It’s heavy when it’s full, and I don’t want to drop it. I take it out, and wet my hands in the mikveh first.','water',{}],['My hands are wet, so the water is under my fingers too. Now I can hold on. In it goes, and then the lid.','lid',{wet:1,lidon:1}],['That’s the jar and the lid.','',{lid:1,open:1}]],
  pan:[['The steel is under, but the plastic handle is dry. It’s a part of the pot, so it goes in too. I push it down.','item',{handle:1}],['All of it is under. I let go.','hand',{}],['Handle and all.','',{open:1}]]};
 const SRC={pan:'31:2',pot:'31:3, note 2'};
 const dip=async k=>{/* one thing, or the basket: each tap is an answer of its own */
  const pair=k==='basket',ST=pair?[['The knife and the grater are in the basket, and the water comes through it. I shake it, so that the water gets between them.','item',{}],['Once more.','item',{sh:1}],['The water touched them on every side.','',{sh:2}]]:STEP[k];
  for(let i=0;i<ST.length;i++){const[t,what,o]=ST[i];if(o.lid||o.lidon||i===0||1)A[i?'water':'plunge']();
   const dy=o.half?-20:0,body=pair?bask9(PX+(o.sh===1?-26:o.sh===2?22:0),PY,1.5,1,o.sh?(o.sh===1?-5:5):0):`<g transform="translate(${PX} ${PY+70+dy}) rotate(${o.tip?-o.tip:o.half?-24:o.handle?0:0} 0 -60) scale(${Math.min(1.7,U9[k]*10.5)})">${ART9[k==='pot'&&(o.lid)?'lid':k==='jar'&&o.lid?'jlid':k](2,{open:1,lidless:k==='pot',air:o.air,full:o.full})}</g>`,
    /* the water over whatever is under it */
    cov=`<defs><radialGradient id="wt9"><stop offset=".62" stop-color="#7fbccb" stop-opacity=".46"/><stop offset="1" stop-color="#7fbccb" stop-opacity="0"/></radialGradient></defs><ellipse cx="${PX}" cy="${o.half?PY+80:o.handle?PY+40:PY-50}" rx="${o.half||o.handle?230:245}" ry="${o.half||o.handle?110:220}" fill="url(#wt9)"/>`,
    hs=pair?'':o.wet?'':hand(PX,PY+26,o.open,1.15),
    lidO=o.lidon?thing7('lid','The lid',450,1130,170,130,at(k==='pot'?'lid':'jlid',535,1240,.95)+dot7(535,1190)):'',
    parts=water()+`<g data-near>${body}</g>`+cov+ring(PX,PY+40)+(o.wet?hand(PX,PY+26,0,1.15):hs)+lidO+(o.air?'<g fill="none" stroke="#fff" stroke-width="4">'+[0,1,2].map(j=>`<circle cx="${PX-40+j*38}" cy="${PY-170-j*16}" r="${8+j*3}"/>`).join('')+'</g>':'');
   const tp=what==='hand'?thing7('hand','My hands',PX-170,PY-10,340,200,dot7(PX-64,PY+100)):what==='item'?thing7('item',pair?'The basket':KEL9[k][0],PX-170,PY-165,340,275,dot7(PX,PY-60)):what==='water'?thing7('water','The water',60,860,420,400,dot7(PX,PY-120)):'';
   easel(800,2300,400,parts+tp);const sv=$('#shul svg');shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),t0=c.height?c.bottom+6:62,b=d.innerHTML?vh-d.offsetHeight-94:vh-90,z=Math.max(vw/800,Math.min(vw/580,(b-t0)/560));sv.style.cssText=`width:${800*z}px;height:${2300*z}px;left:${Math.min(0,Math.max(vw-800*z,vw/2-340*z))}px;top:${(t0+b)/2-1005*z}px;overflow:visible`};shulFit();$('#clk').textContent=clock();
   const src=i===0?`Peninei Halacha, Kashrut ${SRC[k]||'31:4'}`:'';
   if(what)await tap7(K,t,src,[what],{});else await okay(t,src,`Give ${pair?'them':'it'} to ${pal}`);if(gone())return}};
 for(;;){const L8=left.length?left:[];if(!L8.length)break;
  const small=['knife','grater'].every(k=>left.includes(k));let inb='';
  const v=await byHand({W:800,H:2300,box:[0,800,800,790],back:()=>water(),
   things:()=>[...edge(left.filter(k=>!inb.includes(k)),1),...(left.includes('knife')||left.includes('grater')?[{k:'basket',x:20,y:1160,w:230,h:150,name:'The basket',art:bask9(135,1300,.9,0,0,inb),dot:inb.split(' ').length>2?1:0}]:[])],
   places:k=>k==='knife'||k==='grater'?{basket:[20,1160,230,150,'The basket'],pool:[280,760,400,400,'The water']}:{pool:[60,700,600,440,'The water']},
   drop:(k,p,ui)=>{if(k==='basket'){if(inb.split(' ').length<3){ui.say('The knife and the grater go in the basket first.','',1);return false}ui.done('basket');return true}
    if(k==='knife'||k==='grater'){if(p==='pool'){ui.say('It’s sharp, and I don’t want to grab at it under the water. It goes in the basket.','Peninei Halacha, Kashrut 31:4',1);return false}inb+=k+' ';ui.say(inb.split(' ').length>2?'The basket is ready.':`And the ${k==='knife'?'grater':'knife'}.`);return true}
    ui.done(k);return true},
   say:ans?(left.length>2?'Which one is next?':'And the next one?'):`What goes in first?`,sub:ans?'':'I put it in the water. Whatever is sharp goes in the basket.'});if(gone())return;
  await dip(v);if(gone())return;const g=v==='basket'?['knife','grater']:[v];left=left.filter(k=>!g.includes(k));wet.push(...g);A.cloth();
  if(!ans){ans=1;all();await okay(W?'“Yes, I locked it.”':'“Yes, I locked it.”',`I’ve started, so now I can answer. ${pal} dries each thing, and puts it on the bench.`,'Go on');if(gone())return}}
 A.good(4);

 /* ================= 6. without a bracha ================= */
 {const ket=down.n.includes('kettle');let l=[...ket?['kettle']:[],...strict?['jam']:[]];c='These have no bracha.';
 while(l.length){const v=await byHand({W:800,H:2300,box:[0,800,800,790],back:()=>water(),things:()=>edge(l,1),places:()=>({pool:[60,700,600,440,'The water']}),drop:(k,p,ui)=>{ui.done(k);return true},say:l.length>1?'These go in without a bracha.':strict?'And this one.':'The kettle goes in without a bracha.',sub:l[0]==='kettle'?'The plug is out of the wall, and at home.':''});if(gone())return;
  STEP[v]=v==='kettle'?[['It goes right under, with its base and its cord. I let go.','hand',{}],[`${pal}: “We don’t switch it on until Sunday. It has to dry right through first.”`,'',{open:1}]]:[['I let go of the jar.','hand',{}],['That’s the last one.','',{open:1}]];SRC.kettle='31:10';SRC.jam='31:9';await dip(v);if(gone())return;l=l.filter(k=>k!==v);wet.push(v)}}

 /* ================= 7. home ================= */
 S.t=1080;await next(()=>home());if(gone())return;
 await okay('Everything is home, and packed in its box until tomorrow.','The cup is at the top, for Kiddush.','“And the plates are at the bottom”');if(gone())return;
 yearEnd('The wedding presents',['Eight things went in the mikveh with one bracha.',...down.n.length?[`The ${[...down.n.includes('kettle')?['kettle']:[],...strict?['jam jar']:[]].join(' and the ')} went in without a bracha.`]:[],`The china, the wood, the foil, the corkscrew, the candlesticks${down.n.includes('kettle')?'':', the kettle'}${strict?'':', the jam jar'} and the bowl stayed dry.`],'The wedding presents again',()=>openYear(S.who,K))})()}
/* a wire basket, with its foot at x,y. inb: what is in it */
const bask9=(x,y,z,on,turn=0,inb='knife grater ')=>`<g transform="translate(${x} ${y+(on?60:0)}) rotate(${turn}) scale(${z})"><path d="M-70 -84Q0 -176 70 -84" fill="none" stroke="#3a2417" stroke-width="9"/><path d="M-70 -84Q0 -176 70 -84" fill="none" stroke="#c9ced2" stroke-width="4"/>${inb.includes('grater')?`<g transform="translate(-24 -14) scale(.62)">${ART9.grater(2)}</g>`:''}${inb.includes('knife')?`<g transform="translate(22 -26) rotate(-34) scale(.62)">${ART9.knife()}</g>`:''}<path d="M-88 -84H88L72 -2H-72Z" fill="#c9ced2" fill-opacity=".28" ${INK7}/><path d="M-60 -84L-50 -2M-30 -84L-25 -2M0 -84V-2M30 -84L25 -2M60 -84L50 -2M-84 -58H84M-79 -32H79" stroke="#3a2417" stroke-width="3" opacity=".75"/></g>`;
