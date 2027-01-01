/* ===== FRIDAY: getting ready against the clock, candles, shul, Kiddush and the meal =====
   Sam, 31 December: Shabbat is "this kind of rich full thing", with "some pressure before Shabbat to get Shabbat in time", "preparing the house
   before Shabbat. So it's things like switch off the light inside the fridge, put the phones away, put tissue paper in the bathroom", candles,
   Shabbat clothes, shul, and "the Shabbat dinner, so that's Kiddush and Hamotzi". His rule for all of it: do, then show, then tell, and what I
   leave undone has a consequence later.
   The props are painted (tools/prep62.py): the candlesticks, the tissues, the belt; and (tools/prep63.py) the challot, their cover, the cup, the wine, the
   salt, the salad and the urn. Still drawn: the cloth, the urn's water and its red light, the shelf and dish by the door, the switch, the phone.
   Halachah: Peninei Halacha, Shabbat: 2:4 and 2:5 (washing and clothes), 4:2 to 4:4 and 4:7 (candles), 5:11 and 5:14 (davening), 6:2, 6:5, 6:7 and 6:8
   (Kiddush), 7:3 (two loaves, the lower cut at night), 13:11 (paper), 17:9 (the fridge), 21:5 (nothing carried, not even in a pocket), 21:15 (the
   key as the belt's buckle), 23:4 (the phone), and Berakhot 3:5, in Hebrew (salt on the bread). Sam: there is no eruv in our neighbourhood.
   Sam, 1 January 2027: "Yes but I want the bathroom light on" (it is left on, so that I can use the bathroom, and the lamp I don't want on is switched off; what
   I forget, I don't touch); the urn, "Because I can't boil water on Shabbat, that falls under cooking"; and a dvar Torah at the table: "Yes" (fridayDvar).
   Shalom Aleichem: not found in the English edition; Sam said yes to it. The Hebrew of Kiddush is Sefaria's Siddur Ashkenaz (shabbat-0-words.js) */
YEAR.shab={n:'Friday, and Shabbat comes in',s:'Getting ready, candles and Kiddush',b:'Shulchan Aruch',src:'Orach Chaim 250 to 274',c:'#7a4a2c',own:1,p:[],go:shabbatF};
Object.assign(SAY,{
 nerot:{n:'Lighting the Shabbat candles',he:'הדלקת נרות',en:'With my eyes covered',ph:[B1,K1,['לְהַדְלִיק נֵר שֶׁל שַׁבָּת','lehadlik ner shel Shabbat','to light the Shabbat light.']]},
 kiddush:{n:'Kiddush for Friday night',he:'קידוש',en:'Over a full cup',part:['How the world was finished.','The bracha on the wine.','The bracha on the day.'],ph:[
  [SHW.kid[0],'Yom hashishi. Vaychulu hashamayim veha’aretz vechol tzeva’am','The sixth day. The heavens and the earth were finished, and all that fills them.'],
  [SHW.kid[1],'Vaychal Elohim bayom hashevi’i melachto asher asah','On the seventh day God finished the work He had done,'],
  [SHW.kid[2],'vayishbot bayom hashevi’i mikol melachto asher asah','and on the seventh day He rested from all His work.'],
  [SHW.kid[3],'Vayevarech Elohim et yom hashevi’i vaykadesh oto','God blessed the seventh day and made it holy,'],
  [SHW.kid[4],'ki vo shavat mikol melachto asher bara Elohim la’asot','because on it He rested from all the work of creating.'],
  B1,[SHW.hav[3],'borei peri hagafen','who creates the fruit of the vine.'],
  B1,[SHW.kid[5],'asher kideshanu bemitzvotav veratzah vanu','who made us holy with His mitzvot and delighted in us,'],
  [SHW.kid[6],'veShabbat kodsho be’ahavah uveratzon hinchilanu, zikaron lema’aseh vereshit','and in love gave us His holy Shabbat, to remember the making of the world.'],
  [SHW.kid[7],'Ki hu yom techilah lemikra’ei kodesh, zecher litzi’at Mitzrayim','It is the first of the holy days, and reminds us of leaving Egypt.'],
  [SHW.kid[8],'Ki vanu vacharta ve’otanu kidashta mikol ha’amim','You chose us and made us holy among all peoples,'],
  [SHW.kid[9],'veShabbat kodshecha be’ahavah uveratzon hinchaltanu','and in love You gave us Your holy Shabbat.'],
  [SHW.kid[10],'Baruch atah Hashem, mekadesh haShabbat','Blessed are You, Hashem, who makes Shabbat holy.']]}});
/* Retzei, the paragraph added to Birkat Hamazon on Shabbat. The Hebrew is Sefaria's Siddur Ashkenaz, Birkat HaMazon */
SAY.retzei={n:'Retzei',he:'רצה',en:'Added to Birkat Hamazon on Shabbat',ph:[
 ['רְצֵה וְהַחֲלִיצֵנוּ ה׳ אֱלֹהֵינוּ בְּמִצְוֹתֶיךָ','Retzei vehachalitzenu Hashem Eloheinu bemitzvotecha','Be pleased, Hashem our God, to strengthen us through Your mitzvot,'],
 ['וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה','uvemitzvat yom hashevi’i, haShabbat hagadol vehakadosh hazeh','and through the mitzvah of the seventh day, this great and holy Shabbat.'],
 ['כִּי יוֹם זֶה גָּדוֹל וְקָדוֹשׁ הוּא לְפָנֶיךָ, לִשְׁבָּת בּוֹ וְלָנוּחַ בּוֹ בְּאַהֲבָה כְּמִצְוַת רְצוֹנֶךָ','Ki yom zeh gadol vekadosh hu lefanecha, lishbot bo velanuach bo be’ahavah kemitzvat retzonecha','This day is great and holy before You, for stopping work and resting on it in love, as You have willed.'],
 ['וּבִרְצוֹנְךָ הָנִיחַ לָנוּ ה׳ אֱלֹהֵינוּ, שֶׁלֹּא תְהֵא צָרָה וְיָגוֹן וַאֲנָחָה בְּיוֹם מְנוּחָתֵנוּ','Uvirtzoncha haniach lanu Hashem Eloheinu, shelo tehei tzarah veyagon va’anachah beyom menuchatenu','By Your will, Hashem our God, give us rest, so that there is no trouble, grief or sighing on our day of rest.']]};
Object.assign(PAGES,{kiddush:[5,2,7],retzei:[1,1,1,1]});
/* candle lighting, in minutes of the day. Everything before it is mine to spend.
   The time has one source: S.t is now, LIGHTF is candle lighting, and what is left is one minus the other. The clock at the top, the room's
   line and every caption are written from those two, so they cannot disagree. (They did: clock() takes no time, so clock(LIGHTF) gave the time now) */
const LIGHTF=1090,HM=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),MINS=n=>n===1?'1 minute':n+' minutes',
 /* where each thing is in its room's picture (the rooms are 800 high), how long it takes, and whether Shabbat needs it */
 JOBSF={bedlamp:['bed',[196,346,128,112],'My bedside lamp',1,1],fridge:['kit',[86,385,118,370],'The fridge',3,1],hot:['kit',[470,392,92,100],'The hot plate',2,1],urn:['kit',[380,380,90,106],'The urn',3,1],lamp:['bath',[2,250,96,96],'The light switch',1,1],paper:['bath',[386,452,84,88],'The paper',4,1],shower:['bath',[30,352,110,170],'The towel',14,1],
  clothes:['bed',[672,236,128,350],'The cupboard',8,1],phone:['bed',[470,430,100,100],'My phone, on the bed',2,1],table:['living',[456,430,116,160],'The table',10,1],
  door:['living',[962,280,180,350],'The front door',4,1],path:['living',[958,348,70,86],'The switch for the light outside',1,1],tv:['living',[792,392,168,104],'The television',1,1],books:['living',[318,196,112,236],'The bookshelf',12,0]},
 ROOMF={kit:'The kitchen',bath:'The bathroom',bed:'My bedroom',living:'The front room'};
/* there is no eruv, so nothing goes out with me in a pocket or a hand (Shabbat 21:5) */
const POCKET={key:'My house key',tissue:'A tissue',coins:'Some coins',phone:'My phone'},
 inPocket=a=>a.map(k=>POCKET[k].replace(/^(My|A|Some)/,m=>m.toLowerCase())).join(' and '),
 KEYWHY={pocket:'A key in my pocket is carried, and there’s no eruv here.',hang:'Hanging there, the key is only something I’m taking with me. It has to be the buckle that holds the belt closed.'},
 INKF='stroke="#4a3018" stroke-width="1.400" stroke-linejoin="round" stroke-linecap="round"',
 /* drawn things are dimmed at night to sit in the night paintings; the cloth is kept from covering the chair in front of the table */
 DEFSF='<defs><filter id="ntf"><feColorMatrix type="matrix" values=".58 0 0 0 0 0 .58 0 0 0 0 0 .74 0 0 0 0 0 1 0"/></filter><clipPath id="tcl"><path clip-rule="evenodd" d="M0 0H1200V800H0Z M645 570V500Q646 490 660 488L732 486Q744 487 745 498V570Z"/></clipPath><clipPath id="tvc"><rect x="801" y="401" width="165" height="85"/></clipPath></defs>',
 /* the television, on: a picture that keeps changing, and its light on the wall. The sound follows it (sounds-and-icons.js) */
 TVON=`<g id="tvon"><circle class="gl7" cx="883" cy="444" r="120" fill="#bfe0ff" opacity=".5"/><g clip-path="url(#tvc)"><rect x="801" y="401" width="165" height="85" fill="#9cc7e6"><animate attributeName="fill" values="#9cc7e6;#f0cf8e;#86b596;#e09a80;#9cc7e6" dur="8s" repeatCount="indefinite"/></rect><circle cx="930" cy="424" r="11" fill="#fff6cf"><animate attributeName="cx" values="930;840;930" dur="11s" repeatCount="indefinite"/></circle><path d="M801 486v-28q28 -20 56 -6t52 -12t57 6v40z" fill="#3f7a5c"><animate attributeName="fill" values="#3f7a5c;#7a5c3f;#3f5c7a;#3f7a5c" dur="6s" repeatCount="indefinite"/></path><path d="M801 486v-12q40 -14 82 -2t83 -6v20z" fill="#2c5a48" opacity=".8"><animate attributeName="opacity" values=".8;.3;.8" dur="3.1s" repeatCount="indefinite"/></path></g></g>`,
 /* where the painted things stand: the middle of the foot, and how wide. The urn's glass is measured on its painting: top and bottom with the lid on and off, left, width */
 /* how wide a thing is there: src/items/sizes.js says how tall */
 wideF=(room,n,x,y)=>tallAt(room,n,x,y)*META[n][0]/META[n][1],whereF=(room,n,x,y)=>[x,y,wideF(room,n,x,y)],
 URNG=[[100,200],[41,141],109,8],
 THINGF={key:()=>pic('o_keys',-6,-13,12,12.5),tissue:()=>'<path d="M-6 0l1.500 -9 4.500 2.500 4.500 -2.500 1.500 9z" fill="#fff"/>',coins:()=>'<circle cx="-2.500" cy="-3.500" r="3.500" fill="#d8b04a"/><circle cx="3" cy="-3" r="3.500" fill="#c9c9c9"/>',phone:()=>'<rect x="-4" y="-14" width="8" height="14" rx="1.500" fill="#2b2f3a"/>'};
/* the front door with its shelf, where the week of Yom Tov ends too (yom-tov-kitchen.js) */
const atDoor=(x='',n='')=>{const Wd=ROOMS.living[1];easel(Wd,800,Wd/2,roomPic('living',n)+`<path d="M944 372h86l-5 8h-76z" fill="#b8874f" ${INKF}/><path d="M953 380l4 13M1020 380l-4 13" fill="none" ${INKF}/>`+x);Z=[985,420,430];shulFit();$('#clk').textContent=clock()};
/* money or a phone found in a pocket is muktzeh: it's shaken out, not lifted out (Shabbat 23:5). A tissue may be taken out by hand */
const MUKF=a=>a.filter(k=>k==='coins'||k==='phone'),
 onFloor=a=>a.map((k,i)=>`<g transform="translate(${990+i*30} 622) scale(1.5)" stroke="#3a3530" stroke-width="1.200">${THINGF[k]()}</g>`).join('');
/* ---- a dvar Torah at the Friday night table ----
   I choose from what I have read on my shelf (the learnt_ list, bookshelf.js). Each piece is the page's own words: the Hebrew, our English, and where it is written.
   If I have read nothing, I can read one short piece in the afternoon, or my guest shares it. Nobody says how it went */
const SHABDV={angels:{t:'Two angels on Friday night',q:'Who walks home with us on Friday night?',ref:'Shabbat 119b',
  he:'שְׁנֵי מַלְאֲכֵי הַשָּׁרֵת מְלַוִּין לוֹ לְאָדָם בְּעֶרֶב שַׁבָּת מִבֵּית הַכְּנֶסֶת לְבֵיתוֹ',en:'“Two ministering angels walk a person home from shul on Friday night.”',
  say:'If a lamp is lit and the table is laid, the good angel says, “May it be like this next Shabbat too.”'}},
 /* which page of a topic has its quotation, where it isn't the first one that has any */
 DVPG={say:1},
 dvOf=k=>{if(SHABDV[k])return SHABDV[k];const t=TOPIC(k);if(!t)return null;const d=DV[k]||{},p=DVPG[k]!=null?t.p[DVPG[k]]:t.p.find(p=>p.he||p.qt&&p.qt.length);
  if(k==='thanks')return{t:t.t,q:d.q,ref:'Rabbi Sacks, “The Power of Gratitude”, Essays in Ethics',en:t.p[0].t[1]};
  if(!p)return null;
  /* where it is written: a verse says so itself (Devarim 6:9), and the other books are named before the place */
  const at=p.he&&/\(([^)]*\d)\)$/.exec(p.en),nm={avot:'Pirkei Avot ',teh:'Tehillim '}[t.b.id],c=p.he?[p.he,'“'+p.en.replace(/ \([^)]*\)$/,'')+'”']:p.qt[0];
  return{t:k==='say'?'When a job is too big':t.t,q:d.q,he:c[0],en:c[1],ref:at?at[1]:k==='say'?'Rabbi Tarfon, Pirkei Avot 2:16':p.he?(nm||'')+t.src:c[2]&&/\d/.test(c[2])?(t.b.id==='mb'?'Shulchan Aruch, Orach Chaim '+c[2].replace(/^.*Chaim /,''):c[2]):t.src,say:(k==='kel'||k==='order')&&vh>=620?d.say:'',take:d.take}},
 /* the page, with what I open with above it */
 shabPage=(k,b,o={})=>new Promise(f=>{const d=dvOf(k);cap(vh<620?'':o.c||'');panel(`<div class="page pg7" style="--c:#7a4a2c"><small>${d.ref}</small><h3>${d.q||d.t}</h3>${d.he?`<p class="he">${d.he}</p>`:''}<p class="tr">${d.en}</p>${d.say?`<p>${d.say}</p>`:''}</div><div class="list" style="margin-top:10px"><button class="btn" data-n>${b}</button></div>`,0);document.body.className='pan sh';shulFit&&shulFit();on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f()})});
