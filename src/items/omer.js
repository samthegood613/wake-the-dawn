/* ===== THE OMER: forty-nine days that I live through, and that turn out differently =====
   From Sam's book 5.11 and 5.12, checked against Peninei Halacha, Zemanim 2 to 4. The Hebrew is from Sefaria, Siddur Ashkenaz (the Metsudah siddur).
   The design is team/designs/the-omer-lived.md. What I choose marks the calendar, and at the end I can go back to an evening and live it the other way.
   Supper on the ninth evening is the shared meal (meal.js): washing, Hamotzi, soup and chicken, and bentshing. At Ezra's he does mayim acharonim and I don't
   (Sam, 31 December). If I bring the calendar, we stand up and count between the soup and the chicken (Sam, 1 January 2027: "Between the courses").
   Zemanim 2:5: it is a mitzvah to count as soon as the night begins, so that the whole day is counted. 2:3: standing. Falafel balls on Yom HaAtzmaut are Shehakol, with Borei Nefashot afterwards (Peninei Halacha, Berakhot 8:12 and 10:4).
   Pesach begins on Shabbat here, so day 1 is a Sunday, every seventh day is Shabbat, and 5 Iyar is a Friday: Yom HaAtzmaut is kept a day early, on day 19 */
SAY.omer={n:'The bracha for the Omer',he:'ספירת העומר',en:'Before counting',ph:[B1,K1,['עַל סְפִירַת הָעֹמֶר','al sefirat ha’omer','concerning the counting of the Omer.']]};
/* night: [Hebrew, transliteration, English] */
const COUNT={1:['הַיּוֹם יוֹם אֶחָד בָּעֹמֶר','Hayom yom echad ba’omer','Today is one day of the Omer.'],
 8:['הַיּוֹם שְׁמוֹנָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וְיוֹם אֶחָד בָּעֹמֶר','Hayom shemonah yamim, shehem shavua echad veyom echad ba’omer','Today is eight days, which are one week and one day of the Omer.'],
 9:['הַיּוֹם תִּשְׁעָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁנֵי יָמִים בָּעֹמֶר','Hayom tish’ah yamim, shehem shavua echad ushnei yamim ba’omer','Today is nine days, which are one week and two days of the Omer.'],
 10:['הַיּוֹם עֲשָׂרָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁלֹשָׁה יָמִים בָּעֹמֶר','Hayom asarah yamim, shehem shavua echad ushloshah yamim ba’omer','Today is ten days, which are one week and three days of the Omer.'],
 18:['הַיּוֹם שְׁמוֹנָה עָשָׂר יוֹם שֶׁהֵם שְׁנֵי שָׁבוּעוֹת וְאַרְבָּעָה יָמִים בָּעֹמֶר','Hayom shemonah asar yom, shehem shnei shavuot ve’arba’ah yamim ba’omer','Today is eighteen days, which are two weeks and four days of the Omer.'],
 33:['הַיּוֹם שְׁלֹשָׁה וּשְׁלֹשִׁים יוֹם שֶׁהֵם אַרְבָּעָה שָׁבוּעוֹת וַחֲמִשָּׁה יָמִים בָּעֹמֶר','Hayom shloshah ushloshim yom, shehem arba’ah shavuot vachamishah yamim ba’omer','Today is thirty-three days, which are four weeks and five days of the Omer.'],
 49:['הַיּוֹם תִּשְׁעָה וְאַרְבָּעִים יוֹם שֶׁהֵם שִׁבְעָה שָׁבוּעוֹת בָּעֹמֶר','Hayom tish’ah ve’arba’im yom, shehem shiv’ah shavuot ba’omer','Today is forty-nine days, which are seven weeks of the Omer.']};
YEAR.omer={n:'The Omer',s:'Forty-nine days',b:'Shulchan Aruch',src:'Orach Chaim 489 and 493',c:'#2c4a7c',p:[
  {h:'Seven weeks',t:['From the second night of Pesach I count forty-nine days, until Shavuot.','The count links leaving Egypt to receiving the Torah at Sinai.']},
  {h:'How I count',qt:[['ומצוה על כל אחד לספור לעצמו וצריך לספור מעומד ולברך תחל׳ וסופר הימים והשבועו׳','“It is a mitzvah for each person to count for himself. He must count standing, and say the bracha first, and he counts the days and the weeks.”','Orach Chaim 489:1']],t:['After nightfall, standing. I say the bracha, and then I count the days and the weeks.','If I forget at night, I count in the day without the bracha, and carry on as usual that evening.','If I miss a whole day, I carry on counting to the end, without the bracha.']},
  {h:'Sad weeks',t:['Rabbi Akiva’s students died in these weeks, because they did not treat one another with respect.','So there are weeks with no weddings, haircuts or live music. Some communities keep the first part of the Omer, and some keep the second.']}],go:omer};
