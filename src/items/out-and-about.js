/* ===== OUT AND ABOUT: the car, looking closely, the photo for the Rabbi, the yad, a visit to shul, and what's next ===== */

/* the car drives along the painted road, smaller as it goes further away */
const CAR=()=>`<g id="me" transform="translate(400 1535) scale(-1 1)">${biking()?onBike(0,30,118):pic('car2_f',-80,-62,160,121,'class="cf"')+pic('car2_b',-80,-60,160,115,'class="cb" opacity="0"')}</g>`;
function motor(t){if(biking()){bell();for(let i=.5;i<t;i+=.22)A.noise(3200,.03,.05,i,2);return}A.noise(150,t,.3,0,.8,'lowpass',210);A.tone(62,t,.05,0,'triangle',74)}
function carAt(me,q,ahead){const k=Math.max(.5,Math.min(1,.5+(q.y-700)/1500)),d=ahead?ahead.x-q.x:0;if(Math.abs(d)>1.5)me.flip=d<0?-1:1;if(ahead&&$('#me .cf')&&Math.abs(ahead.y-q.y)>1.5){const up=ahead.y<q.y;$('#me .cf').setAttribute('opacity',up?0:1);$('#me .cb').setAttribute('opacity',up?1:0)}me.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${k*(me.flip||-1)} ${k})`)}
function follow(gone,to){const rd=$('#rd'),L=rd.getTotalLength(),me=$('#me'),T=Math.max(3000,L*4.2);rd.setAttribute('opacity','.55');$('#panel').innerHTML='';Z=null;shulFit();const sv=$('#shul svg'),k=sv.clientWidth/900,tall=1600*k-innerHeight,pan=q=>{if(tall>0)sv.style.top=Math.max(-tall-90,Math.min(0,innerHeight*.5-q.y*k))+'px'};motor(T/1000);
 const ride=to&&lostRide(to,q=>rd.getPointAtLength(L*q),T);/* something may be lying by the road */
 return new Promise(f=>{const t0=performance.now(),go=t=>{const el=Math.max(0,t-t0),p=Math.min(1,(ride?ride.time(el):el)/T),e=p<.5?2*p*p:1-2*(1-p)*(1-p);pan(rd.getPointAtLength(L*e));carAt(me,rd.getPointAtLength(L*e),rd.getPointAtLength(Math.min(L,L*e+14)));p<1&&!gone()?requestAnimationFrame(go):(ride&&ride.end(),f())};requestAnimationFrame(go)})}
/* on a small phone, a place high up on the map would be under the words. Bring it into view */
function aim(tps){const m=/data-g="to".*?<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/.exec(tps);if(!m)return;const[x,y,w,h]=m.slice(1).map(Number),top=$('#shul .tp[data-g=to]').getBoundingClientRect().top;if(top<$('#cap').getBoundingClientRect().bottom+8)lookAt(x+w/2,y+h/2,640)}
/* it pulls away from the house first */
async function pullOff(gone,id='car'){const c=$('#shul #'+id);if(!c)return;$$('#shul .tp circle').forEach(e=>e.remove());id==='car'?A.door():A.cloth();cap('');$('#panel').innerHTML='';await wait(500);if(gone())return;motor(1.8);c.classList.add('off');await wait(1700)}

/* look closely: keep one part of the picture in the space between the words and the buttons */
let Z=null;
function closer(W,H,sv){const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90,[cx,cy,h]=Z,s0=vw>vh?(b-t)/h:Math.max(vw/W,Math.min((b-t)/h,3)),/* on a phone with no panel open, no plain strip is left under the picture */low=vw<vh&&!p,s=low?Math.max(s0,Math.min(s0*1.1,b/H)):s0,x=W*s<vw?(vw-W*s)/2:Math.min(0,Math.max(vw-W*s,vw/2-cx*s)),y=Math.min(W*s>vw+1?t:0,(t+b)/2-cy*s);sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${x}px;top:${Math.min(low?Math.max(y,b-H*s):y,Math.max(0,t))}px;transition:.45s ease`}
const lookAt=(...z)=>{Z=z.length?z:null;shulFit&&shulFit()};
/* Ezra's front door, from the street. open: his door stands open, and the light of his passage shows */
const ezOpen=()=>'<g stroke="#3a2417" stroke-width="2"><path d="M497 476H653V798H497z" fill="#e9c68c"/><path d="M540 560H653V798H497V760z" fill="#f3dcae" stroke="none"/><path d="M497 798L556 742H653V798z" fill="#b57c48"/><path d="M590 742V588a34 34 0 0 1 63 -10V742z" fill="#fbeccb" stroke="none"/><path d="M497 476L536 500V764L497 798z" fill="#2c7f78"/><path d="M503 498L529 513V622L503 627zM503 664L529 655V748L503 768z" fill="none" stroke="#1b5a55"/></g>',
 ezGround='<rect x="-900" y="1349" width="2700" height="900" fill="#a99e8e"/>',
 ezDoor=(inner='',open)=>view('ezdoor',450,ezGround+(open?ezOpen():'')+inner);

