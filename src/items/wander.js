/* ===== WANDER: a free afternoon =====
   Sam: "The main thing to keep wander honest is that 90% of what you do is still religious… buying food with a hechsher, saying brachot when I eat at home,
   learning at home and at shul… The Judaica store and I can buy books to take home… Or things to donate to the shul."
   I start in my flat. The front door opens onto a map of the neighbourhood. What I buy comes home with me, or stays in shul.
   It has the same save as practice (LS.pr), so it never changes the story. This is the first half: the flat, the map, shul, the shops and the mikveh */
const jud=()=>LS.get('jud_'+S.who,{}),judSet=o=>LS.set('jud_'+S.who,{...jud(),...o});
/* the verses are from Tehillim 57:9, 121:1-2 and 34:13-15 (Sefaria, Tanach with Nikkud) */
BOOKS.push({id:'teh',n:'Tehillim',he:'תהילים',c:'#7a2f35',l:[
 {id:'dawn',t:'I will wake the dawn',src:'57:9',p:[{he:'עוּרָה כְבוֹדִי, עוּרָה הַנֵּבֶל וְכִנּוֹר, אָעִירָה שָּׁחַר',en:'Wake up, my soul. Wake up, harp and lyre. I will wake the dawn.'},{t:['King David wrote this while he was hiding in a cave.','Other people are woken by the dawn. He got up first.']}]},
 {id:'hills',t:'When I need help',src:'121:1-2',p:[{he:'אֶשָּׂא עֵינַי אֶל הֶהָרִים, מֵאַיִן יָבֹא עֶזְרִי. עֶזְרִי מֵעִם ה׳, עֹשֵׂה שָׁמַיִם וָאָרֶץ',en:'I lift up my eyes to the mountains. Where will my help come from? My help comes from Hashem, who makes heaven and earth.'}]},
 {id:'peace',t:'Who wants a good life?',src:'34:13-15',p:[{he:'נְצֹר לְשׁוֹנְךָ מֵרָע… סוּר מֵרָע וַעֲשֵׂה טוֹב, בַּקֵּשׁ שָׁלוֹם וְרָדְפֵהוּ',en:'Keep your tongue from evil. Turn away from evil and do good. Look for peace, and run after it.'}]}]});
/* the top shelf has room for it once it's mine */
const shelf3=()=>{SHELVES[0]=jud().teh?['chumash','teh','avot']:['chumash','avot']};SHELF.push(['teh','red']);
function wander(w){LS.pr=true;LS.ch=null;['save5','msgs_'+w,'fund_'+w,'lost'].forEach(k=>LS.set(k,null));
 atHome(w,2,{chat:{mom:0,pal:0,friend:0,shul:1,shop:0,work:0},wan:1,kel:1,dv:1,shop:1,work:1,mz:1},1900,()=>{S.t=840;shelf3();save();place(true);cap('I have a free afternoon.','I can stay at home, or go out of the front door.')})}
/* the middle of each painted road. The town's roads branch like a tree, from the bend by my building (the top) */
const LANE={h:'M350 386L292 386',s:'M350 386C400 384 420 366 462 370C520 378 560 392 694 392',t:'M350 386C380 396 386 440 414 470C444 510 420 560 428 600C432 625 430 630 432 642C436 700 488 750 482 800C478 840 470 860 455 866',p:'M455 866C420 874 330 872 268 872',m:'M455 866C510 862 590 878 680 876'},
 WAY={home:'h',shul:'s',shops:'tp',mik:'tm'},END={home:[292,386],shul:[694,392],shops:[268,872],mik:[680,876]},
 /* what I tap (the first four numbers), then where the sign stands */
 SPOT={home:[120,140,320,220,'Home',292,318,'Home'],shul:[530,140,330,220,'The shul',694,318,'Shul'],shops:[70,670,360,185,'The shops',245,802,'Shops'],mik:[510,680,340,180,'The mikveh',680,802,'Mikveh']};
