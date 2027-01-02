/* ===== A FEW DAYS BY THE SEA: packing, Tefillat HaDerech, and a kitchen that isn't kosher =====
   Sam, 31 December 2026: "For their honeymoon they'll take a trip somewhere on the coast where Kosher food is more limited so they'll have to take things
   like grape juice/wine, challah, meat, and kasher the place they're staying."
   Tefillat HaDerech: Peninei Halacha, Berakhot 18. 18:1 it is said for "us"; the versions differ a little, and all are good. 18:2 for a road longer than a parsah, almost four
   kilometres, out of the town. 18:3 the best time today is in the parked car before setting off, because stopping at the roadside is dangerous; once a day,
   with all the day's planned drives in mind. The words are Sefaria's Siddur Ashkenaz (Berachot, Tefillat HaDerech), without the line for going home the same day.
   The kitchen: Peninei Halacha, Kashrut. 33:1 as it was used, so it is kashered. 33:4 clean first. 33:5 soap in the water. 33:6 right under boiling water, about three seconds,
   then cold water. 33:8 hot enough to singe paper. 33:10 the guide to a kitchen: sink, counter, hob, oven. 32:4 and 32:10 china and clay. 33:11 a clean glass for cold drinks.
   Pesach 11:1 a counter may be covered instead. Wine, bread, cheese and meat need supervision: Sam's book, as in supermarket.js.
   The kitchen is drawn. The briefs for the painter are in the pull request. Its helpers (box7, tap7, pages7) are in the-suit.js */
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
 DRAW7={plate:()=>pic('pl_red4',-75,-106,150,106),meat:()=>pic('meat_sl',-79,-91,158,91),knife:()=>pic('kn_brd',-103,-87,206,87)},
 item7=(k,x,y,w)=>PACK7[k].p?prop7(PACK7[k].p,x,y,w):`<ellipse cx="${x}" cy="${y-4}" rx="${w*.46}" ry="10" fill="#3a2010" opacity=".28"/><g transform="translate(${x} ${y}) scale(${w/PACK7[k].at[2]})">${DRAW7[k]()}</g>`,
 wood7=(y,c='#b98957')=>`<path d="M-2000 ${y}H2800V2800H-2000Z" fill="${c}" ${INK7}/>${[46,120,215,330,470].map(d=>`<path d="M-2000 ${y+d}H2800" stroke="#3a2417" stroke-width="3" opacity=".18"/>`).join('')}`,
 /* the cool box, open. inside: what is already in it, standing behind its front. Its middle and its foot at x,y */
 /* the painting is laid down twice: all of it, and then its front again over what I've put in */
 cool7=(x,y,inside='')=>`<g transform="translate(${x} ${y})"><ellipse cy="-2" rx="156" ry="12" fill="#3a2010" opacity=".3"/>${pic('cool_o',-157,-320,310,320)}${inside}<svg x="-157" y="-133" width="310" height="133" viewBox="0 234 388 166">${pic('cool_o',0,0,388,400)}</svg></g>`,
 steam7=(x,y)=>[-26,0,26].map((d,i)=>`<path class="st7" style="animation-delay:-${i*.5}s" d="M${x+d} ${y}q-12 -16 0 -30t0 -30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join('');

function honeymoon(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Daniel':'Rachel',K='honey',oops=()=>{A.no();helped(K);wrongCap()};let q,c;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)};

 /* ================= 1. packing, from Leah's list ================= */
 const inBox=[],NEED=['cup','cand','pot','plate','chal','loaf','meat','knife'],have=()=>new Set(inBox.map(k=>PACK7[k].k||k)),
  note=()=>thing7('note','Leah’s list',20,90,150,175,`<g transform="translate(95 176) rotate(-3)"><path d="M-58 -72H58V72H-58Z" fill="#fff6cf" ${INK7s}/>${[-42,-22,-2,18,38].map((y,i)=>`<path d="M-42 ${y}H${[30,38,20,36,12][i]}" stroke="#4b5fb5" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cy="-66" r="9" fill="#b5473f" ${INK7s}/></g>`),
  kitchen=()=>box7(800,1080,`<rect x="-900" y="-900" width="2600" height="1400" fill="#d9c3a0"/><image href="${viewNow()}" x="189" y="-242" width="770" height="513" preserveAspectRatio="none"/><image href="${IMG.kit}" x="-100" y="-480" width="1620" height="1080"/>`+note()+wood7(440)+`<path d="M-2000 440H2800" ${INK7}/>`
   +Object.keys(PACK7).filter(k=>!inBox.includes(k)).map(k=>{const p=PACK7[k],[x,y,w]=p.at,ww=Math.max(w,134);return thing7(k,p.n,x-ww/2,y-Math.max(128,Math.min(160,p.p?w*META[p.p][1]/META[p.p][0]:128)),ww,Math.max(128,Math.min(160,p.p?w*META[p.p][1]/META[p.p][0]:128))+4,item7(k,x,y,w))}).join('')
   +cool7(400,1066,inBox.map((k,i)=>{/* as big as it was on the table, and deep enough that at least its top can be seen over the front of the box */const w=PACK7[k].at[2],H=PACK7[k].p?w*META[PACK7[k].p][1]/META[PACK7[k].p][0]:112;return`<g transform="translate(${-84+i*24} ${-Math.max(24,196-H)+(i%2)*8})">${PACK7[k].p?prop7(PACK7[k].p,0,0,w):DRAW7[k]()}</g>`}).join('')),[0,80,800,1000]),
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
   +(boxed?thing7('box','The cool box',720,690,170,180,`<ellipse cx="805" cy="849" rx="42" ry="4" fill="#3a2010" opacity=".3"/>${pic('cool_s',766,795,78,53)}`):''),[90,360,820,520],1),
  /* from my seat: what is through the windscreen, the siddur on the dashboard, and the wheel on the right */
  seat=(out,tps)=>box7(900,1000,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#c9a777" data-ng="1"/><path d="M-2000 560H3000V3000H-2000Z" fill="#5b4a40"/><clipPath id="ws7"><rect x="10" y="90" width="880" height="390"/></clipPath><g clip-path="url(#ws7)">${out}</g>${pic('car_in',0,0,900,1000)}`
   +thing7('siddur','My siddur',95,760,210,215,`<ellipse cx="200" cy="958" rx="100" ry="12" fill="#3a2010" opacity=".3"/>${pic('o_siddur',110,790,180,173)}`)
   +thing7('wheel','The steering wheel',515,430,330,340,'')+(tps||''),[0,50,900,940]),
  /* driving: the road comes towards us */
  OUT={home:()=>`<image href="${IMG.street}" x="-40" y="40" width="960" height="724"/>`,pump:()=>pic('cst_pump',0,10,900,600),
   coast:end=>`<g class="cst7${end?' slow':''}">${pic(end?'cst_cot':'cst_road',0,10,900,600)}</g>`},
  /* the roads from our house: the shops near by, and the cottage by the sea */
  roads=(tps)=>box7(900,1000,`<rect x="-2000" y="-2000" width="5000" height="2100" fill="#dcebf3"/><rect x="-2000" y="900" width="5000" height="2100" fill="#8f9c5b"/>${pic('cst_map',0,0,900,1000)}`
   +[['home','Home',[735,690],[520,660,370,320],''],['shops','The shops',[215,610],[20,610,400,330],'2 km'],['cot','The cottage',[350,80],[230,40,290,200],'180 km']].map(([k,n,[x,y],r,d])=>{const inner=tag7(x,y,n+(d?' · '+d:''));return tps.includes(k)?thing7(k,n,...r,inner):inner}).join('')
   +(tps.includes('side')?thing7('side','The side of the road',445,350,270,175,tag7(590,345,'Roadside')):''),[0,0,900,960]);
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
 /* the painted kitchen, 900 by 1000, and the edge of our table carried on below it. Where each thing is in it */
 const PLACE={oven:[34,642,226,228,'The oven'],hob:[34,518,234,122,'The hob'],sink:[304,458,248,182,'The sink'],counter:[584,522,300,124,'The counter'],plate:[632,160,124,134,'The china plate'],glass:[762,160,124,134,'The glass'],pan:[640,302,236,128,'The saucepan'],cup:[596,652,292,216,'The cupboard']},
  TOOL={soap:['Soap and a cloth','Soap',()=>pic('ct_cloth',-66,-56,128,56)+pic('ct_soap',-50,-92,82,56)],kettle:['The kettle','Kettle',()=>pic('ct_ket',-61,-138,130,144)+steam7(-54,-134).replace(/stroke-width="7"/g,'stroke-width="5"')],fire:['Fire','Fire',()=>pic('ct_match',-65,-84,130,83)],
   big:['Our big pot, boiling','Big pot',()=>pic('ct_big',-70,-96,140,96)+steam7(-4,-88).replace(/stroke-width="7"/g,'stroke-width="5"')],cloth:['A cover','Cover',()=>pic('ct_foil',-66,-80,132,81)],book:['My book','Book',()=>pic('bk6_1',-46,-106,92,109)]},
  dirt=(x,y)=>clean?'':`<g pointer-events="none" opacity=".75"><path d="M${x-20} ${y}q8 -14 22 -6t18 2q-4 14 -20 11t-20 -7z" fill="#7a4a1e"/><circle cx="${x+26}" cy="${y+7}" r="4" fill="#7a4a1e"/></g>`,
  /* part of the same kitchen with its fires lit */
  lit7=(x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${pic('cot_lit',0,0,900,1000)}</svg>`,
  stand7=(n,cx,y,w)=>`<ellipse cx="${cx}" cy="${y-2}" rx="${w*.4}" ry="4" fill="#3a2010" opacity=".3"/>${pic(n,cx-w/2,y-w*META[n][1]/META[n][0],w,w*META[n][1]/META[n][0])}`,
  room7=`<rect x="-2000" y="-2000" width="5000" height="2400" fill="#e9dccb"/><path d="M-2000 400H3000V1000H-2000Z" fill="#6f97a3"/><g opacity=".999"><g transform="matrix(-1 0 0 1 1 0)">${pic('cot_kit',0,0,900,1000)}</g><g transform="matrix(-1 0 0 1 1799 0)">${pic('cot_kit',0,0,900,1000)}</g></g>${pic('cot_kit',0,0,900,1000)}<path d="M-2000 900H3000V3200H-2000Z" fill="#d3a56c" stroke="#3a2417" stroke-width="4"/>${[968,1044,1136,1250,1380].map(y=>`<path d="M-2000 ${y}H3000" stroke="#3a2417" stroke-width="3" opacity=".16"/>`).join('')}`,
  cottage=()=>{const ring=sel&&PLACE[sel]?(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#ffc75e22" stroke="#ffc75e" stroke-width="7" pointer-events="none"/>`)(PLACE[sel]):'',
   place=(k,inner)=>{const[x,y,w,h,n]=PLACE[k];return thing7(k,n,x,y,w,h,inner)+(done[k]?tick7(x+w-20,y+20):'')};
   box7(900,1146,room7
   +place('counter',`${done.counter==='cloth'?`<path d="M556 588L884 588L899 632V646L582 644Z" fill="#dfe6ea" ${INK7s}/><path d="M600 596l60 12l50 -14M640 634l70 -20l60 16M760 594l40 22l60 -12M820 634l40 -12" fill="none" stroke="#9fb0b8" stroke-width="4"/>`:''}${dirt(660,610)}${dirt(800,604)}${done.counter==='kettle'?steam7(740,592):''}`)
   +place('sink',`${dirt(400,608)}${done.sink?steam7(430,590):''}`)
   +place('hob',`${done.hob?lit7(36,560,234,70):''}${dirt(150,606)}`)
   +place('oven',`${done.oven?lit7(36,690,224,150):''}${dirt(130,790)}`)
   +place('cup','')
   +(done.plate?'':place('plate',`${stand7('ct_plate',694,290,106)}${dirt(690,236)}`))
   +place('glass',`${stand7('ct_glass',824,290,58)}${dirt(824,272)}`)
   +place('pan',`${stand7('ct_pan',758,396,112)}${dirt(746,372)}`)
   +Object.entries(TOOL).map(([k,[n,t,art]],i)=>{const x=4+i*149;return thing7(k,n,x,916,146,186,`<ellipse cx="${x+73}" cy="1060" rx="58" ry="9" fill="#3a2010" opacity=".25"/><g transform="translate(${x+73} 1062)">${art()}</g>${tag7(x+73,1100,t,27)}`)}).join('')+ring+fx,[0,146,900,966])},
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
  if(q==='kettle'){cap('I dry it, and pour boiling water over it.');const[x,y]=k==='sink'?[400,410]:[620,410];for(let i=0;i<(k==='sink'?2:3);i++){const X=x+i*(k==='sink'?60:84);fx=`<g pointer-events="none">${pic('ct_pour',X,y,255,222*.96)}${steam7(X+20,y+180)}</g>`;cottage();A.water();await wait(rewinding()?0:900);if(gone())return}fx=''}
  if(q==='big'){await dip();if(gone())return}
  if(q==='fire'){A.match?A.match():A.noise(3000,.25,.12,0,.7);A.noise(300,1.6,.08,.2,.6,'lowpass')}
  if(q==='cloth')A.cloth();if(q==='soap')A.water();if(q==='cup')A.door();
  done[k]=q;A.good(Object.keys(done).length);cottage();
  const s1=k==='pan'?0:k==='counter'&&q==='cloth'?['The cover stays on while we’re here.','Peninei Halacha, Pesach 11:1']:SAID[k];if(s1){await okay(s1[0],s1[1],'Go on');if(gone())return}
  c='What’s next?'}
 cottage();await okay('The kitchen is ready.','We cook in our own pot, and use our own plates, knife and board.','Make supper');if(gone())return;

 /* ================= 4. supper ================= */
 const cook=(st)=>box7(900,1260,room7+(st>1?lit7(36,560,234,70):'')+(done.counter==='cloth'?'<path d="M556 588L884 588L899 632V646L582 644Z" fill="#dfe6ea" stroke="#3a2417" stroke-width="2"/>':'')+(st?stand7('k_pot',108,600,120):'')+(st>1?steam7(96,536):'')
   +(st>1?'':cool7(190,1215))+(st?'':thing7('pot','Our big pot',390,1030,250,185,prop7('k_pot',515,1205,176)))+(st<2?thing7('meat','The chicken',655,1060,220,155,`<ellipse cx="765" cy="1203" rx="76" ry="9" fill="#3a2010" opacity=".28"/><g transform="translate(765 1206)">${DRAW7.meat()}</g>`):''),st>1?[0,300,900,760]:[0,480,900,760]);
 S.t=1080;await next(()=>cook(0));if(gone())return;
 await tap7(K,'Supper is chicken, in our own pot.','',['pot'],{meat:'First the pot goes on the hob.'});if(gone())return;A.tone(420,.2,.08);cook(1);
 await pickOne('Our pot is on the hob.','Now the chicken.',[]);if(gone())return;A.cloth();cook(2);await okay('The chicken is cooking.','','Lay the table');if(gone())return;
 S.t=1140;await next(()=>{});if(gone())return;
 const r=await meal({at:'home',bread:'loaf',food:['chick'],teach:0,men:W?1:0,k:K,talk:[[`${pal}: “What do we still need for Shabbat?”`,'The wine, the two challot and the candles are in the cool box.','“We have it all”']]});if(gone()||!r||r.left)return;
 yearEnd('A few days by the sea',[`I packed ${NEED.length} of ${NEED.length} things from Leah’s list.`,'I said Tefillat HaDerech once, in the parked car.','In the cottage I made 6 of 6 things ready. The china stayed in the cupboard.'],'Go to the sea again',()=>openYear(S.who,'honey'));
 /* the saucepan, right under the boiling water in our own big pot, and out into cold water */
 async function dip(){const D=(y,t,tp)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#e9dccb"/>${wood7(700,'#d3a56c')}<ellipse cx="400" cy="796" rx="250" ry="16" fill="#3a2010" opacity=".3"/>${pic('ct_big',120,800-560*META.ct_big[1]/META.ct_big[0],560,560*META.ct_big[1]/META.ct_big[0])}${steam7(270,440)}${steam7(540,440)}${t?'':tp?thing7('pan','The saucepan',240,y-10,350,290,pic('ct_pan',250,y,330,330*META.ct_pan[1]/META.ct_pan[0])):pic('ct_pan',250,y,330,330*META.ct_pan[1]/META.ct_pan[0])}
   ${t?`<ellipse class="st7" cx="400" cy="486" rx="${70+t*20}" ry="${16+t*4}" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>${tag7(400,660,String(t),80)}`:''}`,[60,100,680,740]);
  D(130,0,1);await pickOne('Our big pot is boiling, with soap in the water.','The saucepan goes right under.',[]);if(gone())return;
  for(const n of [1,2,3]){D(360,n);A.tone(300+n*60,.2,.08);A.water();cap('Right under, for about three seconds.');shulFit();await wait(rewinding()?0:900);if(gone())return}
  box7(900,1230,room7+`<path d="M446 516Q442 560 440 592H470Q468 560 462 516Z" fill="#cdeaf3" opacity=".9"/>${pic('ct_pan',392,546,120,120*META.ct_pan[1]/META.ct_pan[0])}<path d="M448 516Q446 540 444 566H468Q466 540 461 516Z" fill="#dff3f8"/><path d="M420 590q-10 14 -8 26M478 590q12 12 10 26" fill="none" stroke="#dff3f8" stroke-width="6" stroke-linecap="round"/>`,[210,300,490,420]);A.water();await okay('Then I rinse it in cold water.','The soap spoils the old taste, so it can’t go back into the metal. Peninei Halacha, Kashrut 33:5 and 33:6','Put it away')}})()}
document.head.insertAdjacentHTML('beforeend','<style>.ls7{margin:0 0 8px;padding-left:22px;font-size:16.5px;line-height:1.45}.cst7{transform-origin:490px 260px;animation:cst7 3.2s linear}.cst7.slow{animation:cst7 3.2s ease-out forwards}@keyframes cst7{from{transform:scale(1)}to{transform:scale(1.22)}}@media(max-height:620px){.ls7{font-size:14.5px;line-height:1.25;margin-bottom:5px}}</style>');
