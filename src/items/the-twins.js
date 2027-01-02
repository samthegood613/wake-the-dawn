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
 /* a baby's seat as it is seen through the back window, and by itself on the ground */
 SEAT8=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${pic(c==='#5f8a4a'?'tw_sb':'tw_sg',-74,-122,148,124)}</g>`,
 /* a car from the side, 420 by 204, its front to the right. seats: the twins' seats behind the back window */
 CARS8={
  /* Painter's. at: where a seat stands behind the back window, in a field of 420 by 204; o: how far on the next one is */
  van:{n:'The family van',p:'cr_van',at:[75,108,.31],o:98},est:{n:'The station wagon',p:'cr_est',at:[82,107,.3],o:90},bak:{n:'The bakkie',p:'cr_bak'},
  small:{n:'The little green car',p:'car0_s'}},
 car8=(k,x,y,w,seats)=>{const c=CARS8[k],s=w/420,h=w*META[c.p][1]/META[c.p][0];return`<ellipse cx="${x+w/2}" cy="${y-3}" rx="${w*.47}" ry="${w*.03}" fill="#2a1408" opacity=".3"/>${pic(c.p,x,y-h,w,h)}`+(seats&&c.at?`<g transform="translate(${x} ${y-204*s}) scale(${s})">${SEAT8(c.at[0],c.at[1],c.at[2],'#8a5a86')+SEAT8(c.at[0]+c.o,c.at[1],c.at[2],'#5f8a4a')}</g>`:'')},
 PRAM8=`<ellipse cx="34" cy="-2" rx="84" ry="8" fill="#2a1408" opacity=".3"/>${pic('tw_pram',-42,-204,188,204)}`,
 /* a newborn, wrapped, with a hat on */
 BABE8=cap8=>`<g transform="translate(0 -172) rotate(-24) scale(.66)">${pic(cap8==='#7fa9c9'?'tw_bb':'tw_bg',-158,-105,236,300)}</g>`,
 /* Painter's waiting room and nursery, with their ceiling carried on upwards */
 HS8=n=>`<rect x="-3000" y="-2000" width="7000" height="2100" fill="#f3dcc0"/>${pic(n,0,0,1024,1536)}`,
 /* one of ours in the painted cot: the boy's is on the left and the girl's on the right. The front of the cot is laid over again, thinly, because it is clear plastic */
 INCOT8=(k,[,,a])=>{const b=k==='boy',x=b?128:906;return`<g transform="translate(${x} 828) rotate(${b?13:-13}) scale(1 .78)">${pic(a==='#7fa9c9'?'tw_bb':'tw_bg',-52,-130,104,132)}</g><clipPath id="hc${k}"><path d="${b?'M16 736H202L214 832H34Z':'M1008 736H822L810 832H990Z'}"/></clipPath><g clip-path="url(#hc${k})" opacity=".3">${pic('hs_nurs',0,0,1024,1536)}</g>`};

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
  ward=()=>box7(1024,1536,HS8('hs_wait')
   +thing7('door','The door to the nursery',780,310,240,495,tag7(900,420,'Nursery',34))
   +whoAt('hs_wait',W?'w_stand':'m_stand',440,1060)+whoAt('hs_wait',W?'m_stand':'w_stand',610,1060)+`<g transform="translate(290 142) scale(1.02)">`+DESK8+'</g>'+thing7('siddur','My siddur',430,1100,200,170,desk8('o_siddur',530,1242))+thing7('phone','My phone',690,1100,200,170,desk8('phone',790,1238)+(rings?'<g class="st7" transform="translate(260 228)" fill="none" stroke="#3a2417" stroke-width="6" stroke-linecap="round"><path d="M476 986q-14 -20 0 -38M458 996q-24 -34 0 -62M584 986q14 -20 0 -38M602 996q24 -34 0 -62"/></g>':'')),[285,300,735,990],2),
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
 const nursery=(on=0,near='')=>box7(1024,1536,HS8('hs_nurs')+(on?[[1,W?'w_stand':'m_stand',420],[0,W?'m_stand':'w_stand',600]].map(([m,n,x])=>thing7(m?'me':'pal',m?'Me':pal,x-85,470,170,620,whoAt('hs_nurs',n,x,1092)+dot7(x,760))).join(''):whoAt('hs_nurs',W?'w_stand':'m_stand',420,1092)+whoAt('hs_nurs',W?'m_stand':'w_stand',600,1092))
   +['boy','girl'].map(k=>{const x=k==='boy'?124:900,g=INCOT8(k,k==='boy'?BOY8:GIRL8)+tag7(x,892,k==='boy'?'Boy':'Girl',34);return on||ask||near?g:thing7(k,k==='boy'?'Our son':'Our daughter',x-124,660,248,440,g+(met[k]?'':dot7(x,960)))}).join(''),near?[near==='boy'?-20:754,620,290,300]:[0,400,1024,1130],2);
 S.t=850;await next(()=>nursery());if(gone())return;c='Our twins.';s='';
 while(!met.boy||!met.girl){nursery();q=await pickOne(c,s,[]);if(gone())return;met[q]=1;A.cloth();c=q==='boy'?'Our son.':'Our daughter.';s=q==='boy'?'2.6 kilograms.':'2.4 kilograms.';cap(c,s);nursery(0,q);await wait(rewinding()?0:2200);if(gone())return}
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
 S.t=660;await next(()=>street(us(112,194,842,250)+pic('car2_s',244,631,403,211)+SEAT8(688,844,.56,'#8a5a86')+SEAT8(760,844,.56,'#5f8a4a')+`<g transform="translate(864 844) scale(.6)">${PRAM8}</g>`));if(gone())return;
 await okay('The twins come home tomorrow, with two seats and a pram.','They don’t all fit in our car.','Look for a bigger one');if(gone())return;
 const sky=`<rect x="-2000" y="-2000" width="4800" height="2200" fill="#cfe3ea"/><g data-near="1">${[-1,0,1].map(i=>`<g transform="translate(${i?i*880+840:-40} 0)${i?' scale(-1 1)':''}"><svg x="0" y="-1060" width="880" height="1300" viewBox="372 0 514 759" preserveAspectRatio="none"><image href="${IMG.yd}" width="1370" height="2064"/></svg></g>`).join('')}</g><rect x="-2000" y="230" width="4800" height="3000" fill="#b9b3ae"/><path d="M-2000 214H2800V250H-2000Z" fill="#e6d3b0" ${INK7s}/><path d="M-2000 250H2800V262H-2000Z" fill="#3a2010" opacity=".18"/>`,
  SPOT={small:[50,420],bak:[444,420],est:[50,610],van:[444,610]};
 const yard=()=>box7(800,920,sky+pic('bunting',-70,120,940,152)
   +Object.keys(SPOT).map(k=>{const[x,y]=SPOT[k];return thing7(k,CARS8[k].n,x,y-166,306,172,car8(k,x+(k==='small'?40:3),y,k==='small'?225:300))}).join('')+us(335,465,900,256),[10,150,780,760]);
 await next(yard);if(gone())return;
 const car=await tap7(K,'Which car will fit us all?','Two baby seats, a pram, and the two of us.',['est','van'],{small:sold('car')?'That’s the same as ours. The boot is too small for the pram.':'The boot is too small for the pram.',bak:'It has one row of seats. The twins’ seats go in the row behind us.'});if(gone())return;A.good(1);
 /* ours: the key, the bracha, the seats and the pram */
 let paid=0;
 const ours=(on=0)=>{const k=!on&&!paid,load=paid===2;box7(800,920,sky+(load?thing7('car','Our car',50,258,700,290,car8(car,50,540,700,inn.seats)):car8(car,50,540,700,inn.seats))+who8(330,500,890,330,on)
   +(k?thing7('key','The key',560,640,200,200,`<ellipse cx="660" cy="836" rx="96" ry="10" fill="#2a1408" opacity=".3"/><path d="M580 742H740V834H580Z" fill="#b98957" ${INK7}/><path d="M566 724H754V748H566Z" fill="#d3a268" ${INK7}/><ellipse cx="634" cy="700" rx="20" ry="20" fill="none" stroke="#55505a" stroke-width="9"/><path d="M654 702H708V716M690 702V714" stroke="#55505a" stroke-width="9" fill="none"/><path d="M606 704L570 690L556 712L596 724Z" fill="#c95f43" ${INK7s}/>`):'')
   +(load&&!inn.seats?thing7('seats','The twins’ seats',20,650,250,190,SEAT8(80,800,.95,'#8a5a86')+SEAT8(196,820,.95,'#5f8a4a')):'')+(load&&!inn.pram?thing7('pram','The pram',570,650,210,200,`<g transform="translate(666 836)">${PRAM8}</g>`):''),[14,240,772,660])};
 await next(()=>ours());if(gone())return;
 await tap7(K,`${CARS8[car].n}. We’ve paid for it.`,'',['key'],{});if(gone())return;A.click();paid=1;ours();
 await until(K,'It’s ours, and ready to drive.','Something new for both of us. Which bracha do we say?',[['sheh8','Shehecheyanu'],['hatov8','Hatov Vehametiv']],CAR8.b,{sheh8:CAR8.no,hatov8:CAR8.no});if(gone())return;
 await says(CAR8.b,'',ours);if(gone())return;
 paid=2;c='The seats go in the back, and the pram in the boot.';
 while(!inn.seats||!inn.pram){ours();q=await pickOne(c,'',[]);if(gone())return;if(q==='car'){oops();c=inn.seats?'The pram isn’t in yet.':'The twins’ seats aren’t in yet.';continue}inn[q]=1;A.door();A.good(1);c=q==='seats'?'The twins’ seats are in, facing the back of the car.':'The pram is in the boot.'}
 ours();await tap7(K,c,'Everything fits.',['car'],{});if(gone())return;if(!rewinding())motor(2);
 S.t=690;await next(()=>street(car8(car,215,842,570,1)+stand7('m_stand',180,842,262)+stand7('w_stand',810,846,242)));if(gone())return;
 await okay('Tomorrow we fetch the twins in it.','','Go inside');if(gone())return;
 if(!await twinsHome8(gone,next,wall,car)||gone())return;
 if(!await twinsNamed(gone,next,us)||gone())return;
 yearEnd('The twins',['We said Hatov Vehametiv for the twins, one bracha for the pair.',`We said ${SAY[CAR8.b].n} for ${CARS8[car].n.replace('The','the')} too.`,`${GIRL8[1]} got her name in shul, and ${BOY8[1]} at his brit. ${S8.sn[0].toUpperCase()+S8.sn.slice(1)} was the sandek.`],'Meet the twins again',()=>openYear(S.who,'twins'))})()}
