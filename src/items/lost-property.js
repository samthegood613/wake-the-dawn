/* ===== LOST PROPERTY: hashavat aveidah =====
   Sam: "Lost property is something that shows up on the map when I'm travelling... each time the procedure is the same: you come to shul,
   you put it up on the lost property board with your phone number, you report what it was, someone gets hold of you, and you arrange
   collection or delivery... This is just about teaching that there is a mitzvah of lost property, and this is what you do."
   So the game says only this, and adds no other rules:
   - Devarim 22:1-3, "you may not ignore it" (לֹא תוּכַל לְהִתְעַלֵּם): returning it is a mitzvah, and I may not just walk past
   - Peninei Halacha, Likkutim II 4:5, "ודינה כדין אבדה שמצא, שאסור לו להשתמש בה, ועליו להכריז": I announce what I've found
   Also two finds on foot, inside the chapters where I'm already walking (shabbat-day.js and yom-tov-kitchen.js).
   Sam: "you can't carry the lost property on Shabbat but you can on Yom Tov if it's not Muktzeh." His rule is what's taught; the reasons are
   Peninei Halacha's, in Hebrew:
   - Shabbat 21:4, "אסור להוציא בשבת דברים וחפצים מרשות אחת לחברתה"; in the public street only "בתוך ד' אמותיו בלבד"
   - Moadim 6:1, on Yom Tov carrying is allowed, "הותרה גם מלאכת 'הוצאה'", for what's needed for the day, not "דבר שאין בהם צורך להנאת יום טוב"
   - Moadim 6:5, "אסרו חכמים לטלטל בשבת ויום טוב דברים שאינם ראויים לשימוש בימים אלו ואדם מַקצֶה (מפריש) אותם מדעתו" (muktzeh)
   - Shabbat 23:5, "המניח כסף על שולחן... כיוון שהניח עליו כסף שהוא מוקצה" (money is muktzeh)
   - Shabbat 22:11, "בשעת הצורך מותר להכריז על אבדה בשבת, גם אם היא מוקצה כארנק" (telling people: the walk below)
   - Shabbat 24:8, the toys that are muktzeh are the ones that play music or need a battery; a soft toy isn't among them
   - Shabbat 18:1, writing is one of the melachot, so a notice waits
   Nothing is written or pinned until the holy day is over. These finds keep nothing in dawn_lost
   And the same two on a free afternoon: lostWalk(), at the end of this file, from Wander
   One key, dawn_lost, holds {m or w: {k: the thing, st: bag, pinned, called or done, on: which road, at: when pinned, how: my reply}, last}.
   The things and the notice board are drawn here */

