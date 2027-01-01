/* ===== YOM KIPPUR: a seat beside me =====
   From ChatGPT's design. The practice is Sam's book 5.16 (the day before, the five services, Yonah, the single blast), with Peninei Halacha,
   Yamim Nora'im 5:4 and 5:5 (asking forgiveness, and naming what I did) and 7:9 (the candles, with Shehecheyanu straight after).
   The words are from the Metsudah Machzor, Ashkenaz, the Mishnah (Yoma 8:9) and Yonah, all on Sefaria.
   The meal before the fast and the food after it are the shared meal (meal.js), played. Yamim Nora'im 7:20: after the fast I don't eat or drink
   until I've heard Havdalah over wine. The game says only "I don't eat" (Shabbat 8:8 lets water be drunk before Havdalah).
   Sam, 1 January 2027: "A drink first", and then the rusk and the apple. Berakhot 9:8: the order of brachot is for food that I want now, so the drink I want first has
   Shehakol first; then Mezonot on the rusk and Ha'etz on the apple. 10:2 Al Hamichyah for the rusk; 10:4 one Borei Nefashot for the apple and the water; 10:10 a glass is enough for it.
   Havdalah is played in shul, 7:20: the wine, the flame and Hamavdil, with no verses before it and no spices, over a flame that burned all through Yom Kippur.
   The words and my hands are those of shabbat-day.js; the floor and the bimah are those of simchat-torah.js.
   Slippers fit both Sam's book (no leather) and Peninei Halacha 9:5 (nothing I'd wear outdoors all year). There's no hunger, no counting and no music here */
YEAR.kip={n:'Yom Kippur',s:'From saying sorry to the last shofar',b:'Shulchan Aruch',src:'Orach Chaim 604 to 624',c:'#59636f',p:[
 {h:'The Day of Atonement',qt:[['ומה הם הדברים האסורים בו מלאכה אכילה ושתיה רחיצה סיכה נעילת הסנדל …','“And what is forbidden on it? Work, eating and drinking, washing, anointing, wearing shoes …”','Orach Chaim 611:1']],t:['We keep Yom Kippur like Shabbat, and we fast from sunset to nightfall. Someone who is ill asks a Rabbi and a doctor, and eats if they say so.','We don’t eat or drink, wash, use creams, or wear leather shoes.']},
 {h:'The day before',t:['It’s a mitzvah to eat, and we give tzedakah.'],qt:[['עבירות שבין אדם לחבירו אין יום הכפורים מכפר עד שיפייסנו','“For wrongs between one person and another, Yom Kippur does not atone until he has made peace with the other.”','Orach Chaim 606:1']]},
 {h:'Five services',t:['Ma’ariv with Kol Nidrei, then Shacharit, Mussaf, Minchah and Ne’ilah.','Ne’ilah means the closing of the gates. We say it as the sun sets, and it ends with one blast of the shofar.']}],go:kippur};
THUMB.kip=()=>`<img src="${IMG.ark}" alt="" style="object-position:50% 34%">`;
{const m=MONTHS.find(q=>q[0]==='Tishrei')[2];m.splice(m.indexOf('Yom Kippur and Sukkot'),1,'kip','suk')}
const KIPB=[B1,K1,['לְהַדְלִיק נֵר שֶׁל יוֹם הַכִּפּוּרִים','lehadlik ner shel yom hakippurim','to light the candle of Yom Kippur.']],
 PAGE5=(he,en,src)=>`<div class="page mz5" style="--c:#59636f"><p class="he">${he}</p><p class="tr">${en}</p>${src?`<p class="tr" style="opacity:.7;font-size:.86em">${src}</p>`:''}</div>`;
