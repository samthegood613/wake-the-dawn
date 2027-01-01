/* ===== CHOL HAMO'ED: the first middle day of Sukkot, outside Israel =====
   Sukkot and not Pesach: the sukkah is already painted, and the day falls between two chapters that exist. I read first, and then I do it.
   Peninei Halacha, Festivals (book 12). 10:1 what these days are, and five of them outside Israel on Sukkot. 10:2 Ya'aleh veYavo in the Amidah, back to Retzei if
   I notice before its end, the whole of Hallel on Sukkot, four aliyot and Musaf. 10:3 two good meals with bread, a cloth on the table, better clothes, outings.
   10:6 and 11:15 half the day for learning, short outings that don't tire, driving for an outing, the windscreen and not the whole car. 11:2 work that is long, hard or
   skilled waits. 11:7 a button. 11:8 watering, and windows. 11:11 and 11:12 washing clothes. 11:13 paperwork for business. 12:2 a real loss, a burst pipe, and
   that earning less isn't a loss. Sukkot (book 13) 3:4 to 3:6: bread in the sukkah, fruit and water anywhere, and Leishev after the food's bracha.
   Tefillin: customs differ (10:2), and Daniel chooses. Shaving isn't mentioned: Daniel has a beard (Sam).
   The kitchen, the sukkah, the pond and the cars are painted. What I mend, wash and pack is drawn until Painter's pictures come */
YEAR.chm={n:'Chol Hamoed',s:'The middle days of Sukkot: what waits, and what doesn’t',b:'Peninei Halacha',src:'Festivals 10 to 12',c:'#5b7a3a',own:1,p:[],go:()=>cholHamoed()};
THUMB.chm=()=>`<img src="${IMG.sukday}" alt="" style="object-position:50% 62%">`;
{const m=MONTHS.find(q=>q[0]==='Tishrei')[2];m.splice(m.indexOf('Yom Kippur and Sukkot')+1,0,'chm')}

/* Daniel chooses, at home, whether to take his tefillin on a middle day of Sukkot. */
async function cmTef(next,gone){let q;S.cmt=0;const table=bag=>{easel(1200,800,600,roomPic('living','')+`<ellipse cx="612" cy="471" rx="54" ry="6" fill="#3a2010" opacity="${bag?.28:0}"/>`+(bag?pic('o_tefillin',557,394,110,79)+TP('tef',530,375,164,118,'My tefillin bag'):''));Z=[600,560,520];shulFit()};
  await next(435,()=>table(1));if(gone())return;
  await okay('It’s one of the middle days of Sukkot. Some Ashkenazi men put on tefillin today, and some don’t.','It depends on custom. Peninei Halacha, Moadim 10:2','Why?');if(gone())return;
  q=await pickOne('Tefillin are a sign, and so is Shabbat, so we don’t wear them then. Some say sitting in the sukkah is a sign too. Others say these days are partly for work, so tefillin are worn.','Both are right. I keep the custom of my family or my shul.',[['leave','Leave my tefillin at home']]);if(gone())return;
  /* Sam, 1 January: no bracha on them on Chol Hamoed */
  if(q==='tef'){S.cmt=1;A.cloth();table(0);await okay('I take my tefillin to shul. On Chol Hamoed I put them on without a bracha.','','Go to shul');if(gone())return}}