/* a question for the Rabbi, with a photo, sent there and then */
function askPhoto(q,img,ans){A.buzz();const send=(done,typ)=>{panel(`<div class="dev"><div class="pscr">${bar()}<div class="app th"><div class="phd">${avDot(ASKS.rabbi.av)}<b>${ASKS.rabbi.n}</b></div><div class="ms1"><small class="dy">Today</small>${done?`<p class="bub me ph1"><img src="${IMG[img]}" alt="My photo of the opening">${q}</p><div id="rp"></div>`:''}</div>${done?'':`<div class="rs"><small>My photo, ready to send</small><div class="shot"><img src="${IMG[img]}" alt="The photo I’ve just taken"><span>${q}</span></div><button data-sd>Send to my Rabbi</button></div>`}</div></div></div>`,0);document.body.className='pan sh';cap('')};
 return new Promise(f=>{send(0);on('[data-sd]',async()=>{A.tone(880,.12,.08);send(1);$('#rp').innerHTML='<p class="bub typ" aria-label="Writing"><i></i><i></i><i></i></p>';const m=$('#panel .ms1');m.scrollTop=9999;await wait(1500);if(!$('#rp'))return;$('#rp').innerHTML=`<p class="bub">${ans}</p>`;A.tone(1175,.16,.07);m.scrollTop=9999;$('#panel .dev').insertAdjacentHTML('afterend','<button class="btn alt off1" data-pd>Put the phone away</button>');on('[data-pd]',()=>{$('#panel').innerHTML='';f()})})})}

/* the Torah, open on the bimah, with a yad to move along the lines */
/* the Kohen, the Levi and the Yisrael, one after the other: each comes up the aisle and stands at the bimah. Then the Torah, close up */
async function threeUp(here){const at=$('#cong');if(!here()||!at||S.who==='w')return;let g=document.createElementNS('http://www.w3.org/2000/svg','g');at.before(g);g.id='upto';g.setAttribute('pointer-events','none');const X=[533,498,570],N=['km3l','km1l','km3l'],ease=t=>t*t*(3-2*t),up=[];
 for(let n=0;n<3;n++){A.step&&A.step();for(let t=0;t<=1.001;t+=1/18){if(!here())return g.remove();const e=ease(Math.min(1,t)),y=1235-e*186,x=533+(X[n]-533)*e;g.innerHTML=up.join('')+whoAt('shul3',N[n],x,y);await wait(rewinding()?0:45)}up.push(whoAt('shul3',N[n],X[n],1049+(n?2:0)))}
 await wait(rewinding()?0:900);g.remove()}
