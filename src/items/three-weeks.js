/* ===== THE THREE WEEKS: from 17 Tammuz to the week of Tisha B'Av =====
   Sam: "when you can, do. When you can't, show. When you can't, tell", with choices that have consequences.
   It leads up to Tisha B'Av (tisha-bav.js) and leaves that day to it.
   Built in wireframe: the rooms, the shul and the people we have stand in, and the small things are drawn here.
   Halachah: only Peninei Halakha, Zemanim (book 5), chapters 6 to 8, English, ph.yhb.org.il/en/05-CC-SS, read for this chapter.
   The section is noted beside each rule as C:S. Where Ashkenazim and Sephardim differ, this follows the Ashkenazi custom it gives.
   Left out until Sam rules: shaving before Rosh Chodesh Av (8:11) and recorded music (8:4, 8:5).
   The Shehecheyanu and Havdalah words are the ones the game already has (yom-tov-kitchen.js, shabbat-day.js) */
YEAR.weeks={n:'The Three Weeks',s:'From 17 Tammuz to Tisha B’Av',b:'Peninei Halacha',src:'Zemanim 6 to 8',c:'#6b4a3a',own:1,p:[],go:threeWeeks};
MONTHS.splice(MONTHS.findIndex(q=>q[2].includes('av')),0,['Tammuz and Av','three weeks',['weeks']]);

/* ---- the times on the morning of 17 Tammuz, in minutes after midnight, for Sam ---- */
const TW_DAWN=388,  /* when the fast begins: 06:28 on the Seventeenth of Tammuz in Cape Town, from the Cape Beth Din's list of fast days and times for 2027 (Sam: "Work it out based on each fast") */
 TW_USUAL=420,      /* where my alarm stands on a winter morning: after daybreak */
 tw_hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),
 /* my alarm clock, standing on its two feet */
 tw_alarmS=t=>{const hand=(a,l,w)=>`<line x1="60" y1="64" x2="${(60+l*Math.sin(a*6.2832)).toFixed(1)}" y2="${(64-l*Math.cos(a*6.2832)).toFixed(1)}" stroke="#2a1c22" stroke-width="${w}" stroke-linecap="round"/>`;
  return`<svg viewBox="0 0 120 118" style="display:block;margin:0 auto;width:auto;height:min(108px,15vh)" aria-hidden="true"><g stroke="#3a2417" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M34 100l-10 14M86 100l10 14" fill="none"/><path d="M18 34q-4 -26 26 -22zM102 34q4 -26 -26 -22z" fill="#e2b04a"/><circle cx="60" cy="64" r="44" fill="#8a3f4a"/><circle cx="60" cy="64" r="35" fill="#fffaf0"/></g>${[...Array(12)].map((_,i)=>`<path d="M60 33v${i%3?3:7}" stroke="#2a1c22" stroke-width="2" transform="rotate(${i*30} 60 64)"/>`).join('')}${hand(t%720/720,18,5)}${hand(t%60/60,27,3)}<circle cx="60" cy="64" r="4" fill="#2a1c22"/></svg>`};

/* ---- the drawings ---- */
/* the wall of Jerusalem, whole or broken through */
const tw_wallS=broken=>{let s='';for(let r=0;r<6;r++)for(let c=0;c<10;c++){const x=c*90-(r%2)*45,y=250+r*55;if(broken&&Math.abs(x+45-400)<(r<2?190-r*30:110-r*6))continue;s+=`<rect x="${x}" y="${y}" width="88" height="53" rx="8" fill="${(r+c)%3?'#d9bc86':'#c9a870'}" stroke="#4a3a2c" stroke-width="3"/>`}
 for(let c=0;c<10;c+=1){const x=c*90-15;if(!(broken&&Math.abs(x+25-400)<200))s+=`<rect x="${x}" y="212" width="50" height="40" rx="5" fill="#c9a870" stroke="#4a3a2c" stroke-width="3"/>`}
 if(broken)s+=[[330,548,-18],[402,562,9],[470,546,24],[368,520,6]].map(([x,y,a])=>`<rect x="${x-34}" y="${y-18}" width="68" height="36" rx="7" fill="#c9a870" stroke="#4a3a2c" stroke-width="3" transform="rotate(${a} ${x} ${y})"/>`).join('');
 return s};