/* the pieces I have read lie on the table as little books, and my friend is across from me: I tap a book to share it, or my friend to hear one. T9 draws the table */
async function fridayDvar(gone,o,pal,T9){const ks=[...(o.read?[o.read]:[]),...learnt().filter(k=>dvOf(k)).slice(-4)].slice(0,4);
 T9(mDrawn('hear',`Ask ${pal} to share`,640,880,200,370,'')+ks.map((k,i)=>mDrawn(k,dvOf(k).t,[300,600][i%2],[1218,1398][i>>1],250,168,bookArt([175,475][i%2],[1050,1230][i>>1],250,160,['#7a2f3e','#2f5d50','#3d5a80','#7a5a2c'][i],dvOf(k).t))).join(''),ks.length?[60,560,780,ks.length>2?870:690]:undefined);
 const k=await pickOne('Before we sing, we share some Torah.',ks.length?`I share something I’ve read, or ask ${pal}.`:`${pal} read something this week.`,[]);if(gone())return;
 if(k==='hear'){await shabPage('angels','Thank you');if(gone())return;o.dv=`${pal} shared a dvar Torah from Shabbat 119b.`;return}
 const d=dvOf(k);await shabPage(k,d.take?'What do I take from it?':'Share it',{c:'I tell it in a few words.'});if(gone())return;
 if(d.take){const t=await pickOne('What do I take from it?','',d.take.map((q,i)=>[i,q]));if(gone())return;await okay('“'+d.take[t]+'”','',`Thank ${pal} for listening`);if(gone())return}
 o.dv=`I shared a dvar Torah from ${k==='thanks'?'an essay by Rabbi Sacks':d.ref.replace('Rabbi Tarfon, ','')}.`}
Object.assign(A,{/* a television in the room: voices with no words, kept low */
 telly(){for(let i=0;i<6;i++)this.noise(320+Math.random()*520,.14+Math.random()*.2,.07,i*.26+Math.random()*.12,2.4,'bandpass',300+Math.random()*420);if(Math.random()<.4)this.tone(392+Math.random()*200,.5,.012,.3)}});
/* ---- my home in one piece, from the bedroom to the kitchen. Sam, 31 December: "In that level I love the panning" ----
   HX: where each room begins. HMID: where I stand to look at it */
const HX={bed:0,bath:800,living:1333,kit:2533},HMID={bed:400,bath:1066,living:1930,kit:3000},
 /* things drawn by hand, until they are painted: the hot plate, the list on the fridge, the clothes on their hangers, the pocket, the ledge in front of me, the books and the bentcher */
 INK9='stroke="#3a2417" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',
 /* the pot is the one in the painted fridge, and the key is the one in the painted belt */
 potArt=(x,y,w)=>{const k=w/192;return`<g transform="translate(${x-w/2} ${y-137*k}) scale(${k}) translate(-422 -752)"><clipPath id="pt9"><path transform="translate(400 660) scale(.52)" d="M95 235Q130 212 172 216Q176 178 205 176H260Q285 180 286 216Q345 222 372 250Q415 240 413 270Q405 300 364 306V405Q340 440 230 442Q115 440 92 405V306Q45 290 42 262Q50 240 95 250Z"/></clipPath><image href="${IMG.fr_open}" width="848" height="1264" clip-path="url(#pt9)"/></g>`},
 plateArt=(x,y,w,on)=>`<ellipse cx="${x}" cy="${y}" rx="${w*.5}" ry="${w*.05}" fill="#3a2010" opacity=".3"/><path d="M${x-w*.42} ${y-w*.2}H${x+w*.42}L${x+w*.5} ${y-w*.06}H${x-w*.5}Z" fill="${on?'#b98a74':'#aeb4ba'}" ${INKF}/><path d="M${x-w*.5} ${y-w*.06}H${x+w*.5}V${y}H${x-w*.5}Z" fill="#3c404a" ${INKF}/><circle cx="${x+w*.4}" cy="${y-w*.03}" r="${w*.035}" fill="${on?'#ff3b2f':'#6b2a2a'}"/>${on?`<circle cx="${x+w*.4}" cy="${y-w*.03}" r="${w*.09}" fill="#ff3b2f" opacity=".35"/>`:''}`,
 keyArt=(x,y,w)=>{const k=w/140;return`<g transform="translate(${x-w/2} ${y-33*k}) scale(${k}) translate(-207 -166)"><clipPath id="ky9"><path d="M206 199A33.500 33.500 0 1 1 266 180L346 186V204L322 212L280 217L266 217A33.500 33.500 0 0 1 206 199Z"/></clipPath><image href="${IMG.sh_belt}" width="520" height="241" clip-path="url(#ky9)"/></g>`},
 /* below a shelf or a desk, its panels or drawers, so that the foot of a tall phone isn't a plain strip */
 front9=(y,knob)=>[-3,-2,-1,0,1,2,3].map(i=>`<rect x="${i*300+165}" y="${y}" width="270" height="420" rx="10" fill="#00000012" ${INK7s}/>${knob?`<circle cx="${i*300+300}" cy="${y+44}" r="10" fill="#e8c25a" ${INK7s}/>`:''}`).join(''),
 ledge9=(y,c='#b98957')=>`<path d="M-3000 ${y}H4200V${y+22}H-3000Z" fill="#d3a268" ${INK9}/><path d="M-3000 ${y+22}H4200V${y+1600}H-3000Z" fill="${c}" ${INK9}/>${[70,135,210].map(d=>`<path d="M-3000 ${y+d}H4200" stroke="#3a2417" stroke-width="2" opacity=".16"/>`).join('')}`,
 /* a folded cloth; with stripes it is the cover for the challot */
 foldArt=(x,y,w,st)=>`<g transform="translate(${x} ${y}) scale(${w/80})"><ellipse cy="-1" rx="38" ry="5" fill="#3a2010" opacity=".3"/><path d="M-36 -24Q0 -32 36 -24L38 -3Q0 4 -38 -3Z" fill="#fffdf6" stroke="#3a2417" stroke-width="2"/><path d="M-36 -24Q0 -32 36 -24Q40 -16 34 -14Q0 -22 -34 -14Q-40 -18 -36 -24Z" fill="#f1ece0" stroke="#3a2417" stroke-width="1.600"/>${st?'<path d="M-36 -9Q0 -14 36 -9M-37 -5Q0 -9 37 -5" fill="none" stroke="#7f93b8" stroke-width="2.600"/><path d="M-37 -2v6M-28 0v5M-18 1v5M-8 1v5M2 1v5M12 1v5M22 0v5M32 -1v5" stroke="#8a7d64" stroke-width="1.500"/>':'<path d="M-36 -8Q0 -14 36 -8" fill="none" stroke="#b9ad98" stroke-width="1.600"/>'}</g>`,
 tissueArt=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-44 0L-34 -46L-14 -34L4 -62L20 -36L40 -48L46 0Z" fill="#fff" ${INK9}/><path d="M-14 -34L-8 -4M20 -36L14 -4" fill="none" stroke="#b9b2a4" stroke-width="2"/></g>`,
 coinsArt=(x,y)=>`<g transform="translate(${x} ${y})" ${INK9}><circle cx="-22" cy="-16" r="21" fill="#d8b04a"/><circle cx="-22" cy="-16" r="14" fill="none" stroke="#a8812c" stroke-width="2"/><circle cx="16" cy="-14" r="18" fill="#cfd3d6"/><circle cx="16" cy="-14" r="11" fill="none" stroke="#8f979c" stroke-width="2"/><circle cx="2" cy="-38" r="15" fill="#c98a4e"/></g>`,
 /* my Shabbat clothes and a weekday top, on their hangers. The hook is at x,y */
 GARM={p:['#7a2f52','The plum dress',1],t:['#1f6f6c','The teal dress',1],r:['#d8705c','The coral dress',1],'':['#fbf8ee','The white shirt'],g:['#b7cdec','The blue shirt'],wk:['#8d939a','What I wear in the week']},
 garment9=(k,x,y,s=1)=>{const[c,,dress]=GARM[k];return`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q9 -13 0 -15q-9 0 -7 8M0 0V12L-44 34H44L0 12" fill="none" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${dress
  ?`<path d="M-20 22Q0 40 20 22L46 34L58 92L38 98L32 74L30 128Q56 200 64 282Q0 300 -64 282Q-56 200 -30 128L-32 74L-38 98L-58 92L-46 34Z" fill="${c}" ${INK9}/><path d="M-30 128Q0 138 30 128M-16 142Q-22 210 -28 284M4 142Q6 210 4 290M20 140Q34 210 36 284" fill="none" stroke="#00000045" stroke-width="3" stroke-linecap="round"/>`
  :k==='wk'?`<path d="M-20 22Q0 42 20 22L50 34L74 176L52 182L42 96V204H-42V96L-52 182L-74 176L-50 34Z" fill="${c}" ${INK9}/><path d="M-42 192H42M-20 22Q0 50 20 22" fill="none" stroke="#00000050" stroke-width="3"/>`
  :`<path d="M-18 20L0 34L18 20L50 34L72 170L52 176L42 96V200Q0 210 -42 200V96L-52 176L-72 170L-50 34Z" fill="${c}" ${INK9}/><path d="M-18 20L-22 42L0 34L22 42L18 20M0 34V204" fill="none" stroke="#3a2417" stroke-width="2.500"/><g fill="#8a7d64"><circle cx="5" cy="62" r="2.500"/><circle cx="5" cy="92" r="2.500"/><circle cx="5" cy="122" r="2.500"/><circle cx="5" cy="152" r="2.500"/></g>`}</g>`},
 /* a word or two on something, in lines of about n letters */
 lines9=(t,x,y,z,n,c)=>{const l=[''];t.split(' ').forEach(w=>{if((l.at(-1)+' '+w).length>n&&l.at(-1))l.push(w);else l[l.length-1]=(l.at(-1)+' '+w).trim()});return l.map((q,i)=>`<text x="${x}" y="${y+(i-(l.length-1)/2)*z*1.14}" text-anchor="middle" dominant-baseline="middle" font-size="${z}" font-weight="700" fill="${c}">${q}</text>`).join('')},
 bookArt=(x,y,w,h,c,t)=>`<g transform="translate(${x} ${y})"><ellipse cx="${w/2+4}" cy="${h+3}" rx="${w/2}" ry="7" fill="#3a2010" opacity=".3"/><path d="M6 8H${w+6}V${h+4}H6Z" fill="#f3ead2" ${INK9}/><path d="M0 0H${w}V${h}H0Z" fill="${c}" ${INK9}/><path d="M12 0V${h}" stroke="#00000055" stroke-width="4"/><path d="M22 10H${w-10}V${h-10}H22Z" fill="none" stroke="#e5c677" stroke-width="2.500"/>${lines9(t,w/2+6,h/2+2,30,w<200?7:11,'#fdf3d4')}</g>`,
 /* a bentcher, open at a song */
 pageArt=(x,y,w,h,t,on)=>`<g transform="translate(${x} ${y})"><ellipse cx="${w/2}" cy="${h+2}" rx="${w*.5}" ry="7" fill="#3a2010" opacity=".3"/><path d="M0 8Q${w*.25} -6 ${w/2} 8Q${w*.75} -6 ${w} 8V${h}Q${w*.75} ${h-14} ${w/2} ${h}Q${w*.25} ${h-14} 0 ${h}Z" fill="${on?'#fff3c4':'#fffaf0'}" ${INK9}/><path d="M${w/2} 8V${h}" stroke="#b9ad98" stroke-width="3"/>${lines9(t,w/2,h*.34,30,15,'#2a1c22')}${[.62,.72,.82].map(q=>`<path d="M${w*.1} ${h*q}H${w*.42}M${w*.58} ${h*q}H${w*.9}" stroke="#8a7d64" stroke-width="3"/>`).join('')}</g>`;
/* Lecha Dodi: the chorus and three of its nine verses. The Hebrew is Sefaria's Siddur Ashkenaz, Kabbalat Shabbat */
const DODI9=[['לְכָה דוֹדִי לִקְרַאת כַּלָּה, פְּנֵי שַׁבָּת נְקַבְּלָה','Lecha dodi likrat kallah, penei Shabbat nekabelah','Come, my beloved, to meet the bride. Let us welcome Shabbat.'],
 ['לִקְרַאת שַׁבָּת לְכוּ וְנֵלְכָה, כִּי הִיא מְקוֹר הַבְּרָכָה','Likrat Shabbat lechu venelchah, ki hi mekor haberachah','Come, let us go to meet Shabbat, for she is the source of blessing.'],
 ['הִתְעוֹרְרִי הִתְעוֹרְרִי, כִּי בָא אוֹרֵךְ קוּמִי אוֹרִי','Hitoreri hitoreri, ki va orech kumi ori','Wake up, wake up, for your light has come. Rise and shine.'],
 ['בּוֹאִי בְשָׁלוֹם עֲטֶרֶת בַּעְלָהּ, גַּם בְּשִׂמְחָה וּבְצָהֳלָה','Bo’i veshalom ateret ba’alah, gam besimchah uvetzaholah','The last verse. Come in peace, crown of her husband, with gladness and joy.']],
 /* what I sang, sung: a few notes */
 hum9=a=>a.forEach((n,i)=>A.tone(n,.42,.06,i*.3,'triangle'));

/* ----- Rachel's own prayer at her candles. Sam, 1 January 2027: "she gets to choose different things that she asks for, or there's an open box that she types in."
   "Many women pray after lighting": Peninei Halacha, Shabbat 4:1. The bracha has brought Shabbat in for her, so she says her own words, and nothing is written down.
   dawn_prayer keeps what she asked for, and it comes back once, the next Friday. Her own words are never in the caption, because the testers' button sends the caption.
   dawn_herPrayer is true once she has prayed in her own words. Her badge looks at it (badges.js) ----- */
const ASKW={fam:['My mother and father','my mother and father'],ill:['A friend who isn’t well','a friend who isn’t well'],home:['My home','peace in my home'],isr:['Israel','peace in Israel'],work:['My work','my work this week']},
 askLine=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1),
 PRK=()=>S.who==='w'?'prayer':'prayer_m',/* each of them has a place of their own, and never sees the other's words */
 lastAsk=()=>{const p=LS.get(PRK(),null);return p&&Array.isArray(p.ask)?{ask:p.ask.filter(k=>ASKW[k]),own:typeof p.own==='string'?p.own.slice(0,120):''}:null},
 /* what each round picture shows, on a circle 120 across with its middle at 0,0 */
 ASKP={fam:()=>'<rect x="-62" y="-62" width="124" height="124" fill="#8a5a34"/><rect x="-46" y="-44" width="92" height="88" fill="#dfe7e4"/><svg x="-46" y="-44" width="92" height="88" viewBox="0 0 92 88">'+(S.who==='w'?pic('sv_mumr',-2,8,62,62*422/228)+pic('sv_dadr',38,2,55,55*422/196):pic('sv_mumd',-6,8,66,66*422/257)+pic('sv_dadd',34,2,70,70*422/297))+'</svg><rect x="-46" y="-44" width="92" height="88" fill="none" stroke="#5a3a20" stroke-width="3"/>',
  ill:()=>'<rect x="-62" y="-62" width="124" height="90" fill="#e8dcc4"/><rect x="-62" y="26" width="124" height="40" fill="#b98a5a"/><ellipse cx="0" cy="36" rx="36" ry="6" fill="#3a2417" opacity=".3"/>'+pic('ml_soup',-42,-36,84,84*220/254)+'<path d="M-12 -44q-7 -7 0 -13M4 -44q-7 -7 0 -13" stroke="#fff" stroke-width="3" fill="none"/>',
  home:()=>pic('street',-104,-76,208,156),
  isr:()=>'<rect x="-62" y="-62" width="124" height="124" fill="#f6d9a4"/><circle cx="26" cy="-26" r="13" fill="#fff3c4"/><path d="M-62 8L-30 -8L4 4L40 -10L62 2V62H-62Z" fill="#a9ad74"/><g fill="#e6cfa0" stroke="#3a2417" stroke-width="2"><path d="M-62 62V16h9v-8h9v8h9v-8h9v8h8V-20h5v-7h8v7h6v-7h8v7h5V16h9v-8h9v8h9v-8h9v8h9V62Z"/><path d="M-9 62V38a11 11 0 0 1 22 0V62Z" fill="#7a5a3a"/></g><path d="M-52 34h16M-44 46h20M24 34h18M32 46h20M-10 -6h10M0 6h10" stroke="#b89a68" stroke-width="2"/>',
  work:()=>'<rect x="-62" y="-62" width="124" height="90" fill="#cfdde0"/><rect x="-62" y="26" width="124" height="40" fill="#a9713f"/><ellipse cx="0" cy="38" rx="40" ry="6" fill="#3a2417" opacity=".3"/>'+pic('o_bag',-44,-28,88,88*179/240),
  own:()=>'<rect x="-62" y="-62" width="124" height="124" fill="#39508c"/><path d="M-36 -32H36Q44 -32 44 -24V12Q44 20 36 20H-4L-20 36V20H-36Q-44 20 -44 12V-24Q-44 -32 -36 -32Z" fill="#fffdf6" stroke="#3a2417" stroke-width="2.500"/><path d="M-28 -17H28M-28 -5H28M-28 7H8" stroke="#8a7d64" stroke-width="4" stroke-linecap="round"/>'};
