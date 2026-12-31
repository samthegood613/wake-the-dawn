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
function wander(w){LS.pr=true;['save5','msgs_'+w,'fund_'+w].forEach(k=>LS.set(k,null));
 atHome(w,2,{chat:{mom:0,pal:0,friend:0,shul:1,shop:0,work:0},wan:1,kel:1,dv:1,shop:1,work:1,mz:1},1900,()=>{S.t=840;shelf3();save();place(true);cap('I have a free afternoon.','I can stay at home, or go out of the front door.')})}
/* the roads on the map, from the corner in the middle to each place */
const CORNER='M402 400',WAY={home:'C370 384 330 384 292 386',shul:'C430 376 470 372 510 376C570 384 640 386 694 392',shops:'C436 440 436 520 428 610C432 680 474 740 456 800C440 850 380 868 268 872',mik:'C436 440 436 520 428 610C436 700 486 750 490 800C510 856 590 868 680 876'},
 SPOT={home:[110,130,320,240,'Home'],shul:[530,140,330,240,'The shul'],shops:[70,670,360,190,'The shops'],mik:[510,680,340,180,'The mikveh']};
const townCar=(x,y,f)=>`<g id="tcar" transform="translate(${x} ${y})"><ellipse cy="20" rx="34" ry="7" fill="#1b173355"/><g id="tcf" transform="scale(${f} 1)">${pic('car2_f',-38,-32,76,57)}</g></g>`;
function townRide(a,b,gone){const mk=k=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',CORNER+WAY[k]);return e},pa=mk(a),pb=mk(b),la=pa.getTotalLength(),lb=pb.getTotalLength(),L=la+lb,T=Math.max(2200,L*3.6),
  at=d=>d<la?pa.getPointAtLength(la-d):pb.getPointAtLength(d-la);motor(T/1000);
 return new Promise(f=>{let t0=0;const go=t=>{const c=$('#tcar');if(gone()||!c)return f();t0=t0||t;const p=Math.min(1,(t-t0)/T),e=p<.5?2*p*p:1-2*(1-p)*(1-p),q=at(e*L),n=at(Math.min(L,e*L+6));c.setAttribute('transform',`translate(${q.x} ${q.y})`);if(Math.abs(n.x-q.x)>1)$('#tcf').setAttribute('transform',`scale(${n.x<q.x?-1:1} 1)`);p<1?requestAnimationFrame(go):f()};requestAnimationFrame(go)})}
async function town(){const my=++run,gone=()=>my!==run;let here='home',c='Where shall I go?';busy=true;cap('');await mezuzah();$('#fade').style.opacity=1;await wait(450);if(gone())return;$('#fade').style.opacity=0;
 const end={home:[292,386],shul:[694,392],shops:[268,872],mik:[680,876]};
 for(;;){const open=['home','shul','shops',...(jud().cup===1?['mik']:[])].filter(k=>k!==here);
  view('town',450,townCar(...end[here],1)+open.map(k=>TP(k,...SPOT[k])).join(''));$('#clk').textContent=clock();lookAt(450,500,800);
  const q=await pickOne(c,here==='home'&&jud().cup===1?'My new cup still needs the mikveh.':'',open.map(k=>[k,SPOT[k][4]]));if(gone())return;
  $$('#shul .tp').forEach(e=>e.remove());$('#panel').innerHTML='';cap('');await townRide(here,q,gone);if(gone())return;here=q;S.t+=10;A.door();$('#fade').style.opacity=1;await wait(400);if(gone())return;$('#fade').style.opacity=0;
  if(q==='home')break;
  if(q==='shul')await atShulNow(gone);
  if(q==='shops')await whichShop(gone);
  if(q==='mik')await cupMikveh(gone);
  if(gone())return;S.t+=20;save();c='Where next?'}
 indoors(['It’s good to be home.','Home again.'][S.t%2])}
/* ----- in shul: the same quiet visit, and what I've given ----- */
async function atShulNow(gone){await visit(gone)}
async function mySiddur(gone){const n=M()?'gm0':'gw3',[w,h]=META[n],x=M()?742:282;view('shul3',512,`<clipPath id="pw6"><rect width="1024" height="1128"/></clipPath><g clip-path="url(#pw6)">${pic(n,x-330*w/h/2,930,330*w/h,330)}</g>`);lookAt(M()?700:324,1120,560);const g=jud().sid;await pickOne(`${M()?'A man':'A woman'} I don’t know is davening from the siddur I gave.`,`Inside the cover it says “${GIFT[g]}.”`,[['ok','Leave them to daven',1]])}
/* ----- the shops ----- */
async function whichShop(gone){view('town',450,'');lookAt(255,770,420);const q=await pickOne('Which shop?','',[['jud','The Judaica shop'],['food','The supermarket']]);if(gone())return;
 if(q==='food'){await myShop(gone);if(!gone())cap('')}else await judaica(gone)}
