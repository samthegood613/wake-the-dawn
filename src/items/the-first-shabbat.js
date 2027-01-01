/* ===== OUR FIRST SHABBAT: two candles, a prayer, and a table for two =====
   The Shabbat in the week of sheva brachot, after the morning after the wedding. Sam, 1 January 2027: "First Shabbat they're married, Rachel says a prayer at candle lighting for children,
   you choose if she asks for boy or girl and then when the twins are born we put in that her prayer was answered with extra bracha."
   Peninei Halacha, Shabbat 4:1: many women pray after lighting for their children to be learned in Torah ("נשים רבות נוהגות להתפלל אחר הדלקת נרות על בניהן שיהיו תלמידי חכמים").
   Mishnah Berurah 263:2: once she has finished the lighting and the bracha, it's right for her to pray that Hashem give her children who shine in Torah ("ראוי שתתפלל האשה אחר שתגמור ההדלקה
   והברכה שיתן לה הקב"ה בנים זכרים מאירים בתורה"). So it comes after the bracha, and asking for children then is as old as the custom. 4:4 the Ashkenazi way: she lights, covers her eyes and
   says the bracha, and then looks. The siddur that we use (Siddur Ashkenaz, on Sefaria) has no words for this prayer, so she says it in her own, and it asks for what 4:1 says.
   The one line that comes back to it is in the-twins.js. Here nothing hints at what is coming, and nobody says that whoever asks is given.
   Shabbat 6:1: a woman may say Kiddush for a man. Mishpacha 5:24: sheva brachot are said when there's a meal with ten men, and nobody has to have one every day; 5:25 on Shabbat no new face is
   needed. Eshet Chayil is Mishlei 31:10 and 11, from the same siddur. What Friday taught (shabbat-friday.js) isn't taught again: we do it. The rooms are from the-twins-days.js */
YEAR.fshab={n:'Our first Shabbat',s:'Candles, a prayer, and a table for two',b:'Peninei Halacha',src:'Shabbat 4 and 6',c:'#8a5a2c',own:1,p:[],go:a=>firstShabbat(a)};
MARRIED.fshab=1;
SAY.eshet8={plain:1,n:'Eshet Chayil',he:'אשת חיל',part:'How it begins. Mishlei 31:10',ph:[['אֵשֶׁת חַיִל מִי יִמְצָא, וְרָחֹק מִפְּנִינִים מִכְרָהּ','Eshet chayil mi yimtza, verachok mipeninim michrah','A woman of strength, who can find? She is worth far more than pearls.'],['בָּטַח בָּהּ לֵב בַּעְלָהּ, וְשָׁלָל לֹא יֶחְסָר','Batach bah lev ba’lah, veshalal lo yechsar','Her husband’s heart trusts in her, and he lacks nothing.']]};

