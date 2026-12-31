/* ===== SHABBAT DAY: shul, the kiddush, lunch, a long afternoon, the third meal, Havdalah and Melaveh Malkah =====
   Sam, 31 December: "then we've got the service the next morning … chatting at the kiddush afterwards … the Rabbi's shiur … Shabbat Kiddush, lunch.
   Daniel returns for Mincha in the afternoon, Rachel doesn't … what do you want to do? … visit a friend, go to the park and sometimes you meet a
   friend there, play with the dog, have a nap … seudah shlishit … Havdalah … Melaveh Malka … the Havdalah candle is finished", which sends me to the
   Judaica shop. His rule: do, then show, then tell, and what I choose comes back later in the day.
   Built in wireframe: the rooms and people we have stand in until Painter's pictures come (team/chatgpt-queue.md, item 10).
   Halachah: Peninei Halacha, Shabbat (team/sources/shabbat.md): 5:3 (sleep), 5:6 (seven aliyot), 5:11 (no requests, Musaf), 6:2, 6:9 and 6:10 (Kiddush
   by day, and where I eat), 7:2, 7:3 and 7:5 (three meals, the upper loaf by day), 7:8 (Melaveh Malkah), 8:1 to 8:8 (Havdalah), 21:5 and 21:15
   (carrying, and the key as a buckle), 22:7 (walking). Sam: there is no eruv in our neighbourhood, and a married Daniel wears his tallit to shul.
   The Hebrew of Havdalah is Sefaria's (shabbat-0-words.js) */
YEAR.shday={n:'Shabbat day, and Havdalah',s:'Shul, lunch, a long afternoon, and letting Shabbat go',b:'Shulchan Aruch',src:'Orach Chaim 281 to 300',c:'#3d5a80',own:1,p:[],go:shabbatD};
Object.assign(SAY,{
 kidday:{n:'Kiddush by day',he:'קידושא רבא',en:'Over a full cup',ph:[B1,[SHW.hav[3],'borei peri hagafen','who creates the fruit of the vine.']]},
 havdalah:{n:'Havdalah',he:'הבדלה',en:'Wine, spices, fire, and the parting',part:['A verse to begin.','Over the wine.','Over the spices.','Over the flame.','Between holy and ordinary.'],ph:[
  [SHW.hav[0],'LaYehudim hayetah orah vesimchah vesason vikar','The Jews had light and gladness, joy and honour.'],
  [SHW.hav[1],'Ken tihyeh lanu','May it be so for us.'],
  [SHW.hav[2],'Kos yeshu’ot esa, uveshem Hashem ekra','I lift the cup of rescue, and call on the name of Hashem.'],
  B1,[SHW.hav[3],'borei peri hagafen','who creates the fruit of the vine.'],
  B1,[SHW.hav[4],'borei minei vesamim','who creates the many kinds of spices.'],
  B1,[SHW.hav[5],'borei me’orei ha’esh','who creates the lights of fire.'],
  B1,[SHW.hav[6],'hamavdil bein kodesh lechol','who separates the holy from the ordinary,'],
  [SHW.hav[7],'bein or lechoshech','light from darkness,'],
  [SHW.hav[8],'bein Yisrael la’amim','Israel from the other peoples,'],
  [SHW.hav[9],'bein yom hashevi’i lesheshet yemei hama’aseh','the seventh day from the six days of work.'],
  [SHW.hav[10]+', '+SHW.hav[11],'Baruch atah Hashem, hamavdil bein kodesh lechol','Blessed are You, Hashem, who separates the holy from the ordinary.']]}});
