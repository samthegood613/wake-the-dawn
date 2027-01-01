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
 JOBSF={bedlamp:['bed',[196,346,128,112],'My bedside lamp',1,1],fridge:['kit',[86,243,118,520],'The fridge',3,1],urn:['kit',[396,380,100,100],'The urn',3,1],lamp:['bath',[2,250,96,96],'The light switch',1,1],paper:['bath',[386,452,84,88],'The paper',4,1],shower:['bath',[30,352,110,170],'The towel',14,1],
  clothes:['bed',[672,236,128,350],'The cupboard',8,1],phone:['bed',[470,430,100,100],'My phone, on the bed',2,1],table:['living',[516,426,212,190],'The table',10,1],
  door:['living',[962,280,180,350],'The front door',4,1],tv:['living',[792,392,168,104],'The television',1,1],books:['living',[318,196,112,236],'The bookshelf',12,0]},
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
 CHALF=[522,497,84],WINEF=[478,478,15.5],CUPF=[570,498,29],SALTF=[599,499,13],SALADF=[629,500,36],URNW=40,URNG=[[100,200],[41,141],109,8],
 THINGF={key:()=>pic('o_keys',-6,-13,12,12.5),tissue:()=>'<path d="M-6 0l1.500 -9 4.500 2.500 4.500 -2.500 1.500 9z" fill="#fff"/>',coins:()=>'<circle cx="-2.500" cy="-3.500" r="3.500" fill="#d8b04a"/><circle cx="3" cy="-3" r="3.500" fill="#c9c9c9"/>',phone:()=>'<rect x="-4" y="-14" width="8" height="14" rx="1.500" fill="#2b2f3a"/>'};
/* Shabbat morning (shabbat-day.js) stands at the same door and puts on the same belt: the door with its shelf, the belt held up close
   (a picture needs a <g id="blt">), and the question of how the key comes with me */
const atDoor=(x='',n='')=>{const Wd=ROOMS.living[1];easel(Wd,800,Wd/2,roomPic('living',n)+`<path d="M944 372h86l-5 8h-76z" fill="#b8874f" ${INKF}/><path d="M953 380l4 13M1020 380l-4 13" fill="none" ${INKF}/>`+x);Z=[985,420,430];shulFit();$('#clk').textContent=clock()},
 beltArt=on=>`<g transform="translate(975 290)"><rect x="-130" y="-66" width="260" height="132" rx="18" fill="#fbf3df" stroke="#6b5326" stroke-width="3"/>${pic(on?'sh_belt':'sh_belt0',-112,-52,224,103.800)}</g>`;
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
async function fridayDvar(gone,o,pal,W){const ks=[...(o.read?[o.read]:[]),...learnt().filter(k=>dvOf(k)).slice(-4)];let k=0;
 if(ks.length)k=await pickOne('Before we sing, we share some Torah.','What shall I share?',[...ks.map(q=>[q,dvOf(q).t]),['hear',`I ask ${pal} to share`]]);if(gone())return;
 if(!k||k==='hear'){await okay(`${pal}: “I read something this week.”`,'','Listen');if(gone())return;await shabPage('angels','Thank you');if(gone())return;o.dv=`${pal} shared a dvar Torah from Shabbat 119b.`;return}
 const d=dvOf(k);await shabPage(k,d.take?'What do I take from it?':'Share it',{c:'I tell it in a few words.'});if(gone())return;
 if(d.take){const t=await pickOne('What do I take from it?','',d.take.map((q,i)=>[i,q]));if(gone())return;await okay('“'+d.take[t]+'”','',`Thank ${pal} for listening`);if(gone())return}
 o.dv=`I shared a dvar Torah from ${k==='thanks'?'an essay by Rabbi Sacks':d.ref.replace('Rabbi Tarfon, ','')}.`}
async function shakeOut(gone,a,show){const m=MUKF(a);if(!m.length)return;
 const one=m.length===1&&m[0]==='phone',w=m.map(k=>k==='coins'?'coins':'my phone').join(' and ');
 await until('shab',`How ${one?'does my phone':'do '+w} come out?`,'',[['lift',`I take ${one?'it':'them'} out with my hand`],['shake',`I shake ${one?'it':'them'} out`]],'shake',{lift:`${w[0].toUpperCase()+w.slice(1)} ${one?'is':'are'} muktzeh, set aside on Shabbat, so I don’t pick ${one?'it':'them'} up.`});if(gone())return;
 A.click();show(m);await okay(`${one?'It stays':'They stay'} by the door until after Shabbat.`,'Peninei Halacha, Shabbat 23:5','Good')}
async function shabKey(gone,lead){put('blt',beltArt(0));
 await until('shab',lead,'How does my house key come with me?',[['pocket','In my pocket'],['hang','Hanging from my belt'],['clasp','As the belt’s buckle']],'clasp',KEYWHY);if(gone())return;
 await pickOne('','',[['ok','Clip the key in',1]]);if(gone())return;
 put('blt',beltArt(1));A.click();await okay('The key is the buckle, so I’m wearing it and not carrying it.','','Put the belt on')}
Object.assign(A,{/* a television in the room: voices with no words, kept low */
 telly(){for(let i=0;i<6;i++)this.noise(320+Math.random()*520,.14+Math.random()*.2,.07,i*.26+Math.random()*.12,2.4,'bandpass',300+Math.random()*420);if(Math.random()<.4)this.tone(392+Math.random()*200,.5,.012,.3)}});