function yad(){$$('#shul .tpic').forEach(e=>e.remove());$('#shul').insertAdjacentHTML('beforeend',`<svg class="tpic yadp" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The Torah, open on the bimah, with a yad"><image href="${IMG.bimah}" width="1200" height="800"/><g id="yad">${pic('yad',-7,-3,...META.yad)}<rect x="-40" y="-40" width="260" height="350" fill="#0000"/></g></svg>`);
 const s=$('.yadp'),y=$('#yad');let at=[745,215],from=null;const put1=()=>y.setAttribute('transform',`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)})`),pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return[q.x,q.y]};put1();
 s.onpointerdown=e=>{const q=pt(e);s.setPointerCapture(e.pointerId);from=[q[0]-at[0],q[1]-at[1]];if(Math.abs(from[0]-90)>190||Math.abs(from[1]-130)>220)from=[0,0];s.onpointermove(e)};
 s.onpointermove=e=>{if(!from)return;const q=pt(e);at=[Math.max(330,Math.min(860,q[0]-from[0])),Math.max(170,Math.min(590,q[1]-from[1]))];put1()};
 s.onpointerup=s.onpointercancel=()=>from=null;
 y.setAttribute('tabindex','0');y.setAttribute('role','application');y.setAttribute('aria-label','The yad. Move it with the arrow keys');y.onkeydown=e=>{const d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(!d)return;e.preventDefault();at=[Math.max(330,Math.min(860,at[0]+d[0])),Math.max(170,Math.min(590,at[1]+d[1]))];put1()}}

/* the Rabbi's drasha: he quotes, and leaves it there. Rambam, Hilchot Mezuzah 6:13, Sefaria Community Translation (CC0) */
function drasha(after,pan2){view('rabbi',450,'');lookAt(450,560,800);cap('The Rabbi opens the Rambam.');pan2('<button class="btn" data-ls>Listen</button>');on('[data-ls]',()=>{A.page();lookAt(440,440,470);pan2(`<div class="page"><small>Rambam · Hilchot Mezuzah 6:13</small><h3>The mezuzah on my door</h3><p class="he">כָל זְמַן שֶׁיִּכָּנֵס וְיֵצֵא יִפְגַּע בְּיִחוּד הַשֵּׁם… וְיִזְכֹּר אַהֲבָתוֹ וְיֵעוֹר מִשְּׁנָתוֹ</p><p>“Any time they go out or come in, they will brush against the unity of the name of the Holy Blessed One and remember God’s love and wake up from their sleep.”</p></div><div class="list" style="margin:10px 0 0"><button class="btn" data-a>Go home for breakfast</button><button class="btn alt" data-lk>Look round the shul</button></div>`);LS.set('drasha_'+S.who,1);on('[data-a]',after);on('[data-lk]',()=>visit(null,after))})}

/* looking round the shul: after davening, or on a free afternoon. Sam: "It's click on the ark or don't. Select the bookshelf or don't. Select the books or don't."
   So nothing here has an order and nothing is counted. Each thing has a soft dot until it's been tapped once, and I can leave whenever I like.
   Sam: "You don't have to explain the game to people." A thing says what it is and what is done there, and no more.
   The painting of the hall has no bimah in it, so there's none to tap. after: where I go when I leave (home, after davening) */