Object.assign(PAGES,{havdalah:[3,2,2,2,5]});
/* I hold the button and the cup fills. full: how full it must be, and over: it should run over */
const fillCup=(t,sub,why,over)=>kept(()=>new Promise(f=>{const m=run;let lv=0,dn=0,tm=0;const draw=x=>{const e=$('#panel .cupf');if(e)e.style.height=Math.min(100,lv*100)+'%';const c=$('#panel .cupw');if(c)c.classList.toggle('ov',lv>=1.08);const s=$('#panel .und');if(x&&s)s.innerHTML=x},
  stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(lv>=(over?1.08:.93)){A.good(2);f('full')}else{A.no();helped('shab');draw(why)}};
 panel(`<p class="und" role="status">${t}<small>${sub}</small></p><div class="cupw" aria-hidden="true"><i class="cupf"></i></div><button class="btn" data-pr>Pour</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
 const b=$('#panel [data-pr]'),go=e=>{e.preventDefault();if(tm)return;dn=1;A.on();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);lv=Math.min(over?1.12:1,lv+.022);draw();if(lv>=(over?1.12:1))stop()},40)};
 b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));
/* the wedding is in the story once it has been lived */
const isMarried=who=>LS.get('story_'+who,[]).includes('wed');
function shabbatD(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',pal=W?'Noa':'Ezra',she=W?'she':'he',hs=W?'her':'him';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  me=(x,y,H)=>{const k=S.who+'_stand',[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  them=(k,x,y,H)=>{const[w,h]=META[k];return pic(k,x-H*w/h/2,y-H,H*w/h,H)},
  room=(k,n='',x='',z)=>{const Wd=ROOMS[k][1];easel(Wd,800,Wd/2,roomPic(k,n)+x);if(z){Z=z;shulFit()}$('#clk').textContent=clock()},
  dusk=a=>`<rect width="1200" height="800" fill="#141a45" opacity="${a}"/>`,
  lost=()=>{easel(1190,898,595,`<image href="${IMG.street}" width="1190" height="898"/>`+me(470,880,430)+lostLying('toy',700,810,1.1));Z=[585,710,480];shulFit()},
  und=(t,sub,b)=>{const p=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit&&shulFit()}return p};

 /* ---- the morning ---- */
 S.t=450;S.L=S.Ls=1;NO=0;await next(()=>room('kit','',me(700,728,400),[640,470,640]));if(gone())return;
 await until('shab','Shabbat morning. Nothing is ringing, and nothing needs me. Shul starts at nine.','Before I go:',[['eggs','A proper breakfast'],['water','A glass of water'],['none','Nothing at all']],'water',{eggs:'I don’t sit down to a meal before davening. A glass of water is fine, and there’s kiddush after shul.',none:'I may have a glass of water before davening. It’s a long morning.'});if(gone())return;
 /* the front door: there's no eruv. What Friday left in my pockets is still there */
 const door=LS.get('shab_door_'+S.who,null)||{left:[],found:[],belt:0},tal=!W&&isMarried('m');
 await next(()=>{S.t=535;atDoor(me(895,745,340)+(tal?tallitOn(895,745,340,1):'')+'<g id="blt"></g>')});if(gone())return;
 if(door.left.length){await until('shab',`At the front door my hand finds ${inPocket(door.left)} in my pocket, from before Shabbat.`,'What now?',[['take','Take it, it’s small'],['hand','Hold it in my hand'],['home','Leave it at home']],'home',{take:'However small it is, in my pocket it’s carried, and there’s no eruv. It stays at home.',hand:'In my hand it’s carried just the same. It stays at home.'});if(gone())return}
 if(!door.belt){await shabKey(gone,'Time to go, and there’s no eruv.');if(gone())return}else put('blt',beltArt(1));
 await until('shab',door.found.length?'Last night something was still in my pocket, so I check before I open the door. What comes with me?':'Before I open the door. What comes with me?','',[['book','My siddur, in my hand'],['tissue','A tissue, in my pocket'],['worn','Only what I’m wearing']],'worn',{book:'There’s a siddur for me at shul. A book in my hand would be carried.',tissue:'Even a tissue in my pocket is carried, and there’s no eruv.'});if(gone())return;
 await okay('My clothes, and my belt with its key. Wearing isn’t carrying.',tal?'And my tallit, round my shoulders. I wear it, I don’t carry it.':'','Walk to shul');if(gone())return;
 /* on the way: something lost. There's no eruv, so it waits until after Shabbat (lost-property.js; 21:4) */
 await next(()=>{S.t=545;lost()});if(gone())return;
 await until('shab','A child’s soft toy is lying on the pavement. Returning it is a mitzvah.','What do I do now?',[['carry','Pick it up and take it to shul'],['leave','Leave it, and come back after Shabbat']],'leave',{carry:'There’s no eruv here, so on Shabbat I don’t carry it in the street. It can wait where it is.'});if(gone())return;
 await next(()=>{S.t=560;shulView()});if(gone())return;
 await okay('Shul on Shabbat morning is fuller and slower than on a weekday. Nobody is looking at a watch.','','Daven');if(gone())return;
 await until('shab','In the Amidah, I reach the place where on a weekday I’d ask for things. Today I’d like to ask for a friend who’s ill.','',[['ask','Add my request here'],['seven','Say today’s Amidah as it is']],'seven',{ask:'Today’s Amidah has seven brachot and no requests. On Shabbat I don’t ask. I keep my friend in mind, and ask tomorrow.'});if(gone())return;
 await okay('The ark is opened, and the Torah is carried round. Everyone turns to follow it.','Then it’s read aloud from the scroll, a whole portion every week.','Listen');if(gone())return;
 /* seven are called up: I count them as they come */
 q=await kept(()=>new Promise(f=>{let n=0;const ask=()=>{cap('People are called up to the Torah, one after another.','');panel(`<p class="und" role="status">${n?`${n} so far.`:'I count them.'}<small>How many are called up on Shabbat morning?</small></p><div class="list duo"><button class="btn alt" data-up>Another is called</button><button class="btn" data-dn>That’s all of them</button></div>`,0);document.body.className='pan sh';shulFit&&shulFit();
   on('[data-up]',()=>{if(n>=7){A.no();helped('shab');$('#panel .und').innerHTML='Seven have been called.<small>That’s all of them.</small>';return}n++;A.tone(392+n*30,.5,.05,0,'triangle');$('#panel .und').innerHTML=`${n} so far.<small>${n<7?'How many are called up on Shabbat morning?':'On a weekday it’s three. Today it’s seven.'}</small>`});
   on('[data-dn]',()=>{if(n<7){A.no();helped('shab');$('#panel .und').innerHTML=`${n} so far.<small>On a weekday three are called. On Shabbat it’s more than that.</small>`;return}A.good(2);f('ok')})};ask()}));if(gone())return;
 await until('shab','The Torah is back in the ark. A few people drift towards the door.','',[['go','Slip out with them'],['stay','Stay where I am']],'stay',{go:'There’s one more Amidah on Shabbat, called Musaf, for the extra offering that was brought today. I stay for it.'});if(gone())return;
 await okay('Musaf. Then Adon Olam, sung by the children, very fast.','','Shabbat shalom');if(gone())return;

 /* ---- the kiddush ---- */
 const hallK=(x='')=>{easel(1200,800,600,pic('hall',0,0,1200,800)+me(430,760,430)+x);Z=[600,480,640];shulFit()};
 await next(()=>{S.t=695;hallK(them('rb_cup',760,760,440))});if(gone())return;
 await until('shab','There are tables in the hall: herring, crackers, cake, and a great many children. I’m hungry.','',[['cake','Take a piece of cake'],['wait','Wait for Kiddush']],'wait',{cake:'After davening I don’t eat or drink until I’ve heard Kiddush. It’s only a minute away.'});if(gone())return;
 await okay('The Rabbi lifts a cup. “Savri!” The room goes quiet.','Kiddush by day is short: a few verses, and the bracha on the wine.','Amen');if(gone())return;
 await until('shab','Kiddush counts where I eat. So now I take:','',[['sip','Only a sip of juice'],['cake','A good piece of cake'],['chip','One crisp']],'cake',{sip:'Kiddush has to come with something of a meal. A piece of cake the size of an olive is enough, and a sip isn’t.',chip:'It needs to be bread or cake, and at least the size of an olive.'});if(gone())return;
 A.good(2);
 /* who I talk to decides who is at my table for lunch */
 q=await und('The hall is loud and friendly. Who do I go over to?','',[['new','Someone standing alone by the door'],['pal',`${pal}, by the herring`],['rab','The Rabbi']]);if(gone())return;o.met=q;
 if(q==='new'){await okay(W?'Her name is Leah. She moved here a month ago, and she doesn’t know anybody yet.':'His name is Ari. He moved here a month ago, and he doesn’t know anybody yet.','',W?'Ask where she’s eating':'Ask where he’s eating');if(gone())return;
  q=await pickOne(W?'Leah: “At home, I suppose.”':'Ari: “At home, I suppose.”','',[['ask','“Come to me. There’s plenty.”'],['next','“Next week, then?”']]);if(gone())return;o.guest=q==='ask'?(W?'Leah':'Ari'):'';
  await okay(o.guest?`${o.guest}: “Really? I’d love to.”`:`${W?'Leah':'Ari'}: “I’d like that. Shabbat shalom.”`,'','Go on');if(gone())return}
 else if(q==='pal'){await okay(`${pal}: “Shabbat shalom! Last night was lovely. Walk in the park later? About four.”`,'','“I might see you there.”');if(gone())return;o.park=1}
 else{await okay('The Rabbi: “Shabbat shalom! I’m teaching for ten minutes, before everyone goes home to eat. Come and sit.”','','Sit down');if(gone())return}
 /* ---- the Rabbi's shiur ---- */
 await next(()=>{S.t=720;hallK(them('rb_show',760,760,440))});if(gone())return;
 q=await und('The Rabbi: “One question this week. What would you like to ask about Shabbat?”','',[['two','Why two challot?'],['rest','What kind of rest is it?'],['walk','May I hurry on Shabbat?']]);if(gone())return;
 await okay({two:'“In the desert, bread fell from heaven every morning. On Friday a double portion fell, so that nobody had to gather on Shabbat. Two loaves, to remember it.”',rest:'“Not the rest of being tired. On the seventh day the world was finished, and nothing was missing from it. For one day, we live as if that’s true.”',walk:'“We walk slowly on Shabbat. All week I’m going somewhere. Today I’ve already arrived.”'}[q],'','Thank you, Rabbi');if(gone())return;

 /* ---- lunch at home ---- */
 const loaves=`<g transform="translate(600 560)">${[0,1].map(i=>`<ellipse cx="${-46+i*92}" cy="0" rx="50" ry="20" fill="#c98a45" stroke="#6b4320" stroke-width="3"/><path d="M${-80+i*92} -4q16 -14 34 0q16 -14 34 0" fill="none" stroke="#6b4320" stroke-width="3"/>`).join('')}</g>`,
  lunch=()=>room('living','',loaves+me(430,744,410)+(o.guest?guestW(S.who,3,790,744,395):''),[612,470,640]);
 await next(()=>{S.t=770;lunch()});if(gone())return;
 if(o.guest){await okay(`${o.guest} stands in my doorway and looks at the table, still laid from last night.`,`“I haven’t heard Kiddush,” ${W?'she':'he'} says. “I came late.” So I make it again, for both of us.`,'Fill the cup');if(gone())return;
  await fillCup('I pour the wine.','I hold the button, and let go when the cup is full.','The cup for Kiddush is filled right up.<small>I hold a little longer.</small>');if(gone())return;await sayIt('kidday');if(gone())return}
 else{await okay('Home. The table is still laid from last night, and the house is very quiet.','I heard Kiddush in shul, and ate there. Now I wash for bread.','Wash');if(gone())return}
 await until('shab','Two challot again. Last night I cut the lower one. Today:','',[['low','The lower one again'],['up','The upper one'],['both','Both at once']],'up',{low:'By day it’s the upper one.',both:'I hold both, and cut one. By day it’s the upper one.'});if(gone())return;
 await sayIt('hamotzi');if(gone())return;
 await okay(o.guest?`We eat slowly. ${o.guest} tells me about the town ${W?'she':'he'} grew up in, and I find out we know the same song.`:'I eat slowly, with a book propped against the challah board. Nobody is waiting for me anywhere.',o.guest?'':'Next week I could ask someone.','Bentch');if(gone())return;

 /* ---- the afternoon is mine ---- */
 await next(()=>{S.t=870;room('living','',me(430,744,410),[612,470,640])});if(gone())return;
 q=await und('The whole afternoon is in front of me, with nothing in it.','What would I like to do?',[['nap','Sleep'],['park','Walk to the park'],['visit',`Visit ${pal}`]]);if(gone())return;o.aft=q;
 if(q==='nap'){await next(()=>{S.t=880;room('bed','',dusk(.25))});if(gone())return;
  await okay('I lie down in my clothes, with the window open. I can hear children somewhere.','Sleeping on Shabbat afternoon is part of the joy of the day.','Sleep');if(gone())return;S.t=990;$('#clk').textContent=clock();
  await okay('I wake up and I don’t know what time it is. It doesn’t matter.','','Get up');if(gone())return}
 else{await next(()=>{S.t=930;view('street',400,me(400,790,300))});if(gone())return;
  await until('shab',q==='park'?'It’s a ten-minute walk to the park. I’m used to doing it in six.':`It’s a ten-minute walk to ${pal}. I’m used to doing it in six.`,q==='park'?'At the door I nearly pick up my bag, and leave it. Nothing in my hands.':`At the door I nearly pick up a cake for ${pal}, and leave it. Nothing in my hands.`,[['fast','Stride out'],['slow','Stroll']],'slow',{fast:'On Shabbat I walk at an easy pace. I’m not on my way to the next thing.'});if(gone())return;
  if(q==='park'){const meet=o.park||Math.random()<.5;
   if(meet){await okay(`${pal} is on the bench by the pond, with ${W?'her':'his'} neighbour’s old dog.`,`“You came! This is Pretzel. ${W?'She':'He'} likes being scratched behind the ears.”`,'Scratch Pretzel’s ears');if(gone())return;o.saw=1;
    await okay('Pretzel leans against my leg and sighs.',`${pal} and I talk until the shadows are long.`,'Walk back');if(gone())return}
   else{await okay('Nobody I know is here today. I sit on the bench by the pond and watch the ducks.','An hour goes by, and I haven’t looked at anything with a screen.','Walk back');if(gone())return}}
  else{o.saw=1;await okay(`${pal} opens the door in socks. “I was hoping somebody would come.”`,`We sit on the stoep. ${W?'She':'He'} tells me about ${W?'her':'his'} gran, and I tell ${hs} about mine.`,'Walk back');if(gone())return}}

 /* ---- Mincha, and the third meal ---- */
 const third=async()=>{await until('shab','The third meal. I’m still full from lunch.','',[['skip','Skip it'],['fruit','Only an apple'],['bread','Wash, and have a little challah']],'bread',{skip:'There are three meals on Shabbat, and this is the third. It can be small.',fruit:'Fruit will do if I really can’t manage more. Bread is best, and I can manage a little.'});if(gone())return};
 if(!W){await next(()=>{S.t=1040;shulView()});if(gone())return;
  await okay('I go back to shul for Mincha. The sun is low in the windows.','','Stay for the third meal');if(gone())return;
  await next(()=>{S.t=1075;hallK(dusk(.18))});if(gone())return;await third();if(gone())return;
  await okay('Challah, herring and salad at long tables. The light outside is going.','Somebody starts a slow song, and the whole table joins in. I don’t know the words yet. I hum.','Stay until the stars');if(gone())return}
 else{await next(()=>{S.t=1070;room('living','',dusk(.2)+me(430,744,410)+(o.saw?them('noa1',790,744,420):''),[612,470,640])});if(gone())return;
  if(o.saw){await okay('Noa walked back with me. “I’m not ready for it to be over,” she says.','','Lay the table for two');if(gone())return}
  await third();if(gone())return;
  await okay(o.saw?'We eat at the window, and sing the one slow song we both know.':'I eat at the window, and sing the one slow song I know, quietly.','The light outside is going.','Stay until the stars');if(gone())return}

 /* ---- three small stars ---- */
 await next(()=>{S.t=1150;easel(600,800,300,`<rect width="600" height="800" fill="#141a45"/><rect y="560" width="600" height="240" fill="#0b0f2b"/><path d="M0 600l90-60 80 40 110-90 120 70 90-40 110 60v220H0z" fill="#070a1f"/><g id="stars"></g>`)});if(gone())return;
 q=await kept(()=>new Promise(f=>{let n=0;const P=[[150,330],[430,290],[300,440],[500,330],[90,400]];cap('Shabbat ends when three small stars can be seen together.','');panel('<p class="und" role="status">I watch the sky.<small>I tap each star as it comes out.</small></p>',0);document.body.className='pan sh';shulFit&&shulFit();
  const add=()=>{const i=n,[x,y]=P[i];put('stars',$('#shul #stars').innerHTML+`<g class="tp svi" data-s="${i}" tabindex="0" role="button" aria-label="A star"><circle cx="${x}" cy="${y}" r="34" fill="#0000"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/></g>`);
   const e=$(`#shul [data-s="${i}"]`),hit=()=>{if(e.dataset.got)return;e.dataset.got=1;e.querySelector('circle+circle').setAttribute('r',9);A.tone(880+n*110,.6,.05);n++;$('#panel .und').innerHTML=`${['','One','Two','Three'][n]}.<small>${n<3?'I wait for the next one.':'Three small stars.'}</small>`;if(n===3){A.good(3);setTimeout(()=>f('ok'),rewinding()?0:900)}else setTimeout(add,rewinding()?0:1100)};e.onclick=hit;e.onkeydown=k=>k.key==='Enter'&&hit()};setTimeout(add,rewinding()?0:900)}));if(gone())return;
 await next(()=>{S.t=1158;room('living','_n',me(430,744,410)+(W&&o.saw?them('noa1',790,744,420):''),[612,470,640])});if(gone())return;
 await until('shab','It’s dark in here. The light switch is by the door.','',[['on','Switch the light on'],['say','Say “Baruch hamavdil bein kodesh lechol” first']],'say',{on:'Until I’ve parted from Shabbat in words, I don’t do any work. I say “Blessed is He who separates the holy from the ordinary,” and then I may.'});if(gone())return;
 A.tick();room('living','',me(430,744,410)+(W&&o.saw?them('noa1',790,744,420):''),[612,470,640]);

 /* ---- Havdalah ---- */
 await okay('I open the drawer for the Havdalah candle. There’s a stub left, no longer than my thumb, and its wicks are burnt away.','I’ll need a new one before next week.','What can I use tonight?');if(gone())return;
 await until('shab','The flame for Havdalah has to be more than a single wick.','',[['one','A Shabbat candle'],['two','Two matches, held together'],['bulb','The lamp']],'two',{one:'One wick is one small flame. Havdalah wants a torch, with at least two wicks. Two matches held together will do.',bulb:'The bracha is on fire. Two matches held together will do.'});if(gone())return;o.match=1;
 q=await und('The spices. Whatever I choose, the bracha is the same.','What shall I smell tonight?',[['clove','Cloves'],['cinn','A stick of cinnamon'],['mint','Mint from the windowsill']]);if(gone())return;o.spice={clove:'cloves',cinn:'cinnamon',mint:'mint'}[q];
 /* the order: wine, spices, fire, the parting */
 q=await kept(()=>new Promise(f=>{const OR=['wine','spice','fire','part'],T={wine:'The wine',spice:'The spices',fire:'The flame',part:'The parting'};let n=0;cap('Four brachot, in their order.','');panel(`<p class="und" role="status">Which comes first?<small>I tap them in order.</small></p><div class="list duo">${shuffle(OR).map(k=>`<button class="btn alt" data-od="${k}">${T[k]}</button>`).join('')}</div>`,0);document.body.className='pan sh';shulFit&&shulFit();
  on('[data-od]',b=>{if(b.getAttribute('aria-pressed')==='true')return;if(b.dataset.od!==OR[n]){A.no();helped('shab');$('#panel .und').innerHTML=['The wine comes first, as it does at Kiddush.','After the wine come the spices.','After the spices comes the flame.','The parting comes last.'][n]+'<small>I tap them in order.</small>';return}
   b.setAttribute('aria-pressed','true');b.textContent=`${n+1}. ${T[OR[n]]}`;A.tick();n++;if(n===4){A.good(2);setTimeout(()=>f('ok'),rewinding()?0:500)}})}));if(gone())return;
 await fillCup('I pour the wine for Havdalah.','I hold the button. How full?','At Havdalah many people fill the cup until it runs over.<small>I keep pouring.</small>',1);if(gone())return;
 const flame=`<g transform="translate(612 560)"><path d="M-10 60l6-110M10 60l-6-110" stroke="#c9a66b" stroke-width="7" stroke-linecap="round"/><image href="${IMG.flame}" x="-22" y="-132" width="44" height="92"/></g><circle class="gl7" cx="612" cy="470" r="220" fill="#ffc75e" opacity=".5"/>`;
 room('living','_n',flame+me(430,744,410)+(W&&o.saw?them('noa1',790,744,420):''),[612,470,640]);
 if(W&&o.saw){await okay('Noa: “You make it. I’ll hold the matches.”','A woman makes Havdalah for herself when there’s no man to hear it from.','Begin');if(gone())return}
 /* Cantor Ivor Joffe sings the Havdalah brachot while I say them. Sam asked for his music here */
 const hv=FILES.v_joffe_havdalah&&!A.mute&&!rewinding()?new Audio(FILES.v_joffe_havdalah):null,hush=()=>{if(!hv)return;const t=setInterval(()=>{hv.volume=Math.max(0,hv.volume-.08);if(hv.volume<=0||gone()){hv.pause();clearInterval(t)}},120)};
 if(hv){hv.volume=.8;hv.play().catch(()=>{})}
 await sayIt('havdalah');if(gone()){hv&&hv.pause();return}
 await until('shab','During the bracha on the flame, I use its light. How?','',[['read','Read by it'],['nails','Hold my fingers up to it'],['look','Only look at it']],'nails',{read:'It’s simpler than that. I curl my fingers, and see the light on my nails and the shadow in my palm.',look:'I use the light, so that the bracha isn’t for nothing. I curl my fingers, and see the light on my nails.'});if(gone())return;
 A.good(4);await okay(`I drink the wine. The room smells of ${o.spice} and a struck match.`,W&&o.saw?'Noa: “Shavua tov.” A good week.':'“Shavua tov,” I say to the empty room. A good week.','Shavua tov');hush();if(gone())return;

 /* ---- Melaveh Malkah, and the week begins ---- */
 await until('shab','Shabbat has gone. What now?','',[['tv','Straight to the sofa'],['lay','Lay the table once more'],['wash','Start the washing up']],'lay',{tv:'There’s one more thing. Shabbat is seen out like a queen, with a small meal at a laid table, soon after she leaves.',wash:'The washing up will keep. Shabbat is seen out first, with a small meal at a laid table.'});if(gone())return;
 await okay('Melaveh Malkah. The last of the challah, and tea. Bread is best, and fruit would do.','I eat it slowly. It still tastes of Shabbat.','Fetch my phone');if(gone())return;
 await okay('I take my phone out of the drawer and switch it on. It buzzes for a long time, and there’s a message from my mum.','Imma: “Shavua tov, my darling. How was it?”','“It was a whole day.”');if(gone())return;
 await okay('I open my list for the week, and add one line.','“A new Havdalah candle. The Judaica shop.”','Good');if(gone())return;LS.set('need_hav_'+S.who,true);
 /* Sunday: back for the toy, and then the shop, because the candle is finished */
 await next(()=>{S.t=645;lost()});if(gone())return;
 await okay('It’s Sunday. The toy rabbit is still where I left it.','Shabbat is over, so I can take it to shul.','Pick it up');if(gone())return;
 A.cloth();await next(()=>{S.t=650;lostBoard('toy')});if(gone())return;
 await lostPin('toy');if(gone())return;A.good(3);
 await okay('My notice is on the board. Now its owner can find me.','','Go on');if(gone())return;
 await next(()=>{S.t=660;view('town',450,'');lookAt(255,770,420)});if(gone())return;
 await okay('Sunday morning. The Judaica shop is open.','I came for a Havdalah candle, and I can look at everything else while I’m here.','Go in');if(gone())return;
 await judaica(gone,'hav');if(gone())return;
 yearEnd('Shabbat',[`I heard Kiddush, and ${o.guest?`brought ${o.guest} home for lunch`:'ate lunch at home'}.`,`In the afternoon I ${{nap:'slept',park:o.saw?`met ${pal} in the park`:'walked to the park',visit:`visited ${pal}`}[o.aft]}.`,'I made Havdalah, and bought a new candle.'],'Live this Shabbat again',()=>openYear(S.who,'shday'))})()}