function shabbatF(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',pal=W?'Noa':'Ezra',hs=W?'her':'him';let q,night=false;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  left=()=>LIGHTF-S.t,tick=m=>{S.t=Math.min(LIGHTF,S.t+m);$('#clk').textContent=clock()},
  dim=(n,s)=>n&&s?`<g filter="url(#ntf)">${s}</g>`:s,
  /* me, in the clothes I chose, and wearing the belt once it is on */
  me=(x,y,H,pose='stand')=>{/* once I've changed, my Shabbat clothes are the painted ones */if(o.clothes&&pose==='stand'){const k=shabMe(),[w,h]=META[k],fw=H*w/h,s=k.includes('_shabs'),bw=fw*(W?s?.36:.37:.48);return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-fw/2,y-H,fw,H)}${o.bk===2?pic('sh_beltw',x+(s?fw*.085:0)-bw/2,y-H*(W?s?.585:.672:.588),bw,bw*128/520,'data-belt="1"'):''}`}let k=S.who+'_'+pose+(o.out||'');if(!IMG[k])k=S.who+'_stand'+(o.out||'');const [w,h]=META[k]||META[k.replace(o.out||'~','')]||META[S.who+'_stand'],fw=H*w/h,L=x-fw/2,T=y-H,bw=fw*(W?.36:.52);
   return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,L,T,fw,H)}${o.bk===2&&k.includes('_stand')?pic('sh_beltw',L+fw*(W?.585:.54)-bw/2,T+H*(W?.415:.44),bw,bw*128/520,'data-belt="1"'):''}`},
  /* ---- what each room shows now. Every picture is drawn from what I have done, so what I do stays done ---- */
  /* the table: the cloth, the challot on their board, their cover, the cup and the wine, the salt. The salad stands in front of the candles' tray, so it is drawn after them (living) */
  /* a painted thing, standing with the middle of its foot on x,y */
  prop=(k,x,y,w,a='')=>{const [pw,ph]=META[k],h=w*ph/pw;return pic(k,x-w/2,y-h,w,h,`data-p="${k.slice(3)}" ${a}`)},
  tableOn=n=>{const T=o.tab||[],h=k=>T.includes(k);let s='',t='';
   if(h('cloth'))s+=`<g clip-path="url(#tcl)"><path d="M459 478A138 22.500 0 0 0 735 478L733 507Q700 524 665 520Q630 529 597 525Q560 530 528 521Q495 523 461 507Z" fill="#f1ece0" ${INKF}/><ellipse cx="597" cy="478" rx="138" ry="22.500" fill="#fffdf6" ${INKF}/><path d="M520 505q4 8 2 16M597 503v22M672 505q-3 8 -1 15" fill="none" stroke="#b9ad98" stroke-width="1.500"/></g>`;
   if(h('cup'))s+=prop('sh_wine',WINEF[0],WINEF[1],WINEF[2]);
   if(h('two'))s+=prop(o.cut?'sh_challot_cut':h('cover')?'sh_challot_cover':'sh_challot',CHALF[0],CHALF[1],CHALF[2]);
   if(h('cup'))t+=prop('sh_kcup',CUPF[0],CUPF[1],CUPF[2]);
   if(h('salt'))t+=prop('sh_salt',SALTF[0],SALTF[1],SALTF[2]);
   return dim(n,s)+(h('cloth')?pic('sh_vase'+n,578,448,44,32):'')+dim(n,t)},
  /* beside the front door: the shelf my Shabbat belt lies on, and the dish my pockets are emptied into */
  doorIn=n=>{const D=o.dish||[],k=o.bk||0;return dim(n,`<path d="M944 372h86l-5 8h-76z" fill="#b8874f" ${INKF}/><path d="M953 380l4 13M1020 380l-4 13" fill="none" ${INKF}/>${k<2?pic(k?'sh_belt':'sh_belt0',951,341,72,33.4):''}<ellipse cx="968" cy="497" rx="30" ry="5.500" fill="#cfd6dc" ${INKF}/>${D.filter(q=>q!=='key'||!k).map((q,i)=>`<g transform="translate(${949+i*13} 496)" stroke="#3a3530" stroke-width="1.200">${THINGF[q]()}</g>`).join('')}<path d="M938 497q30 10 60 0" fill="none" ${INKF}/>${onFloor(o.flr||[])}`)},
  living=n=>(o.clr?pic('sh_tab'+n,620,412,82,80):'')+tableOn(n)+`<g id="drs">${doorIn(n)}</g>`+(o.cand!=null?`<rect width="1200" height="800" fill="#141a45" opacity="${o.cand?.34:.2}"/>`:'')+(o.tv?'':TVON)
   +(o.cand!=null?(o.cand?'<circle class="gl7" cx="672" cy="385" r="230" fill="#ffc75e" opacity=".5"/>':'')+pic('sh_candles'+o.cand,622,490-(o.cand?134.4:127),100,o.cand?134.4:127):'')+(o.salad===2?dim(n,prop('sh_salad',SALADF[0],SALADF[1],SALADF[2])):''),
  /* the bathroom: the switch, the paper or the tissues, the drawer under the basin, and the mirror after a shower. Unlit, it is dark */
  bath=n=>{const p=o.pp||0;let s=`<g ${INKF}><rect x="32" y="284" width="20" height="30" rx="3" fill="#f3ead6"/><rect x="37.500" y="${o.lamp?290:300}" width="9" height="9" rx="1.500" fill="#d8ccb0"/></g>`;
   if(o.paper==='box')s+=pic('sh_noroll',408,474,40,52);
   if(p===1||p===2)s+=`<path d="M178 510h179v16h-179z" fill="#4a3018"/>${p===1?pic('sh_tissues',238,490,54,47.6):''}<g ${INKF}><path d="M172 524h191v44h-191z" fill="#c99b62"/><circle cx="212" cy="546" r="3.500" fill="#b8903c"/><circle cx="322" cy="546" r="3.500" fill="#b8903c"/></g>`;
   if(o.paper==='box'||p>1)s+=pic('sh_tissues',453,445,54,47.6);
   if(o.paper==='tear')s+=`<g ${INKF} stroke-width="1.200">${[489,486,483].map(y=>`<path d="M464 ${y}l5 -7h24l5 7z" fill="#fff"/>`).join('')}</g>`;
   if(o.shower)s+='<path d="M214 376V250a55 52 0 0 1 110 0V376Z" fill="#fff" opacity=".6"/>';
   return dim(n,s)+(o.lamp?'':`<rect width="533" height="800" fill="#10163c" opacity="${night?.8:.58}"/><path d="M167 262h22l2 32h-26zM344 262h22l2 32h-26z" fill="#77746c"/>`)},
  /* the kitchen: the urn on the counter, or at the tap being filled, with its red light once it is on; and the fridge when it is open (fridge-open.js) */
  /* the painted urn, with its water drawn in the glass up its front and its red light; run is the urn at the tap with its lid off, filling */
  urn=(x,y,lvl,on,run)=>{const k=run?'sh_urn_open':'sh_urn',w=URNW,f=w/META.sh_urn[0],H=META[k][1]*f,[a,b]=run?URNG[1]:URNG[0],gy=y-H+a*f,gh=(b-a)*f,gx=x-w/2+URNG[2]*f,gw=URNG[3]*f;
   return prop(k,x,y,w)+`<rect x="${gx}" y="${gy+gh*(1-lvl)}" width="${gw}" height="${gh*lvl}" fill="#3f9be0" opacity=".8">${run?`<animate attributeName="height" from="0" to="${gh}" dur="1.8s" fill="freeze"/><animate attributeName="y" from="${gy+gh}" to="${gy}" dur="1.8s" fill="freeze"/>`:''}</rect>${run?'':`<circle cx="${x+w*.42}" cy="${y-H*.17}" r="1.800" fill="${on?'#ff3b2f':'#6b2a2a'}" stroke="#4a3018" stroke-width=".600"/>`}`},
  kitOn=n=>{const u=o.us||0;return dim(n,u===1?`<path d="M611 408v${476-META.sh_urn_open[1]*URNW/META.sh_urn[0]-406}" stroke="#5aa9de" stroke-width="4" stroke-linecap="round"><animate attributeName="opacity" values="1;.5;1" dur=".5s" repeatCount="indefinite"/></path>${urn(606,476,1,0,1)}${prop('sh_urn_lid',512,475,URNW*.72)}`:urn(444,474,u?1:0,o.urn))+(o.urn?`<circle cx="${444+URNW*.42}" cy="${474-URNW*META.sh_urn[1]/META.sh_urn[0]*.17}" r="8" fill="#ff3b2f" opacity=".35"/>`:'')+(o.fr?fridgeOpen({lit:!o.fridge,items:Object.keys(FRIDGE_FOOD).filter(k=>k!=='salad'||!o.salad),night:!!n}):'')},
  /* the bedside lamp is painted lit by day and unlit at night */
  bedLamp=n=>n?(o.bedlamp?'':'<path d="M250 371H284L293 408H242Z" fill="#ffe6a8" stroke="#8a6a3a" stroke-width="1.500"/><circle class="gl7" cx="267" cy="392" r="130" fill="#ffc75e" opacity=".5"/>'):o.bedlamp?'<ellipse cx="267" cy="352" rx="74" ry="66" fill="#a08c70" opacity=".22"/><path d="M250 371H284L293 408H242Z" fill="#b3a68f" stroke="#6b5a42" stroke-width="1.500"/>':'',
  bedOn=n=>bedLamp(n)+(o.phone||n?'':`<g ${INKF} stroke-width="1.500"><path d="M503 480l27 -6l10 13l-28 7z" fill="#2b2f3a"/><path d="M507.500 480.500l20 -4.500l7 9l-21 5z" fill="${o.phoff?'#3a3f4c':'#9fc4ff'}" stroke="none"/></g>`),
  state=(k,n)=>k==='living'?living(n):k==='bath'?bath(n):k==='kit'?kitOn(n):bedOn(n),
  /* a room is wider than a phone, so I drag it to look round. Where I was looking is kept for each room */
  seen={},room=(k,n='',x='',drag)=>{night=n==='_n';if(k==='bath'&&!o.lamp)n='';const Wd=ROOMS[k][1];easel(Wd,800,Wd/2,DEFSF+roomPic(k,n)+state(k,n)+x);$('#clk').textContent=clock();if(!drag)return;
   const sv=$('#shul svg'),fit=shulFit,lim=v=>Math.min(0,Math.max(innerWidth-sv.getBoundingClientRect().width,v));let x0=null,l0=0,mv=0;
   shulFit=()=>{fit();if(seen[k]!=null)sv.style.left=lim(seen[k])+'px'};shulFit();sv.style.touchAction='none';
   sv.onpointerdown=e=>{x0=e.clientX;l0=parseFloat(sv.style.left)||0;mv=0};sv.onpointerup=sv.onpointercancel=()=>{x0=null};
   sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(mv){seen[k]=lim(l0+d);sv.style.left=seen[k]+'px'}};
   sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true)},
  near=(k,n,z,x='')=>{room(k,n,x);if(z===FRIDGE_Z)return fridgeNear();Z=z;shulFit()},
  spots=k=>Object.entries(JOBSF).filter(([j,v])=>v[0]===k&&!o[j]).map(([j,[r,[x,y,w,h],t]])=>TP(j,x,y,w,h,t)).join(''),
  und=(t,sub,b)=>{const p=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit&&shulFit()}return p},
  /* the front door, close to: the shelf, the dish and the belt */
  doorSc=(n,x='')=>near('living',n,[985,420,430],x),
  /* my key has to come with me: I choose how, clip it into the belt, and put the belt on (Shabbat 21:15) */
  beltOn=async(lead,n)=>{doorSc(n);await until('shab',lead,'How does my house key come with me?',[['pocket','In my pocket'],['hang','Hanging from my belt'],['clasp','As the belt’s buckle']],'clasp',KEYWHY);if(gone())return;
   const B=TP('belt',936,326,100,60,'My Shabbat belt');doorSc(n,B);await pickOne('','',[]);if(gone())return;
   o.bk=1;A.click();doorSc(n,B);await pickOne('The key is the buckle now, because the belt can’t close without it.','',[]);if(gone())return;
   o.bk=2;A.cloth();doorSc(n,me(900,768,410));await okay('I’m wearing the key, so I’m not carrying it.','','Good')},
  /* the tissues come out of the drawer under the basin and stand on the cistern */
  tissues=async(n,c,s)=>{const sc=x=>room('bath',n,x);sc(TP('drawer',170,498,196,84,'The drawer under the basin'));await pickOne(c,s,[]);if(gone())return;
   o.pp=1;A.creak&&A.creak();sc(TP('box',220,478,90,84,'The box of tissues'));await pickOne(c,s,[]);if(gone())return;o.pp=2;A.cloth();sc()};

 /* ---- Friday afternoon. The clock runs, and I choose what to do with it ---- */
 S.t=LIGHTF-65;S.L=S.Ls=1;NO=0;SHABC='';let at='living';
 await next(()=>room('living'));if(gone())return;
 await okay('It’s Friday afternoon. Shabbat begins when I light the candles, and after that I don’t switch anything on or off until tomorrow night.',`${pal} is coming to eat with me. Candle lighting is at ${HM(LIGHTF)}.`,'Look round my home');if(gone())return;
 const does={
  fridge:async()=>{const sc=x=>near('kit','',FRIDGE_Z,x),SH=fridgeDoor();o.fr=1;A.latch();sc(fridgeSpots([],1)+SH);
   q=await pickOne('Opening the fridge switches its little light on, so on Shabbat I couldn’t open it.','',[['shut','Close the door']]);if(gone())return;
   if(q==='bulb'){o.fridge=1;A.click();tick(3);sc(SH);await pickOne('','',[['shut','Close the door',1]]);if(gone())return}
   o.fr=0;A.latch()},
  /* the urn is filled at the tap and switched on before Shabbat, and stays on */
  urn:async()=>{const sc=x=>near('kit','',[540,430,330],x);o.us=1;A.water();sc(TP('urn',560,400,96,90,'The urn'));
   await pickOne('','',[]);if(gone())return;
   o.us=2;A.step&&A.step();sc(TP('urn',396,380,100,100,'The urn’s switch'));await pickOne('','',[]);if(gone())return;
   o.urn=1;A.click();tick(3);sc();await okay('I fill the urn and switch it on now, because I can’t boil water on Shabbat. That falls under cooking.','It stays on until tomorrow night.','Good')},
  lamp:async()=>{o.lamp=1;A.click();tick(1);room('bath');await okay('The bathroom light stays on until tomorrow night, so that I can use the bathroom.','On Shabbat I don’t switch a light on or off.','Good')},
  bedlamp:async()=>{o.bedlamp=1;A.click();tick(1);room('bed','',me(430,742,430));await okay('I switch my bedside lamp off now, so that it’s dark when I sleep.','On Shabbat I don’t switch a light on or off.','Good')},
  paper:async()=>{q=await pickOne('On Shabbat I don’t tear paper along its holes. What shall I put here?','',[['tear','Tear a pile of sheets now'],['box','Put out a box of tissues'],['leave','Nothing']]);if(gone())return;if(q==='leave')return;
   const R=TP('roll',386,452,84,88,'The roll of paper');
   if(q==='tear'){room('bath','',R);await pickOne('','',[]);if(gone())return;o.paper='tear';A.cloth();tick(4);return}
   await tissues('','','');if(gone())return;room('bath','',R);
   await pickOne('','',[]);if(gone())return;o.paper='box';o.pp=0;A.cloth();tick(4)},
  shower:async()=>{o.shower=1;A.water();tick(14);room('bath');await okay('A hot shower before Shabbat is part of honouring it.','','Good')},
  clothes:async()=>{const L=W?[['_p','The plum dress'],['_t','The teal dress'],['_r','The coral dress']]:[['','The white shirt'],['_g','The blue shirt']];q=await pickOne('These are the clothes I keep for Shabbat. They don’t come out during the week.','',L);if(gone())return;o.out=q;o.clothes=1;SHABC={_p:'pl',_t:'te',_r:'co',_g:'bl'}[q]||'';A.cloth();try{await dye(S.who,q)}catch(e){}if(gone())return;tick(8)},
  door:async()=>{doorSc('');o.dish=o.dish||[];
   q=await kept(()=>new Promise(f=>{const all=['key','tissue','coins',...(o.phone?[]:['phone'])];cap('There’s no eruv here, so on Shabbat I carry nothing outside, not even in a pocket.','');
    panel(`<p class="und" role="status">I empty my pockets.</p><div class="list duo sm6">${all.map(k=>`<button class="btn alt" data-pk="${k}">${POCKET[k]}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">That’s everything</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
    on('[data-pk]',b=>{o.dish.push(b.dataset.pk);b.remove();A.tick();put('drs',doorIn(''));shulFit&&shulFit()});on('[data-go]',()=>f(all.filter(k=>!o.dish.includes(k)).join(',')))}));if(gone())return;
   const held=q?q.split(','):[];await beltOn('Pockets first, and now my Shabbat belt.','');if(gone())return;o.door=1;o.pock=held.filter(k=>k!=='key');tick(4)},
  phone:async()=>{q=await pickOne('My phone. Once Shabbat is in, I won’t touch it until tomorrow night.','',[['mom','Send my mum, Imma, “Shabbat shalom” first'],['off','Switch it off and put it in the drawer',1],['leave','Leave it out, in case']]);if(gone())return;if(q==='leave')return;
   if(q==='mom'){tick(3);await okay('Imma: “Shabbat shalom.”','','Switch it off');if(gone())return;o.mom=1}
   o.phoff=1;A.tick();room('bed','',me(430,742,430));await pickOne('','',[['ok','Put it in the drawer',1]]);if(gone())return;
   o.phone=1;if(o.pock)o.pock=o.pock.filter(k=>k!=='phone');if(o.dish)o.dish=o.dish.filter(k=>k!=='phone');A.cloth();tick(2)},
  /* the table is laid piece by piece: each thing I tap goes on to it */
  table:async()=>{const IT=[['cloth','A white cloth'],['two','Two whole challot'],['cover','A cover for the challot'],['cup','The Kiddush cup, and wine'],['salt','Salt'],['one','One challah, sliced']],NEED=['cloth','two','cover','cup','salt'],T=o.tab=o.tab||[];
   let said='What goes on a Shabbat table?',sub='';
   for(;;){near('living','',[597,450,360]);if(NEED.every(k=>T.includes(k)))break;
    q=await kept(()=>new Promise(f=>{cap(said,sub);panel(`<div class="list duo sm6">${IT.filter(([k])=>!T.includes(k)).map(([k,t])=>`<button class="btn alt" data-it="${k}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">That’s everything</button>`,0);document.body.className='pan sh';shulFit&&shulFit();on('[data-it]',b=>f(b.dataset.it));on('[data-go]',()=>f('go'))}));if(gone())return;sub='';
    if(q==='one'){A.no();helped('shab');said='Hamotzi on Shabbat is said over two whole loaves, because a double portion of manna fell on Fridays. A sliced one doesn’t count.';continue}
    if(q==='go'||(q!=='cloth'&&!T.includes('cloth'))||(q==='cover'&&!T.includes('two'))){const miss=q==='go'?NEED.find(k=>!T.includes(k)):q==='cover'&&T.includes('cloth')?'under':'cloth';A.no();if(q==='go')helped('shab');
     said={cloth:'The cloth goes on first, under everything else.',under:'The cover goes over the challot, so the challot go on first.',two:'Two whole challot are still missing, for the double portion of manna that fell on Fridays.',cover:'The challot still need their cover, because they are covered while I say Kiddush over the wine.',cup:'The cup and the wine are still missing, because Kiddush is said over a cup of wine or grape juice.',salt:'The salt is still missing. It is for the first piece of challah.'}[miss];continue}
    T.push(q);if(q==='cloth')o.clr=1;q==='cup'&&A.clink?A.clink():A.cloth();
    said={cloth:'',two:'Two whole challot, for the double portion of manna that fell on Fridays.',cover:'The challot are covered while I say Kiddush over the wine.',cup:'Kiddush is said over a cup of wine or grape juice.',salt:'Salt, for the first piece of challah.'}[q]}
   o.table=1;A.good(2);tick(10);await pickOne(said,'',[['ok','Good',1]])},
  tv:async()=>{o.tv=1;A.click();tick(1);near('living','',[883,440,300]);await okay('The television goes off now, because on Shabbat I don’t switch anything on or off.','','Good')},
  books:async()=>{tick(12);room('living','',me(392,716,380,'read'));await shabPage('angels','Put it back');o.read='angels'}};
 for(;;){if(gone())return;if(left()<=0){await okay(`It’s ${clock()}: candle lighting.`,'Whatever isn’t done stays as it is.','Go to the candles');if(gone())return;break}
  room(at,'',spots(at)+(at==='bed'?me(430,742,430):''),1);
  const need=Object.entries(JOBSF).filter(([j,v])=>v[4]&&!o[j]).length;
  q=await und(`${ROOMF[at]}. ${MINS(left())} until candles at ${HM(LIGHTF)}.`,'',[...Object.keys(ROOMF).filter(k=>k!==at).map(k=>['r_'+k,ROOMF[k]]),['light','The candles',need?0:1]]);if(gone())return;
  if(q.startsWith('r_')){at=q.slice(2);A.step&&A.step();tick(1);continue}
  if(q==='light'){if(need&&left()>4){q=await pickOne('There’s still time, and not everything is done.','',[['go','Light now'],['stay','Not yet']]);if(gone())return;if(q==='stay')continue}break}
  if(does[q]){await does[q]();if(gone())return}}

 /* ---- the candles: light, cover my eyes, bracha, look. Peninei Halacha, Shabbat 4 ---- */
 const CZ=[640,405,500],lit=()=>{o.cand=1;near('living','',CZ);A.match();A.tone(660,.5,.05);A.tone(880,.6,.04,.12)},
  /* Rachel at her candles with her hands over her eyes: a plait before the wedding, and a scarf after it */
  eyes=()=>{const k=`w_eyes${isMarried('w')?'s':''}_${SHABC||'pl'}`,[w,h]=META[k],H=412;near('living','',[545,520,560],`<ellipse cx="415" cy="752" rx="62" ry="10" fill="#0a0f2a55"/>`+pic(k,415-H*w/h/2,752-H,H*w/h,H))},
  /* Daniel puts the match to the second candle. What's laid on the table is laid in this painting too */
  lights=()=>{const T=o.tab||[],h=k=>T.includes(k),at=(k,[x,y,w])=>{const[a,b]=META[k],X=335+(x-597)*1.377,Y=642+(y-478)*1.377,w1=w*1.377;return pic(k,X-w1/2,Y-w1*b/a,w1,w1*b/a)};
   easel(1116,1024,430,pic('dlight',0,0,1116,1024)+(SHABC==='bl'?pic('dlight_bl',420,350,240,250):'')+(h('two')?at(h('cover')?'sh_challot_cover':'sh_challot',[530,497,84]):'')+(h('cup')?at('sh_kcup',[592,499,29]):'')+(h('salt')?at('sh_salt',[612,501,13]):''));Z=[430,585,650];shulFit()};
 o.cand=0;o.clr=1;await next(()=>near('living','',CZ));if(gone())return;
 /* a woman lights, covers her eyes and then says the bracha, because the bracha is how she takes Shabbat on. A single man says the bracha first, as with every mitzvah (Shabbat 4:4) */
 if(W){await until('shab','Two candles, on the table where we’ll eat. What do I do first?','',[['bracha','Say the bracha'],['light','Light the candles'],['eyes','Cover my eyes']],'light',{bracha:'Saying the bracha is how I take Shabbat on. After it I couldn’t strike a match. So I light first.',eyes:'There’s nothing to see yet. I light first.'});if(gone())return;
  lit();
  await until('shab','And now?','',[['bracha','Say the bracha'],['eyes','Cover my eyes']],'eyes',{bracha:'A bracha comes before I enjoy the thing it’s for. So I cover my eyes, say it, and only then look at the lights.'});if(gone())return;
  eyes();await wait(rewinding()?0:700);if(gone())return;cap('','');await sayIt('nerot');if(gone())return;
  q=await pickOne('Many people ask for something of their own now.','',[['fam','For the people I love'],['peace','For peace at home'],['thanks','I only say thank you']]);if(gone())return;o.asked=q;
  near('living','',CZ);A.good(4);await okay('Shabbat has come in.','','Shabbat shalom');if(gone())return}
 else{await until('shab','I live alone, so the candles are mine to light. Two of them, on the table where we’ll eat. What do I do first?','',[['bracha','Say the bracha'],['light','Light the candles'],['eyes','Cover my eyes']],'bracha',{light:'For me it’s like every other mitzvah. The bracha comes first, and then I light.',eyes:'For me it’s like every other mitzvah. I say the bracha, and then I light.'});if(gone())return;
  await sayIt('nerot');if(gone())return;lit();lights();
  q=await pickOne('Many people ask for something of their own now.','',[['fam','For the people I love'],['peace','For peace at home'],['thanks','I only say thank you']]);if(gone())return;o.asked=q;near('living','',CZ);
  A.good(4);await okay('Shabbat has come in.','','Shabbat shalom');if(gone())return}
 if(!o.door)o.pock=['tissue','coins'];
 const onMe=o.pock.includes('phone');
 if(!o.phone){await okay(`My phone is still ${onMe?'in my pocket':'lying out'}. It’s too late to put it away now.`,onMe?'I don’t play with it, and it isn’t coming out of the house.':'I leave it where it is, and I don’t touch it.','Leave it');if(gone())return}
 /* what was left on stays on, like everything else I didn't see to in time */
 if(!o.tv){near('living','',[800,420,500]);await okay('The television is still on. It’s too late to switch it off now.','It stays on until tomorrow night, and I don’t touch it.','Leave it');if(gone())return}

 /* ---- Friday night davening ---- */
 o.shul=W?await pickOne('Shul begins soon. Where shall I welcome Shabbat?','',[['shul','In shul, with everyone'],['home','At home, beside my candles']]):'shul';if(gone())return;
 /* at the front door: my key, and anything I left in a pocket */
 if(o.shul==='shul'&&(!o.door||o.pock.length)){await next(()=>{S.t=LIGHTF+15;doorSc('_n')});if(gone())return;
  if(o.pock.length){await until('shab',`At the front door my hand finds ${inPocket(o.pock)} in my pocket.`,'There’s no eruv. What now?',[['take','Take it, it’s small'],['hand','Hold it in my hand'],['home','Leave it at home']],'home',{take:'However small it is, in my pocket it’s carried. It stays at home.',hand:'In my hand it’s carried just the same. It stays at home.'});if(gone())return;const P=o.pock;o.found=P;o.pock=[];o.dish=[...(o.dish||[]),...P.filter(k=>!MUKF(P).includes(k))];doorSc('_n');await shakeOut(gone,P,m=>{o.flr=m;doorSc('_n')});if(gone())return}
  if(!o.door){await beltOn('My key isn’t on my Shabbat belt yet.','_n');if(gone())return}}
 /* kept for Shabbat day: what was left in a pocket, the belt, and whether the urn is on (dawn_shab_door_<who>, urn 1 or 0) */
 LS.set('shab_door_'+S.who,{left:o.pock,found:o.found||[],belt:o.door||o.shul==='shul'?1:0,urn:o.urn?1:0,bath:o.lamp?1:0});
 if(o.shul==='shul'){await next(()=>{S.t=LIGHTF+25;shulView(0,'sf')});if(gone())return;
  await okay('We sing six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.','','Sing with them');if(gone())return}
 else{await next(()=>{S.t=LIGHTF+25;near('living','_n',CZ)});if(gone())return;
  await okay('I sing six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.','','Sing it quietly');if(gone())return}
 await until('shab','The last verse begins: “Bo’i veshalom.” Come in peace.','What do I do?',[['sit','Sit down'],['turn','Turn round to face the door'],['on','Carry on as I am']],'turn',{sit:'We’re welcoming somebody in. I stand, and turn to the door.',on:'She’s coming in behind us. I turn to the door to welcome her.'});if(gone())return;
 A.cloth();await okay('I turn to the door, and bow as she comes in.','Then I turn back. In the Amidah tonight I ask for nothing, because it is Shabbat.','Go on');if(gone())return;
 if(o.shul==='shul'){q=await pickOne(`After davening, ${W?'the woman beside me':'the man beside me'} holds out a hand.`,'',[['ss','“Shabbat shalom!”'],['gs','“Good Shabbos!”']]);if(gone())return}

 /* ---- the table: Shalom Aleichem, Kiddush, washing, Hamotzi. Peninei Halacha, Shabbat 6 and 7 ---- */
 const guest=()=>{const k=W?'noa1':'ez1',[w,h]=META[k],H=420;return pic(k,812-H*w/h/2,750-H,H*w/h,H)},
  table=()=>near('living','_n',[612,470,640],me(398,750,410)+guest()),
  /* when the caption is about the challot, they are what the picture shows */
  bread=()=>near('living','_n',[560,455,210]);
 o.cand=1;await next(()=>{S.t=LIGHTF+80;table()});if(gone())return;
 if(!o.table){await okay('The table isn’t laid.',`${pal}: “Give me the cloth.”`,'Lay it together');if(gone())return;o.tab=['cloth','two','cover','cup','salt'];A.cloth();table()}
 await okay('We sing Shalom Aleichem, to the angels who walked us home.','','Sing');if(gone())return;
 /* the cup is filled to the top: I hold, and let go when it's full */
 q=await kept(()=>new Promise(f=>{const m=run;let lv=0,dn=0,tm=0,tries=0;const draw=t=>{const e=$('#panel .cupf');if(e)e.style.height=Math.min(100,lv*100)+'%';const s=$('#panel .und');if(t&&s)s.innerHTML=t},stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(lv>=.93){A.good(2);f('full')}else{tries++;A.no();helped('shab');draw('The cup for Kiddush is filled right up.<small>I hold a little longer.</small>')}};
  panel(`<p class="und" role="status">The cup for Kiddush is filled to the top.</p><div class="cupw" aria-hidden="true"><i class="cupf"></i></div><button class="btn" data-pr>Hold to pour</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
  const b=$('#panel [data-pr]'),go=e=>{e.preventDefault();if(tm)return;dn=1;A.on();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);lv=Math.min(1,lv+.022);draw();if(lv>=1)stop()},40)};
  b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));if(gone())return;
 bread();await until('shab','Before Kiddush, the challot:','',[['un','Uncover them, so we can see them'],['cov','Leave them covered'],['cut','Cut one first']],'cov',{un:'The challot stay covered while I say Kiddush over the wine, so that they aren’t passed over.',cut:'Kiddush comes first. Until I’ve said it, I don’t eat or drink.'});if(gone())return;
 cap('','');await sayIt('kiddush');if(gone())return;A.good(3);table();
 await okay(`${pal}: “Amen.”`,`I drink most of the cup, and pour some for ${hs}.`,'L’chaim');if(gone())return;
 /* washing for bread, with water, as on a weekday: twice on the right, then twice on the left; the bracha; then the towel */
 await next(()=>near('kit','_n',[600,430,420]));if(gone())return;
 q=await kept(()=>new Promise(f=>{let n=0,lock=0;panel(`<p class="und" role="status">Washing for bread.<small id="wsf">Which hand, and how many times?</small></p>${POUR().replace('class="pour"','class="pour" style="width:min(250px,26vh)"')}<div class="two"><button class="btn alt" data-hd="L">Left hand</button><button class="btn alt" data-hd="R">Right hand</button></div>`,0);document.body.className='pan sh';shulFit&&shulFit();
  on('[data-hd]',async b=>{if(lock)return;const h=b.dataset.hd,w=$('#wsf');if(h!==(n<2?'R':'L')){A.no();helped('shab');w.textContent=n?'I finish the right hand, and then do the left.':'I start with the right hand.';return}
   lock=1;if(!await pourOn(h))return;n++;lock=0;w.textContent='';if(n===4){A.good(2);await wait(rewinding()?0:400);f('ok')}})}));if(gone())return;
 cap('','');await sayIt('netilat');if(gone())return;
 q=await kept(()=>new Promise(f=>{panel(`<p class="und" role="status">From washing until I’ve tasted the bread, I don’t talk.</p><button class="tow" data-t aria-label="Dry my hands on the towel"><img src="${IMG.towel}" alt="" style="max-height:26vh;width:auto"></button>`,0);document.body.className='pan sh';shulFit&&shulFit();
  on('[data-t]',async()=>{A.cloth();$('#panel .tow').outerHTML=`<img class="pic" src="${IMG.dry}" alt="Drying my hands" style="max-height:26vh">`;await wait(rewinding()?0:1300);f('ok')})}));if(gone())return;
 o.tab=o.tab.filter(k=>k!=='cover');await next(()=>bread());if(gone())return;
 await until('shab','For Hamotzi tonight, I hold:','',[['one','The nicer of the two'],['two','Both challot together'],['half','Half of one']],'two',{one:'On Shabbat it’s two whole loaves, held together, for the double portion of manna.',half:'They must be whole. On Shabbat it’s two whole loaves, held together.'});if(gone())return;
 await sayIt('hamotzi');if(gone())return;
 o.cut=1;bread();await okay('I cut the lower one tonight. Tomorrow at lunch it will be the upper one.','','Go on');if(gone())return;
 /* salt on it, or dipped in it: both are right (Berakhot 3:5) */
 {let c='Before we eat the first piece:',s='';
  for(;;){q=await pickOne(c,s,[['on','Sprinkle salt on it'],['dip','Dip it in salt'],['honey','Dip it in honey'],['plain','Eat it as it is']]);if(gone())return;if(q==='on'||q==='dip')break;A.no();helped('shab');s='';
   c=q==='honey'?'Honey is for Rosh Hashanah. The rest of the year it’s salt.':'Our challah has salt in it, so I could. Many take care to add a little, to have this first piece at its best.'}}
 await okay(q==='on'?'I sprinkle a little salt on each piece.':'I dip each piece in the salt.','Salt stays on the table, as salt went on every offering in the Temple. My table is like an altar, and my food gives me strength to serve Hashem.','Eat');if(gone())return;
 A.good(4);table();
 /* ---- the meal, and what I left undone ---- */
 await pickOne('','',[['ok','Fetch the salad',1]]);if(gone())return;
 /* a fridge whose light wasn't seen to may not be opened or closed on Shabbat (Shabbat 17:9) */
 {const FZ=FRIDGE_Z,F=TP('fridge',86,243,118,520,'The fridge');await next(()=>near('kit','_n',FZ,o.fridge?F:''));if(gone())return;
  if(!o.fridge){await until('shab','My hand is on the fridge door. I never switched off the little light inside, and opening the door would switch it on.','What now?',[['open','Open it quickly'],['shut','Leave it shut'],['peek','Open it only a crack']],'shut',{open:'Quickly or slowly, the light comes on because I opened the door. It stays shut.',peek:'The light comes on as soon as the door moves. It stays shut.'});if(gone())return;
   await okay('The fridge stays shut, so the salad stays in it until tomorrow night.','','Go back to the table');if(gone())return}
  else{await pickOne('','',[]);if(gone())return;o.fr=1;A.latch();near('kit','_n',FZ,fridgeSpots(['salad']));
   await pickOne('The light stays off, because I switched it off before Shabbat.','',[]);if(gone())return;o.salad=1;A.cloth();near('kit','_n',FZ);
   await pickOne('','',[['ok','Carry it in',1]]);if(gone())return;o.fr=0;o.salad=2;A.latch()}
  await next(()=>table());if(gone())return}
 if(!o.phone){A.buzz();await okay('My phone buzzes. I don’t touch it until tomorrow night.','','Leave it');if(gone())return}
 if(!o.paper||!o.lamp){await next(()=>room('bath','_n'));if(gone())return;
  if(!o.lamp){room('bath','_n','<path d="M0 800V600L170 560H360L533 690V800Z" fill="#ffe9b0" opacity=".26"/><path d="M60 800L190 575H340L420 800Z" fill="#ffe9b0" opacity=".2"/>');await okay('The bathroom light is off. I didn’t switch it on before Shabbat.','I don’t touch the switch. I leave the door open, and light comes in from the passage.','Go on');if(gone())return}
  if(!o.paper){await tissues('_n','The paper is still on its roll, and on Shabbat I don’t tear it along its holes. I use tissues.','');if(gone())return;
   await pickOne('','',[['ok','Go back to the table',1]]);if(gone())return}
  await next(()=>table());if(gone())return}
 /* a dvar Torah at the table */
 await fridayDvar(gone,o,pal,W);if(gone())return;
 /* zemirot: I choose which. Any of them is right */
 {const ZM={menuchah:['Menuchah Vesimchah','מְנוּחָה וְשִׂמְחָה אוֹר לַיְּהוּדִים, יוֹם שַׁבָּתוֹן יוֹם מַחֲמַדִּים','Menuchah vesimchah or laYehudim, yom Shabbaton yom machamadim','It says that Shabbat is rest and joy, and that keeping it says Hashem made the world in six days.'],
   tzur:['Tzur Mishelo','צוּר מִשֶּׁלּוֹ אָכַלְנוּ, בָּרְכוּ אֱמוּנַי, שָׂבַעְנוּ וְהוֹתַרְנוּ כִּדְבַר ה׳','Tzur mishelo achalnu, barchu emunai, savanu vehotarnu kidvar Hashem','It thanks Hashem for the food we have eaten, in the same order as Birkat Hamazon.'],
   yomzeh:['Yom Zeh LeYisrael','יוֹם זֶה לְיִשְׂרָאֵל אוֹרָה וְשִׂמְחָה, שַׁבַּת מְנוּחָה','Yom zeh leYisrael orah vesimchah, Shabbat menuchah','It says that this day is light and joy for Israel, a Shabbat of rest.']};
  q=await pickOne('At the Shabbat table we sing zemirot. Which shall we sing?','',Object.keys(ZM).map(k=>[k,ZM[k][0]]));if(gone())return;o.zemer=q;A.good(1);
  await okay(`<span class="he" style="display:block;font-size:21px">${ZM[q][1]}</span>${ZM[q][2]}`,ZM[q][3],'Sing it');if(gone())return}
 /* there is no zimun tonight, because of who is at the table: me and one friend. The zimun itself is at Ezra's lunch (shabbat-day.js). Berakhot 5:1 */
 await okay('Three men who eat bread together say a zimun first.','Tonight there are two of us, so there isn’t one. Peninei Halacha, Berakhot 5:1','Bentsh');if(gone())return;
 await okay('On Shabbat we add Retzei to Birkat Hamazon.','','Say Retzei');if(gone())return;
 cap('','');await sayIt('retzei');if(gone())return;
 await next(()=>{S.t=LIGHTF+230;near('living','_n',[612,470,640],me(398,750,410))});if(gone())return;
 await wait(rewinding()?0:900);if(gone())return;
 await next(()=>{S.t=LIGHTF+250;near('bed','_n',[400,440,640],me(430,742,430))});if(gone())return;
 await okay(o.bedlamp?'My room is dark, because I switched the lamp off before Shabbat.':'My bedside lamp is still on. I don’t touch it, and it stays on all night.','','Go to sleep');if(gone())return;
 if(!o.lamp){await next(()=>{S.t=430;room('bath','','<rect width="533" height="800" fill="#fff3c8" opacity=".1"/>')});if(gone())return;
  await okay('Shabbat morning. The bathroom light is still off, and I don’t touch it.','It stays off until tonight.','Go on');if(gone())return}
 const ALLF=Object.keys(JOBSF).filter(k=>JOBSF[k][4]),got=ALLF.filter(k=>o[k]&&(k!=='door'||!(o.found||o.pock).length)).length;
 yearEnd('Friday night',[`Before Shabbat I took care of ${got} of the ${ALLF.length} things at home.${o.lamp?'':' The bathroom light stayed off.'}`,'I lit the candles, made Kiddush, and said Hamotzi over two challot.',...(o.dv?[o.dv]:[])],'Live this Friday again',()=>openYear(S.who,'shab'))})()}
