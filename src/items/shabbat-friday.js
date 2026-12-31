/* ===== FRIDAY: getting ready against the clock, candles, shul, Kiddush and the meal =====
   Sam, 31 December: Shabbat is "this kind of rich full thing", with "some pressure before Shabbat to get Shabbat in time", "preparing the house
   before Shabbat. So it's things like switch off the light inside the fridge, put the phones away, put tissue paper in the bathroom", candles,
   Shabbat clothes, shul, and "the Shabbat dinner, so that's Kiddush and Hamotzi". His rule for all of it: do, then show, then tell, and what I
   leave undone has a consequence later.
   Built in wireframe: the rooms and people we have stand in until Painter's pictures come (team/chatgpt-queue.md, item 10).
   Halachah: Peninei Halacha, Shabbat: 2:4 and 2:5 (washing and clothes), 4:2 to 4:4 and 4:7 (candles), 5:11 and 5:14 (davening), 6:2, 6:5, 6:7 and 6:8
   (Kiddush), 7:3 (two loaves, the lower cut at night), 13:11 (paper), 17:9 (the fridge), 21:5 (nothing carried, not even in a pocket), 21:15 (the
   key as the belt's buckle), 23:4 (the phone), and Berakhot 3:5, in Hebrew (salt on the bread). Sam: there is no eruv in our neighbourhood.
   Shalom Aleichem: not found in the English edition; Sam said yes to it. The Hebrew of Kiddush is Sefaria's Siddur Ashkenaz (shabbat-0-words.js) */
YEAR.shab={n:'Friday, and Shabbat comes in',s:'Getting ready, candles and Kiddush',b:'Shulchan Aruch',src:'Orach Chaim 250 to 274',c:'#7a4a2c',own:1,p:[],go:shabbatF};
Object.assign(SAY,{
 nerot:{n:'Lighting the Shabbat candles',he:'הדלקת נרות',en:'With my eyes covered',ph:[B1,K1,['לְהַדְלִיק נֵר שֶׁל שַׁבָּת','lehadlik ner shel Shabbat','to light the Shabbat light.']]},
 kiddush:{n:'Kiddush for Friday night',he:'קידוש',en:'Over a full cup',part:['How the world was finished.','The bracha on the wine.','The bracha on the day.'],ph:[
  [SHW.kid[0],'Yom hashishi. Vaychulu hashamayim veha’aretz vechol tzeva’am','The sixth day. The heavens and the earth were finished, and all that fills them.'],
  [SHW.kid[1],'Vaychal Elokim bayom hashevi’i melachto asher asah','On the seventh day God finished the work He had done,'],
  [SHW.kid[2],'vayishbot bayom hashevi’i mikol melachto asher asah','and on the seventh day He rested from all His work.'],
  [SHW.kid[3],'Vayevarech Elokim et yom hashevi’i vaykadesh oto','God blessed the seventh day and made it holy,'],
  [SHW.kid[4],'ki vo shavat mikol melachto asher bara Elokim la’asot','because on it He rested from all the work of creating.'],
  B1,[SHW.hav[3],'borei peri hagafen','who creates the fruit of the vine.'],
  B1,[SHW.kid[5],'asher kideshanu bemitzvotav veratzah vanu','who made us holy with His mitzvot and delighted in us,'],
  [SHW.kid[6],'veShabbat kodsho be’ahavah uveratzon hinchilanu, zikaron lema’aseh vereshit','and in love gave us His holy Shabbat, to remember the making of the world.'],
  [SHW.kid[7],'Ki hu yom techilah lemikra’ei kodesh, zecher litzi’at Mitzrayim','It is the first of the holy days, and reminds us of leaving Egypt.'],
  [SHW.kid[8],'Ki vanu vacharta ve’otanu kidashta mikol ha’amim','You chose us and made us holy among all peoples,'],
  [SHW.kid[9],'veShabbat kodshecha be’ahavah uveratzon hinchaltanu','and in love You gave us Your holy Shabbat.'],
  [SHW.kid[10],'Baruch atah Hashem, mekadesh haShabbat','Blessed are You, Hashem, who makes Shabbat holy.']]}});
