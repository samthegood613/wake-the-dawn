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
async function mySiddur(gone){const n=M()?'gm0':'gw3',[w,h]=META[n],x=M()?800:262;view('shul3',512,`<clipPath id="pw6"><rect width="1024" height="1128"/></clipPath><g clip-path="url(#pw6)">${pic(n,x-245*w/h/2,1015,245*w/h,245)}</g>`);lookAt(M()?720:304,1110,400);const g=jud().sid;await pickOne(`${M()?'A man':'A woman'} I don’t know is davening from the siddur I gave.`,`Inside the cover it says “${GIFT[g]}.”`,[['ok','Leave them to daven',1]])}
/* ----- the shops ----- */
async function whichShop(gone){box7(900,1350,pic('town',0,0,900,1350)+`<g transform="translate(188 690) scale(.58)">${sign(0,0,'Judaica',1)}</g><g transform="translate(338 690) scale(.58)">${sign(0,0,'Supermarket',1)}</g>`+TP('jud',116,668,136,182,'The Judaica shop')+TP('food',256,668,146,182,'The supermarket'),[104,656,312,212],1);const q=await pickOne('Which shop?','',[]);if(gone())return;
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
 /* close up, the cream one is one thick candle with one wick, and the other two are plaited, with a wick for each strand */
 plait9=(h,a,b)=>{const n=Math.round((h-14)/11);return`<path d="M-5 -${h-12}V-${h+5}M6 -${h-12}V-${h+5}" stroke="#4a3a2a" stroke-width="2.5" stroke-linecap="round"/>`+[...Array(n)].map((_,i)=>`<ellipse cx="${i%2?4.5:-4.5}" cy="${-10-i*11}" rx="10.5" ry="14" transform="rotate(${i%2?-34:34} ${i%2?5:-5} ${-10-i*11})" fill="${i%2?a:b}" stroke="#3a2417" stroke-width="2"/>`).join('')},
 JCOUNTER=`<g>${[290,352,414].map(x=>`<ellipse cx="${x+4}" cy="1071" rx="21" ry="5" fill="#0004"/>`).join('')}
  <g transform="translate(290 1070)"><path d="M0 -138V-152" stroke="#4a3a2a" stroke-width="3" stroke-linecap="round"/><path d="M-13 0V-134Q0 -144 13 -134V0Q0 5 -13 0Z" fill="#f3e6c0" stroke="#3a2417" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 -130V-4" stroke="#d9c48c" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(352 1070)">${plait9(122,'#4472b8','#86ade2')}</g><g transform="translate(414 1070)">${plait9(136,'#c23a3a','#e88378')}</g>
  ${[590,662,730].map((x,i)=>`<ellipse cx="${x+4}" cy="1071" rx="${[30,36,26][i]}" ry="6" fill="#0004"/>`).join('')}
  <g transform="translate(590 1070)" stroke="#4a4f58" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="M-20 0Q-20 -8 -7 -10V-26H7V-10Q20 -8 20 0Z" fill="#c3c9d2"/><path d="M-19 -26H19V-68H-19Z" fill="#dfe4ea"/><path d="M-23 -68H23L0 -106Z" fill="#c9cfd8"/><path d="M0 -106V-126M0 -125L15 -120L0 -114" fill="#dfe4ea"/><path d="M-11 -32V-50Q-7 -58 -3 -50V-32ZM3 -32V-50Q7 -58 11 -50V-32Z" fill="#6f7782"/><path d="M-13 -72L0 -94L13 -72" fill="none" stroke-width="1.5"/></g>
  <g transform="translate(662 1070)" stroke="#3a2414" stroke-width="2.5" stroke-linejoin="round"><path d="M-30 0V-34H30V0Z" fill="#a4713f"/><path d="M-33 -34H33L27 -50H-27Z" fill="#bd8850"/><g fill="none" stroke="#5d3a1c" stroke-width="2.2"><circle cy="-17" r="9"/><path d="M0 -26V-8M-9 -17H9M-25 -6Q-14 -17 -25 -28M25 -6Q14 -17 25 -28"/></g><rect x="-5" y="-40" width="10" height="10" rx="2" fill="#d9b45a"/></g>
  <g transform="translate(730 1070)" stroke="#4a5a66" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 -4Q-22 0 -14 0H14Q22 0 20 -4V-44Q20 -52 13 -54H-13Q-20 -52 -20 -44Z" fill="#d9eef4" fill-opacity=".62"/><path d="M-13 -54H13V-70H-13Z" fill="#c69a62" stroke="#4a2c14"/><path d="M-12 -42V-10" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g>`;
/* the counter, close up: I tap the one I want */
/* spice: the silver tower and the others are put aside, and three open bowls stand there instead */
const atCounter=(L,spice)=>{const x=(L[0][1]+L[2][1])/2;box7(900,1350,pic('jshop',0,0,900,1350)+(spice?SPICE3(L):JCOUNTER)+L.map(([k,x0,h,n])=>TP(k,x0-31,1076-Math.max(h,76),62,Math.max(h,76)+8,n)).join(''),[x-118,908,236,178],1)};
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
   atCounter([['one',290,150,'The thick cream one'],['blue',352,120,'The blue plaited one'],['red',414,135,'The red plaited one']]);
   for(;;){a=await pickOne(t,x,[['n','Put them back']]);if(gone())return;if(a!=='one')break;A.no();t='That one has a single wick. For Havdalah the flame is a torch, so the candle has at least two wicks plaited together.';x=''}
   if(a!=='n'){judSet({hav:a});if(need||!LS.pr)LS.set('need_hav_'+S.who,null);A.good(3);c=`The ${a} one is wrapped in tissue paper. “It’ll last you a year,” she says.`}else c='Not today.'}
  else if(q==='bes'){atCounter([['tower',590,126,'The little silver tower'],['wood',662,60,'The carved wooden box'],['jar',730,70,'The plain glass jar']]);a=await pickOne('Spice boxes, for Havdalah. Which do I like?','',[['n','Put them back']]);if(gone())return;
   if(a==='n'){c='Not today.';continue}atCounter([['clove',590,62,'Cloves'],['cinn',662,62,'Cinnamon bark'],['mix',730,62,'A little of everything']],1);const f=await pickOne('“And what will you put in it?” she asks.','Cloves, cinnamon, or a little of everything. The bracha is the same.',[]);if(gone())return;
   judSet({bes:a,spice:f});A.good(3);c={clove:'She fills it with cloves.',cinn:'She fills it with cinnamon bark.',mix:'She fills it with cloves, cinnamon and dried orange peel.'}[f]}}}
