/* ===== A FEW DAYS BY THE SEA: packing, Tefillat HaDerech, and a kitchen that isn't kosher =====
   Sam, 31 December 2026: "For their honeymoon they'll take a trip somewhere on the coast where Kosher food is more limited so they'll have to take things
   like grape juice/wine, challah, meat, and kasher the place they're staying."
   Tefillat HaDerech: Peninei Halacha, Berakhot 18. 18:1 it is said for "us"; the versions differ a little, and all are good. 18:2 for a road longer than a parsah, almost four
   kilometres, out of the town. 18:3 the best time today is in the parked car before setting off, because stopping at the roadside is dangerous; once a day,
   with all the day's planned drives in mind. The words are Sefaria's Siddur Ashkenaz (Berachot, Tefillat HaDerech), without the line for going home the same day.
   The kitchen: Peninei Halacha, Kashrut. 33:1 as it was used, so it is kashered. 33:4 clean first. 33:5 soap in the water. 33:6 right under boiling water, about three seconds,
   then cold water. 33:8 hot enough to singe paper. 33:10 the guide to a kitchen: sink, counter, hob, oven. 32:4 and 32:10 china and clay. 33:11 a clean glass for cold drinks.
   Pesach 11:1 a counter may be covered instead. Wine, bread, cheese and meat need supervision: Sam's book, as in supermarket.js.
   The kitchen, the road and the things in the cool box are drawn. The briefs for the painter are in the pull request. Its helpers (box7, tap7, pages7) are in the-suit.js */
YEAR.honey={n:'A few days by the sea',s:'Packing, the road and a kitchen to kasher',b:'Peninei Halacha',src:'Berakhot 18; Kashrut 33',c:'#2f6f86',own:1,p:[],go:()=>honeymoon()};
MARRIED.honey=1;
SAY.derech={n:'Tefillat HaDerech',he:'תפילת הדרך',en:'In the parked car, before we drive',ph:[
 ['יְהִי רָצוֹן מִלְפָנֶיךָ ה׳ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ','Yehi ratzon milfanecha, Hashem Eloheinu vElohei avoteinu','May it be Your will, Hashem our God and God of our fathers,'],
 ['שֶׁתּוֹלִיכֵנוּ לְשָׁלוֹם וְתַצְעִידֵנוּ לְשָׁלוֹם','shetolichenu leshalom vetatz’idenu leshalom','to lead us in peace, and to guide our steps in peace,'],
 ['וְתַדְרִיכֵנוּ לְשָׁלוֹם, וְתִסְמְכֵנוּ לְשָׁלוֹם','vetadrichenu leshalom, vetismechenu leshalom','to direct us in peace, and to support us in peace,'],
 ['וְתַגִּיעֵנוּ לִמְחוֹז חֶפְצֵנוּ לְחַיִּים וּלְשִׂמְחָה וּלְשָׁלוֹם','vetagi’enu limchoz cheftzenu lechayim ulesimchah uleshalom','and to bring us to the place we want to reach, for life, for gladness and for peace.'],
 ['וְתַצִּילֵנוּ מִכַּף כָּל אוֹיֵב וְאוֹרֵב וְלִסְטִים וְחַיּוֹת רָעוֹת בַּדֶּרֶךְ','vetatzilenu mikaf kol oyev ve’orev velistim vechayot ra’ot baderech','Save us from every enemy, ambush, robber and wild animal on the road,'],
 ['וּמִכָּל מִינֵי פֻּרְעָנֻיּוֹת הַמִּתְרַגְּשׁוֹת לָבוֹא לָעוֹלָם','umikol minei pur’anuyot hamitragshot lavo la’olam','and from every kind of trouble that comes to the world.'],
 ['וְתִתְּנֵנוּ לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רֹאֵינוּ','vetitnenu lechen ulechesed ulerachamim be’einecha uve’einei chol ro’einu','Let us find favour, kindness and mercy in Your eyes, and in the eyes of all who see us,'],
 ['כִּי אֵל שׁוֹמֵעַ תְּפִלָּה וְתַחֲנוּן אַתָּה','ki El shome’a tefillah vetachanun atah','for You are God, who hears prayer and pleading.'],
 ['בָּרוּךְ אַתָּה ה׳ שׁוֹמֵעַ תְּפִלָּה','Baruch atah Hashem, shome’a tefillah','Blessed are You, Hashem, who hears prayer.']]};
