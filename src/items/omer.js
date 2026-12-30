/* ===== THE OMER: a few evenings out of forty-nine, and two that go wrong =====
   From Sam's book 5.11, checked against Peninei Halacha, Zemanim 2 and 3. The Hebrew is from Sefaria, Siddur Ashkenaz (the Metsudah siddur) */
SAY.omer={n:'The bracha for the Omer',he:'ספירת העומר',en:'Before counting',ph:[B1,K1,['עַל סְפִירַת הָעֹמֶר','al sefirat ha’omer','concerning the counting of the Omer.']]};
/* night: [Hebrew, transliteration, English] */
const COUNT={1:['הַיּוֹם יוֹם אֶחָד בָּעֹמֶר','Hayom yom echad ba’omer','Today is one day of the Omer.'],
 8:['הַיּוֹם שְׁמוֹנָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וְיוֹם אֶחָד בָּעֹמֶר','Hayom shemonah yamim, shehem shavua echad veyom echad ba’omer','Today is eight days, which are one week and one day of the Omer.'],
 9:['הַיּוֹם תִּשְׁעָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁנֵי יָמִים בָּעֹמֶר','Hayom tish’ah yamim, shehem shavua echad ushnei yamim ba’omer','Today is nine days, which are one week and two days of the Omer.'],
 10:['הַיּוֹם עֲשָׂרָה יָמִים שֶׁהֵם שָׁבוּעַ אֶחָד וּשְׁלֹשָׁה יָמִים בָּעֹמֶר','Hayom asarah yamim, shehem shavua echad ushloshah yamim ba’omer','Today is ten days, which are one week and three days of the Omer.'],
 18:['הַיּוֹם שְׁמוֹנָה עָשָׂר יוֹם שֶׁהֵם שְׁנֵי שָׁבוּעוֹת וְאַרְבָּעָה יָמִים בָּעֹמֶר','Hayom shemonah asar yom, shehem shnei shavuot ve’arba’ah yamim ba’omer','Today is eighteen days, which are two weeks and four days of the Omer.'],
 33:['הַיּוֹם שְׁלֹשָׁה וּשְׁלֹשִׁים יוֹם שֶׁהֵם אַרְבָּעָה שָׁבוּעוֹת וַחֲמִשָּׁה יָמִים בָּעֹמֶר','Hayom shloshah ushloshim yom, shehem arba’ah shavuot vachamishah yamim ba’omer','Today is thirty-three days, which are four weeks and five days of the Omer.'],
 49:['הַיּוֹם תִּשְׁעָה וְאַרְבָּעִים יוֹם שֶׁהֵם שִׁבְעָה שָׁבוּעוֹת בָּעֹמֶר','Hayom tish’ah ve’arba’im yom, shehem shiv’ah shavuot ba’omer','Today is forty-nine days, which are seven weeks of the Omer.']};
YEAR.omer={n:'Counting the Omer',s:'Forty-nine nights',b:'Shulchan Aruch',src:'Orach Chaim 489 and 493',c:'#2c4a7c',p:[
  {h:'Seven weeks',t:['From the second night of Pesach I count forty-nine days, until Shavuot.','The count links leaving Egypt to receiving the Torah at Sinai.']},
  {h:'How I count',t:['After nightfall, standing. I say the bracha, and then I count the days and the weeks.','If I forget at night, I count in the day without the bracha, and carry on as usual that evening.','If I miss a whole day, I carry on counting to the end, without the bracha.']},
  {h:'Sad weeks',t:['Rabbi Akiva’s students died in these weeks, because they did not treat one another with respect.','There are days when we have no weddings, haircuts or live music. Which days depends on the community. On Lag BaOmer, the thirty-third day, we light bonfires.']}],go:omer};
/* the card on my phone: seven rows of seven. gaps: days I didn't count at all */
const omerCard=(n,gaps,mid)=>`<div class="dev"><div class="pscr">${bar(1)}<div class="app"><div class="phd"><b>Counting the Omer</b></div><div class="omg" role="img" aria-label="Day ${n} of 49${gaps.length?`. I missed day ${gaps.join(', ')}`:''}">${[...Array(49)].map((_,i)=>`<i class="${gaps.includes(i+1)?'gap':i+1<n?'d':i+1===n?'now':''}">${i+1===n?n:''}</i>`).join('')}</div>${mid}</div></div></div>`;
/* how many weeks and days is that? */
function weeks(n,gaps){return new Promise(f=>{let w=0,d=0;const draw=()=>{const y=$('#panel .app')?.scrollTop||0;panel(omerCard(n,gaps,`<p class="omq">${n} days. How many weeks and days is that?</p><div class="omw">${[['w','Weeks',w],['d','Days',d]].map(([k,t,v])=>`<div><small>${t}</small><span><button data-m="${k}" aria-label="Fewer ${t.toLowerCase()}">−</button><b>${v}</b><button data-u="${k}" aria-label="More ${t.toLowerCase()}">+</button></span></div>`).join('')}</div><div class="rs"><button data-ok>That’s it</button></div>`),0);document.body.className='pan sh';$('#panel .app').scrollTop=y;
  on('[data-u]',b=>{A.tick();b.dataset.u==='w'?w=Math.min(7,w+1):d=Math.min(9,d+1);draw();$(`#panel [data-u=${b.dataset.u}]`).focus({preventScroll:true})});on('[data-m]',b=>{A.tick();b.dataset.m==='w'?w=Math.max(0,w-1):d=Math.max(0,d-1);draw();$(`#panel [data-m=${b.dataset.m}]`).focus({preventScroll:true})});
  on('[data-ok]',()=>{if(w===(n/7|0)&&d===n%7){A.good(3);return f()}A.no();cap(w*7+d===n?'That adds up, but seven days make another week.':`${w} ${w===1?'week':'weeks'} and ${d} ${d===1?'day':'days'} makes ${w*7+d}. I need ${n}.`)})};draw()})}