document.head.insertAdjacentHTML('beforeend',`<style>#pry{position:absolute;left:10px;right:10px;top:calc(64px + env(safe-area-inset-top,0px));z-index:6;max-width:420px;margin:auto;background:var(--panel);border-radius:22px;padding:14px;display:grid;gap:10px;box-shadow:0 14px 50px #000a}#pry p{margin:0;font-size:16px;line-height:1.35;color:var(--ink)}
#pry textarea{width:100%;height:96px;resize:none;border-radius:14px;border:2px solid #0000;padding:9px 11px;background:#fff6e2;color:#2a2050;font:16px/1.35 Lexend,system-ui,sans-serif;user-select:text;-webkit-user-select:text}#pry textarea:focus{border-color:var(--gold);outline:none}#pry div{display:grid;grid-template-columns:1fr 1fr;gap:8px}</style>`);
/* my own words, in a box I type in. It lies over the scene, near the top so that the phone's keyboard doesn't cover it */
const ownWords=was=>kept(()=>new Promise(f=>{$('#panel').innerHTML='';cap('');document.querySelector('#pry')?.remove();$('#shul').insertAdjacentHTML('beforeend',`<div id="pry"><p>I ask, in my own words:</p><textarea maxlength="120" aria-label="My own prayer" autocomplete="off" spellcheck="false">${esc8(was||'')}</textarea><p style="font-size:13px;color:var(--soft)">This stays on my phone.</p><div><button class="btn alt" data-no>Not now</button><button class="btn" data-yes>Say it</button></div></div>`);
 const b=$('#pry'),t=b.querySelector('textarea');['pointerdown','click','keydown','touchstart'].forEach(e=>b.addEventListener(e,z=>z.stopPropagation()));
 const end=v=>{A.tick();b.remove();f(v)};b.querySelector('[data-no]').onclick=()=>end(was||'');b.querySelector('[data-yes]').onclick=()=>end(t.value.replace(/\s+/g,' ').trim());t.focus({preventScroll:true})}));
async function herPrayer(gone,back,o){let ask=[],own='',q;const K=[...Object.keys(ASKW),'own'],P=[[418,596],[560,596],[702,596],[418,742],[560,742],[702,742]],
  draw=old=>{const on=k=>k==='own'?own:ask.includes(k);box7(1200,800,back()+`<defs><linearGradient id="pgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a45" stop-opacity="0"/><stop offset=".3" stop-color="#141a45" stop-opacity=".9"/><stop offset="1" stop-color="#141a45"/></linearGradient><clipPath id="pcc"><circle r="58"/></clipPath></defs><rect x="-1500" y="440" width="4200" height="400" fill="url(#pgr)"/><rect x="-1500" y="836" width="4200" height="2000" fill="#141a45"/>`
   +(old?old.own?`<path d="M360 560H760Q782 560 782 582V770Q782 792 760 792H480L440 830V792H360Q338 792 338 770V582Q338 560 360 560Z" fill="#fffdf6" ${INKF}/>${lines9(esc8(old.own).replace(/(\S{18})(?=\S)/g,'$1 '),560,676,34,19,'#3a2417')}`:'':K.map((k,i)=>`<g transform="translate(${P[i]})"><g clip-path="url(#pcc)">${ASKP[k]()}</g><circle r="58" fill="none" stroke="${on(k)?'#ffc75e':'#fff6e2'}" stroke-width="${on(k)?8:3}"/></g>`+TP(k,P[i][0]-62,P[i][1]-62,124,124,(k==='own'?'In my own words':ASKW[k][0])+(on(k)?'. I asked for this':''))).join('')+TP('see',632,376,80,116,'My candles. Look at the lights')),[338,236,444,606])};
 const was=lastAsk();LS.set(PRK(),null);
 if(was&&(was.ask.length||was.own)){draw(was);const l=askLine(was.ask.map(k=>ASKW[k][1]));q=await pickOne(l?`Last week I asked for ${l}.`:'Last week I asked for this.',l&&was.own?'And for this.':'',[['again','I ask again'],['else','Something else']]);if(gone())return;
  if(q==='again'){ask=was.ask;own=was.own}}
 const keep=()=>LS.set(PRK(),ask.length||own?{w:new Date().toISOString().slice(0,10),ask,own}:null);keep();
 let c=ask.length||own?'I ask for it again.':S.who==='w'?'I keep my eyes covered, and ask for what I need.':'I stand at my candles, and ask for what I need.',sub='I can ask for anything, or say nothing and look at my candles.';
 for(;;){draw();q=await pickOne(c,sub,[]);if(gone())return;sub='When I’m ready, I look at my candles.';if(q==='see')break;
  if(q==='own'){const v=await ownWords(own);if(gone())return;own=v.slice(0,120);if(own&&S.who==='w')LS.set('herPrayer',true);c=own?'I say it in my own words.':''}
  else if(ask.includes(q)){ask=ask.filter(k=>k!==q);c=''}else{ask=[...ask,q];c=`I ask for ${ASKW[q][1]}.`;A.tone(520,.5,.05);A.tone(780,.6,.03,.15)}
  keep()}
 o.asked=ask.length||own?'asked':'quiet'}

let CHALF,WINEF,CUPF,SALTF,SALADF,URNW;
/* use: {o, go} lends this home to another chapter, as Friday left it (shabbat-day.js). o says what is on, off, laid or put away, and go(H) gets the rooms to walk
   through, the front door, my table and what I do at it. Nothing of Friday is played */