PAGES.derech=[2,2,2,3];
/* ----- what goes in the cool box. What it is, where it stands on our table (middle, foot, width), and what I say when it's in */
/* the table stands close to us: 5.67 to a centimetre, so every width comes from how tall the thing is (sizes.js) */
const P5=5.67,wide5=n=>cmOf(n)*(cmOf(n)<16?1.3:1)*P5*META[n][0]/META[n][1],PACK7={
 wine:{n:'The wine',at:[62,620,wide5('sh_wine')],p:'sh_wine',t:'Our own wine, for Kiddush.',k:'cup'},
 juice:{n:'The grape juice',at:[188,620,wide5('p_juice')],p:'p_juice',t:'Our own grape juice, for Kiddush.',k:'cup'},
 cand:{n:'The Shabbat candles',at:[330,620,wide5('sh_candles0')],p:'sh_candles0',t:'Candles for Shabbat.'},
 pot:{n:'Our big pot',at:[510,620,wide5('k_pot')],p:'k_pot',t:'Our own meat pot.'},
 plate:{n:'Our plates',at:[704,620,150],t:'Our own plates.'},
 chal:{n:'Two challot',at:[118,778,wide5('sh_challot')],p:'sh_challot',t:'Two challot, for Shabbat.'},
 loaf:{n:'The loaf',at:[304,778,wide5('br0')],p:'br0',t:'A loaf, for tonight.'},
 meat:{n:'The chicken, sealed',at:[478,778,158],t:'Chicken from our butcher, sealed.'},
 knife:{n:'Our knife and board',at:[684,778,206],t:'Our own knife and board.'},
 apple:{n:'The apples',at:[78,912,wide5('ap0')],p:'ap0',no:'Not on Leah’s list. We can buy fruit there.'},
 spoon:{n:'The milk spoon',at:[722,912,wide5('k_spoon_b')],p:'k_spoon_b',no:'Blue is for milk, and we’re taking meat.'}},
 DRAW7={plate:()=>[0,-13,-26,-39].map(y=>`<ellipse cy="${y-26}" rx="72" ry="25" fill="#fbf8ef" ${INK7s}/><ellipse cy="${y-27}" rx="52" ry="16" fill="none" stroke="#8a3f4a" stroke-width="4"/>`).join(''),
  meat:()=>`<path d="M-76 -66L76 -66L66 -8H-66Z" fill="#f3f1ea" ${INK7s}/><path d="M-84 -74H84V-60H-84Z" fill="#fff" ${INK7s}/><path d="M-60 -74Q-58 -112 -18 -108Q2 -116 20 -104Q62 -108 62 -74Z" fill="#eab59c" ${INK7s}/><path d="M-36 -98q18 14 40 6M14 -98q16 12 34 8" fill="none" stroke="#b9745c" stroke-width="3"/><path d="M-84 -74Q-60 -126 0 -122Q60 -126 84 -74" fill="#ffffff55" stroke="#8fa0aa" stroke-width="2.500"/><path d="M-40 -58H40V-16H-40Z" fill="#fff" ${INK7s}/><text y="-30" text-anchor="middle" font-size="21" font-weight="700" fill="#2a1c22">Sealed</text>`,
  knife:()=>`<path d="M-98 -18L-62 -74H98L70 -18Z" fill="#d3a268" ${INK7s}/><path d="M-98 -18H70V-4H-98Z" fill="#a5764a" ${INK7s}/><path d="M70 -18L98 -74V-60L70 -4Z" fill="#8f6237" ${INK7s}/><path d="M-50 -40L30 -62Q40 -52 26 -44L-46 -28Z" fill="#dfe3ea" ${INK7s}/><path d="M26 -62L80 -74L84 -60L30 -47Z" fill="#33363f" ${INK7s}/>`},
 item7=(k,x,y,w)=>PACK7[k].p?prop7(PACK7[k].p,x,y,w):`<ellipse cx="${x}" cy="${y-4}" rx="${w*.46}" ry="10" fill="#3a2010" opacity=".28"/><g transform="translate(${x} ${y}) scale(${w/PACK7[k].at[2]})">${DRAW7[k]()}</g>`,
 wood7=(y,c='#b98957')=>`<path d="M-2000 ${y}H2800V2800H-2000Z" fill="${c}" ${INK7}/>${[46,120,215,330,470].map(d=>`<path d="M-2000 ${y+d}H2800" stroke="#3a2417" stroke-width="3" opacity=".18"/>`).join('')}`,
 /* the cool box, open. inside: what is already in it, standing behind its front. Its middle and its foot at x,y */
 cool7=(x,y,inside='')=>`<g transform="translate(${x} ${y})"><ellipse cy="-2" rx="190" ry="14" fill="#3a2010" opacity=".3"/><path d="M-168 -118L-150 -176H150L168 -118Z" fill="#24506a" ${INK7}/>${inside}<path d="M-176 -118H176L164 0H-164Z" fill="#3f88a8" ${INK7}/><path d="M-180 -128H180V-104H-180Z" fill="#eef4f5" ${INK7}/><path d="M-60 -70H60" stroke="#eef4f5" stroke-width="10" stroke-linecap="round"/></g>`,
 steam7=(x,y)=>[-26,0,26].map((d,i)=>`<path class="st7" style="animation-delay:-${i*.5}s" d="M${x+d} ${y}q-12 -16 0 -30t0 -30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join('');

function honeymoon(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Daniel':'Rachel',K='honey',oops=()=>{A.no();helped(K);wrongCap()};let q,c;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)};

 /* ================= 1. packing, from Leah's list ================= */
 const inBox=[],NEED=['cup','cand','pot','plate','chal','loaf','meat','knife'],have=()=>new Set(inBox.map(k=>PACK7[k].k||k)),
  note=()=>thing7('note','Leah’s list',20,90,150,175,`<g transform="translate(95 176) rotate(-3)"><path d="M-58 -72H58V72H-58Z" fill="#fff6cf" ${INK7s}/>${[-42,-22,-2,18,38].map((y,i)=>`<path d="M-42 ${y}H${[30,38,20,36,12][i]}" stroke="#4b5fb5" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cy="-66" r="9" fill="#b5473f" ${INK7s}/></g>`),
  kitchen=()=>box7(800,920,`<rect x="-900" y="-900" width="2600" height="1400" fill="#d9c3a0"/><image href="${viewNow()}" x="189" y="-242" width="770" height="513" preserveAspectRatio="none"/><image href="${IMG.kit}" x="-100" y="-480" width="1620" height="1080"/>`+note()+wood7(440)+`<path d="M-2000 440H2800" ${INK7}/>`
   +Object.keys(PACK7).filter(k=>!inBox.includes(k)).map(k=>{const p=PACK7[k],[x,y,w]=p.at,ww=Math.max(w,125);return thing7(k,p.n,x-ww/2,y-Math.max(128,Math.min(160,p.p?w*META[p.p][1]/META[p.p][0]:128)),ww,Math.max(128,Math.min(160,p.p?w*META[p.p][1]/META[p.p][0]:128))+4,item7(k,x,y,w))}).join('')
   +cool7(400,966,inBox.map((k,i)=>{/* as big as it was on the table, and deep enough that at least its top can be seen over the front of the box */const w=PACK7[k].at[2],H=PACK7[k].p?w*META[PACK7[k].p][1]/META[PACK7[k].p][0]:112;return`<g transform="translate(${-100+i*29} ${-Math.max(12,168-H)+(i%2)*8})">${PACK7[k].p?prop7(PACK7[k].p,0,0,w):DRAW7[k]()}</g>`}).join('')),[0,70,800,900]),
  list=()=>pages7('#7c6bb0',[{b:'Leah’s list',h:'For the cottage',t:'<p>“I stayed there last winter. There’s no kosher shop, and the kitchen isn’t kosher. Take these:”</p><ul class="ls7"><li>Wine or grape juice</li><li>A loaf for tonight</li><li>Two challot for Shabbat</li><li>Chicken, sealed</li><li>Your own pot and plates</li><li>Your own knife and board</li><li>Shabbat candles</li></ul><p>“You can buy whole fruit there.”</p>'}],'Start packing');
 S.t=540;S.L=S.Ls=1;NO=0;
 await next(kitchen);if(gone())return;
 await tap7(K,'We’re going to the sea until Sunday.','Leah’s list is on the fridge.',['note'],{x:'First I read Leah’s list.'});if(gone())return;
 A.page();await list();if(gone())return;
 c='What goes in the cool box?';let s='';
 while(have().size<NEED.length){kitchen();q=await pickOne(c,s,[]);if(gone())return;
  if(q==='note'){A.page();await list();if(gone())return;c='What goes in the cool box?';s='';continue}
  if(PACK7[q].no){oops();c=PACK7[q].no;s='';continue}
  inBox.push(q);A.cloth();A.good(have().size);c=PACK7[q].t;s=q==='wine'||q==='juice'?'Wine and grape juice need a hechsher.':q==='meat'?'The seal shows that nobody has opened it since the butcher.':''}
 kitchen();await okay('That’s everything on Leah’s list.','','Close the box');if(gone())return;

 /* ================= 2. the road ================= */
 const street=boxed=>box7(1190,898,street7()+whoAt('street','m_stand',W?256:166,842)+whoAt('street','w_stand',W?166:256,842)+`<g class="tp" data-g="car" tabindex="0" role="button" aria-label="The car">${pic('car2_s',330,666,380,199)}</g>`
   +(boxed?thing7('box','The cool box',720,690,170,180,`<g transform="translate(805 850) scale(.42)">${cool7(0,0).replace(/<g transform="translate\(0 0\)">/,'<g>')}<path d="M-180 -128L-172 -186H172L180 -128Z" fill="#eef4f5" ${INK7}/></g>`):''),[90,360,820,520],1),
  /* from my seat: what is through the windscreen, the siddur on the dashboard, and the wheel on the right */
  seat=(out,tps)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#3b3f4c"/><clipPath id="ws7"><path d="M70 90Q400 50 730 90L800 540H0Z"/></clipPath><g clip-path="url(#ws7)">${out}</g><path d="M70 90Q400 50 730 90L800 540H0Z" fill="none" stroke="#23262f" stroke-width="16"/><path d="M340 74H460V112Q400 128 340 112Z" fill="#23262f" ${INK7}/><path d="M-2000 540Q400 480 2800 540V2800H-2000Z" fill="#5a5148" ${INK7}/><path d="M-2000 660H2800" stroke="#3a2417" stroke-width="4" opacity=".5"/><rect x="330" y="690" width="140" height="96" rx="12" fill="#2b2e38" ${INK7}/><path d="M352 722h96M352 752h60" stroke="#8fd0c8" stroke-width="7" stroke-linecap="round"/>`
   +thing7('siddur','My siddur',60,520,230,210,`<ellipse cx="172" cy="704" rx="104" ry="15" fill="#1a1208" opacity=".4"/>${pic('o_siddur',76,520,190,183)}`)
   +thing7('wheel','The steering wheel',490,560,300,330,`<circle cx="640" cy="728" r="138" fill="none" stroke="#23262f" stroke-width="32"/><circle cx="640" cy="728" r="138" fill="none" stroke="#5a6070" stroke-width="6"/><path d="M510 716Q640 690 770 716M640 742V860" stroke="#23262f" stroke-width="26" fill="none"/><circle cx="640" cy="726" r="42" fill="#23262f" ${INK7}/>`)+(tps||''),[0,40,800,880]),
  OUT={home:()=>`<image href="${IMG.street}" x="-130" y="-60" width="960" height="724"/>`,
   pump:()=>`<rect x="-10" y="0" width="820" height="600" fill="#bcdcea"/><path d="M-10 430Q200 350 420 400T810 370V600H-10Z" fill="#8fa86a"/><path d="M-10 450H810V600H-10Z" fill="#a9a49c"/><path d="M40 150H760V205H40Z" fill="#c95f43" ${INK7}/><path d="M110 205V470M690 205V470" stroke="#e9e2d4" stroke-width="22"/>${[250,520].map(x=>`<path d="M${x-52} 250H${x+52}V470H${x-52}Z" fill="#f3eee2" ${INK7}/><rect x="${x-34}" y="270" width="68" height="46" fill="#2b2e38"/><path d="M${x+52} 300q40 10 30 70t-28 40" fill="none" stroke="#2b2e38" stroke-width="9"/>`).join('')}<text x="400" y="190" text-anchor="middle" font-size="36" font-weight="700" fill="#fff6e2">Petrol</text>`,
   coast:end=>`<rect x="-10" y="0" width="820" height="600" fill="#a9d7ea"/><path d="M-10 300H810V470H-10Z" fill="#3f8fb0"/><path d="M-10 330q40 -12 80 0t80 0t80 0t80 0t80 0M60 380q40 -12 80 0t80 0t80 0" fill="none" stroke="#e7f5f7" stroke-width="5" opacity=".8"/><path d="M810 130Q640 180 560 300Q520 380 470 430H810Z" fill="#7f9a5f" ${INK7}/><path d="M-10 420Q260 400 470 400Q640 420 810 400V600H-10Z" fill="#d8c48e"/><path d="M360 404H440L640 600H130Z" fill="#6f6d72" ${INK7}/><path class="rd7" d="M400 404L392 600" stroke="#fff6e2" stroke-width="9" stroke-dasharray="26 24"/>${end?`<g transform="translate(600 392)"><path d="M-70 0V-66H70V0Z" fill="#f7f1e2" ${INK7}/><path d="M-86 -62L0 -118L86 -62Z" fill="#b5563f" ${INK7}/><path d="M-14 0V-42H14V0Z" fill="#2f6f86" ${INK7s}/><path d="M32 -46h24v22h-24zM-56 -46h24v22h-24z" fill="#cfe6ee" ${INK7s}/></g>`:''}`},
  /* the roads from our house: the shops near by, and the cottage by the sea */
  P7={home:[150,800],shops:[620,760],side:[300,420],cot:[600,210]},
  house=(x,y,s,roof)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0V-62H62V0Z" fill="#f7f1e2" ${INK7}/><path d="M-78 -58L0 -112L78 -58Z" fill="${roof}" ${INK7}/><path d="M-13 0V-38H13V0Z" fill="#2f7f86" ${INK7s}/></g>`,
  roads=(tps)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#a9be84"/><path d="M-2000 -2000H2800V60Q560 110 400 70T-60 150T-2000 120Z" fill="#4f9dbd" ${INK7}/><path d="M-20 190q40 -12 80 0M120 110q40 -12 80 0M640 60q40 -12 80 0" fill="none" stroke="#e7f5f7" stroke-width="5"/><path d="M420 560L560 380L660 500L730 430L850 590Z" fill="#8a8f6f" ${INK7}/><path d="M560 380L600 450L540 440ZM730 430L756 480L706 474Z" fill="#d9d6c0"/>
   <path d="M-2000 640Q120 600 420 640T2800 620V2800H-2000Z" fill="#c9cf9d" opacity=".75"/><path d="M150 810Q190 640 250 560T330 400Q400 260 600 222" fill="none" stroke="#3a2417" stroke-width="40" stroke-linecap="round"/><path d="M150 810Q190 640 250 560T330 400Q400 260 600 222" fill="none" stroke="#8d8a8c" stroke-width="32" stroke-linecap="round"/><path d="M150 810Q190 640 250 560T330 400Q400 260 600 222" fill="none" stroke="#fff6e2" stroke-width="4" stroke-dasharray="18 16"/>
   <path d="M160 810Q380 850 620 790" fill="none" stroke="#3a2417" stroke-width="40" stroke-linecap="round"/><path d="M160 810Q380 850 620 790" fill="none" stroke="#8d8a8c" stroke-width="32" stroke-linecap="round"/><path d="M160 810Q380 850 620 790" fill="none" stroke="#fff6e2" stroke-width="4" stroke-dasharray="18 16"/>
   <path d="M330 396q34 -44 62 -18q8 34 -44 60z" fill="#8d8a8c" ${INK7s}/>`+[['home','Home',P7.home,1,'#8f5a3a',''],['shops','The shops',P7.shops,1,'#4a6fa0','2 km'],['cot','The cottage',P7.cot,1,'#b5563f','180 km']].map(([k,n,[x,y],s,rf,d])=>{const inner=house(x,y,s,rf)+(k==='home'?pic('car2_s',x+40,y-28,120,63):'')+tag7(x,y+46,n+(d?' · '+d:''));return tps.includes(k)?thing7(k,n,x-110,y-120,230,180,inner):inner}).join('')
   +(tps.includes('side')?thing7('side','The side of the road',230,320,230,180,tag7(460,372,'Roadside')+`<circle cx="362" cy="392" r="16" fill="#ffc75e" ${INK7s}/>`):''),[0,40,800,870]);
 S.t=660;await next(()=>street(1));if(gone())return;
 await tap7(K,'The cool box is packed.','It goes in the boot.',['box'],{car:'First I put the cool box in the boot.'});if(gone())return;A.door();street(0);
 await pickOne(`${pal} gets in, and so do I.`,'Our cottage is 180 kilometres away.',[]);if(gone())return;A.door();
 await next(()=>seat(OUT.home()));if(gone())return;
 await tap7(K,'Before we drive I open my siddur.','',['siddur'],{wheel:'Not yet. First I open my siddur.'});if(gone())return;A.page();
 await pages7('#2f6f86',[{b:'Peninei Halacha, Berakhot 18:1 to 18:3',h:'Tefillat HaDerech',t:'<p>This is the prayer for a journey. It asks for “us”, for everyone on the road.</p><p><b>Which road?</b> One that leaves the city, and is longer than about four kilometres.</p><p><b>When?</b> In the parked car, before we drive. Stopping at the side of the road is dangerous.</p><p><b>How often?</b> Once a day, for all the driving I’ve planned.</p>'}],'Close the page');if(gone())return;
 await next(()=>roads(['shops','cot']));if(gone())return;
 await tap7(K,'Two roads go from our house.','Which one needs Tefillat HaDerech?',['cot'],{shops:'Two kilometres, inside the city. Tefillat HaDerech is for a road out of the city, longer than about four.'});if(gone())return;A.good(1);
 roads(['home','side','cot']);
 await tap7(K,'The road to the cottage is long, and leaves the city.','Where do we say it?',['home'],{side:'Stopping at the side of the road is dangerous. We say it in the parked car, before we drive.',cot:'By then the journey is over. We say it before we drive.'});if(gone())return;A.good(2);
 await next(()=>seat(OUT.home()));if(gone())return;
 await pickOne('We’re parked outside our house.','We say it together.',[['ok','Say Tefillat HaDerech',1]]);if(gone())return;cap('');await sayIt('derech');if(gone())return;
 const drive7=async(end)=>{seat(OUT.coast(end));$$('#shul .tp').forEach(e=>e.classList.remove('tp'));cap(end?'The sea, and our cottage.':'On the road.');$('#panel').innerHTML='';shulFit();if(!rewinding())motor(3);await wait(rewinding()?0:3000)};
 seat(OUT.home());await tap7(K,'Now we can drive.','',['wheel'],{siddur:'We’ve said it. Now we drive.'});if(gone())return;await next(()=>{});if(gone())return;await drive7(0);if(gone())return;
 S.t=750;await next(()=>seat(OUT.pump()));if(gone())return;
 await tap7(K,'We stopped for petrol, and it’s time to go on.','What do I do first?',['wheel'],{siddur:'I said it this morning, for the whole journey. Once a day is enough.'});if(gone())return;await next(()=>{});if(gone())return;await drive7(1);if(gone())return;

 /* ================= 3. the kitchen in the cottage ================= */
 const done={},NEED2=['sink','counter','hob','oven','pan','plate','glass'];let clean=0,sel='',fx='';
 const PLACE={oven:[36,500,206,196,'The oven'],hob:[30,322,218,150,'The hob'],sink:[276,330,206,160,'The sink'],counter:[500,372,290,126,'The counter'],plate:[520,60,128,128,'The china plate'],glass:[660,60,128,128,'The glass'],pan:[544,202,220,132,'The saucepan'],cup:[520,512,250,182,'The cupboard']},
  TOOL={soap:[12,'Soap and a cloth','Soap'],kettle:[142,'The kettle','Kettle'],fire:[272,'Fire','Fire'],big:[402,'Our big pot, boiling','Big pot'],cloth:[532,'A cover','Cover'],book:[662,'My book','Book']},
  bars=(x,y,lit)=>`<g transform="translate(${x} ${y})"><ellipse rx="44" ry="13" fill="#2b2e38" ${INK7s}/>${lit?[-28,-10,10,28].map((d,i)=>`<path d="M${d-9} -2Q${d-10} -18 ${d} -34Q${d+11} -18 ${d+9} -2Z" fill="#4b8fe0" stroke="#2b56a0" stroke-width="2"/>`).join(''):''}<path d="M-50 -14H50M-34 -24L-40 2M34 -24L40 2M0 -24V2" fill="none" stroke="${lit?'#c9532f':'#33363f'}" stroke-width="7" stroke-linecap="round"/></g>`,
  dirt=(x,y)=>clean?'':`<g pointer-events="none" opacity=".75"><path d="M${x-20} ${y}q8 -14 22 -6t18 2q-4 14 -20 11t-20 -7z" fill="#7a4a1e"/><circle cx="${x+26}" cy="${y+7}" r="4" fill="#7a4a1e"/></g>`,
  sauce=(x,y,w)=>`<g transform="translate(${x} ${y}) scale(${w/360})"><path d="M232 84L344 50Q360 48 360 62Q360 74 348 78L240 112Z" fill="#33363f" ${INK7}/><path d="M14 70L28 212Q32 236 60 236H190Q216 236 220 212L234 70Z" fill="#b9c0cc" ${INK7}/><ellipse cx="124" cy="70" rx="111" ry="27" fill="#d9dee7" ${INK7}/><ellipse cx="124" cy="73" rx="96" ry="19" fill="#8d95a3"/><path d="M44 108L54 204" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".7"/></g>`,
  tools={soap:()=>`<path d="M-52 -4Q-60 -46 -18 -44Q26 -58 48 -30Q62 -6 42 0Z" fill="#8fc1c9" ${INK7s}/><path d="M-36 -20q20 -12 40 0t34 -4" fill="none" stroke="#fff" stroke-width="4"/><path d="M6 -46V-96H46V-46Q46 -40 40 -40H12Q6 -40 6 -46Z" fill="#e3b23c" ${INK7s}/><path d="M18 -96V-112H34V-96M18 -112H-2" fill="none" ${INK7s}/>`,
   kettle:()=>`<path d="M-44 0L-34 -86H30L42 0Z" fill="#cfd4de" ${INK7s}/><path d="M-37 -62L-64 -84L-58 -94L-34 -84Z" fill="#cfd4de" ${INK7s}/><path d="M28 -80Q70 -78 62 -38Q58 -16 40 -14" fill="none" stroke="#33363f" stroke-width="12" stroke-linecap="round"/><path d="M-30 -86Q0 -106 28 -86Z" fill="#33363f" ${INK7s}/><circle cy="-102" r="7" fill="#33363f"/>${steam7(-64,-98).replace(/stroke-width="7"/g,'stroke-width="5"')}`,
   fire:()=>`<path d="M-54 0V-40H30V0Z" fill="#c95f43" ${INK7s}/><path d="M-54 -40L-42 -54H42L30 -40Z" fill="#f3eee2" ${INK7s}/><path d="M30 -40L42 -54V-12L30 0Z" fill="#8f3f2c" ${INK7s}/><path d="M4 -52L38 -98" stroke="#d9b97e" stroke-width="7" stroke-linecap="round"/>${pic('flame',26,-136,28,58)}`,
   big:()=>`${pic('k_pot',-64,-92,134,92)}<ellipse cx="-16" cy="-80" rx="40" ry="8" fill="#bfe0ea"/>${steam7(-14,-92).replace(/stroke-width="7"/g,'stroke-width="5"')}`,
   cloth:()=>`<path d="M-56 -18L46 -40L58 -18L-44 4Z" fill="#e8c9c0" ${INK7s}/><ellipse cx="-50" cy="-7" rx="12" ry="13" fill="#f7e9e2" ${INK7s}/><path d="M46 -40Q62 -34 58 -18" fill="none" ${INK7s}/><path d="M-20 -26l8 20M10 -32l8 20" stroke="#b5563f" stroke-width="5"/>`,
   book:()=>pic('bk6_1',-46,-106,92,109)},
  cottage=()=>{const ring=sel&&PLACE[sel]?(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#ffc75e22" stroke="#ffc75e" stroke-width="7" pointer-events="none"/>`)(PLACE[sel]):'',
   place=(k,inner)=>{const[x,y,w,h,n]=PLACE[k];return thing7(k,n,x,y,w,h,inner)+(done[k]?tick7(x+w-20,y+20):'')};
   box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="2480" fill="#e5ead9"/>${[...Array(9)].map((_,i)=>`<path d="M-2000 ${370-i*56}H2800" stroke="#cdd6bd" stroke-width="3"/>`).join('')}${[...Array(40)].map((_,i)=>`<path d="M${-1100+i*70} 370V482" stroke="#cdd6bd" stroke-width="3"/>`).join('')}
   <path d="M262 62H486V296H262Z" fill="#a9d7ea" ${INK7}/><path d="M262 190H486V296H262Z" fill="#3f8fb0"/><path d="M262 252Q370 232 486 262V296H262Z" fill="#d8c48e"/><path d="M262 62H486V296H262ZM374 62V296M262 180H486" fill="none" stroke="#f7f1e2" stroke-width="13"/><path d="M252 52H496V306H252Z" fill="none" ${INK7}/>
   <path d="M62 54H206L236 190H32Z" fill="#cfd4de" ${INK7}/><path d="M32 190H236V214H32Z" fill="#aab0bd" ${INK7}/>
   <path d="M508 184H796V200H508Z" fill="#a5764a" ${INK7}/><path d="M508 334H796V350H508Z" fill="#a5764a" ${INK7}/>
   <path d="M-2000 474H2800V498H-2000Z" fill="#d9d3c4" ${INK7}/><path d="M-2000 498H2800V720H-2000Z" fill="#7fa3a0" ${INK7}/><path d="M262 512H376V694H262ZM386 512H500V694H386Z" fill="#8fb3b0" ${INK7s}/><circle cx="362" cy="600" r="6" fill="#3a2417"/><circle cx="400" cy="600" r="6" fill="#3a2417"/>`
   +place('counter',`<path d="M510 448L528 430H776L796 448V476H510Z" fill="${done.counter==='cloth'?'#e8c9c0':'#efeadd'}" ${INK7}/>${done.counter==='cloth'?'<path d="M540 438h16M590 458h16M640 438h16M690 458h16M740 438h16M560 462h16M660 462h16" stroke="#b5563f" stroke-width="7"/>':''}${dirt(600,452)}${dirt(720,446)}${done.counter==='kettle'?steam7(650,430):''}`)
   +place('sink',`<path d="M378 410V362Q378 340 402 340Q424 340 424 366" fill="none" stroke="#8d95a3" stroke-width="13" stroke-linecap="round"/><path d="M278 420H480L462 476H296Z" fill="#cfd4de" ${INK7}/><path d="M300 430H458L446 466H312Z" fill="#8d95a3" ${INK7s}/>${dirt(356,448)}${done.sink?steam7(340,428):''}`)
   +place('hob',`<path d="M34 448H244V474H34Z" fill="#4a4d57" ${INK7}/>${bars(90,446,done.hob)}${bars(190,446,done.hob)}${dirt(138,462)}`)
   +place('oven',`<path d="M40 504H240V692H40Z" fill="#5a5f6c" ${INK7}/><rect x="62" y="556" width="156" height="104" rx="8" fill="${done.oven?'#f08a3c':'#23262f'}" ${INK7}/>${done.oven?'<path d="M78 642H202M78 574H202" stroke="#ffd98a" stroke-width="8" stroke-linecap="round"/>':''}<path d="M62 540H218" stroke="#cfd4de" stroke-width="9" stroke-linecap="round"/>${[78,110,170,202].map(x=>`<circle cx="${x}" cy="520" r="7" fill="#cfd4de"/>`).join('')}${dirt(120,620)}`)
   +place('cup',`<path d="M522 512H768V694H522Z" fill="#8fb3b0" ${INK7}/><path d="M645 512V694" ${INK7}/><circle cx="630" cy="602" r="7" fill="#3a2417"/><circle cx="660" cy="602" r="7" fill="#3a2417"/>`)
   +(done.plate?'':place('plate',`<ellipse cx="584" cy="124" rx="56" ry="58" fill="#fbf8ef" ${INK7}/><ellipse cx="584" cy="124" rx="36" ry="38" fill="none" stroke="#4b6fa8" stroke-width="6"/>${dirt(580,128)}`))
   +place('glass',`<path d="M694 82H754L746 184H702Z" fill="#e7f5f799" ${INK7}/><path d="M704 96L709 168" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${dirt(724,150)}`)
   +place('pan',`${sauce(566,216,178)}${dirt(620,290)}`)
   +wood7(730,'#c99a68')+Object.entries(TOOL).map(([k,[x,n,t]])=>thing7(k,n,x,758,126,186,`<ellipse cx="${x+63}" cy="894" rx="54" ry="9" fill="#3a2010" opacity=".25"/><g transform="translate(${x+63} 896)">${tools[k]()}</g>${tag7(x+63,936,t,25)}`)).join('')+ring+fx,[0,46,800,904])},
  lesson=()=>pages7('#2f6f86',[
   {b:'Peninei Halacha, Kashrut 33:1',h:'As it was used, so it’s kashered',t:'<p>A thing that was used for food that isn’t kosher takes in some of its taste.</p><p><b>First</b> I clean everything with soap.</p><p><b>Hot liquid</b> comes out with boiling water.</p><p><b>Dry heat</b> comes out with fire.</p><p><b>Cold food</b> comes off with washing.</p>'},
   {b:'Peninei Halacha, Kashrut 32:10, 33:10 and 33:11',h:'In the kitchen',t:'<p><b>Sink and counter:</b> boiling water from the kettle. A counter may be covered instead.</p><p><b>Hob and oven:</b> fire.</p><p><b>A metal pot:</b> right under boiling water, in a bigger pot.</p><p><b>China:</b> we don’t kasher it if we can help it. It stays in the cupboard.</p><p><b>A glass:</b> washed, for cold drinks.</p>'}],'Close the book'),
  /* what each thing needs, and why nothing else will do */
  FIT={sink:['kettle'],counter:['kettle','cloth'],hob:['fire'],oven:['fire'],pan:['big'],plate:['cup'],glass:['soap']},
  WHY={sink:{x:'Hot food is poured into a sink, so it needs boiling water poured over it.'},counter:{x:'Hot food spills on a counter, so it needs boiling water, or a cover.'},
   hob:{x:'The bars stand in the fire, so they need fire.'},oven:{x:'An oven bakes with dry heat, so it needs heat, not water.'},
   pan:{kettle:'It cooked over the fire. Pouring is weaker than that, so it goes right into boiling water.',x:'It cooked with hot liquid, so it goes right under boiling water, in a bigger pot.'},
   plate:{x:'China is clay under its glaze. We don’t kasher it if we can help it.'},glass:{x:'I only want it for cold drinks, so washing is enough.'}},
  ASK={sink:'The sink. Hot food is poured out here.',counter:'The counter. Hot food spills here.',hob:'The hob. Pots stand on its bars, over the fire.',oven:'The oven. It bakes with dry heat.',pan:'A metal saucepan, used for cooking. I’d like it for rice.',plate:'A china plate.',glass:'A glass. I’d like it for cold water.'},
  SAID={sink:['I dry it, and pour over the bottom and then the sides.','Peninei Halacha, Kashrut 33:10'],counter:['I dry it, and pour over every part, starting beside the sink.','Peninei Halacha, Kashrut 33:10'],hob:['I heat the bars until they would singe paper, and let the flames burn for a quarter of an hour.','Peninei Halacha, Kashrut 33:8 and 33:10'],
   oven:['On its hottest, for half an hour. I don’t use its baking trays.','Peninei Halacha, Kashrut 33:10'],plate:['The china stays in the cupboard. We have our own plates.','Peninei Halacha, Kashrut 32:10'],glass:['Washed well, and only for cold drinks.','Peninei Halacha, Kashrut 33:11']};
 S.t=840;await next(cottage);if(gone())return;
 await tap7(K,'This kitchen isn’t kosher, and we want to cook here.','My book is on the table.',['book'],{x:'First I read how to do it.'});if(gone())return;A.page();await lesson();if(gone())return;
 cottage();c='What do I do before anything else?';
 for(;;){q=await pickOne(c,'',[]);if(gone())return;if(q==='soap')break;if(q==='book'){A.page();await lesson();if(gone())return;cottage();c='What do I do before anything else?';continue}oops();c='First I clean it. Boiling water and fire don’t take away food that’s stuck on.'}
 A.water();clean=1;cottage();await okay('I clean everything with soap and water.','','Go on');if(gone())return;
 c='Which thing do I make ready?';
 while(Object.keys(done).length<NEED2.length){cottage();q=await pickOne(c,'',[]);if(gone())return;
  if(q==='book'){A.page();await lesson();if(gone())return;c=sel?ASK[sel]:'Which thing do I make ready?';continue}
  const isPlace=NEED2.includes(q);
  if(isPlace&&done[q]){A.tick();sel='';c='That’s done.';continue}
  if(isPlace){A.tick();sel=q;c=ASK[q]+' What does it need?';continue}
  if(!sel){A.tick();c=q==='cup'?'The cupboard. What goes in it?':'What is it for? I choose something in the kitchen first.';continue}
  if(!FIT[sel].includes(q)){oops();c=WHY[sel][q]||WHY[sel].x;continue}
  /* the right one: I see it done */
  const k=sel;sel='';
  if(q==='kettle'){cap('I dry it, and pour boiling water over it.');const[x,y]=k==='sink'?[430,330]:[700,330];for(let i=0;i<(k==='sink'?2:3);i++){fx=`<g pointer-events="none"><path d="M${x-62-i*52} ${y+6}q-14 30 -10 ${100}" fill="none" stroke="#cfeaf2" stroke-width="15" stroke-linecap="round"/><g transform="translate(${x-i*52} ${y+42}) rotate(-34)">${tools.kettle()}</g>${steam7(x-74-i*52,y+96)}</g>`;cottage();A.water();await wait(rewinding()?0:900);if(gone())return}fx=''}
  if(q==='big'){await dip();if(gone())return}
  if(q==='fire'){A.match?A.match():A.noise(3000,.25,.12,0,.7);A.noise(300,1.6,.08,.2,.6,'lowpass')}
  if(q==='cloth')A.cloth();if(q==='soap')A.water();if(q==='cup')A.door();
  done[k]=q;A.good(Object.keys(done).length);cottage();
  const s1=k==='pan'?0:k==='counter'&&q==='cloth'?['The cover stays on while we’re here.','Peninei Halacha, Pesach 11:1']:SAID[k];if(s1){await okay(s1[0],s1[1],'Go on');if(gone())return}
  c='What’s next?'}
 cottage();await okay('The kitchen is ready.','We cook in our own pot, and use our own plates, knife and board.','Make supper');if(gone())return;

 /* ================= 4. supper ================= */
 const cook=(st)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="2480" fill="#e5ead9"/>${[...Array(10)].map((_,i)=>`<path d="M-2000 ${400-i*70}H2800" stroke="#cdd6bd" stroke-width="3"/>`).join('')}<path d="M60 430H740V500H60Z" fill="#4a4d57" ${INK7}/><g transform="translate(400 438) scale(2)">${bars(0,0,st>1)}</g>${st?pic('k_pot',230,150,360,247):''}${st>1?steam7(350,150):''}`+wood7(500,'#c99a68')
   +(st>1?'':cool7(210,890))+(st?'':thing7('pot','Our big pot',420,570,250,165,prop7('k_pot',545,716,200)))+(st<2?thing7('meat','The chicken',450,760,230,150,`<g transform="translate(560 896) scale(1.15)">${DRAW7.meat()}</g>`):''),[0,60,800,860]);
 S.t=1080;await next(()=>cook(0));if(gone())return;
 await tap7(K,'Supper is chicken, in our own pot.','',['pot'],{meat:'First the pot goes on the hob.'});if(gone())return;A.tone(420,.2,.08);cook(1);
 await pickOne('Our pot is on the hob.','Now the chicken.',[]);if(gone())return;A.cloth();cook(2);await okay('The chicken is cooking.','','Lay the table');if(gone())return;
 S.t=1140;await next(()=>{});if(gone())return;
 const r=await meal({at:'home',bread:'loaf',food:['chick'],teach:0,men:W?1:0,k:K,talk:[[`${pal}: “What do we still need for Shabbat?”`,'The wine, the two challot and the candles are in the cool box.','“We have it all”']]});if(gone()||!r||r.left)return;
 yearEnd('A few days by the sea',[`I packed ${NEED.length} of ${NEED.length} things from Leah’s list.`,'I said Tefillat HaDerech once, in the parked car.','In the cottage I made 6 of 6 things ready. The china stayed in the cupboard.'],'Go to the sea again',()=>openYear(S.who,'honey'));
 /* the saucepan, right under the boiling water in our own big pot, and out into cold water */
 async function dip(){const D=(y,t,tp)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#e5ead9"/>${wood7(800,'#c99a68')}<path d="M150 330V800H650V330Z" fill="#aab0bd"/><path d="M150 330Q400 250 650 330Q400 410 150 330Z" fill="#bfe0ea" ${INK7}/><clipPath id="wt7"><path d="M-200 -400H1000V${t?330:800}H-200Z"/></clipPath>${steam7(250,250)}${steam7(540,250)}<g clip-path="url(#wt7)">${tp?thing7('pan','The saucepan',200,y-10,420,270,sauce(210,y,400)):sauce(210,y,400)}</g>
   <path d="M150 330Q400 410 650 330V770Q640 800 600 800H200Q160 800 150 770Z" fill="#cfd4de" ${INK7}/><path d="M190 380V750" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".7"/><path d="M150 420h-40v60h40M650 420h40v60h-40" fill="none" stroke="#8d95a3" stroke-width="20" stroke-linejoin="round"/>${[230,310,390,480,560].map((x,i)=>`<circle class="st7" style="animation-delay:-${i*.3}s" cx="${x}" cy="${340-(i%2)*12}" r="${9+i%3*4}" fill="#eef8fb" ${INK7s}/>`).join('')}${t?`<text x="400" y="620" text-anchor="middle" font-size="110" font-weight="700" fill="#2a1c22">${t}</text>`:''}`,[60,20,680,820]);
  D(50,0,1);await pickOne('Our big pot is boiling, with soap in the water.','The saucepan goes right under.',[]);if(gone())return;
  for(const n of [1,2,3]){D(360,n);A.tone(300+n*60,.2,.08);A.water();cap('Right under, for about three seconds.');shulFit();await wait(rewinding()?0:900);if(gone())return}
  box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#e5ead9"/>${wood7(800,'#c99a68')}<path d="M330 -60V60Q330 150 400 150V190" fill="none" stroke="#3a2417" stroke-width="56"/><path d="M330 -70V60Q330 150 400 150V186" fill="none" stroke="#cfd4de" stroke-width="46"/><path d="M382 190Q376 320 372 430H430Q426 320 418 190Z" fill="#bfe0ea" opacity=".9"/>${sauce(250,350,400)}<path d="M384 400Q380 424 352 432H450Q424 424 416 400Z" fill="#eef8fb"/><path d="M300 440q-40 60 -30 190M520 440q30 70 20 190" fill="none" stroke="#bfe0ea" stroke-width="16" stroke-linecap="round"/><path d="M70 630H730L690 800H110Z" fill="#8d95a3" ${INK7}/><path d="M50 610H750V640H50Z" fill="#cfd4de" ${INK7}/>`,[60,20,680,820]);A.water();await okay('Then I rinse it in cold water.','The soap spoils the old taste, so it can’t go back into the metal. Peninei Halacha, Kashrut 33:5 and 33:6','Put it away')}})()}
document.head.insertAdjacentHTML('beforeend','<style>.ls7{margin:0 0 8px;padding-left:22px;font-size:16.5px;line-height:1.45}.rd7{animation:rd7 .5s linear infinite}@keyframes rd7{to{stroke-dashoffset:-50}}@media(max-height:620px){.ls7{font-size:14.5px;line-height:1.25;margin-bottom:5px}}</style>');