function cholHamoed(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',K='chm',me=S.who+'_stand',they=W?'noa':'ez';let q;
 /* the Amidah's words, with today named in them */
 const P=SAY.rcyaaleh.ph.map(p=>p.slice()),Y=YTN.sukkot;P[5]=['בְּיוֹם '+Y[0],'beyom '+Y[1],'on '+Y[2]];
 SAY.chmya={n:'Ya’aleh veYavo',he:'יעלה ויבוא',en:'In Retzei',ph:P};PAGES.chmya=[2,3,1,2,1];
 const next=async(t,fn)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=t;$('#panel').innerHTML='';cap('');fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  man=(n,x,y,h,f)=>`<ellipse cx="${x}" cy="${y}" rx="${h*.17}" ry="${h*.024}" fill="#2a1408" opacity=".3"/>${figW(n,x,y,h,f)}`,
  PH=(b,h,t)=>({b:'Peninei Halacha, '+b,h,t:t.map(x=>`<p>${x}</p>`).join('')});
 S.L=S.Ls=1;NO=0;

 /* ================= 1. what I wear, and the book, before shul ================= */
 const GD=W?'p':'g',RAIL=[['wk',210,'What I wear in the week'],[GD,400,W?'The plum dress':'The blue shirt'],['yt',590,'My Yom Tov clothes']];
 await next(410,()=>{});if(gone())return;
 await byHand({W:800,H:720,box:[20,60,760,640],bg:'#6f4a30',say:'The first two days of Sukkot are over. Today is the first day of Chol Hamoed.',sub:'What do I wear today?',
  back:()=>`<path d="M40 30H760V700H40Z" fill="#8a5d3c" ${INK7}/><path d="M70 60H730V670H70Z" fill="#5d3c26" ${INK7s}/><path d="M70 150H730" stroke="#3a2417" stroke-width="20"/><path d="M70 150H730" stroke="#c9ced6" stroke-width="13"/><path d="M70 606H730V670H70Z" fill="#7a5033" ${INK7s}/>`,
  things:()=>RAIL.map(([k,x,n])=>({k,x:x-92,y:130,w:184,h:470,name:n,still:1,art:k==='yt'?`<g><path d="M${x} 158q11 -16 0 -19q-11 0 -9 10M${x} 158v20" fill="none" stroke="#c9ced6" stroke-width="5"/><path d="M${x-24} 178H${x+24}L${x+84} 214V570Q${x} 590 ${x-84} 570V214Z" fill="#274a86" ${INK9}/><path d="M${x} 180V578" stroke="#f1d58a" stroke-width="4" stroke-dasharray="7 4"/><path d="M${x-76} 250h68v34h-68z" fill="#fff6e2" ${INK7s}/><text x="${x-42}" y="272" text-anchor="middle" font-size="15" font-weight="700" fill="#2a1c22">Yom Tov</text></g>`:garment9(k,x,158,1.45),
   tap:ui=>{if(k==='wk')return ui.say('Today isn’t a weekday like the others. I wear something better.','Peninei Halacha, Festivals 10:3',1);if(k==='yt')return ui.say('Those are for Yom Tov itself. On Chol Hamoed my clothes needn’t be as good, only better than in the week.','Peninei Halacha, Festivals 10:3',1);A.cloth();ui.done('on')}}))});if(gone())return;
 await next(420,()=>{easel(1200,800,520,roomPic('living','')+TP('book',470,430,140,110,'My book')+TP('shelf',325,170,160,235,'The bookshelf')+TP('door',1030,190,120,440,'The front door'));lookAt(560,470,760)});if(gone())return;
 await tap7(K,'I’m dressed. Before shul I read about these days.','My book is open on the table.',['book'],{shelf:'The book I need is the one on the table.',door:'Shul begins at half past seven. I read about today first.'});if(gone())return;A.page();
 await pages7('#5b7a3a',[PH('Festivals 10:1 and 10:3','The days in the middle',['Between the first days and the last days of Sukkot, and of Pesach, there are weekdays that belong to the festival.','<b>It isn’t Yom Tov.</b> I may drive, cook and switch on a light.','<b>It isn’t a week like the others either.</b> I wear better clothes. I eat better meals, with bread, and a cloth on the table.']),
  PH('Festivals 10:2','In davening',['At Shacharit, Minchah and Ma’ariv I add <b>Ya’aleh veYavo</b> to the Amidah. It goes into Retzei, and in it I name the festival.','If I forget, and notice before the end of the Amidah, I go back to Retzei.','On Sukkot we say the whole of Hallel each day, and there is Musaf.'])],'Close the book');if(gone())return;

 /* ================= 2. Ya'aleh veYavo ================= */
 /* half the men with tefillin and half without (Sam, 1 January) */
 const inShul=()=>shulStand('hm');
 if(!W){await cmTef(next,gone);if(gone())return}
 await next(465,inShul);if(gone())return;
 await okay('In shul we’re standing for the Amidah.','Half the men have tefillin on, and half don’t. Rabbi Moshe Feinstein writes that one shul may have both.','Look in my siddur');if(gone())return;
 const line=(k,y,he,tr)=>thing7(k,tr,70,y-74,660,148,`<rect x="84" y="${y-64}" width="632" height="128" rx="16" fill="#f3e6c8" stroke="#a5764a" stroke-width="3"/><text x="400" y="${y-4}" text-anchor="middle" font-size="50" font-weight="700" fill="#2a1c22" direction="rtl" font-family="'Frank Ruhl Libre',serif">${he}</text><text x="400" y="${y+44}" text-anchor="middle" font-size="31" fill="#4a3524">${tr}</text>`),
  siddur=()=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#8a5c38"/><path d="M10 40H790V900H10Z" fill="#274a86" ${INK7}/><path d="M30 56H770V884H30Z" fill="#fffaf0" ${INK7s}/><text x="400" y="150" text-anchor="middle" font-size="56" font-weight="700" fill="#2a1c22" direction="rtl" font-family="'Frank Ruhl Libre',serif">יַעֲלֶה וְיָבֹא</text><text x="400" y="206" text-anchor="middle" font-size="32" fill="#4a3524">Ya’aleh veYavo … beyom …</text><path d="M200 240H600" stroke="#a5764a" stroke-width="3"/>`
   +line('rc',330,'רֹאשׁ הַחֹדֶשׁ הַזֶּה','Rosh haChodesh hazeh')+line('pes',510,YTN.pesach[0],'Chag haMatzot hazeh')+line('suk',690,Y[0],'Chag haSukkot hazeh'),[10,40,780,860]);
 await next(465,siddur);if(gone())return;
 const amid=()=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#8a5c38"/><path d="M10 40H790V900H10Z" fill="#274a86" ${INK7}/><path d="M30 56H770V884H30Z" fill="#fffaf0" ${INK7s}/><text x="400" y="150" text-anchor="middle" font-size="44" font-weight="700" fill="#2a1c22">The Amidah</text><text x="400" y="206" text-anchor="middle" font-size="32" fill="#4a3524">the last part</text><path d="M200 240H600" stroke="#a5764a" stroke-width="3"/>`+line('sk',330,'שְׁמַע קוֹלֵנוּ','Shema koleinu')+line('rz',510,'רְצֵה','Retzei')+line('md',690,'מוֹדִים אֲנַחְנוּ לָךְ','Modim'),[10,40,780,860]);
 amid();await tap7(K,'I read about this before shul.','Where do I add Ya’aleh veYavo?',['rz'],{sk:'Not here. It goes into the next one, Retzei.',md:'It comes before this, in Retzei. If I had forgotten, I’d go back to it.'});if(gone())return;A.page();siddur();
 await tap7(K,'The siddur gives me the names of three days.','Which one do I say today?',['suk'],{rc:'That one is for Rosh Chodesh. Today I name Sukkot.',pes:'The festival of Matzot is Pesach. Today I name Sukkot.'});if(gone())return;A.good(3);
 cap('');await sayIt('chmya');if(gone())return;
 /* Sam, 1 January: the tefillin come off before Hallel */
 await next(485,inShul);if(gone())return;
 await okay('The Amidah is over. Before Hallel, the men who wear tefillin take them off.','',!W&&S.cmt?'Take mine off too':'Go on');if(gone())return;if(!W&&S.cmt)A.cloth();S.cmt=0;
 await next(487,()=>shulStand('hl'));if(gone())return;await wait(rewinding()?0:900);if(gone())return;