/* each thing is drawn round 0,0, about 150 wide. No writing and no brands */
const L_KEY=(a,c)=>`<g transform="rotate(${a})"><path d="M-7 14h14v52l-7 8-7-8v-8h-7v-9h7v-8h-5v-8h5z" fill="${c}"/><circle cy="12" r="15" fill="${c}"/><circle cy="9" r="4.5" fill="#6b5436" stroke-width="2"/></g>`;
const L_ART={
 passport:`<g transform="rotate(-10)"><rect x="-42" y="-56" width="90" height="118" rx="8" fill="#e8dfca"/><rect x="-48" y="-60" width="90" height="118" rx="8" fill="#27406e"/><path d="M-34 -60v118" fill="none" stroke="#18294a"/><g fill="none" stroke="#e3bd62" stroke-width="4"><circle cx="4" cy="-12" r="24"/><path d="M-14 -4l12-18 8 11 5-7 9 14z" fill="#e3bd62"/><path d="M-16 28h40M-8 40h24"/></g></g>`,
 toy:`<g transform="rotate(8)"><g fill="#c9bfb4"><path d="M-22-30Q-40-78-24-82Q-8-78-8-32Z"/><path d="M6-32Q12-74 34-70Q58-60 48-40Q36-44 34-56Q24-46 22-28Z"/><ellipse cx="0" cy="34" rx="34" ry="34"/><ellipse cx="-36" cy="26" rx="11" ry="22" transform="rotate(34 -36 26)"/><ellipse cx="36" cy="26" rx="11" ry="22" transform="rotate(-34 36 26)"/><ellipse cx="-24" cy="66" rx="20" ry="12"/><ellipse cx="24" cy="66" rx="20" ry="12"/><circle cy="-12" r="30"/></g><ellipse cy="40" rx="19" ry="22" fill="#f1e8dc"/><path d="M-22-36Q-28-66-22-70M22-42Q28-58 38-58" fill="none" stroke="#e59a9a" stroke-width="7"/><g fill="#2b1c10" stroke="none"><circle cx="-11" cy="-16" r="4.5"/><circle cx="11" cy="-16" r="4.5"/></g><path d="M-6-4h12l-6 7zM0 3v5M-9 12Q0 6 9 12" fill="#c9686c" stroke-width="2.5"/><path d="M-24 14Q0 28 24 14l-4 12Q0 36-20 26Z" fill="#d9574a"/></g>`,
 keys:`<g transform="translate(-12 -18)">${L_KEY(52,'#d9b45a')}${L_KEY(8,'#c3c7cc')}${L_KEY(-34,'#b98a45')}</g><g transform="translate(46 6) rotate(-20) scale(.72)"><path d="M-6 40v30M6 42v30M20 42v30M31 38v30" fill="none" stroke-width="10"/><path d="M-6 40v30M6 42v30M20 42v30M31 38v30" fill="none" stroke="#d9a24e" stroke-width="5"/><g fill="#e0ab55"><path d="M-12 34Q10 18 36 32Q40 46 24 50L-4 50Z"/><path d="M-10 36L-30-14l14-6L6 30Z"/><path d="M-30-14Q-48-10-48-20Q-46-30-30-32L-18-28Q-14-18-22-14Z"/></g><path d="M-30-32l-3-11M-22-30l2-11M36 32q12 8 8 22" fill="none"/><g fill="#8a5524" stroke="none"><circle cx="-20" cy="-4" r="4"/><circle cx="-12" cy="16" r="4.5"/><circle cx="2" cy="36" r="5"/><circle cx="18" cy="31" r="4.5"/></g></g><circle cx="-12" cy="-18" r="22" fill="none" stroke-width="9"/><circle cx="-12" cy="-18" r="22" fill="none" stroke="#c3c7cc" stroke-width="4"/>`,
 glasses:`<g transform="rotate(-9)" fill="none"><path d="M-62 18L-34 -34Q-28 -46 -14 -42M62 18L42 -34Q36 -46 22 -42" stroke-width="13"/><path d="M-62 18L-34 -34Q-28 -46 -14 -42M62 18L42 -34Q36 -46 22 -42" stroke="#8a4a28" stroke-width="7"/><path d="M-64 14H-12Q-10 50 -38 50T-64 14ZM64 14H12Q10 50 38 50T64 14Z" fill="#dcecf3" fill-opacity=".75" stroke-width="13"/><path d="M-12 20Q0 10 12 20" stroke-width="13"/><path d="M-64 14H-12Q-10 50 -38 50T-64 14ZM64 14H12Q10 50 38 50T64 14ZM-12 20Q0 10 12 20" stroke="#8a4a28" stroke-width="7"/><path d="M-50 36L-38 22M26 36L38 22" stroke="#fff" stroke-width="5"/></g>`,
 purse:`<path d="M-52-24Q-78 52-40 60L40 60Q78 52 52-24Z" fill="#9b5a2e"/><path d="M-50-14Q0 14 50-14" fill="none" stroke="#e8c79a" stroke-width="2.5" stroke-dasharray="6 6"/><path d="M-56-20Q-52-44 0-44Q52-44 56-20Q0-34-56-20Z" fill="#d9b45a"/><g fill="#f0d27e"><circle cx="-9" cy="-48" r="9"/><circle cx="9" cy="-48" r="9"/></g><circle cy="24" r="8" fill="#d9b45a"/>`};
const lostArt=k=>`<g stroke="#2b1c10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="4" cy="60" rx="70" ry="14" fill="#3a2417" opacity=".25" stroke="none"/>${L_ART[k]}</g>`;

/* something lying on the pavement, as I walk by. The purse has its money showing */
const lostLying=(k,x,y,s)=>`<g class="lying" data-k="${k}" transform="translate(${x} ${y}) scale(${s})">${lostArt(k)}${k==='purse'?'<g fill="#f0d27e" stroke="#2b1c10" stroke-width="3"><circle cx="64" cy="54" r="13"/><circle cx="86" cy="62" r="12"/><circle cx="50" cy="68" r="12"/></g>':''}</g>`;

