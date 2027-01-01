/* ===== THE TWINS, AND THE FAMILY CAR =====
   Sam, 31 December 2026: "Once they have their twins they'll buy a new family car … Also say hatov on the birth of the twins." Then, that evening, on the twins:
   "One of each so hatov for the pair", and on the car: "Hatov." (He had said shehecheyanu on the car first. CAR8.b is the one word to change, with its two reasons.)
   Peninei Halacha, Berakhot. 17:3 good news for one person is Shehecheyanu, and good news that two or more share is Hatov Vehametiv. A couple who buy something for them
   both say Hatov Vehametiv, and it's good that one of them says it and the other answers Amen. 17:6 on something new, when it's bought and ready to use.
   17:13 on a boy, both parents have Hatov Vehametiv; on a girl, Shehecheyanu when they first see her (note 11: parents who want to say Hatov Vehametiv for a girl may).
   There is no scene of the birth, and nothing is said about what anyone feels. Their names, in shul and at the brit,
   are the last part of this chapter: the-twins-names.js (Sam, 1 January 2027).
   The waiting room, the nursery, the babies, the pram and three of the cars are drawn. Two paintings stand in for the small cars. The briefs are in the pull request */
YEAR.twins={n:'The twins, and a bigger car',s:'Good news and its bracha, two names and a brit',b:'Peninei Halacha',src:'Berakhot 17 and Mishpacha 8',c:'#7c6bb0',own:1,p:[],go:theTwins};
MARRIED.twins=1;
SAY.hatov8={n:'Hatov Vehametiv',he:'הטוב והמטיב',en:'For good news that we share',ph:[B1,['הַטּוֹב וְהַמֵּטִיב','hatov vehameitiv','who is good and does good.']]};
SAY.sheh8={n:'Shehecheyanu',he:'שהחיינו',en:'For good news',ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who has kept us alive, sustained us, and brought us to this time.']]};
const CAR8={b:'hatov8',no:'Shehecheyanu is for something that is mine alone. This car belongs to both of us.'},
 WHEEL8=x=>`<ellipse cx="${x}" cy="168" rx="35" ry="35" fill="#2b2c33" ${INK7}/><ellipse cx="${x}" cy="168" rx="18" ry="18" fill="#c4c9d0" ${INK7s}/><ellipse cx="${x}" cy="168" rx="5" ry="5" fill="#3a2417"/>`,
 /* a baby's seat as it is seen through the back window, and by itself on the ground */
 SEAT8=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 -84Q-58 -30 -40 0H34Q58 -4 60 -26L22 -34Q0 -44 -12 -88Q-28 -100 -46 -84Z" fill="${c}" ${INK7}/><path d="M-32 -74Q-36 -36 -20 -20L30 -18" fill="none" stroke="#fff6e2" stroke-width="7" stroke-linecap="round"/><path d="M-30 -60Q24 -120 46 -28" fill="none" stroke="#3a2417" stroke-width="8" stroke-linecap="round"/></g>`,
 /* a car from the side, 420 by 204, its front to the right. seats: the twins' seats behind the back window */
 CARS8={
  van:{n:'The family van',c:'#4f8f96',d:'M12 168V58Q14 24 46 20H262Q284 20 300 38L338 84L386 96Q406 102 408 126V168Z',w:['M34 86V54Q36 42 48 42H108V86Z','M122 86V42H200V86Z','M214 86V42H258Q272 42 282 54L310 86Z'],l:[114,207],at:[72,84,.4]},
  est:{n:'The station wagon',c:'#5a79a8',d:'M10 168L16 104Q20 92 32 86L56 42Q62 32 76 32H244Q260 32 272 42L314 86L384 98Q406 104 408 128V168Z',w:['M50 88L70 54H124V88Z','M138 88V54H204V88Z','M218 88V54H242Q252 54 260 60L292 88Z'],l:[130,211],at:[90,87,.33]},
  bak:{n:'The bakkie',c:'#d9a441',d:'M10 168V96H194V44Q196 32 210 32H270Q284 32 294 44L326 86L386 98Q406 104 408 128V168Z',w:['M210 88V56Q212 50 218 50H264Q272 50 278 58L302 88Z'],l:[194]},
  small:{n:'The little green car',p:'car0_s'}},
 car8=(k,x,y,w,seats)=>{const c=CARS8[k],s=w/420;return`<ellipse cx="${x+w/2}" cy="${y-3}" rx="${w*.47}" ry="${w*.03}" fill="#2a1408" opacity=".3"/>`+(c.p?pic(c.p,x,y-w*META[c.p][1]/META[c.p][0],w,w*META[c.p][1]/META[c.p][0]):`<g transform="translate(${x} ${y-204*s}) scale(${s})"><path d="${c.d}" fill="${c.c}" ${INK7}/>${c.w.map(d=>`<path d="${d}" fill="#d6e9ee" ${INK7s}/>`).join('')}${seats?SEAT8(c.at[0],c.at[1],c.at[2],'#8a5a86')+SEAT8(c.at[0]+(k==='van'?92:80),c.at[1],c.at[2],'#5f8a4a'):''}
  ${c.l.map(a=>`<path d="M${a} ${k==='bak'?98:96}V158" stroke="#3a2417" stroke-width="2.5" opacity=".7"/>`).join('')}<path d="M${k==='bak'?200:30} 112H400" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>${k==='bak'?`<path d="M6 92H194V104H6Z" fill="#b5852f" ${INK7s}/>`:''}<path d="M384 108q18 4 18 20h-20z" fill="#fff3c4" ${INK7s}/><path d="M12 118h12v24H11z" fill="#c8402f" ${INK7s}/><path d="M${c.l.at(-1)+12} 116h24" stroke="#3a2417" stroke-width="5" stroke-linecap="round"/>${WHEEL8(92)}${WHEEL8(326)}</g>`)},
 PRAM8=`<ellipse cx="0" cy="-2" rx="92" ry="9" fill="#2a1408" opacity=".3"/><path d="M-92 -98H92Q86 -44 40 -40H-40Q-86 -44 -92 -98Z" fill="#7c6bb0" ${INK7}/><path d="M-92 -98Q-90 -160 -20 -162V-98Z" fill="#9a8bc8" ${INK7}/><path d="M92 -98L124 -150H146" fill="none" stroke="#3a2417" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44 -40L46 -18M44 -40L-46 -18" stroke="#3a2417" stroke-width="7"/>${[-52,52].map(x=>`<ellipse cx="${x}" cy="-22" rx="21" ry="21" fill="#f3eee2" ${INK7}/><ellipse cx="${x}" cy="-22" rx="5" ry="5" fill="#3a2417"/>`).join('')}`,
 /* a newborn, wrapped, with a hat on */
 BABE8=(cap8,wrap)=>`<path d="M-62 -152Q-86 -92 -50 -62Q0 -44 50 -62Q86 -92 62 -152Z" fill="${wrap}" ${INK7s}/><path d="M-60 -146Q0 -96 52 -64M58 -146Q20 -112 2 -100" fill="none" stroke="#3a2417" stroke-width="2.5" opacity=".55"/>
  <ellipse cx="0" cy="-176" rx="42" ry="40" fill="#f0c3a0" ${INK7s}/><path d="M-43 -184Q-42 -228 0 -228Q42 -228 43 -184Q0 -202 -43 -184Z" fill="${cap8}" ${INK7s}/><path d="M-22 -172q7 6 14 0M8 -172q7 6 14 0" fill="none" stroke="#3a2417" stroke-width="3" stroke-linecap="round"/><path d="M-3 -162q3 3 6 0M-7 -150q7 4 14 0" fill="none" stroke="#a5644a" stroke-width="3" stroke-linecap="round"/><ellipse cx="-25" cy="-158" rx="7" ry="4" fill="#e29a82" opacity=".6"/><ellipse cx="25" cy="-158" rx="7" ry="4" fill="#e29a82" opacity=".6"/>`,
 /* one newborn, wrapped, lying in a clear cot. Its middle and its foot at x,y */
 COT8=(x,y,t,cap8,wrap)=>`<g transform="translate(${x} ${y})"><path d="M-128 -60L-140 130M128 -60L140 130" stroke="#9aa3ab" stroke-width="12"/><path d="M-150 84H150V104H-150Z" fill="#cfd6da" ${INK7s}/><ellipse cx="-140" cy="136" rx="13" ry="13" fill="#3c404a"/><ellipse cx="140" cy="136" rx="13" ry="13" fill="#3c404a"/>
  <path d="M-146 -250H146L134 -36H-134Z" fill="#eef6f8" ${INK7}/><path d="M-122 -232H122L112 -56H-112Z" fill="#fffdf6" stroke="#cfd9de" stroke-width="3"/>
  ${BABE8(cap8,wrap)}
  <path d="M-134 -46H134L128 62H-128Z" fill="#dfeef2" ${INK7}/><path d="M-58 -30H58V42H-58Z" fill="#fff6e2" ${INK7s}/><text y="17" text-anchor="middle" font-size="36" font-weight="700" fill="#2a1c22">${t}</text></g>`;

function theTwins(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Daniel':'Rachel',K='twins',oops=()=>{A.no();helped(K);wrongCap()};let q,c,s;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  us=(x1,x2,y,h)=>stand7(W?'w_stand':'m_stand',x1,y,h*(W?.93:1))+stand7(W?'m_stand':'w_stand',x2,y,h*(W?1:.93)),
  /* one of us says it, and the other answers Amen. Both ways are right */
  says=async(id,who,draw)=>{draw(1);q=await pickOne('One of us says it, and the other answers Amen.','Who says it?',[]);if(gone())return;const mine=q==='me';A.tick();draw(0);SAY[id].part=mine?'I say it for us both.':`${pal} says it for us both.`;cap('');await sayIt(id);if(gone())return;
   draw(0);A.good(2);await okay(mine?`${pal}: “Amen.”`:`${pal} has said the bracha.`,mine?'':'I answer.',mine?'Go on':'Amen')},
  who8=(x1,x2,y,h,on)=>on?thing7('me','Me',x1-56,y-h-6,112,h+10,stand7(W?'w_stand':'m_stand',x1,y,h*(W?.93:1))+dot7(x1,y-h*.5))+thing7('pal',pal,x2-56,y-h-6,112,h+10,stand7(W?'m_stand':'w_stand',x2,y,h*(W?1:.93))+dot7(x2,y-h*.5)):us(x1,x2,y,h);

 /* ================= 1. the hospital: my siddur, and then the telephone ================= */
 let rings=0;
 const wall=(c1,c2)=>`<rect x="-2000" y="-2000" width="4800" height="2560" fill="${c1}"/><path d="M-2000 300H2800" stroke="${c2}" stroke-width="14"/><rect x="-2000" y="560" width="4800" height="2500" fill="#cdbfa6"/>${[620,700,800,930].map(y=>`<path d="M-2000 ${y}H2800" stroke="#a8977a" stroke-width="3" opacity=".6"/>`).join('')}<path d="M-2000 548H2800V566H-2000Z" fill="#f6efe0" ${INK7s}/>`,
  ward=()=>box7(800,920,wall('#dfe8dc','#b9cdb8')+`<path d="M40 70H330V330H40Z" fill="#dff0f6" ${INK7}/><clipPath id="ww8"><path d="M52 82H318V318H52Z"/></clipPath><image clip-path="url(#ww8)" href="${IMG.view}" x="-20" y="60" width="420" height="280" preserveAspectRatio="none"/><path d="M185 76V324M40 70H330V330H40Z" fill="none" stroke="#b98957" stroke-width="14"/>`
   +thing7('door','The door to the nursery',520,60,230,500,`<path d="M536 110H736V558H536Z" fill="#c99a68" ${INK7}/><path d="M560 134H712V330H560Z" fill="#d6e9ee" ${INK7s}/><ellipse cx="560" cy="380" rx="10" ry="10" fill="#d9b35a" ${INK7s}/>${tag7(636,92,'Nursery',30)}`)
   +us(210,350,800,400)+`<ellipse cx="610" cy="862" rx="170" ry="14" fill="#2a1408" opacity=".3"/><path d="M470 712V860M750 712V860" stroke="#7a4a22" stroke-width="18"/><path d="M440 690H780V718H440Z" fill="#b98957" ${INK7}/>`
   +thing7('siddur','My siddur',448,582,150,126,prop7('o_siddur',522,702,118))+thing7('phone','My phone',622,582,150,126,prop7('phone',696,702,126)+(rings?'<g class="st7" fill="none" stroke="#3a2417" stroke-width="6" stroke-linecap="round"><path d="M640 612q-14 -20 0 -38M622 622q-24 -34 0 -62M752 612q14 -20 0 -38M770 622q24 -34 0 -62"/></g>':'')),[20,40,770,850]),
  learn=async()=>{A.page();await pages7('#7c6bb0',[{b:'Peninei Halacha, Berakhot 17:3',h:'Good news, and its bracha',t:'<p><b>Good news that is mine alone:</b> Shehecheyanu.</p><p><b>Good news that we share:</b> Hatov Vehametiv, “who is good and does good”. It’s good to me, and to somebody else as well.</p><p>One of us says it, and the other answers Amen.</p>'},
   {b:'Peninei Halacha, Berakhot 17:13',h:'A new baby',t:'<p><b>A boy:</b> his parents say Hatov Vehametiv.</p><p><b>A girl:</b> they say Shehecheyanu when they first see her.</p>'},
   {b:'A note in my siddur',h:'What our Rabbi told us',t:'<p>We asked our Rabbi about twins, a boy and a girl.</p><p>“One of each, so Hatov for the pair.”</p>'}],'Close my siddur')};
 a=await pickUp('twins','I was in the middle of the twins’ first days.',a,3);/* 3: the names that I write, and everything in the-twins-days.js, are new questions */if(gone())return;
 S.t=840;S.L=S.Ls=1;NO=0;
 await next(ward);if(gone())return;
 await tap7(K,'Our twins were born this morning, a boy and a girl.','While the nurses weigh them, I open my siddur.',['siddur'],{door:'The nurses will phone us when they’re ready.',phone:'The nurses will phone us when they’re ready.'});if(gone())return;await learn();if(gone())return;
 rings=1;ward();A.buzz();
 await tap7(K,'My phone is ringing.','',['phone'],{siddur:'First I answer my phone.',door:'First I answer my phone.'});if(gone())return;rings=0;ward();
 await okay('The nurse: “They’re ready. Come and see them.”','','“We’re coming”');if(gone())return;A.door();

 /* ================= 2. the nursery ================= */
 const met={};let ask=0;
 const nursery=(on=0)=>box7(800,920,wall('#efe3d3','#e0c9a8')+`<path d="M560 60H760V250H560Z" fill="#dff0f6" ${INK7}/><path d="M660 60V250" stroke="#b98957" stroke-width="10"/><path d="M560 60H760V250H560Z" fill="none" stroke="#b98957" stroke-width="14"/>`
   +who8(345,457,862,400,on)+[['boy',160,'Boy','#7fa9c9','#f2e7c9'],['girl',640,'Girl','#d9a441','#cfe0c6']].map(([k,x,t,a,b])=>{const cot=`<g transform="translate(${x} 750) scale(.78)">${COT8(0,0,t,a,b)}</g>`;return on||ask?cot:thing7(k,t,x-120,545,240,315,cot+(met[k]?'':dot7(x+76,590)))}).join(''),[30,420,740,460]);
 S.t=850;await next(()=>nursery());if(gone())return;c='Our twins.';s='';
 while(!met.boy||!met.girl){nursery();q=await pickOne(c,s,[]);if(gone())return;met[q]=1;A.cloth();c=q==='boy'?'Our son.':'Our daughter.';s=q==='boy'?'2.6 kilograms.':'2.4 kilograms.'}
 ask=1;nursery();
 await until(K,c,s+' Now the bracha. Which one do we say?',[['sheh','Shehecheyanu'],['hatov','Hatov Vehametiv']],'hatov',{sheh:'For a girl born by herself, yes. Our Rabbi told us: “One of each, so Hatov for the pair.”'});if(gone())return;
 await says('hatov8','',nursery);if(gone())return;
 /* what Rachel asked for on our first Shabbat (the-first-shabbat.js), if that was played. Sam, 1 January 2027: "when the twins are born we put in that her prayer was answered with extra bracha".
    Said once, and plainly: other people who play this are still waiting. It's kept in the trail, so that carrying on from here never meets a different chapter */
 const asked=await kept(async()=>{const q=LS.get('ask8_'+S.who,'');return q==='b'||q==='g'?q:''});if(gone())return;
 if(asked){ask=1;nursery();await okay(`On our first Shabbat ${W?'I':'Rachel'} asked Hashem for a ${asked==='b'?'boy':'girl'}.`,`Hashem has given us a ${asked==='b'?'boy, and a girl':'girl, and a boy'} as well.`,'Go on');if(gone())return}

 /* ================= 3. a bigger car ================= */
 const street=(x='')=>box7(1190,898,street7()+x,[90,360,820,520],1);
 let inn={};
 S.t=660;await next(()=>street(us(140,222,842,250)+pic('car2_s',274,664,340,178)+SEAT8(650,844,.56,'#8a5a86')+SEAT8(722,844,.56,'#5f8a4a')+`<g transform="translate(826 844) scale(.6)">${PRAM8}</g>`));if(gone())return;
 await okay('The twins come home tomorrow, with two seats and a pram.','They don’t all fit in our car.','Look for a bigger one');if(gone())return;
 const sky=`<rect x="-2000" y="-2000" width="4800" height="2200" fill="#cfe3ea"/><path d="M-2000 196Q-200 130 200 150T800 120T2800 190V260H-2000Z" fill="#8fa884" ${INK7}/><rect x="-2000" y="230" width="4800" height="3000" fill="#b9b3ae"/>`,
  SPOT={small:[50,420],bak:[444,420],est:[50,610],van:[444,610]};
 const yard=()=>box7(800,920,sky+[...Array(9)].map((_,i)=>`<path d="M${i*100} 168L${i*100+50} 214L${i*100+100} 168Z" fill="${['#c95f43','#f0c04f','#4f8f96'][i%3]}" ${INK7s}/>`).join('')+'<path d="M-20 166H920" stroke="#3a2417" stroke-width="5"/>'
   +Object.keys(SPOT).map(k=>{const[x,y]=SPOT[k];return thing7(k,CARS8[k].n,x,y-166,306,172,car8(k,x+3,y,300))}).join('')+us(335,465,900,256),[10,150,780,760]);
 await next(yard);if(gone())return;
 const car=await tap7(K,'Which car will fit us all?','Two baby seats, a pram, and the two of us.',['est','van'],{small:sold('car')?'That’s the same as ours. The boot is too small for the pram.':'The boot is too small for the pram.',bak:'It has one row of seats. The twins’ seats go in the row behind us.'});if(gone())return;A.good(1);
 /* ours: the key, the bracha, the seats and the pram */
 let paid=0;
 const ours=(on=0)=>{const k=!on&&!paid,load=paid===2;box7(800,920,sky+(load?thing7('car','Our car',140,258,520,260,car8(car,150,512,500,inn.seats)):car8(car,150,512,500,inn.seats))+who8(330,500,890,330,on)
   +(k?thing7('key','The key',560,640,200,200,`<ellipse cx="660" cy="836" rx="96" ry="10" fill="#2a1408" opacity=".3"/><path d="M580 742H740V834H580Z" fill="#b98957" ${INK7}/><path d="M566 724H754V748H566Z" fill="#d3a268" ${INK7}/><ellipse cx="634" cy="700" rx="20" ry="20" fill="none" stroke="#55505a" stroke-width="9"/><path d="M654 702H708V716M690 702V714" stroke="#55505a" stroke-width="9" fill="none"/><path d="M606 704L570 690L556 712L596 724Z" fill="#c95f43" ${INK7s}/>`):'')
   +(load&&!inn.seats?thing7('seats','The twins’ seats',20,650,250,190,SEAT8(80,800,.95,'#8a5a86')+SEAT8(196,820,.95,'#5f8a4a')):'')+(load&&!inn.pram?thing7('pram','The pram',570,650,210,200,`<g transform="translate(666 836)">${PRAM8}</g>`):''),[14,240,772,660])};
 await next(()=>ours());if(gone())return;
 await tap7(K,`${CARS8[car].n}. We’ve paid for it.`,'',['key'],{});if(gone())return;A.click();paid=1;ours();
 await until(K,'It’s ours, and ready to drive.','Something new for both of us. Which bracha do we say?',[['sheh8','Shehecheyanu'],['hatov8','Hatov Vehametiv']],CAR8.b,{sheh8:CAR8.no,hatov8:CAR8.no});if(gone())return;
 await says(CAR8.b,'',ours);if(gone())return;
 paid=2;c='The seats go in the back, and the pram in the boot.';
 while(!inn.seats||!inn.pram){ours();q=await pickOne(c,'',[]);if(gone())return;if(q==='car'){oops();c=inn.seats?'The pram isn’t in yet.':'The twins’ seats aren’t in yet.';continue}inn[q]=1;A.door();A.good(1);c=q==='seats'?'The twins’ seats are in, facing the back of the car.':'The pram is in the boot.'}
 ours();await tap7(K,c,'Everything fits.',['car'],{});if(gone())return;if(!rewinding())motor(2);
 S.t=690;await next(()=>street(car8(car,300,842,440,1)+stand7('m_stand',180,842,262)+stand7('w_stand',810,846,242)));if(gone())return;
 await okay('Tomorrow we fetch the twins in it.','','Go inside');if(gone())return;
 if(!await twinsHome8(gone,next,wall,car)||gone())return;
 if(!await twinsNamed(gone,next,us)||gone())return;
 yearEnd('The twins',['We said Hatov Vehametiv for the twins, one bracha for the pair.',`We said ${SAY[CAR8.b].n} for ${CARS8[car].n.replace('The','the')} too.`,`${GIRL8[1]} got her name in shul, and ${BOY8[1]} at his brit. ${S8.sn[0].toUpperCase()+S8.sn.slice(1)} was the sandek.`],'Meet the twins again',()=>openYear(S.who,'twins'))})()}