const townCar=(x,y)=>`<g id="tcar" transform="translate(${x} ${y})" pointer-events="none"><ellipse cy="20" rx="40" ry="8" fill="#1b173355"/><g id="tcf">${biking()?onBike(0,24,64):pic('car2_f',-46,-44,92,69)}</g></g>`;
/* back down the roads I don't share with where I'm going, then out along the new ones */
function townRide(a,b,gone){let i=0;const x=WAY[a],y=WAY[b];while(x[i]&&x[i]===y[i])i++;
 const legs=[...[...x.slice(i)].reverse().map(k=>[k,1]),...[...y.slice(i)].map(k=>[k,0])].map(([k,back])=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',LANE[k]);return[e,e.getTotalLength(),back]}),
  L=legs.reduce((n,q)=>n+q[1],0),T=Math.max(2200,L*3.6),at=d=>{for(let j=0;;j++){const[e,l,back]=legs[j];if(d<=l||j===legs.length-1){const v=Math.min(d,l);return e.getPointAtLength(back?l-v:v)}d-=l}};motor(T/1000);
 const ride=lostRide(b,q=>at(q*L),T);
 return new Promise(f=>{let t0=0;const go=t=>{const c=$('#tcar');if(gone()||!c)return ride&&ride.end(),f();t0=t0||t;const p=Math.min(1,Math.max(0,ride?ride.time(Math.max(0,t-t0)):t-t0)/T),e=p<.5?2*p*p:1-2*(1-p)*(1-p),q=at(e*L),n=at(Math.min(L,e*L+6));c.setAttribute('transform',`translate(${q.x} ${q.y})`);if(Math.abs(n.x-q.x)>1)$('#tcf').setAttribute('transform',`scale(${n.x<q.x?-1:1} 1)`);p<1?requestAnimationFrame(go):(ride&&ride.end(),f())};requestAnimationFrame(go)})}
/* the whole town, between the words and the button */
function townFit(){Z=[0];shulFit=()=>{sides();const sv=$('#shul svg'),c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90,
  s=vw>vh?(b-t)/760:Math.max(vw/900,Math.min((b-t)/740,vw/770)),y=Math.min((t+b)/2-520*s,Math.max(0,t-150*s),b-915*s);sv.style.cssText=`width:${900*s}px;height:${1350*s}px;left:${(vw-900*s)/2}px;top:${y}px`};shulFit()}
async function town(){const my=++run,gone=()=>my!==run;let here='home',c='Where shall I go?',s=null;busy=true;cap('');await mezuzah();$('#fade').style.opacity=1;await wait(450);if(gone())return;$('#fade').style.opacity=0;
 for(;;){const cup=jud().cup,open=k=>k!=='mik'||cup===1,can=k=>open(k)&&(k!==here||k==='home');
  view('town',450,Object.entries(SPOT).map(([k,q])=>sign(q[5],q[6],q[7],open(k))).join('')+townCar(...END[here])
   +Object.entries(SPOT).map(([k,q])=>{const z=TP(k,...q.slice(0,5));return can(k)?z:z.replace(/<circle[^>]*>/,'')}).join(''));$('#clk').textContent=clock();townFit();
  byCar=false;const q0=pickOne(c,s??(lostU().st==='bag'?'I have something to put up on the board at shul.':cup===1?'My new cup still needs the mikveh.':canRide()?'I can tap a place to go there.':'I can tap a place to drive there.'),[['home',here==='home'?'Go back inside':biking()?'Ride home':'Drive home']]);rideRow(()=>{$('#tcar').outerHTML=townCar(...END[here]);if(here!=='home')$('#panel [data-v=home]').textContent=biking()?'Ride home':'Drive home'});const q=await q0;if(gone())return;
  if(!can(q)){A.no();s='';c=open(q)?'I’m here already.':cup===2?'My cup has been to the mikveh. Nothing else needs it today.':'I’ve nothing to take to the mikveh just now.';continue}
  $$('#shul .tp').forEach(e=>e.remove());$('#panel').innerHTML='';cap('');if(q!==here)await townRide(here,q,gone);if(gone())return;here=q;S.t+=10;A.door();$('#fade').style.opacity=1;await wait(400);if(gone())return;$('#fade').style.opacity=0;
  if(q==='home')break;
  if(q==='shul')await atShulNow(gone);
  if(q==='shops')await whichShop(gone);
  if(q==='mik')await cupMikveh(gone);
  if(gone())return;S.t+=20;save();c='Where next?';s=null}
 indoors('Home again.')}
/* ----- in shul: the same quiet visit, and what I've given ----- */
async function atShulNow(gone){await visit(gone)}
async function mySiddur(gone){const n=M()?'gm0':'gw3',[w,h]=META[n],x=M()?742:282;view('shul3',512,`<clipPath id="pw6"><rect width="1024" height="1128"/></clipPath><g clip-path="url(#pw6)">${pic(n,x-330*w/h/2,930,330*w/h,330)}</g>`);lookAt(M()?700:324,1120,560);const g=jud().sid;await pickOne(`${M()?'A man':'A woman'} I don’t know is davening from the siddur I gave.`,`Inside the cover it says “${GIFT[g]}.”`,[['ok','Leave them to daven',1]])}
/* ----- the shops ----- */
async function whichShop(gone){view('town',450,'');lookAt(255,770,420);const q=await pickOne('Which shop?','',[['jud','The Judaica shop'],['food','The supermarket']]);if(gone())return;
 if(q==='food'){await myShop(gone);if(!gone())cap('')}else await judaica(gone)}
const GIFT={gran:'In honour of my Gran',noa:'For Noa’s new home',you:'For whoever needs it today'};
/* Sam, 31 December: "I'd like to be able to explore the shop and see lots of things and they're being more interacted with, rather than being given
   this menu." So there is no list. Everything on the shelves and the counter can be tapped, looked at, and some of it taken home.
   need: what I came for. I can't leave without it. The Havdalah things on the counter are drawn here until Painter's come (queue 10j).
   Peninei Halacha, Shabbat 8:5 (one bracha for every spice, for Ashkenazim) and 8:6 (a Havdalah candle has at least two wicks) */
const JSHOP={teh:['The Tehillim',[36,430,180,130],[118,470,330]],sid:['The siddurim',[36,310,180,110],[118,330,330]],cup:['The Kiddush cups',[625,485,265,105],[700,535,330]],
  wash:['The washing cups',[612,240,290,95],[750,290,330]],sticks:['The candlesticks',[622,350,96,125],[670,410,300]],ner:['The boxes of candles',[728,360,165,115],[800,415,300]],
  tal:['The tallit',[618,598,272,82],[750,640,330]],chan:['The Chanukah candles',[636,676,125,110],[700,730,300]],drei:['The dreidel',[786,704,66,92],[815,750,260]],
  jew:['The glass case',[180,650,165,195],[262,745,330]],hav:['The Havdalah candles',[250,900,230,190],[365,1000,380]],bes:['The spice boxes',[540,930,230,160],[655,1010,380]]},
 JCOUNTER=`<g>${[0,1,2].map(i=>`<g transform="translate(${290+i*62} 1070)"><path d="M-9 0V-${[150,120,135][i]}M9 0V-${[150,120,135][i]}" stroke="${['#e8d9a8','#7fa3d6','#d98a8a'][i]}" stroke-width="${i?9:16}" stroke-linecap="round"/>${i?`<path d="M-9 -10L9 -34M-9 -50L9 -74M-9 -90L9 -114" stroke="#fff8" stroke-width="3"/>`:''}<ellipse cx="0" cy="2" rx="22" ry="6" fill="#0003"/></g>`).join('')}
  <g transform="translate(590 1070)"><rect x="-26" y="-70" width="52" height="70" rx="5" fill="#c9ced6" stroke="#6b7078" stroke-width="3"/><path d="M-26 -70L0 -112L26 -70Z" fill="#dfe3ea" stroke="#6b7078" stroke-width="3"/><circle cx="0" cy="-120" r="6" fill="#dfe3ea" stroke="#6b7078" stroke-width="3"/></g>
  <g transform="translate(662 1070)"><rect x="-30" y="-46" width="60" height="46" rx="4" fill="#9a6b3f" stroke="#4a2c14" stroke-width="3"/><path d="M-30 -30h60" stroke="#4a2c14" stroke-width="3"/></g>
  <g transform="translate(730 1070)"><rect x="-20" y="-58" width="40" height="58" rx="8" fill="#ffffff55" stroke="#6b7078" stroke-width="3"/><rect x="-22" y="-66" width="44" height="12" rx="3" fill="#b88a4a"/></g></g>`;
async function judaica(gone,need){let c='I look round, and tap anything I’d like to see.',s='';const say=async(t,x,b)=>{const q=await pickOne(t,x||'',b||[['ok','Put it back',1]]);return q};
 for(;;){const o=jud();view('jshop',450,JCOUNTER+Object.entries(JSHOP).filter(([k])=>!(['teh','sid','cup'].includes(k)&&o[k]!=null)).map(([k,[n,z]])=>TP(k,...z,n)).join(''));need==='chan'?lookAt(690,690,400):lookAt(450,700,900);
  const q=await pickOne(c,s,[['go',need&&!o[need]?'Go home':'That’s all for today']]);if(gone())return;s='';
  if(q==='go'){if(need==='hav'&&!o.hav){c='I came for a Havdalah candle. They’re standing on the counter.';A.no();continue}if(need==='chan'&&!o.chan){c='I came for Chanukah candles. They’re the coloured ones, low down, next to the dreidel.';A.no();wrongCap();continue}return}
  if(!JSHOP[q])continue;lookAt(...JSHOP[q][2]);A.tick();let a;
  if(q==='teh'){a=await pickOne('A small red Tehillim. King David’s words, a hundred and fifty chapters.','',[['y','For my own shelf'],['n','Put it back']]);if(gone())return;if(a==='y'){judSet({teh:1});shelf3();A.good(3);c='“Start with fifty-seven,” says the lady at the counter.'}else c='Not today.'}
  else if(q==='sid'){a=await pickOne('A new siddur. Shul never has enough of them.','What shall I write inside the cover?',[...Object.entries(GIFT),['n','Put it back']]);if(gone())return;if(a!=='n'){judSet({sid:a});A.good(3);c='She’ll send it round to the shul this afternoon.'}else c='Not today.'}
  else if(q==='cup'){let t='A silver cup, for Kiddush on Friday night.',x='';const done=[];while((a=await pickOne(t,x,[['y','Take it home'],...(done.length?[]:[['ask','Is it ready to use?']]),['n','Put it back']]))==='ask'){if(gone())return;done.push(1);t='“It’s metal, and it’s for drinking,” she says. “So it goes to the mikveh first.”';x='Shulchan Aruch, Yoreh De’ah 120'}if(gone())return;
   if(a==='y'){judSet({cup:1});A.good(3);c=done.length?'It’s wrapped, and ready for the mikveh.':'“Remember the mikveh before you use it,” she says.'}else c='Not today.'}
  else if(q==='wash'){await say('Washing cups, each with two handles.','Mine is beside my bed.');if(gone())return;c='What else is here?'}
  else if(q==='sticks'){await say('Candlesticks for Shabbat.','Mine are plain, and they do the job.');if(gone())return;c='What else is here?'}
  else if(q==='ner'){a=await pickOne('Boxes of Shabbat candles. They burn for about three hours.','',[['y','Take a box'],['n','Put it back']]);if(gone())return;if(a==='y'){judSet({ner:(o.ner||0)+1});A.good(2);c='That’s the next few months of Fridays.'}else c='I have enough for now.'}
  else if(q==='tal'){await say('A tallit, white with black stripes, rolled up like a scroll.',M()?'In our shul a man starts wearing one when he marries.':'In our shul a man starts wearing one when he marries.');if(gone())return;c='What else is here?'}
  else if(q==='chan'){a=await pickOne('Chanukah candles, forty-four to a box. That’s every night, with a shamash for each.','',[['y','Take a box'],['n','Put it back']]);if(gone())return;if(a==='y'){judSet({chan:1});A.good(2);c='What else is here?'}else c=need==='chan'?'I need them for tonight.':'Nearer the time.'}
  else if(q==='drei'){const L=[['נ','Nun'],['ג','Gimmel'],['ה','Hei'],['ש','Shin']];let t='A wooden dreidel, with a letter on each side.',x='';
   while((a=await pickOne(t,x,[['spin','Spin it',1],...(jud().drei?[]:[['y','Take it home']]),['n','Put it back']]))==='spin'){if(gone())return;const[h,n]=L[Math.random()*4|0];A.tone(520,.5,.05);A.tone(660,.5,.05,.15);t=`It wobbles, and falls on ${n}. ${h}`;x='Together the four letters stand for “A great miracle happened there.”'}if(gone())return;if(a==='y'){judSet({drei:1});A.good(2)}c='What else is here?'}
  else if(q==='jew'){await say('Under the glass: a silver Magen David on a chain, and a tiny chai.','“Bar and bat mitzvah presents, mostly,” says the lady at the counter.');if(gone())return;c='What else is here?'}
  else if(q==='hav'){let t='Three kinds of candle stand on the counter. Which is for Havdalah?',x='';
   for(;;){a=await pickOne(t,x,[['one','The thick cream one'],['blue','The blue plaited one'],['red','The red plaited one'],['n','Put them back']]);if(gone())return;if(a!=='one')break;A.no();t='That one has a single wick. For Havdalah the flame is a torch, so the candle has at least two wicks plaited together.';x=''}
   if(a!=='n'){judSet({hav:a});LS.set('need_hav_'+S.who,null);A.good(3);c=`The ${a} one is wrapped in tissue paper. “It’ll last you a year,” she says.`}else c='Not today.'}
  else if(q==='bes'){a=await pickOne('Spice boxes, for Havdalah. Which do I like?','',[['tower','The little silver tower'],['wood','The carved wooden box'],['jar','The plain glass jar'],['n','Put them back']]);if(gone())return;
   if(a==='n'){c='Not today.';continue}const f=await pickOne('“And what will you put in it?” she asks.','Whatever I choose, the bracha is the same.',[['clove','Cloves'],['cinn','Cinnamon bark'],['mix','A little of everything']]);if(gone())return;
   judSet({bes:a,spice:f});A.good(3);c={clove:'She fills it with cloves.',cinn:'She fills it with cinnamon bark.',mix:'She fills it with cloves, cinnamon and dried orange peel.'}[f]}}}
/* ----- one silver cup in the mikveh ----- */
async function cupMikveh(gone){let off=0,br=0,c='What do I do first?';const[w,h]=META.jcup,H=230,W=H*w/h;
 const draw=()=>{view('mikveh',400,`<g id="it" class="tp" data-g="lab">${pic('jcup',120,1250-H,W,H)}${off?'':`<g transform="translate(${120+W/2} ${1250-H*.68}) rotate(-8)"><rect x="-34" y="-17" width="68" height="34" rx="4" fill="#fff8e6" stroke="#4a2c14" stroke-width="3"/><path d="M-22 -4h44M-22 6h28" stroke="#4a2c14" stroke-width="3"/></g>`}</g><g id="dp"></g>`)};draw();
 for(;;){const q=await pickOne(c,'',[...(off?[]:[['lab','Take off the price']]),...(br?[]:[['br','Say the bracha']]),['dip','Dip the cup']]);if(gone())return;
  if(q==='lab'){off=1;A.cloth();draw();c='Now the water can touch every part.';continue}
  if(!off){A.no();c='The price is still stuck on. The water has to touch every part.';continue}
  if(q==='br'){await sayIt('tevilah1');if(gone())return;br=1;c='Now I dip it, straight away.';continue}
  if(!br){A.no();c='I say the bracha just before I dip it.';continue}break}
 $('#it').innerHTML='';$('#panel').innerHTML='';cap('All the way under, inside and out.');put('dp',`<defs><clipPath id="wc1"><path d="M60 700L425 640L760 930L570 985L590 1160L235 1270Z"/></clipPath></defs><g clip-path="url(#wc1)"><g class="sink">${pic('jcup',330,880,W,H)}</g></g><g class="rip">${[60,110,160].map(r=>`<ellipse cx="380" cy="975" rx="${r}" ry="${r*.42}" fill="none" stroke="#eafcff" stroke-width="3"/>`).join('')}</g>`);A.plunge();await wait(2900);if(gone())return;
 judSet({cup:2});A.good(4);view('mikveh',400,pic('jcup',560,1010-H,W,H));await pickOne('My cup is ready for Kiddush.','',[['ok','Dry it and wrap it up',1]])}
/* whose afternoon, and which? On Shabbat and Yom Tov I go for a walk (lost-property.js) */
function whoWanders(){$('#whoq').textContent='Whose free afternoon?';$('#who').className='who two6 ww6';let day='wk';$('#who').innerHTML=`<div class="dayr" role="group" aria-label="Which afternoon">${[['wk','In the week'],['shab','Shabbat'],['yt','Yom Tov']].map(([k,n])=>`<button data-wd="${k}" aria-pressed="${k==='wk'}">${n}</button>`).join('')}</div>`+['m','w'].map(k=>`<button data-w="${k}" data-ww="${k}"><img src="${IMG[k+'_stand']}" alt=""><i class="pl6 nx6"><b>${namedW(k)}</b></i></button>`).join('')+'<button class="btn alt" data-bk>Back</button>';
 $$('#who [data-ww]').forEach(b=>b.onclick=()=>{A.on();A.tick();day==='wk'?wander(b.dataset.ww):lostWalk(b.dataset.ww,day)});$$('#who [data-wd]').forEach(b=>b.onclick=()=>{A.on();A.tick();day=b.dataset.wd;$$('#who [data-wd]').forEach(e=>e.setAttribute('aria-pressed',e===b))});$('#who [data-bk]').onclick=()=>{A.tick();title()}}