/* what it's called, and who it belongs to */
const L_THINGS={
 passport:{n:'A passport',my:'the passport',h:'A passport by the road',who:'Yoni',col:'#46708f',m:w=>`Hi, I saw your notice on the board at shul. I think that’s my passport. I dropped it ${w}, and I fly to see my family next week.`,c:'I’ll come round this evening. Thank you.',d:'Now I can go and see my family. Thank you.'},
 toy:{n:'A soft toy',my:'the rabbit',h:'A soft toy rabbit by the road',who:'Nomsa',col:'#8a5a94',m:w=>`Hello! I think the rabbit on your notice is my daughter’s. He’s grey, with one floppy ear. We lost him ${w}, and she’s been asking for him.`,c:'We’ll be there after supper. Thank you.',d:'Thank you.'},
 keys:{n:'A bunch of keys',my:'the keys',h:'A bunch of keys by the road',who:'Gary',col:'#6b5a8e',m:w=>`Hi, your notice at shul says you found keys. I lost mine ${w}. There’s a little wooden giraffe on the ring.`,c:'I’ll come past at five. Thank you.',d:'I’ve been locked out of my shed all week. Thank you.'},
 glasses:{n:'Some glasses',my:'the glasses',h:'Glasses by the road',who:'Bernice',col:'#5f7a4a',m:w=>`Good afternoon, it’s Bernice. I saw your notice at shul. I think those are my reading glasses, with the brown frames. I lost them ${w}.`,c:'I’ll fetch them this afternoon. Thank you.',d:'Thank you.'},
 purse:{n:'A purse',my:'the purse',h:'A purse by the road',who:'Ayesha',col:'#a0526b',m:w=>`Hi, I’m Ayesha. Someone told me about your notice at shul. I think that’s my brown purse, with the gold clasp. I lost it ${w}.`,c:'Thank you, I’ll come by after work.',d:'Thank you.'}};
const L_WHERE={shops:'near the shops',work:'on the way into work',noa:'on the road up the hill',shul:'on the road near the shul',mik:'on the road near the shul',home:'on my walk past the flats'};

/* what I've found, if anything, and where it has got to */
const lostAll=()=>LS.get('lost',{}),lostU=()=>lostAll()[S.who]||{},lostPut=u=>LS.set('lost',{...lostAll(),[S.who]:u,last:u.k});
const lostOn=()=>S&&S.day===2&&!S.yr,lostOpen=()=>['bag','pinned','called'].includes(lostU().st);
/* had: one already this sitting. next: named by a test, or the one I drove past. auto: a test asks for one to turn up by itself */
const LOSTS=window.LOSTS={had:false,next:null,auto:false,ride:null,chance:.3};

/* put a named thing on the road at once. If I'm not driving, it's there on my next drive */
function lostThing(k){if(!L_THINGS[k])return false;LOSTS.next=k;LOSTS.had=false;LOSTS.ride&&LOSTS.ride.place();return true}

function lostPick(){if(!lostOn()||lostOpen())return null;if(LOSTS.next)return LOSTS.next;
 if(navigator.webdriver&&!LOSTS.auto||LOSTS.had||Math.random()>=LOSTS.chance)return null;
 const last=lostAll().last;return LOSTS.passed||shuffle(Object.keys(L_THINGS).filter(k=>k!==last))[0]}