/* ---- what I do with my hand. All wireframe, one function a group, to be painted later ---- */
/* something in the picture that I can touch: the white dot shows where. The dot is at (cx,cy) */
const tw_dot=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="#ffffff66" stroke-width="8" pointer-events="none"/>`,
 tw_touch=(g,name,art,cx,cy)=>`<g class="tp twh" data-g="${g}" tabindex="0" role="button" aria-label="${name}">${art}${tw_dot(cx,cy)}</g>`,
 tw_st='stroke="#4a3a2c" stroke-width="4" stroke-linejoin="round"',
 /* the Temple on its hill behind the wall: x 130 to 330, y 70 to where the wall hides it */
 tw_templeS=()=>`<g ${tw_st}><path d="M130 260v-150h200v150z" fill="#fbf3dc"/><path d="M118 110v-22h224v22z" fill="#e2b04a"/><path d="M175 88v-18h110v18z" fill="#fbf3dc"/><path d="M205 260v-105h50v105z" fill="#6a4a34"/><path d="M152 260v-128M182 260v-128M278 260v-128M308 260v-128" fill="none" stroke="#e2b04a" stroke-width="10"/></g>`,
 /* the two Tablets, cracked, standing on the ground in front of the wall: x 575 to 725, y 490 to 612 */
 tw_tabletsS=()=>`<ellipse cx="650" cy="612" rx="88" ry="10" fill="#3a2417" opacity=".3"/><g ${tw_st}>${[578,654].map(x=>`<path d="M${x} 612v-92a34 32 0 0 1 68 0v92z" fill="#b9b4ad"/>`).join('')}<path d="M590 522l22 20-12 20 18 22M706 530l-20 18 14 18-16 24" fill="none" stroke-width="3"/></g>`,
 /* one stone in the middle of the wall, x 360 to 448, y 360 to 413, with the dark gap it leaves behind it */
 tw_stoneHoleS=()=>`<rect x="360" y="360" width="88" height="53" rx="8" fill="#3a2a1e"/>`,
 tw_stoneS=()=>`<rect x="329" y="326" width="150" height="120" fill="#0000"/><rect x="360" y="360" width="88" height="53" rx="8" fill="#c9a870" stroke="#fff6d8" stroke-width="5"/>`,
 /* my fridge, open, standing on the floor: x 540 to 790, y 110 to 560. The shelf for fruit is at y 390 */
 tw_fridgeS=()=>`<ellipse cx="645" cy="560" rx="130" ry="12" fill="#3a2417" opacity=".25"/><g ${tw_st}><rect x="540" y="110" width="200" height="450" rx="16" fill="#e8ecef"/><rect x="556" y="126" width="168" height="414" rx="8" fill="#cfe8f5"/><path d="M556 250h168M556 390h168M556 470h168" fill="none"/><path d="M740 116l48 24v396l-48 18z" fill="#dfe4e8"/><path d="M752 280v90" fill="none" stroke-width="10" stroke-linecap="round"/></g>`,
 /* the table the fruit is on: its top at y 430, its legs to the floor at 560 */
 tw_fruitTableS=()=>`<g ${tw_st}><path d="M90 450v110M430 450v110" fill="none" stroke="#8a5c34" stroke-width="18"/><rect x="60" y="430" width="400" height="28" rx="8" fill="#8a5c34"/></g>`,
 /* a tray on a stool, x 215 to 365, where the water and the rusk wait before I put them by the bed */
 tw_trayS=()=>`<g stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M240 676v74M340 676v74" fill="none" stroke-width="9"/><path d="M215 660h150v16h-150z" fill="#c9ccd4"/></g>`;
/* drag a thing on the picture. It stays where I let go only if drop(point) says so. A tap without moving is left to the click */
const tw_drag=(e,drop)=>{const sv=$('#shul svg'),pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());let s0,held=0,moved=0;
 e.style.cursor='grab';e.style.touchAction='none';
 e.onpointerdown=v=>{held=1;moved=0;s0=pt(v);try{e.setPointerCapture(v.pointerId)}catch(x){}v.preventDefault()};
 e.onpointermove=v=>{if(!held)return;const p=pt(v),x=p.x-s0.x,y=p.y-s0.y;if(Math.hypot(x,y)>8)moved=1;if(moved)e.setAttribute('transform',`translate(${x} ${y})`)};
 e.onpointerup=e.onpointercancel=v=>{if(!held)return;held=0;if(moved&&!(v.type==='pointerup'&&drop(pt(v))))e.removeAttribute('transform')};
 return()=>moved};
THUMB.weeks=()=>`<svg viewBox="0 0 800 660" preserveAspectRatio="xMidYMid slice"><rect x="-200" y="-200" width="1200" height="1100" fill="#e8b878"/>${tw_wallS(1)}<rect x="-200" y="580" width="1200" height="300" fill="#8d6a4a"/></svg>`;