/* Sam's book 5.15: we take the lulav daily. The bracha and the waving are taught in the Sukkot chapter */
 if(!W){await next(490,()=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#8a5c38"/>${[...Array(12)].map((_,i)=>`<path d="M-2000 ${-300+i*130}H3000" stroke="#6b4522" stroke-width="4" opacity=".5"/>`).join('')}<path d="M-2000 640H3000V700H-2000Z" fill="#b98957" ${INK7}/><path d="M-2000 700H3000V3000H-2000Z" fill="#7a4d2c"/>${thing7('lulav','My lulav and etrog',190,110,420,540,`<ellipse cx="400" cy="636" rx="130" ry="14" fill="#3a2010" opacity=".3"/>${pic('o_lulav',196,122,408,515)}${dot7(400,560)}`)}`,[130,40,540,630]));if(gone())return;
  await pickOne('For Hallel I take my lulav and etrog again today.','Tap them.',[]);if(gone())return;A.cloth();cap('');await sayIt('lulav');if(gone())return}
 await next(500,()=>shulStand('hl'));if(gone())return;
 await okay(`${W?'After the Amidah people take their lulav and etrog, and we':'We'} say the whole of Hallel. Then four people are called to the Torah, and we daven Musaf.`,'Peninei Halacha, Festivals 10:2','Go home');if(gone())return;

 /* ================= 3. lunch in the sukkah ================= */
 await next(750,()=>{easel(800,1200,400,pic('sukday',0,0,800,1200)+man(me,176,1085,tallAt('sukday',me,176,1085,1))+TP('tab',190,760,440,220,'The table in the sukkah')+`<text/>`);lookAt(400,790,820)});if(gone())return;
 await pickOne('Lunch is in the sukkah. I put the white cloth on the table this morning.','Tap the table to sit down.',[]);if(gone())return;A.cloth();
 await next(755,()=>{});if(gone())return;
 const r=await meal({at:'suk',bread:'loaf',food:['soup','chick'],day:['chm'],yt:'sukkot',suk:1,teach:1,ask:1,k:K});if(gone()||r.left)return;

 /* ================= 4. the book again, at the table ================= */
 const table=x=>{easel(900,1350,450,pic('ml_suk',0,0,900,1350)+x);lookAt(450,860,800)};
 await next(800,()=>table(`<g class="tp" data-g="book" tabindex="0" role="button" aria-label="My book"><ellipse cx="450" cy="1066" rx="130" ry="22" fill="#3a2010" opacity=".28"/><path d="M300 1060L450 1076L600 1060V880L450 898L300 880Z" fill="#7a3d22" ${INK7}/><path d="M312 1046L450 1062V890L312 872ZM588 1046L450 1062V890L588 872Z" fill="#fffaf0" ${INK7s}/><path d="M334 908l96 12M334 936l96 12M334 964l96 12M334 992l70 9M566 908l-96 12M566 936l-96 12M566 964l-96 12M566 992l-70 9" stroke="#8a7a66" stroke-width="4"/></g>`));if(gone())return;
 await pickOne('I learn in the sukkah too. There are jobs waiting at home.','First I read which of them may be done today.',[]);if(gone())return;A.page();
 await pages7('#5b7a3a',[PH('Festivals 11:2 and 12:2','Work',['Work that is long, or hard, or needs skill waits until after Yom Tov.','Something simple, that I need for these days, I may do.','If waiting would spoil or lose something I already have, I don’t wait. Earning less isn’t counted as a loss.','When I’m not sure, I ask my Rabbi.']),
  PH('Festivals 11:11 and 11:12','Washing clothes',['Clothes are washed before Yom Tov, so that nobody begins it in dirty ones. So shirts, trousers, skirts and dresses wait.','Some things get dirty every day: small children’s clothes, socks, underwear and hand towels. When the clean ones are used up, I may wash enough for the festival.'])],'Close the book');if(gone())return;

 /* ================= 5. five jobs at home: now, or after Yom Tov ================= */
 const done={},
  /* Painter's kitchen: mended, with the leak and the thirsty mint laid over it until I've seen to them. The windows stay dusty. The sink is in the middle */
  kitA=()=>`<rect x="-900" y="-1400" width="2600" height="1900" fill="#e9dcc4"/>${pic('ch_kit',-420,-480,1620,960)}${done.tap?'':pic('ch_leak',20,88,740,392)}${done.herb?'':pic('ch_mint',208,36,114,112)}
   ${done.win?'<g transform="translate(300 -96) rotate(4)"><path d="M-34 -30H34V34H-34Z" fill="#fff6cf" '+INK7s+'/><text y="-3" text-anchor="middle" font-size="19" font-weight="700" fill="#2a1c22">After</text><text y="19" text-anchor="middle" font-size="17" font-weight="700" fill="#2a1c22">Yom Tov</text></g>':''}`,
  note=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-4)"><path d="M-52 -40H52V40H-52Z" fill="#fff6cf" ${INK7s}/><text y="-4" text-anchor="middle" font-size="25" font-weight="700" fill="#2a1c22">After</text><text y="24" text-anchor="middle" font-size="23" font-weight="700" fill="#2a1c22">Yom Tov</text></g>`,
  /* standing on the table, each with its foot on 0,0 */
  lap=()=>done.lap?`<ellipse cy="0" rx="130" ry="12" fill="#3a2010" opacity=".28"/><path d="M-118 0L-100 -70H100L118 0Z" fill="#aab0bd" ${INK7}/><path d="M-118 0H118V9H-118Z" fill="#8d95a3" ${INK7s}/><g transform="translate(46 -34) scale(.68)">${note(0,0)}</g>`:`<ellipse cy="0" rx="130" ry="12" fill="#3a2010" opacity=".28"/><path d="M-98 -156H98V-34H-98Z" fill="#33363f" ${INK7}/><path d="M-86 -146H86V-44H-86Z" fill="#f4f7fb"/><path d="M-70 -128H10" stroke="#274a86" stroke-width="9"/><path d="M-70 -106H70M-70 -90H70M-70 -74H40" stroke="#9aa3b3" stroke-width="5"/><path d="M-118 0L-100 -34H100L118 0Z" fill="#aab0bd" ${INK7}/><path d="M-84 -24H84M-90 -14H90" stroke="#5a6070" stroke-width="5" stroke-dasharray="11 5"/>`,
  CL=W?'#e9a9b0':'#fbfaf4',
  top=()=>`<ellipse cy="-2" rx="118" ry="13" fill="#3a2010" opacity=".28"/><path d="M-62 -150L-104 -118L-122 -58L-88 -48L-76 -84L-80 0H80L76 -84L88 -48L122 -58L104 -118L62 -150Q0 -126 -62 -150Z" fill="${CL}" ${INK7}/><path d="M-34 -146L0 -112L34 -146L22 -158Q0 -146 -22 -158Z" fill="${CL}" ${INK7s}/><path d="M0 -112V0" stroke="#3a2417" stroke-width="3"/>${[-92,-66,-14].map(y=>`<circle cx="9" cy="${y}" r="5.500" fill="#fff" ${INK7s}/>`).join('')}${done.btn?`<circle cx="9" cy="-40" r="5.500" fill="#fff" ${INK7s}/>`:`<path d="M8 -42q20 10 30 34" fill="none" stroke="#3a2417" stroke-width="2"/><circle cx="40" cy="-4" r="7" fill="#fff" ${INK7s}/>`}`,
  OK7=(k,x,y)=>done[k]?tick7(x,y):'',
  room=()=>box7(800,920,kitA()+wood7(440)+`<path d="M-2000 440H2800" ${INK7}/>`
   +[['tap','The kitchen tap',336,56,170,130,420,120],['win','The window',346,-178,190,214,430,-60],['herb','The herbs on the windowsill',180,0,146,140,250,84]].map(([k,n,x,y,w,h,cx,cy])=>done[k]?'':thing7(k,n,x,y,w,h,dot7(cx,cy))).join('')+OK7('tap',470,110)+OK7('win',520,-44)+OK7('herb',214,92)
   +(done.lap?'':`<g></g>`)+(done.lap?`<g transform="translate(210 660)">${lap()}</g>`+OK7('lap',310,566):thing7('lap','A message from work',70,480,280,200,`<g transform="translate(210 660)">${lap()}</g>`+dot7(210,606)))
   +(done.btn?`<g transform="translate(560 665)">${top()}</g>`+OK7('btn',660,540):thing7('btn',W?'My good blouse':'My good shirt',430,490,270,190,`<g transform="translate(560 665)">${top()}</g>`+dot7(560,586))),[20,-200,760,900]),
  /* what I can do about them: my tools, on the front edge of the table. I pick one up and take it to a job. The note means: after Yom Tov */
  TOOL={key:['The spanner',`<path d="M-38 22L10 -26q-8 -24 14 -34l4 20l16 4l12 -14q8 26 -18 36l-50 48q-16 4 -12 -14z" transform="translate(-4 -14)" fill="#aab2ba" ${INK7s}/>`],
   can:['The watering can',`<path d="M-26 0V-46H24V0Z" fill="#4e8a6a" ${INK7s}/><path d="M24 -14L54 -50M46 -58l16 14" stroke="#3a2417" stroke-width="12" stroke-linecap="round"/><path d="M24 -14L54 -50" stroke="#4e8a6a" stroke-width="7"/><path d="M-26 -40q-26 2 -24 22q2 16 24 14M-20 -46q20 -26 40 0" fill="none" stroke="#3a2417" stroke-width="5"/>`],
   ndl:['A needle and thread',`<path d="M-44 0V-50H-8V0Z" fill="${W?'#e9a9b0':'#f4f1e6'}" ${INK7s}/><path d="M-50 -58H-2V-46H-50ZM-50 -4H-2V6H-50Z" fill="#c99a68" ${INK7s}/><path d="M-44 -36H-8M-44 -24H-8M-44 -12H-8" stroke="#3a2417" stroke-width="1.500" opacity=".5"/><path d="M-8 -26q24 -40 34 -8t24 -24" fill="none" stroke="#3a2417" stroke-width="2"/><path d="M50 -66L26 4" stroke="#8d95a3" stroke-width="5" stroke-linecap="round"/>`],
   sqg:['The window cleaner',`<path d="M-44 -62H44V-48H-44Z" fill="#3a3f4a" ${INK7s}/><path d="M-7 -48H7V4Q0 10 -7 4Z" fill="#3f88a8" ${INK7s}/>`],
   pen:['My pen',`<path d="M-34 2L28 -60L42 -46L-20 16L-42 24Z" transform="translate(0 -18)" fill="#b5303a" ${INK7s}/><path d="M-34 -16L-20 -2L-42 6Z" fill="#f3dfb4" ${INK7s}/>`],
   nt:['Notes that say: After Yom Tov',`<path d="M-46 -62H40V6H-46Z" fill="#efe0a4" ${INK7s}/><path d="M-42 -68H44V0H-42Z" fill="#fff6cf" ${INK7s}/><text x="1" y="-38" text-anchor="middle" font-size="22" font-weight="700" fill="#2a1c22">After</text><text x="1" y="-14" text-anchor="middle" font-size="19" font-weight="700" fill="#2a1c22">Yom Tov</text>`]},
  TX=Object.fromEntries(Object.keys(TOOL).map((k,i)=>[k,92+i*123])),
  SPOT={tap:[336,56,170,130,'The kitchen tap'],win:[346,-178,190,214,'The window'],herb:[180,0,146,140,'The herbs on the windowsill'],lap:[70,480,280,200,'A message from work'],btn:[430,490,270,190,W?'My good blouse':'My good shirt']},
  JOB={tap:['A pipe has burst under the tap, and water is running over the floor.','key','By then the water will have spoiled the floor and the cupboards. That’s a real loss, so this can’t wait.','I turn the water off. A plumber may come and mend it today.','Peninei Halacha, Festivals 12:2'],
   win:['The windows are dirty. I clean them every few weeks.','nt','A job for every few weeks isn’t saved up for Chol Hamoed. I can sit in the sukkah with dirty windows.','The windows can wait.','Peninei Halacha, Festivals 11:8'],
   herb:['The mint is drooping. It needs water every few days.','can','It would be dead by then. Watering is simple, and it saves the plant.','Watering is simple, and the mint would have died.','Peninei Halacha, Festivals 11:8'],
   lap:['I’ve taken these days off. Somebody at work offers me extra pay to write a report today.','nt','I’d be earning more, and that isn’t the same as losing what I have. So it waits.','I answer that I’ll write it after Yom Tov, and close the computer.','Somebody who might lose their job over it asks their Rabbi. Peninei Halacha, Festivals 12:2'],
   btn:[W?'A button has come off my good blouse. I’d like to wear it this week.':'A button has come off my good shirt. I’d like to wear it this week.','ndl','I need it for these days, and anybody can sew on a button. Work for a tailor would wait.','It’s ready to wear this week.','Peninei Halacha, Festivals 11:7']},
  /* the button, close to: four times through */
  sew=async()=>{let n=0;const H4=[[-17,-17],[17,17],[17,-17],[-17,17]];return byHand({W:600,H:560,box:[40,20,520,500],bg:CL,say:'I sew the button on.',sub:'Up through the cloth, and down again.',
   back:()=>`<path d="M300 -2000V2600" stroke="#3a2417" stroke-width="4"/><path d="M276 -2000V2600" stroke="#3a2417" stroke-width="2" stroke-dasharray="12 9" opacity=".5"/><path d="M252 90h96" stroke="#3a2417" stroke-width="5" opacity=".5"/><circle cx="300" cy="-60" r="62" fill="#fff" ${INK7}/><circle cx="300" cy="620" r="62" fill="#fff" ${INK7}/>`,
   things:()=>[{k:'bt',x:200,y:180,w:200,h:200,name:'The button',still:1,dot:n?0:1,art:`<circle cx="306" cy="288" r="84" fill="#3a2010" opacity=".25"/><circle cx="300" cy="280" r="84" fill="#fff" ${INK7}/><circle cx="300" cy="280" r="62" fill="none" stroke="#d6d2c6" stroke-width="6"/>${H4.map(([x,y])=>`<circle cx="${300+x}" cy="${280+y}" r="8" fill="#3a2417"/>`).join('')}${n>1?'<path d="M283 263L317 297" stroke="#274a86" stroke-width="7" stroke-linecap="round"/>':''}${n>3?'<path d="M317 263L283 297" stroke="#274a86" stroke-width="7" stroke-linecap="round"/>':''}${n<4?`<g transform="translate(${300+H4[n][0]} ${280+H4[n][1]})"><path d="M0 0L${n%2?-60:80} ${n%2?-130:110}" stroke="#8d95a3" stroke-width="8" stroke-linecap="round"/><path d="M${n%2?-60:80} ${n%2?-130:110}q70 20 120 130" fill="none" stroke="#274a86" stroke-width="4"/></g>`:''}`,
    tap:async ui=>{n++;A.cloth();ui.draw();if(n>3){ui.busy=1;await ui.wait(600);ui.done('sewn')}}}]})};
 await next(825,()=>{});if(gone())return;let c='',s='';
 for(let first=1;Object.keys(done).length<5;first=0){
  q=await byHand({W:800,H:920,box:[20,-130,760,990],bg:'#e9dcc4',say:first?'Five jobs are waiting in the kitchen.':c,sub:first?'What do I do today? I take a tool to a job, or leave a note on it.':s,
   back:()=>kitA()+wood7(440)+(done.lap?`<g transform="translate(210 660)">${lap()}</g>`:'')+(done.btn?`<g transform="translate(560 665)">${top()}</g>`:'')+OK7('tap',470,110)+OK7('win',520,-44)+OK7('herb',214,92)+OK7('lap',310,566)+OK7('btn',660,540),
   places:k=>TOOL[k]?Object.fromEntries(Object.entries(SPOT).filter(([j])=>!done[j]).map(([j,z])=>['p_'+j,[...z,1]])):{},
   drop:(t,p,ui)=>{const k=p.slice(2),j=JOB[k];
    if(t===j[1]){done[k]=1;ui.done(k);return true}
    if(t==='nt'){ui.say(j[2],j[4],1);helped(K);return false}
    if((k==='win'&&t==='sqg')||(k==='lap'&&t==='pen')){ui.say(j[2],j[4],1);helped(K);return false}
    ui.say('I need something else for that.');return false},
   things:()=>[...Object.entries(SPOT).filter(([k])=>!done[k]).map(([k,[x,y,w,h,n]])=>({k,x,y,w,h,name:n,still:1,art:k==='lap'?`<g transform="translate(210 660)">${lap()}</g>`:k==='btn'?`<g transform="translate(560 665)">${top()}</g>`:'',tap:ui=>ui.say(JOB[k][0],'Do I do it today, or leave it?')})),
    ...Object.entries(TOOL).map(([t,[n,a]])=>({k:t,x:TX[t]-61,y:730,w:122,h:130,dot:0,name:n,art:`<ellipse cx="${TX[t]}" cy="838" rx="52" ry="8" fill="#3a2010" opacity=".28"/><g transform="translate(${TX[t]} 832)">${a}</g>`}))]});if(gone())return;
  done[q]=1;if(q==='btn'){await sew();if(gone())return}else({tap:()=>A.water(),herb:()=>A.water(),lap:()=>A.tick(),win:()=>A.page()})[q]();c=JOB[q][3];s=JOB[q][4]}
 room();await okay(c,s);if(gone())return;await okay('Three jobs are done, and two are waiting.','','Go to the washing');if(gone())return;

 /* ================= 6. the washing ================= */
 const inM=[],WASH={top:[W?'My blouses':'My shirts',100,690],leg:[W?'My skirts':'My trousers',300,690],sock:['My socks',500,690],towel:['The hand towels',700,690]},
  cloth8={top:()=>[['#8fb0c9',0],['#d9c9a0',-30],[W?'#b98ab0':'#c9d6c0',-60]].map(([f,y])=>`<path d="M-78 ${y}Q-84 ${y-28} -60 ${y-30}H60Q84 ${y-28} 78 ${y}Z" fill="${f}" ${INK7s}/><path d="M-20 ${y-29}L0 ${y-10}L20 ${y-29}" fill="none" ${INK7s}/>`).join(''),
   leg:()=>[['#3f4b66',0],['#6b5a48',-34]].map(([f,y])=>`<path d="M-80 ${y}Q-86 ${y-32} -62 ${y-34}H62Q86 ${y-32} 80 ${y}Z" fill="${f}" ${INK7s}/><path d="M-62 ${y-16}H62" stroke="#fff" stroke-width="2" stroke-dasharray="7 6" opacity=".5"/>`).join(''),
   sock:()=>[[-44,'#8a5a78'],[6,'#4a7a6a'],[50,'#c98a3e']].map(([x,f],i)=>`<g transform="translate(${x} ${-i%2*6})"><path d="M-14 -92H16V-42Q40 -30 46 -12Q46 0 30 0H-2Q-18 -2 -16 -22Z" fill="${f}" ${INK7s}/><path d="M-14 -78H16" stroke="#fff6e2" stroke-width="5"/></g>`).join(''),
   towel:()=>[['#f4efe2',0],['#d9e6ea',-30]].map(([f,y])=>`<path d="M-76 ${y}V${y-28}H76V${y}Z" fill="${f}" ${INK7s}/><path d="M-76 ${y-9}H76M-76 ${y-19}H76" stroke="#274a86" stroke-width="3" opacity=".6"/>`).join('')},
  mach=(on,n)=>`<ellipse cx="400" cy="470" rx="190" ry="14" fill="#3a2010" opacity=".3"/><rect x="230" y="60" width="340" height="406" rx="14" fill="#f4f5f7" ${INK7}/><path d="M230 126H570" stroke="#3a2417" stroke-width="4"/><circle cx="276" cy="94" r="17" fill="#cfd4de" ${INK7s}/><rect x="440" y="78" width="100" height="32" rx="6" fill="${on?'#8fd0c8':'#cfd4de'}" ${INK7s}/><circle cx="400" cy="296" r="126" fill="#cfd4de" ${INK7}/><circle cx="400" cy="296" r="98" fill="#4a5568" ${INK7}/>${n.length?`<clipPath id="dr8"><circle cx="400" cy="296" r="94"/></clipPath><g clip-path="url(#dr8)">${on?'<rect x="300" y="296" width="200" height="110" fill="#9fd0e6" opacity=".8"/>':''}<g${on?' class="spin8"':''}>${n.map((k,i)=>`<g transform="translate(${370+i*56} ${on?330:384}) scale(.9) rotate(${i*24-10})">${cloth8[k]()}</g>`).join('')}</g></g>`:''}<path d="M320 240q30 -42 80 -44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`,
  laundry=on=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="2400" fill="#dfe8e4"/>${[...Array(9)].map((_,i)=>`<path d="M-2000 ${380-i*90}H3000" stroke="#c3d2cc" stroke-width="3"/>`).join('')}${[...Array(34)].map((_,i)=>`<path d="M${-1400+i*120} -700V400" stroke="#c3d2cc" stroke-width="3"/>`).join('')}<path d="M-2000 400H3000V3000H-2000Z" fill="#b98957" ${INK7}/>${mach(on,inM)}<path d="M-2000 700H3000V3000H-2000Z" fill="#c99a68" ${INK7}/>`
   +Object.entries(WASH).map(([k,[n,x,y]])=>inM.includes(k)?'':thing7(k,n,x-96,y-120,192,220,`<ellipse cx="${x}" cy="${y+30}" rx="84" ry="10" fill="#3a2010" opacity=".25"/><g transform="translate(${x} ${y+30})">${cloth8[k]()}</g>${tag7(x,y+84,n.replace(/^My |^The /,'').replace(/^./,z=>z.toUpperCase()),26)}`)).join(''),[0,40,800,760]);
 await next(850,()=>{});if(gone())return;
 {const wall=()=>`<rect x="-2000" y="-2000" width="5000" height="2400" fill="#dfe8e4"/>${[...Array(9)].map((_,i)=>`<path d="M-2000 ${380-i*90}H3000" stroke="#c3d2cc" stroke-width="3"/>`).join('')}${[...Array(34)].map((_,i)=>`<path d="M${-1400+i*120} -700V400" stroke="#c3d2cc" stroke-width="3"/>`).join('')}<path d="M-2000 400H3000V3000H-2000Z" fill="#b98957" ${INK7}/>${mach(0,inM)}<path d="M-2000 700H3000V3000H-2000Z" fill="#c99a68" ${INK7}/>`,
   why={top:`${W?'Blouses':'Shirts'} are washed before Yom Tov. I still have a clean one, and these wait.`,leg:`${W?'Skirts':'Trousers'} are washed before Yom Tov. These wait.`};
  await byHand({W:800,H:920,box:[0,40,800,760],bg:'#b98957',say:'I have no clean socks or hand towels left.',sub:'What may I wash today? I put it in the machine.',back:wall,places:()=>({drum:[270,170,260,260,'The washing machine']}),
   drop:(k,p,ui)=>{if(why[k]){ui.say(why[k],'Peninei Halacha, Festivals 11:11 and 11:12',1);helped(K);return false}inM.push(k);A.cloth();ui.say(k==='sock'?'Socks are changed every day.':'Hand towels are changed every day or two.',inM.length<2?'What else?':'Now I switch it on.');return true},
   things:()=>[...Object.entries(WASH).filter(([k])=>!inM.includes(k)).map(([k,[n,x,y]])=>({k,x:x-96,y:y-120,w:192,h:220,dot:0,name:n,art:`<ellipse cx="${x}" cy="${y+30}" rx="84" ry="10" fill="#3a2010" opacity=".25"/><g transform="translate(${x} ${y+30})">${cloth8[k]()}</g>${tag7(x,y+84,n.replace(/^My |^The /,'').replace(/^./,z=>z.toUpperCase()),26)}`})),
    {k:'sw',x:410,y:46,w:160,h:110,name:'The switch on the machine',still:1,dot:inM.length>1?1:0,tap:ui=>{if(inM.length<2)return ui.say(inM.length?'There’s room for more. What else?':'It’s empty. What may I wash today?');ui.done('on')}}]});if(gone())return;
  inM.length=0;inM.push('sock','towel')}
 laundry(1);A.water();await okay('That’s enough for the rest of the festival. The other clothes wait.','Peninei Halacha, Festivals 11:12','Go outside');if(gone())return;

 /* ================= 7. out for the afternoon ================= */
 const road=()=>box7(1190,898,street7()+whoAt('street',they+'2',300,850)+whoAt('street',me,190,858),[20,360,560,520],1);
 await next(870,road);if(gone())return;
 await okay(`${pal} is at the gate. “It’s a beautiful day. Shall we go out?”`,'','“Yes, let’s”');if(gone())return;
 await pages7('#5b7a3a',[PH('Festivals 10:6 and 11:15','Going out',['An outing is part of these days: a short one, that doesn’t tire me out. Half the day is for learning.','I may drive there, and wash the windscreen so that I can see. Washing the whole car is a job for every few weeks, and it waits.','<b>Food:</b> bread I eat in the sukkah. Fruit and water I may have anywhere. <small>Sukkot 3:4</small>'])],'Close the book');if(gone())return;
 const photo=(k,n,x,y,inner)=>thing7(k,n,x,y,350,420,`<g transform="translate(${x+12} ${y+10})"><path d="M0 0H326V390H0Z" fill="#fffaf0" ${INK7}/><svg x="16" y="16" width="294" height="270" viewBox="0 0 294 270">${inner}</svg><path d="M16 16H310V286H16Z" fill="none" ${INK7s}/><text x="163" y="330" text-anchor="middle" font-size="31" font-weight="700" fill="#2a1c22">${n.split(', ')[0]}</text><text x="163" y="368" text-anchor="middle" font-size="27" fill="#4a3524">${n.split(', ')[1]}</text></g>`);
 await next(875,()=>box7(800,620,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#c99a68"/>${[60,220,400,560].map(y=>`<path d="M-2000 ${y}H3000" stroke="#a5764a" stroke-width="4" opacity=".7"/>`).join('')}`
  +photo('far','The lagoon, 4 hours each way',30,90,`<rect width="294" height="270" fill="#a9d7ea"/><path d="M0 120H294V270H0z" fill="#3f8fb0"/><path d="M0 124Q60 70 120 104T294 92V136H0z" fill="#7f9a5f" stroke="#3a2417" stroke-width="3"/><path d="M0 190Q140 150 294 200V270H0z" fill="#e3cf9a" stroke="#3a2417" stroke-width="3"/><path d="M150 168v-44l34 40z" fill="#fffaf0" stroke="#3a2417" stroke-width="3"/><path d="M130 170h70l-14 18h-44z" fill="#b5563f" stroke="#3a2417" stroke-width="3"/>`)
  +photo('pond','The pond, 10 minutes away',420,90,`<image href="${IMG.pond}" x="-90" y="0" width="405" height="270"/>`),[20,70,760,460]));if(gone())return;
 await tap7(K,`${pal} shows me two pictures.`,'Where shall we go?',['pond'],{far:'That’s eight hours in the car. We’d come home tired, and the day would be gone.'});if(gone())return;A.good(2);
 /* what goes in my bag */
 const bag=[],FOOD={ap:['The apples',130,'ap0',190],san:['The sandwiches',400,'',0],wat:['The water',670,'',0]},
  sand='<g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M-88 0L-20 -62L74 -40L84 -8Q0 20 -88 0Z" fill="#d9a058"/><path d="M-84 -14L-18 -72L74 -50L-6 -6Z" fill="#f3dfb4"/><path d="M-84 -14L-6 -6L74 -50V-36L-4 10L-86 0Z" fill="#8fb35a"/><path d="M-86 -2L-4 8L76 -38V-24L-4 24L-88 10Z" fill="#e9c98e"/></g>',
  bott='<g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M-30 0V-100Q-30 -124 -14 -134V-150H14V-134Q30 -124 30 -100V0Q0 10 -30 0Z" fill="#bfe0ee"/><path d="M-30 -62H30V-22H-30Z" fill="#3f88a8"/><path d="M-17 -168H17V-148H-17Z" fill="#274a86"/><path d="M-18 -100V-72" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>',
  inBag=()=>`<rect x="-2000" y="-2000" width="5000" height="2420" fill="#ead9bd"/>${wood7(420,'#c99a68')}<ellipse cx="400" cy="396" rx="190" ry="14" fill="#3a2010" opacity=".28"/>${bag.includes('wat')?`<g transform="translate(470 210) scale(.9)">${bott}</g>`:''}${pic('o_bag',240,80,330,263+55)}${bag.length?tick7(560,120):''}`;
 await next(880,()=>{});if(gone())return;
 await byHand({W:800,H:800,box:[10,60,780,720],bg:'#ead9bd',say:'I pack something for the two of us.',sub:'There’s no sukkah at the pond. What can we eat there?',back:inBag,places:()=>({bag:[230,70,350,330,'My bag']}),
  drop:(k,p,ui)=>{if(k==='san'){ui.say('I eat bread in the sukkah, and there isn’t one at the pond. The sandwiches stay here.','Peninei Halacha, Sukkot 3:4',1);helped(K);return false}bag.push(k);A.cloth();ui.say(k==='ap'?'Fruit I may eat anywhere.':'Water I may drink anywhere.',bag.length<2?'What else?':'');return true},
  things:()=>Object.entries(FOOD).filter(([k])=>!bag.includes(k)).map(([k,[n,x,p,w]])=>({k,x:x-125,y:480,w:250,h:270,dot:0,name:n,art:`<ellipse cx="${x}" cy="676" rx="88" ry="11" fill="#3a2010" opacity=".28"/>${p?pic(p,x-w/2,676-w*.71+8,w,w*.71):`<g transform="translate(${x} 672)">${k==='san'?sand:bott}</g>`}${tag7(x,732,n.replace('The ','').replace(/^./,z=>z.toUpperCase()),28)}`})),
  bar:()=>bag.length>1?['Go to the car',ui=>ui.done('packed')]:0});if(gone())return;
 /* the windscreen, and not the car */
 let clean=0;const CAR='carbig_'+S.who,[cw,ch]=META[CAR],gw=W?[[.36,.155],[.70,.145],[.775,.315],[.42,.335]]:[[.30,.07],[.60,.055],[.69,.235],[.335,.30]],px=([x,y])=>`${x*700} ${y*700*ch/cw}`,
  h=700*ch/cw,y0=850-h,d=(n,f,o)=>[...Array(n)].map((_,i)=>`<ellipse cx="${(i*197)%690}" cy="${(i*131)%h|0}" rx="${7+i%4*4}" ry="${5+i%3*3}" fill="${f}" opacity="${o}"/>`).join(''),
  road8=()=>`<g transform="translate(-60 -40)">${street7()}</g><path d="M-2000 700H3000V3000H-2000Z" fill="#b5aba6"/><path d="M-2000 700H3000" stroke="#8f8580" stroke-width="5"/><g transform="translate(50 ${y0})"><ellipse cx="350" cy="${h-16}" rx="330" ry="22" fill="#2a1408" opacity=".3"/>${pic(CAR,0,0,700,h)}<clipPath id="bd8"><path d="M30 ${h*.42}H670V${h*.8}H30Z"/></clipPath><g clip-path="url(#bd8)">${d(16,'#8a6a44',.4)}</g><clipPath id="ws8"><path d="M${gw.map(px).join('L')}Z"/></clipPath>${clean>2?`<g stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"><path d="M${px([gw[0][0]+.08,gw[0][1]+.05])}l-26 44M${px([gw[0][0]+.12,gw[0][1]+.05])}l-16 28"/></g>`:`<g clip-path="url(#ws8)" opacity="${1-clean*.3}"><rect width="700" height="${h}" fill="#a58a5e" opacity=".6"/>${d([40,24,10][clean],'#6b4f2c',.55)}</g>`}</g>
   <g transform="translate(640 896)"><path d="M-56 -84H56L42 0H-42Z" fill="#3f88a8" ${INK7}/><ellipse cy="-84" rx="56" ry="13" fill="#bfe0ee" ${INK7s}/></g>`;
 await next(885,()=>{});if(gone())return;
 await byHand({W:800,H:920,box:[20,370,760,540],bg:'#b5aba6',say:'The car is dusty, and I can’t see through the windscreen.',sub:'I’ve brought a bucket and a cloth. What do I wash?',back:road8,
  places:()=>({glass:[50+gw[0][0]*700-14,y0-16,(gw[2][0]-gw[0][0])*700+28,h*.37+10,'The windscreen'],body:[90,y0+h*.44,560,h*.4,'The rest of the car']}),
  drop:(k,p,ui)=>{if(p==='body'){ui.say('Washing the whole car waits until after Yom Tov. I only need to see the road.','Peninei Halacha, Festivals 11:15',1);helped(K);return false}clean++;A.water();if(clean>2){ui.say('Now I can see the road.','Peninei Halacha, Festivals 11:15')}else ui.say('There’s still some dust. I wipe it again.');return true},
  things:()=>clean>2?[]:[{k:'cloth',x:576,y:760,w:140,h:96,name:'The wet cloth',dot:0,art:`<path d="M596 818q20 -44 62 -38t48 -6q8 30 -4 52q-50 26 -106 -8z" fill="#e3b23c" ${INK7s}/><path d="M620 812q30 -20 66 -16" fill="none" stroke="#3a2417" stroke-width="2" opacity=".5"/>`}],
  bar:()=>clean>2?['Drive to the pond',ui=>ui.done('clean')]:0});if(gone())return;clean=3;if(!rewinding())motor(1.5);
 /* at the pond */
 let apple='ap0',reading=0;
 const pond=tp=>{const ap=apple?thingAt('pond',apple,300,496):'';box7(1100,733,`<rect x="-900" y="-1500" width="2900" height="1510" fill="#5f9fe0"/><rect x="-900" y="726" width="2900" height="1500" fill="#c48a56"/>`+pic('pond',0,0,1100,733)+man(they+(reading?'2':'3'),800,706,tallAt('pond',they+'3',800,706,1),1)+man(reading?S.who+'_read':me,575,712,tallAt('pond',me,575,712,1))
   +`<g transform="translate(376 494) scale(.36)">${bott}</g>`+(apple?tp?`<g class="tp" data-g="ap" tabindex="0" role="button" aria-label="The apple">${ap}<rect x="245" y="410" width="96" height="130" fill="#0000"/>${dot7(300,520)}</g>`:ap:'')
   +(tp?`<g class="tp" data-g="wat" tabindex="0" role="button" aria-label="The water"><rect x="345" y="400" width="96" height="140" fill="#0000"/></g>`:''),tp?[235,140,460,580]:[250,140,670,580],1)};
 await next(900,()=>pond(1));if(gone())return;
 await tap7(K,'We’re at the pond. I’ve put the food on the bench.','I start with the apple.',['ap'],{wat:'The bracha for fruit comes before the bracha for water. I start with the apple.'});if(gone())return;
 cap('');await sayIt('haetz');if(gone())return;apple='ap1';pond();A.noise(1500,.12,.14,0,.8);await okay('I eat the apple, and say the bracha afterwards.','','Say Borei Nefashot');if(gone())return;apple='';pond();cap('');await sayIt('nefashot');if(gone())return;
 reading=1;pond();A.page();await okay(`${pal} has brought a book for the two of us. We learn a page before we drive home.`,'Half the day is for learning. Peninei Halacha, Festivals 10:6','Go home');if(gone())return;
 await next(1000,()=>{easel(800,1200,400,pic('sukday',0,0,800,1200)+man(me,176,1085,330));lookAt(400,790,820)});if(gone())return;
 yearEnd('Chol Hamoed',['I added Ya’aleh veYavo, and ate lunch in the sukkah.','I stopped the leak, sewed on a button and watered the mint. The rest can wait.',`I washed socks and hand towels, and went to the pond with ${pal}.`],'Play it again',()=>openYear(S.who,'chm'))})()}
document.head.insertAdjacentHTML('beforeend','<style>.spin8{transform-origin:400px 320px;animation:spin8 2.4s infinite linear}@keyframes spin8{to{transform:rotate(360deg)}}</style>');