async function visit(g0,after){const my=g0?0:++run,gone=g0||(()=>my!==run),k='shul3',seen=new Set(),m=M(),
  P={ark:['The ark','The Torah scrolls are kept in here, behind the curtain. We face the ark when we daven.',[512,850,480],[410,800,204,200]],
   lamp:['The light above the ark','This is the ner tamid, the light that always burns.',[512,700,330],[437,650,150,150]],
   mec:['The mechitza',m?'The women sit on the other side of it, and the men sit here.':'The men sit on the other side of it, and the women sit here.',[m?480:544,1130,760],[m?400:454,1010,170,440]],
   seat:['The seats',`I sit in the back row, on the ${m?'men':'women'}’s side.`,[m?800:224,1230,620],[m?640:24,1020,360,300]],
   loose:['','',[],[m?683:201,1160,140,126]]};
 let c=g0?'Nobody is davening now.':'Davening has finished.',s='';
 const said=await lostNotice(gone);if(gone())return;if(said){c=said;s=''}
 for(;;){view(k,512,Object.entries(P).map(([id,q])=>TP(id,...q[3],q[0]||'A siddur on the floor')).join(''));if(!m)$('#shul svg image').setAttribute('transform','translate(1024 0) scale(-1 1)');if(!seen.has('loose'))$('#shul .tp').insertAdjacentHTML('beforebegin',thingAt('shul3','o_siddur',m?748:276,1262));roam();
  $$('#shul .tp').forEach(e=>{const d=e.querySelector('circle');if(seen.has(e.dataset.g))d.remove();else{d.setAttribute('r',14);d.setAttribute('stroke-width',12)}});
  const g=await pickOne(c,s,[['case','The bookcase behind me'],...(g0&&jud().sid?[['sid','The siddur I gave']]:[]),['home','Leave']]);if(gone())return;c='';s='';if(g==='home')break;
  if(g==='sid'){await mySiddur(gone);if(gone())return;continue}if(g==='case'){await shulBooks(gone);if(gone())return;continue}
  if(g==='loose'){seen.add(g);await looseBooks(gone);if(gone())return;continue}
  const q=P[g];seen.add(g);$$('#shul .tp').forEach(e=>e.remove());lookAt(...q[2]);A.good(1);
  /* the ark is closed now. Tapping the curtain shows what is kept behind it; I don't open it myself */
  if(g==='ark')$('#shul svg').insertAdjacentHTML('beforeend',TP('in',448,872,128,150,'The curtain'));
  if(await pickOne(q[0]+'.',q[1],[['b','Step back',1]])==='in'){if(gone())return;view('ark',450,'');A.page();await pickOne('The Torah scrolls.','The ark is opened when the Torah is read.',[['b','Step back',1]])}if(gone())return}
 if(g0)return;if(after)return after();S.t+=15;indoors('I’m home from shul.')}
/* wide pictures can be pushed left and right with a finger */
function roam(){const sv=$('#shul svg');let x0=null,l0=0,mv=false;sv.style.touchAction='none';sv.onpointerdown=e=>{x0=e.clientX;l0=parseFloat(sv.style.left)||0;mv=false};sv.onpointermove=e=>{if(x0==null||Z)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=true;if(mv){sv.style.transition='none';sv.style.left=Math.min(0,Math.max(vw-parseFloat(sv.style.width),l0+d))+'px'}};sv.onpointerup=sv.onpointerleave=()=>x0=null;sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=false}},true)}
/* back through my own front door */
function indoors(c){run++;mode='play';document.body.className='';shut();$('#shul').style.display='none';$('#stage').style.visibility='';$('#char').style.opacity=1;S.x=2360;face=-1;busy=false;objects.s='';build();place(true);door(1,true);door(0);save();cap(c)}
async function goVisit(){if(S.pose!=='up'||busy)return;const go=async()=>{fast=false;busy=true;cap('');if(!MAPGO)await mezuzah();$('#fade').style.opacity=1;await wait(500);$('#fade').style.opacity=0;if(await drive(ROAD.shul,TP('to',70,960,260,310,'The shul'),'I’d like to see the shul.','Tap the shul.','On my way to shul.',['shul']))return;S.t+=15;save();visit()};MAPGO?go():walk(2360,go)}
/* along the middle of the painted roads: from my gate to the shul's, then on to work, up to Noa's, and past the park to the shops */
const R_SHUL='M400 1535C300 1505 238 1460 240 1415C244 1380 320 1352 385 1322',R_WORK=R_SHUL+'C460 1288 532 1250 534 1200C536 1165 505 1145 470 1122',R_PARK=R_WORK+'C425 1090 374 1045 374 990C376 935 460 905 560 862C640 828 692 800 690 765';
const ROAD={shul:R_SHUL,work:R_WORK,noa:R_PARK+'C688 748 676 735 655 724',shops:R_PARK+'C686 728 625 708 540 678C450 648 330 612 250 578C190 552 158 532 165 515C185 485 320 468 430 446'};
/* a little signboard, so I know what each place is. A place that isn't open just now has a fainter one */
const sign=(x,y,n,open,post=0)=>{const w=n.length*20+30;return`<g class="sign${open?'':' dim'}" transform="translate(${x} ${y})" opacity="${open?1:.66}" pointer-events="none">${post?`<path d="M0 20V${post}" stroke="#2b1c10" stroke-width="10" stroke-linecap="round"/>`:''}<rect x="${-w/2}" y="-25" width="${w}" height="50" rx="9" fill="#fdf6e3" stroke="#2b1c10" stroke-width="4"/><text y="12" text-anchor="middle" font-size="34" font-weight="700" fill="#2b1c10" font-family="Inter,sans-serif">${n}</text></g>`};
/* the signs on the big map. The kelim mikveh is next to the shul */
const SIGNS={shops:[430,372,'Shops',80],noa:[255,852,'Noa'],work:[720,1082,'Work'],shul:[160,1236,'Shul'],mik:[160,1294,'Mikveh'],home:[715,1238,'Home']};
const mapSigns=open=>Object.entries(SIGNS).map(([k,[x,y,n,p]])=>sign(x,y,n,open.includes(k),p)).join('');