/* one drive. at(q) is the point a fraction q of the way along; T is how long the drive takes. The car slows as it goes by, and waits while I'm picking it up */
function lostRide(to,at,T){if(!lostOn())return null;let k=null,d=0,last=0,acc=0,held=false,capWas=null;
 const el=()=>$('#lostroad'),ease=p=>p<.5?2*p*p:1-2*(1-p)*(1-p),away=()=>{el()&&el().remove();if(capWas!==null){$('#cap').innerHTML=capWas;capWas=null}};
 const R={place(){const q=lostPick(),car=$('#me')||$('#tcar');if(!q||!car)return;away();k=q;LOSTS.next=null;
   const now=ease(Math.min(1,acc/T));d=Math.min(.86,Math.max(now+.22,.42+Math.random()*.22));
   const sv=car.ownerSVGElement,W=sv.viewBox.baseVal.width,r=sv.getBoundingClientRect(),s=r.width/W,a=at(d),
    x0=Math.max(0,-r.left/s)+75,x1=Math.min(W,(innerWidth-r.left)/s)-75,x=Math.max(x0,Math.min(x1,a.x+(a.x<(x0+x1)/2?70:-70))),y=a.y-25;
   car.insertAdjacentHTML('beforebegin',`<g id="lostroad" class="tp" data-k="${k}" tabindex="0" role="button" aria-label="Something lying by the road. Stop and pick it up" transform="translate(${x} ${y})"><circle r="72" fill="#fff6c9" fill-opacity=".45" stroke="#ffc75e" stroke-width="7"><animate attributeName="r" values="62;78;62" dur="1.4s" repeatCount="indefinite"/></circle><g transform="scale(.72)">${lostArt(k)}</g><circle r="85" fill="#0000"/></g>`);
   capWas=$('#cap').innerHTML;cap('Something’s lying by the road.',biking()?'I can tap it, or ride on.':'I can tap it, or drive on.');
   const e=el();e.onclick=()=>R.take();e.onkeydown=v=>v.key==='Enter'&&R.take()},
  time(t){const dt=t-last;last=t;if(!held){const near=el()&&Math.abs(ease(Math.min(1,acc/T))-d)<.16;acc+=dt*(near?.3:1)}return acc},
  take(){if(held||!el())return;held=true;const my=run,q=L_THINGS[k];el().remove();A.tick();const was=capWas??'';capWas=null;cap('');LOSTS.had=true;LOSTS.passed=null;
   lostPut({k,st:'bag',on:to});
   panel(`<svg viewBox="-90 -90 180 170" style="display:block;width:100%;height:min(130px,18vh)" role="img" aria-label="${q.n}">${lostArt(k)}</svg><h2>${q.h}</h2><p>Returning something lost is a mitzvah, hashavat aveidah. I may not just walk past it.</p><p>I’ll put a notice on the lost property board at shul, so that its owner can find me.</p><button class="btn" data-ok>Put it in my bag</button>`,0);
   on('[data-ok]',()=>{if(my!==run)return;A.cloth();shut();cap(was);held=false})},
  end(){/* I drove on. Nothing is said, and it may be there another day */if(el()){LOSTS.passed=k;LOSTS.had=true}away();if(LOSTS.ride===R)LOSTS.ride=null}};
 LOSTS.ride=R;R.place();return R}

/* ----- at shul: the notice ----- */
function lostBoard(k){const card=(x,y,w,h,r,t,c='#fdf7e8',g='')=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${c}" stroke="#6b5436" stroke-width="2"/>${t.map((q,i)=>`<text y="${-h/2+52+i*36}" text-anchor="middle" font-size="${i?23:28}" font-weight="${i?400:700}" fill="#2b1c10" font-family="Inter,sans-serif">${q}</text>`).join('')}${g}<circle cy="${-h/2+14}" r="9" fill="#a8431f" stroke="#2b1c10" stroke-width="2"/></g>`;
 easel(900,1100,450,`<rect width="900" height="1100" fill="#efe0c2"/><rect y="930" width="900" height="170" fill="#a86f40"/><rect y="918" width="900" height="16" fill="#8a5a30"/><g transform="translate(0 ${innerHeight<640?210:70})"><rect x="180" y="130" width="540" height="760" rx="14" fill="#8a5a30" stroke="#43290f" stroke-width="5"/><rect x="204" y="154" width="492" height="712" fill="#c89a62"/><text x="450" y="212" text-anchor="middle" font-size="36" font-weight="700" fill="#43290f" font-family="Inter,sans-serif">Lost property</text>`
  +card(335,330,230,160,-3,['Lost','a blue scarf','Ask Dina'])+card(575,345,210,170,3,['Found','an umbrella','At the office'],'#f3e3b8')
  +(k?`<g class="lnd">${card(450,645,420,380,-1,['I found',L_THINGS[k].n.toLowerCase()],'#fff',`<g transform="translate(0 20) scale(1.05)">${lostArt(k)}</g><text y="132" text-anchor="middle" font-size="26" fill="#2b1c10" font-family="Inter,sans-serif">Message me</text><text y="168" text-anchor="middle" font-size="30" letter-spacing="3" fill="#2b1c10" font-family="Inter,sans-serif" aria-label="my number">••• ••• ••••</text>`)}</g>`:'')+'</g>');lookAt(450,580,800)}