/* a page of the machzor, for as long as I like */
const machzor=(c,he,en,src,b)=>new Promise(f=>{cap(c,'');panel(PAGE5(he,en,src)+`<button class="btn" data-n style="margin-top:10px">${b}</button>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.tick();$('#panel').innerHTML='';shulFit();f()})});
const wordsOf=q=>[q.map(x=>x[0]).join(' '),q.map(x=>x[1]).join(' ')+'</p><p class="tr">'+q.map(x=>x[2]).join(' ')];
function kippur(){const my=++run,gone=()=>my!==run;(async()=>{const w=S.who==='w',she=w?'she':'he',her=w?'her':'him';let q;
 /* who I make peace with: Rachel with Noa, Daniel with Ezra */
 const pal=w?'Noa':'Ezra',they=w?'she':'he',them=w?'her':'him';
 const fade=async(t,go)=>{$('#panel').innerHTML='';cap('','');$('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=t;$('#clk').textContent=clock();go();$('#fade').style.opacity=0},
  home=()=>{S.L=S.Ls=.9;easel(1200,800,330,roomPic('living','')+'<g id="kc"/>')},palPic=n=>{if(w)return noaPic(n);const[a,b]=META['ez'+n];return whoAt('street','ez'+n,600,850)},
  /* Noa at her door, Ezra at his gate */
  door=n=>{if(w){view('noadoor',450,`<g id="noa">${noaPic(n)}</g>`);return lookAt(450,860,1000)}easel(1190,898,600,pic('street',0,0,1190,898)+`<g id="noa">${palPic(n)}</g>`);Z=[600,715,340];shulFit()},
  /* the light in the windows goes down through the day */
  shul5=(dark,up)=>{shulView(0,'hh');if(dark)$('#shul svg').insertAdjacentHTML('beforeend',`<rect x="-3000" y="-3000" width="9000" height="9000" fill="#0c1545" opacity="${dark}" pointer-events="none"/>`);if(up)standUp()};
 S.t=930;home();
 await until('kip',`It’s the afternoon before Yom Kippur. I promised ${pal} I’d help put the chairs away after lunch on Rosh Hashanah, and I went home early.`,'What do I do about it?',shuffle([['go','Go and speak to '+them],['pray','Ask Hashem to forgive me'],['all','Send everyone a message that says sorry']]),'go',{pray:`That comes after. First I make peace with ${pal}.`,all:`That won’t tell ${pal} what I’m sorry for.`});if(gone())return;
 await fade(950,()=>door(1));if(gone())return;A.latch();
 await okay(pal+': “Hello! I thought you’d be getting ready.”','','I’m sorry I left you with all those chairs');if(gone())return;put('noa',palPic(2));
 q=await pickOne('','',[['ask','What happened after I left?'],['help','Next time I’ll stay until the end']]);if(gone())return;
 await okay(pal+(q==='ask'?': “It took ages, and I missed my lift. I was upset with you.”':': “Thank you. I missed my lift that day, and I was upset with you.”'),'',q==='ask'?'I didn’t know. Next time I’ll stay':'I didn’t know. I’m sorry');if(gone())return;put('noa',palPic(3));
 await okay(pal+': “I’m glad you came to tell me. Now go and eat!”','','Go home and eat');if(gone())return;
 await fade(1030,home);if(gone())return;
 /* the meal before the fast: a happy one, with bread, and lighter food (Yamim Nora'im 5:9, 5:10, 7:8). Not the lonely meal before Tisha B'Av */
 await okay('I davened Mincha earlier, and said the confession then. Now it’s the last meal before the fast.','Eating well today is a mitzvah too.','Lay the table');if(gone())return;
 await until('kip','What do I put on the table?','',shuffle([['light','Bread, chicken soup and plenty of water'],['heavy','A big spicy curry and coffee'],['none','Nothing. I’ll start the fast early']]),'light',{heavy:'That will leave me thirsty all day tomorrow. Tonight the food is light.',none:'Not today. On the day before Yom Kippur, eating and drinking is the mitzvah.'});if(gone())return;
 q=await pickOne(w?'Noa has sent a message: “Come and eat with us before the fast?”':'Ezra has sent a message: “Come and eat with us before the fast?”','',[['go','I’d love to'],['home','Thank you, I’ll eat at home tonight']]);if(gone())return;
 /* the meal itself: washing, Hamotzi, the food and bentshing, at their table or at mine. It's a weekday, so nothing is added to bentshing */
 {const out=q==='go',easy=[[pal+': “Have an easy fast.”','','“You too”']];let r;
  await fade(1035,()=>{r=meal(!out?{at:'home',bread:'loaf',food:['soup','chick'],teach:1,k:'kip'}:w?{at:'friends',bread:'loaf',food:['soup','chick'],men:1,teach:1,k:'kip',talk:easy}:{at:'many',bread:'loaf',food:['soup','chick'],men:3,lead:'Ezra',motzi:'Ezra',mayim:'Ezra',teach:1,k:'kip',talk:easy})});if(gone())return;
  r=await r;if(gone()||!r||r.left)return;await fade(1075,home);if(gone())return}
 await until('kip','There are a few minutes left before sunset.','',[['stop','Stop now'],['tea','One more cup of tea']],'stop',{tea:'I stop a few minutes before sunset, so the fast begins a little early.'});if(gone())return;
 await until('kip','Which shoes do I put on?','',shuffle([['lea','My leather shoes'],['slip','My cloth slippers']]),'slip',{lea:'On Yom Kippur we don’t wear leather shoes.'});if(gone())return;A.cloth();
 await okay('The sun is nearly down. The meal is over.','','Light the candles');if(gone())return;A.noise(3000,.35,.06,0,.8);
 put('kc','<g transform="translate(330 470)">'+[0,46].map(x=>`<g transform="translate(${x} 0)"><path d="M-7 -46h14V0h-14z" fill="#f6efdc" stroke="#3a2417" stroke-width="2"/><path d="M-14 0h28l-5 12h-18z" fill="#c9ced6" stroke="#3a2417" stroke-width="2"/><circle cy="-60" r="42" fill="#ffb84a" opacity=".22"/><path d="M0 -76q9 13 5 21q-5 7 -10 0q-4 -8 5 -21z" fill="#ffc04a" stroke="#c8641e" stroke-width="1.5"/></g>`).join('')+'</g>');$('#panel').innerHTML='';cap('','');shulFit();await wait(1500);if(gone())return;
 S.t=1090;$('#clk').textContent=clock();await machzor('I say the bracha on the candles.',...wordsOf(KIPB),'','Say it');if(gone())return;await machzor('And straight after it, Shehecheyanu.',...wordsOf(SHH),'','Say it');if(gone())return;
 cap('Yom Kippur has begun. I walk to shul.','');await wait(1500);if(gone())return;
 await fade(1105,()=>shul5(.12,1));if(gone())return;
 await okay('I stand for Kol Nidrei. The chazan sings it three times.','Each time a little louder.','Listen');if(gone())return;
 await machzor('Then we all answer.','וְנִסְלַח לְכָל עֲדַת בְּנֵי יִשְׂרָאֵל וְלַגֵּר הַגָּר בְּתוֹכָם','Forgive the entire congregation of the Children of Israel, and the stranger amongst them.','From the machzor','Go on');if(gone())return;
 q=await pickOne(`The ${w?'woman':'man'} beside me is turning pages. I think ${she}’s lost the place.`,'',[['show',`Show ${her} the page`],['share','Hold my machzor between us']]);if(gone())return;A.cloth();
 await okay(q==='show'?`“Thank you,” ${she} whispers.`:`${she[0].toUpperCase()+she.slice(1)} moves closer, and we follow together.`,'','Stay for Ma’ariv');if(gone())return;
 await fade(630,()=>shul5(0,1));if(gone())return;
 await okay('In the morning we’re back. In every Amidah we say vidui, the confession.','I say it quietly. It’s between me and Hashem.','Sit down');if(gone())return;
 await yizkor('kip',fade,gone,()=>shul5(0));if(gone())return;
 await fade(990,()=>shul5(.06));if(gone())return;
 q=await pickOne('It’s late afternoon, and we read the book of Yonah. Hashem sends him to a city that has gone wrong. What does Yonah do?','',[['go','He goes straight away'],['run','He runs away']]);if(gone())return;
 await okay(q==='run'?'Yes. He got on a ship going the other way.':'No. He got on a ship going the other way.','In the end he went, and the people listened to him.','What happened to them?');if(gone())return;
 await machzor('They changed what they did.','וַיַּרְא הָאֱלֹהִים אֶת מַעֲשֵׂיהֶם כִּי שָׁבוּ מִדַּרְכָּם הָרָעָה','God saw what they did, how they were turning back from their evil ways.','Yonah 3:10','Close the book');if(gone())return;
 await fade(1095,()=>shul5(.2));if(gone())return;
 await okay('The windows are getting dark. This is Ne’ilah, the closing of the gates.','','Stand up');if(gone())return;standUp();A.cloth();
 await machzor('At the very end we say the Shema, once.','שְׁמַע יִשְׂרָאֵל ה׳ אֱלֹהֵינוּ ה׳ אֶחָד','Hear, Israel: Hashem is our God, Hashem is One.','','Say it');if(gone())return;
 await saying('Baruch shem, three times.','בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד','baruch shem kevod malchuto le’olam va’ed',3,gone);if(gone())return;
 await saying('And seven times, everyone together.','ה׳ הוּא הָאֱלֹהִים','Hashem hu ha’Elohim',7,gone);if(gone())return;
 S.t=1147;$('#clk').textContent=clock();shul5(.42,1);cap('It’s dark outside. Tekiah gedolah.','');if(!await blow('ged',gone,1))return;
 await okay('“Leshanah haba’ah biYerushalayim!” Next year in Jerusalem.','','Go on');if(gone())return;
 cap('','');await wait(2600);if(gone())return;
 /* Havdalah in shul: the Rabbi makes it, I tap the cup, the candle and the cup again, and answer Amen to each */
 {const PH7='Peninei Halacha, Yamim Nora’im 7:20',
   /* a white candle in a tall glass, lit before Yom Kippur. x is its middle, y its foot */
   ner=(x,y,w,h)=>`<path d="M${x-w/2} ${y-h}V${y-w*.12}Q${x-w/2} ${y} ${x-w*.36} ${y}H${x+w*.36}Q${x+w/2} ${y} ${x+w/2} ${y-w*.12}V${y-h}z" fill="#fdf6e0"/><path d="M${x-w/2} ${y-h*.42}H${x+w/2}V${y-w*.12}Q${x+w/2} ${y} ${x+w*.36} ${y}H${x-w*.36}Q${x-w/2} ${y} ${x-w/2} ${y-w*.12}z" fill="#eadfc0"/><path d="M${x-w*.34} ${y-h*.94}V${y-h*.1}" stroke="#fff" stroke-width="${w*.1}" stroke-linecap="round" opacity=".85"/><path d="M${x+w*.36} ${y-h*.9}V${y-h*.12}" stroke="#c9b98c" stroke-width="${w*.07}" stroke-linecap="round" opacity=".6"/><path d="M${x-w/2} ${y-h}V${y-w*.12}Q${x-w/2} ${y} ${x-w*.36} ${y}H${x+w*.36}Q${x+w/2} ${y} ${x+w/2} ${y-w*.12}V${y-h}" fill="none" stroke="#33221a" stroke-width="${Math.max(1.6,w*.05)}"/><ellipse cx="${x}" cy="${y-h}" rx="${w/2}" ry="${w*.13}" fill="#fff3c4" stroke="#33221a" stroke-width="${Math.max(1.4,w*.045)}"/>`,
   /* the painted shul at night with its curtain closed. The Rabbi stands in the aisle, behind a small table with a cloth to the floor */
   /* he stands between the pews, so the ruler for the aisle says how tall he is, and we stand closer */
   hv=()=>{easel(1024,1536,690,`<defs><radialGradient id="kg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset=".45" stop-color="#ffc75e" stop-opacity=".32"/><stop offset="1" stop-color="#ffc75e" stop-opacity="0"/></radialGradient></defs>${pic('shul_aisle',0,480,1024,1056)}<rect x="-300" y="-300" width="1624" height="2136" fill="#0c1545" opacity=".46"/>
     <g transform="translate(690 1392) scale(${(tallAt('shul_aisle','rb_cup',690,912,1)/560).toFixed(3)}) translate(-690 -1288)">${figW('rb_cup',690,1288,560,0)}<ellipse cx="690" cy="1322" rx="150" ry="16" fill="#1a0f0a" opacity=".4"/><path d="M572 1112H808L822 1318H558z" fill="#f4efe4" stroke="#33221a" stroke-width="3.5" stroke-linejoin="round"/><path d="M614 1126 604 1316M690 1126V1316M766 1126 776 1316" stroke="#cfc4ae" stroke-width="4"/><path d="M566 1296H816" stroke="#3a5f96" stroke-width="5" opacity=".7"/><path d="M566 1092H814L808 1116H572z" fill="#fffaf0" stroke="#33221a" stroke-width="3.5" stroke-linejoin="round"/>
     <circle cx="768" cy="1000" r="170" fill="url(#kg)"/>${ner(768,1106,40,70)}${pic('flame',757,994,22,46)}${TP('cup',606,800,112,120,'The Rabbi’s cup')+TP('candle',712,982,112,128,'The candle')}</g>`);Z=[690,1213,465];shulFit()},
   /* my fingers at the light. The painting of Shabbat's Havdalah, with tonight's candle where the plaited one stands */
   hands=()=>{easel(600,1154,300,`<defs><linearGradient id="kv" x1="0" y1="0" x2="0" y2="1"><stop offset=".75" stop-color="#171b2b"/><stop offset="1" stop-color="#171b2b" stop-opacity="0"/></linearGradient></defs>${pic('hv_hands',0,260,600,894.3)}${ner(304.5,718,54,220)}<rect x="-10" y="-10" width="620" height="350" fill="url(#kv)"/>`);
    /* the flame stands just under the line */
    shulFit=()=>{sides();const sv=$('#shul svg'),c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height&&$('#cap').innerText?c.bottom:60,b=p&&p.height?p.top:vh-90,z=vw>vh?Math.min(vw/600,Math.max(.3,(b-t)/640)):vw/600;sv.style.cssText=`width:${600*z}px;height:${1154*z}px;left:${(vw-600*z)/2}px;top:${Math.min(0,Math.max(t+12-375*z,vw<vh&&!p?vh-88-1154*z:-9999))}px`};Z=[1];shulFit()},
   heard=(part,ph,n=ph.length)=>new Promise(f=>{let i=0;const d=()=>{const last=i+n>=ph.length;panel(`<h2>Havdalah</h2><p class="soft">${part}</p><div class="lines">${ph.slice(i,i+n).map(q=>`<div><span class="he">${q[0]}</span><span class="tl">${q[1]}</span><span class="en">${q[2]}</span></div>`).join('')}</div><div class="foot"><button class="btn" data-n>${last?'Amen':'Next'}</button></div>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.tick();if(!last){i+=n;return d()}$('#panel').innerHTML='';shulFit();f()})};d()});
  await fade(1165,hv);if(gone())return;
  await okay('After Ma’ariv the Rabbi makes Havdalah for all of us. Until I’ve heard it, I don’t eat.',PH7,'Listen');if(gone())return;
  await okay('The Rabbi: “No spices tonight. They comfort us when Shabbat leaves, and tonight we have been forgiven. Wine, then the flame, then Hamavdil.”',PH7,'Go on');if(gone())return;
  await mTap(gone,'kip','The candle on the table has burned all through Yom Kippur.',['cup'],{x:'The wine comes first, as it does at Kiddush.'},PH7);if(gone())return;cap('','');
  await heard('The Rabbi, over the wine.',SAY.hav0.ph.slice(3));if(gone())return;
  await mTap(gone,'kip','',['candle'],{x:'After the wine comes the flame. Tonight there are no spices.'});if(gone())return;
  hands();cap('I curl my fingers towards the flame, and see its light on my nails.','Peninei Halacha, Shabbat 8:6');await wait(2600);if(gone())return;
  await heard('The Rabbi, over the flame.',SAY.hav2.ph);if(gone())return;hv();
  await mTap(gone,'kip','',['cup'],{x:'Hamavdil comes last, over the cup.'});if(gone())return;cap('','');
  await heard('The Rabbi says Hamavdil.',SAY.hav3.ph,2);if(gone())return;A.good(3)}
 /* a drink, and then food, with their brachot before and after */
 {let r;await fade(1200,()=>{r=meal({at:'home',drink:'water',thirst:'I’m home. Before I eat, I have a drink.',food:['rusk','apple'],teach:1,k:'kip'})});if(gone())return;r=await r;if(gone()||!r||r.left)return}
 yearEnd('After Yom Kippur',[`I told ${pal} what I was sorry for, and I listened to ${them}.`,'I heard Kol Nidrei, Yonah and Ne’ilah, and the last shofar.','I answered Amen to Havdalah. Then I had a drink, and ate.'],'Go back to the day before',kippur)})()}