/* the phone stays with me once I leave the bedroom, or once I've picked it up */
const carry=()=>{const f=F();if(!f.ph&&f.modeh&&S.pose==='up'&&room()!=='bed'){f.ph=1;objects();hots()}return f.ph};
const unread=()=>{const f=F(),s=f.chat||{};return(f.modeh||f.first)?['shul','friend',...(palOn()?['pal']:[]),...(S.day===2&&(!LS.pr||LS.ch==='tue'||LS.ch==='work')?['work']:[])].filter(k=>s[k]==null).length+waiting().length+(lostNew()?1:0):0};
/* Monday: Noa's message shows itself once I've washed, so there's someone to get up for. Nothing in the morning waits for it.
   Tuesday: Megan's does the same for Daniel, because her meeting is at the time of Shacharit and he answers her before he davens */
const early=()=>{const f=F(),c=f.chat||{},n=f.nx||[];return!f.asher||f.davened?'':S.day===1&&c.friend==null&&!n.includes('noa')?'noa':S.day===2&&M()&&(!LS.pr||LS.ch==='tue'||LS.ch==='work')&&c.work==null&&!n.includes('megan')?'megan':''};
/* what's next: a small note that can be followed, or put away */
function ahead(){const f=F(),up1=mode==='play'&&S.pose==='up',b=$('#phb');/* in a unit, a part that has ended at home goes straight on to the next */if(LS.un&&up1&&!busy&&tx==null&&!document.body.classList.contains('pan')&&unitDue())return unitNext();const n=unread(),c=up1&&!!carry();b.style.display=c?'':'none';const t=n?n+'':'';if(b.lastChild.textContent!==t)b.lastChild.textContent=t;b.classList.toggle('new',!!n);
 const k=up1&&!busy&&tx==null&&early()?early():up1&&!busy&&tx==null&&f.davened&&!f.siddur?f.wan?lostNext():LS.pr?'pr':open2().find(q=>!(f.nx||[]).includes(q))||lostNext():'',e=$('#nxt');if(e.k!==k){e.k=k;e.className=k?'on':'';if(k==='pr'){e.innerHTML='<button data-go1><small>Practising</small>Another chapter</button>';e.querySelector('[data-go1]').onclick=()=>{A.tick();toChapters()}}else if(k==='noa'||k==='megan'){e.innerHTML=`<button data-go1><small>${k==='noa'?'Noa</small>My mezuzot have arrived!':'Megan</small>Can we meet at 7:30?'}</button><button data-no1 aria-label="Not now">✕</button>`;if(!f.bz){f.bz=1;A.buzz()}e.querySelector('[data-go1]').onclick=()=>{A.tick();clearHint();phone(k==='noa'?'friend':'work')}}else if(k&&k[0]==='~')lostNote(e,k);else if(k)e.innerHTML=`<button data-go1><small>Next</small>${MISS[k][0]}</button><button data-no1 aria-label="Not now">✕</button>`;if(k&&k!=='pr'&&k[0]!=='~'){if(k!=='noa'&&k!=='megan')e.querySelector('[data-go1]').onclick=()=>{A.tick();mission(k)};e.querySelector('[data-no1]').onclick=()=>{A.tick();f.nx=[...(f.nx||[]),k];save();ahead();cap(k==='noa'||k==='megan'?'I’ll answer her later.':'I’ll leave it for now. It’s on my to-do list.')}}}
 if(k){const r=$('#cap').getBoundingClientRect(),y=Math.round(r.height?r.bottom+8:66);if(e.y!==y){e.y=y;e.style.top=y+'px'}}
 sayLit()}