/* the notice going up: my find is on the board, and I pin it */
function lostPin(k){lostBoard(k);return pickOne('I write what I found, and my number.','',[['ok','Pin it up',1]])}
/* when I've come to shul with something in my bag. Returns what to say afterwards, if anything */
async function lostNotice(gone){const u=lostU();if(!lostOn()||u.st!=='bag')return;const q=L_THINGS[u.k];let c=`${q.my[0].toUpperCase()+q.my.slice(1)} ${/s$/.test(q.my)?'are':'is'} in my bag. What do I put on the notice?`;
 lostBoard();for(;;){const a=await pickOne(c,'',[...Object.entries(L_THINGS).map(([k,t])=>[k,t.n]),['later','Not just now']]);if(gone())return;if(a==='later')return 'I’ll put the notice up another time. It’s safe in my bag.';if(a===u.k)break;A.no();c=`That isn’t what I found. I have ${q.my} in my bag.`}
 A.tick();await lostPin(u.k);if(gone())return;
 lostPut({...u,st:'pinned',at:Date.now()});A.good(3);return 'My notice is on the board. Now its owner can find me.'}

/* ----- later: the owner writes ----- */
const lostChat=()=>{const u=lostU(),q=L_THINGS[u.k];return[q.who,q.m(L_WHERE[u.on]||L_WHERE.shul)]},lostAv=()=>{const q=L_THINGS[lostU().k];return[q.who[0],q.col]};
const L_REPLY=[['You can collect it from me','c'],['I’ll drop it off','d']];
const lostWords=k=>/s$/.test(L_THINGS[k].my)?[['You can collect them from me','c'],['I’ll drop them off','d']]:L_REPLY;
const lostShown=()=>lostOn()&&['called','done'].includes(lostU().st),lostNew=()=>lostOn()&&lostU().st==='called';
const lostLast=()=>{const u=lostU();return u.st==='done'?L_THINGS[u.k][u.how]:lostChat()[1]};
function lostThread({show,wire,av,bub,typing}){const u=lostU(),q=L_THINGS[u.k],W=lostWords(u.k),done=u.st==='done';
 show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>${av('lost')}<b>${q.who}</b></div><div class="ms1"><small class="dy">Today</small>${bub(lostChat()[1])}${done?bub(W.find(w=>w[1]===u.how)[0],1)+`<div id="rp">${bub(q[u.how])}</div>${pinNow('aveidah')}`:''}</div>${done?'':`<div class="rs"><small>How shall I get ${/s$/.test(q.my)?'them':'it'} back to ${q.who}?</small>${W.map(w=>`<button data-l="${w[1]}">${w[0]}</button>`).join('')}</div>`}</div>`,1);wire();const m=$('#panel .ms1');m.scrollTop=9999;
 on('[data-l]',b=>{const how=b.dataset.l;lostPut({...u,st:'done',how});S.t+=1;save();A.tone(880,.12,.08);lostThread({show,wire,av,bub,typing});typing($('#rp'),q[how])})}

/* ----- the gentle notes: take it to shul, or read what's arrived ----- */
function lostNext(){const u=lostU(),f=F();if(!lostOn()||!f.davened)return'';const k=u.st==='bag'?'~go-'+u.k:u.st==='called'?'~msg-'+u.k:'';return(f.nx||[]).includes(k)?'':k}
function lostNote(e,k){const msg=k[1]==='m';e.innerHTML=`<button data-go1><small>${msg?L_THINGS[lostU().k].who:'Next'}</small>${msg?'About my notice at shul':'Put up a notice at shul'}</button><button data-no1 aria-label="Not now">✕</button>`;
 e.querySelector('[data-go1]').onclick=()=>{A.tick();clearHint();msg?phone('lost'):F().wan?goOut():goVisit()};
 e.querySelector('[data-no1]').onclick=()=>{A.tick();const f=F();f.nx=[...(f.nx||[]),k];save();ahead();cap(msg?'I’ll answer later.':'I’ll leave it for now. It’s safe in my bag.')}}
const lostTodo=()=>{if(!lostOn())return[];const u=lostU(),q=L_THINGS[u.k];return u.st==='bag'?[['Put up a notice at shul',`About ${q.my}`]]:u.st==='called'?[[`Answer ${q.who}`,`About ${q.my}`]]:[]};
/* a little while after the notice goes up, and only when I'm at home with nothing on the screen */
setInterval(()=>{if(mode!=='play'||!lostOn()||document.hidden)return;const u=lostU();if(u.st!=='pinned'||Date.now()-u.at<8000||busy||S.pose!=='up'||!F().davened||document.body.classList.contains('pan')||document.body.classList.contains('titl'))return;lostPut({...u,st:'called'});A.buzz()},500);


/* ===== A WALK ON SHABBAT OR YOM TOV, from Wander =====
   Sam: "Remember you can't carry the lost property on Shabbat but you can on Yom Tov if its not Muktzeh. So that's a test to include."
   The rule is said first, with its source, and then it is asked. The sections are quoted at the top of this file. There is no eruv in our neighbourhood.
   It has practice's save, and S.yr keeps it out of the story, so nothing is written anywhere.
   Not in the game, because the sources above don't settle it: moving the thing to one side, or a little way at a time */
function lostWalk(who,day){LS.pr=true;LS.ch=null;run++;S=fresh(who,2);S.yr='walk';S.pose='up';S.L=S.Ls=1;F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';day==='shab'?walkShab(who):walkYt(who)}
const walkFig=(k,x,y,H)=>{const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y-3}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>`+pic(k,x-H*w/h/2,y-H,H*w/h,H)},
 walkDusk=(w,h)=>`<rect width="${w}" height="${h}" fill="#141a45" opacity=".4" pointer-events="none"/>`,
 /* what's in my hand, at the end of my arm */
 walkHeld=(k,x,y,H)=>`<g transform="translate(${x+H*.15} ${y-H*.4}) scale(${H/430*.5})">${lostArt(k).replace(/<ellipse[^>]*\/>/,'')}</g>`,
 /* the street outside. lying: {toy:[x,y]}; held: what I've picked up */
 walkStreet=(lying={},held='',late=0)=>{easel(1190,898,595,`<image href="${IMG.street}" width="1190" height="898"/>`+(late?walkDusk(1190,898):'')+walkFig(S.who+'_stand',468,862,tallAt('street',S.who+'_stand',468,862,1))+(held?walkHeld(held,468,862,tallAt('street',S.who+'_stand',468,862,1)):'')
  +Object.entries(lying).map(([k,[x,y]])=>lostLying(k,x,y,.5)+TP(k,x-66,y-76,132,140,L_THINGS[k].n).replace(/<circle[^>]*>/,'')).join(''));Z=[600,690,640];shulFit()},
 /* outside the shul, where the Rabbi is standing */
 walkShul=held=>{easel(1200,800,600,`<image href="${IMG.out}" width="1200" height="800"/>`+walkFig('rb_show',690,770,tallAt('out','rb_show',690,770,1))+TP('rab',620,480,140,290,'The Rabbi').replace(/<circle[^>]*>/,'')+walkFig(S.who+'_stand',540,778,tallAt('out',S.who+'_stand',540,778,1))+(held?walkHeld(held,540,778,tallAt('out',S.who+'_stand',540,778,1)):''));Z=[615,620,400];shulFit()},
 walkNext=async f=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(450);f();$('#fade').style.opacity=0};
