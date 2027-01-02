/* ===== THE TWINS' FIRST DAYS, AT THEIR OWN PACE: fetching them, Friday night, the kiddush after her naming, and the morning of the brit =====
   Scenes for the twins' chapter (the-twins.js and the-twins-names.js call them). Sam, 1 January 2027: "Let it linger, live with it." Everything here is a thing to do or somebody who
   has something to say, in any order, and I can go on when I like.
   Peninei Halacha, Shabbat 4:3: one candle is enough, two are the custom, "ויש נוהגות להדליק נר נוסף לכל אחד מבני הבית", so I choose, and both stand. Shabbat 6:1: a woman's duty in
   Kiddush is the same as a man's, and she may say it for him, so either of us says it. Shabbat 6:10: Kiddush with cake. Bereishit 48:20 for Efrayim and Menashe.
   Shalom Aleichem is from the Koren siddur (Ashkenaz), on Sefaria. Mishpacha 8:11: the chair is set out in honour of Eliyahu, the angel of the covenant. 8:10: the meal is a mitzvah.
   Our daughter was born first. So our son isn't his mother's firstborn, and the chapter has no pidyon haben in it */
SAY.shal8={plain:1,n:'Shalom Aleichem',he:'שלום עליכם',part:'The first of its four verses. We sing them all.',ph:[['שָׁלוֹם עֲלֵיכֶם, מַלְאֲכֵי הַשָּׁרֵת, מַלְאֲכֵי עֶלְיוֹן','Shalom aleichem, malachei hasharet, malachei elyon','Peace to you, angels who serve, angels of the Most High,'],['מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים, הַקָּדוֹשׁ בָּרוּךְ הוּא','mimelech malchei hamelachim, haKadosh Baruch Hu','from the King of kings, the Holy One, blessed is He.']]};
/* what we wear on Shabbat. Mine is what I chose on Friday, and her hair is always covered here */
/* the picture keeps its size behind a page of words, and doesn't shrink into the corner */
const still8=()=>{const fit=shulFit;shulFit=()=>{if($('#panel').offsetHeight<vh*.45)fit()}},
 shab8=()=>{const W=S.who==='w';return{w:'w_shabs_'+(W&&['pl','te','co'].includes(SHABC)?SHABC:'pl'),m:'m_shab'+(!W&&SHABC==='bl'?'_bl':'')}},
 /* a nurse, 250 tall, facing left */
 NURSE8=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${-k} ${k})"><ellipse cx="4" cy="-2" rx="50" ry="7" fill="#2a1408" opacity=".3"/><path d="M-26 -118L-24 -8H-4L4 -112Z" fill="#3f6f92" ${INK7s}/><path d="M-4 -118L8 -8H30L28 -118Z" fill="#4a7ea4" ${INK7s}/><path d="M-28 -12H-4Q8 -8 8 0H-28ZM6 -12H30Q44 -8 44 0H6Z" fill="#fffdf6" ${INK7s}/>
  <path d="M-32 -98Q-36 -186 -14 -200Q4 -206 20 -198Q34 -182 34 -98Q0 -88 -32 -98Z" fill="#5f9ac0" ${INK7s}/><path d="M6 -130H28V-106H6Z" fill="#528cb2" ${INK7s}/><path d="M12 -176h16v12h-16z" fill="#fffdf6" ${INK7s}/><path d="M-4 -201L8 -184L18 -200V-214H0Z" fill="#a8714a" ${INK7s}/>
  <ellipse cx="-16" cy="-240" rx="15" ry="15" fill="#2e211c" ${INK7s}/><path d="M-16 -232Q-16 -254 6 -254Q28 -254 27 -232Q34 -224 27 -221Q26 -205 9 -204Q-12 -205 -16 -232Z" fill="#b57c52" ${INK7s}/><path d="M-18 -222Q-26 -262 8 -262Q28 -260 28 -242Q8 -246 -4 -230Q-6 -218 -18 -222Z" fill="#2e211c" ${INK7s}/><ellipse cx="18" cy="-231" rx="2.200" ry="2.200" fill="#3a2417"/><path d="M12 -214q6 5 12 0" fill="none" stroke="#7d3f2a" stroke-width="2.5" stroke-linecap="round"/>
  ${[['#3a2417',25],['#5f9ac0',20]].map(([a,b])=>`<path d="M-4 -182L-6 -150L12 -128" fill="none" stroke="${a}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<ellipse cx="17" cy="-122" rx="10" ry="9" fill="#b57c52" ${INK7s}/></g>`,
 /* a baby strapped into a car seat: SEAT8 with somebody in it */
 INSEAT8=(x,y,k,c,[,,a])=>SEAT8(x,y,k,c)+`<g transform="translate(${x} ${y}) scale(${k})"><g transform="translate(20 -84) rotate(28) scale(.3)">${pic(a==='#7fa9c9'?'tw_bb':'tw_bg',-158,-105,236,300)}</g><path d="M-4 -74Q-8 -56 -18 -46M16 -60Q0 -50 -18 -46M-18 -46L-30 -36" fill="none" stroke="#33363c" stroke-width="4.5" stroke-linecap="round"/><rect x="-23" y="-51" width="10" height="10" rx="2" fill="#c8402f"/></g>`,
 /* one small candle for a child, its foot at x,y and 74 tall */
 KNER8=(x,y,lit,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="-2" rx="26" ry="5" fill="#3a2010" opacity=".28"/><path d="M-24 -4Q-24 -14 -8 -14V-24H8V-14Q24 -14 24 -4Z" fill="#d9b35a" ${INK7s}/><path d="M-7 -60H7V-24H-7Z" fill="#fffdf6" ${INK7s}/><path d="M0 -60v-7" stroke="#3a2417" stroke-width="2.5"/>${lit?'<path d="M0 -90Q12 -74 0 -64Q-12 -74 0 -90Z" fill="#ffc75e" stroke="#e08a2c" stroke-width="2"/>':''}</g>`,
 /* a room in our home: a wall, a skirting board and a wooden floor */
 /* a table top right in front of me, seen close: 5.5 pixels to a centimetre, so that my siddur and my phone are their own size and can still be tapped */
 DESK8=`<path d="M-2000 938H2800V2400H-2000Z" fill="#b98957" ${INK7}/><path d="M-2000 1046H2800" stroke="#8a5f34" stroke-width="5"/>`,desk8=(n,x,y)=>`<g data-cm="5.5">${nearAt(5.5,n,x,y)}</g>`,
 home8=(inner,fit)=>box7(800,920,`<rect x="-2000" y="-2000" width="4800" height="2560" fill="#f3e6cf"/><rect x="-2000" y="560" width="4800" height="2500" fill="#c49a68"/>${[620,700,800,930].map(y=>`<path d="M-2000 ${y}H2800" stroke="#9c7443" stroke-width="3" opacity=".6"/>`).join('')}<path d="M-2000 548H2800V566H-2000Z" fill="#fff6e2" ${INK7s}/>`+inner,fit)||still8(),
 /* the candles on their table by the window, Rachel beside it and Daniel across from her, in our Shabbat clothes. eyes: her hands are over them */
 /* the candles on a small table. n: how many of the twins' candles are on it. more: the ones not put out yet are at the end of it, to tap */
 /* Painter's table by the window at dusk. 7.5 pixels to a centimetre: Rachel stands in front of the table, at the left. Daniel stands where I do */
 lights8=(n,lit,tap,eyes,more)=>{const Cs=shab8(),k2=x=>KNER8(x,1040,lit,2),FL=x=>`<g><ellipse cx="${x}" cy="540" rx="58" ry="74" fill="#ffd877" opacity=".35"/><path d="M${x} 500Q${x+17} 542 ${x} 576Q${x-17} 542 ${x} 500Z" fill="#ffc75e" stroke="#e08a2c" stroke-width="3"/><path d="M${x} 532q7 20 0 34q-7 -14 0 -34z" fill="#fff6d8"/></g>`,c=[470,375].slice(0,n).map(k2).join('')+(lit?[667,787].map(FL).join(''):'');
  box7(1024,1536,`<rect x="-3000" y="-3000" width="7000" height="3100" fill="#e6cba6"/><rect x="-3000" y="1500" width="7000" height="3000" fill="#a9713d"/>${[[-3000,0],[1023,1023]].map(([x,u])=>`<svg x="${x}" y="0" width="3001" height="1536" viewBox="${u} 0 1 1536" preserveAspectRatio="none">${pic('dusk',0,0,1024,1536)}</svg>`).join('')}${pic('dusk',0,0,1024,1536)}${lit?'<rect x="-3000" y="-3000" width="7000" height="8000" fill="#1b1a44" opacity=".16"/><circle cx="727" cy="600" r="330" fill="#ffc75e" opacity=".2"/>':''}`
   +(tap?thing7('cand','The candles',590,540,270,540,c+(more&&n<2?'':dot7(727,820))):c)+(more&&n<2?thing7('more','A candle for one of the twins',320,970,220,180,[470,375].slice(n).map(x=>KNER8(x,1136,0,2)).join('')+dot7(n?375:422,1060)):'')
   +stand7(eyes?Cs.w.replace('w_shabs','w_eyess'):Cs.w,168,1512,1240),[30,230,940,960])};

/* ================= Thursday: we fetch them from the hospital ================= */
async function twinsHome8(gone,next,wall,car){const W=S.who==='w',K='twins',pal=W?'Noa':'Ezra',SC={boy:'#5f8a4a',girl:'#8a5a86'},T={boy:BOY8,girl:GIRL8},us=(x1,x2,y,h)=>stand7(W?'w_stand':'m_stand',x1,y,h*(W?.93:1))+stand7(W?'m_stand':'w_stand',x2,y,h*(W?1:.93));let q,c,s;
 const inn={},met={};
 const ward=()=>box7(800,920,wall('#efe3d3','#e0c9a8')+`<path d="M60 70H250V270H60Z" fill="#dff0f6" ${INK7}/><path d="M155 70V270" stroke="#b98957" stroke-width="10"/><path d="M60 70H250V270H60Z" fill="none" stroke="#b98957" stroke-width="14"/><path d="M430 300H770V322H430Z" fill="#b98957" ${INK7}/>`
   
   +us(330,440,800,370)+((BX=>met.box===2?'':met.box?`<g transform="translate(-185 372)">${BX}</g>`:thing7('box','The biscuits for the nurses',440,190,150,122,BX+dot7(515,268)))(`<path d="M462 244H568V302H462Z" fill="#c95f43" ${INK7}/><path d="M454 224H576V250H454Z" fill="#dc7a5c" ${INK7}/><path d="M515 224V302" stroke="#f0c04f" stroke-width="12"/><path d="M515 224Q486 196 490 218Q494 226 515 224Q544 196 540 218Q536 226 515 224Z" fill="#f0c04f" ${INK7s}/>`))+thing7('nurse','Sister Adams',588,440,140,160,NURSE8(658,800,1.38)+(met.nurse?'':dot7(658,560)))
   +[['boy',150,250],['girl',650,550]].map(([k,x,sx])=>{const t=k==='boy'?'Boy':'Girl',cot=`<g transform="translate(${x} 800) scale(.6)">${COT8(0,0,t,T[k][2],T[k][3])}</g>`;return inn[k]?cot.replace(BABE8(T[k][2],T[k][3]),'')+INSEAT8(sx,888,.95,SC[k],T[k]):SEAT8(sx,888,.95,SC[k])+thing7(k,k==='boy'?'Our son':'Our daughter',x-95,636,190,254,cot+dot7(x+54,690))}).join(''),[20,180,760,730]);
 S.t=600;await next(ward);if(gone())return;
 c='Thursday. We take the twins home today.';s='They go in their seats.';
 for(;;){ward();q=await pickOne(c,s,inn.boy&&inn.girl?[['ok','Go down to the car',1]]:[]);if(gone())return;if(q==='ok'&&met.box===1){c='The biscuits are still in my hands.';s='';continue}if(q==='ok')break;s='';
  if(q==='nurse'&&met.box===1){met.box=2;A.cloth();c='“These are for everyone who looked after them.”';s='Sister Adams: “We’ll have them with our tea.”'}
  else if(q==='nurse'){met.nurse=1;ward();await okay('Sister Adams: “The ward’s number is on their cards. Somebody is here all night, so phone us if you want to ask anything.”','','“Thank you, Sister”');if(gone())return;c=''}
  else if(q==='box'){met.box=1;A.cloth();c='I give them to Sister Adams.'}
  else{inn[q]=1;A.cloth();A.good(1);c=q==='boy'?'Our son is in his seat.':'Our daughter is in her seat.'}}
 A.door();
 /* outside: each seat is fastened in the car */
 const fast={},out=()=>{const b=CARS8[car],k=500/420,sky=`<rect x="-2000" y="-2000" width="4800" height="2600" fill="#cfe3ea"/><path d="M-2000 420Q-200 330 200 350T800 320T2800 390V560H-2000Z" fill="#8fa884" ${INK7}/><path d="M40 130H760V560H40Z" fill="#efe2cc" ${INK7}/><path d="M26 112H774V146H26Z" fill="#c98a5c" ${INK7}/>${[0,1,2,3,4].map(i=>`<path d="M${84+i*132} 262h84v84h-84z" fill="#d6e9ee" ${INK7s}/><path d="M${126+i*132} 262v84" stroke="#3a2417" stroke-width="2.5"/>`).join('')}<path d="M330 400H470V560H330Z" fill="#8fc0d0" ${INK7}/><path d="M400 400V560" stroke="#3a2417" stroke-width="4"/>${tag7(400,222,'Hospital',46)}<rect x="-2000" y="548" width="4800" height="3000" fill="#b9b3ae"/><path d="M-2000 548H2800" stroke="#3a2417" stroke-width="4"/>`,
   /* their hats, seen through the back window */
   hat=(i,w)=>{const r=b.at[2]*k,x=60+(b.at[0]+i*(car==='van'?92:80)-13*b.at[2])*k,y=722-204*k+(b.at[1]-66*b.at[2])*k;return`<ellipse cx="${x}" cy="${y}" rx="${19*r}" ry="${18*r}" fill="#f0c3a0" ${INK7s}/><path d="M${x-20*r} ${y+2*r}Q${x-20*r} ${y-24*r} ${x} ${y-24*r}Q${x+20*r} ${y-24*r} ${x+20*r} ${y+2*r}Q${x} ${y-10*r} ${x-20*r} ${y+2*r}Z" fill="${w[2]}" ${INK7s}/>`},
   body=car8(car,60,722,500,0)+['girl','boy'].map((n,i)=>fast[n]?`<g transform="translate(60 ${722-204*k}) scale(${k})">${SEAT8(b.at[0]+i*(car==='van'?92:80),b.at[1],b.at[2],SC[n])}</g>`+hat(i,T[n]):'').join('');
  box7(800,920,sky+(fast.girl&&fast.boy?thing7('car','Our car',50,470,520,262,body+dot7(310,640)):body)+(fast.girl?'':thing7('girl','Our daughter in her seat',60,770,140,120,INSEAT8(130,880,1,SC.girl,GIRL8)))+(fast.boy?'':thing7('boy','Our son in his seat',240,770,140,120,INSEAT8(310,880,1,SC.boy,BOY8)))+us(600,710,890,330),[14,200,772,700])};
 await next(out);if(gone())return;c='The seats go in the back.';
 while(!fast.girl||!fast.boy){out();q=await pickOne(c,'',[]);if(gone())return;fast[q]=1;A.click();A.good(1);c=`${q==='boy'?'He':'She'}’s in, and the strap is tight.`}
 out();await tap7(K,c,W?'I sit in the back, next to them. Daniel drives.':'Rachel sits in the back, next to them. I drive.',['car'],{});if(gone())return;if(!rewinding())motor(3);
 /* our street: Pieter from next door, and my friend */
 const hi={},home=()=>box7(1190,898,street7()+car8(car,10,842,380,0)+us(450,550,846,256)+INSEAT8(424,872,.62,SC.girl,GIRL8)+INSEAT8(590,872,.62,SC.boy,BOY8)
   +thing7('piet','Pieter',632,566,130,286,`<g transform="translate(1394 0) scale(-1 1)">${PIET8(697,846,1)}</g>`+(hi.piet?'':dot7(697,712)))+thing7('pal',pal,776,566,120,286,stand7(W?'noa1':'ez1',836,846,262)+(hi.pal?'':dot7(836,712))),[390,520,520,370],1);
 await next(home);if(gone())return;c='Home.';
 for(;;){home();q=await pickOne(c,'',[['ok','Take them inside',1]]);if(gone())return;if(q==='ok')break;c='';
  if(q==='piet'){if(!hi.piet){await okay('Pieter from next door: “So this is why you needed a bigger car! Which one is older?”','','“Our daughter, by six minutes”');if(gone())return}hi.piet=1;home();await okay('Pieter: “I’m at home most days. Knock if you need a hand.”','','“Thank you, Pieter”');if(gone())return}
  else{await okay(`${pal}: “There’s a pot of chicken soup in your fridge. It’s enough for tonight and tomorrow.”`,'',`“Thank you, ${pal}”`);if(gone())return;hi.pal=1}}
 A.door();return 1}

/* Kiddush at our own table on Friday night. I choose who says it. room(o) is the room with all of us in it, and o.tap says who can be tapped. back() is what else stands on the table */
async function kiddush8(gone,next,K,room,back,tab){
 const pal=S.who==='w'?'Daniel':'Rachel';room({tap:['me','pal']});let q=await pickOne('One of us says Kiddush for everyone. Who says it?','A man or a woman can. Peninei Halacha, Shabbat 6:1',[]);if(gone())return;const mine=['me',S.who==='w'?'bride':'groom'].includes(q);A.tick();
 const cand='The candles are lit. I don’t move them on Shabbat.',bread='The challot stay covered until after Kiddush.',ko={at:'home',back,tab,id:'kiddush',k:K,c:'I fill the cup.',why:{cand}};
 await next(()=>kidTable(ko,0));if(gone())return;
 if(mine){await kiddushAt(ko,gone);if(gone())return;await next(()=>room({tap:['pal'],cup:1}));if(gone())return;sipIt();await tap7(K,'Everyone answers “Amen”, and I drink.',`I pass the cup to ${pal}.`,['pal','bride','groom'],{});if(gone())return;A.pour&&A.pour()}
 else{await mTap(gone,K,'I fill the cup.',['wine'],{cup:'The cup is empty. First the wine.',bread,cand});if(gone())return;A.water();kidTable(ko,1);
  await mTap(gone,K,`I give the cup to ${pal}.`,['cup'],{wine:'The cup is full.',bread,cand});if(gone())return;
  await next(()=>room());if(gone())return;
  await line8(pal,SHW.kid[0]+' … '+SHW.kid[4],'Yom hashishi. Vaychulu hashamayim … ki vo shavat mikol melachto asher bara Elohim la’asot','The sixth day. The heavens were finished … because on it He rested from all the work of creating.','Go on');if(gone())return;
  await line8(pal,BA+', בּוֹרֵא פְּרִי הַגָּפֶן',BAt+', borei peri hagafen','Blessed are You, Hashem our God, King of the universe, who creates the fruit of the vine.');if(gone())return;
  await line8(pal,BA+', אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ … '+SHW.kid[10],BAt+', asher kideshanu bemitzvotav veratzah vanu … Baruch atah Hashem, mekadesh haShabbat','Blessed are You, Hashem our God, King of the universe, who made us holy with His mitzvot and delighted in us … Blessed are You, Hashem, who makes Shabbat holy.');if(gone())return;
  A.good(2);room({tap:['pal'],cup:1});await tap7(K,`${pal} drinks, and holds the cup out to me.`,'',['pal','bride','groom'],{});if(gone())return;sipIt()}
 return mine}

/* ================= Friday night, after the blessing: Shalom Aleichem, Kiddush and the meal =================
   Daniel's parents are with us until the brit, where they're the kvatters */
async function twinsTable8(gone,next,four){const W=S.who==='w',K='twins',pal=W?'Daniel':'Rachel',mum=W?'Daniel’s mother':'My mother',dad=W?'Daniel’s father':'My father',C=shab8();let q;
 const extra=(a,b,y,k)=>four?KNER8(a,y,1,k)+KNER8(b,y,1,k):'',
  room=(o={})=>{const Y=738,p=(k,n,x,t)=>{const h=tallAt('home2',n,x,Y,1),f=o.hold===k?hold8(n,x,Y,h,BOY8,1):stand7(n,x,Y,h);return(o.tap||[]).includes(k)?thing7(k,t,x-73,Y-h-6,146,h+10,f+dot7(x,Y-h*.45)):f},
    bask=(k,x,w)=>{let g=BASK8(x,744,.64,w);if(o.hold&&k==='boy')g=g.replace(BABE8(w[2],w[3]),'');if(o.cry===k)g+=`<g class="st7" fill="none" stroke="#3a2417" stroke-width="6" stroke-linecap="round"><path d="M${x-62} 566q-16 -18 -8 -38M${x+62} 566q16 -18 8 -38M${x} 552v-30"/></g>`;return(o.tap||[]).includes(k)?thing7(k,k==='boy'?'Our son':'Our daughter',x-88,560,176,206,g+dot7(x,700)):g};
   box7(1200,800,`<rect x="-1500" y="-1500" width="4200" height="1510" fill="#d9ccb8"/><rect x="-1500" y="790" width="4200" height="1500" fill="#b4854f"/>${pic('home2',0,0,1200,800)}<path d="M62 78L270 152V440L62 480Z" fill="#141a45" opacity=".62"/><rect width="1200" height="800" fill="#141a45" opacity=".13"/>`
    +thingAt('home2','sh_candles1',598,484)+extra(540,656,484,.8)+thingAt('home2',o.eaten?'sh_challot_cut':'sh_challot_cover',700,496)+thingAt('home2','sh_kcup',508,494)+thingAt('home2','sh_wine',482,482)
    +bask('girl',92,GIRL8)+p('dad','fm0',252,dad)+p('mum','fw1',376,mum)+p(W?'me':'pal',C.w,W?496:800,W?'Me':'Rachel')+p(W?'pal':'me',C.m,W?800:496,W?'Daniel':'Me')+bask('boy',940,BOY8),[2,254,1034,520],1);still8()};
 const back=()=>'<rect width="900" height="1342" fill="#141a45" opacity=".2"/>'+mThing('cand','sh_candles1','The candles',450,968,185)+extra(330,570,962,1.05);
 S.t=1155;await next(()=>room());if(gone())return;
 await okay(`${W?'Daniel’s':'My'} mother and father are here until the brit.`,'We stand round the table and sing Shalom Aleichem.','Sing');if(gone())return;cap('');await sayIt('shal8');if(gone())return;
 const mine=await kiddush8(gone,next,K,room,back);if(gone())return;
 /* the meal. Halfway through it our son cries */
 const over=back().replace('class="tp" data-g="cand" tabindex="0" role="button"','');
 const mid={then:['chick'],go:async set=>{await next(()=>room({cry:'boy',tap:['boy'],eaten:1}));if(gone())return;await tap7(K,'Our son is crying.','',['boy'],{});if(gone())return;A.cloth();
   room({hold:'me',tap:['mum'],eaten:1});await tap7(K,'I pick him up, and walk up and down with him.','',['mum'],{});if(gone())return;
   await okay(`${mum}: “Give him to me. Your soup is getting cold.”`,'','“Thank you”');if(gone())return;A.cloth();room({hold:'mum',eaten:1});
   await okay(`${mum}: “${W?'His father was':'You were'} just the same, asleep while I walked and awake when I sat down.”`,'','Go back to my place');if(gone())return;await next(set)}};
 await next(()=>{const[w,h]=META.ml_home;easel(w,h,450,pic('ml_home',0,0,w,h)+over);Z=[...MTAB.home[2]];shulFit()});if(gone())return;
 const r=await meal({at:'home',bread:'challot',food:['soup','chick'],day:['shab'],men:W?2:1,motzi:mine?'':pal,teach:1,k:K,over,mid,talk:[
  [`${dad}: “Do you know why we say Efrayim and Menashe to a boy?”`,'','“Tell us”'],
  [`${dad}: “They were Yosef’s sons. Their grandfather Yaakov blessed them, and said that Israel would use their names to bless its children.”`,'Bereishit 48:20','Go on'],
  [`${dad}: “My father blessed me like that every Friday night. I was thirty, and he still did it.”`,'','Go on'],
  [`${mum}: “After lunch tomorrow I’ll sit with them, and you two can sleep.”`,'','“Yes, please”']]});if(gone()||!r||r.left)return;
 S.t=1290;await next(()=>room({eaten:1}));if(gone())return;
 await okay('The twins are asleep.','Pieter is coming at nine in the morning.','“Good night”');if(gone())return;return 1}

/* ================= Shabbat: the kiddush in shul, where everyone comes to see them ================= */
async function twinsKiddush8(gone,next,say8){const W=S.who==='w',K='twins',pal=W?'Noa':'Ezra',pp=W?['noa3',312]:['ez3',330],C=shab8(),G=GIRL8[1];let q,c='',s='';
 const st={kid:0,ate:0,held:0,met:{}},
  /* they come up two at a time: who it is, the painting, how tall, and what we say to each other */
  Q=[['leah','Leah','leah_sh',318,[[`Leah: “${G}! Tell me about her name.”`,`“${say8(GIRL8)}”`]]],
   ['rab','The Rabbi','rb_laugh',326,[['The Rabbi: “Mazal tov! On Tuesday there’ll be a big chair that nobody sits in. Do you know whose it is?”','“Eliyahu’s”'],['The Rabbi: “Yes. We set it out in honour of Eliyahu the prophet. He’s called the angel of the covenant, and a brit is a covenant.”','Go on','Peninei Halacha, Mishpacha 8:11']]],
   ['kid','A boy from shul','adon1',214,[['A boy from shul: “Why are they wearing hats inside?”','“To keep their heads warm”'],['“Can I hold one?”','“Yes, when you’re sitting down”']]],
   ['levin','Mrs Levin','fw3',312,[['Mrs Levin: “My twins are forty now. Feed them both at the same time, or you’ll never sit down.”','“Thank you, Mrs Levin”']]],
   ['josh','Josh','fm3',332,[['Josh: “And him? What’s his name?”','“He gets it on Tuesday, at his brit”']]],
   ['pal',pal,...pp,[[`${pal}: “You haven’t stopped talking since davening. Shall I hold him, so you can eat?”`,'“Yes, please”']]],
   ['piet','Pieter','',326,[['Pieter: “I’ve had tea and two pieces of cake. Somebody told me that they said her name out loud in there.”','“They did. Thank you for coming”']]]],
  RK='kiddush',hall=()=>{const a=Q.filter(p=>!st.met[p[0]]).slice(0,2),who=(p,x)=>{const h=p[2]?tallAt(RK,p[2],x,1040,1):172*cmAt(RK,x,1040,1),d=p[2]?stand7(p[2],x,1040,h):`<g transform="translate(${2*x} 0) scale(-1 1)">${PIET8(x,1040,h/261)}</g>`;return st.kid?thing7(p[0],p[1],x-64,1034-h,128,h+10,d+dot7(x,1040-h*.45)):d};
   box7(1300,1264,`<rect x="-2000" y="-2000" width="5300" height="2002" fill="#6b3d1e"/>${pic('kiddush',0,0,1300,1264)}<rect x="-2000" y="1262" width="5300" height="2000" fill="#8a5230"/>`
    +(st.held?hold8(pp[0],388,1056,tallAt(RK,pp[0],0,1056,1),BOY8,1):'')+(W?hold8(C.w,478,1046,tallAt(RK,C.w,0,1046,1),GIRL8,1)+whoAt(RK,C.m,576,1040):whoAt(RK,C.m,478,1040)+hold8(C.w,576,1046,tallAt(RK,C.w,0,1046,1),GIRL8,1))
    +a.map((p,i)=>who(p,706+i*116)).join('')+(st.held?`<g transform="translate(650 1106) scale(-.76 .76)">${PRAM8}</g>`:TWINP8(650,1106,.76,1,1))
    +(st.kid&&!st.ate?thing7('cake','The cake',238,764,112,108,dot7(294,818)):''),[236,560,690,480],1);still8()};
 S.t=690;await next(hall);if(gone())return;
 await okay('The kiddush is ours today. The Rabbi says it for everyone.','We listen to the bracha on the wine, and answer.','Amen');if(gone())return;st.kid=1;A.good(2);c='People come over to see the twins.';s='There’s cake on the table.';
 for(;;){hall();q=await pickOne(c,s,st.ate||Object.keys(st.met).length?[['ok','Walk home',1]]:[]);if(gone())return;c=s='';if(q==='ok')break;
  if(q==='cake'){cap('');await sayIt('mezonot');if(gone())return;st.ate=1;A.good(2);c='Kiddush counts where I eat.';s='Peninei Halacha, Shabbat 6:10';continue}
  const p=Q.find(z=>z[0]===q);if(!p)continue;for(const l of p[4]){await okay(l[0],l[2]||'',l[1]);if(gone())return}st.met[q]=1;if(q==='pal'){st.held=1;A.cloth()}A.tick()}
 if(st.ate){cap('');await sayIt('hamichyah');if(gone())return}
 return 1}

/* ================= Tuesday, after the brit: everyone who has come, before we sit down =================
   The meal itself is meal()'s own table, and it will move into the big hall */
async function twinsGuests8(gone,next,say8,{hallBg,nm,low,cm,DM,SD,RM,ART}){const W=S.who==='w',met={},Y=1500;let q,c='The brit is finished, and the table is being laid.',s='',plate=0;
 const plat=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="${cm(13)}" ry="${cm(3.4)}" fill="#fffdf6" ${INK7s}/>${pic('br2',-cm(8),-cm(10.5),cm(16),cm(16)*META.br2[1]/META.br2[0])}</g>`,
  room=talk=>{const h=cm(177),p=(k,t,x,f,done,w=216)=>talk?f:thing7(k,t,x-w/2,Y-h-6,w,h+12,f+(done?'':dot7B(x,Y-h*.45))),T=Y-cm(75);
   const others=['gran','dadr','mumr','rb','norm','bow','dadd','mumd','chaz','ezra','bro'].filter(k=>k!==DM).map((k,i)=>whoAt(RM,ART[k],[330,560,790,1010,1240,1480,1715,1950,2180,2410][i],1060)).join('');
   box7(2740,1690,hallBg+others
   +p('mum',nm(DM),960,hold8(ART[DM],960,Y,h,BOY8),met.mum)+whoAt(RM,W?'bw_bride':'bm_groom',1200,Y)+(plate===1?plat(1200,Y-cm(W?80:72)):'')
   +p('piet','Pieter',1440,`<g transform="translate(2880 0) scale(-1 1)">${PIET8(1440,Y,cm(172)/261)}</g>`+(plate===2?plat(1400,Y-cm(72)):''),met.piet&&plate!==1)
   +p('moh','The mohel',740,whoAt(RM,'gm3',740,Y),met.moh)
   +`<ellipse cx="1760" cy="${Y-4}" rx="200" ry="20" fill="#2a1408" opacity=".3"/><path d="M1580 ${T}H1940L1952 ${Y-14}H1568Z" fill="#fffdf6" ${INK7}/><path d="M1640 ${T+20}L1632 ${Y-20}M1760 ${T+20}V${Y-20}M1880 ${T+20}L1888 ${Y-20}" stroke="#c9b98f" stroke-width="5" opacity=".7"/><ellipse cx="1760" cy="${T}" rx="182" ry="24" fill="#fffdf6" ${INK7}/>`
   +prop7('br0',1690,T+8,cm(34))+prop7('ml_salad',1845,T+10,cm(26))+(talk||plate?'':thing7('food','The food',1580,T-cm(32),360,cm(56),dot7B(1760,T+50))),[630,815,1330,740],1);still8()};
 S.t=575;await next(room);if(gone())return;
 for(;;){room();q=await pickOne(c,s,[['ok','Say a few words',1]]);if(gone())return;if(q==='ok')break;c=s='';
  if(q==='food'){plate=1;A.cloth();c='I take a plate for Pieter.';continue}
  if(q==='mum'){await okay(`${nm(DM)}: “He’s asleep. I’ll keep him here, and you go and eat.”`,'','“Thank you”');if(gone())return}
  if(q==='moh'){await okay('The mohel: “I can’t stay for the meal. I’ll come tomorrow morning to see him. If you want to ask me anything before then, phone me.”','','“We will. Thank you”');if(gone())return}
  if(q==='piet'){if(!met.piet){await okay('Pieter: “Mazal tov! Is that how you say it? And what’s his name?”','',`“${BOY8[1]}”`);if(gone())return}
   if(plate===1){plate=2;A.cloth();c='“This is for you. Thank you for Shabbat, there and back.”'}else if(!plate)c='Pieter has nothing to eat yet.'}
  met[q]=1;A.tick()}
 const L={him:['Our son’s name',`“Our son is ${BOY8[1]}. ${say8(BOY8)}”`],her:['Our daughter’s name',`“Our daughter is ${GIRL8[1]}. ${say8(GIRL8)}”`],ty:['Thank everyone',`“Thank you to ${low(SD)}, who was the sandek, to the mohel, to the kvatters, and to everyone who came and helped.”`]},said=[];
 c='What do I tell them?';
 for(;;){room(1);q=await pickOne(c,'',[...Object.keys(L).filter(k=>!said.includes(k)).map(k=>[k,L[k][0]]),...said.length?[['ok','Sit down to eat',1]]:[]]);if(gone())return;if(q==='ok')break;said.push(q);c=L[q][1]}
 return 1}