/* Say is lit only when there is something to say here and now. A tester saw it lit in Rachel's morning with nothing to say: it stayed on from the flat all through shul, because nothing put it out once I'd left */
function sayLit(){let on=false;try{on=mode==='play'&&S.day===1&&S.pose!=null&&!document.body.classList.contains('sh')&&hintNow()[0]==='say'}catch(e){}$('#say').classList.toggle('now',on)}
setInterval(sayLit,400);
$('#phb').onclick=()=>{if(busy||tx!=null||mode!=='play'||document.body.classList.contains('pan'))return;A.on();A.buzz();clearHint();phone()};
/* a tap that just misses is meant for the nearest thing */
function nearTap(x,y,s='#hot .hs'){let b=null,d=30;$$(s).forEach(e=>{const r=e.getBoundingClientRect(),q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;b=e}});return b}

/* ----- the front door, after davening: the map, and I tap where I'm going. What belongs at home (Ezra's tea, the soup, my phone) is at home ----- */
const DM_AT={shul:['The shul',70,960,290,310],noa:['Noa’s new home',120,640,320,240],work:['Work',560,830,310,250],shops:['The shops',300,460,260,150],home:['Home',500,1330,360,140]},DM_TOP={shops:['The shops',300,340,260,130],home:['Home',500,1180,390,160]},
 dmOf=k=>k==='stir'||k==='dvar'&&S.who==='m'?'home':{mez:'noa',dvar:'noa',work:'work',lunch:'work',shop:'shops',mine:'shops',kel:'shul'}[k];
/* what takes me there, on a slip under the sign */
const DM_WHY={mez:'her mezuzot',dvar:'a dvar Torah',work:'the meeting',lunch:'lunch',shop:'food for Noa',mine:'my shopping',kel:'my new dishes'},DM_ON={shul:[160,1341],noa:[255,899],work:[720,1129],shops:[430,419],home:[715,1285]},
 slip=(k,T,x0,y0)=>T.map((t,i)=>{const w=t.length*14.5+28,[x1,y1]=DM_ON[k],x=x0||x1,y=y0||y1;return`<g transform="translate(${Math.max(70+w/2,Math.min(x,830-w/2))} ${y+i*42})" pointer-events="none"><rect x="${-w/2}" y="-20" width="${w}" height="40" rx="6" fill="#ffe9a8" stroke="#2b1c10" stroke-width="3"/><text y="9" text-anchor="middle" font-size="27" font-weight="600" fill="#2b1c10" font-family="Inter,sans-serif">${t}</text></g>`}).join('');