/* ----- one silver cup in the mikveh ----- */
async function cupMikveh(gone){let off=0,br=0,c='What do I do first?';const[w,h]=META.jcup,H=230,W=H*w/h;
 const draw=()=>{view('mikveh',400,TP('dip',250,820,380,230,'The water, to dip the cup')+`<g id="it"${off?'':' class="tp" data-g="lab" tabindex="0" role="button" aria-label="The price label on my cup"'}>${pic('jcup',120,1250-H,W,H)}${off?'':`<g transform="translate(${120+W/2} ${1250-H*.68}) rotate(-8)"><rect x="-34" y="-17" width="68" height="34" rx="4" fill="#fff8e6" stroke="#4a2c14" stroke-width="3"/><path d="M-22 -4h44M-22 6h28" stroke="#4a2c14" stroke-width="3"/></g><circle cx="${120+W/2}" cy="${1250-H*.3}" r="9" fill="#fff" stroke="#ffffff66" stroke-width="8"/>`}</g><g id="dp"></g>`)};draw();
 for(;;){const q=await pickOne(c,'',br?[]:[['br','Say the bracha']]);if(gone())return;
  if(q==='lab'){off=1;A.cloth();draw();c='Now the water can touch every part.';continue}
  if(!off){A.no();c='The price is still stuck on. The water has to touch every part.';continue}
  if(q==='br'){await sayIt('tevilah1');if(gone())return;br=1;c='Now I dip it, straight away.';continue}
  if(!br){A.no();c='I say the bracha just before I dip it.';continue}break}
 $('#it').innerHTML='';$$('#shul .tp').forEach(e=>e.remove());$('#panel').innerHTML='';cap('All the way under, inside and out.');put('dp',`<defs><clipPath id="wc1"><path d="M60 700L425 640L760 930L570 985L590 1160L235 1270Z"/></clipPath></defs><g clip-path="url(#wc1)"><g class="sink">${pic('jcup',330,880,W,H)}</g></g><g class="rip">${[60,110,160].map(r=>`<ellipse cx="380" cy="975" rx="${r}" ry="${r*.42}" fill="none" stroke="#eafcff" stroke-width="3"/>`).join('')}</g>`);A.plunge();await wait(2900);if(gone())return;
 judSet({cup:2});A.good(4);view('mikveh',400,pic('jcup',560,1010-H,W,H));await pickOne('My cup is ready for Kiddush.','',[['ok','Dry it and wrap it up',1]])}