/* Yizkor. Sam: it's said on Yom Kippur, the second day of Shavuot, Shemini Atzeret and the last day of Pesach. In his community those whose parents
   are both living step outside. Peninei Halacha, Festivals 2:8: an Ashkenazi custom, after the Torah reading. People remember relatives who have died and pledge
   tzedakah for them, and the others go out because it is uncomfortable for some to daven while others stand silent.
   Sam, 1 January 2027: let the player choose whether to stay. Nobody asks why, and nothing is said about my family. The words: Yizkor in the
   Metsudah Machzor for Yom Kippur, nusach Ashkenaz (Sefaria). to(t,fn) fades to a new picture; back puts me inside again */
const YIZ=(l=>l.map(([h,he,t,en])=>({b:'Siddur · Yizkor',h,t:`<p class="he sm">${he}</p><p class="tr sm">${t}<i>${en}</i></p>`})))([
 ['For a father','יִזְכּוֹר אֱלֹהִים נִשְׁמַת אָבִי מוֹרִי … שֶׁהָלַךְ לְעוֹלָמוֹ, בַּעֲבוּר שֶׁבְּלִי נֶדֶר אֶתֵּן צְדָקָה בַּעֲדוֹ','Yizkor Elohim nishmat avi mori … shehalach le’olamo, ba’avur shebli neder eten tzedakah ba’ado','May God remember the soul of my father, my teacher, … who has gone to his world. Without making a vow, I will give tzedakah for him.'],
 ['For a mother','יִזְכּוֹר אֱלֹהִים נִשְׁמַת אִמִּי מוֹרָתִי … שֶׁהָלְכָה לְעוֹלָמָהּ, בַּעֲבוּר שֶׁבְּלִי נֶדֶר אֶתֵּן צְדָקָה בַּעֲדָהּ','Yizkor Elohim nishmat imi morati … shehalcha le’olamah, ba’avur shebli neder eten tzedakah ba’adah','May God remember the soul of my mother, my teacher, … who has gone to her world. Without making a vow, I will give tzedakah for her.'],
 ['For other relatives','יִזְכּוֹר אֱלֹהִים נִשְׁמוֹת זְקֵנַי וּזְקֵנוֹתַי, דּוֹדַי וְדוֹדוֹתַי, אַחַי וְאַחְיוֹתַי, שֶׁהָלְכוּ לְעוֹלָמָם','Yizkor Elohim nishmot zekenai uzkenotai, dodai vedodotai, achai ve’achyotai, shehalchu le’olamam','May God remember the souls of my grandfathers and grandmothers, uncles and aunts, brothers and sisters, who have gone to their world.'],
 ['How it ends, for a father','תְּהֵא נַפְשׁוֹ צְרוּרָה בִּצְרוֹר הַחַיִּים עִם נִשְׁמוֹת אַבְרָהָם יִצְחָק וְיַעֲקֹב, שָׂרָה רִבְקָה רָחֵל וְלֵאָה','tehei nafsho tzerurah bitzror hachayim im nishmot Avraham, Yitzchak veYa’akov, Sarah, Rivkah, Rachel veLeah','May his soul be bound up in the bond of life, with the souls of Avraham, Yitzchak and Ya’akov, Sarah, Rivkah, Rachel and Leah.']]);