async function doorMap(){if(S.pose!=='up'||busy)return;const f=F(),my=++run,gone=()=>my!==run,ms=open2(),ph=unread(),notice=lostU().st==='bag'&&lostOn(),AT={};ms.forEach(k=>(AT[dmOf(k)]=AT[dmOf(k)]||[]).push(k));
 busy=true;cap('');clearHint();await mezuzah();$('#fade').style.opacity=1;await wait(rewinding()?0:450);if(gone())return;$('#fade').style.opacity=0;
 const open=['shul','home',...Object.keys(AT)],
  sub=[f.ate?'':'I haven’t had breakfast yet.',f.siddur?'My siddur isn’t back on the shelf yet.':''].filter(Boolean).join(' ');
 let c='Where shall I go?',q;
 for(;;){const NOTE={},HM=[...(ph?['home']:[]),...(AT.home||[])];ms.forEach(k=>(NOTE[dmOf(k)]=NOTE[dmOf(k)]||[]).push(k==='dvar'&&S.who==='m'?'tea with Ezra':k==='stir'?/soup/.test(MISS[k][0])?'soup for supper':MISS[k][0][0].toLowerCase()+MISS[k][0].slice(1):DM_WHY[k]));if(ph)(NOTE.home=NOTE.home||[]).unshift(ph>1?ph+' messages':'a message');if(notice)(NOTE.shul=NOTE.shul||[]).push('my notice');
  view('map',450,`<defs><clipPath id="dmb"><rect x="12" width="876" height="1588"/></clipPath><linearGradient id="dmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${EDGE.map[1]}" stop-opacity="0"/><stop offset="1" stop-color="${EDGE.map[1]}"/></linearGradient></defs>`+[[0,0,-1,1],[1800,0,-1,1],[0,3176,1,-1]].map(q=>`<g transform="translate(${q[0]?q[0]-24:q[3]<0?0:24} ${q[1]}) scale(${q[2]} ${q[3]})"><image clip-path="url(#dmb)" href="${IMG.map}" width="900" height="1600"/></g>`).join('')+`<path d="M-900 1660H1800V1760H-900z" fill="url(#dmg)"/><path d="M-900 1759H1800V2600H-900z" fill="${EDGE.map[1]}"/>`+mapSigns(AT.shul?[...open,'mik']:open)+Object.entries(NOTE).map(([k,T])=>k==='home'&&HM.length>1?T.map((t,i)=>slip(k,[t],500+(i+.5)*390/HM.length,1296+i*60)+`<circle cx="${500+(i+.5)*390/HM.length}" cy="${1420}" r="11" fill="#fff" stroke="#ffffff66" stroke-width="10"/>`).join(''):slip(k,T)).join('')+Object.entries(DM_AT).filter(([k])=>open.includes(k)).map(([k,[n,...b]])=>{const t=TP(k,...b,n);if(k==='home'&&HM.length>1){/* more than one thing at home: each has its own place along the front of the house */const w=390/HM.length;return HM.map((h,i)=>TP(h,500+i*w,1190,w,290,h==='home'?'My phone':MISS[h][0]).replace(/<circle[^>]*>/,'')).join('')}const[m,...d]=DM_TOP[k]||[];return(m?TP(k,...d,m).replace(/<circle[^>]*>/,''):'')+(AT[k]||k==='home'&&ph||k==='shul'&&notice?t:t.replace(/<circle[^>]*>/,''))}).join('')+CAR());
  const a=pickOne(c,sub,[['end','End my morning']]);Z=[0];document.body.classList.add('slim');
  shulFit=()=>{sides();const sv=$('#shul svg'),k=$('#cap').getBoundingClientRect(),p=$('#panel').getBoundingClientRect(),t=k.height?k.bottom+4:62,b=p.height?p.top-4:vh-90,y0=AT.shops?296:600,z=Math.min(vw/780,(b-t)/(1470-y0));sv.style.cssText=`width:${900*z}px;height:${1600*z}px;left:${(vw-900*z)/2}px;top:${Math.max(b-1470*z,Math.min(t-y0*z,b-1470*z))}px;overflow:visible`};shulFit();
  q=await a;document.body.classList.remove('slim');if(gone())return;if(q==='home'){if(ph){A.tick();indoors('');shulFit=null;$('#shul').innerHTML='';A.buzz();return phone()}q=(AT.home||[])[0]||'stay'}break}
 const inside=c=>{indoors(c||'');shulFit=null;$('#shul').innerHTML=''};
 if(q==='stay')return inside('There’s no hurry.'),S.day===1&&go1('There’s no hurry.');
 if(q==='end'){inside();return finish()}
 A.tick();if(q==='shul'&&!AT.shul||q==='shul'&&notice){MAPGO=1;return goVisit()}
 const k=DM_AT[q]?AT[q][0]:q,ready=k==='work'||['mez','shop','mine'].includes(k)&&knows(k==='mine'?'shop':k)||k==='dvar'&&S.who==='w'&&learnt().some(q=>DV[q]);
 /* what I pack, choose or learn first is done at home */
 if(!ready)inside();else MAPGO=1;mission(k)}