function shabbatF(use){[CHALF,WINEF,CUPF,SALTF,SALADF,URNW]=[whereF('living','sh_challot',523,499),whereF('living','sh_wine',476,480),whereF('living','sh_kcup',592,500),whereF('living','sh_salt',622,501),whereF('living','sh_salad',646,502),wideF('kit','sh_urn',444,474)];
const my=use?run:++run,gone=()=>my!==run;(async()=>{const o=use?use.o:{tab:[]},noTv=sold('tv')&&(o.tv=1),W=S.who==='w',pal=W?'Noa':'Ezra',hs=W?'her':'him',palK=W?'noa1':'ez2';let q,night=false;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  left=()=>LIGHTF-S.t,tick=m=>{if(when!=='day')return;S.t=Math.min(LIGHTF,S.t+m);$('#clk').textContent=clock()},
  /* o.pow: null, the power stays on tonight; 0, it will go off; 1, it is off; 2, it is back. lit9: is a thing that runs on electricity on now? */
  lit9=k=>o[k]&&o.pow!==1,lamp9=(x,y,r=230)=>o.pow===0||o.pow===2?`<g pointer-events="none"><circle class="gl7" cx="${x}" cy="${y}" r="${r}" fill="#ffc75e" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="${r*.1}" ry="${r*.035}" fill="#fff3c0"/></g>`:'',
  /* with the power off it is dark away from the candles at x,y */
  dark9=(x,y,rad)=>o.pow===1?`<g pointer-events="none" data-dark="1"><defs><radialGradient id="dk9" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${rad}"><stop offset="0" stop-color="#05071c" stop-opacity="0"/><stop offset=".24" stop-color="#05071c" stop-opacity=".34"/><stop offset=".6" stop-color="#05071c" stop-opacity=".7"/><stop offset="1" stop-color="#05071c" stop-opacity=".76"/></radialGradient></defs><rect x="-4000" y="-3000" width="12000" height="8000" fill="url(#dk9)"/></g>`:'',
  dim=(n,s)=>n&&s?`<g filter="url(#ntf)">${s}</g>`:s,
  /* me, in the clothes I chose, and wearing the belt once it is on */
  me=(x,y,room,pose='stand')=>{const H=tallAt(room,S.who+'_stand',x,y,1);/* once I've changed, my Shabbat clothes are the painted ones */if(o.clothes&&pose==='stand'){const k=shabMe(),[w,h]=META[k],fw=H*w/h,s=k.includes('_shabs'),bw=fw*(W?s?.36:.37:.48);return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-fw/2,y-H,fw,H)}${o.bk===2?pic('sh_beltw',x+(s?fw*.085:0)-bw/2,y-H*(W?s?.585:.672:.588),bw,bw*128/520,'data-belt="1"'):''}`}let k=S.who+'_'+pose+(o.out||'');if(!IMG[k])k=S.who+'_stand'+(o.out||'');const [w,h]=META[k]||META[k.replace(o.out||'~','')]||META[S.who+'_stand'],fw=H*w/h,L=x-fw/2,T=y-H,bw=fw*(W?.36:.52);
   return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,L,T,fw,H)}${o.bk===2&&k.includes('_stand')?pic('sh_beltw',L+fw*(W?.585:.54)-bw/2,T+H*(W?.415:.44),bw,bw*128/520,'data-belt="1"'):''}`},
  /* ---- what each room shows now. Every picture is drawn from what I have done, so what I do stays done ---- */
  /* a painted thing, standing with the middle of its foot on x,y */
  prop=(k,x,y,w,a='')=>{const [pw,ph]=META[k],h=w*ph/pw;return pic(k,x-w/2,y-h,w,h,`data-p="${k.slice(3)}" ${a}`)},
  /* the table: the cloth, the challot on their board, their cover, the cup and the wine, the salt */
  tableOn=n=>{const T=o.tab||[],h=k=>T.includes(k);let s='',t='';
   if(h('cloth'))s+=`<g clip-path="url(#tcl)"><path d="M459 478A138 22.500 0 0 0 735 478L733 507Q700 524 665 520Q630 529 597 525Q560 530 528 521Q495 523 461 507Z" fill="#f1ece0" ${INKF}/><ellipse cx="597" cy="478" rx="138" ry="22.500" fill="#fffdf6" ${INKF}/><path d="M520 505q4 8 2 16M597 503v22M672 505q-3 8 -1 15" fill="none" stroke="#b9ad98" stroke-width="1.500"/></g>`;
   if(h('cup'))s+=prop('sh_wine',WINEF[0],WINEF[1],WINEF[2]);
   if(h('two'))s+=prop(o.cut?'sh_challot_cut':h('cover')?'sh_challot_cover':'sh_challot',CHALF[0],CHALF[1],CHALF[2]);
   if(h('cup'))t+=prop('sh_kcup',CUPF[0],CUPF[1],CUPF[2]);
   if(h('salt'))t+=prop('sh_salt',SALTF[0],SALTF[1],SALTF[2]);
   return dim(n,s)+(h('cloth')?pic('sh_vase'+n,578,448,44,32):'')+dim(n,t)},
  /* beside the front door: the shelf my Shabbat belt lies on, and the dish my pockets are emptied into */
  doorIn=n=>{const D=o.dish||[],k=o.bk||0;return dim(n,`<path d="M944 372h86l-5 8h-76z" fill="#b8874f" ${INKF}/><path d="M953 380l4 13M1020 380l-4 13" fill="none" ${INKF}/>${k<2?pic(k?'sh_belt':'sh_belt0',951,341,72,33.4):''}<ellipse cx="968" cy="497" rx="30" ry="5.500" fill="#cfd6dc" ${INKF}/>${D.filter(q=>q!=='key'||!k).map((q,i)=>`<g transform="translate(${949+i*13} 496)" stroke="#3a3530" stroke-width="1.200">${THINGF[q]()}</g>`).join('')}<path d="M938 497q30 10 60 0" fill="none" ${INKF}/>${onFloor(o.flr||[])}`)},
  /* the two candles on their tray. half: the first is lit and the second isn't yet */
  candles=()=>o.cand==null&&!o.tab.includes('cand')?'':(o.cand?'<circle class="gl7" cx="672" cy="420" r="210" fill="#ffc75e" opacity=".5"/>':'')+prop('sh_candles'+(o.cand||0),672,490,wideF('living','sh_candles1',672,490),`data-c="${o.cand||0}"`)+(o.half?`<clipPath id="hf9"><path d="M${o.half==='l'?622:672} 300h50v200h-50z"/></clipPath><g clip-path="url(#hf9)">${prop('sh_candles1',672,490,wideF('living','sh_candles1',672,490))}</g>`:''),
  /* the board of switches for the whole house, on the kitchen wall */
  board9=()=>`<g ${INKF}><path d="M298 390H376V438H298Z" fill="#eceae2"/><path d="M306 402H368V426H306Z" fill="#c9ccd0"/>${[0,1,2,3,4].map(i=>`<path d="M${310+i*12} 406h7v16h-7z" fill="${i?'#3c404a':'#a8433b'}"/>`).join('')}</g>`,
  living=n=>`<g pointer-events="none" ${INK7s}><rect x="980" y="372" width="27" height="37" rx="4" fill="#f3ead6"/><rect x="987" y="${o.path===0?379:390}" width="13" height="12" rx="2" fill="#c9a06a"/></g>`+(o.clr?pic('sh_tab'+n,620,412,82,80):'')+tableOn(n)+`<g id="drs">${doorIn(n)}</g>`+(o.cand!=null?`<rect width="1200" height="800" fill="#141a45" opacity="${o.cand?.34:.2}"/>`:'')+(o.tv||o.pow===1?'':TVON)+lamp9(602,282)
   +candles()+((o.brought||[]).includes('chick')?dim(n,prop('ml_chick',564,511,wideF('living','ml_chick',564,511))):'')+((o.brought||[]).includes('salad')?dim(n,prop(o.made?'se_salad':'sh_salad',SALADF[0],SALADF[1],SALADF[2])):'')+(o.guest?guest():''),
  guest=()=>whoAt('living',o.across||palK,812,744),
  /* the bathroom: the switch, the paper or the tissues, the drawer under the basin, and the mirror after a shower. Unlit, it is dark */
  bath=n=>{const p=o.pp||0;let s=`<g ${INKF}><rect x="32" y="284" width="20" height="30" rx="3" fill="#f3ead6"/><rect x="37.500" y="${o.lamp?290:300}" width="9" height="9" rx="1.500" fill="#d8ccb0"/></g>`;
   if(o.paper==='box')s+=pic('sh_noroll',408,474,40,52);
   if(p===1||p===2)s+=`<path d="M178 510h179v16h-179z" fill="#4a3018"/>${p===1?prop('sh_tissues',265,537,wideF('bath','sh_tissues',265,537)):''}<g ${INKF}><path d="M172 524h191v44h-191z" fill="#c99b62"/><circle cx="212" cy="546" r="3.500" fill="#b8903c"/><circle cx="322" cy="546" r="3.500" fill="#b8903c"/></g>`;
   if(o.paper==='box'||o.paper==='night'||p>1)s+=prop('sh_tissues',480,492,wideF('bath','sh_tissues',480,492));
   if(o.sheets)s+=`<g ${INKF} stroke-width="1.200" data-sheets="${o.sheets}">${[...Array(o.sheets)].map((_,i)=>`<path d="M464 ${490-i*3}l5 -7h24l5 7z" fill="#fff"/>`).join('')}</g>`;
   if(o.shower)s+='<path d="M214 376V250a55 52 0 0 1 110 0V376Z" fill="#fff" opacity=".6"/>';
   return dim(n,s)+(lit9('lamp')?'':`<rect width="533" height="800" fill="#10163c" opacity="${night?.72:.58}"/>${night?'<path d="M0 800V600L170 560H360L533 690V800Z" fill="#ffe9b0" opacity=".26"/>':''}<path d="M167 262h22l2 32h-26zM344 262h22l2 32h-26z" fill="#77746c"/>`)},
  /* the painted urn, with its water drawn in the glass up its front and its red light; run is the urn at the tap with its lid off */
  urn=(x,y,lvl,on,run)=>{const k=run?'sh_urn_open':'sh_urn',w=URNW,f=w/META.sh_urn[0],H=META[k][1]*f,[a,b]=run?URNG[1]:URNG[0],gy=y-H+a*f,gh=(b-a)*f,gx=x-w/2+URNG[2]*f,gw=URNG[3]*f;
   return prop(k,x,y,w)+`<rect ${run?`id="ul" data-y="${gy}" data-h="${gh}"`:''} x="${gx}" y="${gy+gh*(1-lvl)}" width="${gw}" height="${gh*lvl}" fill="#3f9be0" opacity=".8"/>${run?'':`<circle cx="${x+w*.42}" cy="${y-H*.17}" r="1.800" fill="${on?'#ff3b2f':'#6b2a2a'}" stroke="#4a3018" stroke-width=".600"/>`}`},
  kitOn=n=>{const u=o.us||0;return dim(n,(u===1?`<path id="us" d="M611 408v${476-META.sh_urn_open[1]*URNW/META.sh_urn[0]-406}" stroke="#5aa9de" stroke-width="4" stroke-linecap="round" opacity="0"/>${urn(606,476,0,0,1)}${prop('sh_urn_lid',566,478,URNW*.72)}`:urn(444,474,u?1:0,lit9('urn')))+(o.pow!=null?board9()+thingAt('kit','tb_torch',724,478):'')+plateArt(505,478,62,lit9('plate'))+(o.pot===1&&o.hand!=='chick'&&!(o.brought||[]).includes('chick')?potArt(504,472,44):'')
    /* my list for Friday, on the door of the fridge */
    +`<g transform="rotate(-3 132 330)"><path d="M112 300H153V366H112Z" fill="#fffdf2" ${INKF}/><path d="M119 313H146M119 323H142M119 333H146M119 343H138M119 353H144" stroke="#8a7d64" stroke-width="2"/><circle cx="132" cy="302" r="4" fill="#d8433b" ${INKF}/></g>`)
   +(n?lamp9(806,275):'')+(lit9('urn')?`<circle cx="${444+URNW*.42}" cy="${474-URNW*META.sh_urn[1]/META.sh_urn[0]*.17}" r="8" fill="#ff3b2f" opacity=".35"/>`:'')+(o.fr?fridgeOpen({lit:!o.fridge,items:Object.keys(FRIDGE_FOOD).filter(k=>!(k==='salad'&&(o.hand==='salad'||(o.brought||[]).includes('salad')))&&!(k==='pot'&&o.pot)),night:!!n}):'')},
  /* the bedside lamp is painted lit by day and unlit at night */
  bedLamp=n=>n?(o.bedlamp||o.pow===1?'':'<path d="M250 371H284L293 408H242Z" fill="#ffe6a8" stroke="#8a6a3a" stroke-width="1.500"/><circle class="gl7" cx="267" cy="392" r="130" fill="#ffc75e" opacity=".5"/>'):o.bedlamp?'<ellipse cx="267" cy="352" rx="74" ry="66" fill="#a08c70" opacity=".22"/><path d="M250 371H284L293 408H242Z" fill="#b3a68f" stroke="#6b5a42" stroke-width="1.500"/>':'',
  bedOn=n=>bedLamp(n)+(o.phone||n?'':`<g ${INKF} stroke-width="1.500"><path d="M503 480l27 -6l10 13l-28 7z" fill="#2b2f3a"/><path d="M507.500 480.500l20 -4.500l7 9l-21 5z" fill="${o.phoff?'#3a3f4c':'#9fc4ff'}" stroke="none"/></g>`),
  state=(k,n)=>k==='living'?living(n):k==='bath'?bath(n):k==='kit'?kitOn(n):bedOn(n),
  /* one room, seen close to */
  room=(k,n='',x='')=>{night=n==='_n';if(k==='bath'&&!lit9('lamp'))n='';const Wd=ROOMS[k][1];easel(Wd,800,Wd/2,DEFSF+roomPic(k,n)+state(k,n)+x);$('#clk').textContent=clock()},
  near=(k,n,z,x='')=>{room(k,n,x);$('#panel').innerHTML='';if(z===FRIDGE_Z)return fridgeNear();Z=z;shulFit()};

 /* ---- the whole home. I drag it to look round, or tap a room's picture to go there. when: day, dusk (the candles are lit) or night ---- */
 let hx=HMID.living,cur='living',when='day',said=null,tell0='';
 const rn=k=>when!=='night'||k==='bath'&&!lit9('lamp')?'':'_n',tell=(c,s='',no)=>{said={c,s,no}},
  /* where I stand in each room. In the bathroom I'm out of the picture. What I carry is in my hands */
  meAt=()=>{const[x,y]={bed:[430,712],living:[when==='day'?250:398,744],kit:[when==='night'&&o.pow!==1?300:975,752],bath:[0,0]}[cur];if(!x)return'';   const H=tallAt(cur,S.who+'_stand',x,y,1),d=o.hand==='chick'?'ml_chick':'ml_salad';
   return me(HX[cur]+x,y,cur)+(o.hand?`<g data-cm="${cmAt(cur,x,y,1)}">${prop(d,HX[cur]+x+6,y-H*.52,tallAt(cur,d,x,y,1)*META[d][0]/META[d][1],'data-held="1"')}</g>`:'')},
  house=()=>{night=when==='night';easel(3733,800,hx,DEFSF+Object.keys(HX).map(k=>`<svg x="${HX[k]}" y="0" width="${ROOMS[k][1]}" height="800" viewBox="0 0 ${ROOMS[k][1]} 800" style="overflow:hidden">${roomPic(k,rn(k))}${state(k,rn(k))}${when==='dusk'&&k!=='living'?`<rect width="1200" height="800" fill="#141a45" opacity=".34"/>`:''}</svg>`).join('')
   /* the ceiling goes on above, for when the picture stands lower, under the words (fit). After the rooms, because the ruler measures from the first */
   +(use?Object.keys(HX).map(k=>`<g transform="translate(${HX[k]} 0) scale(1 -1)">${pic(k+rn(k),0,-1,ROOMS[k][1],800)}</g>`).join(''):'')
    +[800,1333,2533].map(x=>`<path d="M${x-13} 0h26v800h-26z" fill="${when==='day'?'#a5764a':'#57463c'}" ${INKF}/>`).join('')+Object.entries(HX).map(([k,x])=>`<path d="M${x-(k==='bed'?800:0)} 799H${x+ROOMS[k][1]+(k==='kit'?800:0)}V1800H${x-(k==='bed'?800:0)}Z" fill="${when==='day'||when==='dusk'&&k==='living'?{bed:'#c8ab8a',bath:'#dbc8aa',living:'#b99874',kit:'#cbaa84'}[k]:{bed:'#716968',bath:'#848388',living:'#635750',kit:'#7a6c65'}[k]}"/>`).join('')+`<g id="me7">${meAt()}</g>${dark9(HX.living+672,430,1150)}<g id="tp7"></g>`);
   $('#clk').textContent=clock()},
  tpH=(r,j,x,y,w,h,n)=>TP(j,HX[r]+x,y,w,h,n),
  /* the panel: what time it is or what is next, and a picture of each room. more: [key, picture, name] */
  plan=(t,more=[])=>{const ic=(k,im,n,fit)=>`<button data-rm="${k}" aria-label="${n}"${k===cur?' aria-current="true"':''}><img src="${im}" alt=""${fit?' class="ct"':''}></button>`;
   panel(`<p class="und" role="status">${t}</p><div class="pln">${Object.keys(HX).map(k=>ic(k,IMG[k],ROOMF[k])).join('')}${more.map(m=>m[1]?ic(m[0],m[1],m[2],1):`<button data-rm="${m[0]}" aria-label="${m[2]}">${m[3]}</button>`).join('')}</div>`,0);document.body.className='pan sh'},
  /* I look round, and something gives back what I tapped. spots(): the places to tap now. text(): the line in the panel */
  look=(spots,text,more)=>kept(()=>new Promise(f=>{house();put('tp7',spots());const sv=$('#shul svg');let s=1,l=0,x0=null,l0=0,mv=0,v0=0,tm=0,end=0;
   const done=k=>{if(end||gone())return;end=1;clearTimeout(tm);f(k)},
    draw=()=>{plan(text(),more&&more());$$('#panel [data-rm]').forEach(b=>b.onclick=()=>{const k=b.dataset.rm;A.tick();HX[k]==null?done(k):go(HMID[k])});},
    lim=v=>Math.min(0,Math.max(vw-3733*s,v)),
    fit=()=>{const p=$('#panel').innerHTML?$('#panel').getBoundingClientRect().top:vh-90,c=$('#cap').getBoundingClientRect(),m=use&&$('#cap').innerText&&c.height?sv.querySelector('#me7 image'):null,hd=m?+m.getAttribute('y'):0;let T=0;s=(p+14)/800;if(m)for(let i=0;i<6;i++){T=Math.max(0,c.bottom+10-hd*s);s=Math.max(vw/1500,(p+14)/930,(p+14-T)/800)}s=Math.max(s,vw/1500);l=lim(vw/2-hx*s);sv.style.cssText=`width:${3733*s}px;height:${800*s}px;left:${l}px;top:${T}px;touch-action:none;overflow:visible`},
    here=()=>{const k=hx<800?'bed':hx<1333?'bath':hx<2533?'living':'kit';if(k===cur)return;cur=k;A.step&&A.step();cap('');put('me7',meAt());$$('#panel [data-rm]').forEach(b=>b.dataset.rm===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
     if(when==='day'){tick(1);const u=$('#panel .und');if(u)u.innerHTML=text();if(left()<=0)setTimeout(()=>done('late'),500)}},
    to=v=>{l=lim(v);sv.style.left=l+'px';hx=(vw/2-l)/s;here()},
    go=x=>{sv.style.transition='left .55s ease-in-out';to(vw/2-x*s);setTimeout(()=>{if(sv.isConnected)sv.style.transition=''},600)};
   draw();shulFit=fit;fit();if(said){if(said.no){A.no();helped('shab');wrongCap()}cap(said.c,said.s);said=null}else cap('');
   /* new words above me: the picture goes down, so that they never cover my face */
   if(use){fit();const w9=new MutationObserver(()=>{if(!sv.isConnected)return w9.disconnect();if($('#cap').innerText)fit()});w9.observe($('#cap'),{childList:true,subtree:true,characterData:true})}
   if(when==='day'&&left()<=0)return setTimeout(()=>done('late'),900);
   sv.onpointerdown=e=>{x0=e.clientX;l0=l;mv=0;v0=0;tm=e.timeStamp;sv.style.transition=''};
   sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(!mv)return;const was=l;to(l0+d);v0=(l-was)/Math.max(8,e.timeStamp-tm);tm=e.timeStamp};
   sv.onpointerup=sv.onpointercancel=()=>{if(x0==null)return;x0=null;if(mv&&Math.abs(v0)>.25){sv.style.transition='left .4s ease-out';to(l+v0*170)}};
   sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true);
   sv.querySelectorAll('.tp').forEach(e=>{e.onclick=()=>done(e.dataset.g);e.onkeydown=z=>z.key==='Enter'&&done(e.dataset.g)});
   look.go=go})),

  /* ---- what I do up close ---- */
  /* laying the table. Each thing stands on the ledge in front of me, and I put it on the table */
  TRAY={cloth:[458,690,66,'A white cloth'],two:[566,694,113,'Two whole challot'],one:[686,694,84,'One challah, sliced'],cover:[466,790,66,'A cover for the challot'],cup:[566,798,46,'The Kiddush cup, and wine'],salt:[642,798,17,'Salt'],cand:[716,798,77,'The candlesticks']},
  trayArt=k=>{const[x,y,w]=TRAY[k];return k==='cloth'?foldArt(x,y,w):k==='cover'?foldArt(x,y,w,1):`<g data-cm="2.7">${k==='cup'?nearAt(2.7,'sh_wine',x+28,y)+nearAt(2.7,'sh_kcup',x-10,y):nearAt(2.7,{two:'sh_challot',one:'ml_cut',salt:'sh_salt',cand:'sh_candles0'}[k],x,y)}</g>`},
  SETF={cloth:'',two:'Two whole challot, for the double portion of manna that fell on Fridays.',cover:'The challot are covered while I say Kiddush over the wine.',cup:'Kiddush is said over a cup of wine or grape juice.',salt:'Salt, for the first piece of challah.',cand:'The candles stand where we’ll eat.'},
  NEEDF=['cloth','two','cover','cup','salt','cand'],
  layTable=(n,c,out)=>{const T=o.tab,here=new Set(T);o.clr=1;
   return byHand({W:1200,H:800,box:[414,392,346,420],say:c||'What goes on a Shabbat table?',
    back:()=>DEFSF+roomPic('living',n)+living(n)+ledge9(618),
    things:()=>Object.keys(TRAY).filter(k=>!here.has(k)).map(k=>{const[x,y,,t]=TRAY[k],w={two:114,one:86,cup:92,salt:56,cand:80}[k]||74,h=k==='cup'||k==='cand'?104:66;return{k,x:x-w/2+(k==='cup'?4:0),y:y-h+2,w,h,name:t,dot:0,art:trayArt(k)}}),
    places:()=>({table:[456,360,282,200,'The table']}),
    drop:(k,p,ui)=>{const no=t=>{helped('shab');ui.say(t,'',1);return false};
     if(k==='one')return no('Hamotzi on Shabbat is said over two whole loaves, because a double portion of manna fell on Fridays. A sliced one doesn’t count.');
     if(k!=='cloth'&&!here.has('cloth'))return no('The cloth goes on first, under everything else.');
     if(k==='cover'&&!here.has('two'))return no('The cover goes over the challot, so the challot go on first.');
     here.add(k);T.push(k);if(when==='day')tick(k==='cover'||k==='salt'?1:2);k==='cup'&&A.clink?A.clink():A.cloth();ui.say(SETF[k]);
     if(NEEDF.every(z=>here.has(z))){ui.busy=1;ui.draw();A.good(2);ui.wait(1700).then(()=>ui.done(T.join(',')))}return true},
    bar:()=>out&&!NEEDF.every(z=>here.has(z))?[out,ui=>ui.done(T.join(','))]:null}).then(v=>{o.tab=v&&v!=='done'?v.split(','):[];o.table=NEEDF.every(z=>o.tab.includes(z))?1:0})},
  /* the cupboard: I try on what hangs there */
  cupboard=()=>{const keys=W?['wk','p','t','r']:['wk','','g'],X=W?[68,180,290,400]:[80,220,360],gs=W?.84:.92;let on=o.clothes?o.out.replace('_',''):null;
   const fig=()=>{const k=on==null?S.who+'_stand':W?(isMarried('w')?'w_shabs_':'w_shab_')+{p:'pl',t:'te',r:'co'}[on]:'m_shab'+(on==='g'?'_bl':''),[w,h]=META[k],H=480;return`<ellipse cx="552" cy="612" rx="74" ry="11" fill="#2a1408" opacity=".3"/>`+pic(k,552-H*w/h/2,616-H,H*w/h,H,`data-on="${on==null?'wk':on||'white'}"`)};
   return byHand({W:640,H:640,bg:'#8a5f3c',box:[0,20,640,620],say:'These are the clothes I keep for Shabbat. They don’t come out during the week.',
    back:()=>`<path d="M-900 40H460V600H-900Z" fill="#6d4729" ${INK9}/><path d="M460 -900H3000V600H460Z" fill="#efdfc4" ${INK9}/><path d="M-900 600H3000V3000H-900Z" fill="#c99a68" ${INK9}/><path d="M-900 92H452" stroke="#d9c58a" stroke-width="11"/><path d="M-900 84H452" stroke="#3a2417" stroke-width="2"/>${[150,300].map(x=>`<path d="M${x} 110V590" stroke="#3a2417" stroke-width="2" opacity=".25"/>`).join('')}${fig()}`,
    things:()=>keys.filter(k=>k!==on).map(k=>{const i=keys.indexOf(k);return{k:'g_'+(k||'white'),x:X[i]-54,y:80,w:108,h:GARM[k][2]?310:230,name:GARM[k][1],dot:0,art:garment9(k,X[i],98,gs)}}),
    places:()=>({me:[466,120,172,500,'Put it on']}),
    drop:(g,p,ui)=>{const k=g.slice(2)==='white'?'':g.slice(2);if(k==='wk'){helped('shab');ui.say('I wear that in the week. On Shabbat I wear something I keep for Shabbat.','',1);return false}on=k;A.cloth();ui.say('');return true},
    bar:()=>on==null?null:['Dressed for Shabbat',ui=>ui.done(on||'white')]}).then(v=>{o.out=v==='white'?'':'_'+v;o.clothes=1;SHABC={p:'pl',t:'te',r:'co',g:'bl'}[v]||''})},
  /* my phone: I can send a message first, and then it's switched off and put in the drawer beside my bed */
  phoneAway=()=>{let sent=0,off=0;
   const bub=(x,y,c,l)=>`<rect x="${x}" y="${y}" width="166" height="44" rx="14" fill="${c}" stroke="${l}" stroke-width="2"/><text x="${x+83}" y="${y+28}" text-anchor="middle" font-size="19" fill="#1d2140">Shabbat shalom</text>`,
   ph=()=>`<g><ellipse cx="302" cy="352" rx="122" ry="10" fill="#3a2010" opacity=".25"/><rect x="180" y="20" width="240" height="330" rx="30" fill="#2b2f3a" ${INK9}/><rect x="420" y="92" width="10" height="62" rx="4" fill="#59606f" ${INK9}/><rect x="193" y="34" width="214" height="302" rx="18" fill="${off?'#14161d':'#eef1f8'}"/>${off?'':`<path d="M193 84V52Q193 34 211 34H389Q407 34 407 52V84Z" fill="#3d5a9e"/><text x="300" y="68" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">Imma</text>${sent?bub(232,104,'#cdebc4','#6f9a62'):`<rect x="206" y="246" width="188" height="72" rx="34" fill="#fff" stroke="#3d5a9e" stroke-width="3"/><text x="300" y="289" text-anchor="middle" font-size="22" font-weight="700" fill="#3d5a9e">Shabbat shalom</text>`}${sent>1?bub(204,164,'#fff','#9aa5c0'):''}`}</g>`;
   return byHand({W:600,H:580,bg:'#ecdcc0',box:[120,12,360,548],say:'Once Shabbat is in, I won’t touch my phone until tomorrow night.',
    back:()=>`<path d="M-900 366H1500V2200H-900Z" fill="#b98957" ${INK9}/>`+pic('hv_drawer',152,382,296,180),
    things:()=>[{k:'phone',x:180,y:20,w:240,h:330,name:'My phone',dot:0,art:ph()},...(off?[]:[...(sent?[]:[{k:'msg',x:200,y:236,w:200,h:92,name:'Send Imma “Shabbat shalom”',dot:0,still:1,tap:ui=>{sent=1;A.tone(880,.1,.06);tick(1);ui.draw();ui.wait(900).then(()=>{if(gone()||off)return;sent=2;o.mom=1;A.tone(660,.12,.06);ui.draw()})}}]),{k:'off',x:392,y:74,w:88,h:100,name:'The button on its side, to switch it off',still:1,tap:ui=>{off=1;A.tone(440,.2,.05,0,'sine',220);ui.say('');ui.draw()}}])],
    places:()=>({drawer:[140,372,320,200,'The drawer beside my bed']}),
    drop:(k,p,ui)=>{if(k!=='phone')return false;if(!off){ui.say('It would buzz in the drawer all night. First I switch it off.','',1);return false}A.cloth();ui.busy=1;ui.wait(250).then(()=>ui.done('away'));return true},
    bar:()=>off?null:['Leave it out',ui=>ui.done('out')]}).then(v=>{if(v==='away'){o.phoff=o.phone=1;tick(2)}})},
  /* my pocket, with what is in it. On Shabbat, money is muktzeh: I turn the pocket out, and it falls (Shabbat 23:5) */
  clA=()=>W?{pl:'#7a2f52',te:'#1f6f6c',co:'#c9604d'}[SHABC]||'#5c6f8c':'#3d4a66',PKN={key:[190,'My house key'],tissue:[300,'A tissue'],coins:[405,'Some coins']},
  pocketArt=c=>`<g pointer-events="none"><path d="M-900 440H120Q300 500 480 440H1500V2200H-900Z" fill="${c}" ${INK9}/><path d="M120 440Q300 500 480 440" fill="none" stroke="#ffffff66" stroke-width="3" stroke-dasharray="9 7" transform="translate(0 14)"/><path d="M104 440V640Q300 700 496 640V440" fill="none" stroke="#ffffff55" stroke-width="3" stroke-dasharray="9 7"/><path d="M40 500Q58 760 44 1100M560 560Q540 800 566 1100M300 760Q286 920 310 1100" fill="none" stroke="#00000033" stroke-width="4" stroke-linecap="round"/></g>`,
  itemArt=(k,x,y)=>k==='key'?pic('o_keys',x-48,y-100,96,100):k==='tissue'?tissueArt(x,y):coinsArt(x,y),
  pocketS=(all,sh)=>{const inP=new Set(all),out=[],cl=clA(),fell=[];
   return byHand({W:600,H:720,bg:'#efe2c8',box:[70,90,460,560],say:sh?`At the front door my hand finds ${inPocket(all)} in my pocket.`:'There’s no eruv here, so on Shabbat I carry nothing outside, not even in a pocket.',sub:sh?'There’s no eruv, so it stays at home.':'I empty my pockets into the dish.',
    back:()=>`<path d="M-900 250H1500V272H-900Z" fill="#b8874f" ${INK9}/><ellipse cx="300" cy="252" rx="150" ry="8" fill="#3a2010" opacity=".3"/><path d="M150 214Q160 250 210 252H390Q440 250 450 214Z" fill="#cfd6dc" ${INK9}/><ellipse cx="300" cy="214" rx="150" ry="24" fill="#e6ebee" ${INK9}/>${out.map((k,i)=>itemArt(k,236+i*70,k==='key'?232:226)).join('')}`,
    things:()=>[...[...inP].map(k=>({k,x:PKN[k][0]-50,y:360,w:100,h:96,name:PKN[k][1],art:itemArt(k,PKN[k][0],k==='key'?470:466)})),...(sh&&inP.has('coins')?[{k:'lining',x:130,y:480,w:340,h:150,still:1,name:'My pocket. Turn it out',tap:ui=>{if(inP.has('tissue')){inP.delete('tissue');out.push('tissue')}inP.delete('coins');fell.push('coins');A.cloth();A.clink&&A.clink(.2);ui.busy=1;ui.say('I turn the pocket out and the coins fall. They stay by the door until after Shabbat.','Peninei Halacha, Shabbat 23:5');ui.draw();ui.wait(2600).then(()=>ui.done('ok'))}}]:[])],
    front:()=>pocketArt(cl)+(fell.length?`<g pointer-events="none"><path d="M170 462Q300 500 430 462L412 560Q300 600 188 560Z" fill="#f4efe2" ${INK9}/><path d="M196 500Q300 536 404 500" fill="none" stroke="#b9ad98" stroke-width="3"/><g ${INK9}><circle cx="226" cy="650" r="20" fill="#d8b04a"/><circle cx="322" cy="682" r="17" fill="#cfd3d6"/><circle cx="392" cy="636" r="15" fill="#c98a4e"/></g></g>`:''),
    places:()=>({dish:[140,120,320,140,'The dish by the door']}),
    drop:(k,p,ui)=>{if(sh&&k==='coins'){helped('shab');ui.say('Coins are muktzeh, set aside on Shabbat, so I don’t pick them up. I can turn my pocket out.','Peninei Halacha, Shabbat 23:5',1);return false}inP.delete(k);out.push(k);A.click();if(!inP.size){ui.busy=1;ui.wait(600).then(()=>ui.done('ok'))}return true},
    bar:()=>fell.length?null:[sh?'Out of the front door':'That’s everything',ui=>{if(sh){helped('shab');return ui.say('However small it is, in my pocket it’s carried. It stays at home.','Peninei Halacha, Shabbat 21:5',1)}ui.done([...inP].join(',')||'ok')}]}).then(v=>{o.dish=[...new Set([...(o.dish||[]),...all.filter(k=>!(v==='ok'?fell:v.split(',')).includes(k))])].filter(k=>k!=='coins'||!sh);o.pock=v==='ok'?[]:v.split(',');if(sh){o.found=all;o.flr=MUKF(all);o.pock=[]}})},
  /* the key and the belt. It has to be the buckle (Shabbat 21:15) */
  beltS=()=>{let on=0;return byHand({W:600,H:720,bg:'#efe2c8',box:[30,60,540,600],say:'My house key has to come with me. Where does it go?',
    back:()=>`<path d="M-900 318H1500V342H-900Z" fill="#b8874f" ${INK9}/><ellipse cx="300" cy="316" rx="230" ry="9" fill="#3a2010" opacity=".25"/>${on?'':pic('sh_belt0',40,82,520,241)}<path d="M-900 500H1500V2200H-900Z" fill="${clA()}" ${INK9}/><path d="M330 520H520V660Q425 700 330 660Z" fill="#ffffff18" stroke="#ffffff66" stroke-width="3" stroke-dasharray="9 7"/><path d="M90 540Q108 800 96 1100M420 740Q440 900 424 1100" fill="none" stroke="#00000033" stroke-width="4" stroke-linecap="round"/>`,
    things:()=>on?[{k:'belt',x:40,y:82,w:520,h:241,name:'My Shabbat belt. Put it on',tap:ui=>{A.cloth();ui.done('on')},art:pic('sh_belt',40,82,520,241)}]:[{k:'key',x:90,y:400,w:170,h:76,name:'My house key',dot:0,art:'<ellipse cx="175" cy="470" rx="76" ry="6" fill="#3a2010" opacity=".25"/>'+keyArt(175,440,140)}],
    places:()=>({clasp:[222,236,156,92,'Between the two ends of the belt, as its buckle'],hang:[420,150,130,120,'Hanging from the belt'],pocket:[330,520,190,140,'In my pocket']}),
    drop:(k,p,ui)=>{if(p!=='clasp'){helped('shab');ui.say(KEYWHY[p],'Peninei Halacha, Shabbat 21:15',1);return false}on=1;A.click();ui.say('The key is the buckle now. Without it the belt won’t close.','Peninei Halacha, Shabbat 21:15');return true}}).then(()=>{o.bk=2;o.dish=(o.dish||[]).filter(k=>k!=='key')})};

 /* ---- my place at my own table, close to ----
    the front room behind it, my friend across from me, and what stands on the cloth. BXT: what always stays in sight */
 const day9=!!use,cloth9=`<path d="M-2400 904H3300V3000H-2400Z" fill="#8a5f3c"/><path d="M-60 900H960L1180 1700H-280Z" fill="#f4ecdc" ${INK7}/><path d="M-60 900H960L966 920H-66Z" fill="#dccfb4"/><path d="M180 960Q150 1150 90 1400M720 960Q760 1150 820 1400" fill="none" stroke="#cdbf9f" stroke-width="4" opacity=".7"/>`,BXT=[60,500,780,760],FT={br:'ml_cov',cup:0,cupOn:1,wine:1,natla:0,salt:1,food:[],grains:0},
  T9=(x='',box=BXT)=>box7(900,1300,o.back9?o.back9+`<g transform="translate(-726 0) scale(2.2)">${o.across?whoAt('living',o.across,528,670):''}</g>`+cloth9+`<g data-cm="9">${x}</g>`:`<rect x="-3000" y="-3000" width="7000" height="4000" fill="${day9?'#f0e2c8':'#39405c'}"/><image href="${day9?IMG.living:IMG.living_n}" x="-726" y="0" width="2640" height="1760"/><g transform="translate(-726 0) scale(2.2)">${flatPd(day9?'':'_n')}</g>${lamp9(600,600,420)}${o.tv||o.pow===1?'':'<rect x="860" y="860" width="400" height="60" fill="#9cc7e6" opacity=".5"/>'}${day9?'':'<circle class="gl7" cx="225" cy="840" r="420" fill="#ffc75e" opacity=".5"/>'}<g transform="translate(-726 0) scale(2.2)">${o.alone?'':whoAt('living',o.across||palK,528,670)}</g>
   ${cloth9}
   ${dark9(225,900,1150)}${day9?'':`<rect x="-3000" y="-3000" width="7000" height="6000" fill="#141a45" opacity=".14" pointer-events="none"/><g data-cm="5.7">${nearAt(5.7,'sh_candles1',225,1010)}</g>`}`+`<g data-cm="9">${x}</g>`,box),
  kg=(k,lv)=>{/* the cup: how much wine is in it */const[x,y,w]=[640,1215,150],h=w*239/237;return mThing('cup',lv>=1?'hv_cup1':'hv_cup0','The Kiddush cup',x,y,w,lv>0&&lv<1?`<ellipse cx="${x}" cy="${y-h*.85+10*(1-lv)}" rx="${w*(.15+.08*lv)}" ry="${5+4*lv}" fill="#7a1f3d" pointer-events="none"/>`:'')},
  items=()=>`<g data-cm="7.5">${FT.food.map((f,i)=>mThing(f,f==='salad'&&o.made?'se_salad':MFOOD[f][0],MFOOD[f][2],[450,668][i],1060,MFOOD[f][1]*.92)).join('')}</g>`
   +(FT.br?mThing('bread',FT.br,'The challot',325,1225,250,FT.grains?Array.from({length:16},(z,i)=>`<circle cx="${290+(i*37)%76}" cy="${1140+(i*23)%36}" r="2.600" fill="#fff" stroke="#b9ad98" stroke-width=".6"/>`).join(''):''):'')
   +(FT.salt?mThing('salt','ml_salt','The salt',508,1228,66):'')+(FT.cupOn?kg('cup',FT.cup):'')+(FT.wine?mThing('wine','sh_wine','The wine. Hold it to pour',775,1120,80):'')+(FT.natla?mThing('natla','o_natla','The washing cup',640,1210,140):''),
  tap9=async(c,sub,ok,why={})=>{for(;;){q=await pickOne(c,sub,[]);if(gone()||ok.includes(q))return q;A.no();helped('shab');wrongCap();c=why[q]||why.x||c;sub=''}},
  bite=()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)};
 /* I hold the bottle over the cup, and let go when the cup is full */
 const pourK=(say,sub)=>kept(()=>new Promise(f=>{let lv=0,tm=0,n=0,end=0;const draw=p=>{T9(p?items().replace(/<g class="tp" data-g="wine".*?<\/g>/,'')+`<g pointer-events="none"><path d="M640 ${1215-151}V${1215-120-26*lv}" stroke="#7a1f3d" stroke-width="7" stroke-linecap="round"/><g transform="translate(644 1058) rotate(-128)">${pic('sh_wine',-40,0,80,294)}</g></g>`:items());wire()},
   stop=()=>{if(!tm||end)return;clearInterval(tm);tm=0;if(lv>=1){end=1;FT.cup=1;A.good(2);draw(0);return f('full')}FT.cup=lv;draw(0);A.no();helped('shab');wrongCap();cap('The cup for Kiddush is filled right up.','I pour a little more.');shulFit()},
   go=e=>{if(e.preventDefault)e.preventDefault();if(tm||end)return;A.on();n=0;draw(1);cap('');A.glug();tm=setInterval(()=>{if(gone())return clearInterval(tm);lv=Math.min(1,lv+.03);FT.cup=lv;if(++n%4===0||lv>=1)draw(1);if(n%36===0)A.glug();if(lv>=1)stop()},50)},
   no=k=>{A.no();helped('shab');wrongCap();cap({bread:'The challot stay covered while I say Kiddush over the wine, so that they aren’t passed over.',cup:'The cup is empty. First the wine.',salt:'The salt is for the challah. Kiddush comes first.'}[k]);shulFit()},
   wire=()=>{$$('#shul .tp').forEach(e=>{const k=e.dataset.g;if(k==='wine'){e.style.touchAction='none';e.onpointerdown=go;e.onkeydown=z=>(z.key==='Enter'||z.key===' ')&&!z.repeat&&go(z);e.onkeyup=stop}else{e.onclick=()=>no(k);e.onkeydown=z=>z.key==='Enter'&&no(k)}})};
   window.addEventListener('pointerup',stop);window.addEventListener('pointercancel',stop);const un=f;f=v=>{window.removeEventListener('pointerup',stop);window.removeEventListener('pointercancel',stop);un(v)};
   draw(0);cap(say,sub);shulFit()}));
 /* whatever was left on or out before Shabbat stays as it is, and tells me why when I reach for it */
 const till9=use?'tonight':'tomorrow night',LEFT={tv:['living',`It’s too late to switch the television off. It stays on until ${till9}.`],phone:['bed',`It’s too late to put my phone away. I leave it where it is until ${till9}.`],lamp:['bath','I didn’t switch the light on before Shabbat. The door stays open, and light comes in from the passage.'],bedlamp:['bed',`I didn’t switch my lamp off before Shabbat. It stays on ${day9?'all day':'all night'}.`]},
  leftTP=()=>Object.keys(LEFT).filter(k=>!o[k]).map(k=>tpH(LEFT[k][0],k,...JOBSF[k][1],JOBSF[k][2])).join(''),
  reach=k=>{if(!LEFT[k]||o[k])return false;tell(LEFT[k][1],'On Shabbat I don’t switch anything on or off.',1);if(k==='phone')said.s='It’s muktzeh. Peninei Halacha, Shabbat 23:4';return true};
 const breadF=async()=>{
 /* washing for bread, with water, as on a weekday: twice on the right, then twice on the left; the bracha; then the towel */
 await next(()=>near('kit',rn('kit'),[600,430,420]));if(gone())return;
 await mealWash(0,'shab');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
 FT.natla=0;await next(()=>T9(items()));if(gone())return;
 await tap9('','',['bread'],{salt:'The salt is for the first piece. First the challot.'});if(gone())return;A.cloth();FT.br='ml_two';T9(items());await wait(rewinding()?0:500);if(gone())return;
 await holdWhich(`For Hamotzi ${day9?'today':'tonight'}, I hold:`,{one:'On Shabbat it’s two whole loaves, held together, for the double portion of manna.',half:'They must be whole. On Shabbat it’s two whole loaves, held together.'});if(gone())return;
 await sayIt('hamotzi');if(gone())return;
 twoChallot(['The lower one','The upper one','The knife']);await(day9?tap9('Last night I cut the lower one. Today it’s the upper one.','',['up'],{low:'The lower one was for last night. By day it’s the upper one.',half:'I cut one of them, and by day it’s the upper one.'})
  :tap9('I cut the lower one tonight. Tomorrow at lunch it will be the upper one.','',['low'],{up:'The upper one is for tomorrow. Tonight it’s the lower one.',half:'I cut one of them, and tonight it’s the lower one.'}));if(gone())return;
 A.noise(1900,.3,.16,0,.9);FT.br='ml_cut';T9(items());
 /* salt on it, or dipped in it, or as it is: our challah is baked with salt, and many take care to add a little (Berakhot 3:5) */
 FT.food=[];T9(items());q=await tap9('Our challah is baked with salt. Many add a little more, to have the first piece at its best.','',['salt','bread']);if(gone())return;
 if(q==='salt'){FT.grains=1;for(let i=0;i<4;i++)A.noise(5200,.05,.05,i*.11,.5);T9(items());await tap9('Salt went on every offering in the Temple. My table is like an altar, and my food gives me strength to serve Hashem.','',['bread'],{x:'Now I taste it.'});if(gone())return}
 bite();FT.grains=0;FT.salt=0;A.good(4);T9(items());await wait(rewinding()?0:600);if(gone())return;};
 /* the food is in the kitchen, and I go and get it. extra(): what else can be tapped. reach1: what those do */
 const can=()=>[!o.brought.includes('salad')&&o.fridge&&'salad',!o.brought.includes('chick')&&(o.pot===1||o.fridge)&&'chick'].filter(Boolean),meal9=use?'Lunch':'Supper',
 fetchF=async(extra,reachN)=>{o.brought=o.fed||(o.made?['salad']:[]);o.tried=0;for(;;){q=await look(()=>extra()+tpH('living','table',470,400,250,180,'The table')+tpH('kit','fridge',...JOBSF.fridge[1],'The fridge')+(o.pot===1&&o.hand!=='chick'&&!o.brought.includes('chick')?tpH('kit','hot',...JOBSF.hot[1],'The pot on the hot plate'):''),
   ()=>o.hand?'My hands are full. Back to the table.':!o.brought.length&&can().length?`${meal9} is in the kitchen.${o.alone?'':` ${use?o.guest:pal} is at the table.`}`:can().length?'I can fetch the other dish, or sit down.':!o.brought.length&&!o.tried?`${meal9} is in the kitchen.`:'We can sit down.');if(gone())return;
  if(reachN(q))continue;
  if(q==='table'){if(o.hand){o.brought.push(o.hand);if(o.hand==='salad')o.salad=2;o.hand='';A.clink?A.clink():A.cloth();continue}if(!o.brought.length&&(can().length||!o.tried)){tell(`${meal9} is still in the kitchen.`);continue}break}
  if(o.hand){tell('One dish at a time.');continue}
  if(q==='hot'){o.hand='chick';A.cloth();S.t+=2;if(!o.plate)o.cold=1;tell(o.plate&&o.pow===2?'It cooled down, and now it’s hot again. We may eat it.':o.plate?'It’s hot, because the hot plate was on before Shabbat.':'It’s cold. I didn’t switch the hot plate on before Shabbat, so it’s eaten cold.',o.plate&&o.pow===2?'Peninei Halacha, Shabbat 26:6':'');continue}
  if(q==='fridge'){o.tried=1;if(!o.fridge){tell(`I never switched off the little light inside, and opening the door would switch it on. The fridge stays shut until ${till9}.`,'Peninei Halacha, Shabbat 17:9',1);continue}
   o.fr=1;A.latch();const inn=[...(o.brought.includes('salad')?[]:['salad']),...(o.pot?[]:['pot'])];near('kit',rn('kit'),FRIDGE_Z,fridgeSpots(inn)+fridgeDoor());
   q=await pickOne(inn.length?'The light stays off, because I switched it off before Shabbat.':'','',[]);if(gone())return;o.fr=0;A.latch();
   if(q==='f_salad')o.hand='salad';if(q==='f_pot'){o.hand='chick';o.pot=2;tell('The chicken is cold. It wasn’t on the hot plate before Shabbat, so it’s eaten cold.')}}}};
 /* lent to another chapter: what it needs, and where it begins */
 if(use)return use.go({look,house,me,DEFSF,living,room,near,tell,tpH,pocketS,beltS,T9,items,FT,tap9,bite,pourK,breadF,leftTP,reach,fetchF,at:(w,r)=>{when=w;hx=HMID[r];cur=r}});

 /* ---- Friday afternoon. The clock runs, and I choose what to do with it ---- */
 S.t=LIGHTF-70;S.L=S.Ls=1;NO=0;SHABC='';
 const DONE=k=>k==='hot'?o.pot===1&&o.plate:k==='table'?o.table:o[k],need=()=>Object.keys(JOBSF).filter(k=>JOBSF[k][4]&&!DONE(k)).length,
  /* the paper: the roll, the drawer under the basin and the box of tissues are each there to tap */
  paperTP=()=>o.paper?'':tpH('bath','roll',386,452,84,88,'The roll of paper')+(o.pp===1?tpH('bath','box',214,476,100,62,'The box of tissues'):o.pp===2||o.sheets?'':tpH('bath','drawer',170,498,196,84,'The drawer under the basin')),
  spots=()=>Object.entries(JOBSF).filter(([j])=>j!=='paper'&&!DONE(j)).map(([j,[r,z,t]])=>tpH(r,j,...z,t)).join('')+paperTP()+tpH('kit','list',100,290,70,92,'My list for Friday')+(o.cl?tpH('living','cand',580,352,96,140,'The two candles. Light them'):''),
  does={
   list:()=>kept(()=>new Promise(f=>{const L=[['kit',['fridge','The light inside the fridge, off'],['hot','The pot, on the hot plate'],['urn','The urn, filled and on']],['bath',['lamp','The light, on'],['paper','Tissues, or paper torn in advance'],['shower','A hot shower']],['bed',['clothes','Shabbat clothes'],['bedlamp','My lamp, off'],['phone','My phone, away']],['living',...(noTv?[]:[['tv','The television, off']]),['table','The table'],['path','The light outside my door, off'],['door','Pockets empty, key in my belt']]];A.page();cap('');
    panel(`<div class="page pg7 lst9" style="--c:#7a4a2c"><small>Before ${HM(LIGHTF)}</small><h3>My list for Friday</h3>${L.map(([r,...j])=>`<p><b>${ROOMF[r]}</b>${j.map(([k,t])=>`<span class="${DONE(k)?'dn':''}">${DONE(k)?'✓':'○'} ${t}</span>`).join('')}</p>`).join('')}</div><button class="btn" data-n style="margin-top:8px">Back on the fridge</button>`,0);document.body.className='pan sh';on('[data-n]',()=>{A.page();f('ok')})})),
   fridge:async()=>{const sc=()=>near('kit','',FRIDGE_Z,fridgeSpots(o.pot?[]:['pot'],!o.fridge)+fridgeDoor());o.fr=1;A.latch();let c=o.fridge?'':'Opening the fridge switches its little light on, so on Shabbat I couldn’t open it.';
    for(;;){sc();q=await pickOne(c,'',[]);if(gone())return;c='';
     if(q==='bulb'){o.fridge=1;A.click();tick(2);c='The little light is off, and it stays off.'}
     else if(q==='f_pot'){o.fr=0;o.pot=1;A.latch();A.step&&A.step();tick(1);if(!o.plate)return does.hot();return tell('The chicken is cooked already. The hot plate keeps it hot for tonight.','Peninei Halacha, Shabbat 10:16')}
     else break}
    o.fr=0;A.latch()},
   hot:async()=>{if(!o.plate){near('kit','',[505,430,300],TP('plate',452,400,106,96,'The hot plate’s switch'));await pickOne('','',[]);if(gone())return;o.plate=1;A.click();tick(1)}
    tell(o.pot?'The chicken is cooked already. The hot plate keeps it hot for tonight.':'The hot plate is on. The pot is still in the fridge.',o.pot?'Peninei Halacha, Shabbat 10:16':'')},
   /* the urn: under the tap, water on, water off, back to its place, and on */
   urn:async()=>{o.us=1;A.cloth();near('kit','',[560,430,300],TP('tap',566,378,92,100,'The tap'));
    await kept(()=>new Promise(f=>{let lv=0,run0=0,tm=0,n=0;const e=$('#shul .tp[data-g=tap]'),w=$('#shul #ul'),u=$('#shul #us'),y=+w.dataset.y,h=+w.dataset.h,
     hit=()=>{if(gone())return;if(!run0){run0=1;A.water();u.setAttribute('opacity',1);cap('');tm=setInterval(()=>{if(gone()||!w.isConnected)return clearInterval(tm);lv=Math.min(1,lv+.016);w.setAttribute('height',h*lv);w.setAttribute('y',y+h*(1-lv));if(++n%18===0)A.water();if(lv>=1&&n%40===0)cap('It’s full.')},40);return}
      run0=0;clearInterval(tm);u.setAttribute('opacity',0);if(lv<.8){cap('It has to last us until tomorrow night. A little more.');return}A.tick();f('full')};
     cap('I can’t boil water on Shabbat. That falls under cooking. So I fill the urn now.');shulFit();e.onclick=hit;e.onkeydown=z=>z.key==='Enter'&&hit()}));if(gone())return;
    o.us=2;A.step&&A.step();near('kit','',[505,430,300],TP('urn',392,378,104,106,'The urn’s switch'));await pickOne('','',[]);if(gone())return;
    o.urn=1;A.click();tick(3);tell('The urn stays on until tomorrow night.')},
   lamp:()=>{o.lamp=1;A.click();tick(1);tell('The bathroom light stays on until tomorrow night, so that I can use the bathroom.','On Shabbat I don’t switch a light on or off.')},
   bedlamp:()=>{o.bedlamp=1;A.click();tick(1);tell('I switch my bedside lamp off now, so that it’s dark when I sleep.')},
   roll:()=>{if(o.pp===2){o.paper='box';o.pp=0;A.cloth();tick(1);return}
    o.sheets=(o.sheets||0)+1;A.noise(2600,.16,.16,0,.9);if(o.sheets>=4){o.paper='tear';tick(4);tell('That’s enough until tomorrow night.')}else tell('On Shabbat I don’t tear paper along its holes, so I tear it now.','Peninei Halacha, Shabbat 13:11')},
   drawer:()=>{o.pp=1;A.creak&&A.creak()},
   box:()=>{o.pp=2;A.cloth();tick(3);tell('On Shabbat I don’t tear paper along its holes. We’ll use tissues, and the roll goes away.','Peninei Halacha, Shabbat 13:11')},
   shower:async()=>{A.water();o.shower=1;tick(14);tell('A hot shower before Shabbat is part of honouring it.','Peninei Halacha, Shabbat 2:4')},
   clothes:async()=>{await cupboard();if(gone())return;try{await dye(S.who,o.out)}catch(e){}if(gone())return;tick(8)},
   phone:()=>phoneAway(),
   table:()=>layTable('','','Leave it for now'),
   path:()=>{o.path=1;A.click();tick(1);tell('The light over my door comes on when somebody walks up. I switch it off, so that coming home doesn’t switch it on.','Peninei Halacha, Shabbat 17:14')},
   tv:()=>{o.tv=1;A.click();tick(1);tell('On Shabbat I don’t switch anything on or off.')},
   books:async()=>{tick(12);room('living','',me(392,716,'living','read'));await shabPage('angels','Put it back');o.read='angels'},
   door:async()=>{await pocketS(['key','tissue','coins']);if(gone())return;const held=o.pock;await beltS();if(gone())return;o.door=1;o.pock=held.filter(k=>k!=='key');tick(4);tell('I’m wearing the key, so I’m not carrying it.')}};
 tell('Shabbat begins when I light the candles. After that I switch nothing on or off until tomorrow night.',`${pal} is coming to eat with me.`);
 await next(()=>house());if(gone())return;
 for(;;){q=await look(spots,()=>`${MINS(left())} until candles at ${HM(LIGHTF)}.`,()=>[['list',0,'My list for Friday','<svg viewBox="0 0 40 40"><path d="M7 3H33V37H7Z" fill="#fffdf2" stroke="#3a2417" stroke-width="2"/><path d="M12 12H28M12 19H25M12 26H28" stroke="#8a7d64" stroke-width="3"/></svg>'],['light',IMG.sh_candles1,'The candles']]);if(gone())return;
  if(q==='late'||left()<=0){o.late=1;break}
  /* the candles in the panel bring me to them. I light them by tapping them */
  if(q==='cand')break;if(q==='light'){o.cl=1;o.clr=1;if(!o.tab.includes('cand')){o.tab.push('cand');A.cloth()}hx=HMID.living;cur='living';if(need()&&left()>4)tell('There’s still time, and not everything is done.');continue}
  await does[q]();if(gone())return}

 /* ---- the candles. Peninei Halacha, Shabbat 4. A woman lights, covers her eyes and then says the bracha, because the bracha is how she takes Shabbat on.
    A single man says the bracha first, as with every mitzvah (4:4) ---- */
 o.before=o.table;const CZ=[640,405,500],CBOX=[330,240,430,500],burn=()=>{A.match();A.tone(660,.5,.05);A.tone(880,.6,.04,.12)},
  /* Rachel at her candles with her hands over her eyes: a plait before the wedding, and a scarf after it */
  eyesK=`w_eyes${isMarried('w')?'s':''}_${SHABC||'pl'}`,
  herAt=k=>{const[w,h]=META[k],H=tallAt('living',k,415,744,1);return pic(k,405-H*w/h/2,744-H,H*w/h,H)},
  /* Daniel puts the match to the second candle. What's laid on the table is laid in this painting too */
  lights=()=>{const h=k=>o.tab.includes(k),at=(k,[x,y,w])=>{const[a,b]=META[k],X=335+(x-597)*1.377,Y=642+(y-478)*1.377,w1=w*1.377;return pic(k,X-w1/2,Y-w1*b/a,w1,w1*b/a)};
   easel(1116,1024,430,pic('dlight',0,0,1116,1024)+(SHABC==='bl'?pic('dlight_bl',420,350,240,250):'')+(h('two')?at(h('cover')?'sh_challot_cover':'sh_challot',[523,497,CHALF[2]]):'')+(h('cup')?at('sh_kcup',[592,499,CUPF[2]]):'')+(h('salt')?at('sh_salt',[622,501,SALTF[2]]):''));Z=[430,585,650];shulFit()},
  /* the siddur and the matches are in front of me. step: 'light' both candles, 'bracha', or for her 'eyes' */
  candle=(step,c,why)=>{let fire=0;return byHand({W:1200,H:800,box:CBOX,say:c,
    back:()=>DEFSF+roomPic('living','')+living('')+(W?herAt(shabMe()):herAt(o.clothes?shabMe():'m_stand'))+ledge9(652)+(step==='bracha'&&o.cand?'':''),
    things:()=>[...(step==='light'||!o.cand?[fire?{k:'match',x:470,y:664,w:100,h:76,name:'The lit match. Put it to a candle',dot:0,art:`<path d="M492 728L548 690" stroke="#d9b27a" stroke-width="7" stroke-linecap="round"/><path d="M548 692q-15 -13 2 -36q17 21 4 36z" fill="#ffc75e" stroke="#e0762c" stroke-width="2.500"/>`}:{k:'box',x:468,y:664,w:104,h:84,name:'The matches',dot:step==='light'?1:0,art:prop('hv_match',520,742,wideF('living','hv_match',520,742)),tap:ui=>{if(step!=='light'){helped('shab');return ui.say(why.light,'',1)}fire=1;A.match();ui.say('');ui.draw()}}]:[]),
      {k:'siddur',x:592,y:656,w:100,h:92,name:'My siddur, with the bracha',dot:step==='bracha'?1:0,art:prop('o_siddur',640,744,wideF('living','o_siddur',640,744)),still:1,tap:ui=>{if(step==='bracha')return ui.done('ok');helped('shab');ui.say(why.bracha,'',1)}},
      ...(W?[{k:'me',x:352,y:344,w:126,h:150,still:1,name:'Cover my eyes',dot:step==='eyes'?1:0,tap:ui=>{if(step==='eyes')return ui.done('ok');helped('shab');ui.say(why.eyes,'',1)}}]:[])],
    places:k=>k==='match'?{...(o.half==='l'?{}:{c1:[606,376,64,116,'The first candle']}),...(o.half==='r'?{}:{c2:[674,376,64,116,'The second candle']})}:{},
    drop:(k,p,ui)=>{if(k!=='match')return false;burn();if(!o.half){o.half=p==='c1'?'l':'r';ui.say('');return true}o.half=0;o.cand=1;fire=0;ui.busy=1;ui.say('');ui.wait(900).then(()=>ui.done('lit'));return true}})};
 if(!o.tab.includes('cand'))o.tab.push('cand');o.cand=0;o.clr=1;await next(()=>near('living','',CZ));if(gone())return;
 const late=o.late?`It’s ${clock()}: candle lighting. Whatever isn’t done stays as it is. `:'';
 if(W){await candle('light',late+'Two candles, on the table where we’ll eat.',{bracha:'Saying the bracha is how I take Shabbat on. After it I couldn’t strike a match. So I light first.',eyes:'There’s nothing to see yet. I light first.'});if(gone())return;
  o.half=0;o.cand=1;await candle('eyes','Now I cover my eyes.',{bracha:'A bracha comes before I enjoy the thing it’s for. So I cover my eyes, say it, and only then look at the lights.'});if(gone())return;
  near('living','',[545,520,560],`<ellipse cx="415" cy="752" rx="62" ry="10" fill="#0a0f2a55"/>`+herAt(eyesK));cap('','');await wait(rewinding()?0:700);if(gone())return;await sayIt('nerot');if(gone())return}
 else{await candle('bracha',late+'I live alone, so the candles are mine to light. First the bracha, as with every other mitzvah.',{light:'For me it’s like every other mitzvah. The bracha comes first, and then I light.'});if(gone())return;
  await sayIt('nerot');if(gone())return;await candle('light','',{bracha:'I’ve said the bracha. Now I light.'});if(gone())return;o.half=0;o.cand=1;lights()}
 if(W){await herPrayer(gone,()=>DEFSF+roomPic('living','')+living('')+`<ellipse cx="405" cy="744" rx="84" ry="12" fill="#0a0f2a55"/>`+herAt(eyesK),o);if(gone())return;
  near('living','',[545,520,560],herAt(shabMe()));cap('');A.good(4);await wait(rewinding()?0:1600);if(gone())return}
 else{await herPrayer(gone,()=>DEFSF+roomPic('living','')+living('')+`<ellipse cx="405" cy="744" rx="84" ry="12" fill="#0a0f2a55"/>`+herAt(shabMe()),o);if(gone())return;near('living','',CZ);cap('');A.good(4);await wait(rewinding()?0:1200);if(gone())return}

 /* ---- Shabbat is in. Whatever I left on or out stays as it is, and tells me why when I reach for it ---- */
 when='dusk';hx=HMID.living;cur='living';if(!o.door)o.pock=['tissue','coins'];
 tell('Shabbat has come in.',W?'I can welcome it in shul, or at home with my siddur, beside my candles.':'Now to shul.');
 const sidT=()=>W?tpH('living','sid',622,488,106,92,'My siddur. Daven at home'):'',
  /* my siddur lies on the chair in front of the table */
  sidArt=()=>W?`<g transform="translate(${HX.living} 0)" pointer-events="none">${pic('o_siddur',652,508,50,48)}</g>`:'';
 await next(()=>house());if(gone())return;
 for(;;){q=await look(()=>sidArt()+sidT()+tpH('living','shul',962,280,180,350,'The front door. Walk to shul')+leftTP(),()=>'Shabbat shalom.');if(gone())return;
  if(reach(q))continue;if(q==='sid'){o.shul='home';break}
  /* at the front door: my key, and anything I left in a pocket */
  if(o.pock.length){await pocketS(o.pock,1);if(gone())return}
  if(!o.door){await beltS();if(gone())return}
  o.shul='shul';break}
 /* kept for Shabbat day: what was left in a pocket, the belt, and whether the urn is on (dawn_shab_door_<who>, 1 or 0), and the other things that were on or off */
 LS.set('shab_door_'+S.who,{left:o.pock,found:o.found||[],belt:o.door||o.shul==='shul'?1:0,urn:o.urn?1:0,bath:o.lamp?1:0,bedlamp:o.bedlamp?1:0,tv:o.tv?1:0,phone:o.phone?1:0,fridge:o.fridge?1:0,hot:o.pot===1&&o.plate?1:0});

 /* ---- Lecha Dodi. I follow in the siddur, and at the last verse I turn to the door (Shabbat 5:14) ---- */
 {const inS=o.shul==='shul';let i=-1,turned=0,ok=0,c=`${inS?'We':'I'} sing six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.`,s='',bad=0;
  const verse=()=>{const[h,t,e]=DODI9[i];c=`<span class="he" style="display:block;font-size:21px">${h}</span>${t}`;s=e},
   cxS=()=>turned?1510:512,
   /* the shul, and behind me its doors. Drawn until the back of the shul is painted */
   backW=`<g><path d="M1024 -900H3200V1120H1024Z" fill="#f0d3a0"/><path d="M1024 1120H3200V2400H1024Z" fill="#b9793f"/><path d="M1024 860H3200V1120H1024Z" fill="#a86a38" ${INK7}/>${[...Array(14)].map((_,j)=>`<path d="M${1060+j*150} 884H${1180+j*150}V1096H${1060+j*150}Z" fill="#b9793f" ${INK7s}/>`).join('')}<path d="M1024 120H3200M1024 90H3200" stroke="#a86a38" stroke-width="16"/><path d="M1270 1130V560A240 240 0 0 1 1750 560V1130Z" fill="#8a5a30" ${INK7}/><path d="M1300 1130V566A210 210 0 0 1 1720 566V1130Z" fill="#1d2654"/><path d="M1300 470H1720V1130H1300Z" fill="#a86a38" ${INK7}/><path d="M1300 470A210 180 0 0 1 1720 470Z" fill="#26336b" ${INK7}/><path d="M1510 300V470M1380 330L1510 470L1640 330" fill="none" stroke="#8a5a30" stroke-width="9"/><g fill="#e8e2c8"><circle cx="1420" cy="380" r="4"/><circle cx="1580" cy="370" r="5"/><circle cx="1660" cy="430" r="4"/></g><path d="M1510 470V1130" stroke="#3a2417" stroke-width="6"/>${[1325,1530].map(x=>`<path d="M${x} 500H${x+160}V760H${x}ZM${x} 800H${x+160}V1090H${x}Z" fill="#b9793f" ${INK7s}/>`).join('')}<circle cx="1488" cy="800" r="12" fill="#e8c25a" ${INK7s}/><circle cx="1532" cy="800" r="12" fill="#e8c25a" ${INK7s}/><g ${INK7s}><path d="M1180 640v-60M1840 640v-60" stroke="#8a5a30" stroke-width="8"/><circle cx="1180" cy="560" r="34" fill="#fff0b8"/><circle cx="1840" cy="560" r="34" fill="#fff0b8"/></g><path d="M1270 1130H1750L1900 2400H1120Z" fill="#8f2f3a" ${INK7s}/><path d="M1310 1130H1710L1830 2400H1190Z" fill="none" stroke="#d9b35a" stroke-width="6"/></g>`,
   draw=()=>{shulView(0,'sf');const sv=$('#shul svg');sv.insertAdjacentHTML('afterbegin',backW);sv.insertAdjacentHTML('beforeend','<g id="tp7"></g>');
    shulFit=()=>{const k=Math.max((vh-86)/1536,vw/1024),b=vh-86;sv.style.cssText=`width:${1024*k}px;height:${1536*k}px;left:${vw>vh?vw/2-cxS()*k:vw/2-cxS()*k}px;top:${b-1536*k}px;overflow:visible;transition:left .9s ease-in-out`;
     const hw=Math.min(vw/2/k,500),x=cxS()+(turned?-1:1)*(hw-62),sx=W?-1:1;
     put('tp7',turned===2?'':`<g class="tp" data-g="turn" tabindex="0" role="button" aria-label="${turned?'Turn back to the ark':'Turn round to the door'}"><circle cx="${x}" cy="1010" r="52" fill="#fff6e2" ${INK7}/><path d="M${x-22} 1030Q${x-22} 984 ${x+2} 984Q${x+24} 984 ${x+24} 1012M${x+10} 1006L${x+24} 1028L${x+38} 1006" fill="none" stroke="#3a2417" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" ${turned?`transform="translate(${2*x} 0) scale(-1 1)"`:''}/><rect x="${x-60}" y="950" width="120" height="120" fill="#0000"/></g>`
      +(turned?'':`<g class="tp" data-g="sid" tabindex="0" role="button" aria-label="My siddur. Turn the page"><ellipse cx="${512+sx*64}" cy="1420" rx="100" ry="16" fill="#2a1408" opacity=".3"/><g data-near="1">${pic('o_siddur',512+sx*64-96,1236,192,185)}</g><circle cx="${512+sx*64}" cy="1330" r="13" fill="#fff" stroke="#3a2417" stroke-width="3"/></g>`))};shulFit()};
  if(inS)await next(()=>{S.t=LIGHTF+25;$('#clk').textContent=clock();draw()});else{S.t=LIGHTF+25;when='dusk'}if(gone())return;
  for(;;){if(inS){if(bad){A.no();helped('shab');wrongCap()}q=await pickOne(c,s,[])}
   else{tell(c,s,bad);q=await look(()=>sidArt()+(ok?'':tpH('living','turn',962,280,180,350,'Turn to the front door'))+tpH('living','sid',622,488,106,92,'My siddur. Turn the page'),()=>'My candles, and Lecha Dodi.')}
   if(gone())return;bad=0;
   if(q==='sid'){if(ok)break;if(i===3){bad=1;c='She’s coming in behind '+(inS?'us':'me')+'. I turn to the door to welcome her.';s='';continue}i++;A.page();hum9([[392,440,494,440],[440,494,523,494],[494,523,587,523],[523,494,440,392]][i]);verse();continue}
   if(ok){turned=0;if(inS){shulFit();await wait(700)}c='Then the Amidah. Tonight I ask for nothing, because it is Shabbat.';s='Peninei Halacha, Shabbat 5:11';if(gone())return;ok=2;continue}
   if(i<3){if(inS){turned=2;shulFit();cap('Not yet. At the last verse we turn to the door.');await wait(1500);if(gone())return;turned=0;shulFit()}c='At the last verse I turn to the door.';s=i<0?'First the siddur.':'';if(i>=0){const b=c;verse();s=b}continue}
   ok=1;turned=1;A.cloth();if(inS){shulFit();await wait(900);if(gone())return}else{hx=HMID.living+330;cur='living';ok=2}
   hum9([523,587,659,587,523]);c='I turn to the door and bow as she comes in: “Bo’i chalah, bo’i chalah.” Come in, bride.';s=inS?'':'Then my siddur again. In the Amidah tonight I ask for nothing, because it is Shabbat.'}
  A.page();
  if(inS){turned=2;$('#shul svg').insertAdjacentHTML('beforeend',`<ellipse cx="1510" cy="1322" rx="130" ry="18" fill="#2a1408" opacity=".3"/>${whoAt('shul_door',W?'fw0':'fm1',1510,1320)}`);shulFit();q=await pickOne(`After davening, ${W?'the woman who sits beside me':'the man who sits beside me'} turns to me.`,'',[['ss','“Shabbat shalom!”'],['gs','“Good Shabbos!”']]);if(gone())return}}

 /* ---- the table: Shalom Aleichem, Kiddush, washing, Hamotzi. Peninei Halacha, Shabbat 6 and 7 ---- */
 if(!o.path&&o.shul==='shul'){await next(()=>{});if(gone())return;await shPorch(shabMe(),gone);if(gone())return}
 await shRabbi(next,gone);if(gone())return;LS.set('shab_paste',1);/* shabbat-at-home.js */
 /* about one Friday in three the power goes off during supper. Chosen once, and kept with my answers; a test asks for it with dawn_power */
 o.pow=await kept(async()=>{const f=LS.get('power',null);return f!=null?+!!f:navigator.webdriver?0:+(Math.random()<1/3)})?0:null;if(gone())return;
 o.cand=1;o.guest=1;when='night';S.t=LIGHTF+80;
 if(!o.table){hx=HMID.living;cur='living';await next(()=>near('living','_n',[612,470,640],me(398,750,'living')));if(gone())return;await layTable('_n',`${pal}: “We can lay it together.”`);if(gone())return}
 await next(()=>T9(items()));if(gone())return;
 await pourK('We sing Shalom Aleichem, to the angels who walked us home.','Then Kiddush. I hold the bottle over the cup until it’s full.');if(gone())return;
 cap('');await tap9('','',['cup'],{bread:'The challot stay covered while I say Kiddush over the wine, so that they aren’t passed over.',wine:'The cup is full.',salt:'Kiddush comes first.'});if(gone())return;
 cap('','');await sayIt('kiddush');if(gone())return;A.good(3);FT.wine=0;T9(items());
 await tap9(`${pal}: “Amen.”`,'Now I drink.',['cup'],{x:'First I drink. Kiddush is over the wine.'});if(gone())return;sipIt();FT.cup=0;FT.cupOn=0;FT.natla=1;T9(items());
 await tap9(`I drink most of the cup, and pour some for ${hs}.`,'Next comes bread, so I wash.',['natla'],{x:'I wash my hands before Hamotzi.'});if(gone())return;
 await breadF();if(gone())return;

 /* ---- supper is in the kitchen, and I go and get it. What I left undone decides what we eat.
    A fridge whose light wasn't seen to may not be opened or closed on Shabbat (17:9) ---- */
 o.brought=[];hx=HMID.living;cur='living';
 /* ---- the power goes off, and comes back. From Rabbi Melamed, Peninei Halacha, Shabbat, read on ph.yhb.org.il on 1 January 2027:
    26:6 (and 17:5): when the power fails in a whole neighbourhood it may be repaired on Shabbat, because there are ill people who depend on electrical machines. Since it was
      repaired permissibly, everybody may benefit, and food that cooled on the hot plate and warmed up again may be eaten.
    25:2: what somebody who isn't Jewish lights for himself I may benefit from, and I don't ask him to light it for me. 17:2: I switch nothing on. 23:5: candlesticks are muktzeh ---- */
 const PWNO={board:['The switches for the whole house. On Shabbat I don’t touch them.','Peninei Halacha, Shabbat 17:2'],torch:['A torch is electric too. I don’t switch it on.','Peninei Halacha, Shabbat 17:2'],cands:['The candles stay where they are. They’re muktzeh. I eat and talk by their light.','Peninei Halacha, Shabbat 23:5']};
 /* across the road, from my front door. Every window is dark, and next door to them a gas lamp is lit */
 async function roadDark(){const k=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="#12163a"/>`;
  next9(()=>{easel(1190,897,690,pic('street_dusk',0,0,1190,897)+k(716,494,58,84)+k(119,540,20,78)+k(143,540,20,78)+`<rect x="-3000" y="-3000" width="8000" height="8000" fill="#080b2a" opacity=".62"/><circle class="gl7" cx="510" cy="600" r="210" fill="#ffd98a" opacity=".5"/>
   <g transform="translate(510 628) scale(.9)" ${INKF}><path d="M-15 0h30l-4 -12h-22z" fill="#3f6f96"/><path d="M-9 -12q-9 -24 0 -36h18q9 12 0 36z" fill="#fff2b8"/><path d="M-4 -14q-5 -14 4 -24q9 10 4 24z" fill="#ffb43c" stroke="none"/><path d="M-12 -48h24l-4 -8h-16z" fill="#8b93a0"/><path d="M-11 -52q0 -24 11 -24t11 24" fill="none"/></g>`
   +TP('gas',462,545,100,100,'The gas lamp on their garden wall')+`<g ${INKF} stroke-width="3"><path d="M704 -400H1400V1800H704Z" fill="#123f48"/><path d="M736 300H960V560H736ZM736 620H960V1000H736Z" fill="#0e343c"/><circle cx="722" cy="590" r="9" fill="#b8903c"/></g>`+TP('in',684,440,76,300,'My front door. Close it'));lookAt(600,590,440)});
  let c='The whole road is dark.',sub='';for(;;){q=await pickOne(c,sub,[]);if(gone()||q!=='gas')return;c='They aren’t Jewish, and they lit it for themselves. If its light reaches me I may use it. I don’t ask them to light one for me.';sub='Peninei Halacha, Shabbat 25:2'}}
 function next9(fn){$('#panel').innerHTML='';cap('');fn();$('#clk').textContent=clock()}
 async function powerOut(){
  cap('','');await wait(rewinding()?0:900);if(gone())return;A.click();A.tone(150,.6,.07,0,'sine',48);o.pow=1;T9(items());
  await okay('The power has gone off.','Only my Shabbat candles are still burning.','Stand up carefully');if(gone())return;
  o.brought=o.made?['salad']:[];tell(`Supper is in the kitchen. I leave the candles here with ${pal}.`);await next(()=>house());if(gone())return;
  for(;;){const sal=o.fridge&&o.hand!=='salad'&&!o.brought.includes('salad');
   q=await look(()=>tpH('living','table',466,400,150,180,'The table')+tpH('living','cands',622,380,100,120,'The Shabbat candles')+tpH('living','door',980,290,170,340,'The front door. Look outside')+tpH('kit','board',286,370,104,90,'The switches for the whole house')
     +tpH('kit','torch',676,420,100,80,'The torch')+(sal?tpH('kit','fridge',...JOBSF.fridge[1],'The fridge'):'')+(o.pot===1?tpH('kit','hot',...JOBSF.hot[1],'The pot on the hot plate'):''),
    ()=>o.hand?'My hands are full. Back to the table.':o.looked?'We can sit down and eat.':'It’s dark. I walk slowly.');if(gone())return;
   if(PWNO[q]){tell(...PWNO[q],1);continue}
   if(q==='door'){o.looked=1;await roadDark();if(gone())return;continue}
   if(q==='hot'){tell('The hot plate went off with everything else. I leave the pot where it is.');continue}
   if(o.hand&&q!=='table'){tell('One dish at a time.');continue}
   if(q==='fridge'){o.fr=1;A.latch();near('kit',rn('kit'),FRIDGE_Z,fridgeSpots(['salad'])+fridgeDoor());q=await pickOne('The salad is cold anyway.','',[]);if(gone())return;o.fr=0;A.latch();if(q==='f_salad')o.hand='salad';continue}
   if(o.hand){o.brought.push(o.hand);o.salad=2;o.hand='';A.clink?A.clink():A.cloth();continue}
   break}
  /* we eat by candlelight, and then it comes back by itself */
  S.t+=10;FT.food=[...o.brought];await next(()=>T9(items()+TP('cands',165,800,120,210,'The Shabbat candles')));if(gone())return;
  await tap9('We eat by the light of the candles.','That’s one of the things they’re for.',FT.food.length?['salad']:['bread'],{cands:PWNO.cands[0],bread:'I’ve had challah. Now the salad.'});if(gone())return;bite();await wait(rewinding()?0:1300);if(gone())return;
  A.click();A.tone(50,.7,.07,0,'sine',150);o.pow=2;S.t+=25;T9(items());
  await okay('The power is back, all along the road.','There are ill people who need it, so it may be repaired on Shabbat. Then everyone may use it. Peninei Halacha, Shabbat 26:6','See to the food');if(gone())return;
  o.fed=o.brought;o.hand='';hx=HMID.living;cur='living';
  tell(!o.tv?'The television has come on again, because I left it on before Shabbat.':o.pot===1&&o.plate?'The hot plate is on again. The pot is warming up.':'')}
 const nightSpots=()=>leftTP()+(o.paper?'':paperTP()),
  reachN=k=>{if(reach(k))return true;if(k==='roll'){tell('The paper is still on its roll, and on Shabbat I don’t tear it along its holes. I use tissues.','Peninei Halacha, Shabbat 13:11',1);return true}
   if(k==='drawer'||k==='box'){does[k]();said=null;if(k==='box'){o.paper='night';o.pp=0}return true}return false};
 if(o.pow===0){await powerOut();if(gone())return}
 if(!o.phone){A.buzz();tell('My phone is buzzing in the bedroom. I don’t touch it until tomorrow night.')}
 await next(()=>house());if(gone())return;
 await fetchF(nightSpots,reachN);if(gone())return;
 FT.food=[...o.brought];await next(()=>T9(items()));if(gone())return;
 {let c='Hamotzi covers everything I eat with the bread.';while(FT.food.length){q=await pickOne(c,'',[]);if(gone())return;if(q==='bread'){bite();c='';continue}A.tone(1250,.12,.04);A.tone(1600,.1,.03,.12);bite();FT.food=FT.food.filter(z=>z!==q);c='';T9(items())}
  if(!o.brought.length){await tap9('Supper is challah tonight.','',['bread']);if(gone())return;bite()}}
 FT.br='';
 /* a dvar Torah at the table */
 await fridayDvar(gone,o,pal,T9);if(gone())return;
 /* zemirot: I choose which. Any of them is right */
 {const ZM={menuchah:['Menuchah Vesimchah','מְנוּחָה וְשִׂמְחָה אוֹר לַיְּהוּדִים, יוֹם שַׁבָּתוֹן יוֹם מַחֲמַדִּים','Menuchah vesimchah or laYehudim, yom Shabbaton yom machamadim','It says that Shabbat is rest and joy, and that keeping it says Hashem made the world in six days.'],
   tzur:['Tzur Mishelo','צוּר מִשֶּׁלּוֹ אָכַלְנוּ, בָּרְכוּ אֱמוּנַי, שָׂבַעְנוּ וְהוֹתַרְנוּ כִּדְבַר ה׳','Tzur mishelo achalnu, barchu emunai, savanu vehotarnu kidvar Hashem','It thanks Hashem for the food we have eaten, in the same order as Birkat Hamazon.'],
   yomzeh:['Yom Zeh LeYisrael','יוֹם זֶה לְיִשְׂרָאֵל אוֹרָה וְשִׂמְחָה, שַׁבַּת מְנוּחָה','Yom zeh leYisrael orah vesimchah, Shabbat menuchah','It says that this day is light and joy for Israel, a Shabbat of rest.']};
  const K=Object.keys(ZM);let z='';for(;;){T9(K.map((k,i)=>mDrawn(k,ZM[k][0],[225,670,450][i],[1198,1198,1376][i],320,160,pageArt([65,510,290][i],[1042,1042,1220][i],320,154,ZM[k][0],z===k))).join(''),z?[60,1020,780,380]:[30,700,840,700]);
   q=await pickOne(z?`<span class="he" style="display:block;font-size:21px">${ZM[z][1]}</span>${ZM[z][2]}`:'At the Shabbat table we sing zemirot. Here are three.',z?ZM[z][3]:'',z?[['sing','Sing this one',1]]:[]);if(gone())return;if(q==='sing')break;z=q;A.page()}
  o.zemer=z;cap(`<span class="he" style="display:block;font-size:21px">${ZM[z][1]}</span>${ZM[z][2]}`);$('#panel').innerHTML='';hum9([392,494,587,494,523,440,392]);await wait(rewinding()?0:2300);if(gone())return}
 /* there is no zimun tonight, because of who is at the table: me and one friend. The zimun itself is at Ezra's lunch (shabbat-day.js). Berakhot 5:1 */
 T9(mDrawn('bent','My bentcher. Bentsh',500,1286,360,240,pageArt(320,1050,360,230,'Birkat Hamazon',0)));await tap9('Three men who eat bread together say a zimun first. There are two of us, so there isn’t one.','On Shabbat we add Retzei to Birkat Hamazon.',['bent']);if(gone())return;
 cap('','');{const was=MADD.retzei;MADD.retzei=['Retzei',SAY.retzei.ph];try{await mealBentsh(['retzei'],{day:['shab']})}finally{MADD.retzei=was}}if(gone())return;

 /* ---- to bed. Before it I use the bathroom ---- */
 o.guest=0;S.t=LIGHTF+230;tell(`${pal} walks home.`,o.paper?'':'Before bed, the bathroom.');hx=HMID.living;cur='living';await next(()=>house());if(gone())return;
 for(;;){q=await look(()=>nightSpots()+(!o.paper?'':tpH('bath','basin',200,408,130,62,'The basin'))+tpH('bed','sleep',300,470,160,200,'My bed'),()=>'Shabbat shalom.');if(gone())return;
  if(reachN(q))continue;if(q==='basin'){A.water();continue}
  if(!o.paper){tell('First the bathroom.');continue}break}
 S.t=LIGHTF+250;room('bed','_n',me(430,712,'bed'));Z=[400,390,780];shulFit();
 await okay(o.bedlamp?'My room is dark, because I switched the lamp off before Shabbat.':'My bedside lamp is still on. I don’t touch it, and it stays on all night.','','Go to sleep');if(gone())return;
 const ALLF=Object.keys(JOBSF).filter(k=>JOBSF[k][4]),got=ALLF.filter(k=>k==='paper'?o.paper&&o.paper!=='night':k==='hot'?o.pot===1&&o.plate:k==='table'?o.before:o[k]&&(k!=='door'||!(o.found||o.pock).length)).length;
 yearEnd('Friday night',[`Before Shabbat I took care of ${got} of the ${ALLF.length} things at home.${o.lamp?'':' The bathroom light stayed off.'}`,'I lit the candles, made Kiddush, and said Hamotzi over two challot.',...(o.pow===2?['The power went off for a while, and we ate by the light of the candles.']:[]),...(o.dv?[o.dv]:[])],'Live this Friday again',()=>openYear(S.who,'shab'))})()}
document.head.insertAdjacentHTML('beforeend','<style>.pln{display:flex;gap:5px}.pln button{flex:1 1 0;min-width:0;height:48px;border-radius:12px;overflow:hidden;background:#cfe0e8;border:2.5px solid #0000;padding:0;display:grid;place-items:center}.pln img{width:100%;height:100%;object-fit:cover;object-position:50% 62%;display:block;min-height:0}.pln img.ct{object-fit:contain;padding:3px;background:#2b3470}.pln svg{width:34px;height:40px}.pln button[aria-current]{border-color:#ffc75e;box-shadow:0 0 0 1.500px #ffc75e}#panel:has(.pln){padding:10px 12px 12px}#panel:has(.pln) .und{margin:0 2px 7px;font-size:16px}.lst9 h3{margin-bottom:4px!important}.lst9 p{margin:0 0 5px!important;font-size:15px!important;line-height:1.32!important}.lst9 p b{display:block;color:#7a4a2c;font-size:14px}.lst9 span{display:block;padding-left:1.3em;text-indent:-1.3em}.lst9 .dn{color:#6f6a5c}@media(max-height:620px){.lst9 p{font-size:13px!important;line-height:1.17!important;margin-bottom:1px!important}.lst9 p b{font-size:12px}.pln button{height:44px}}</style>');
