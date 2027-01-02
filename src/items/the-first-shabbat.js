/* ===== OUR FIRST SHABBAT: two candles, a prayer, and the big table =====
   The Shabbat in the week of sheva brachot, after the morning after the wedding and the kelim mikveh. Sam, 1 January 2027: "First Shabbat they're married, Rachel says a prayer at candle lighting for
   children, you choose if she asks for boy or girl and then when the twins are born we put in that her prayer was answered with extra bracha." "Make Friday the big meal." And of the prayer:
   "Change it. Look it up וזכני לגדל". Later, of these words: "The words are right", "Add English".
   Peninei Halacha, Shabbat 4:1: many women pray after lighting for their children to be learned in Torah. Mishnah Berurah 263:2: once she has finished the lighting and the bracha, it's right to
   pray for children who shine in Torah. So it comes after the bracha. 4:4 the Ashkenazi way: she lights, covers her eyes and says the bracha, and then looks. The words are from the candle lighting
   of the Koren Ashkenaz machzorim (Yom Kippur, Candle Lighting 5, and Rosh HaShana, Candle Lighting 7, both on Sefaria). The line that comes back to it is in the-twins.js. Here nothing hints at
   what is coming, and nobody says that whoever asks is given.
   Shabbat 6:1: a woman may say Kiddush for a man. Mishpacha 5:24 and 5:25: sheva brachot are said at a meal of theirs with ten men. On Shabbat no new face is needed, because the joy of the day takes
   his place; Shulchan Aruch, Even Ha'ezer 62:8 says that Shabbat counts as a new face by night and by day. The wedding taught the ten men, the two cups and all the words, so here a man is asked for each
   bracha and we hear how it ends. Nobody carries: the presents came before Shabbat and stay in the hall. Eshet Chayil is Mishlei 31:10 and 11, from Siddur Ashkenaz. The hall is sheva-table.js,
   and they all wear what they wear there. The pictures of the two of us are from tools/prep_brit.py */
YEAR.fshab={n:'Our first Shabbat',s:'Candles, a prayer, and a big table',b:'Peninei Halacha',src:'Shabbat 4 and 6',c:'#8a5a2c',own:1,p:[],go:a=>firstShabbat(a)};
MARRIED.fshab=1;
SAY.zak8={plain:1,n:'Her prayer',he:'וזכני לגדל',part:['After the bracha on the candles.','What they’ll be.','And what they’ll do.'],ph:[['וְזַכֵּנִי לְגַדֵּל בָּנִים וּבְנֵי בָנִים','Vezakeni legadel banim uvnei vanim','And grant me to raise children and grandchildren,'],['חֲכָמִים וּנְבוֹנִים, אוֹהֲבֵי ה׳, יִרְאֵי אֱלֹהִים','chachamim unevonim, ohavei Hashem, yirei Elohim','wise and understanding, who love Hashem, fear God,'],['אַנְשֵׁי אֱמֶת, זֶרַע קֹדֶשׁ, בַּה׳ דְּבֵקִים','anshei emet, zera kodesh, baHashem devekim','people of truth, holy children, close to Hashem,'],['וּמְאִירִים אֶת הָעוֹלָם בַּתּוֹרָה וּבְמַעֲשִׂים טוֹבִים','ume’irim et ha’olam baTorah uvema’asim tovim','who light up the world with Torah and good deeds.']]};PAGES.zak8=[1,2,1];
SAY.eshet8={plain:1,n:'Eshet Chayil',he:'אשת חיל',part:'How it begins. Mishlei 31:10',ph:[['אֵשֶׁת חַיִל מִי יִמְצָא, וְרָחֹק מִפְּנִינִים מִכְרָהּ','Eshet chayil mi yimtza, verachok mipeninim michrah','A woman of strength, who can find? She is worth far more than pearls.'],['בָּטַח בָּהּ לֵב בַּעְלָהּ, וְשָׁלָל לֹא יֶחְסָר','Batach bah lev ba’lah, veshalal lo yechsar','Her husband’s heart trusts in her, and he lacks nothing.']]};