/* how each square was kept: c with the bracha, h without it, g not at all */
const markOf=(o,i)=>i===9?o.nine||'c':(i===8&&o.trap)||(i>9&&o.nine==='g')?'h':'c';
const CLS6={c:'d',h:'hf',g:'gap'};
/* the card on my phone: seven rows of seven. hl lights up the full rows, and the days left over */
const omerCard=(n,o,mid,hl)=>{const full=(n/7|0)*7;return`<div class="dev"><div class="pscr">${bar(1)}<div class="app"><div class="phd"><b>Counting the Omer</b></div><div class="omg${hl?' hl6':''}" role="img" aria-label="Day ${n} of 49${n>9&&markOf(o,9)==='g'?'. I missed day 9':''}">${[...Array(49)].map((_,q)=>{const i=q+1;return`<i class="${i<n?CLS6[markOf(o,i)]:i===n?'now':''}${hl&&i<=full?' rw':hl&&i<=n?' rx':''}">${i===n?n:''}</i>`}).join('')}</div>${mid}</div></div></div>`};
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
/* how many weeks and days is that? The calendar helps after one wrong answer, says how after two, and does it with me after three */
const weeks=(n,o)=>kept(()=>new Promise(f=>{let w=0,d=0,t=0;const W=n/7|0,D=n%7,draw=()=>{const y=$('#panel .app')?.scrollTop||0;panel(omerCard(n,o,`<p class="omq">${n} days. How many weeks and days is that?</p><div class="omw">${[['w','Weeks',w],['d','Days',d]].map(([k,l,v])=>`<div><small>${l}</small><span><button data-m="${k}" aria-label="Fewer ${l.toLowerCase()}">−</button><b>${v}</b><button data-u="${k}" aria-label="More ${l.toLowerCase()}">+</button></span></div>`).join('')}</div><div class="rs"><button data-ok>That’s it</button></div>`,t),0);document.body.className='pan sh';$('#panel .app').scrollTop=y;
  on('[data-u]',b=>{A.tick();b.dataset.u==='w'?w=Math.min(7,w+1):d=Math.min(9,d+1);draw();$(`#panel [data-u=${b.dataset.u}]`).focus({preventScroll:true})});on('[data-m]',b=>{A.tick();b.dataset.m==='w'?w=Math.max(0,w-1):d=Math.max(0,d-1);draw();$(`#panel [data-m=${b.dataset.m}]`).focus({preventScroll:true})});
  on('[data-ok]',()=>{if(w===W&&d===D){A.good(3);return f()}A.no();t++;
   if(t>2){w=W;d=D;draw();return cap(`${plural(W,'week')} and ${plural(D,'day')}.`,'Seven squares make a week.')}
   draw();cap(t>1?`I count the full rows: ${W}. Then the squares left over: ${D}.`:w*7+d===n?'That adds up, but seven days make another week.':'Each full row is a week. The squares left over are days.')})};draw()}));
const countIt=(n,o)=>kept(()=>new Promise(f=>{const[h,t,e]=COUNT[n];panel(`${omerCard(n,o,'')}<div class="omc"><span class="he">${h}</span><span class="tl">${t}</span><span class="en">${e}</span></div><button class="btn" data-ct>I’ve counted</button>`,0);document.body.className='pan sh om';on('[data-ct]',()=>{A.good(4);$('#panel').innerHTML='';f()})}));
/* the words go under the picture, so that nothing covers it */
const under=(t,sub,b)=>{const q=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit()}return q};