function walkEnd(who,day,h,t){A.good(4);cap('');panel(`<h2>${h}</h2>${t.map(q=>`<p>${q}</p>`).join('')}<div class="list"><button class="btn" data-a>${day==='shab'?'A walk on Yom Tov':'A walk on Shabbat'}</button><button class="btn alt" data-b>Back to the start</button></div>`,0);document.body.className='pan sh';on('[data-a]',()=>lostWalk(who,day==='shab'?'yt':'shab'));on('[data-b]',title)}
const walkAsk=(...q)=>until('lost',...q);
async function walkShab(who){const my=run,gone=()=>my!==run,AT={glasses:[680,815]};S.t=945;
 walkStreet();await okay('It’s Shabbat afternoon, and I’m out for a walk. There’s no eruv here, so I don’t carry anything in the street.','Peninei Halacha, Shabbat 21:4','Walk on');if(gone())return;
 await walkNext(()=>walkStreet(AT));if(gone())return;
 await walkAsk('Somebody has lost their glasses. Returning something lost is a mitzvah, hashavat aveidah.','What do I do now?',[['leave','Leave them where they are']],'leave',{glasses:'There’s no eruv, so on Shabbat I don’t carry them, even to return them.'});if(gone())return;
 await okay('I may tell people what I’ve found, even on Shabbat.','Peninei Halacha, Shabbat 22:11','Walk to shul');if(gone())return;
 await walkNext(()=>{S.t=965;walkShul()});if(gone())return;
 await walkAsk('The Rabbi is outside the shul. What may I do about the glasses today?','',[['pin','Write a notice for the board']],'rab',{pin:'I don’t write on Shabbat, so the notice waits. Today I may tell somebody.'});if(gone())return;
 await okay('I tell the Rabbi what I found, and where. “I’ll announce it, so that whoever lost them can speak to you after Shabbat.”','','Thank you, Rabbi');if(gone())return;
 await walkNext(()=>{S.t=1180;walkStreet(AT,'',1)});if(gone())return;
 await walkAsk('Shabbat is over, and the glasses are still here.','Now I may carry them.',[],'glasses',{});if(gone())return;A.cloth();
 await walkNext(()=>{S.t=1195;lostBoard('glasses')});if(gone())return;await lostPin('glasses');if(gone())return;
 walkEnd(who,'shab','A walk on Shabbat',['I found some glasses. I left them in the street, because there’s no eruv.','I told the Rabbi about them.','After Shabbat I took them to shul and put up a notice.'])}