Object.assign(PAGES,{kiddush:[5,2,7]});
/* candle lighting, in minutes of the day. Everything before it is mine to spend */
const LIGHTF=1090,
 /* where each thing is in its room's picture (the rooms are 800 high), how long it takes, and whether Shabbat needs it */
 JOBSF={fridge:['kit',[86,243,118,520],'The fridge',3,1],paper:['bath',[392,452,80,86],'The paper',4,1],shower:['bath',[38,352,104,170],'The towel',14,1],
  clothes:['bed',[672,236,128,350],'The cupboard',8,1],phone:['bed',[486,436,92,100],'My phone, by the bed',2,1],table:['living',[516,426,212,190],'The table',10,1],
  door:['living',[962,280,180,350],'The front door',4,1],tv:['living',[832,462,128,96],'The television',20,0],books:['living',[318,196,112,236],'The bookshelf',12,0]},
 ROOMF={kit:'The kitchen',bath:'The bathroom',bed:'My bedroom',living:'The front room'};
/* there is no eruv, so nothing goes out with me in a pocket or a hand (Shabbat 21:5) */
const POCKET={key:'My house key',tissue:'A tissue',coins:'Some coins',phone:'My phone'},
 inPocket=a=>a.map(k=>POCKET[k].replace(/^(My|A|Some)/,m=>m.toLowerCase())).join(' and '),
 /* the front door, with the shelf beside it */
 atDoor=(x='',n='')=>{const Wd=ROOMS.living[1];easel(Wd,800,Wd/2,roomPic('living',n)+`<path d="M958 392h84l-6 9h-72z" fill="#b8874f" stroke="#4a3018" stroke-width="2"/>`+x);Z=[985,420,430];shulFit();$('#clk').textContent=clock()},
 onShelf=a=>a.map((k,i)=>`<g transform="translate(${970+i*20} 390)" stroke="#3a3530" stroke-width="1.5">${{key:'<circle cx="-4" cy="-4" r="4" fill="none" stroke="#a8842c" stroke-width="3"/><path d="M0 -4h11v4" fill="none" stroke="#a8842c" stroke-width="3"/>',tissue:'<path d="M-8 0l2-11 7 3 7-3 1 11z" fill="#fff"/>',coins:'<circle cx="-3" cy="-4" r="5" fill="#d8b04a"/><circle cx="4" cy="-3" r="5" fill="#c9c9c9"/>',phone:'<rect x="-6" y="-19" width="12" height="19" rx="2" fill="#2b2f3a"/>'}[k]}</g>`).join(''),
 /* the Shabbat belt: a lace threaded through the key and tied with a bow, so the key is its buckle (Shabbat 21:15) */
 beltArt=on=>{const key=(x,y)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#a8842c" stroke-width="7" stroke-linecap="round"><circle cx="-18" cy="0" r="13"/><path d="M-5 0h40M24 0v13M35 0v13"/></g>`,lace=d=>`<path d="${d}" fill="none" stroke="#5a3a22" stroke-width="8" stroke-linecap="round"/>`;
  return`<g transform="translate(975 290)"><rect x="-130" y="-55" width="260" height="110" rx="18" fill="#fbf3df" stroke="#6b5326" stroke-width="3"/>${on?lace('M-112 0C-80 -10 -50 8 -31 0')+lace('M30 0C60 8 85 -10 112 0')+key(0,0)+lace('M-31 0q-26 -34 -34 -6q4 16 34 6q-4 22 -16 36M-31 0q4 26 6 36'):lace('M-112 -20C-60 -34 30 -4 112 -22')+key(-8,22)}</g>`},
 KEYWHY={pocket:'A key in my pocket is carried, and there’s no eruv here.',hang:'Hanging there, the key is only something I’m taking with me. It has to be the buckle that holds the belt closed.'};