function firstShabbat(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',K='fshab',pal=W?'Daniel':'Rachel';let q,c,s;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  on={},PUT={wine:['sh_wine',508,482],cup:['sh_kcup',540,494],cand:['sh_candles0',598,484],cover:['sh_challot_cover',672,496]},
  /* our home, with its table. o.bare: it's still being laid. Two people, the table behind them, and a box of wedding presents */
  room=(o={})=>{const Y=738,HT=k=>tallAt('home2',k,0,Y,1),C=o.week?{w:'w_stand',m:'m_stand'}:shab8(),p=(k,n,x,t)=>(o.tap||[]).includes(k)?thing7(k,t,x-62,Y-HT(n)-6,124,HT(n)+10,whoAt('home2',n,x,Y)+dot7(x,Y-HT(n)*.45)):whoAt('home2',n,x,Y),x1=o.bare?330:408,x2=o.bare?434:788,night=!o.week;
   box7(1200,800,`<rect x="-1500" y="-1500" width="4200" height="1510" fill="${night?'#d9ccb8':'#efe2cc'}"/><rect x="-1500" y="790" width="4200" height="1500" fill="${night?'#b4854f':'#c9975f'}"/>${pic('home2',0,0,1200,800)}${night?'<path d="M62 78L270 152V440L62 480Z" fill="#141a45" opacity=".62"/><rect width="1200" height="800" fill="#141a45" opacity=".13"/>':''}`
    +Object.entries(PUT).map(([k,[n,x,y]])=>!o.bare||on[k]?thingAt('home2',k==='cand'&&!o.bare?'sh_candles1':k==='cover'&&o.eaten?'sh_challot_cut':n,x,y):'').join('')
    +p(W?'me':'pal',C.w,W?x1:x2,W?'Me':'Rachel')+p(W?'pal':'me',C.m,W?x2:x1,W?'Daniel':'Me')
    +(o.bare?`<ellipse cx="668" cy="774" rx="176" ry="10" fill="#2a1408" opacity=".3"/><path d="M508 706L518 774H818L828 706Z" fill="#c99a68" ${INK7}/><path d="M502 694H834V714H502Z" fill="#d9ae7c" ${INK7}/>${tag7(668,746,'From the wedding',23)}`
     +[['cand','My grandmother’s candlesticks',546],['cup','The cup',628],['cover','The challot and their cover',710],['wine','The wine',792]].map(([k,t,x],i)=>on[k]?'':thing7(k,t,x-41,590,82,120,thingAt('home2',PUT[k][0],x,702,1)+(o.still?'':dot7(x,k==='cup'?690:672)))).join(''):''),o.bare?[262,262,580,530]:[318,262,560,490],1);still8()};
 a=await pickUp(K,'I was in the middle of our first Shabbat.',a,1);if(gone())return;
 S.L=S.Ls=1;NO=0;

 /* ================= 1. Friday afternoon: the table, with what people gave us ================= */
 const gran=W?'my grandmother':'Rachel’s grandmother',HV={
  cand:W?['These were my grandmother’s. She gave them to me on Sunday, in a shopping bag.','Daniel: “She told me that she lit them in Cape Town for fifty-one years.”']:['Rachel: “These were my grandmother’s. She gave them to me on Sunday, in a shopping bag.”','“She told me that she lit them in Cape Town for fifty-one years.”'],
  cup:['The Kiddush cup is from Ezra. Our names are on the bottom of it, and the date.',`${pal}: “He asked me three times how we spell them.”`],
  cover:['Noa sewed the cover for the challot.',`${pal}: “There’s a grape in the corner that looks like an onion.”`],
  wine:[`${pal}: “The wine is from the Rabbi and his wife.”`,'There’s a card on it: “For your first Shabbat.”']};
 S.t=960;await next(()=>room({week:1,bare:1}));if(gone())return;
 c='Friday, in our own home. The food is cooked, and we lay the table.';s='';
 while(Object.keys(on).length<4){room({week:1,bare:1});q=await pickOne(c,s,[]);if(gone())return;if(!HV[q]||on[q])continue;on[q]=1;A.cloth();room({week:1,bare:1,still:1});await okay(HV[q][0],HV[q][1],'Go on');if(gone())return;c=Object.keys(on).length<4?'What’s next?':'';s=''}
 A.good(2);await okay('The table is laid, with two places.','',W?'Get dressed':'Get dressed');if(gone())return;

 /* ================= 2. the candles, the bracha, and then her prayer ================= */
 S.t=1095;await next(()=>lights8(0,0,W));if(gone())return;
 if(W){await tap7(K,'Two candles, in my grandmother’s candlesticks.','I light them.',['cand'],{});if(gone())return}
 else{await okay('Two candles, in her grandmother’s candlesticks.','Rachel lights them.','Go on');if(gone())return}
 cap('');$('#panel').innerHTML='';A.cloth();lights8(0,1);await wait(rewinding()?0:1200);if(gone())return;lights8(0,1,0,1);await wait(rewinding()?0:1400);if(gone())return;
 if(W){await okay('I cover my eyes.','','Say the bracha');if(gone())return;cap('');await sayIt('nerot');if(gone())return}
 else{await okay('She covers her eyes.','','Listen');if(gone())return;await line8('Rachel',BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל שַׁבָּת',BAt+', asher kideshanu bemitzvotav vetzivanu lehadlik ner shel Shabbat','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and commanded us to light the Shabbat light.');if(gone())return}
 lights8(0,1,0,1);await okay(W?'My eyes are still covered. Many women pray for children now, and I do too.':'Her eyes are still covered. Many women pray for children now, and Rachel does too.','Peninei Halacha, Shabbat 4:1','Go on');if(gone())return;
 q=await pickOne(W?'Shall I ask for a boy or a girl?':'Rachel: “Shall I ask for a boy or a girl?”','',[['b','A boy'],['g','A girl']]);if(gone())return;const ask=q==='g'?'g':'b';LS.set('ask8_'+S.who,ask);A.tick();lights8(0,1,0,1);
 const pr=`“Hashem, please give us a ${ask==='b'?'son. May he':'daughter. May she'} love Your Torah, and bring light into the world.”`;
 await okay(W?pr:'Rachel: '+pr,'','Amen');if(gone())return;
 lights8(0,1);await okay(W?'I look at the candles, and then at Daniel. “Shabbat shalom.”':'She looks at the candles, and then at me. “Shabbat shalom.”','','“Shabbat shalom”');if(gone())return;
 await okay(W?'Daniel goes to shul.':'I go to shul. Ezra keeps a place for me next to him.',W?'I daven at home, by the candles.':'','Go on');if(gone())return;

 /* ================= 3. our table ================= */
 const back=()=>'<rect width="900" height="1342" fill="#141a45" opacity=".2"/>'+mThing('cand','sh_candles1','The candles',450,968,150);
 S.t=1160;await next(()=>room());if(gone())return;
 await okay(W?'Daniel is home from shul.':'I’m home from shul.','We sing Shalom Aleichem.','Sing');if(gone())return;cap('');await sayIt('shal8');if(gone())return;
 if(W){await okay('Daniel: “Now this one is for you.”','Eshet Chayil, which King Shlomo put at the end of Mishlei.','Listen');if(gone())return;SAY.eshet8.part='Daniel sings it. Mishlei 31:10.'}
 else{await okay('Next is Eshet Chayil, which King Shlomo put at the end of Mishlei.','I’ve sung it at other people’s tables. Tonight I sing it to Rachel.','Sing it to her');if(gone())return;SAY.eshet8.part='I sing it to her. Mishlei 31:10.'}
 cap('');await sayIt('eshet8');if(gone())return;
 const mine=await kiddush8(gone,next,K,room,back);if(gone())return;
 const over=back().replace('class="tp" data-g="cand" tabindex="0" role="button"','');let plan='';
 const WILL={guest:['Ask somebody to join us',`${pal}: “Yes. There’s always somebody who’s new in shul.”`,'to ask somebody to join us on Friday nights'],torah:['Learn something together',`${pal}: “You choose this week, and I’ll choose next week.”`,'to learn something together on Friday nights'],walk:['Go for a walk afterwards',`${pal}: “Up to the corner and back. Then tea from the urn.”`,'to go for a walk together on Friday nights']},
  mid={then:['chick'],go:async set=>{await next(()=>room({eaten:1}));if(gone())return;plan=await pickOne(`${pal}: “It’s our home now. What shall we do every Friday night?”`,'',Object.entries(WILL).map(([k,v])=>[k,v[0]]));if(gone())return;A.tick();await okay(WILL[plan][1],'','Bring in the chicken');if(gone())return;await next(set)}};
 await next(()=>{const[w,h]=META.ml_home;easel(w,h,450,pic('ml_home',0,0,w,h)+over);Z=[...MTAB.home[2]];shulFit()});if(gone())return;
 const r=await meal({at:'home',bread:'challot',food:['soup','chick'],day:['shab'],men:W?1:0,motzi:mine?'':pal,teach:1,k:K,over,mid,talk:[
  [`${pal}: “Is there too much salt in the chicken? Tell me the truth.”`,'','“A little. I’d like some more of it”'],
  [`${pal}: “My mother phoned at four o’clock to ask if we had enough food.”`,'','“We have enough for ten”'],
  [`${pal}: “Tomorrow we’re eating at Ezra’s. He’ll have ten men there, so they’ll say the sheva brachot.”`,'Peninei Halacha, Mishpacha 5:24','Go on']]});if(gone()||!r||r.left)return;
 S.t=1310;await next(()=>room({eaten:1}));if(gone())return;
 await okay('The candles are nearly finished. We leave them to go out on their own.','','“Good night”');if(gone())return;
 yearEnd('Our first Shabbat',['We laid our own table, with what people gave us.',`${W?'I':'Rachel'} lit two candles, said the bracha and prayed for a ${ask==='b'?'son':'daughter'}.`,`We decided ${WILL[plan][2]}.`],'Our first Shabbat again',()=>openYear(S.who,K))})()}