async function walkYt(who){const my=run,gone=()=>my!==run,AT={toy:[608,825],purse:[745,815]};S.t=945;
 walkStreet();await okay('It’s Yom Tov afternoon, and I’m out for a walk. On Yom Tov I may carry what’s useful today, even with no eruv.','Peninei Halacha, Festivals 6:1','Go on');if(gone())return;
 await okay('But I don’t move anything that’s muktzeh. Muktzeh is what has no use on Shabbat and Yom Tov, like money.','Peninei Halacha, Festivals 6:5','Walk on');if(gone())return;
 await walkNext(()=>walkStreet(AT));if(gone())return;
 await walkAsk('A soft toy, and a purse with money in it. Which one may I take to shul?','',[['none','Leave them both']],'toy',{purse:'There’s money in the purse. Money is muktzeh, so on Yom Tov I don’t move it.',none:'Returning something lost is a mitzvah, and one of them isn’t muktzeh. That one can come with me.'});if(gone())return;
 A.cloth();walkStreet({purse:AT.purse},'toy');$$('#shul .tp').forEach(e=>e.remove());await okay('The toy comes with me. The purse stays where it is.','','Walk to shul');if(gone())return;
 await walkNext(()=>{S.t=965;walkShul('toy')});if(gone())return;
 await walkAsk('The Rabbi is outside the shul. What may I do about the purse today?','',[['pin','Write a notice for the board'],['back','Go back and fetch it']],'rab',{pin:'I don’t write on Yom Tov, so the notice waits. Today I may tell somebody.',back:'It’s still muktzeh. I don’t move it until Yom Tov is over, but I may tell somebody.'});if(gone())return;
 walkShul();$$('#shul .tp').forEach(e=>e.remove());await okay('I give the Rabbi the toy, and tell him where the purse is. “I’ll announce them both.”','Announcing it is allowed, even when the thing is muktzeh. Peninei Halacha, Shabbat 22:11','Thank you, Rabbi');if(gone())return;
 await walkNext(()=>{S.t=1180;walkStreet({purse:AT.purse},'',1)});if(gone())return;
 await walkAsk('Yom Tov is over, and the purse is still here.','Now I may move it.',[],'purse',{});if(gone())return;A.cloth();
 await walkNext(()=>{S.t=1195;lostBoard('purse')});if(gone())return;await lostPin('purse');if(gone())return;
 walkEnd(who,'yt','A walk on Yom Tov',['I found a soft toy and a purse. The toy isn’t muktzeh, so I took it to shul.','The purse had money in it, so I left it and told the Rabbi.','After Yom Tov I took the purse to shul and put up a notice.'])}
