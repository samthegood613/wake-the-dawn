/* ===== YOM KIPPUR: a seat beside me =====
   From ChatGPT's design. The practice is Sam's book 5.16 (the day before, the five services, Yonah, the single blast), with Peninei Halacha,
   Yamim Nora'im 5:4 and 5:5 (asking forgiveness, and naming what I did) and 7:9 (the candles, with Shehecheyanu straight after).
   The words are from the Metsudah Machzor, Ashkenaz, the Mishnah (Yoma 8:9) and Yonah, all on Sefaria.
   The meal before the fast and the food after it are the shared meal (meal.js), played. Yamim Nora'im 7:20: after the fast I don't eat or drink
   until I've heard Havdalah over wine. Havdalah itself is only named here, not played: its flame and its missing spices are not yet in Sam's rulings.
   Slippers fit both Sam's book (no leather) and Peninei Halacha 9:5 (nothing I'd wear outdoors all year). There's no hunger, no counting and no music here */
YEAR.kip={n:'Yom Kippur',s:'From saying sorry to the last shofar',b:'Shulchan Aruch',src:'Orach Chaim 604 to 624',c:'#59636f',p:[
 {h:'The Day of Atonement',t:['We keep Yom Kippur like Shabbat, and we fast from sunset to nightfall. Someone who is ill asks a Rabbi and a doctor, and eats if they say so.','We don’t eat or drink, wash, use creams, or wear leather shoes.']},
 {h:'The day before',t:['It’s a mitzvah to eat, and we give tzedakah.','“For wrongs between a person and another, Yom Kippur does not atone until he has made peace with the other.”']},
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
  home=()=>{S.L=S.Ls=.9;easel(1200,800,330,roomPic('living','')+'<g id="kc"/>')},palPic=n=>{if(w)return noaPic(n);const[a,b]=META['ez'+n];return pic('ez'+n,600-170*a/b,510,340*a/b,340)},
  /* Noa at her door, Ezra at his gate */
  door=n=>{if(w){view('noadoor',450,`<g id="noa">${noaPic(n)}</g>`);return lookAt(450,860,1000)}easel(1190,898,600,pic('street',0,0,1190,898)+'<ellipse cx="600" cy="848" rx="62" ry="9" fill="#3a2417" opacity=".25"/>'+`<g id="noa">${palPic(n)}</g>`);Z=[600,640,560];shulFit()},
  /* the light in the windows goes down through the day */
  shul5=(dark,up)=>{shulView();if(dark)$('#shul svg').insertAdjacentHTML('beforeend',`<rect x="-3000" y="-3000" width="9000" height="9000" fill="#0c1545" opacity="${dark}" pointer-events="none"/>`);if(up)standUp()};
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
 await okay('Everyone is standing. The chazan sings Kol Nidrei three times.','Each time a little louder.','Listen');if(gone())return;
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
 await okay('“Leshanah haba’ah biYerushalayim!” Next year in Jerusalem.','','Go on');if(gone())return;shul5(.42);
 cap('','');await wait(2600);if(gone())return;
 await okay('After Ma’ariv, Havdalah is made over a cup of wine for all of us. Until I’ve heard it, I don’t eat or drink.','Peninei Halacha, Yamim Nora’im 7:20','Amen');if(gone())return;
 /* and then food, with its brachot before and after */
 {let r;await fade(1200,()=>{r=meal({at:'home',food:['rusk','apple'],teach:1,k:'kip'})});if(gone())return;r=await r;if(gone()||!r||r.left)return}
 yearEnd('After Yom Kippur',[`I told ${pal} what I was sorry for, and I listened to ${them}.`,'I heard Kol Nidrei, Yonah and Ne’ilah, and the last shofar.','Next time we put the chairs away, I’ll stay. And tonight I can start on the sukkah.'],'Go back to the day before',kippur)})()}
/* Yizkor. Sam: it's said on Yom Kippur, the second day of Shavuot, Shemini Atzeret and the last day of Pesach. In his community those whose parents
   are both living step outside. None of the prayer's words are here. to(t,fn) fades to a new picture; back puts me inside again */
async function yizkor(k,to,gone,back){
 await until(k,'The Rabbi announces Yizkor. In our shul, those whose parents are both living step outside, and the others stay.','Imma and Dad are both living. What do I do?',shuffle([['out','Step outside'],['in','Stay in my seat']]),'out',{in:'My parents are both living, so in our shul I step outside until it’s over.'});if(gone())return;
 await to(S.t,()=>{const n=S.who+'_stand',[w,h]=META[n];view('out',600,pic(n,600-150*w/h,440,300*w/h,300))});if(gone())return;
 await okay('I wait until it’s over.','','Go back in');if(gone())return;
 await to(S.t,back)}
/* the whole shul says a line again and again, and each tap is one of them */
const saying=(c,he,tr,n,gone)=>new Promise(f=>{let i=0;cap(c,'');panel(`<div class="page" style="--c:#59636f"><p class="he">${he}</p><p class="tr">${tr}</p></div><div class="dots7" aria-hidden="true">${'<i></i>'.repeat(n)}</div><button class="btn" data-n>Say it with everyone</button>`,0);document.body.className='pan sh';shulFit();
 on('[data-n]',async b=>{if(b.disabled||gone())return;b.disabled=true;$$('#panel .dots7 i')[i++].className='on';A.tone(165+i*6,.7,.09,0,'triangle');A.tone(247+i*9,.7,.05,.02,'triangle');await wait(620);if(gone())return;if(i<n){b.disabled=false;return}$('#panel').innerHTML='';f()})});