function threeWeeks(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',face=W?['N','#8c5a7a','noa']:['E','#3f6f5a','ezra'],top=W?'top':'shirt',o={};let q;
 const L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  wrong=()=>{A.no();helped('weeks')},
  clk=()=>$('#clk').textContent=clock(),
  pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await pause(250)},
  /* a picture with one part of it (box) kept between the words and the buttons */
  scene=(W0,H0,inner,box)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(.1,Math.min((vw-8)/w,(b-t)/h,2));
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();clk()},
  draw=(inner,bg='#d9c3a0',box=[0,0,800,600])=>scene(800,600,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${inner}`,box),
  /* a room that fills the screen, keeping a part of itself (w wide, h high, around cx,cy) between the words and the buttons */
  room=(k,n,x,cx,cy=520,w=640,h=520)=>{easel(ROOMS[k][1],800,cx,roomPic(k,n)+(x||''));const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base()};Z=[cx,cy,h];shulFit();clk()},
  person=(k,x,y,H)=>{const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  me=(x,y=744,H=410)=>person(S.who+'_stand',x,y,H),
  them=(x,y=744,H=420)=>person(W?'noa1':'ez1',x,y,H),
  words=(x,y,t,sz=30,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,
  sh=()=>{document.body.className='pan sh';shulFit&&shulFit()},
  /* several things chosen at once */
  several=(c,sub,items,on1,label,show)=>kept(()=>new Promise(f=>{cap(c,sub);panel(`<div class="list duo sm6">${items.map(([k,t])=>`<button class="btn alt" data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">${label}</button>`,0);show();sh();
   on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick();show()});on('[data-go]',()=>f([...on1].join(',')||'none'))})),

  /* ---- small things ---- */
  glass=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-26 -90h52l-7 90h-38z" fill="#dff1ff99" ${L}/><path d="M-22 -60h44l-5 56h-34z" fill="${c}"/></g>`,
  rusk=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="6" rx="80" ry="22" fill="#fdf6e6" ${L}/><rect x="-50" y="-22" width="100" height="30" rx="8" fill="#c8893f" ${L}/><path d="M-30 -10h6M-4 -14h6M22 -8h6" ${L}/></g>`,
  guava=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="40" ry="46" fill="#d9d25a" ${L}/><path d="M-10 -46q10 -16 20 0M0 -52v-12" fill="none" ${L}/><circle cx="-12" cy="-10" r="4" fill="#b8a83a"/><circle cx="14" cy="12" r="4" fill="#b8a83a"/></g>`,
  socks=(x,y)=>`<g transform="translate(${x} ${y})">${[-34,30].map(a=>`<path d="M${a-18} -70h36v80q30 8 34 34q-6 24 -34 16q-36 -14 -36 -36z" fill="#3f6f9a" ${L}/><path d="M${a-18} -50h36" ${L}/>`).join('')}</g>`,
  jersey=(x,y,c='#8a3f4a',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44 -80h30q14 18 28 0h30l48 52-24 26-20-18v104h-96v-104l-20 18-24-26z" fill="${c}" ${L}/><path d="M-48 46h96" ${L}/></g>`,
  shirt=(x,y,c,creased,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-42 -70h24l18 16 18-16h24l42 40-22 26-18-14v88h-88v-88l-18 14-22-26z" fill="${c}" ${L}/>${creased?'<path d="M-30 -20l24 14M8 6l26 -12M-26 30l30 8M-44 -50l16 8" fill="none" stroke="#6a625c" stroke-width="4" stroke-linecap="round"/>':'<path d="M0 -54v120" fill="none" stroke="#3a2417" stroke-width="2"/>'}</g>`;

 /* ================= 1. The night before 17 Tammuz: the Three Weeks begin now (8:1, note 1); water and food before dawn (7:4).
    Sam, 31 December: I choose the night before whether to wake early. If I do, I set the alarm earlier myself, and I am told if it is too late ================= */
 S.L=S.Ls=1;NO=0;
 /* the bedside table, x 455 to 605. With hand set, the water and the rusk still wait on the tray, 240 to the left */
 const bedTable=()=>`<g ${L}><path d="M455 660h150v16h-150z" fill="#8a5c34"/><path d="M470 676v74M590 676v74" fill="none" stroke-width="9"/></g>`,
  byBed=(k,x,art,cy,hand)=>`<g${hand?` class="twh" data-thing="${k}" tabindex="0" role="button" aria-label="${k==='glass'?'The glass of water':'The rusk'}"`:''}><g transform="translate(${x} 660) scale(.66)">${art}</g>${hand?`<rect x="${x-(k==='glass'?28:55)}" y="590" width="${k==='glass'?56:110}" height="80" fill="#0000"/>${tw_dot(x,cy)}`:''}</g>`,
  things=(x,hand)=>byBed('glass',x-33,glass(0,0,'#7fc1e8'),626,hand)+byBed('rusk',x+30,rusk(0,-24),640,hand),
  bedside=(set,x='',hand)=>room('bed','_n',(set?bedTable()+(hand?tw_trayS()+things(290,1):things(530)):'')+x,440,540,500,500);
 await next(1290,()=>bedside(0,me(330,760,400)));if(gone())return;
 await okay('The night of the 17th of Tammuz. The Three Weeks begin tonight, and tomorrow is a fast.','The weeks end with Tisha B’Av. In them we remember how Jerusalem was lost.','Get ready for bed');if(gone())return;
 await until('weeks','When does tomorrow’s fast begin?','',[['now','Now, as the night begins'],['dawn','At daybreak'],['rise','When I get up']],'dawn',{now:'Tisha B’Av begins the evening before. This fast begins at daybreak, with the first light.',rise:'It goes by the sky and not by my alarm. It begins at daybreak, with the first light.'});if(gone())return;
 /* the alarm: earlier or later by a quarter of an hour, and then I set it. At daybreak or after is too late, and I set it again */
 const setAlarm=()=>kept(()=>new Promise(f=>{let t=TW_USUAL,why='';const show=()=>{cap('I set my alarm.',`The fast begins at daybreak, at ${tw_hm(TW_DAWN)}.`);
   panel(`${tw_alarmS(t)}<p role="status" aria-live="polite" style="text-align:center;margin:2px 0;font-size:26px;font-weight:700" id="twt">${tw_hm(t)}</p>${why?`<p class="soft" id="wt" role="status" style="margin:0 0 6px;text-align:center">${why}</p>`:''}<div class="two"><button class="btn alt" data-al="-15">Earlier</button><button class="btn alt" data-al="15">Later</button></div><button class="btn" data-set style="margin-top:8px">Set the alarm</button>`,0);sh();
   on('[data-al]',b=>{t=Math.max(180,Math.min(480,t+ +b.dataset.al));why='';A.tick();show()});
   on('[data-set]',()=>{if(t>=TW_DAWN){wrong();why=`That’s too late. The fast begins at ${tw_hm(TW_DAWN)}, so I’d have no time to eat. I choose an earlier time.`;return show()}A.good(2);$('#panel').innerHTML='';f(t)})};show()}));
 q=await pickOne(`The fast begins at daybreak, at ${tw_hm(TW_DAWN)} tomorrow. Will I wake early to eat before it?`,`To eat then, I decide it before I go to sleep. My alarm is set for ${tw_hm(TW_USUAL)}.`,[['yes','Yes, I’ll wake early'],['no',`No, I’ll sleep until ${tw_hm(TW_USUAL)}`]]);if(gone())return;o.stip=q==='yes'?1:0;
 if(o.stip){o.al=+await setAlarm();if(gone())return;
  /* I put the water and the rusk by my bed myself */
  bedside(1,'',1);const asked=pickOne(`My alarm is set for ${tw_hm(o.al)}. I put water and a rusk by my bed.`,`That gives me ${TW_DAWN-o.al} minutes to eat and drink before the fast.`,[['put','Put them by my bed',1]]);
  let left=2;
  $$('#shul [data-thing]').forEach(e=>{const put=()=>{if(e.dataset.done)return;e.dataset.done=1;e.setAttribute('transform','translate(240 0)');e.onpointerdown=null;e.querySelector('circle').remove();A.tick();if(!--left)$('#panel [data-v=put]').click()},
   moved=tw_drag(e,p=>{if(Math.hypot(p.x-530,p.y-640)>130)return false;put();return true});
   e.onclick=()=>{if(!moved())put()};e.onkeydown=k=>k.key==='Enter'&&put()});
  await asked;if(gone())return}
 bedside(o.stip,me(330,760,400));
 await okay(o.stip?'I say to myself that I may eat if I wake before the fast.':`I switch off the light and go to sleep. My alarm stays at ${tw_hm(TW_USUAL)}.`,'','Sleep');if(gone())return;

 /* what I decided comes back (7:4) */
 if(o.stip){await next(o.al,()=>bedside(1));if(gone())return;A.buzz();
  await until('weeks',`My alarm wakes me at ${tw_hm(o.al)}, while it’s still dark. I’m thirsty and hungry. What may I have?`,'',[['both','Water and a rusk'],['water','Only water'],['none','Nothing at all']],'both',{water:'I made up my mind last night that I might eat, so the rusk is allowed too, until daybreak.',none:'It isn’t daybreak yet, and I decided last night that I may.'});if(gone())return;
  A.glug();await okay(`I drink my water and eat the rusk before ${tw_hm(TW_DAWN)}, and lie down again.`,'','Morning');if(gone())return}
 else{await next(TW_USUAL,()=>room('bed','',me(330,760,400),440,540,500,500));if(gone())return;
  await okay(`It’s ${tw_hm(TW_USUAL)}. The fast began at ${tw_hm(TW_DAWN)}, while I was asleep, so I don’t eat or drink now.`,'To eat before it, I had to decide last night. Without that, if I woke thirsty in the dark, I could still drink.','Get up');if(gone())return}

 /* ================= 2. 17 Tammuz: what it is for (6:3), what waits today (7:2, 7:5), Aneinu (7:10), when it ends (7:3) ================= */
 /* pick: the Temple, the stone and the Tablets can each be touched */
 /* painted: the wall whole, and the same wall broken through. With the painting there is nothing to touch, and the three answers are the buttons */
 const wall=(b,pick)=>IMG.tw_wall?draw(`<image href="${IMG[b?'tw_wall1':'tw_wall']}" x="-100" y="-470" width="1000" height="1490" preserveAspectRatio="xMidYMid slice"/>`,'#e8c48a',[30,60,740,560]):draw(`<rect x="-2000" y="580" width="5000" height="3000" fill="#8d6a4a"/><circle cx="650" cy="110" r="60" fill="#ffe2a0"/>${pick?tw_touch('temple','The Temple',tw_templeS(),230,120):tw_templeS()}${tw_wallS(b)}${pick?tw_touch('tab','The Tablets',tw_tabletsS(),650,560)+tw_stoneHoleS()+tw_touch('wall','A stone in the wall of Jerusalem',tw_stoneS(),404,386):tw_tabletsS()}`,'#e8c48a',[30,60,740,560]);
 await next(480,()=>wall(0));if(gone())return;
 await okay('The 17th of Tammuz. Five hard things happened on this day, long ago.','The Tablets were broken, the daily offering stopped, the city wall was breached, a Torah scroll was burnt, and an idol was put in the Temple.','Go on');if(gone())return;
 wall(0,1);
 {const right=until('weeks','Which of them is the one the fast was set for?',IMG.tw_wall?'':'For the wall, I take out a stone.',shuffle([['wall','The wall of Jerusalem was broken through'],['temple','The Temple was burnt'],['tab','The Tablets were broken']]),'wall',{temple:'That came three weeks later, on the ninth of Av. Today is for what led up to it.',tab:'That happened today too. The fast was set for the breaking through of the city wall.'}),
   stone=$('#shul [data-g=wall]');
  if(stone)tw_drag(stone,()=>{stone.onclick&&stone.onclick();return true});
  await right}if(gone())return;
 wall(1);A.noise(200,.4,.14,0,.7);
 await okay('The wall was broken through, and three weeks later the Temple was burnt.','Those are the weeks I’m in now.','Start my day');if(gone())return;
 await next(540,()=>room('bath','',me(266,740,400),266,520,420,520));if(gone())return;
 await until('weeks','What do I leave out today?','',[['food','Eating and drinking'],['five','Food, drink, washing and leather shoes']],'food',{five:'That’s Tisha B’Av. On this fast it’s only eating and drinking.'});if(gone())return;
 await okay('I wash in lukewarm water and put on my usual shoes.','Someone who is ill doesn’t fast. Nor does a woman who is pregnant or nursing.','Later in the day');if(gone())return;
 await next(1035,()=>{shulView()});if(gone())return;
 await okay('Mincha. My head is heavy and I’d love a cup of tea.','There’s a short addition for a fast day, called Aneinu. Ashkenazim add it in their own Amidah at Mincha.','Begin the Amidah');if(gone())return;
 standUp();
 await until('weeks','Where do I add Aneinu?','',[['shema','In Shema Koleinu, where we ask to be heard'],['modim','In Modim, where we give thanks']],'shema',{modim:'Modim is for thanks. Aneinu asks Hashem to answer us, so it goes in Shema Koleinu.'});if(gone())return;
 await next(1090,()=>room('living','_n',me(430),600,540,600,480));if(gone())return;
 await until('weeks','The sun has set. When may I eat?','',[['sun','Now, the sun is down'],['stars','When the stars come out']],'stars',{sun:'Not quite yet. The fast lasts until the stars come out.'});if(gone())return;
 await next(1120,()=>draw(`<rect x="0" y="420" width="800" height="200" fill="#8a5c34"/>${[[150,90],[400,60],[640,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff6d8"/>`).join('')}${glass(300,470,'#7fc1e8')}${rusk(500,450)}`,'#1c2752'));if(gone())return;
 A.glug();await okay('Three stars. Cold water first, and then supper.','','Some days later');if(gone())return;

 /* ================= 3. A concert (8:2, 8:5) ================= */
 await next(780,()=>room('living','',me(430),600,540,600,480));if(gone())return;
 A.tone(880,.12,.08);await okay(`My phone buzzes. It’s ${pal}.`,'','Read it');if(gone())return;
 cap('');await chatWith(pal,face,'I’ve got a spare ticket for the concert on Sunday. A live band! Are you in?',[{th:'What do I write?',o:[
  ['I’m in! What time?','','Concerts and dancing wait until after Tisha B’Av.'],
  ['Is it sad music? Then yes.','','A concert is a festive night out, even when the music is sad. It waits.'],
  ['Not in the Three Weeks. Coffee instead?','Of course. I’d forgotten what week it is. Coffee on Sunday.']]}],'Put my phone down');if(gone())return;

 /* ================= 4. Daniel: a haircut (8:10, 8:11). Rachel: a class (8:2) ================= */
 A.tone(880,.12,.08);
 if(!W){await okay('Another message. It’s Riaan, who cuts my hair, and I’m looking shaggy.','','Read it');if(gone())return;
  cap('');await chatWith('Riaan',['R','#5a4a7a','riaan'],'I’ve had a cancellation on Thursday. Shall I put you in for a haircut?',[{th:'What do I write?',o:[
   ['Yes please, I need it.','','Ashkenazim don’t cut their hair from 17 Tammuz until after Tisha B’Av. It waits.'],
   ['Just a quick tidy, then.','','A tidy is still a haircut. It waits until after Tisha B’Av.'],
   ['After Tisha B’Av, please.','No problem. I’ll save you a chair.']]}],'Put my phone down');if(gone())return;
  await okay('I’ll stay shaggy for a while. I can still comb my hair.','I may trim my moustache if it gets in the way of eating.','Go on');if(gone())return}
 else{await okay('Another message. It’s from the studio where I go on weekdays.','','Read it');if(gone())return;
  cap('');await chatWith('The studio',['S','#5a4a7a','studio'],'This week there’s a dance class and an exercise class. Which shall I put you down for?',[{th:'What do I write?',o:[
   ['The dance class.','','Dancing, and dance classes, wait until after Tisha B’Av.'],
   ['Exercise, with the music up loud!','','Exercise is fine until Av, but I ask for the music to be turned down.'],
   ['Exercise, please. Music down low?','Sure. We’ll turn it right down.']]}],'Put my phone down');if(gone())return;
  await okay('An exercise class is for my health and not a celebration. It’s fine until Rosh Chodesh Av.','','Go on');if(gone())return;
  /* Sam, 31 December: Rachel's haircut waits as Daniel's does (8:10) */
  A.tone(880,.12,.08);await okay('And one more. It’s Lerato, who cuts my hair.','','Read it');if(gone())return;
  cap('');await chatWith('Lerato',['L','#5a4a7a','lerato'],'I’ve had a cancellation on Thursday. Shall I put you in for a cut?',[{th:'What do I write?',o:[
   ['Yes please, I need it.','','Ashkenazim don’t cut their hair from 17 Tammuz until after Tisha B’Av. It waits.'],
   ['Just a trim, then.','','A trim is still a haircut. It waits until after Tisha B’Av.'],
   ['After Tisha B’Av, please.','No problem. I’ll save you a chair.']]}],'Put my phone down');if(gone())return}

 /* ================= 4b. A wedding in another community (8:3): theirs marry until the end of Tammuz, and I may go and dance ================= */
 A.tone(880,.12,.08);await okay(`My phone again. ${pal}’s cousin is getting married.`,'','Read it');if(gone())return;
 cap('');await chatWith(pal,face,'My cousin’s wedding is next week, before Rosh Chodesh Av. Her family is Sephardi, and they marry until the end of Tammuz. Will you come?',[{th:'What do I write?',o:[
  ['I can’t. It’s the Three Weeks.','','Our custom is not to marry in these weeks. Theirs allows it until the end of Tammuz, and I may go to their wedding.'],
  ['I’ll come, but I won’t dance.','','I may dance too. The joy at a wedding is the joy of a mitzvah.'],
  ['I’d love to come.','Wonderful. I’ll tell her to seat us together.']]}],'Put my phone down');if(gone())return;

 /* ================= 5. Something new: no Shehecheyanu on a weekday (8:7, 8:8) ================= */
 /* the guavas on their plate, on the table (in) or on the fridge shelf */
 const plateful=()=>IMG.tw_guavas?pic('tw_guavas',110,300,300,300*META.tw_guavas[1]/META.tw_guavas[0]):`<ellipse cx="260" cy="420" rx="160" ry="30" fill="#c9a66b" ${L}/>${guava(185,385)}${guava(265,372)}${guava(340,388)}`,
  fridge=(kept1,pick)=>draw(`<rect x="-2000" y="560" width="5000" height="3000" fill="#b9824c"/>${tw_fruitTableS()}${pick?tw_touch('keep','The fridge',tw_fridgeS(),640,320):tw_fridgeS()}${kept1?IMG.tw_guavas?pic('tw_guavas',572,312,140,140*META.tw_guavas[1]/META.tw_guavas[0]):[590,640,690].map(x=>guava(x,358,.6)).join(''):pick?`<g id="tw_fruit" class="twh" aria-label="The guavas"><rect x="100" y="320" width="320" height="130" fill="#0000"/>${plateful()}${tw_dot(265,380)}</g>`:plateful()}`,'#e9d9bd',[80,100,720,480]);
 await next(900,()=>fridge(0,1));if(gone())return;
 {const right=until('weeks','The first guavas of the winter! I haven’t had one since last year.','What shall I do? To keep them, I put them in the fridge.',[['eat','Eat one now, with Shehecheyanu'],['keep','Keep them for Shabbat']],'keep',{eat:'In the Three Weeks we don’t say Shehecheyanu on a weekday. They’ll keep until Shabbat, so I wait.'}),
   fruit=$('#shul #tw_fruit');
  if(fruit)tw_drag(fruit,p=>{if(p.x<500)return false;const b=$('#shul [data-g=keep]');b&&b.onclick&&b.onclick();return true});
  await right}if(gone())return;
 A.cloth();fridge(1);
 await okay('Into the fridge they go. On Shabbat I may say Shehecheyanu.','If they would spoil before then, I’d eat one now and say it.','Out to the shops');if(gone())return;
 const rail=()=>draw(`${IMG.tw_rail?pic('tw_rail',110,40,580,580*META.tw_rail[1]/META.tw_rail[0]):`<path d="M40 120h720M210 120v62M530 120v82M590 120v82" fill="none" ${L}/>${jersey(210,260)}${socks(560,270)}<rect x="0" y="500" width="800" height="100" fill="#8a5c34"/>`}${IMG.tw_rail?'':words(210,430,'A warm jersey',34)+words(560,430,'Socks',34)}`,IMG.tw_rail?'#fefefe':'#f1e4c8',[90,100,600,350]);
 await next(960,rail);if(gone())return;
 {let c='It’s cold. What shall I buy?',s='A jersey brings Shehecheyanu. Socks don’t.';
  for(;;){q=await pickOne(c,s,[['socks','Only the socks'],['save','The jersey, for later'],['wear','The jersey, to wear now']]);if(gone())return;s='';if(q!=='wear')break;wrong();c='Wearing it for the first time brings Shehecheyanu, and that waits. What do I do?'}}
 o.jersey=q==='save'?1:0;
 await okay(o.jersey?'The jersey goes into the cupboard with its label on.':'I buy the socks. They’re small enough that there’s no Shehecheyanu.',o.jersey?'Until Av begins I may buy it, if I wear it only when Shehecheyanu may be said.':'','Friday night');if(gone())return;

 /* the Shabbat before Av: Shehecheyanu may be said (8:8) */
 await next(1170,()=>draw(`<rect x="0" y="430" width="800" height="170" fill="#fdf6e6" ${L}/><ellipse cx="400" cy="440" rx="120" ry="30" fill="#c9ccd4" ${L}/>${guava(400,390,1.3)}${[150,210].map(x=>`<path d="M${x-12} 300h24v130h-24z" fill="#fdf3da" ${L}/><image href="${IMG.flame}" x="${x-18}" y="230" width="36" height="76"/>`).join('')}`,'#2b2f55',[80,200,640,320]));if(gone())return;
 await okay('Shabbat, and Av hasn’t begun yet. I take out the first guava.','On Shabbat in these weeks I may say Shehecheyanu.','Say it');if(gone())return;
 cap('');await sayIt('ytSheh');if(gone())return;
 A.good(3);await okay('I say the fruit’s own bracha too, and taste my first guava of the year.','','Go on');if(gone())return;
 if(o.jersey){q=await pickOne('My new jersey is waiting. Av hasn’t begun.','Either is allowed.',[['today','Wear it today, with Shehecheyanu'],['after','Keep it for after Tisha B’Av']]);if(gone())return;o.wore=q==='today'?1:0;
  if(o.wore){cap('');await sayIt('ytSheh');if(gone())return}
  await okay(o.wore?'I wear it to shul, warm at last.':'It can wait. It will be something to look forward to.','','Go on');if(gone())return}

 /* ================= 6. Before Rosh Chodesh Av: no laundry or freshly washed clothes from then (8:19); stock up before (8:18) ================= */
 const made=new Set(),chair=()=>room('bed','',(made.has('wash')?`<g transform="translate(250 665)"><path d="M-80 -40h160l-18 90h-124z" fill="#c9a66b" ${L}/><path d="M-64 -40q64 -46 128 0z" fill="#eef4fa" ${L}/></g>`:'')+(made.has('wear')?[0,1,2].map(i=>shirt(320+i*82,505,['#f4f0e6','#9ab8d8','#d8a9a0'][i],1,.62)).join(''):'')+(made.has('shop')?`<g transform="translate(560 665)"><path d="M-55 -60h110l-12 110h-86z" fill="#b98552" ${L}/><path d="M-30 -60q30 -60 60 0" fill="none" ${L}/></g>`:''),400,590,500,480);
 await next(1020,chair);if(gone())return;
 await okay('Rosh Chodesh Av begins tonight. When Av arrives, we turn our joy down.','From tonight until after Tisha B’Av there’s no laundry, and no freshly washed clothes. There are a few hours left.','What shall I do?');if(gone())return;
 await several('What shall I see to before tonight?','',[['wash','Do my washing'],['wear',`Wear clean ${top}s, an hour each`],['shop','Do my big shop']],made,'That’s my afternoon',chair);if(gone())return;
 A.cloth();
 await okay(made.has('wear')?`I wear each clean ${top} for about an hour. Now they don’t count as freshly washed.`:made.has('wash')?'The washing is done and folded. It’s all freshly washed.':'I let the afternoon go by.','','A few days later');if(gone())return;

 await next(450,()=>room('bed','',me(500,760),420,540,520,500));if(gone())return;
 {let c=`It’s the Nine Days, and I need a clean ${top}.`,s='What do I do?';
  for(;;){q=await pickOne(c,s,[['drawer','A folded one from the drawer'],['wash','Run the washing machine'],...(made.has('wear')?[['worn','Take one I wore for an hour']]:[]),['floor','Drop a clean one on the floor first']]);if(gone())return;s='';
   if(q==='worn'||q==='floor')break;wrong();c=q==='drawer'?'It’s freshly washed, and in these days I don’t wear that as it is. What can I do?':'No laundry from Rosh Chodesh Av, even to wear afterwards. What can I do?'}}
 o.floor=q==='floor'?1:0;A.cloth();room('bed','',me(500,760)+(o.floor?shirt(310,710,'#9ab8d8',1,.8):''),420,540,520,500);
 await okay(o.floor?`I drop it, even tread on it a little, and then put it on. Now it isn’t freshly washed.`:`The ${top} I got ready is waiting. I put it on.`,'Underwear and socks I change as usual. Fresh sheets and towels wait.','Go on');if(gone())return;

 /* ================= 7. Supper: no meat or wine, from Rosh Chodesh Av (8:13, 8:14) ================= */
 const DISH={chicken:'Roast chicken',fish:'Fish',spud:'Potatoes cooked with chicken',pasta:'Pasta and vegetables',grape:'Grape juice',beer:'A beer'},
  WHYNOT={chicken:'No meat in the Nine Days, and chicken is meat. I put it away.',spud:'The potatoes have taken the taste of the chicken. They go too.',grape:'Grape juice counts as wine. It waits.'},
  ART={chicken:'<ellipse cx="6" rx="56" ry="40" fill="#c97b34" '+L+'/><path d="M-70 26l34 -24" stroke="#f3ead4" stroke-width="20" stroke-linecap="round"/>',fish:'<path d="M-66 0q48 -50 100 0l30 -24v48l-30 -24q-52 50 -100 0z" fill="#8ea6b8" '+L+'/><circle cx="-40" cy="-7" r="5" fill="#22303a"/>',spud:'<g fill="#c9862f" '+L+'><ellipse cx="-30" cy="8" rx="34" ry="28"/><ellipse cx="30" cy="10" rx="34" ry="27"/><ellipse cy="-24" rx="32" ry="26"/></g>',pasta:'<path d="M-72 -6q6 56 72 56t72 -56z" fill="#3f7fc4" '+L+'/><path d="M-60 -10q18 -44 36 -8t34 -12t44 16" fill="none" stroke="#e8b54a" stroke-width="12" stroke-linecap="round"/><circle cx="-14" cy="-20" r="11" fill="#d9443b"/>',grape:glass(0,45,'#6a2a6a'),beer:'<g '+L+'><path d="M-30 -55h60v105h-60z" fill="#e8b23a"/><path d="M30 -30q34 0 34 28t-34 28" fill="none"/><path d="M-34 -55q8 -26 34 -12q30 -16 34 12z" fill="#fff"/></g>'},
  set=new Set(),tbl=()=>draw(`<rect x="30" y="90" width="740" height="420" rx="30" fill="#8a5c34" ${L}/>`+Object.keys(DISH).filter(k=>set.has(k)).map(k=>{const i=Object.keys(DISH).indexOf(k);return`<g transform="translate(${170+(i%3)*230} ${210+Math.floor(i/3)*180})"><ellipse cy="14" rx="100" ry="66" fill="#f4f0e6" ${L}/>${ART[k]}</g>`}).join(''),'#e9d9bd',[20,80,760,440]);
 await next(1110,tbl);if(gone())return;
 {let c=`${pal} is coming for supper. What do I put on the table?`,s='It’s still the Nine Days.';
  for(;;){q=await several(c,s,Object.entries(DISH),set,'Call us to the table',tbl);if(gone())return;s='';
   const bad=Object.keys(WHYNOT).find(k=>set.has(k));if(bad){wrong();set.delete(bad);c=WHYNOT[bad];continue}
   if(!set.has('fish')&&!set.has('pasta')){wrong();c='We’ll want something to eat. What do I put out?';continue}
   break}}
 o.supper=set.has('fish')?'fish':'pasta';A.good(3);tbl();
 await okay(`${pal}: “This is lovely.”`,'Fish is allowed, and so is beer. Someone who is ill, even slightly, may have meat or wine if it helps.','Clear the table');if(gone())return;

 /* ================= 8. Washing and swimming (8:6, 8:21) ================= */
 await next(1020,()=>room('bath','',me(266,740,400),266,520,420,520));if(gone())return;
 const shower=v=>draw(`<rect x="250" y="40" width="300" height="50" rx="20" fill="#c9ccd4" ${L}/>`+[...Array(7)].map((_,i)=>`<path d="M${280+i*40} 110q${(i-3)*4} 140 ${(i-3)*12} 280" fill="none" stroke="${v<35?'#3f7fc4':v>65?'#e86a4a':'#8ec8d8'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="34 26"><animate attributeName="stroke-dashoffset" from="0" to="-60" dur=".5s" repeatCount="indefinite"/></path>`).join('')+(v>65?[0,1,2].map(i=>`<ellipse cx="${200+i*200}" cy="${400-i%2*80}" rx="90" ry="50" fill="#fff" opacity=".6"/>`).join(''):'')+words(400,480,v<35?'Cold':v>65?'Hot':'Lukewarm',56),'#dcebea',[140,20,520,490]);
 {let c='I’ve been out walking, and I’m sticky. It’s the Nine Days. How do I wash?',s='I slide to set the water.';
  for(;;){q=await kept(()=>new Promise(f=>{shower(90);cap(c,s);panel(`<input type="range" min="0" max="100" value="90" aria-label="How warm the water is, from cold to hot" style="width:100%;height:44px"><div class="list duo"><button class="btn" data-go>Shower like this</button><button class="btn alt" data-none>Don’t wash at all</button></div>`,0);sh();
    const r=$('#panel input');r.oninput=()=>{shower(+r.value);shulFit()};on('[data-go]',()=>f(+r.value>65?'hot':+r.value<35?'cold':'luke'));on('[data-none]',()=>f('none'))}));if(gone())return;s='';
   if(q==='luke')break;wrong();c={hot:'A hot shower is a pleasure, and that waits. I wash to get clean.',cold:'It needn’t be cold, which would be a trial of its own. Lukewarm is right.',none:'I don’t have to stay sticky. I may wash to be clean.'}[q]}}
 A.glug();shower(50);
 await okay('Lukewarm water, and soap. If my hair needs it, shampoo too.','','Get dressed');if(gone())return;
 await next(1050,()=>room('living','',me(430),600,540,600,480));if(gone())return;
 A.tone(880,.12,.08);await okay(`My phone buzzes. It’s ${pal} again.`,'','Read it');if(gone())return;
 cap('');await chatWith(pal,face,'The heated pool at the gym is open tomorrow. Come for a swim?',[{th:'What do I write?',o:[
  ['Yes, a swim sounds fun.','','From Rosh Chodesh Av there’s no swimming for pleasure.'],
  ['Yes, it counts as exercise.','','Ashkenazim don’t swim in the Nine Days, even to keep healthy.'],
  ['After Tisha B’Av. I’d love to.','It’s a date. After Tisha B’Av.']]}],'Put my phone down');if(gone())return;
 await okay('Someone whose doctor has them swim as treatment may, until the day before Tisha B’Av.','','Friday');if(gone())return;

 /* ================= 9. Shabbat Chazon (8:22), shaving (8:11), meat and wine (8:15), festive clothes after it (8:19) ================= */
 await next(960,()=>room('bed','',me(500,760),420,540,520,500));if(gone())return;
 await okay('Friday. Tomorrow is Shabbat Chazon, the Shabbat before Tisha B’Av.','It’s named for the haftarah, Yeshayahu’s vision, which begins “Chazon”.','Get ready');if(gone())return;
 if(!W){await until('weeks','I shower in lukewarm water. My chin is scratchy. Shall I shave for Shabbat?','',shuffle([['no','Leave it'],['yes','Shave for Shabbat']]),'no',{yes:'From Rosh Chodesh Av I don’t shave, even in honour of Shabbat.'});if(gone())return}
 {let c='What do I put ready for Shabbat?',s='';
  for(;;){q=await pickOne(c,s,[['fresh','My clean Shabbat clothes'],['one','Shabbat clothes, with one weekday thing'],['old','The clothes I’ve worn all week']]);if(gone())return;if(q!=='old')break;wrong();c='Shabbat has no mourning in it. I dress for Shabbat, in clean clothes.'}}
 o.one=q==='one'?1:0;A.cloth();
 await okay(o.one?'Some leave out one thing, to remember the Temple even now.':'Clean Shabbat clothes, as on any Shabbat.','','Shabbat supper');if(gone())return;
 await next(1170,()=>room('living','_n',me(430)+them(760),600,540,600,480));if(gone())return;
 await until('weeks','It’s still the Nine Days. Shall I serve chicken and wine tonight?','',shuffle([['meat','Yes, as on any Shabbat'],['fish','No, it’s still the Nine Days']]),'meat',{fish:'On Shabbat we eat meat and drink wine, as on every Shabbat of the year.'});if(gone())return;
 await next(600,()=>{shulView()});if(gone())return;
 await okay('In shul the haftarah is Yeshayahu’s warning to Jerusalem.','Ashkenazim read some of its verses to the sad tune of Eichah. I listen for the change.','Listen');if(gone())return;
 A.tone(220,1.2,.07,0,'triangle');await pause(500);if(gone())return;A.tone(196,1.2,.07,0,'triangle');
 await okay('The tune drops, and the room goes quiet. Then the usual tune comes back.','','Saturday night');if(gone())return;

 /* ================= 10. Havdalah in the Nine Days (8:14) ================= */
 const tray=c=>draw(`<rect x="60" y="420" width="680" height="60" rx="20" fill="#c9ccd4" ${L}/><path d="M160 260h120q0 100 -60 100t-60 -100z" fill="#c9ccd4" ${L}/><path d="M220 360v52M185 418h70" ${L}/>${c?`<ellipse cx="220" cy="264" rx="56" ry="12" fill="${c}" ${L}/>`:''}<path d="M350 300h100v120h-100z" fill="#c9a66b" ${L}/><path d="M350 300l50 -60 50 60z" fill="#8a5c34" ${L}/><path d="M575 420l30 -205M605 420l-30 -205" stroke="#3a2417" stroke-width="22"/><path d="M575 420l30 -205M605 420l-30 -205" stroke="#fdf3da" stroke-width="14"/><image href="${IMG.flame}" x="567" y="125" width="46" height="96"/>`,'#2b2f55',[140,110,510,380]);
 await next(1130,()=>tray(''));if(gone())return;
 /* Sam, 31 December: the custom to teach is the second in 8:14. A child of about six to nine drinks the wine, and with no such child the adult does */
 {let c='Saturday night. In the Nine Days the Havdalah wine is given to a child of about six to nine to drink.',s='There’s no child at my table tonight. What do I do?';
  for(;;){q=await pickOne(c,s,[['me','Make Havdalah, and drink it myself'],['pour','Make Havdalah, and pour the wine away'],['skip','Leave Havdalah out']]);if(gone())return;if(q==='me')break;wrong();s='';c=q==='skip'?'Havdalah is said as on any Saturday night. What do I do about the wine?':'The cup of Havdalah is drunk. With no child here, who drinks it?'}}
 o.cup='wine';tray('#8a1f33');A.glug();
 await okay('With no child here to drink it, I drink the wine myself.',W?'A woman makes Havdalah for herself when there’s no man to hear it from.':'','Make Havdalah');if(gone())return;
 cap('');await sayIt('havdalah');if(gone())return;
 A.good(4);await okay('A good week. I change out of my Shabbat clothes.','From now until after Tisha B’Av, Ashkenazim don’t wear festive clothes. The fast is this week.','Shavua tov');if(gone())return;

 /* ======== what happened ======== */
 yearEnd('The Three Weeks',[
  'I fasted on the 17th of Tammuz.',
  o.floor?'I dropped a clean one before I wore it.':'I had worn clothes ready for Av.',
  'I made Havdalah, and drank the wine myself.',
  'Tisha B’Av is this week.'],
  'Live these weeks again',()=>openYear(S.who,'weeks'))})()}