const countIt=(n,gaps)=>new Promise(f=>{const[h,t,e]=COUNT[n];panel(`${omerCard(n,gaps,'')}<div class="omc"><span class="he">${h}</span><span class="tl">${t}</span><span class="en">${e}</span></div><button class="btn" data-ct>I’ve counted</button>`,0);document.body.className='pan sh om';on('[data-ct]',()=>{A.good(4);$('#panel').innerHTML='';f()})});
function omer(){const my=++run,gone=()=>my!==run;(async()=>{const gaps=[],me=()=>{const[w,h]=META[S.who+'_stand'],H=520;return`<ellipse cx="640" cy="742" rx="90" ry="12" fill="#0a0f2a66"/>${pic(S.who+'_stand',640-H*w/h/2,742-H,H*w/h,H)}`};
 const eve=(t=1170)=>{S.t=t;easel(1200,800,560,roomPic('living')+me());Z=[640,470,620];shulFit()},next=async fn=>{$('#fade').style.opacity=1;await wait(650);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(250)};
 const night=async(n,br,c)=>{cap(c);if(n>6){await weeks(n,gaps);if(gone())return}if(br)await sayIt('omer');if(gone())return;cap(br?'And now I count.':'I count, without the bracha.');await countIt(n,gaps)};
 /* the first night */
 eve();await until('omer','It’s the second night of Pesach, after nightfall. How do I count?','',[['sit','Sitting comfortably'],['st','Standing up']],'st',{sit:'I stand up to count the Omer.'});if(gone())return;
 await until('omer','What comes first?','',[['c','Count the day'],['b','Say the bracha']],'b',{c:'I say the bracha first, and then I count.'});if(gone())return;await night(1,1,'I check the number, but I don’t say it before the bracha.');if(gone())return;
 await okay('One day. I’ve set my phone to remind me every evening.',S.who==='w'?'Women don’t have to count the Omer. I’ve chosen to, and by Ashkenazi custom I may say the bracha.':'','A week later');if(gone())return;
 /* the eighth */
 await next(eve);if(gone())return;A.buzz();await night(8,1,'My phone reminds me. I work out the number in my head, and I don’t say it before the bracha.');if(gone())return;await okay('I count the days, and the weeks too.','','The next morning');if(gone())return;
 /* forgot at night */
 await next(()=>{S.t=465;easel(1200,800,560,roomPic('living','')+me());Z=[640,470,620];shulFit()});if(gone())return;
 await until('omer','It’s morning, and I fell asleep last night without counting day nine. What now?','',[['b','Count now, with the bracha'],['n','Count now, without the bracha'],['x','Leave it until tonight']],'n',{b:'The bracha is for counting at night. In the day I count without it.',x:'I can still count today. Then I haven’t missed the day.'});if(gone())return;await night(9,0,'I can still count it today.');if(gone())return;
 await okay('I didn’t miss it after all.','','That evening');if(gone())return;await next(eve);if(gone())return;
 await until('omer','It’s evening again. Do I say the bracha tonight?','',[['y','Yes'],['n','No']],'y',{n:'I counted in the day, so I haven’t missed any. I carry on with the bracha.'});if(gone())return;await night(10,1,'I work out tonight’s number in my head.');if(gone())return;await okay('Back to the usual way.','','A week later');if(gone())return;
 /* a whole day missed */
 gaps.push(17);await next(eve);if(gone())return;await until('omer','I was away, and I forgot day seventeen: all night, and all day too. It’s now the eighteenth night. What do I do?','',shuffle([['x','Stop counting this year'],['b','Carry on, with the bracha'],['n','Carry on, without the bracha']]),'n',{x:'I don’t give up. I carry on counting to the end.',b:'I missed a whole day, so I carry on without the bracha.'});if(gone())return;await night(18,0,'The eighteenth night.');if(gone())return;
 await okay('I’ve missed one, and I’m still counting.','When I’m in shul, I listen to the chazan’s bracha and have in mind that it’s for me too.','Two weeks later');if(gone())return;
 /* Lag BaOmer */
 await next(()=>eve(1110));if(gone())return;await night(33,0,'The thirty-third night. It’s Lag BaOmer!');if(gone())return;
 await next(()=>{S.t=1185;easel(...META.bonf,310,bonfire());Z=[310,1350,940];shulFit()});if(gone())return;A.noise(500,1.8,.2,0,.6);await okay('We light a bonfire on Lag BaOmer. On this day the plague among Rabbi Akiva’s students stopped.','I’m thinking about how I spoke to my friend this morning.','Two weeks later');if(gone())return;
 /* the last night */
 await next(()=>eve(1110));if(gone())return;await night(49,0,'The last night.');if(gone())return;
 yearEnd('Seven whole weeks',['I counted from Pesach to Shavuot.','I forgot one night, and counted in the day. I missed one whole day, and I carried on.','Tomorrow night is Shavuot, when we received the Torah.'],'Count again',omer)})()}
/* the painted bonfire */
const bonfire=()=>pic('bonf',0,0,...META.bonf);