/* whose afternoon, and which? On Shabbat and Yom Tov I go for a walk (lost-property.js) */
function whoWanders(){$('#whoq').textContent='Whose free afternoon?';$('#who').className='who two6 ww6';let day='wk';$('#who').innerHTML=`<div class="dayr" role="group" aria-label="Which afternoon">${[['wk','In the week'],['shab','Shabbat'],['yt','Yom Tov']].map(([k,n])=>`<button data-wd="${k}" aria-pressed="${k==='wk'}">${n}</button>`).join('')}</div>`+['m','w'].map(k=>`<button data-w="${k}" data-ww="${k}"><img src="${IMG[k+'_stand']}" alt=""><i class="pl6 nx6"><b>${namedW(k)}</b></i></button>`).join('')+'<button class="btn alt" data-bk>Back</button>';
 $$('#who [data-ww]').forEach(b=>b.onclick=()=>{A.on();A.tick();day==='wk'?wander(b.dataset.ww):lostWalk(b.dataset.ww,day)});$$('#who [data-wd]').forEach(b=>b.onclick=()=>{A.on();A.tick();day=b.dataset.wd;$$('#who [data-wd]').forEach(e=>e.setAttribute('aria-pressed',e===b))});$('#who [data-bk]').onclick=()=>{A.tick();title()}}

const SPICE3=L=>`<path d="M540 1000H784V1084H540Z" fill="#8a5a36"/>`+L.map(([k,x])=>{const dots=(c,n)=>[...Array(n)].map((_,i)=>`<circle cx="${x-18+i*7%38}" cy="${1040-i*5%11}" r="4" fill="${c}" stroke="#2a1408" stroke-width="1"/>`).join(''),bark=(c,n)=>[...Array(n)].map((_,i)=>`<path d="M${x-17+i*9} ${1040-i%2*5}l13 -9" stroke="#3a2417" stroke-width="8" stroke-linecap="round"/><path d="M${x-17+i*9} ${1040-i%2*5}l13 -9" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('');return`<ellipse cx="${x}" cy="1072" rx="26" ry="5" fill="#2a1408" opacity=".3"/>${k==='clove'?dots('#5a3424',12):k==='cinn'?bark('#a8622e',4):bark('#a8622e',2)+dots('#5a3424',5)+`<path d="M${x+2} 1036q8 -12 18 -2z" fill="#e0872c" stroke="#3a2417" stroke-width="1.5"/>`}<path d="M${x-28} 1042H${x+28}Q${x+24} 1072 ${x} 1072Q${x-24} 1072 ${x-28} 1042Z" fill="#f4f1ea" stroke="#3a2417" stroke-width="2.4"/>`}).join('');