/* ---- the calendar on the wall. It's a real one: every square can be tapped ---- */
const DAY6={get 9(){return S.who==='w'?'Supper at Noa’s':'Supper at Ezra’s'},12:'Yom HaShoah',18:'Yom HaZikaron',19:'Yom HaAtzmaut',33:'Lag BaOmer',43:'Yom Yerushalayim'};
const wallCal=(cls,txt)=>`<div class="omb"><div class="omh" aria-hidden="true">${['S','M','T','W','T','F','Sh'].map(q=>`<span>${q}</span>`).join('')}</div><div class="omg">${[...Array(49)].map((_,q)=>`<button data-n6="${q+1}" class="${cls(q+1)}" aria-label="Day ${q+1}${DAY6[q+1]?', '+DAY6[q+1]:''}">${txt?txt(q+1):q+1}</button>`).join('')}</div></div>`;
/* which days a community keeps as sad days. First part: Pesach to Lag BaOmer. Second: Rosh Chodesh Iyar until three days before Shavuot (Zemanim 3:2, 3:4 and 3:5) */
const SAD={a:n=>n<33,b:n=>n>14&&n<47&&n!==33},PART={a:'The first part',b:'The second part'};
const whyNot=(n,need)=>n<8?`Day ${n} is still Pesach. There are no weddings on the festival.`:n%7===0?`Day ${n} is Shabbat.`:need.some(k=>SAD[k](n))?`Day ${n} is in the sad weeks for ${need.length>1?'one of them':'her community'}.`:'';
/* a friend is looking for a day. I look at the calendar the way each community keeps it, and choose any day that's free */
const findDay=(q,need,start)=>kept(()=>new Promise(f=>{let k=start,t=0,say='',bad=[];const draw=()=>{cap(say||q);panel(wallCal(n=>(n<8?'pes ':'')+(SAD[k](n)&&n>7?'sad ':'')+(bad.includes(n)?'no6 ':'')+(t>2&&!whyNot(n,need)?'yes6':''))+`<div class="tab6" role="group" aria-label="Which weeks are sad">${['a','b'].map(j=>`<button data-k6="${j}" aria-pressed="${j===k}">${PART[j]}</button>`).join('')}</div>`,0);document.body.className='pan sh';shulFit();
  on('[data-k6]',b=>{A.tick();k=b.dataset.k6;draw()});
  on('[data-n6]',b=>{const n=+b.dataset.n6,w=whyNot(n,need);if(!w){A.good(3);$('#panel').innerHTML='';return f(n)}A.no();t++;bad.push(n);if(need.length===1&&t>1)k=need[0];say=w+(t>2?' The free days are shining now.':t>1?(need.length>1?' I need a day that’s light on both calendars.':' The dark squares are the sad days.'):'');draw()})};draw()}));

