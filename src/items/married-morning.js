/* ===== THE FIRST MORNING, MARRIED: a tallit as well as tefillin =====
   Sam, 31 December: "After the wedding when he davens it's tallis as well as tefillin."
   Peninei Halacha, Prayer 12:9 and 12:10 (team/sources/tisha-bav-tu-bishvat.md): most Ashkenazim wear only a tallit katan before marriage and a
   tallit gadol at Shacharit after it; the tallit goes on before the tefillin; the bracha is said standing. The bracha's Hebrew is Sefaria's, Siddur
   Ashkenaz. How it is wrapped is the Ashkenazi way Sam showed:
   look at the tzitzit, hold it open behind me, the bracha, over my head, the corners over my left shoulder, and down onto my shoulders.
   Sam has ruled: Rachel gives him the tallit in the wedding chapter, and covers her hair from this morning with a hat, a sheitel or a scarf.
   Sam, after playing it: Rachel is asleep in the bed when he wakes; the tallit bag is never on the floor; he puts the tallit on in shul;
   her hair is covered in every picture; she is shorter than he is and faces him or us; the words say what we do, and every scene has one
   thing to do. Breakfast is tea, with Shehakol before it, and nothing after tea that is sipped (his ruling in tea-at-noas.js).
   "Sometimes they're in one bed and sometimes in two. It's just there in the design, not commented upon": this morning is the one bed
   (bed_m1, and bed_m1s with Rachel asleep). The two beds are cut and waiting (bed_m2) for a later married scene. */