async function yizkor(k,to,gone,back){const w=S.who,st=w==='m'?[['km1l',520],['km3l',690]]:[['kw0l',520],['kw2l',690]],go=w==='m'?['fm2','fm3']:['fw2','fw3'],
  man=(n,x,y,h,f)=>`<ellipse cx="${x}" cy="${y}" rx="${h*.17}" ry="${h*.024}" fill="#2a1408" opacity=".3"/>${figW(n,x,y,h,f)}`,
  /* beside the last row: the side door, my empty place with my siddur on it, and the people who stay */
  inside=()=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="2650" fill="#ead9bd"/><path d="M-2000 470H3000V650H-2000Z" fill="#a5764a" ${INK7}/>${[...Array(26)].map((_,i)=>`<path d="M${-900+i*104} 492h84v136h-84z" fill="none" stroke="#7a5030" stroke-width="4"/>`).join('')}<path d="M-2000 650H3000V3000H-2000Z" fill="#b98957"/>${[700,775,868,985].map(y=>`<path d="M-2000 ${y}H3000" stroke="#8f6237" stroke-width="3" opacity=".6"/>`).join('')}`
   +thing7('door','The side door',74,326,154,334,`<g transform="translate(150 654) scale(.69) translate(-150 -654)"><path d="M40 654V186H260V654Z" fill="#8a5a32" ${INK7}/><path d="M58 654V204H242V654Z" fill="#a5713f" ${INK7}/><path d="M150 204V654" stroke="#3a2417" stroke-width="4"/>${[70,164].map(x=>[[222,120],[362,120],[502,130]].map(([y,h])=>`<path d="M${x} ${y}h66v${h}h-66z" fill="#b98049" stroke="#6b4522" stroke-width="4"/><path d="M${x+7} ${y+h-7}V${y+7}H${x+59}" fill="none" stroke="#d9a567" stroke-width="3" opacity=".8"/>`).join('')).join('')}<path d="M141 400v44M159 400v44" stroke="#3a2417" stroke-width="10" stroke-linecap="round"/><path d="M141 402v40M159 402v40" stroke="#d9b25f" stroke-width="5" stroke-linecap="round"/></g>${dot7(150,430)}`)
   +man(go[0],130,730,tallAt('kip_side',go[0],130,730),1)+man(go[1],262,790,tallAt('kip_side',go[1],262,790),1)
   +/* a chag, so nobody has tefillin on */st.map(([n,x])=>{const h=tallAt('kip_side',n,x,770),W1=h*META[n][0]/META[n][1];return pic(w==='m'?n+'_x':n,x-W1/2,770-h,W1,h)}).join('')
   +`<path d="M420 640H2000V880H420Z" fill="#9a6a38" ${INK7}/><path d="M420 640H2000V664H420Z" fill="#b98957" ${INK7}/>${[...Array(5)].map((_,i)=>`<path d="M${450+i*120} 690h92v160h-92z" fill="none" stroke="#6b4522" stroke-width="5"/>`).join('')}`
   +man(w+'_stand',372,890,tallAt('kip_side',w+'_stand',372,890)),[30,160,760,750]),
  put2=()=>{inside();$('#shul svg').insertAdjacentHTML('beforeend',thing7('seat','My seat',440,560,340,320,`<g transform="translate(606 622)">${pic('o_siddur',-29,-30,58,55)}</g>${dot7(606,760)}`))};
 await okay('Next is Yizkor. People remember relatives who have died, and promise to give tzedakah for them.','It comes after the Torah reading, four times a year. Peninei Halacha, Festivals 2:8');if(gone())return;
 await okay('The custom is that those whose parents are both living go out, and the others stay.','That way nobody stands silent while the others say it.');if(gone())return;
 await to(S.t,put2);if(gone())return;
 const q=await tap7(k,'People are on their way out. I can go with them, or stay.','I tap the door, or my seat.',['door','seat'],{});if(gone())return;
 if(q==='seat'){await to(S.t,()=>{inside();$('#shul .tp')?.remove()});if(gone())return;await okay('I stay in my place. The shul is quiet.','Each person says it to themselves, with the names of the people they remember.','Open my siddur');if(gone())return;
  await pages7('#4a3a6a',YIZ,'Close the siddur');if(gone())return;
  await okay('The others come back in.','Yizkor is said on Yom Kippur, Shemini Atzeret, the last day of Pesach and the second day of Shavuot.');if(gone())return;await to(S.t,back);return}
 A.door();
 await to(S.t,()=>{view('out',600,man(go[0],388,752,290)+man(go[1],805,748,290,1)+man(w+'_stand',520,770,290)+`<g transform="matrix(1 0 0 -1 0 ${2*META.out[1]-1})" pointer-events="none">${pic('out',0,0,...META.out)}</g>`+TP('door',515,350,172,236,'The doors of the shul'))});if(gone())return;
 await pickOne('We wait outside for a few minutes. Then somebody opens the door for us.','Yizkor is said on Yom Kippur, Shemini Atzeret, the last day of Pesach and the second day of Shavuot.',[]);if(gone())return;A.door();
 await to(S.t,back)}
/* The other two days come at the end of their own chapters: the second day of Shavuot, after Megillat Ruth (Sam's book 5.13), and the last day of Pesach */
async function yizkorDay(k,c,s,gone){const to=async(t,fn)=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=t;S.L=S.Ls=1;S.full=1;$('#panel').innerHTML='';cap('');fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await wait(rewinding()?0:250)};
 await to(630,()=>shulView(0,'yt'));if(gone())return;await okay(c,s);if(gone())return;
 await yizkor(k,to,gone,()=>shulView(0,'yt'));if(gone())return;await wait(900);S.full=0}
/* the whole shul says a line again and again, and each tap is one of them */
const saying=(c,he,tr,n,gone)=>new Promise(f=>{let i=0;cap(c,'');panel(`<div class="page" style="--c:#59636f"><p class="he">${he}</p><p class="tr">${tr}</p></div><div class="dots7" aria-hidden="true">${'<i></i>'.repeat(n)}</div><button class="btn" data-n>Say it with everyone</button>`,0);document.body.className='pan sh';shulFit();
 on('[data-n]',async b=>{if(b.disabled||gone())return;b.disabled=true;$$('#panel .dots7 i')[i++].className='on';A.tone(165+i*6,.7,.09,0,'triangle');A.tone(247+i*9,.7,.05,.02,'triangle');await wait(620);if(gone())return;if(i<n){b.disabled=false;return}$('#panel').innerHTML='';f()})});