function omer(a){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w';let q;
 const me=()=>{const[w,h]=META[S.who+'_stand'],H=520;return`<ellipse cx="640" cy="742" rx="90" ry="12" fill="#0a0f2a66"/>${pic(S.who+'_stand',640-H*w/h/2,742-H,H*w/h,H)}`},
  home=(t=1170,n='_n')=>{S.t=t;easel(1200,800,560,roomPic('living',n)+me());Z=[640,470,620];shulFit()},
  bed=()=>{S.t=430;easel(1200,800,330,roomPic('bed',''))},
  noas=(t,n,x='')=>{S.t=t;const[w,h]=META['noa'+n];view('nr_kit',450,`<g>${pic('noa'+n,345,560,540*w/h,540)}</g>${x}<rect width="900" height="1350" fill="#141a45" opacity=".3"/>`);lookAt(450,780,1050)},
  /* Daniel has supper with Ezra, just the two of us, in Ezra's kitchen: the night kitchen turned the other way round, with soup on the table */
  ezras=(t,n,done)=>{S.t=t;const[w,h]=META['ez'+n],H=500,bowl=x=>`<ellipse cx="${x}" cy="640" rx="74" ry="20" fill="#f4efe4" stroke="#3a2417" stroke-width="4"/><ellipse cx="${x}" cy="636" rx="54" ry="12" fill="${done?'#e6decd':'#d99a3a'}"/>`;easel(1200,800,600,`<g transform="translate(1200 0) scale(-1 1)">${roomPic('kit')}</g>`+pic('ez'+n,600-H*w/h/2,210,H*w/h,H)+`<path d="M180 560H1020V900H180z" fill="#8a6440" stroke="#3a2417" stroke-width="6"/><path d="M188 580H1012" stroke="#b98e5c" stroke-width="9"/>`+bowl(420)+bowl(780)+'<rect x="-900" y="-900" width="3000" height="2600" fill="#141a45" opacity=".25" pointer-events="none"/>');Z=[600,480,640];shulFit()},
  /* supper on the ninth evening: whose it is */
  sup=W?noas:ezras,pal=W?'Noa':'Ezra',
  /* we sit down to it. Ezra's table isn't painted yet, so for Daniel the plain table stands in */
  supper=async(food,mid)=>{const r=await meal({at:W?'noa':'home',bread:'loaf',food,mid,teach:1,k:'omer',men:W?0:1,...(W?{}:{mayim:'Ezra'})});return!r||r.left},

  next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:650);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  night=async(n,br,c)=>{cap(c||'');if(n>6){await weeks(n,o);if(gone())return}if(br){await sayIt('omer');if(gone())return}cap(br?'And now I count.':'I count, without the bracha.');await countIt(n,o)};

 /* ---- the ninth evening: whether I count, and when, is up to me ---- */
 const ninth=async()=>{o.nine='';await next(()=>home(1020,''));if(gone())return;A.buzz();
  await chatWith(pal,W?AV.friend:['E','#7a4a2c','ezra'],'Do you want to come for supper tonight? Come at five, while it’s still light.',[{th:'',o:[['I’d love to','Come hungry.']]}],'Put it away');if(gone())return;
  q=await pickOne('Tonight is a new day of the Omer, and I can only count after dark.',`I’ll be at ${pal}’s by then.`,[['stay','Count at home first, and go late'],['bag','Take the calendar with me'],['late','Count when I get home']]);if(gone())return;
  if(q==='stay'){await next(()=>home(1130));if(gone())return;await night(9,1,'I wait until it’s dark.');if(gone())return;o.nine='c';await next(()=>sup(1185,1));if(gone())return;await okay(pal+': “There you are. I kept you a plate.”','I missed the beginning, and the soup.','Sit down');if(gone())return;if(await supper(['chick']))return;sup(1230,1);await okay('','','Go home');return}
  if(q==='bag'){await next(()=>sup(1025,1));if(gone())return;await okay(pal+': “Come in. Is that a calendar?”','','“For tonight’s count.”');if(gone())return;S.t=1070;
   /* the soup, the count, and then the chicken */
   if(await supper(['soup','chick'],{then:['chick'],go:async set=>{await next(()=>sup(1130,1,W?'':1));if(gone())return;await okay(pal+': “It’s dark now, and I haven’t counted either.”','We stand up between the soup and the chicken.','Count together');if(gone())return;await night(9,1);if(gone())return;o.nine='c';
    await okay(pal+': “I’m putting mine on the fridge tomorrow.”','','Sit down again');if(gone())return;S.t=1140;await next(set)}}))return;
   await next(()=>sup(1200,3,W?'':1));if(gone())return;await okay('','','Go home');return}
  await next(()=>sup(1025,1));if(gone())return;await okay(pal+': “Come in. It’s all ready.”','','Sit down');if(gone())return;if(await supper(['soup','chick']))return;
  await next(()=>sup(1215,3));if(gone())return;
  if(o.rem==='card')await okay('There was something I wanted to do tonight. What was it?','','I’ll remember later');
  else{if(o.rem==='alarm')A.buzz();q=await pickOne(o.rem==='alarm'?'My phone buzzes in my bag. “Count the Omer.”':pal+': “We said we’d remind each other. Have you counted?”','',[['now','Count here'],['no','I’ll do it at home']]);if(gone())return;
   if(q==='now'){await night(9,1,'');if(gone())return;o.nine='c';await okay('','','Go home');return}}
  if(gone())return;await next(()=>home(1405));if(gone())return;
  q=await pickOne('I’m home, and it’s late.',o.rem==='card'?'The calendar is by the kettle. Day nine is still empty.':'',[['now','Count before I lie down'],['bed','Just lie down for a minute']]);if(gone())return;
  if(q==='now'){await night(9,1,'It’s late, but it’s still night.');if(gone())return;o.nine='c';return}
  await next(bed);if(gone())return;A.bird();
  q=await pickOne('It’s light outside. I fell asleep in my clothes.','Day nine is still empty.',[['day','Count now'],['later','Later. I’m late for work']]);if(gone())return;
  if(q==='day'){await night(9,0,'The night has gone, but the day hasn’t.');if(gone())return;o.nine='h';await okay('I counted it in the day, so I haven’t missed it.','','Off to work');return}
  await next(()=>home(1140));if(gone())return;o.nine='g';A.tone(220,.5,.1);await okay('It’s dark, and I’ve just remembered. Yesterday’s square will stay empty.','I missed a whole day. I don’t stop: I carry on counting to the end, without the bracha.','Carry on')};

 /* ---- Yom HaShoah: two places, and I can only be at one. The words here are ours, and Sam reads them first ---- */
 const shoah=async()=>{await next(()=>home(1095));if(gone())return;
  o.sho=await pickOne('Tonight is Yom HaShoah. There are two places I could be, and I can’t be at both.','',[['com','The community’s ceremony'],['sal','Zikaron BaSalon, at Noa’s']]);if(gone())return;
  if(o.sho==='com'){await next(memorial);if(gone())return;
   await under('The whole community has come together to remember the victims of the Holocaust, and to honour its heroes.','Survivors and their families light six flames.',[['ok','I watch them light',1]]);if(gone())return;
   q=await under('Someone begins to read names.','',[['nam','I listen to each name'],['ppl','I look at who’s around me']]);if(gone())return;
   await under(q==='nam'?'They read them slowly. Some of the names have the same surname, one after another.':'The boy in front of me is holding his grandfather’s hand.',q==='nam'?'A family.':'',[['ok','We go out quietly',1]]);if(gone())return}
  else{await next(()=>{S.t=1155;view('nr_kit',450,'<rect width="900" height="1350" fill="#0d1236" opacity=".5"/><path d="M-10 1130H910V1370H-10z" fill="#8a6440" stroke="#3a2417" stroke-width="5"/><path d="M-10 1146H910" stroke="#b98e5c" stroke-width="7"/><circle class="gl7" cx="450" cy="960" r="330" fill="#ffc75e"/><g transform="translate(450 1010)"><ellipse cy="142" rx="64" ry="14" fill="#c9ccd6" stroke="#4a4d5c" stroke-width="4"/>'+`<image href="${IMG.cand}" x="-19" y="-28" width="38" height="196"/><image href="${IMG.flame}" x="-20" y="-104" width="40" height="88"/>`+'</g>');lookAt(450,860,1100)});if(gone())return;
   /* a true story. Fred Lessing and his bear: yadvashem.org/artifacts/featured/teddy-bear-fred-lessing. Only what the sources agree on */
   await okay('Ten of us are sitting close together, with one candle.','Zikaron BaSalon means “remembrance in the living room”. Tonight Noa tells us about a real boy.','I listen');if(gone())return;
   await okay('Noa: “Fred Lessing was a little Jewish boy in Delft, in Holland. The Nazis were taking Jews away to be killed, so in 1942 his family left home to hide.”','“He took his teddy bear with him, inside his coat.”','She shows us a picture');if(gone())return;
   {const Q={head:['“Why does the bear look so strange?”','“A dog tore its head off. So Fred’s mother cut a piece from his own jacket, and sewed the bear a new one.”'],why:['“Why did he keep it?”','“It went with him from one hiding place to the next. It’s the only thing he still had from when he was small.”'],now:['“Where is it now?”','“At Yad Vashem, the museum in Yerushalayim. Fred lived, and grew up, and many years later he gave it to them.”']};let c='It’s a small bear, and its head doesn’t match.',n=0;
    for(;;){q=await pickOne(c,'',[...Object.keys(Q).map(k=>[k,Q[k][0]]),...(n?[['sit','I sit quietly']]:[])]);if(gone())return;if(q==='sit')break;c='Noa: '+Q[q][1];delete Q[q];n++;if(n===3){await okay(c,'','I sit quietly');if(gone())return;break}}}
   await okay('About a million and a half Jewish children were killed.','We each say one name before we go home.','Thank you, Noa');if(gone())return}
  await next(()=>home(480,''));if(gone())return;A.buzz();
  await okay(o.sho==='com'?'Noa: “There were ten of us, and one candle.”':'Ezra: “There were hundreds of us, standing outside in the cold. They lit six flames, and then they read the names.”','They were at the other one. I ask, and I hear a little about it.','The days go on')};

 /* ---- Yom HaAtzmaut. Three friends ask me, and each of them means it. Each one speaks for what they do, and nobody speaks about the others.
    The game shows how communities keep the day, and doesn't tell anyone which to choose (team/designs/the-omer-lived.md, book 5.12, Zemanim 4:1) ---- */
 const atz=async()=>{await next(()=>home(1075));if(gone())return;A.buzz();
  const inv=(n,t)=>`<b>${n}</b><span>${t}</span>`;
  o.atz=await pickOne('Yom HaAtzmaut is tonight. Where will I go?','',[['shul',inv('Ezra','You’ve never been to our tefillah chagigit! The whole shul sings. I’ll keep you a seat.')],['learn',inv('Dovi','We daven as usual, and then a few of us learn about the Land of Israel. I’d love you to come.')],['eat',inv('Noa','I’m making falafel, and everyone’s coming. There’ll be Israeli songs. Bring a chair!')]]);if(gone())return;
  if(o.atz==='shul'){await next(()=>{S.t=1150;S.full=1;shulView();S.full=0});if(gone())return;await under('The shul is full. People are wearing blue and white, and somebody’s baby has a flag.','',[['ok',W?'Find a place next to Leah':'Find a place next to Ezra',1]]);if(gone())return;
   await under('We sing our thanks to Hashem for the State of Israel, and we ask Him to look after it.',`${W?'Leah':'Ezra'}: “In the morning we say Hallel. My grandfather was there in 1948. He never missed it.”`,[['ok','Sing with them',1]])}
  else if(o.atz==='learn'){await next(()=>{S.t=1150;shulView()});if(gone())return;await under('We’ve davened Ma’ariv as usual, and opened our books. The Ramban says that living in the Land is a mitzvah in every generation.','On Bamidbar 33:53',[['ok','Learn with Dovi',1]]);if(gone())return;
   await under('We close the books and say Tehillim. “Pray for the peace of Jerusalem.”','Dovi: “My sister’s in Bnei Brak, with six children. I say this one every day.”',[['ok','Say it with him',1]])}
  else{await next(()=>noas(1170,1));if(gone())return;await okay('Noa has made falafel.','','Sit down');if(gone())return;
   /* a drawing of the plate, until it is painted */
   MFOOD.om_falafel=[standIn('om_falafel',220,150,'<ellipse cx="110" cy="108" rx="104" ry="36" fill="#fffaf0" stroke="#3a5a86" stroke-width="6"/><g fill="#a8702e" stroke="#4a2c14" stroke-width="4">'+[[62,92],[110,84],[158,92],[86,66],[134,66],[110,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="24"/>`).join('')+'</g>'),200,'The falafel','shehakol'];
   const r=await meal({at:'friends',food:['om_falafel'],teach:1,k:'omer'});if(gone()||r.left)return;noas(1200,1);
   await okay('Many who keep this day put the sad customs aside for it, so tonight there’s music.','','Sing with them')}
  if(gone())return;o.day19=1};

 /* ---- the bonfire. Josh remembers how I answered him ---- */
 const fire6=async()=>{await next(()=>{S.t=1185;easel(...META.bonf,310,bonfire()+`<g id="sp6"></g>`+TP('fire',190,760,260,480,'The fire'));$$('#shul .tp').forEach(e=>e.classList.add('quiet'));Z=[310,1010,940];shulFit()});if(gone())return;
  const flare=n=>{A.fire(1);A.noise(1400,.12,.2,0,.8);$('#sp6').innerHTML=`<ellipse class="gl6" cx="325" cy="1030" rx="${200+n*50}" ry="${260+n*60}" fill="#ffb347"/>`+[...Array(14+n*8)].map((_,i)=>`<circle class="spk" cx="${325+(Math.random()-.5)*150}" cy="${930+Math.random()*90}" r="${3+Math.random()*4}" style="--dx:${((Math.random()-.5)*280).toFixed(0)}px;animation-delay:${(i*.05).toFixed(2)}s"/>`).join('')};
  for(let n=0;n<3;n++){q=await under('Lag BaOmer! On this day Rabbi Akiva’s students stopped dying.','',[['fire',n?'Another branch':'Throw on a branch',1],...(n?[['josh','Go over to Josh']]:[])]);if(gone())return;if(q==='josh')break;flare(n)}
  if(q!=='josh'){q=await under('Josh is on the other side of the fire.','',[['josh','Go over to him'],['stay','Stay where I am']]);if(gone())return}
  o.met=q==='josh';if(!o.met){q=await under({cross:'He looks at me once across the flames. When I look up again, he’s gone.',ask:'He lifts his hand and smiles. His father is standing next to him.',fine:'He’s laughing with somebody. The boxes are still in my hall.'}[o.josh],'',[...(o.josh==='ask'?[['dad','Go over and meet his father',1]]:[]),['ok','Stay until the fire is low',o.josh!=='ask']]);if(gone())return;if(q!=='dad')return;o.met=true}
  if(o.josh==='ask'){await under('Josh: “This is my father. He came home on Sunday.”','“You were the only one who asked.” Asking was my part of these weeks.',[['ok','Shake his father’s hand',1]]);return}
  if(o.josh==='cross'){q=await under('We both look at the fire. “Hi,” says Josh.','',[['sorry','“I was sharp with you. I’m sorry.”'],['nice','“Good fire.”']]);if(gone())return;o.made=q==='sorry';
   await under(q==='sorry'?'Josh: “My father was in hospital. I didn’t know how to say it.”':'“Yes,” he says. After a while he goes to find his coat.',q==='sorry'?'On the day the students stopped dying, we’ve put it right between us.':'',[['ok',q==='sorry'?'Stay with him':'Go home',1]]);return}
  q=await under('Josh: “You said it was no problem. Was it?”','',[['true','“It was, a bit.”'],['no','“No, really.”']]);if(gone())return;o.made=q==='true';
  await under(q==='true'?'Josh: “Thank you for telling me. My father was in hospital. I’ll come on Sunday, with the bakkie.”':'“Good,” he says, and looks away. I carried those boxes up by myself.',q==='true'?'These weeks ask us to treat one another with respect. Telling him the truth was mine.':'',[['ok','Go on',1]])};

 a=await pickUp('omer','I was in the middle of the Omer.',a,3);if(gone())return;
 /* the first night. It's still Yom Tov, so no phone */
 home();await okay('It’s the second night of Pesach, and it’s dark outside. Tonight I begin to count.',W?'Women don’t have to count the Omer. I’ve chosen to, and by Ashkenazi custom I may say the bracha.':'','Stand up');if(gone())return;
 await sayIt('omer');if(gone())return;cap('And now I count.');await countIt(1,o);if(gone())return;
 await next(()=>home(1000,''));if(gone())return;
 o.rem=await pickOne('One day, and forty-eight to go. The first days of Pesach are over. How will I remember every evening?','',[['alarm','An alarm on my phone'],['card','A calendar by the kettle'],['noa',(W?'Noa':'Ezra')+' and I will remind each other']]);if(gone())return;
 /* the eighth: a question that's easy to answer too quickly (Zemanim 2:10) */
 await next(()=>home());if(gone())return;A.buzz();
 const say8=await chatWith('Ezra',['E','#7a4a2c','ezra'],'Quick question! Which day of the Omer is it tonight?',[{th:'I haven’t counted yet.',o:[['Tonight is eight days: one week and one day','Thanks! Going to count now.'],['Last night was seven','Clever! So tonight I know.'],['I’ll tell you in a minute','No need, I’ve found it on the shul calendar. Thanks!']]}],'Put it away');if(gone())return;
 o.trap=/^Tonight/.test(say8);
 if(o.trap){await okay('Oh. I’ve just told Ezra the days and the weeks, so I’ve already counted.','I can’t say the bracha tonight any more. People often say last night’s number instead. Tomorrow I say the bracha as usual.','I’ll remember that')}
 else await night(8,1,'I work out the number in my head before I say the bracha.');if(gone())return;
 await ninth();if(gone())return;
 if(o.nine==='h'){await next(()=>home());if(gone())return;await until('omer','It’s evening again. Do I say the bracha tonight?','I counted yesterday in the day.',[['y','Yes'],['n','No']],'y',{n:'I counted in the day, so I haven’t missed any. I carry on with the bracha.'});if(gone())return;await night(10,1);if(gone())return}
 if(o.nine==='g'){await night(10,0,'And tonight I count the tenth.');if(gone())return}
 await shoah();if(gone())return;
 /* a message on an ordinary morning */
 await next(()=>home(500,''));if(gone())return;A.buzz();
 const j=await chatWith('Josh',['J','#4b5fb5','josh'],'Sorry, I can’t help you with those boxes today after all.',[{th:'It’s the third time he’s cancelled. In these weeks we remember students who didn’t treat one another with respect.',o:[['That’s the third time. Forget it.','OK.'],['I was counting on you. Is everything all right?','Not really. My father’s in hospital. I should have told you.'],['No problem!','You’re a star.']]}],'Put it away');if(gone())return;
 o.josh=/^That/.test(j)?'cross':/^I was/.test(j)?'ask':'fine';
 /* the eighteenth */
 await next(()=>home());if(gone())return;await night(18,markOf(o,18)==='c','Two weeks have gone, and a bit.');if(gone())return;
 A.buzz();q=await pickOne('My cousin Tal rings from Haifa. It’s Yom HaZikaron, the day for Israel’s fallen soldiers and victims of terror.','“The siren’s about to start,” she says. “Everyone stands still.”',[['st','Stand still with her'],['who','“Who are you thinking of?”']]);if(gone())return;
 if(q==='st'){A.siren();cap('I stand up in my living room, and I hear it down the phone.','');$('#panel').innerHTML='';await kept(()=>wait(5200));if(gone())return;await okay('','','Thank you, Tal')}
 else await okay('“A boy from my class,” she says.','','I’m glad you told me');if(gone())return;
 await atz();if(gone())return;
 /* the two parts of the Omer, and a day for a wedding */
 await next(()=>home(620,''));if(gone())return;A.buzz();
 await chatWith('Noa',AV.friend,'Help! Two of my cousins are getting married, and they both want a band. Can you find them days before Shavuot?',[{th:'It depends which sad weeks they keep.',o:[['Which part of the Omer do they keep?','Shira’s community keeps the first part, until Lag BaOmer. Dina’s keeps the second part, from Rosh Chodesh Iyar until just before Shavuot.']]}],'Look at my calendar');if(gone())return;
 const d1=await findDay('Shira’s community keeps the first part. Which day could she have?',['a'],'b');if(gone())return;
 const d2=await findDay(`Day ${d1} for Shira. Dina’s community keeps the second part. Which day for her?`,['b'],'a');if(gone())return;
 A.buzz();await okay('Noa: “They’ve just had a better idea. One big wedding! Is there a day that works for both?”','','Look again');if(gone())return;
 o.day=await findDay('One day that’s free for both communities.',['a','b'],'a');if(gone())return;
 await okay(o.day===33?'Noa: “Lag BaOmer! Of course. With a bonfire.”':`Noa: “Day ${o.day}! That’s nearly Shavuot.”`,'','Mazal tov!');if(gone())return;
 /* Lag BaOmer */
 await next(()=>home(1110));if(gone())return;await night(33,markOf(o,33)==='c','The thirty-third night.');if(gone())return;
 await fire6();if(gone())return;
 await haircut(next,gone);if(gone())return;
 await next(()=>home());if(gone())return;await night(49,markOf(o,49)==='c','The last night.');if(gone())return;
 /* my own forty-nine days. I can go back to an evening, and live it the other way */
 const again={9:ninth,12:shoah,19:atz,33:fire6};
 for(;;){S.t=1200;easel(1200,800,330,roomPic('living')+me());const n=await kept(()=>new Promise(f=>{cap('Forty-nine days. These are mine.','Tap a shining day to go back and choose differently.');
   panel(wallCal(i=>`${CLS6[markOf(o,i)]}${again[i]?' go6':''}`)+`<p class="soft lg6"><i class="d"></i> with the bracha <i class="hf"></i> without <i class="gap"></i> missed</p><div class="list"><button class="btn" data-n6="0">On to Shavuot</button></div>`,0);document.body.className='pan sh';shulFit();
   on('[data-n6]',b=>{const n=+b.dataset.n6;if(!n||again[n]){A.tick();$('#panel').innerHTML='';f(n)}else cap(DAY6[n]?`Day ${n}: ${DAY6[n]}.`:`Day ${n}.`,'Tap a shining day to go back and choose differently.')})}));if(gone())return;
  if(!n)break;await again[n]();if(gone())return}
 yearEnd('Forty-nine days',[{c:'I counted every night.',h:'I forgot one night, and counted in the day.',g:'I missed a whole day, and I carried on to the end.'}[o.nine],
  o.sho==='com'?'On Yom HaShoah I stood with the whole community, and we remembered.':'On Yom HaShoah I sat with ten people and one candle.',
  o.met&&(o.josh==='ask'||o.made)?'On Lag BaOmer, Josh and I talked properly.':'Josh and I still have something to talk about.','Tomorrow night is Shavuot, when we received the Torah.'],'Live it again',()=>omer(1))})()}
/* the community's ceremony on Yom HaShoah, outside at the memorial. Everyone stands together, seen from the back */
const memorial=()=>{S.t=1155;const men=LOOKS.m.map((q,i)=>q[0]%2?-1:i).filter(i=>i>=0),row=(y,h,n,off,c)=>[...Array(n)].map((_,i)=>{const w=(i+off)%2?'w':'m',v=w==='m'?men[(i*5+off*3)%men.length]:(i*7+off*5)%26,k='k'+w+LOOKS[w][v][0]+c,W=h*.36,x=500+(i-(n-1)/2)*(1060/n)+((i*37+off*11)%17-8);return`<image data-cr="${w}|${v}|${c}" href="${IMG[k+'_x']||IMG[k]}" x="${x-W/2}" y="${y-h-((i*29)%5)*h*.014}" width="${W}" height="${h}"/>`}).join('');
 easel(1000,1500,500,`<image href="${IMG.view_n}" x="-500" y="-90" width="1600" height="1067" preserveAspectRatio="xMidYMid slice"/><path d="M-10 800Q500 740 1010 800V1510H-10z" fill="#27382f" stroke="#141f1c" stroke-width="5"/><path d="M400 1510L470 800H530L600 1510z" fill="#4b4a4c"/>
 <g id="six6"><path d="M250 812V640Q500 560 750 640V812z" fill="#8d8a88" stroke="#2b2a30" stroke-width="6"/><path d="M262 700H738M262 756H738M370 640V700M620 640V700M330 700V756M500 700V756M670 700V756M420 756V812M580 756V812" stroke="#6b686a" stroke-width="4"/><rect x="225" y="808" width="550" height="26" rx="4" fill="#a5a19d" stroke="#2b2a30" stroke-width="5"/>
 ${[0,1,2,3,4,5].map(i=>`<g transform="translate(${285+i*86} 590)"><path d="M-15 20H15L10 62H-10z" fill="#54525a" stroke="#1f1e26" stroke-width="4"/><g class="fl6" style="animation-delay:${1+i*1.3}s"><circle cy="-8" r="62" fill="#ffc75e" opacity=".2"/><path d="M0 -46c17 22 20 38 0 66c-20 -28 -17 -44 0 -66z" fill="#ffc75e" stroke="#c8661f" stroke-width="4"/></g></g>`).join('')}</g>
 ${row(985,205,10,0,'l')}${row(1075,250,9,1,'l')}<rect width="1000" height="1500" fill="#0d1236" opacity=".16"/>${row(1240,350,6,2,'l')}`);Z=[500,790,880];dressAll();shulFit()};
/* the painted bonfire */
const bonfire=()=>pic('bonf',0,0,...META.bonf);
/* the siren, heard down a phone */
A.siren=function(){if(!this.ctx)return;for(let i=0;i<10;i++){this.tone(392,.7,.035,i*.5,'sine');this.tone(394.5,.7,.03,i*.5,'triangle')}};