const GIFT={gran:'In honour of my Gran',noa:'For Noa’s new home',you:'For whoever needs it today'};
async function judaica(gone){const J={teh:['A Tehillim',[118,470,330],TP('teh',36,430,180,130,'The Tehillim')],sid:['A siddur',[118,330,330],TP('sid',36,310,180,110,'The siddurim')],cup:['A Kiddush cup',[700,535,330],TP('cup',620,480,270,110,'The Kiddush cups')]};let c='The shop smells of old books and candle wax.',s='What would I like to look at?',bye=0;
 while(!bye){const o=jud(),L=Object.keys(J).filter(k=>o[k]==null);view('jshop',450,L.map(k=>J[k][2]).join(''));lookAt(450,560,900);
  if(!L.length){await pickOne('I’ve found everything I wanted.','',[['go','Say goodbye',1]]);return}
  const q=await pickOne(c,s,[...L.map(k=>[k,J[k][0]]),['go','That’s all for today']]);if(gone())return;if(q==='go')return;s='';lookAt(...J[q][1]);A.tick();
  if(q==='teh'){const a=await pickOne('A small red Tehillim. King David’s words, a hundred and fifty chapters.','',[['y','For my own shelf'],['n','Put it back']]);if(gone())return;if(a==='y'){judSet({teh:1});shelf3();A.good(3);c='“Start with fifty-seven,” says the lady at the counter.'}else c='Not today.'}
  if(q==='sid'){const a=await pickOne('A new siddur. Shul never has enough of them.','What shall I write inside the cover?',[...Object.entries(GIFT),['n','Put it back']]);if(gone())return;if(a!=='n'){judSet({sid:a});A.good(3);c='She’ll send it round to the shul this afternoon.'}else c='Not today.'}
  if(q==='cup'){let a,t='A silver cup, for Kiddush on Friday night.',x='';const done=[];while((a=await pickOne(t,x,[['y','Take it home'],...(done.length?[]:[['ask','Is it ready to use?']]),['n','Put it back']]))==='ask'){if(gone())return;done.push(1);t='“It’s metal, and it’s for drinking,” she says. “So it goes to the mikveh first.”';x='Shulchan Aruch, Yoreh De’ah 120'}if(gone())return;
   if(a==='y'){judSet({cup:1});A.good(3);c=done.length?'It’s wrapped, and ready for the mikveh.':'“Remember the mikveh before you use it,” she says.'}else c='Not today.'}}}
/* ----- one silver cup in the mikveh ----- */
async function cupMikveh(gone){let off=0,br=0,c='What do I do first?';const[w,h]=META.jcup,H=230,W=H*w/h;
 const draw=()=>{view('mikveh',400,`<g id="it" class="tp" data-g="lab">${pic('jcup',120,1250-H,W,H)}${off?'':`<g transform="translate(${120+W/2} ${1250-H*.68}) rotate(-8)"><rect x="-34" y="-17" width="68" height="34" rx="4" fill="#fff8e6" stroke="#4a2c14" stroke-width="3"/><path d="M-22 -4h44M-22 6h28" stroke="#4a2c14" stroke-width="3"/></g>`}</g><g id="dp"></g>`)};draw();
 for(;;){const q=await pickOne(c,'',[...(off?[]:[['lab','Take off the price']]),...(br?[]:[['br','Say the bracha']]),['dip','Dip the cup']]);if(gone())return;
  if(q==='lab'){off=1;A.cloth();draw();c='Now the water can touch every part.';continue}
  if(!off){A.no();c='The price is still stuck on. The water has to touch every part.';continue}
  if(q==='br'){await sayIt('tevilah');if(gone())return;br=1;c='Now I dip it, straight away.';continue}
  if(!br){A.no();c='I say the bracha just before I dip it.';continue}break}
 $('#it').innerHTML='';$('#panel').innerHTML='';cap('All the way under, inside and out.');put('dp',`<defs><clipPath id="wc1"><path d="M60 700L425 640L760 930L570 985L590 1160L235 1270Z"/></clipPath></defs><g clip-path="url(#wc1)"><g class="sink">${pic('jcup',330,880,W,H)}</g></g><g class="rip">${[60,110,160].map(r=>`<ellipse cx="380" cy="975" rx="${r}" ry="${r*.42}" fill="none" stroke="#eafcff" stroke-width="3"/>`).join('')}</g>`);A.plunge();await wait(2900);if(gone())return;
 judSet({cup:2});A.good(4);view('mikveh',400,pic('jcup',560,1010-H,W,H));await pickOne('My cup is ready for Kiddush.','',[['ok','Dry it and wrap it up',1]])}
/* whose afternoon? */
function whoWanders(){$('#whoq').textContent='Whose free afternoon?';$('#who').className='who two6 ww6';$('#who').innerHTML=['m','w'].map(k=>`<button data-ww="${k}"><img src="${IMG[k+'_stand']}" alt="" style="height:min(300px,32vh)"><i class="pl6 nx6"><b>${namedW(k)}</b></i></button>`).join('')+'<button class="btn alt" data-bk>Back</button>';
 $$('#who [data-ww]').forEach(b=>b.onclick=()=>{A.on();A.tick();wander(b.dataset.ww)});$('#who [data-bk]').onclick=()=>{A.tick();title()}}