YEAR.mar={n:'The morning after the wedding',s:'A tallit in shul, and a covered head',b:'Shulchan Aruch',src:'Orach Chaim 8 and 17',c:'#5a6a8a',own:1,p:[],go:marriedMorning};
Object.assign(SAY,{tallit:{n:'Wrapping in a tallit',he:'עטיפת טלית',en:'Standing, before I wrap it round me',ph:[B1,K1,['לְהִתְעַטֵּף בַּצִּיצִית','lehit’atef batzitzit','to wrap ourselves in tzitzit.']]},
 shehtal:{n:'Shehecheyanu',he:'שהחיינו',en:'For my new tallit',ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']]}});
/* the tallit, drawn: a white cloth with black stripes, lowered over his head and shoulders. d: how far down it has come, 0 to 1 */
const tallitOn=(x,y,H,d)=>{if(d<=0)return'';const u=H/100,st=(x0,x1,t)=>`<path d="M${x0*u} ${t*u}H${x1*u}" stroke="${{b:'#22201c',u:'#2f4f9a',w:'#d8d2bf'}[LS.get('tal','b')]||'#22201c'}" stroke-width="${1.3*u}"/>`;
 /* settled: a shawl over both shoulders, with his face clear */
 if(d>=1)return`<g transform="translate(${x} ${y-H})">${[-1,1].map(k=>`<path d="M${k*3*u} ${17*u}Q${k*10*u} ${15*u} ${k*15.5*u} ${21*u}L${k*16.5*u} ${60*u}H${k*6*u}L${k*4.5*u} ${24*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${st(k*6,k*16.4,50)}${st(k*6,k*16.4,53.5)}${[7.5,10,12.5,15].map(q=>`<path d="M${k*q*u} ${60*u}v${5*u}" stroke="#fbf8ef" stroke-width="${.7*u}"/>`).join('')}`).join('')}</g>`;
 /* coming down: over his head first, and then lower */
 const b=4+34*d;if(d>.25){/* open in front, down both sides of his face */const o=9+7*d,tc={b:'#22201c',u:'#2f4f9a',w:'#d8d2bf'}[LS.get('tal','b')]||'#22201c',sd=k=>{const X=k>0?6.6:-3.8;return`<path d="M${X*u} ${(b-4.5)*u}L${k*(o-.9)*u} ${(b-5.5)*u}" stroke="${tc}" stroke-width="${1.5*u}"/>`};return`<g transform="translate(${x} ${y-H})" stroke-linejoin="round"><path d="M${-o*u} ${b*u}C${-11*u} ${12*u} ${-10*u} ${-3.4*u} ${1.2*u} ${-3.4*u}C${11.5*u} ${-3.4*u} ${11.5*u} ${12*u} ${o*u} ${b*u}L${6.8*u} ${(b+1.4)*u}C${8.4*u} ${13*u} ${7.8*u} ${2.2*u} ${1.6*u} ${2*u}C${-5*u} ${2.2*u} ${-5*u} ${13*u} ${-4*u} ${(b+1.4)*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/>${sd(1)}${sd(-1)}<path d="M${-7*u} ${3.6*u}q${-1.6*u} ${7*u} ${-2*u} ${12*u}M${9.3*u} ${4*u}q${1*u} ${7*u} ${1.6*u} ${11*u}" fill="none" stroke="#c9c0a8" stroke-width="${.7*u}" stroke-linecap="round"/></g>`}
 return`<g transform="translate(${x} ${y-H})"><path d="M${-9*u} ${2*u}Q0 ${-4*u} ${9*u} ${2*u}L${(9+7*d)*u} ${b*u}Q0 ${(b+3)*u} ${-(9+7*d)*u} ${b*u}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/></g>`};
/* ===== RACHEL'S HAIR, COVERED =====
   Once she is married every picture of her shows the covering she chose (dawn_hair: hat, sheitel or scarf; a scarf until she has chosen).
   The covered pictures are the same size as her usual ones (tools/prep61.py), so each of her names answers with the covered one
   while a married chapter is being played, and with her own hair in every other chapter, played before or after. */
const MARRIED={mar:1},hairOn=()=>typeof S!=='undefined'&&S&&MARRIED[S.yr]?'_'+({hat:'hat',sheitel:'sheitel'}[LS.get('hair')]||'scarf'):'';
for(const k of Object.keys(IMG)){const m=/^(w_(?:stand|a[1-5]|read|tch|kis))(_[a-z])?$/.exec(k);if(!m||!IMG[m[1]+'_scarf'])continue;let own=IMG[k];
 Object.defineProperty(IMG,k,{get:()=>{const h=hairOn();return h&&IMG[m[1]+h]||own},set:v=>{own=v},enumerable:true,configurable:true})}
/* the tallit on its way: over my head, and all four corners over my left shoulder. Peninei Halacha 21, 1:5 (ph.yhb.org.il/21-01-05): after the bracha
   he wraps his head and the top of his body, with all the tzitziyot over his left shoulder, for as long as it takes to walk four amot, and then
   wears it in the usual way, two in front and two behind. 1:7: it is good to separate the threads before the bracha */
const talC=()=>({b:'#22201c',u:'#2f4f9a',w:'#d8d2bf'}[LS.get('tal','b')]||'#22201c'),
 /* gathered round: it covers his head, his mouth and chin, and the corners hang behind his left shoulder */
 tallitAcross=(x,y,H)=>{const u=H/100,P=(...a)=>a.map(v=>(v*u).toFixed(1)).join(' ');return tallitOn(x,y,H,.56)+`<g transform="translate(${x} ${y-H})" stroke="#3a3530" stroke-width="${.6*u}" stroke-linejoin="round"><path d="M${P(13,14)}Q${P(18,12,20,17)}L${P(21.5,42)}H${15*u}L${P(14.5,24)}Z" fill="#fbf8ef"/>${[15.6,17.2,18.8,20.4].map((q,i)=>`<path d="M${P(q,42)}q${P(i%2?.8:-.8,3,0,6)}" fill="none" stroke="#fbf8ef" stroke-width="${.9*u}"/>`).join('')}<path d="M${P(-12.5,12.5)}Q${P(1.5,14.5,14,10)}L${P(19,21)}Q${P(6,41,-15,37)}Z" fill="#fbf8ef"/><path d="M${P(-14.4,32)}Q${P(5,36,17.4,18)}M${P(-14.2,29)}Q${P(4,33,16.4,15.6)}" fill="none" stroke="${talC()}" stroke-width="${1.2*u}"/><path d="M${P(-11,18)}Q${P(2,21,13,15)}" fill="none" stroke="#c9c0a8" stroke-width="${.7*u}"/></g>`},
 /* held open behind him, before the bracha */
 tallitOpen=(x,y,H)=>{const u=H/100,P=(...a)=>a.map(v=>(v*u).toFixed(1)).join(' ');return`<g transform="translate(${x} ${y-H})" stroke-linejoin="round" stroke-linecap="round"><path d="M${P(-35,20)}Q${P(-18,23,0,17)}Q${P(18,23,35,20)}L${P(33,76)}Q${P(0,80,-33,76)}Z" fill="#fbf8ef" stroke="#3a3530" stroke-width="${.6*u}"/><g fill="none" stroke="${talC()}">${[-1,1].map(k=>`<path d="M${P(k*29,21)}L${P(k*27.4,76.6)}" stroke-width="${2.6*u}"/><path d="M${P(k*25.4,21.3)}L${P(k*24,77)}M${P(k*32.4,20.6)}L${P(k*30.6,76.3)}" stroke-width="${u}"/>`).join('')}</g><g fill="none" stroke="#fffdf4" stroke-width="${.9*u}">${[-1,1].map(k=>[20.5,75.5].map(t=>[0,1,2].map(i=>`<path d="M${P(k*(t<50?34.5:32.5),t)}q${P(k*(1+i),4,k*(.6+i*1.2),8)}"/>`).join('')).join('')).join('')}</g></g>`};
/* the chapter's row is written in two-doors.js, which is read after this page */
function marriedMorning(a){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',cloth=tallitOn,hair=()=>({hat:'hat',sheitel:'sheitel'}[LS.get('hair')]||'scarf');let q;
 a=await pickUp('mar','I stopped halfway through the morning.',a,3);if(gone())return;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},linger=ms=>wait(rewinding()?0:ms),
  tap=(c,s='')=>{const p=pickOne(c,s,[]);if(shulFit)shulFit();return p},spots=(...l)=>put('mmt',l.map(q=>TP(...q)).join('')),
  /* a person standing with the feet at x,y. Turned round when the other one is on that side. Rachel is drawn at nine tenths of Daniel's height:
     the two paintings are the same height, and her head is painted larger than his, so at his height she looks the bigger of the two */
  fig=(k,x,y,H,turn,src)=>{const[w,h]=META[k],W1=H*w/h;return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/><g${turn?` transform="translate(${2*x} 0) scale(-1 1)"`:''}><image href="${src||IMG[k]}" x="${x-W1/2}" y="${y-H}" width="${W1}" height="${H}"/></g>`},R=.9,
  bag=(x,y,w)=>pic('o_tallit',x,y,w,w*.746),
  /* him in his tallit: the painting if the stripes are black, and the drawn one if Rachel chose blue or white */
  inTallit=(x,y,H)=>LS.get('tal','b')==='b'?fig('m_tal',x,y,H*470/440):fig('m_stand',x,y,H)+cloth(x,y,H,1),
  /* her own hair, before she has covered it: the pictures answer with a covering in this chapter */
  own=k=>{MARRIED.mar=0;const u=IMG[k];MARRIED.mar=1;return u},
  /* the bedroom. For Daniel: Rachel asleep, and the bag on the bench (0) or in my hand (1). For Rachel: Daniel about to go (0), me alone (1), me dressed (2) */
  BH=n=>tallAt('bed_m1',n,600,1095,1),held=x=>`<g data-cm="4.5">${bag(x,650,157)}</g>`,
  bedroom=v=>{easel(1300,1300,650,`<image href="${IMG[W?'bed_m1':'bed_m1s']}" width="1300" height="1300"/>${W?(v===2?fig('w_stand',860,1095,BH('w_stand'),0,own('w_stand')):fig('w_pstand',v?860:430,1095,BH('w_pstand')))+(v?'':fig('m_stand',830,1095,BH('m_stand'),1)+held(654)):fig('m_stand',340,1095,BH('m_stand'))+(v?held(381):thingAt('bed_m1','o_tallit',190,838)+TP('bag',108,728,170,130,'My tallit bag'))}<g id="mmt"></g>`);if(W)aimW(v?980:640,v?730:680,620,900,'#f0ddc4','#c99a68');else aimW(480,730,720,900,'#f0ddc4','#c99a68')},
  /* shul on a weekday morning: I stand in the aisle behind the last row, facing us */
  MX=757,MY=1508,MH=470,inShul=x=>{S.t=425;shulView(0,'wd');$('#you').remove();$('#shul [data-lv]').dataset.b=1524;$('#shul svg').insertAdjacentHTML('beforeend',`<g id="me8">${x}</g><g id="mmt"></g>`);aimW(MX,1275,440,500)},
  /* the shelf in front of my seat, for what my hands do */
  wood=`<path d="M-900 560H1800V2200H-900z" fill="#a5703f" stroke="#3a2417" stroke-width="6"/><path d="M-900 590H1800" stroke="#c9955c" stroke-width="10"/><path d="M-900 1010H1800" stroke="#6d4526" stroke-width="8"/><path d="M-200 700q300 -14 620 4t700 -6M-300 900q400 14 800 -2t700 8" stroke="#8d5c31" stroke-width="5" fill="none"/>`,
  shelf=x=>`<g style="filter:blur(7px)">${pic('shul3',-560,-1480,1640,2460)}</g>${wood}${x||''}`,
  sh=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${w*.055}" fill="#2a1508" opacity=".32"/>`,
  label=(x,y,t)=>tagW(x,y,t,30),
  /* ---- breakfast is tea. I make it for both of us: a tea bag and hot water in each cup ---- */
  TX=[430,750],cups=(st,mine)=>TX.map((x,i)=>sh(x,758,150)+pic('tea_cup'+st[i],x-105,758-166,210,166*(META['tea_cup'+st[i]][1]/META['tea_cup'+st[i]][0])*210/166)).join(''),
  cup=(x,s)=>{const[w,h]=META['tea_cup'+s],H=200*h/w;return sh(x-26,750,120)+pic('tea_cup'+s,x-100,s===1?775-H-8:770-H,200,H)},
  kettle=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="88" ry="12" fill="#2a1508" opacity=".34"/><g stroke="#3a2417" stroke-width="5" stroke-linejoin="round"><path d="M${x-52} ${y-112}L${x-116} ${y-142}L${x-66} ${y-66}z" fill="#b8c3c9"/><path d="M${x+44} ${y-140}Q${x+124} ${y-146} ${x+108} ${y-38}" fill="none" stroke-width="17"/><path d="M${x+44} ${y-140}Q${x+124} ${y-146} ${x+108} ${y-38}" fill="none" stroke="#33404a" stroke-width="9"/><path d="M${x-56} ${y-150}H${x+56}L${x+80} ${y-6}Q${x} ${y+8} ${x-80} ${y-6}z" fill="#cfd8dc"/><path d="M${x-58} ${y-150}Q${x} ${y-186} ${x+58} ${y-150}z" fill="#8fa0a8"/><circle cx="${x}" cy="${y-176}" r="10" fill="#33404a"/><path d="M${x-40} ${y-130}L${x-50} ${y-30}" stroke="#f4f8f9" stroke-width="10" stroke-linecap="round"/></g><path d="M${x-112} ${y-160}q-10 -14 2 -28t0 -28" fill="none" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>`,
  KH=n=>tallAt('kit',n,600,800,1),people=b=>roomPic('kit','')+fig('w_stand',440,800,KH('w_stand'))+fig('m_stand',745,800,KH('m_stand'),1)+(b?`<g data-cm="2.9">${bag(706,500,101)}</g>`:''),table=`<path d="M-1200 640H2400V2400H-1200z" fill="#b98352" stroke="#3a2417" stroke-width="6"/><path d="M-1200 662H2400" stroke="#dcaa74" stroke-width="10"/><path d="M-200 860q500 16 900 -4t800 6M-200 980q400 -14 900 4t800 -4" stroke="#a06d3f" stroke-width="5" fill="none"/>`,
  atTable=(x='',b)=>{S.t=490;easel(1200,1060,600,people(b)+table+`<g data-cm="13">${x}</g>`+'<g id="mmt"></g>');aimW(600,690,660,660,'#e8d2ae','#b98352')},
  tea=async c=>{const st=[0,0];
   await byHand({W:1200,H:1060,box:[240,330,720,690],bg:'#b98352',say:c,sub:'A tea bag and hot water in each cup.',back:()=>people()+table+`<g data-cm="13">${TX.map((x,i)=>cup(x,st[i])).join('')}</g>`+label(TX[0],780,W?'Mine':'Rachel’s')+label(TX[1],780,W?'Daniel’s':'Mine'),
    things:()=>[{k:'tin',x:275,y:850,w:200,h:170,name:'Tea bags',art:`<g data-cm="13">${nearAt(13,'tea_tin',372,1014)}</g>`},{k:'kettle',x:700,y:800,w:240,h:216,name:'The kettle',art:kettle(820,1026)}],
    places:k=>Object.fromEntries(TX.map((x,i)=>['c'+i,[x-110,590,220,190,(i?W:!W)?(W?'Daniel’s cup':'Rachel’s cup'):'My cup']]).filter((_,i)=>k==='tin'?st[i]===0||st[i]===1:st[i]===0||st[i]===5)),
    drop:(k,p,ui)=>{const i=+p[1];if(k==='tin'){A.leaf();st[i]=st[i]===1?2:5}else{A.pour();st[i]=st[i]===5?2:1}ui.say('','');if(st[0]===2&&st[1]===2){ui.busy=1;ui.wait(1100).then(()=>ui.done('tea'))}return true}});if(gone())return;
   const mine=W?0:1,draw=s=>atTable(TX.map((x,i)=>cup(x,i===mine?s:2)).join(''));draw(2);
   await until('mar','We sit down together.','Which bracha do I say before I drink?',shuffle([['shehakol','Shehakol'],['haetz','Borei Pri Ha’etz'],['hamotzi','Hamotzi']]),'shehakol',{haetz:'That one is for fruit that grows on trees.',hamotzi:'Hamotzi is for bread.'});if(gone())return;
   cap('');await sayIt('shehakol');if(gone())return;
   for(let i=0;i<3;i++){const tx=W?['Daniel: “Our first breakfast.”','The tea is still hot.']:['Rachel: “Our first breakfast.”','The tea is still hot.'];draw(i<2?2:4);spots(['cup',TX[mine]-110,590,220,190,'My cup']);await tap(i?tx[i-1]:'I drink it while it’s hot.',i?'':'Tap my cup.');if(gone())return;A.tone(300-i*30,.16,.05,0,'sine',220);A.noise(1700,.14,.05,.02,.9)}
   draw(0);await okay('I sipped my tea slowly, so nothing more is said for it.','','Go on')};
 S.t=405;S.L=S.Ls=1;NO=0;await next(()=>bedroom(0));if(gone())return;
 if(!W){
  /* ---- Daniel: the bag from the bench, the tallit in shul, tea at home ---- */
  await tap('Rachel is asleep. My tallit bag is on the bench by the window.','Now that I’m married, I wear a tallit as well as tefillin.');if(gone())return;A.cloth();bedroom(1);cap('');await linger(1000);if(gone())return;
  await next(()=>{S.t=425});if(gone())return;
  const two=(l,t)=>[l?sh(260,800,300)+pic('o_tallit',110,596,290,216):'',t?sh(650,800,280)+pic('o_tefillin',510,604,272,203):''];
  await byHand({W:900,H:900,bg:'#a5703f',box:[40,330,820,560],say:'I’ve come to shul with my tallit and my tefillin. Which goes on first?',sub:'Tap the bag.',back:()=>shelf(),
   things:()=>[{k:'tal',x:110,y:590,w:290,h:220,name:'The blue bag, with my tallit',art:two(1,0)[0]+label(255,826,'Tallit'),tap:ui=>{A.cloth();ui.done('tal')}},{k:'tef',x:510,y:590,w:272,h:220,name:'The red bag, with my tefillin',art:two(0,1)[1]+label(646,826,'Tefillin'),tap:ui=>{helped('mar');ui.say('The tallit comes first, and the tefillin after it. We go up in holiness, and tefillin are the holier of the two.','',1)}}]});if(gone())return;
  /* the four corners */
  const col={b:'#22201c',u:'#2f4f9a',w:'#d3ccb8'}[LS.get('tal','b')],CO=[[150,520],[750,520],[150,800],[750,800]],ok4=new Set(),
   thr=(x,y,d,ok)=>{const s=x<450?-1:1;return`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#8d8776" stroke-width="4"/><g fill="none" stroke-linecap="round">${['#8d8776','#fffdf4'].map((c,j)=>`<g stroke="${c}" stroke-width="${j?6:10}">${ok?[0,1,2,3].map(i=>`<path d="M${x} ${y}q${s*16} 14 ${s*(26+i*13)} ${92-i*8}"/>`).join(''):`<path d="M${x} ${y}q${s*50} 14 ${s*34} 44t${-s*26} 8t${s*48} 26"/><path d="M${x} ${y}q${s*12} 46 ${s*52} 34t${-s*14} 30t${s*22} 18"/>`}</g>`).join('')}</g>`};
  await byHand({W:900,H:1000,bg:'#a5703f',box:[30,420,840,520],say:'Before the bracha I look at the tzitzit on all four corners.',sub:'I separate the threads.',
   back:()=>`<g style="filter:blur(7px)">${pic('shul3',-560,-1560,1640,2460)}</g><g transform="translate(0 -60)">${wood}</g><ellipse cx="450" cy="850" rx="330" ry="26" fill="#2a1508" opacity=".3"/><path d="M140 508Q450 492 760 508L772 812Q450 830 128 812z" fill="#fdfaf1" stroke="#3a3530" stroke-width="5"/><g fill="none" stroke="${col}"><path d="M218 506L210 818M682 506L690 818" stroke-width="20"/><path d="M250 505L243 819M650 505L657 819M192 507L183 816M708 507L717 816" stroke-width="8"/></g><path d="M330 503Q450 498 570 503L571 530Q450 525 329 530z" fill="#efe6cf" stroke="#b9b19c" stroke-width="2.5"/>`,
   things:()=>CO.map(([x,y],i)=>({k:'c'+i,x:x<450?x-110:x-20,y:y-20,w:130,h:130,dot:ok4.has(i)?0:1,name:'A corner of the tallit',art:thr(x,y,0,ok4.has(i)),tap:ui=>{if(ok4.has(i))return;ok4.add(i);A.leaf();A.tone([392,440,494,523][ok4.size-1],.3,.05);ui.say(ok4.size===4?'All four are straight.':'');ui.draw();if(ok4.size===4){ui.busy=1;ui.wait(1200).then(()=>ui.done('ok'))}}}))});if(gone())return;
  /* standing, for the bracha */
  {let c='Now the bracha.',s='Where do I say it?';for(;;){inShul(fig('m_stand',MX,MY,MH)+`<g>${foldW(MX+4,MY-218,LS.get('tal','b'),.6)}</g>`);spots(['sit',880,1180,110,120,'My seat, sitting down'],['stand',MX-60,1340,120,110,'Here, standing up']);put('mmt',$('#mmt').innerHTML+tagW(905,1310,'Sitting',22)+tagW(MX,1482,'Standing',22));q=await tap(c,s);if(gone())return;if(q==='stand')break;if(q!=='sit')continue;A.no();wrongCap();helped('mar');c='The bracha on a tallit is said standing.';s=''}}
  /* held open first, and the bracha straight before the wrapping (Chafatzei Kodesh 1:5) */
  spots(['open',MX-70,1210,150,150,'The tallit']);await tap('Standing. I hold it open behind me.','Tap the tallit.');if(gone())return;A.cloth();inShul(tallitOpen(MX,MY,MH)+fig('m_stand',MX,MY,MH));cap('');await linger(1300);if(gone())return;await sayIt('tallit');if(gone())return;
  /* wrapping: each pull with a finger, or a tap */
  const lay=x=>{inShul(fig('m_stand',MX,MY,MH)+`<g id="tl8">${x}</g>`);const sv=$('#shul svg');let y0=null;sv.style.touchAction='none';sv.onpointerdown=e=>{y0=e.clientY};sv.onpointerup=e=>{const t=$('#mmt .tp');if(y0!=null&&e.clientY-y0>28&&t)t.dispatchEvent(new MouseEvent('click',{bubbles:true}));y0=null}},
   slide=async(a,b)=>{for(let d=a;d<=b;d+=.04){if(gone()||!$('#tl8'))return;put('tl8',cloth(MX,MY,MH,Math.min(d,.99)));await linger(34)}};
  lay(cloth(MX,MY,MH,.02));spots(['head',MX-90,1010,180,160,'The tallit, over my head']);await tap('I draw it over my head.','I pull it down with my finger.');if(gone())return;spots();A.cloth();await slide(.04,.56);if(gone())return;
  spots(['left',MX+6,1085,150,160,'My left shoulder']);await tap('I gather it, and throw the corners over my left shoulder.','Tap my shoulder.');if(gone())return;spots();A.cloth();put('tl8',tallitAcross(MX,MY,MH));cap('My head and my face are wrapped. I stand like this for a moment.','');await linger(2600);if(gone())return;
  spots(['down',MX-100,1060,200,200,'The tallit, down onto my shoulders']);await tap('Then down onto my shoulders, two corners in front and two behind.','I pull it down.');if(gone())return;spots();A.cloth();await slide(.56,.98);if(gone())return;inShul(inTallit(MX,MY,MH));A.good(3);cap('“Mazal tov,” the men say, one after another.','The Rabbi straightens the tallit on my shoulders.');await linger(2600);if(gone())return;
  /* a new tallit gadol, bought or given, has Shehecheyanu like any new garment (Chafatzei Kodesh 1:6). Many say it when it is first worn (Brachot 17:6), and only the
     one who wears it says it (Brachot 17:3). Wrapping follows the bracha straight away (1:5), so Shehecheyanu waits until it is on */
  spots();await okay('It’s new, and I’m wearing it for the first time.','So I say Shehecheyanu.','Say it');if(gone())return;cap('');await sayIt('shehtal');if(gone())return;
  /* ---- tefillin, the same way as in shul on any morning, and with the book first if I haven't been through it (tefillin.js) ---- */
  const first=await kept(async()=>tf_k().shown?'0':'1');if(gone())return;await next(()=>{});if(gone())return;
  await tefillin(gone,{first:first==='1',wear:(x,y,h)=>tallitOn(x,y,h,1)});if(gone())return;
  await byHand({W:900,H:900,bg:'#a5703f',box:[40,380,820,500],say:'The chazan begins.',sub:'I open my siddur.',back:()=>shelf(),things:()=>[{k:'sid',x:330,y:560,w:240,h:240,name:'My siddur',art:sh(450,796,210)+pic('o_siddur',340,586,220,211),tap:ui=>{A.page();ui.done('ok')}}]});if(gone())return;
  await next(()=>atTable());if(gone())return;
  await tea(`I’m home. Rachel has covered her hair with a ${hair()}, and put out two cups.`);if(gone())return;
  return yearEnd('The morning after the wedding',['I put my tallit on in shul, and then my tefillin.','I said the bracha on the tallit standing, and Shehecheyanu because it’s new.','I said Shehakol before my tea.'],'Live this morning again',()=>openYear(S.who,'mar'))}
 /* ---- Rachel: my hair, Shema and the Amidah before I eat, tea when he's home ---- */
 await okay('Daniel: “I’m going to shul. I’ll be back for breakfast.”','','“See you then”');if(gone())return;A.step();bedroom(1);
 spots(['cup',1120,420,180,620,'The cupboard']);await tap('I get dressed.','My clothes are in the cupboard.');if(gone())return;A.cloth();bedroom(2);cap('');await linger(1100);if(gone())return;
 {let on1='';const stand=(x,k)=>sh(x,806,130)+`<g stroke="#3a2417" stroke-width="4" stroke-linejoin="round">${k==='hat'?`<path d="M${x-62} 800Q${x-78} 690 ${x} 672Q${x+78} 690 ${x+62} 800z" fill="#8c3b57"/><path d="M${x-66} 776Q${x} 800 ${x+66} 776V804Q${x} 824 ${x-66} 804z" fill="#a54b69"/><path d="M${x-40} 760q20 -60 30 -76M${x} 766v-88M${x+38} 760q-18 -60 -28 -76" fill="none" stroke="#6d2a42"/>`:`<path d="M${x-14} 740H${x+14}V796H${x+40}V806H${x-40}V796H${x-14}z" fill="#c99a68"/><ellipse cx="${x}" cy="690" rx="44" ry="54" fill="#e6cda6"/><path d="M${x} 618Q${x-74} 618 ${x-68} 708Q${x-64} 760 ${x-82} 778Q${x-44} 786 ${x-34} 752Q${x-46} 700 ${x-20} 664Q${x+20} 690 ${x+36} 684Q${x+46} 730 ${x+36} 756Q${x+52} 786 ${x+84} 774Q${x+62} 750 ${x+70} 704Q${x+72} 618 ${x} 618z" fill="#7a4f31"/><path d="M${x-52} 744q-8 -60 14 -96M${x+54} 744q8 -56 -6 -92" fill="none" stroke="#4f3019"/>`}</g>`,
   K={hat:[170,'A hat'],sheitel:[430,'A sheitel'],scarf:[690,'A scarf']},T={hat:'A hat, pulled down over my hair.',sheitel:'A sheitel, which is a wig. My own hair is underneath.',scarf:'A scarf, tied at the back of my neck.'};
  await next(()=>{});if(gone())return;
  q=await byHand({W:900,H:1000,bg:'#a5703f',box:[40,40,820,860],say:'I’m married now, so I cover my hair.',sub:'I try them on. Any of them is right.',
   /* what I see in the mirror */
   back:()=>`<rect x="-900" y="-900" width="2700" height="1700" fill="#ead6b8"/><path d="M-900 800H1800V2200H-900z" fill="#a5703f" stroke="#3a2417" stroke-width="6"/><path d="M-900 826H1800" stroke="#c9955c" stroke-width="10"/><clipPath id="mir"><rect x="250" y="66" width="400" height="500" rx="190"/></clipPath><rect x="232" y="48" width="436" height="536" rx="206" fill="#b27a45" stroke="#3a2417" stroke-width="6"/><g clip-path="url(#mir)"><rect x="240" y="56" width="420" height="520" fill="#dfe7e6"/><path d="M250 430L560 60H650L300 520z" fill="#fff" opacity=".35"/>${(()=>{const k=on1?'w_stand_'+on1:'w_stand',[w,h]=META[k],H=1050,X=w*H/h;return`<image href="${on1?IMG[k]:own('w_stand')}" x="${450-X*.5}" y="122" width="${X}" height="${H}"/>`})()}</g>`,
   things:()=>Object.entries(K).filter(([k])=>k!==on1).map(([k,[x,n]])=>({k,x:x-90,y:610,w:180,h:210,name:n,art:(k==='scarf'?sh(x,806,150)+pic('o_scarf',x-85,806-170*META.o_scarf[1]/META.o_scarf[0],170,170*META.o_scarf[1]/META.o_scarf[0]):stand(x,k))+tagW(x,838,n,42),tap:ui=>{on1=k;A.cloth();ui.say(T[k]);ui.draw()}})),
   bar:()=>on1?['“This one today”',ui=>ui.done(on1)]:null});if(gone())return;LS.set('hair',q)}
 {await next(()=>{S.t=425});if(gone())return;
  await byHand({W:1200,H:1060,box:[240,330,720,690],bg:'#b98352',say:'Daniel is at shul, and I’m hungry.',sub:'What do I do first?',back:()=>roomPic('kit','')+fig('w_stand',600,800,KH('w_stand'))+table,
   things:()=>[{k:'eat',x:330,y:770,w:210,h:170,name:'A plate of toast',art:sh(440,916,220)+'<g data-cm="8.4">'+pic('o_toast',335,918-210*META.o_toast[1]/META.o_toast[0],210,210*META.o_toast[1]/META.o_toast[0])+'</g>',tap:ui=>{helped('mar');ui.say('I say Shema and the Amidah first, then I sit down to eat.','',1)}},{k:'sid',x:680,y:730,w:180,h:190,name:'My siddur',art:sh(768,914,170)+`<g data-cm="8.4">${pic('o_siddur',680,744,178,171)}</g>`,tap:ui=>{A.page();ui.done('dav')}}]});if(gone())return}
 await next(()=>{S.t=430;easel(1200,800,600,roomPic('living','')+fig('w_stand',600,740,tallAt('living','w_stand',600,740,1))+'<g id="mmt"></g>');aimW(470,490,560,560,'#ecd9bd','#c99a68')});if(gone())return;
 spots(['win',230,360,150,370,'By the window']);await tap('There’s room to stand by the window.','Tap the place.');if(gone())return;A.step();easel(1200,800,600,roomPic('living','')+fig('w_back'+hairOn(),300,720,tallAt('living','w_back',300,720,1)));aimW(400,490,560,560,'#ecd9bd','#c99a68');cap('');await linger(700);if(gone())return;
 await sayIt('daven');if(gone())return;
 await next(()=>{atTable('',1)});if(gone())return;
 await tea('Daniel is home. “The Rabbi straightened the tallit on my shoulders,” he says.');if(gone())return;
 yearEnd('The morning after the wedding',[`I covered my hair with a ${q=hair()}.`,'I said Shema and the Amidah before I ate.','Daniel wore his tallit in shul.','I said Shehakol before my tea.'],'Live this morning again',()=>openYear(S.who,'mar'))})()}