/* my key has to come with me: I choose how, and then I thread it on. The picture needs a <g id="blt"> */
async function shabKey(gone,lead){put('blt',beltArt(0));
 await until('shab',lead,'How does my house key come with me?',[['pocket','In my pocket'],['hang','Hanging from my belt'],['clasp','As the belt’s buckle']],'clasp',KEYWHY);if(gone())return;
 await okay('My Shabbat belt is a long lace. I thread it through the key.','','Thread it on');if(gone())return;
 put('blt',beltArt(1));A.cloth();await okay('Round my waist, tied with a bow. The key is the buckle.','I’m wearing it, so I’m not carrying it.','Good')}
function shabbatF(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',pal=W?'Noa':'Ezra',hs=W?'her':'him';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  tick=m=>{S.t+=m;$('#clk').textContent=clock()},left=()=>LIGHTF-S.t,
  me=(x,y,H)=>{const k=S.who+'_stand'+(o.out||''),[w,h]=META[k]||META[S.who+'_stand'];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  /* a room is wider than a phone, so I drag it to look round. Where I was looking is kept for each room */
  seen={},room=(k,n='',x='',drag)=>{const Wd=ROOMS[k][1];easel(Wd,800,Wd/2,roomPic(k,n)+x);$('#clk').textContent=clock();if(!drag)return;
   const sv=$('#shul svg'),fit=shulFit,lim=v=>Math.min(0,Math.max(innerWidth-sv.getBoundingClientRect().width,v));let x0=null,l0=0,mv=0;
   shulFit=()=>{fit();if(seen[k]!=null)sv.style.left=lim(seen[k])+'px'};shulFit();sv.style.touchAction='none';
   sv.onpointerdown=e=>{x0=e.clientX;l0=parseFloat(sv.style.left)||0;mv=0};sv.onpointerup=sv.onpointercancel=()=>{x0=null};
   sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(mv){seen[k]=lim(l0+d);sv.style.left=seen[k]+'px'}};
   sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true)},
  spots=k=>Object.entries(JOBSF).filter(([j,v])=>v[0]===k&&!o[j]).map(([j,[r,[x,y,w,h],t]])=>TP(j,x,y,w,h,t)).join(''),
  und=(t,sub,b)=>{const p=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit&&shulFit()}return p};

 /* ---- Friday afternoon. The clock runs, and I choose what to do with it ---- */
 S.t=LIGHTF-58;S.L=S.Ls=1;NO=0;let at='living';
 await next(()=>room('living'));if(gone())return;
 await okay('It’s Friday afternoon. Shabbat begins when I light the candles, and after that I don’t switch anything on or off until tomorrow night.',`${pal} is coming to eat with me. Candle lighting is at ${clock(LIGHTF)}.`,'Look round my home');if(gone())return;
 const does={
  fridge:async()=>{q=await pickOne('There’s a little light inside the fridge. Every time I open the door on Shabbat, it would switch on.','',[['off','Switch the little light off',1],['leave','Leave it as it is']]);if(gone())return;if(q==='off'){o.fridge=1;A.tick();tick(3);await okay('There. Now the door is only a door.','','Good')}},
  paper:async()=>{q=await pickOne('On Shabbat I don’t tear paper along its holes. What shall I put here?','',[['tear','Tear a pile of sheets now'],['box','Put out a box of tissues'],['leave','Nothing']]);if(gone())return;if(q!=='leave'){o.paper=q;A.cloth();tick(4);await okay(q==='tear'?'I tear enough for the whole of Shabbat, and stack it on the shelf.':'A box of tissues, already separate. That will do for the whole of Shabbat.','','Good')}},
  shower:async()=>{o.shower=1;A.cloth();tick(14);await okay('A hot shower. The week washes off.','Getting clean for Shabbat is part of honouring it.','Dry off')},
  clothes:async()=>{const L=W?[['_p','The plum dress'],['_t','The teal dress'],['_r','The coral dress']]:[['','The white shirt'],['_g','The blue shirt']];q=await pickOne('These are the clothes I keep for Shabbat. They don’t come out during the week.','',L);if(gone())return;o.out=q;o.clothes=1;A.cloth();try{await dye(S.who,q)}catch(e){}if(gone())return;tick(8);room('bed','',me(430,742,430));await okay('I look like somebody who’s expecting a guest.','','Good')},
  door:async()=>{atDoor('<g id="shlf"></g><g id="blt"></g>');
   q=await kept(()=>new Promise(f=>{const all=['key','tissue','coins',...(o.phone?[]:['phone'])],out=[];cap('There’s no eruv here, so on Shabbat I carry nothing outside, not even in a pocket.','');
    panel(`<p class="und" role="status">I empty my pockets.<small>I tap each thing on to the shelf.</small></p><div class="list duo sm6">${all.map(k=>`<button class="btn alt" data-pk="${k}">${POCKET[k]}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">That’s everything</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
    on('[data-pk]',b=>{out.push(b.dataset.pk);b.remove();A.tick();put('shlf',onShelf(out));shulFit&&shulFit()});on('[data-go]',()=>f(all.filter(k=>!out.includes(k)).join(',')))}));if(gone())return;
   const held=q?q.split(','):[];put('shlf',onShelf(['key','tissue','coins','phone'].filter(k=>!held.includes(k)&&(k!=='phone'||!o.phone))));
   await shabKey(gone,'Pockets first, and now my Shabbat belt.');if(gone())return;o.door=1;o.pock=held.filter(k=>k!=='key');tick(4)},
  phone:async()=>{q=await pickOne('My phone. Once Shabbat is in, I won’t touch it until tomorrow night.','',[['mom','Send my mum, Imma, “Shabbat shalom” first'],['off','Switch it off and put it in the drawer',1],['leave','Leave it out, in case']]);if(gone())return;if(q==='mom'){tick(3);await okay('Imma: “Shabbat shalom, my darling. Eat properly.”','','Switch it off, and into the drawer');if(gone())return;o.mom=1}if(q!=='leave'){o.phone=1;if(o.pock)o.pock=o.pock.filter(k=>k!=='phone');A.tick();tick(2)}},
  table:async()=>{const IT=[['cloth','A white cloth'],['two','Two whole challot'],['cover','A cover for the challot'],['cup','The Kiddush cup, and wine'],['salt','Salt'],['one','One challah, sliced']],on1=new Set(['cloth']);let said='What goes on a Shabbat table?';
   for(;;){q=await kept(()=>new Promise(f=>{cap(said,'');panel(`<div class="list duo sm6">${IT.map(([k,t])=>`<button class="btn alt" data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">Lay the table</button>`,0);document.body.className='pan sh';shulFit&&shulFit();on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick()});on('[data-go]',()=>f([...on1].sort().join(',')))}));if(gone())return;
    const s=new Set(q.split(','));if(s.has('one')){A.no();helped('shab');said='Hamotzi on Shabbat is said over two whole loaves, like the double portion of manna. A sliced one doesn’t count.';on1.delete('one');continue}
    const miss=['two','cover','cup','salt'].find(k=>!s.has(k));if(miss){A.no();helped('shab');said={two:'Two whole challot. They remember the double portion of manna that fell on Fridays.',cover:'The challot are covered while I say Kiddush over the wine.',cup:'Kiddush is said over a cup of wine or grape juice.',salt:'Salt goes on the table, for the first piece of challah.'}[miss];continue}break}
   o.table=1;A.good(2);tick(10);await okay('The cloth, the two challot under their cover, the cup, the wine and the salt.','It looks like Shabbat already.','Good')},
  tv:async()=>{tick(20);await okay('I sit down for a minute. It turns into twenty.','','Get up')},
  books:async()=>{tick(12);await okay('I only meant to put one book back. I read three pages standing up.','','Put it back')}};
 for(;;){if(gone())return;if(left()<=0){await okay(`It’s ${clock(LIGHTF)}. The sun is nearly down.`,'Whatever isn’t done stays as it is.','Go to the candles');if(gone())return;break}
  room(at,'',spots(at)+(at==='bed'?me(430,742,430):''),1);
  const need=Object.entries(JOBSF).filter(([j,v])=>v[4]&&!o[j]).length;
  q=await und(`${ROOMF[at]}. ${left()} minutes until candles.`,need?'I drag to look round, and tap things.':'Everything is ready.',[...Object.keys(ROOMF).filter(k=>k!==at).map(k=>['r_'+k,ROOMF[k]]),['light','The candles',need?0:1]]);if(gone())return;
  if(q.startsWith('r_')){at=q.slice(2);A.step&&A.step();tick(1);continue}
  if(q==='light'){if(need&&left()>4){q=await pickOne('There’s still time, and not everything is done.','',[['go','Light now'],['stay','Not yet']]);if(gone())return;if(q==='stay')continue}break}
  if(does[q]){await does[q]();if(gone())return}}

 /* ---- the candles: light, cover my eyes, bracha, look. Peninei Halacha, Shabbat 4 ---- */
 const candles=(lit)=>`<rect width="1200" height="800" fill="#141a45" opacity="${lit?.34:.2}"/>${lit?'<circle class="gl7" cx="612" cy="300" r="250" fill="#ffc75e" opacity=".5"/>':''}<g transform="translate(612 470)">${[-46,46].map(x=>`<image href="${IMG.cand}" x="${x-11}" y="-150" width="22" height="118"/>${lit?`<image href="${IMG.flame}" x="${x-13}" y="-196" width="26" height="56"/>`:''}<path d="M${x-22} -32h44l-8 18h-28z" fill="#d9c58a" stroke="#6b5326" stroke-width="3"/>`).join('')}</g>`;
 S.t=Math.max(S.t,LIGHTF-18);await next(()=>{room('living','',candles(0));Z=[612,400,520];shulFit()});if(gone())return;
 /* a woman lights, covers her eyes and then says the bracha, because the bracha is how she takes Shabbat on. A single man says the bracha first, as with every mitzvah (Shabbat 4:4) */
 if(W){await until('shab','Two candles, on the table where we’ll eat. What do I do first?','',[['bracha','Say the bracha'],['light','Light the candles'],['eyes','Cover my eyes']],'light',{bracha:'Saying the bracha is how I take Shabbat on. After it I couldn’t strike a match. So I light first.',eyes:'There’s nothing to see yet. I light first.'});if(gone())return;
  room('living','',candles(1));Z=[612,400,520];shulFit();A.tone(660,.5,.05);A.tone(880,.6,.04,.12);
  await until('shab','Both are burning. And now?','',[['bracha','Say the bracha'],['eyes','Cover my eyes']],'eyes',{bracha:'A bracha comes before I enjoy the thing it’s for. So I cover my eyes, say it, and only then look at the lights.'});if(gone())return;
  $('#lids').className='';await wait(rewinding()?0:700);if(gone())return;cap('','');await sayIt('nerot');if(gone())return;
  q=await pickOne('Many people stay like this for a moment, and ask for something.','',[['fam','For the people I love'],['peace','For a quiet heart'],['thanks','I only say thank you']]);if(gone())return;o.asked=q;
  $('#lids').className='open';A.good(4);await okay('I take my hands away, and there they are.','Shabbat has come in.','Shabbat shalom');if(gone())return}
 else{await until('shab','I live alone, so the candles are mine to light. Two of them, on the table where we’ll eat. What do I do first?','',[['bracha','Say the bracha'],['light','Light the candles'],['eyes','Cover my eyes']],'bracha',{light:'For me it’s like every other mitzvah. The bracha comes first, and then I light.',eyes:'For me it’s like every other mitzvah. I say the bracha, and then I light.'});if(gone())return;
  await sayIt('nerot');if(gone())return;room('living','',candles(1));Z=[612,400,520];shulFit();A.tone(660,.5,.05);A.tone(880,.6,.04,.12);
  q=await pickOne('Both are burning. Many people stand for a moment, and ask for something.','',[['fam','For the people I love'],['peace','For a quiet heart'],['thanks','I only say thank you']]);if(gone())return;o.asked=q;
  A.good(4);await okay('The room looks different by their light.','Shabbat has come in.','Shabbat shalom');if(gone())return}
 if(!o.door)o.pock=['tissue','coins'];
 const onMe=o.pock.includes('phone');
 if(!o.phone){await okay(`My phone is still ${onMe?'in my pocket':'lying out'}. It’s too late to put it away now.`,onMe?'I don’t play with it, and it isn’t coming out of the house.':'I leave it where it is, and I don’t touch it.','Leave it');if(gone())return}

 /* ---- Friday night davening ---- */
 o.shul=W?await pickOne('Shul begins soon. Where shall I welcome Shabbat?','',[['shul','In shul, with everyone'],['home','At home, beside my candles']]):'shul';if(gone())return;
 /* at the front door: my key, and anything I left in a pocket */
 if(o.shul==='shul'&&(!o.door||o.pock.length)){await next(()=>{S.t=LIGHTF+15;atDoor('<g id="blt"></g>','_n')});if(gone())return;
  if(o.pock.length){await until('shab',`At the front door my hand finds ${inPocket(o.pock)} in my pocket.`,'There’s no eruv. What now?',[['take','Take it, it’s small'],['hand','Hold it in my hand'],['home','Leave it at home']],'home',{take:'However small it is, in my pocket it’s carried. It stays at home.',hand:'In my hand it’s carried just the same. It stays at home.'});if(gone())return;o.found=o.pock;o.pock=[]}
  if(!o.door){await shabKey(gone,'I haven’t made my Shabbat belt yet.');if(gone())return}}
 LS.set('shab_door_'+S.who,{left:o.pock,found:o.found||[],belt:o.door||o.shul==='shul'?1:0});
 if(o.shul==='shul'){await next(()=>{S.t=LIGHTF+25;shulView(1)});if(gone())return;
  await okay('The shul is lit up, and everyone is singing. It doesn’t sound like a weekday.','We sing six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.','Sing with them');if(gone())return}
 else{await next(()=>{S.t=LIGHTF+25;room('living','_n',candles(1));Z=[612,400,520];shulFit()});if(gone())return;
  await okay('I open my siddur beside the candles.','Six psalms, and then Lecha Dodi, to welcome Shabbat like a bride.','Sing it quietly');if(gone())return}
 await until('shab','The last verse begins: “Bo’i veshalom.” Come in peace.','What do I do?',[['sit','Sit down'],['turn','Turn round to face the door'],['on','Carry on as I am']],'turn',{sit:'We’re welcoming somebody in. I stand, and turn to the door.',on:'She’s coming in behind us. I turn to the door to welcome her.'});if(gone())return;
 A.cloth();await okay('I turn to the door, and bow as she comes in.','Then I turn back. In the Amidah tonight I ask for nothing. Shabbat is already enough.','Go on');if(gone())return;
 if(o.shul==='shul'){q=await pickOne(`After davening, ${W?'the woman beside me':'the man beside me'} holds out a hand.`,'',[['ss','“Shabbat shalom!”'],['gs','“Good Shabbos!”']]);if(gone())return;
  await okay(q==='ss'?'“Shabbat shalom! Are you new here? Come and say hello at the kiddush tomorrow.”':'“Good Shabbos! Are you new here? Come and say hello at the kiddush tomorrow.”','','I’d like that');if(gone())return}

 /* ---- the table: Shalom Aleichem, Kiddush, washing, Hamotzi. Peninei Halacha, Shabbat 6 and 7 ---- */
 const table=(x='')=>{room('living','_n',candles(1)+me(455,744,410)+(()=>{const k=W?'noa1':'ez1',[w,h]=META[k],H=420;return pic(k,760-H*w/h/2,744-H,H*w/h,H)})()+x);Z=[612,470,640];shulFit()};
 await next(()=>{S.t=LIGHTF+80;table()});if(gone())return;
 if(!o.table){await okay(`${pal} is here, and the table is bare.`,`“Never mind,” ${W?'she':'he'} says. “Give me the cloth.” We lay it together.`,'Thank you');if(gone())return}
 await okay(`${pal}: “Shabbat shalom! It smells wonderful in here.”`,'We sing Shalom Aleichem, to the angels who walked us home.','Sing');if(gone())return;
 /* the cup is filled to the top: I hold, and let go when it's full */
 q=await kept(()=>new Promise(f=>{const m=run;let lv=0,dn=0,tm=0,tries=0;const draw=t=>{const e=$('#panel .cupf');if(e)e.style.height=Math.min(100,lv*100)+'%';const s=$('#panel .und');if(t&&s)s.innerHTML=t},stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(lv>=.93){A.good(2);f('full')}else{tries++;A.no();helped('shab');draw('The cup for Kiddush is filled right up.<small>I hold a little longer.</small>')}};
  panel(`<p class="und" role="status">I pour the wine for Kiddush.<small>I hold the button, and let go when the cup is full.</small></p><div class="cupw" aria-hidden="true"><i class="cupf"></i></div><button class="btn" data-pr>Pour</button>`,0);document.body.className='pan sh';shulFit&&shulFit();
  const b=$('#panel [data-pr]'),go=e=>{e.preventDefault();if(tm)return;dn=1;A.on();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);lv=Math.min(1,lv+.022);draw();if(lv>=1)stop()},40)};
  b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));if(gone())return;
 await until('shab','The cup is full. The challot are on the table. Before I begin:','',[['un','Uncover the challot, so we can see them'],['cov','Leave them covered'],['cut','Cut the challah first']],'cov',{un:'The challot stay covered while I say Kiddush over the wine, so that they aren’t passed over.',cut:'Kiddush comes first. Until I’ve said it, I don’t eat or drink.'});if(gone())return;
 cap('','');await sayIt('kiddush');if(gone())return;A.good(3);
 await okay(`${pal}: “Amen.”`,`I drink most of the cup, and pour some for ${hs}.`,'L’chaim');if(gone())return;
 /* washing for bread: twice on the right, then twice on the left */
 q=await kept(()=>new Promise(f=>{let n=0;panel(`<p class="und" role="status">We wash for bread.<small id="wsf">Which hand, and how many times?</small></p><div class="two"><button class="btn alt" data-hd="L">Left hand</button><button class="btn alt" data-hd="R">Right hand</button></div>`,0);document.body.className='pan sh';shulFit&&shulFit();
  on('[data-hd]',b=>{const h=b.dataset.hd;if(h!==(n<2?'R':'L')){A.no();helped('shab');$('#wsf').textContent=n?'I finish the right hand, and then do the left.':'I start with the right hand.';return}A.noise&&A.noise(900,.25,.1,0,.6);n++;$('#wsf').textContent=['','Once on the right.','Twice on the right. Now the left.','Once on the left.',''][n];if(n===4){A.good(2);f('ok')}})}));if(gone())return;
 await okay('Al netilat yadayim. I dry my hands.','From now until I’ve tasted the bread, I don’t talk.','Go back to the table');if(gone())return;
 await until('shab','I take the cover off. For Hamotzi tonight, I hold:','',[['one','The nicer of the two'],['two','Both challot together'],['half','Half of one']],'two',{one:'On Shabbat it’s two whole loaves, held together, for the double portion of manna.',half:'They must be whole. On Shabbat it’s two whole loaves, held together.'});if(gone())return;
 await sayIt('hamotzi');if(gone())return;
 await okay('I cut the lower one tonight. Tomorrow at lunch it will be the upper one.','','Go on');if(gone())return;
 /* salt on it, or dipped in it: both are right (Berakhot 3:5) */
 {let c='I cut a piece for each of us. The salt is on the table. Before we eat:',s='';
  for(;;){q=await pickOne(c,s,[['on','Sprinkle salt on it'],['dip','Dip it in salt'],['honey','Dip it in honey'],['plain','Eat it as it is']]);if(gone())return;if(q==='on'||q==='dip')break;A.no();helped('shab');s='';
   c=q==='honey'?'Honey is for Rosh Hashanah. The rest of the year it’s salt.':'Our challah has salt in it, so I could. Many take care to add a little, to have this first piece at its best.'}}
 await okay(q==='on'?'I sprinkle a little salt on each piece.':'I dip each piece in the salt.','Salt stays on the table, as salt went on every offering in the Temple. My table is like an altar, and my food gives me strength to serve Hashem.','Eat');if(gone())return;
 A.good(4);
 /* ---- the meal, and what I left undone ---- */
 q=await und(`${pal}: “This is so good. What was the best thing in your week?”`,'',[['here','“This. Sitting down.”'],['learn','“Something I learnt.”'],['you','“You tell me yours first.”']]);if(gone())return;
 await okay({here:`${pal}: “I know. All week I’m running, and then the candles are lit and there’s nowhere to run to.”`,learn:`${pal}: “Tell me. That’s what a Shabbat table is for.” So I do, and ${W?'she':'he'} asks me a question I can’t answer yet.`,you:`${pal}: “My gran phoned, only to hear my voice.” ${W?'She':'He'} smiles at the candles.`}[q],'','Fetch the salad');if(gone())return;
 /* a fridge whose light wasn't seen to may not be opened or closed on Shabbat (Shabbat 17:9) */
 if(!o.fridge){await until('shab','My hand is on the fridge door. I never switched off the little light inside, and opening the door would switch it on.','What now?',[['open','Open it quickly'],['shut','Leave it shut'],['peek','Open it only a crack']],'shut',{open:'Quickly or slowly, the light comes on because I opened the door. It stays shut.',peek:'The light comes on as soon as the door moves. It stays shut.'});if(gone())return;
  await okay(`The salad stays in the fridge until tomorrow night. ${pal}: “There’s challah, and there’s soup on the hot plate. We’ll manage.”`,'Next Friday the little light is the first thing I see to.','Carry on');if(gone())return}
 else{await okay('I open the fridge. It stays dark inside, and I find the salad by feel.','That was three minutes on Friday afternoon.','Carry it in');if(gone())return}
 if(!o.phone){await okay(onMe?'Something buzzes by the door, where my phone is.':'Something buzzes on the shelf. We both look at it.',`${pal}: “It can wait until tomorrow night.” It buzzes twice more, and stops.`,'Let it wait');if(gone())return}
 if(!o.paper){await okay('In the bathroom, the paper is still on its roll.','I can’t tear it along its holes on Shabbat. There’s a box of tissues in the cupboard, and I use those.','Next week I’ll remember');if(gone())return}
 await okay('We sing, and bentch, with the extra paragraph for Shabbat.',`${pal} helps me carry the plates in. Nobody is in a hurry.`,'Walk '+hs+' to the door');if(gone())return;
 await next(()=>{S.t=LIGHTF+230;room('living','_n',candles(1)+me(455,744,410));Z=[612,470,640];shulFit()});if(gone())return;
 const got=['fridge','paper','phone','table','shower','clothes','door'].filter(k=>o[k]&&(k!=='door'||!(o.found||o.pock).length)).length;
 yearEnd('Friday night',[`Before Shabbat I saw to ${got} of the seven things at home.`,W?'I lit the candles, covered my eyes and said the bracha.':'I said the bracha and lit the candles.',`I made Kiddush, washed, and said Hamotzi over two challot with ${pal}.`,'The candles are still burning.'],'Live this Friday again',()=>openYear(S.who,'shab'))})()}