function firstShabbat(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',K='fshab',pal=W?'Daniel':'Rachel';let q,c,s;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  on={},hall={names:W?{bride:'Me',dadr:'My dad',mumr:'My mom',bro:'My brother',moust:'A new neighbour'}:{groom:'Me',dadd:'My dad',mumd:'My mom',moust:'A new neighbour'},tap:[]},nm=k=>shevaName(k,hall),
  /* on the long table, in front of our two places: how high they stand there is measured against the plates */
  PUT={wine:['sh_wine',1232,1096],cup:['sh_kcup',1292,1114],cand:['sh_candles0',1370,1086],cover:['sh_challot_cover',1480,1116]},PN={wine:'The wine',cup:'The cup',cand:'The candles',cover:'The challot'},
  things=()=>Object.entries(PUT).map(([k,[n,x,y]])=>on[k]?thingAt('sv_room',k==='cand'&&on.lit?'sh_candles1':n,x,y):'').join(''),
  /* Kiddush, at our two places on the long table */
  kidT=full=>{hall.tap=[];hall.tags={};hall.over=Object.entries(PUT).map(([k,[n,x,y]])=>{const w={wine:58,cup:58,cand:92,cover:124}[k];return thing7(k==='cover'?'bread':k,PN[k],x-w/2,y-118,w,128,thingAt('sv_room',k==='cand'?'sh_candles1':k==='cup'&&full?'hv_cup1':n,x,y))}).join('');shevaHall(hall,1360,[1360,1040,560,1040])},
  /* the hall on Friday, before anybody else has come. The two of us stand in front of the table. o.bare: our things are still in their box. o.eyes: her hands are over them */
  big=(o={})=>{const Y=1590,c=o.bare?{w:'w_stand',m:'m_stand'}:{w:o.eyes?'bw_eyes':'bw_bride',m:'bm_groom'},x1=o.bare?960:1120,x2=o.bare?1180:1640,cnd=PUT.cand;
   box7(2740,1690,`<rect x="-2000" y="1600" width="6800" height="3000" fill="#a5623b"/><g transform="translate(0 3378) scale(1 -1)">${pic('sv_room',0,0,2740,1690)}</g><rect y="2490" width="2740" height="1000" fill="#a5623b"/>${pic('sv_room',0,0,2740,1690)}${pic('sv_day',0,214.4,2740,569)}${o.bare?'':'<rect y="214" width="2740" height="569" fill="#f3a04e" opacity=".2"/>'/* the candles are lit before sunset */}${pic('sv_table',0,890,2740,550)}${on.lit?'<circle cx="1372" cy="1010" r="210" fill="#ffc75e" opacity=".2"/>':''}`+things()
    +(o.tap?thing7('cand','The candles',1262,940,220,180,dot7B(1372,1060)):'')+whoAt('sv_room',c.w,o.bare&&!W?x2:x1,Y)+whoAt('sv_room',c.m,o.bare&&!W?x1:x2,Y)
    +(o.bare&&!o.away?`<ellipse cx="1560" cy="1604" rx="290" ry="18" fill="#2a1408" opacity=".3"/><path d="M1300 1480L1316 1604H1804L1820 1480Z" fill="#c99a68" ${INK7}/><path d="M1288 1460H1832V1494H1288Z" fill="#d9ae7c" ${INK7}/>${tag7(1560,1556,'From the wedding',40)}`+[['cand','My grandmother’s candlesticks',1366],['cup','The cup',1500],['cover','The challot and their cover',1634],['wine','The wine',1768]].map(([k,t,x])=>on[k]?'':thing7(k,t,x-70,1260,140,204,prop7(PUT[k][0],x,1474,tallAt('sv_room',PUT[k][0],x,1590,1)*META[PUT[k][0]][0]/META[PUT[k][0]][1])+(o.still?'':dot7B(x,1400)))).join('')+(o.fold?thing7('box','The empty box',1288,1440,544,170,dot7B(1560,1500)):''):''),o.bare?[874,880,968,760]:[960,830,840,800],1);still8()},
  /* our own home, late at night: nothing on the table */
  home=()=>{const Y=738;box7(1200,800,`<rect x="-1500" y="-1500" width="4200" height="1510" fill="#d9ccb8"/><rect x="-1500" y="790" width="4200" height="1500" fill="#b4854f"/>${pic('home2',0,0,1200,800)}<path d="M62 78L270 152V440L62 480Z" fill="#141a45" opacity=".62"/><rect width="1200" height="800" fill="#141a45" opacity=".13"/>`+whoAt('home2','bw_bride',500,Y)+whoAt('home2','bm_groom',650,Y),[318,262,560,490],1);still8()},
  /* everyone in their seats. tap: me and pal, for Kiddush */
  room=(o={})=>{hall.over=thingAt('sv_room','sh_candles1',PUT.cand[1],PUT.cand[2]);hall.tap=(o.tap||[]).map(k=>(k==='me')===W?'bride':'groom');hall.tags={};hall.kcup=o.cup?1443:0;shevaHall(hall,1370)};
 a=await pickUp(K,'I was in the middle of our first Shabbat.',a,1);if(gone())return;
 S.L=S.Ls=1;NO=0;

 /* ================= 1. Friday afternoon: the table, with what people gave us ================= */
 const gran=W?'my grandmother':'Rachel’s grandmother',HV={
  cand:W?['These were my grandmother’s. She gave them to me on Sunday, in a shopping bag.','Daniel: “She told me that she lit them in Cape Town for fifty-one years.”']:['Rachel: “These were my grandmother’s. She gave them to me on Sunday, in a shopping bag.”','“She told me that she lit them in Cape Town for fifty-one years.”'],
  cup:['The Kiddush cup is from Ezra. Our names are on the bottom of it, and the date.',`It’s been to the kelim mikveh. ${pal}: “He asked me three times how we spell them.”`],
  cover:['Noa sewed the cover for the challot.',`${pal}: “There’s a grape in the corner that looks like an onion.”`],
  wine:[`${pal}: “The wine is from the Rabbi and his wife.”`,'There’s a card on it: “For your first Shabbat.”']};
 S.t=960;await next(()=>big({bare:1}));if(gone())return;
 c='Friday afternoon, in the hall. Ezra and Noa are making us a sheva brachot tonight, and we bring our own things for our two places.';s='';
 while(['cand','cup','cover','wine'].some(k=>!on[k])){big({bare:1});q=await pickOne(c,s,[]);if(gone())return;if(!HV[q]||on[q])continue;on[q]=1;A.cloth();[c,s]=HV[q]}
 /* the box is empty, and I put it away */
 big({bare:1,still:1,fold:1});for(;;){q=await pickOne(c,s,[]);if(gone())return;if(q==='box')break}A.cloth();big({bare:1,still:1,away:1});
 A.good(2);await okay('Our places are laid, and there are twenty-two more.','Everything is here before Shabbat, so nobody has to carry anything.','Get dressed');if(gone())return;

 /* ================= 2. the candles, the bracha, and then her prayer ================= */
 S.t=1095;await next(()=>big({tap:W}));if(gone())return;
 if(W){await tap7(K,'Two candles, in my grandmother’s candlesticks.','I light them.',['cand'],{});if(gone())return}
 else{await okay('Two candles, in her grandmother’s candlesticks.','Rachel lights them.','Go on');if(gone())return}
 cap('');$('#panel').innerHTML='';A.cloth();on.lit=1;big();await wait(rewinding()?0:1200);if(gone())return;big({eyes:1});await wait(rewinding()?0:1400);if(gone())return;
 if(W){await okay('I cover my eyes.','','Say the bracha');if(gone())return;cap('');await sayIt('nerot');if(gone())return}
 else{await okay('She covers her eyes.','','Listen');if(gone())return;await line8('Rachel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל שַׁבָּת',BAt+', asher kideshanu bemitzvotav vetzivanu lehadlik ner shel Shabbat','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us to light the Shabbat light.');if(gone())return}
 big({eyes:1});await okay(W?'My eyes are still covered. Many women pray for children now, and I do too.':'Her eyes are still covered. Many women pray for children now, and Rachel does too.','Peninei Halacha, Shabbat 4:1',W?'Say it':'Listen');if(gone())return;
 if(W){cap('');await sayIt('zak8');if(gone())return}
 else{const Z8=SAY.zak8.ph;await line8('Rachel',Z8[0][0],Z8[0][1],Z8[0][2],'Go on');if(gone())return;await line8('Rachel',Z8[1][0]+', '+Z8[2][0],Z8[1][1]+', '+Z8[2][1],Z8[1][2]+' '+Z8[2][2],'Go on');if(gone())return;await line8('Rachel',Z8[3][0],Z8[3][1],Z8[3][2]);if(gone())return}
 big({eyes:1});q=await pickOne(W?'Do I ask for a boy or a girl?':'Rachel: “Shall I ask for a boy or a girl?”','',[['b','A boy'],['g','A girl']]);if(gone())return;const ask=q==='g'?'g':'b';LS.set('ask8_'+S.who,ask);A.tick();big({eyes:1});
 await okay(`${W?'':'Rachel: '}“Please give us a ${ask==='b'?'son':'daughter'}.”`,'','Amen');if(gone())return;
 big();await okay(W?'I look at the candles, and then at Daniel. “Shabbat shalom.”':'She looks at the candles, and then at me. “Shabbat shalom.”',W?'Daniel goes to shul, next door. I daven here, by the candles.':'I go to shul, next door. Ezra keeps a place for me next to him.','“Shabbat shalom”');if(gone())return;

 /* ================= 3. the big table: thirty of us ================= */
 S.t=1160;await next(()=>room());if(gone())return;
 await okay(W?'Everyone comes in from shul, and Daniel sits down next to me.':'We come in from shul, and I sit down next to Rachel.','We sing Shalom Aleichem.','Sing');if(gone())return;cap('');await sayIt('shal8');if(gone())return;
 if(W){await okay('Daniel: “Now this one is for you.”','Eshet Chayil, which King Shlomo put at the end of Mishlei.','Listen');if(gone())return;SAY.eshet8.part='Daniel sings it. Mishlei 31:10.'}
 else{await okay('Next is Eshet Chayil, which King Shlomo put at the end of Mishlei.','I’ve sung it at other people’s tables. Tonight I sing it to Rachel.','Sing it to her');if(gone())return;SAY.eshet8.part='I sing it to her. Mishlei 31:10.'}
 cap('');await sayIt('eshet8');if(gone())return;
 const mine=await kiddush8(gone,next,K,room,0,kidT);if(gone())return;room();
 const say={moust:['“I moved in on Wednesday, and Ezra brought me along. Am I your new face?”','A new face is somebody who hasn’t celebrated with us yet. Mishpacha 5:25','“You are. Welcome!”'],
  rb:['“I’m glad he came. But tonight we don’t need a new face, because Shabbat is one.”','Shabbat brings its own joy. Mishpacha 5:25, and Shulchan Aruch, Even Ha’ezer 62:8','“So we can say them”'],
  ezra:['“Have you found your names?”','','“On the bottom, with the date”'],
  noa:['“The chicken is my mother’s recipe. Is there too much salt in it?”','','“A little. I’d like some more of it”'],
  mumd:['“I phoned at four to ask if you had enough food. Then I saw the table.”','','“We have enough for forty”'],
  norm:['“I’d take a picture of you two, but my phone is at home until tomorrow night.”','','“So we’ll just remember it”'],
  bow:['“Sing something slow next, so that I can keep up.”','','“You choose it, Grandpa”']};
 const r=await meal({at:'sheva',hall,bread:'challot',food:['soup','chick'],day:['shab'],men:12,zimun:'wed',lead:'The Rabbi',up:'rb',motzi:mine?'':pal,teach:1,k:K,talk:[['Ezra begins a song for Shabbat, and everybody joins in.','Yah Ribon.','Sing with them']],
  mid:{then:['chick'],go:()=>shevaRound(gone,hall,say,'Between the courses, I get up and go round the tables.')}});if(gone()||!r||r.left)return;

 /* ================= 4. the sheva brachot: a man for each of them, and how it ends ================= */
 hall.up='';hall.kcup=2255;hall.tap=[];shevaHall(hall,2255);
 await okay('Ten men have eaten with us, and Shabbat is our new face. We say the sheva brachot.','The cup of bentshing waits in front of the Rabbi, and we fill a second cup, as we did after the wedding.','Go on');if(gone())return;
 {const MEN=['dadr','chaz','bro','ezra','dadd','norm','bow'],done=[];let c='Who do I ask for the first one?',cam=1370;
  const say7=async(k,i)=>{const[t,pg]=SHEVA7[i],e=pg[pg.length-1],l=e[e.length-1],bl=e.length>1&&e[0][0]===BA?e[0]:0;await line8(`${nm(k)} · ${i+1} of 7 · ${t}`,(bl?bl[0]+', ':'')+l[0],(bl?bl[1]+', ':'')+l[1],(bl?bl[2]+' ':'')+l[2]);if(!gone())A.tone([392,440,494,523,587,659,784][i],.6,.1)};
  while(done.length<6){const i=done.length;hall.tap=MEN.filter(k=>!done.includes(k));hall.tags=Object.fromEntries(hall.tap.map(k=>[k,nm(k)]));shevaHall(hall,cam);q=await pickOne(c,'',[]);if(gone())return;if(!hall.tap.includes(q))continue;
   cam=shevaX;hall.tap=[];hall.tags={[q]:nm(q)};shevaHall(hall,SHP[q][0]);await say7(q,i);if(gone())return;done.push(q);c=i===5?'':i===4?'And the last one before the wine?':'And the next one?'}
  hall.up='rb';hall.kcup=0;hall.tap=[];hall.tags={};shevaHall(hall,1180,[0,1120,800,1010]);await okay('The Rabbi lifts the cup of bentshing for the seventh.','','Listen');if(gone())return;await say7('rb',6);if(gone())return}
 await shevaMix(gone,hall);if(gone())return;shevaHall(hall,1180,[0,1120,800,1010]);cap('The Rabbi drinks first.');await wait(rewinding()?0:2200);if(gone())return;
 /* the cup comes down to the two of us: Daniel drinks, and then Rachel */
 hall.up='';hall.kcup=1443;hall.tap=[W?'groom':'bride'];shevaHall(hall,1370);for(;;){q=await pickOne(W?'Then the cup comes down to us. I hand it to Daniel, and he drinks.':'Then the cup comes to me, and I drink. I give it to Rachel.','',[]);if(gone())return;if(q===hall.tap[0])break}hall.tap=[];
 hall.kcup=1297;shevaHall(hall,1370);await okay(W?'And then it comes to me.':'Rachel drinks.','','L’chaim');if(gone())return;
 await okay('We leave our cup and the candlesticks here until Shabbat is out.','','Walk home');if(gone())return;A.door();

 /* ================= 5. home ================= */
 const WILL={guest:['Ask somebody to join us',`${pal}: “Yes. There’s always somebody who’s new in shul.”`,'to ask somebody to join us on Friday nights'],torah:['Learn something together',`${pal}: “You choose next week, and I’ll choose the week after.”`,'to learn something together on Friday nights'],walk:['Go for a walk afterwards',`${pal}: “Up to the corner and back. Then tea from the urn.”`,'to go for a walk together on Friday nights']};
 S.t=1370;await next(home);if(gone())return;
 const plan=await pickOne(`${pal}: “Next week it’s our own table, in our own home. What shall we do every Friday night?”`,'',Object.entries(WILL).map(([k,v])=>[k,v[0]]));if(gone())return;A.tick();await okay(WILL[plan][1],'','“Good night”');if(gone())return;
 yearEnd('Our first Shabbat',['We ate with everyone at a long table, and there were sheva brachot.',`${W?'I':'Rachel'} lit two candles, said the bracha and prayed for a ${ask==='b'?'son':'daughter'}.`,`We decided ${WILL[plan][2]}.`],'Our first Shabbat again',()=>openYear(S.who,K))})()}
