/* ===== THE WEEK BEFORE PESACH: looking round my home, sorting the cupboard, selling, kashering, and the last chametz =====
   Sam: "when you can do, do. When you can't, show. When you can't, tell." and "It's explore and have consequences, not just go on the rails."
   A place I leave uncleaned turns up again on the last morning.
   The places, the foods, the fire, the cupboard and the kitchen are Painter's (tools/prep_before_pesach.py). My car's seat (in my car's colour), the floorboards, the foil,
   the pot with the tongs, my pan, clay dish and glasses are cut by tools/prep_painter_jan1b.py. The fridge, the basin and the form are still drawn here.
   Halachah: only Peninei Halakha, Pesah (book 4), English, ph.yhb.org.il/en/04-CC-SS. Section numbers are beside each rule below, as CC-SS.
   The sale is a paper form that I fill in and give to my Rabbi (06-04: the seller reads the contract, writes name and address clearly, gives a number,
   says where the chametz is, and does not list what is stuck to his pots). Sam: I choose by tapping the thing, so I tap the lines of the form.
   Glass. Sam, 1 January 2027: "In SA we do the 3 day soak". 11-12 has the three opinions, calls boiling water the main one, and doesn't mention a soak.
   10-13 has the soak, for things that chametz stood in cold for 24 hours, and its own example is a beer glass: a day in water, new water, a day, new water, a day.
   What was only used cold is rinsed (10-13), and glass that held hot chametz isn't settled here, so the game's glasses held cold drinks.
   The fast of the firstborn. Sam, 1 January 2027: no alarm; Daniel is a firstborn and goes to a siyum, Rachel isn't one.
   13-03 what it remembers, and that it is a custom; 13-04 who; 13-05 refreshments are served afterwards, and a firstborn who shares in them no longer has to fast.
   The brachot are Mezonot and then Shehakol
   (Peninei Halacha, Berakhot 9:8, as in meal.js).
   The text that was here before is kept: git show doors:src/items/pesach-the-week-before.js */
YEAR.prep={n:'The week before Pesach',s:'Cleaning, selling and making the kitchen ready',b:'Peninei Halacha',src:'Pesach 4 to 13',c:'#2c4a7c',own:1,p:[],go:beforePesach};
THUMB.prep=()=>`<img src="${IMG.kit}" alt="" style="object-position:50% 60%"><svg viewBox="-60 -70 120 120"><circle r="50" fill="#fdf7e8cc"/><path d="M-30 -18h60v48h-60z" fill="#b98552" stroke="#4a2c14" stroke-width="3"/><path d="M-32 2l64 -8v14l-64 8z" fill="#e8d9a0" stroke="#8a7750" stroke-width="2"/><path d="M0 -18v48" stroke="#4a2c14" stroke-width="3"/></svg>`
{const m=MONTHS.find(q=>q[0]==='Nisan')[2];m.unshift('prep')}

function beforePesach(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',o={missed:[]};let q;
 const L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  wrong=()=>{A.no();helped('prep')},
  clk=()=>$('#clk').textContent=clock(),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await wait(250)},
  /* a picture with one part of it (box) kept between the words and the buttons */
  scene=(W0,H0,inner,box)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(.1,Math.min((vw-8)/w,(b-t)/h,2));
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();clk()},
  /* a room or the street goes on past the edge of its painting: ceiling or sky above, floor or road below */
  past=(k,h=800)=>{const[u,d]={living:['#f0e6d3','#c9a27a'],bed:['#efe2cf','#d8b48a'],kit:['#f3e6cf','#d3ac7d'],street:['#bcd6e6','#cdbfa8']}[k];return`<path d="M-2000 -2000H3500V20H-2000z" fill="${u}"/><path d="M-2000 ${h-20}H3500V3000H-2000z" fill="${d}"/>`},
  /* my own drawings are 800 by 600, on a plain ground that fills the screen */
  draw=(inner,bg='#d9c3a0',box=[0,0,800,600])=>scene(800,600,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${inner}`,box),
  put_=(id,s)=>{const e=$('#shul #'+id);if(e)e.innerHTML=s},
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,
  tag=(x,y,t,sz=34)=>`<g pointer-events="none"><rect x="${x-t.length*sz*.27-12}" y="${y-sz}" width="${t.length*sz*.54+24}" height="${sz*1.35}" rx="${sz*.6}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/>${words(x,y,t,sz)}</g>`,
  tick=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="30" fill="#4e8a4a" stroke="#fff6e2" stroke-width="5"/><path d="M${x-14} ${y}l10 11l19 -22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`,

  /* a painting behind, with its own wall and floor going on past its edges */
  behind=(n,x,y,w,u,d)=>`<path d="M-2000 -2000H3000V${y+40}H-2000z" fill="${u}"/><path d="M-2000 ${y+40}H3000V3000H-2000z" fill="${d}"/>${pic(n,x,y,w,w*META[n][1]/META[n][0])}`,
  /* a painted thing in the middle of a space W by H, with its foot at b */
  fit=(n,W=150,H=116,b=58)=>{const[w,h]=META[n],k=Math.min(W/w,H/h);return pic(n,-w*k/2,b-h*k,w*k,h*k)},
  BITS={crumb:'bf_crumbs',bisc:'bf_bisc',rusk:'bf_rusk',slice:'bf_slice',bread:'bf_slice'},

  /* ---- what I clean with my finger. Each bit goes when I brush over it or tap it ---- */
  bit=([x,y,k,w=78])=>BITS[k]?`<g transform="translate(${x} ${y})">${fit(BITS[k],w,w,w*.3)}</g>`
   :k==='smear'?`<path d="M${x-40} ${y}q20 -26 44 -8t34 6q-10 26 -40 18t-38 -16z" fill="#7a4a1e" opacity=".6"/>`
   :food(k,x,y,w),
  scrub=(c,sub,bg,bits)=>kept(()=>new Promise(f=>{const m=run;draw(bg+bits.map((b,i)=>`<g class="bit" data-b="${i}" tabindex="0" role="button" aria-label="Something to clean away" style="cursor:pointer">${bit(b)}<circle cx="${b[0]}" cy="${b[1]}" r="46" fill="#0000"/></g>`).join(''));
   cap(c,sub);panel('<p class="und" role="status">I brush it away with my finger.<small>I tap, or wipe across.</small></p>',0);document.body.className='pan sh';shulFit();
   const sv=$('#shul svg');sv.style.touchAction='none';let left=bits.length,down=0,done=0;
   const take=e=>{if(done||m!==run||!e||e.dataset.gone)return;e.dataset.gone=1;e.remove();left--;A.noise(1400,.08,.08,0,.8);if(!left){done=1;A.good(2);setTimeout(()=>{if(m===run){sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;f(1)}},350)}},
    wipe=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());$$('#shul .bit').forEach(g=>{const b=bits[+g.dataset.b];if(Math.hypot(p.x-b[0],p.y-b[1])<55)take(g)})};
   sv.onpointerdown=e=>{down=1;wipe(e)};sv.onpointermove=e=>{if(down)wipe(e)};sv.onpointerup=sv.onpointercancel=sv.onpointerleave=()=>down=0;
   $$('#shul .bit').forEach(g=>{g.onclick=()=>take(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();take(g)}}})})),

  /* ---- I press on the picture and keep pressing. What I've done stays if I let go. The bar below does the same from a keyboard ---- */
  hold=(c,sub,label,show,ms=1500)=>kept(()=>new Promise(f=>{const m=run,P=$('#shul');let lv=0,down=0,done=0;show(0);cap(c,sub);
   panel(`<div data-pr tabindex="0" role="button" aria-label="${label}"><p class="und" role="status">I press on the picture and hold.<small data-s></small></p><div class="shade" role="meter" aria-label="How far I’ve got" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style="width:0%"></i></div></div>`,0);document.body.className='pan sh';shulFit();
   const b=$('#panel [data-pr]'),end=()=>{clearInterval(tm);P.removeEventListener('pointerdown',go);removeEventListener('pointerup',stop);removeEventListener('pointercancel',stop)},
    stop=()=>{if(down&&!done&&b.isConnected)$('#panel [data-s]').textContent='Not finished yet. I keep holding.';down=0},
    go=e=>{if(done||down)return;e.preventDefault();down=1;A.on()},
    tm=setInterval(()=>{if(m!==run||!b.isConnected)return end();if(!down||done)return;lv=Math.min(1,lv+40/ms);show(lv);const i=$('#panel .shade i');i.style.width=lv*100+'%';i.parentNode.setAttribute('aria-valuenow',Math.round(lv*100));if(lv>=1){done=1;end();A.good(2);setTimeout(()=>{if(m===run)f(1)},300)}},40);
   P.addEventListener('pointerdown',go);b.onpointerdown=go;addEventListener('pointerup',stop);addEventListener('pointercancel',stop);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop})),

  /* ---- my phone ---- */
  phone_=(body,btns)=>{cap('');panel(`<div class="dev"><div class="pscr">${bar()}<div class="app th"><div class="phd">${avDot(ASKS.rabbi.av)}<b>${ASKS.rabbi.n}</b></div><div class="ms1">${body}${btns.map(([k,t],i)=>`<button class="btn${btns.length>1?' alt':''}" data-v="${k}" style="margin-top:8px;flex:none${btns.length>1?';background:#3a4a7a':''}">${t}</button>`).join('')}</div></div></div></div>`,0);document.body.className='pan sh';$('#panel .ms1').scrollTop=9999},
  step_=(body,btns)=>kept(()=>new Promise(f=>{phone_(body,btns);on('[data-v]',b=>{A.tick();f(b.dataset.v)})})),
  bub=(t,me)=>`<p class="bub${me?' me':''}" style="flex:none">${t}</p>`;

 /* ================= 1. where might chametz be? ================= */
 S.L=S.Ls=1;NO=0;
 const BOX={living:[60,300,1000,470],bed:[40,200,750,560],street:[150,350,900,520]};
 const day=(k,x='',box=BOX[k])=>k==='street'?scene(1190,898,past('street',898)+`<image href="${IMG.street}" width="1190" height="898"/>${thingAt('street','car2_s',560,889)}${x}`,box):scene(ROOMS[k][1],800,past(k)+roomPic(k,'')+x,box);
 await next(600,()=>day('living'));if(gone())return;
 /* chametz: 02-03. None of it mine at home: 03-02 */
 await okay('It’s the week before Pesach. Soon there must be no chametz of mine at home.','Chametz is wheat, barley, oats, rye or spelt that has risen, like bread and cake.','Look round my home');if(gone())return;

 const /* Painter's coat, cut out of his close picture. It hangs on a hook on the cupboard door */
  coat=`<clipPath id="ppcoat"><path d="M308 0L289 44L245 140L196 367L170 469L172 525L219 546L201 744L271 779L315 802L437 796L569 770L551 595L612 574L604 507L569 332L546 140L525 70L441 14L420 0z"/></clipPath><path d="M691 232v24" stroke="#3a2417" stroke-width="6" stroke-linecap="round"/><g transform="translate(612 250) scale(.212)"><g clip-path="url(#ppcoat)">${pic('bp_coat',0,0,840,840)}</g></g>`,
  jeans=`<g ${L}><path d="M436 462L508 458L516 486L522 602L487 606L478 512L470 608L434 606L430 490z" fill="#5b7fb0"/><path d="M433 476L512 472" fill="none" stroke-width="3"/><path d="M472 474L477 512M440 478q4 18 18 18M505 474q-2 18 -16 19M434 592l37 2M487 592l35 -3" fill="none" stroke="#2f4a74" stroke-width="2.5"/></g>`,
  desk=`<g ${L}><path d="M60 640h220v22H60z" fill="#b98552"/><path d="M76 662v96M264 662v96" fill="none" stroke-width="12"/><rect x="100" y="662" width="140" height="40" fill="#c99a63"/><circle cx="170" cy="682" r="6" fill="#3a2417"/></g>`,
  /* each is set so that the place to clean is in the middle of 800 by 600 */
  seatBg=behind('bp_seat',-130,-380,1000,'#f2e3cb','#e6d3b6'),bagBg=behind('bp_bag',-165,-293,1037,'#c9975c','#c9975c'),
  coatBg=behind('bp_coat',-264,-436,1276,'#f3e4cc','#d9a66c'),drawBg=behind('bp_desk',-150,-283,1100,'#f2e3cb','#d8b088'),
  carBg=behind('bp_car_'+(W?'w':'m'),-78,-290,1000,'#cdb893','#3b302a'),
  /* the floorboards go on above and below, turned over each time, and there's dirt in the two wide gaps */
  floorBg=[-1,0,1].map(i=>`<g transform="translate(0 ${300+i*1000}) scale(1 ${i?-1:1})">${pic('bp_floor',-100,-500,1000,1000)}</g>`).join('')+[[250,171,46],[415,172,34],[610,171,50],[330,546,40],[540,546,52]].map(([x,y,w])=>`<g opacity=".9">${bit([x,y-w*.12,'crumb',w])}</g>`).join('');
 /* places: room, the tap box, its name, what I think, the close-up, what is in it, what I say after. None of the last three: it can be left */
 const PL={
  seat:['living',[70,420,210,150],'The window seat','By the cushions on the window seat. I sit there with tea and a sandwich.',seatBg,[[225,350,'slice',130],[380,295,'crumb'],[520,245,'crumb'],[660,195,'crumb']],'A piece of bread, bigger than an olive. That’s the sort of piece I’m really hunting.'], /* 04-04, 04-06 */
  bag:['living',[850,600,130,110],'My bag','My work bag. I often carry my lunch in it.',bagBg,[[300,300,'rusk',150],[490,290,'crumb'],[420,385,'crumb']],'A rusk at the bottom. A bag that I put food in needs looking at.'], /* 04-04 */
  gaps:['living',[470,688,270,108],'The floor gaps','The gaps between the floorboards. Anything down there is too dirty to eat, so I needn’t dig for it.'], /* 04-06 */
  coat:['bed',[636,255,110,210],'My coat','My coat. I do slip a biscuit into the pocket now and then.',coatBg,[[400,200,'bisc',120],[440,310,'crumb'],[385,410,'crumb']],'A biscuit. If I never put food in my pockets, I wouldn’t need to look.'], /* 04-04 */
  drawer:['bed',[70,630,210,100],'My desk drawer','My desk drawer. There are crackers in it for late nights.',drawBg,[[260,300,'crack',150],[460,350,'crumb'],[610,280,'crumb']],'Crackers, and their crumbs. Anywhere I sometimes take food needs looking at.'], /* 04-04 */
  robe:['bed',[700,466,100,130],'My clothes cupboard','My cupboard of clean clothes. I don’t eat near it and there are no children here, so I can leave it.'], /* 04-04 */
  jeans:['bed',[415,440,140,110],'Washed jeans','These jeans were washed, and I emptied the pockets first. Nothing to do.'], /* 04-04 */
  car:['street',[330,660,460,226],'My car','My car. I often eat on the way to work.',carBg,[[372,372,'bagel',150],[300,232,'crumb'],[560,250,'crumb'],[250,452,'crumb'],[540,420,'crumb']],'A bagel by the seat. A car that I eat in needs cleaning.']}; /* 04-04 */
 const NAME={living:'Living room',bed:'Bedroom',street:'My street'},FOODP=['seat','bag','coat','drawer','car'],done=new Set(),seen=new Set();
 const thumb=k=>`<svg viewBox="0 0 ${k==='street'?1190:ROOMS[k][1]} 800" width="56" height="40" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="border-radius:8px;vertical-align:middle">${k==='street'?`<image href="${IMG.street}" width="1190" height="898"/>`:roomPic(k,'')}</svg>`;
 let at='living',say='Where might chametz be?',sub='I tap a place. I can go from room to room.';
 const places=()=>{const x=(at==='bed'?coat+jeans+desk:at==='living'?pic('o_bag',868,628,100,75):'')+Object.entries(PL).filter(p=>p[1][0]===at).map(([k,p])=>{const[a,b,w,h]=p[1],cx=a+w/2;return TP(k,a,b,w,h,p[2])+(done.has(k)?tick(cx,b+h/2):'')}).join('');day(at,x);
  $$('#shul .tp circle').forEach(c=>{c.setAttribute('r',20);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',7)});$$('#shul .tp').forEach(e=>{if(done.has(e.dataset.g))e.querySelector('circle').remove()})};
 for(;;){places();q=await kept(()=>new Promise(f=>{cap(say,sub);panel(`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${Object.keys(NAME).filter(k=>k!==at).map(k=>`<button class="btn alt" data-v="${k}" style="padding:6px 4px;font-size:14px;line-height:1.2;margin:0">${thumb(k)}<br>${NAME[k]}</button>`).join('')}<button class="btn" data-v="end" style="padding:6px 4px;font-size:14px;line-height:1.2;margin:0">I’ve finished</button></div>`,0);document.body.className='pan sh';shulFit();
   on('[data-v]',b=>{A.tick();f(b.dataset.v)});$$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=k=>k.key==='Enter'&&f(e.dataset.g)})}));if(gone())return;sub='';
  if(NAME[q]){at=q;A.step();say=NAME[q]+'.';continue}
  if(q==='end'){const miss=FOODP.filter(k=>!done.has(k));if(!miss.length)break;wrong();
   q=await pickOne('There’s still somewhere I take food that I haven’t cleaned.','',[['more','Look some more',1],['leave','Leave it for now']]);if(gone())return;if(q==='more'){say='Where else do I eat, or carry food?';continue}o.missed=miss;break}
  const p=PL[q];if(!p)continue;A.tick();
  if(!p[4]){seen.add(q);done.add(q);if(q==='gaps')draw(floorBg);else places();await okay(p[3],'');if(gone())return;say='Where else?';continue}
  if(done.has(q)){say='That one’s clean. Where else?';continue}
  await scrub(p[3],'',p[4],p[5]);if(gone())return;done.add(q);draw(p[4]+tick(400,300));await okay(p[6],'');if(gone())return;say='Where else?'}
 /* where food goes on Pesach, not a crumb: 04-06 */
 await next(640,()=>day('living','',[300,380,600,380]));if(gone())return;
 await scrub('My table is where food will go on Pesach. Not even one crumb may stay.','Peninei Halacha, Pesach 4:6',`<ellipse cx="400" cy="300" rx="370" ry="260" fill="#b98552" ${L}/><ellipse cx="400" cy="300" rx="330" ry="225" fill="none" stroke="#8a5c34" stroke-width="4"/>`,[[220,200,'crumb'],[400,140,'smear'],[570,230,'crumb'],[300,370,'smear'],[520,420,'crumb'],[400,290,'crumb']]);if(gone())return;

 /* ================= 2. the food cupboard ================= */
 /* kitniyot: 09-04, and it may stay in the house: 09-05 */
 await next(700,()=>scene(1200,800,past('kit')+roomPic('kit',''),[150,150,900,560]));if(gone())return;
 await okOn('Ashkenazim don’t eat kitniyot on Pesach: rice, lentils and foods like them.','It isn’t chametz, and it may stay in the house.','The food cupboard',[240,262,150,110]);if(gone())return;
 const S_=(d,f)=>`<path d="${d}" fill="${f}" ${L}/>`,
  CAKE=S_('M-52 -8h104v48h-104z','#e8b96a')+S_('M-52 -8q10 -24 26 -12q12 -22 28 -8q18 -18 28 2q20 -6 22 18z','#a3503c')+'<circle cy="-36" r="9" fill="#d9443b"/>',
  ART={bread:fit('bf_bread'),cake:fit('bf_bisc'),pasta:fit('bf_pasta'),beer:fit('bf_beer'),matza:fit('bf_matza'),potato:fit('bf_potato'),flour:fit('bf_flour'),
   eggs:fit('bf_eggs'),rice:fit('bf_rice'),lentils:fit('bf_lentils'),chickpeas:fit('bf_tin'),flakes:fit('bf_flakes')};
 /* examples from the source: chametz 02-03 (bread), 06-03 (pasta), 07-04 (beer), 11-06 (pastries, cakes); matza 02-03; potato flour and potatoes 09-04; eggs bought before Pesach 08-06; kitniyot 09-04 */
 const FOOD={bread:['Bread','sell'],rice:['Rice','kit'],matza:['Matza','fine'],beer:['Beer','sell'],potato:['Potatoes','fine'],lentils:['Lentils','kit'],cake:['Biscuits','sell'],eggs:['Eggs','fine'],flakes:['Corn flakes','kit'],pasta:['Pasta','sell'],chickpeas:['Chickpeas','kit'],flour:['Potato flour','fine']},
  BIN={sell:['Use up or sell','#a3503c'],fine:['Fine for Pesach','#4e8a4a'],kit:['Kitniyot','#8a6a2c']},placed=new Set();
 const WHY=(k,b)=>{const[n,r]=FOOD[k],many=['cake','potato','eggs','flakes','lentils','chickpeas'].includes(k),is=many?'are':'is',it=many?'They’re':'It’s',its=many?'They go':'It goes';
  if(r==='sell')return b==='fine'?`${n} ${is} chametz, made from grain that has risen. Not for Pesach.`:`Kitniyot are things like rice and lentils. ${n} ${is} chametz.`;
  if(r==='kit')return b==='sell'?`${n} ${is} kitniyot, not chametz. ${many?'They':'It'} may stay in the house.`:`Ashkenazim don’t eat ${n.toLowerCase()} on Pesach. ${its} with the kitniyot.`;
  return b==='sell'?`${n} ${is==='are'?'aren’t':'isn’t'} chametz. ${many?'They':'It'} can stay out for Pesach.`:`${n} ${is==='are'?'aren’t':'isn’t'} kitniyot. ${it} fine for Pesach.`};
 await handsOn({W:800,H:900,box:[4,0,792,890],bg:'#8a6a50',say:'Where does each one belong?',sub:'Three boxes: to sell, for Pesach, and kitniyot.',
  back:()=>`${bookRoom('kit',800,-460,1.3)}<rect x="6" y="0" width="788" height="600" fill="#b98552" ${L}/>`+[196,394,592].map(y=>`<path d="M6 ${y}h788" stroke="#6b452a" stroke-width="12"/>`).join('')+Object.entries(BIN).map(([k,[t,c]],i)=>{const x=18+i*260,l=[...placed].filter(f=>FOOD[f][1]===k);return`${bd_sh(x+122,884,120)}<path d="M${x} 690h244v190h-244z" fill="#6b452a" ${L}/>${l.map((f,j)=>`<g transform="translate(${x+36+j*58} 706) scale(.62)">${ART[f]}</g>`).join('')}<path d="M${x-8} 732h260l-12 150h-236z" fill="#c99a63" ${L}/><rect x="${x+12}" y="770" width="220" height="58" rx="8" fill="${c}"/>${words(x+122,809,t,t.length>14?27:29,'#fff')}`}).join(''),
  things:()=>Object.entries(FOOD).map(([k,[n]],i)=>{const x=104+(i%4)*197,y=80+Math.floor(i/4)*198;return placed.has(k)?null:{k:'f_'+k,x:x-95,y:y-74,w:190,h:184,dot:0,name:n,art:`<rect x="${x-95}" y="${y-74}" width="190" height="184" rx="16" fill="#fff6e2" opacity=".82"/><g transform="translate(${x} ${y})">${ART[k]}</g>${words(x,y+88,n,30)}`}}),
  places:()=>Object.fromEntries(Object.entries(BIN).map(([k,[t]],i)=>[k,[14+i*260,690,252,196,t]])),
  drop:(k,b,ui)=>{const f=k.slice(2);if(b!==FOOD[f][1]){helped('prep');ui.say(WHY(f,b),'',1);return false}placed.add(f);A.cloth();ui.say('');if(placed.size===12){A.good(2);ui.busy=1;setTimeout(()=>ui.done(),700)}return true}});if(gone())return;
 /* factory food needs certification for Pesach: 08-04 */
 await okay('All sorted. Anything from a factory that I’ll eat on Pesach, I buy certified for Pesach.','','Sell some of it');if(gone())return;

 /* ================= 3. selling ================= */
 /* a real sale, through the rabbi: 06-03, 06-04 */
 await next(780,()=>day('living'));if(gone())return;
 await okay('Some chametz I’d like to keep. My Rabbi can sell it for me to someone who isn’t Jewish.','Over Pesach it really is theirs. His form is on my table.','Read the form');if(gone())return;
 /* 06-04: read it, name and address, a number to reach me, where it is, and nothing stuck to my pots. I tap the lines of the form */
 {const f={name:0,num:0,where:0,sign:0},ink=(x,y,n)=>`<path d="M${x} ${y}${[...Array(n)].map((_,i)=>`q${9+i%3*3} ${i%2?16:-16} ${20+i%3*4} 0`).join('')}" fill="none" stroke="#2c3f8a" stroke-width="4" stroke-linecap="round"/>`,
   line=(k,y,t,h=50)=>`${words(130,y-9,t,23).replace('text-anchor="middle"','text-anchor="start"')}<rect x="130" y="${y}" width="540" height="${h}" rx="6" fill="#fffdf6" stroke="#8a7750" stroke-width="2.5"/>`+TP(k,130,y-8,540,Math.max(67,h+10),t),
   box=(k,y,t,on1)=>`<rect x="134" y="${y}" width="34" height="34" rx="5" fill="#fffdf6" stroke="#8a7750" stroke-width="2.5"/>${on1?'<path d="M140 '+(y+17)+'l9 10l16 -21" fill="none" stroke="#2c3f8a" stroke-width="6" stroke-linecap="round"/>':''}${words(184,y+26,t,23).replace('text-anchor="middle"','text-anchor="start"')}`+TP(k,130,y-15,540,65,t),
   form=()=>`<rect x="100" y="8" width="600" height="744" rx="8" fill="#f8efd8" ${L}/>${words(400,58,'Sale of chametz',36)}${['I ask my Rabbi to sell all my chametz for me.','The sale is complete, and the buyer may come','and take what he has bought.'].map((t,i)=>words(400,98+i*27,t,21,'#4a3a2a')).join('')}`
    +line('name',208,'Name and address',62)+(f.name?ink(150,232,9)+ink(150,256,13):'')+line('num',316,'Phone number',46)+(f.num?ink(150,341,7):'')
    +words(130,408,'Where the chametz is',23).replace('text-anchor="middle"','text-anchor="start"')+box('any',428,'Somewhere at home',0)+box('cup',493,'The upper left kitchen cupboard',f.where)+box('pots',558,'And what is stuck to my pots',0)
    +line('sign',638,'Signed',56)+(f.sign?ink(160,668,8):''),
   show=()=>draw(form(),'#b98552',vh<640?[90,196,620,556]:[90,0,620,760]);
  let c='“I ask my Rabbi to sell all my chametz for me. The sale is complete, and the buyer may come and take what he has bought.”',s2='I fill it in. I tap a line of the form.';
  for(;;){show();$$('#shul .tp circle').forEach(e=>e.remove());q=await pickOne(c,s2,[]);if(gone())return;s2='';
   if(q==='name'){f.name=1;A.page();c='My name and address, written clearly. The buyer needs to know who I am and where I live.'}
   else if(q==='num'){f.num=1;A.page();c='My phone number, so that the buyer can reach me.'}
   else if(q==='any'){wrong();c='It’s proper to say exactly where it is.'}
   else if(q==='cup'){f.where=1;A.tick();c='The upper left kitchen cupboard.'}
   else if(q==='pots'){wrong();c='Nobody buys what’s stuck to a pot, and it isn’t put on the form.'}
   else if(q==='sign'){if(!f.name){wrong();c='The buyer needs to know who is selling. My name and address go in first.'}else if(!f.num){wrong();c='If the buyer wants to come for what’s his, he has to be able to reach me. My number goes in first.'}else if(!f.where){wrong();c='The form has to say where the chametz is.'}else{f.sign=1;A.page();break}}}
  show();$$('#shul .tp').forEach(e=>e.remove());await okay('Signed. Name, address, number and the upper left cupboard: all my chametz.','','Take it to my Rabbi');if(gone())return;
  {/* in front of the shul, over the low wall. I give him the form, and then it's in his hand */
   let his=0;const paper=(x,y,z,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z}) translate(-400 -380)" pointer-events="none">${form().split('class="tp"').join('').replace(/<circle [^>]*>/g,'')}</g>`,[rw,rh]=META.rb_show,H=430;
   await next(790,()=>{$('#shul').innerHTML=''});if(gone())return;
   await byHand({W:1200,H:1100,box:[420,270,560,790],bg:'#a89c84',say:'I give the form to my Rabbi.',
    back:()=>pic('out',-300,-418,1800,1200)+`<ellipse cx="842" cy="742" rx="70" ry="10" fill="#3a2417" opacity=".28"/>`+pic('rb_show',842-H*rw/rh/2,744-H,H*rw/rh,H)+(his?paper(914,478,.17,6):'')+`<path d="M-900 782H2100V1080H-900z" fill="#d8cdb4" ${L}/><path d="M-900 1080H2100V2800H-900z" fill="#a89c84" ${L}/>${stones8(1110,'#b9ae97','#857a64')}`,
    things:()=>his?[]:[{k:'form',x:560,y:790,w:220,h:280,dot:0,name:'The form',art:`<path d="M556 802L790 786L806 1066L570 1082z" fill="#3a2417" opacity=".22"/>`+paper(670,930,.36,-4)}],
    places:()=>({rabbi:[730,300,230,450,'My Rabbi']}),drop:(k,p,ui)=>{his=1;A.page();A.good(3);ui.say('“I’ll sell it with everyone else’s. Shut it away, and label the door. Chag sameach.”');return true},
    bar:()=>his?['Chag sameach',ui=>ui.done('ok')]:null});if(gone())return}}

 /* the cupboard: 06-03 (pasta, flavoured medicine), 06-04 (label and close), 09-05 (kitniyot may stay) */
 const inn=new Set();
 const MED=S_('M-24 -30h48v78h-48z','#8a4a6a')+S_('M-16 -50h32v20h-32z','#f1ead8')+S_('M-24 -6h48v28h-48z','#fdf6e6')+'<path d="M-10 8h20M0 -2v20" stroke="#d9443b" stroke-width="7"/>';
 /* 6.5 pixels to a centimetre: the cupboard is about 90 high */
 const CUPN={pasta:'bf_pasta',beer:'bf_bottle',rice:'bf_rice',matza:'bf_matza'},inCup=(k,x,y)=>k==='med'?`${bd_sh(x,y,34)}<g transform="translate(${x} ${y-62}) scale(1.3)">${MED}</g>`:`<g data-cm="6.5">${nearAt(6.5,CUPN[k],x,y)}</g>`,
  strip=(y,t)=>t>0?`<svg x="342" y="${y}" width="${112*Math.min(1,t)}" height="42" overflow="hidden">${pic('bp_tape',0,0,112,42,'preserveAspectRatio="none"')}</svg>`:'',
  cup=(...a)=>draw(cupArt(...a),'#ecd8b8',[30,30,740,560]),cupArt=(tape=0,label='',shut=0)=>behind(shut?'bp_cupshut':'bp_cup',20,-50,760,'#ecd8b8','#ecd8b8')
   +(shut?'':[...inn].map((k,i)=>inCup(k,[245,400,552][i%3],i<3?326:554)).join(''))+strip(236,tape*2)+strip(374,tape*2-1)
   +(label?`<rect x="238" y="128" width="324" height="84" fill="#fff" ${L}/>`+words(400,183,label,40):'');
 const OUT=[['pasta','The pasta'],['beer','The beer'],['med','Flavoured medicine'],['rice','The rice'],['matza','The matza']];let shut=0,taped=0,lab='';
 const LAB={sold:['“Sold chametz”','Sold chametz',190],food:['“Food”','Food',560]},roll=`${bd_sh(150,770,62)}<g ${L}><ellipse cx="150" cy="720" rx="60" ry="52" fill="#b9cfe2"/><ellipse cx="150" cy="720" rx="26" ry="22" fill="#8a7750"/><path d="M206 738l52 22l-10 16l-60 -14" fill="#b9cfe2"/></g>`;
 await next(800,()=>{$('#shul').innerHTML=''});if(gone())return;
 await handsOn({W:800,H:820,box:[20,14,760,800],bg:'#ecd8b8',say:'What goes in the closed cupboard?',sub:'It’s what I’m selling.',back:()=>cupArt(taped,lab,shut)+`<path d="M-2000 640H3000V760H-2000z" fill="#a8703f" ${L}/><path d="M-2000 760H3000V3000H-2000z" fill="#8a5a32"/>`,
  things:()=>!shut?[...OUT.filter(([k])=>!inn.has(k)).map(([k,n])=>{const x=92+OUT.findIndex(q=>q[0]===k)*154;return{k,x:x-76,y:560,w:152,h:170,name:n,art:inCup(k,x,716)}}),
    {k:'door',x:655,y:30,w:115,h:560,name:'The cupboard doors, to close them',art:'',tap:ui=>{const m=['pasta','beer','med'].find(k=>!inn.has(k));if(m){helped('prep');return ui.say({pasta:'The pasta is still on the side. It’s chametz.',beer:'The beer is still out. It’s chametz too.',med:'The medicine may have a little chametz in it. It goes in too.'}[m],'',1)}shut=1;A.latch();ui.say('Now the tape.');ui.draw()}}]
   :taped<1?[{k:'tape',x:84,y:650,w:180,h:130,name:'The roll of tape',art:roll}]:lab?[]:Object.entries(LAB).map(([k,[n,t,x]])=>({k,x:x-150,y:650,w:300,h:100,dot:0,name:'A label, '+n,art:`<rect x="${x-146}" y="656" width="292" height="86" fill="#fff" ${L}/>${words(x,712,t,38)}`})),
  places:k=>k==='tape'?{across:[240,200,320,250,'Across both doors']}:LAB[k]?{front:[170,90,460,440,'The front of the doors']}:{in:[150,90,490,480,'The cupboard']},
  drop:(k,p,ui)=>{if(k==='tape'){ui.busy=1;ui.say('');(async()=>{for(let i=1;i<=12;i++){taped=i/12;ui.draw();A.noise(2600,.05,.05,0,.8);await wait(45);if(gone())return}ui.busy=0;ui.say('What do I stick on it?');ui.draw()})();return true}
   if(k==='food'){helped('prep');ui.say('It’s best to say what it is, so I don’t open it by mistake on Pesach.','',1);return false}
   if(k==='sold'){lab='Sold chametz';A.cloth();ui.say('');ui.busy=1;setTimeout(()=>ui.done(),900);return true}
   if(k==='rice'||k==='matza'){helped('prep');ui.say(k==='rice'?'Rice is kitniyot. It may stay in the house, so it doesn’t need selling.':'The matza is for Pesach. It stays out.','',1);return false}inn.add(k);A.cloth();ui.say('');return true}});if(gone())return;
 cup(1,'Sold chametz',1);A.good(3);await okay('Sold chametz. I won’t open that door until after Pesach.','','On to the kitchen');if(gone())return;

 /* ================= 4. kashering ================= */
 /* each thing the way it took chametz in: 10-06. Clean first: 10-09. Hob 11-02, oven 11-03, sink and counters 11-01, fridge 11-07,
    cutlery and non-stick 11-08 (a day unused or soap, then a cold rinse: 10-11), earthenware 11-11, glass 11-12 */
 const flames=(x,y,v,r=40)=>v?[...Array(12)].map((_,i)=>{const a=i*Math.PI/6+.2,X=x+Math.cos(a)*r*1.05,Y=y+Math.sin(a)*r*.5,h=r*(.6+.22*Math.sin(v*40+i*2));return`<path d="M${X-r*.15} ${Y}Q${X-r*.15} ${Y-h*.5} ${X} ${Y-h}Q${X+r*.15} ${Y-h*.5} ${X+r*.15} ${Y}Q${X} ${Y+r*.14} ${X-r*.15} ${Y}z" fill="#3f8fe6" stroke="#1f5fae" stroke-width="2" opacity=".9"/>`}).join(''):'',
  BURN=[[284,342,32],[512,342,30],[277,432,48],[523,436,28]],
  part=(n,x,y,w,h,v)=>v>0?`<svg x="${x}" y="${y}" width="${w*Math.min(1,v)}" height="${h}" overflow="hidden">${pic(n,0,0,w,h,'preserveAspectRatio="none"')}</svg>`:'',
  /* the bars stand against the wall to be cleaned, and wrapped or heated. Then they lie on the burners again, and the flames burn */
  hob=(v=0,foil=0,lie=0)=>behind(lie?'bp_hob0':'bp_hob',-2,-126,803,'#dcb27a','#dcb27a')
   +(lie?BURN.map(([x,y,r])=>flames(x,y,lie>.5?0:v||.01,r)).join('')+pic(foil?'bp_gratefoil':'bp_grate',166,278,470,211,'preserveAspectRatio="none"'):foil?part('bp_gratefoil',176,8,452,290,v):v?`<g opacity="${v}">${pic('bp_gratehot',176,8,452,290,'preserveAspectRatio="none"')}</g>`:''),
  oven=(v=0,shut=v)=>shut?`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#dfb681"/>${pic('bp_oven1',124,-214,552,1146)}<rect x="236" y="206" width="346" height="312" rx="14" fill="#ff7a2a" opacity="${v*.6}"/>`:behind('bp_oven',0,-301,800,'#e0b783','#d9a870'),
  /* the bottom and sides of the sink, the counter by it, and the counter farther off */
  sink=(lit='',foil=0)=>{const a=(k,d)=>lit.includes(k)?`<path d="${d}" fill="#7fc8ee" opacity=".5" fill-rule="evenodd"/>`:'';return behind('bp_sink',0,-225,800,'#dcb27a','#dcb27a')+a('far','M-3 146H126V470H-3z')+a('near','M126 146H240V470H126z')+a('walls','M272 168H780L796 414H256zM326 262L302 398H748L720 262z')+a('bottom','M326 262H720L748 398H302z')
    +(foil&1?pic('bp_foilc',0,133.5,800,376):'')+(foil&2?'<path d="M286 176H766Q780 176 781 190L792 392Q793 410 776 410H276Q259 410 260 392L271 190Q272 176 286 176zM322 256L300 392H752L726 256z" fill="#d85f48" stroke="#3a2417" stroke-width="5" fill-rule="evenodd"/><path d="M322 256H726L752 392H300z" fill="#e57a62" stroke="#3a2417" stroke-width="4"/>':'')},
  /* the water comes out at the left of the picture: x,y is where it falls */
  kettle=(x,y,v)=>{const h=cmOf('bk_kettle')*7.5,w=h*META.bk_kettle[0]/META.bk_kettle[1];return`<g data-cm="7.5">${pic('bk_kettle',x-w*.05,y-h+Math.sin(v*18)*3,w,h)}</g>`},
  fridge=`<rect x="160" y="10" width="480" height="580" rx="30" fill="#e8ecf2" ${L}/><rect x="195" y="45" width="410" height="510" fill="#cfdbe8" ${L}/><path d="M195 215h410M195 385h410" stroke="#8d96a5" stroke-width="12"/>`,
  PAN=fit('bp_pan',166,112,50),
  FORKS=`<g transform="translate(-26 50) rotate(-7)">${fit('bp_fork',40,118,0)}</g><g transform="translate(26 50) rotate(9)">${fit('tspoon',40,112,0)}</g>`,
  CLAY=fit('bp_clay',160,90,42),
  GLASS=(x,foot,h=90)=>{const w=h*META.bp_glass[0]/META.bp_glass[1];return pic('bp_glass',x-w/2,foot-h,w,h)},GLASSES=GLASS(-34,38)+GLASS(36,44),
  /* the glasses in a basin under the kitchen tap. lv how full it is, n how many glasses are in it, run 1 while the water runs, chip the day */
  /* clear, so that the water line is seen above the glasses. Y is how high the water stands */
  tub=(lv,n,run=0,Y=520-180*lv,x=120+(Y-300)*.214)=>`<ellipse cx="400" cy="300" rx="280" ry="34" fill="#f2f6f8" ${L}/><path d="M120 300L165 510Q172 534 200 534H600Q628 534 635 510L680 300A280 34 0 0 1 120 300z" fill="#f2f6f8" opacity=".8"/>${[[265,500],[400,514],[535,500]].slice(0,n).map(([a,b])=>`<ellipse cx="${a}" cy="${b-4}" rx="44" ry="8" fill="#3a2010" opacity=".2"/>`+GLASS(a,b,128)).join('')}${lv>.04?`<path d="M${x} ${Y}L165 510Q172 534 200 534H600Q628 534 635 510L${800-x} ${Y}z" fill="#5fb0e0" opacity=".46"/><ellipse cx="400" cy="${Y}" rx="${400-x}" ry="20" fill="#b9e0f5" opacity=".9" stroke="#3f88b8" stroke-width="5"/>${lv>.6?`<path d="M210 ${Y}q26 -9 52 0t52 0M440 ${Y-6}q24 -8 48 0t48 0M350 ${Y+8}q22 -7 44 0t44 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`:''}`:''}${run?`<path d="M481 140V${Y-4}" stroke="#9fd2ee" stroke-width="20" stroke-linecap="round"/>`:''}<path d="M120 300L165 510Q172 534 200 534H600Q628 534 635 510L680 300M120 300A280 34 0 0 0 680 300" fill="none" ${L}/><path d="M156 352L180 470" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`,
  basin=(lv,n,run=0,chip=null,tips=0)=>`<ellipse cx="400" cy="534" rx="260" ry="22" fill="#3a2010" opacity=".28"/><g transform="rotate(${tips} 640 530)">${tub(lv,n,run)}</g>`
   +(chip?`<rect x="20" y="12" width="250" height="116" rx="18" fill="#fff6e2" ${L}/>${words(145,58,chip[0],38)}${words(145,102,chip[1],30,'#5a3a1c')}`:'')+[0,1,2].slice(n).map(i=>`<ellipse cx="${220+i*180}" cy="680" rx="50" ry="10" fill="#3a2010" opacity=".25"/>`+GLASS(220+i*180,686,128)).join(''),
  basinAt=(...a)=>{const t=a.pop();draw(`<g transform="translate(-422 -29) scale(1.3)">${behind('bp_sink',0,-225,800,'#dcb27a','#dcb27a')}</g>${wood7(606,'#9a6a40')}`+basin(...a)+t,'#b8a284',[20,0,760,700])},
  /* Nisan, from today to the seder. from and to: the days the glasses are in the water */
  NIS=[10,11,12,13,14],cellX=d=>30+(d-10)*124,
  nisan=(from,tap)=>draw(words(400,70,'Nisan',48)+NIS.map(d=>`<rect x="${cellX(d)}" y="110" width="118" height="150" rx="12" fill="${d===14?'#f5d98a':'#fff6e2'}" ${L}/>${words(cellX(d)+59,185,String(d),56)}${d===10?words(cellX(d)+59,235,'today',30,'#8c1f2c'):''}`).join('')+`<rect x="650" y="110" width="120" height="150" rx="12" fill="#2c3a6a" ${L}/><path d="M722 138a30 30 0 1 0 14 46a34 34 0 0 1 -14 -46z" fill="#ffe08a"/>${words(710,238,'seder',34,'#fff')}`
   +(from?`<rect x="${cellX(from)+59}" y="290" width="372" height="58" rx="29" fill="#7fc1e8" ${L}/>${words(cellX(from)+245,331,'in the water',34)}${words(cellX(from)+59,390,'in',32)}${words(cellX(from)+431,390,'out',32)}`:'')+(tap?NIS.map(d=>TP('n'+d,cellX(d),110,118,150,d+' Nisan')).join(''):''),'#d9c3a0',[0,10,800,400]),
  flow=async(n,fn)=>{for(let i=1;i<=n;i++){fn(i/n);await wait(65);if(gone())return}};
 const ST={hob:[366,394,172,100,'The hob'],oven:[385,495,140,135,'The oven'],sink:[530,420,230,110,'The sink and counters'],fridge:[90,300,115,330,'The fridge'],things:[905,210,145,165,'Pots and dishes']},
  overlay=`<g ${L}><rect x="392" y="496" width="128" height="134" fill="#9aa0ac"/><rect x="406" y="536" width="100" height="78" fill="#2a2d38"/><path d="M410 515h92" fill="none"/><rect x="396" y="462" width="120" height="20" fill="#4a4d5c"/></g>`,made=new Set();
 const kitchen=()=>{scene(1200,800,past('kit')+roomPic('kit','')+overlay+Object.entries(ST).map(([k,[x,y,w,h,n]])=>TP(k,x,y,w,h,n)+(made.has(k)?tick(x+w/2,y+h/2):'')).join(''),[80,200,980,440]);$$('#shul .tp').forEach(e=>{const c=e.querySelector('circle');if(made.has(e.dataset.g))c.remove();else{c.setAttribute('r',20);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',7)}})};
 await next(840,()=>kitchen());if(gone())return;
 await okay('Now the kitchen. Each thing is kashered the way it took chametz in.','And each one is cleaned first.','Begin');if(gone())return;

 /* what I kasher with, on the side in front of me. I take one to the thing itself */
 const tl=n=>x=>`<g data-cm="5">${nearAt(5,n,x,760)}</g>`,
  KT={clean:['A spray of soapy water',tl('bk_spray')],heat:['Fire',x=>`${bd_sh(x,752,40)}${pic('fire',x-35,648,70,106)}`],water:['A kettle of boiling water',x=>`${bd_sh(x,752,56)}${bd_kettleS(x-4,750,.84)}`],cover:['A roll of thick foil',tl('bk_foil')],
   towel:['A dry cloth',tl('bk_cloth')],insert:['A plastic insert',x=>`${bd_sh(x,752,62)}<path d="M${x-62} 694h124l-16 54h-92z" fill="#e06a52" ${L}/>`]},
  /* the side is drawn under every picture of the kitchen, so that the tools stand on something */
  side=`<path d="M-2000 604H3000V3000H-2000z" fill="#b98552"/><path d="M-2000 604H3000v14H-2000z" fill="#d9a871" ${L}/>`,
  tool=(ks,dot)=>ks.map((k,i)=>{const x=400+(i-(ks.length-1)/2)*190;return{k,x:x-84,y:646,w:168,h:118,name:KT[k][0],art:KT[k][1](x)}}),
  BH=o=>handsOn({W:800,H:790,box:[20,14,760,756],bg:'#d9c3a0',...o,back:()=>o.back()+side}),
  /* clean it, and then what? Gives back the way chosen */
  method=async(name,pic_,bits,right,why,early)=>{
   await BH({say:name+'. What first?',back:()=>pic_,things:()=>tool(['heat','clean','water','cover']),places:()=>({it:[100,40,600,520,name]}),drop:(k,p,ui)=>{if(k!=='clean'){helped('prep');ui.say(early||'First it has to be clean.','',1);return false}ui.done();return true}});if(gone())return;
   await scrub('I clean it well, with soap where I can.','',pic_,bits);if(gone())return;
   return BH({say:'It’s clean. What now?',back:()=>pic_,things:()=>tool(['heat','water','cover']),places:()=>({it:[100,40,600,520,name]}),
    drop:(k,p,ui)=>{if(!right.includes(k)){helped('prep');ui.say(why[k],'',1);return false}ui.done(k);return true},bar:()=>['That’s all it needs',ui=>{if(right.includes('none'))return ui.done('none');helped('prep');ui.say(why.none,'',1)}]})};
 /* I tap the kitchen tap, and the basin fills */
 const fillUp=async(chip,c)=>{basinAt(0,3,0,chip,TP('tap',400,40,160,150,'The tap'));await pickOne(c,'I turn on the tap.',[]);if(gone())return;cap('');$('#panel').innerHTML='';A.water();await flow(16,v=>basinAt(v,3,1,chip,''));if(gone())return;basinAt(1,3,0,chip,'')};
 let way={};
 const DO={
  async hob(){const m=await method('The gas hob',hob(),[[400,330,'smear'],[390,440,'crumb'],[610,400,'crumb'],[400,530,'smear']],['heat','cover'],
    {water:'Not water. The bars that hold my pots are heated, or wrapped in thick foil.',none:'For the bars, the custom is more than cleaning. They’re heated, or wrapped.'});if(gone())return;way.hob=m;
   if(m==='cover')await hold('I wrap thick foil round the bars that hold my pots.','','Wrap the bars',v=>draw(hob(v,1)),1200);else await hold('I heat the bars that hold my pots.','','Heat the bars',v=>draw(hob(v)),1600);if(gone())return;
   await hold('Then, as is the custom, all the flames burn for about 15 minutes.','','Let them burn',v=>{draw(hob(v||.01,m==='cover',.5)+tag(400,215,Math.round(v*15)+' min',48))},2200);if(gone())return;
   draw(hob(0,m==='cover',1));await okay('The hob is ready. The top under the bars only needed cleaning.','')},
  async oven(){await method('The oven and its racks',oven(),[[220,190,'smear'],[190,385,'crumb'],[340,345,'crumb'],[390,525,'smear']],['heat'],
    {water:'Boiling water isn’t the oven’s way. It bakes, so it’s run hot.',cover:'Covering isn’t how the oven is done. It’s run hot.',none:'Clean isn’t enough here. The oven is run on its hottest.'});if(gone())return;
   await hold('On its hottest, for half an hour.','','Run the oven hot',v=>draw(oven(v,1)+words(400,370,Math.round(v*30)+' min',60,'#fff6e2')),2400);if(gone())return;
   const tr=pic('bp_trays',284,120,232,360),boxy=`${bd_sh(650,614,110)}<path d="M540 444h220v164h-220z" fill="#c99a63" ${L}/><path d="M540 444l-26 -40h272l-26 40z" fill="#b98552" ${L}/>${words(650,516,'chametz',34)}${words(650,556,'things',34)}`;
   await BH({say:'And my old baking trays?',bg:'#e6cfa8',back:()=>`<svg x="20" y="130" width="345" height="475" viewBox="0 205 520 716" overflow="hidden">${pic('bp_oven1',0,0,520,1080)}<rect x="108" y="396" width="322" height="290" rx="14" fill="#ff7a2a" opacity=".55"/></svg>`,
    front:()=>prop7('bk_pot',438,620,160)+boxy,
    things:()=>[{k:'tray',x:100,y:610,w:190,h:156,name:'My old baking trays',art:prop7('bp_trays',195,768,106)}],places:()=>({oven:[20,130,345,470,'The hot oven'],pot:[352,440,165,180,'The pot of boiling water'],away:[520,395,270,225,'The box of chametz things']}),
    drop:(k,p,ui)=>{if(p!=='away'){helped('prep');ui.say('The trays took it in by fire. The heat they’d need would likely ruin them.','',1);return false}ui.done();return true}});if(gone())return;
   A.cloth();draw(tr+tick(590,200),'#d9c3a0',[200,100,450,400]);await okay('They go away with the other chametz things. For Pesach I’ll use other trays.','')},
  async sink(){const m=await method('The sink and counters',sink(),[[90,220,'crumb'],[170,420,'smear'],[420,300,'crumb'],[650,350,'smear'],[500,450,'crumb']],['water','cover'],
    {heat:'I can’t put these in a fire. Hot liquids get onto them, so boiling water, or a cover.',none:'Hot food and drink get onto these. The custom is boiling water, or a cover.'});if(gone())return;way.sink=m;
   if(m==='water'){{let dry=0,lit=[],now='',wet=0;const ORD=[['bottom','The bottom of the sink',[300,265,450,150],400,345],['walls','The sides of the sink',[262,140,530,118],560,215],['near','The counter by the sink',[128,140,126,350],186,310],['far','The counter farther off',[0,140,126,350],64,310]],drops=()=>dry?'':[[60,200],[180,260],[90,400],[200,420],[330,220],[440,300],[650,210],[640,370],[480,380]].map(([x,y])=>`<path d="M${x} ${y-16}q16 18 0 30q-16 -12 0 -30z" fill="#7fc1e8" stroke="#3f88b8" stroke-width="3"/>`).join('');
     await BH({say:'The kettle has boiled, and the sink is still wet.',back:()=>sink(lit.join(' ')+' '+now)+drops()+lit.map(k=>{const q=ORD.find(a=>a[0]===k);return tick(q[3],q[4])}).join(''),front:()=>now?(([,,,x,y])=>kettle(x,y,wet))(ORD.find(a=>a[0]===now)):'',
      things:()=>now?[]:tool(dry?['water']:['water','towel']),places:k=>k==='towel'||!dry?{all:[40,40,720,500,'The sink and counters']}:Object.fromEntries(ORD.filter(a=>!lit.includes(a[0])).map(([a,n,b])=>[a,[...b,n]])),
      drop:(k,p,ui)=>{if(k==='towel'){dry=1;A.cloth();ui.say('Dry. I pour in stages, a kettle at a time. Where first?');return true}
       if(!dry){helped('prep');ui.say('Cold water on top would cool the boiling water. It should touch the surface itself.','',1);return false}
       if(p!==ORD[lit.length][0]){helped('prep');ui.say('The sink first, bottom and then sides. Then the counter, moving away from the sink.','',1);return false}
       now=p;ui.busy=1;ui.say('');A.water();(async()=>{for(let i=1;i<=14;i++){wet=i/14;ui.draw();await wait(70);if(gone())return}lit.push(now);now='';ui.busy=0;if(lit.length===4)return ui.done();ui.say('Where next?');ui.draw()})();return true}})}if(gone())return;
    draw(sink('far near walls bottom'));await okay('Every part has had its boiling water.','')}
   else{let f=0;await BH({say:'I cover them.',back:()=>sink('',f),things:()=>tool([...(f&1?[]:['cover']),...(f&2?[]:['insert'])]),places:()=>({c:[0,130,252,370,'The counters'],s:[262,130,530,320,'The sink']}),
     drop:(k,p,ui)=>{if((k==='cover')!==(p==='c')){ui.say(k==='cover'?'The foil is for the counters.':'The insert fits in the sink.');return false}f|=k==='cover'?1:2;A.cloth();ui.say('');if(f===3){ui.busy=1;setTimeout(()=>ui.done(),600)}return true}});if(gone())return;
    draw(sink('',3));await okay('Foil on the counters, and a plastic insert in the sink.','')}},
  async fridge(){const why='Only cold food goes in here, so crumbs are the worry. Cleaning is enough.';
   await method('The fridge',fridge,[[300,190,'crumb'],[500,200,'smear'],[340,360,'crumb'],[470,520,'smear'],[260,525,'crumb']],['none'],{heat:why,water:why,cover:why});if(gone())return;
   draw(fridge+tick(400,300));await okay('Clean, and that’s all it needs. The food cupboards are the same.','')},
  async things(){const TH={cut:['My metal cutlery',FORKS,215,200],pan:['My non-stick pan',PAN,590,200],mug:['My clay dish',CLAY,215,430],glass:['My glasses',GLASSES,590,430]},got={};
   const table=()=>draw(`<rect x="10" y="40" width="780" height="540" rx="30" fill="#b98552" ${L}/>`+Object.entries(TH).map(([k,[n,a,x,y]])=>`<g transform="translate(${x} ${y}) scale(${k==='glass'&&got[k]?.3:1.4})">${k==='glass'&&got[k]?`<g transform="translate(-400 -420)">${basin(1,3).replace(/^<rect[^>]*><path[^>]*>/,'')}</g>`:a}</g>${TP('t_'+k,x-140,y-100,280,180,n)}${tag(x,y+95,n.slice(3),32)}${got[k]?tick(x+120,y-70):''}`).join(''));
   let c='What do I do with each of these?';
   const potS=prop7('bk_pot',110,172,172),
    ovS=`${bd_sh(304,166,76)}<svg x="234" y="2" width="140" height="164" viewBox="40 212 462 530" preserveAspectRatio="none">${pic('bp_oven1',0,0,520,1080)}<rect x="108" y="396" width="322" height="290" rx="14" fill="#ff7a2a" opacity=".6"/></svg>`,
    boxS=`${bd_sh(500,166,84)}<g ${L}><path d="M424 60h152v104H424z" fill="#c99a63"/><path d="M424 60l-16 -30h184l-16 30z" fill="#b98552"/></g>${words(500,106,'chametz',28)}${words(500,140,'things',28)}`,
    ph=`${bd_sh(690,166,46)}${pic('phone',640,20,100,146)}`;
   while(Object.keys(got).length<4){
    q=await handsOn({W:800,H:790,box:[6,0,788,780],bg:'#d9c3a0',say:c,back:()=>`<path d="M-2000 176H3000v24H-2000z" fill="#b98552" ${L}/>${potS}${ovS}${boxS}${ph}${bd_sh(400,776,380)}<rect x="14" y="226" width="772" height="540" rx="30" fill="#b98552" ${L}/>`+Object.keys(got).map(k=>{const[n,a,x,y]=TH[k];return got[k]==='away'?'':k==='glass'?`<g transform="translate(${x} ${y+160}) scale(.3)"><g transform="translate(-400 -420)">${basin(1,3).replace(/^<rect[^>]*><path[^>]*>/,'')}</g></g>`:`<g transform="translate(${x} ${y+160}) scale(1.4)">${a}</g>${tick(x+110,y+90)}`}).join(''),
     things:()=>Object.entries(TH).filter(([k])=>!got[k]).map(([k,[n,a,x,y]])=>({k:'t_'+k,x:x-140,y:y+60,w:280,h:190,dot:0,name:n,art:`${bd_sh(x,y+222,84)}<g transform="translate(${x} ${y+160}) scale(1.4)">${a}</g>${tag(x,y+250,n.slice(3),32)}`})),
     places:k=>({pot:[26,10,170,160,'A pot of boiling water'],oven:[226,6,156,164,'The hot oven'],away:[408,20,184,150,'The box of chametz things'],...(k==='t_glass'?{ask:[630,10,120,160,'My phone, to ask my Rabbi']}:{})}),
     drop:(k0,p,ui)=>{const k=k0.slice(2),no=t=>{helped('prep');ui.say(t,'',1);return false};
      if(k==='glass'&&p!=='ask')return no('I don’t know how glass is done. I ask my Rabbi.');
      if(k==='cut'&&p!=='pot')return no(p==='oven'?'For forks and spoons, a pot of boiling water is the way.':'These can be kashered. Boiling water draws it out of metal.');
      if((k==='pan'||k==='mug')&&p!=='away')return no(k==='pan'?'A non-stick pan can’t be kashered. The heat it would need would ruin it.':'Clay has soaked it in, and boiling water won’t draw it all out. It can’t be kashered.');
      ui.done(k);return true}});if(gone())return;
    const k=q,[n,a]=TH[k];q=k==='cut'?'boil':k==='glass'?'ask':'away';
    if(q==='boil'){way.cut='boil';/* Painter's pot. The tongs bring the fork down into the water, and the spoon is in already */
      const pot=v=>behind('bp_pot0',0,-330,800,'#dcae7c','#9b8671')+`<svg x="0" y="-330" width="800" height="1200" overflow="hidden">${pic('bp_tong',265.6+(1-v)*92,(v-1)*190,534.4,1200)}</svg>`;
      await hold('Clean, and a day unused or with soap in the water, they go in boiling water.','','Dip them in',v=>draw(pot(v),'#dcae7c',[90,0,620,520]),1300);if(gone())return;got[k]='boil';A.glug();c='A cold rinse, and they’re kashered. Which next?'}
    else if(q==='ask'){/* 11-12 and 10-13, and Sam's ruling for South Africa */
     const me1=bub('Rabbi, may I use my glasses on Pesach? They’ve only held cold drinks. Once, beer stood in one for a whole day.',1);
     table();await step_(me1,[['ok','Send']]);if(gone())return;
     await step_(bub('There are three opinions about glass. Some say it takes nothing in, so washing is enough. Some say it’s like clay, and can’t be kashered.'),[['ok','And the third?']]);if(gone())return;
     await step_(bub('And the third?',1)+bub('That glass is like metal, and is kashered in boiling water. It’s the main opinion, but many Ashkenazim don’t kasher glass at all.'),[['ok','So what do we do?']]);if(gone())return;
     await step_(bub('So what do we do?',1)+bub('In South Africa we soak glass for three days. Put the glasses under water, and change it every 24 hours.'),[['ok','And a glass dish from the oven?']]);if(gone())return;
     await step_(bub('And a glass dish from the oven?',1)+bub('That has held hot chametz. Keep a separate dish for Pesach.'),[['ok','Thank you, Rabbi']]);if(gone())return;$('#panel').innerHTML='';
     let t='Three days in the water. Which day do I start?';
     for(let s='I tap a day.';;s=''){nisan(0,1);$$('#shul .tp circle').forEach(e=>e.remove());q=await pickOne(t,s,[]);if(gone())return;const d=+q.slice(1);if(d===10)break;
      if(d===11){t='They’d only come out on the 14th, the morning I burn my chametz. Is there an earlier day?';continue}
      wrong();t=`From the ${d}th, three days end on the ${d+3}th. By then it’s already Pesach.`}
     A.good(2);nisan(10);await okay('Today. They go in on the 10th, and come out on the 13th.','Peninei Halacha, Pesach 10:13','Wash them first');if(gone())return;
     await hold('I wash the glasses well.','','Wash them',v=>draw(`<g transform="translate(400 300) scale(3)">${a}</g>`+[...Array(9)].map((_,i)=>`<circle cx="${190+i*52}" cy="${200+((i*37)%90)+v*60}" r="${8+i%3*3}" fill="#bfe3f5" opacity="${v<1?.85:0}" ${L}/>`).join(''),'#d9c3a0',[150,110,500,380]),1000);if(gone())return;
     const day1=['10 Nisan','Day 1 of 3'];
     for(let i=0;i<3;i++){basinAt(0,i,0,day1,[0,1,2].slice(i).map(j=>TP('gl'+j,160+j*180,550,120,140,'A glass')).join(''));await pickOne(i?'':'They go into the basin.',i?'':'I tap each one.',[]);if(gone())return;A.tone(1500+i*150,.12,.05)}
     await fillUp(day1,'Now the water. It has to cover them.');if(gone())return;
     await okay('They’re under the water. Tomorrow at this time I change it.','');if(gone())return;got[k]='soak';c='The glasses are soaking. Which next?'}
    else{got[k]='away';A.cloth();c=k==='pan'?'The pan goes away until after Pesach. Which next?':'The clay dish goes away until after Pesach. Which next?'}
    c=Object.keys(got).length<4?c:''}
   table();await okay('The old things go in a cupboard of their own, away from my Pesach food.','')}};
 {let c='Where shall I start?',s='I tap a part of the kitchen.';
  while(made.size<5){kitchen();q=await pickOne(c,s,[]);if(gone())return;s='';const k=q;if(!DO[k]||made.has(k)){c='That’s done. What else?';continue}A.tick();await DO[k]();if(gone())return;made.add(k);c=made.size<5?'What next?':''}
  kitchen();A.good(4);await okay('My kitchen is ready for Pesach.','Only the glasses are still in their water.','The next day');if(gone())return}

 /* ---- the soak, day by day: out with the old water, in with the new. 10-13 ---- */
 for(const d of[11,12]){const chip=[d+' Nisan',`Day ${d-9} of 3`],two=()=>basinAt(1,3,0,chip,TP('bas',180,320,440,210,'The basin')+TP('tap',400,40,160,150,'The tap'));
  await next(880,two);if(gone())return;let c=d===11?'The glasses have had 24 hours. I change the water.':'Another 24 hours. I change it again.',s=d===11?'I tap the basin, and pour the old water out.':'';
  for(;;){two();q=await pickOne(c,s,[]);if(gone())return;if(q==='bas')break;wrong();c='The old water comes out first.';s=''}
  cap('');A.water();await flow(12,v=>basinAt(1-v,3,0,chip,Math.sin(v*Math.PI)*14,''));if(gone())return;
  await fillUp(chip,'And the new water goes in.');if(gone())return;
  await okay(d===11?'Two more days.':'One more day.','',d===11?'The next day':'The day after');if(gone())return}
 {const chip=['13 Nisan','3 days done'];await next(880,()=>basinAt(1,3,0,chip,''));if(gone())return;basinAt(1,3,0,chip,TP('bas',180,320,440,210,'The glasses'));
  await pickOne('Three days in the water, and the water changed every day. They come out.','I tap the glasses.',[]);if(gone())return;A.cloth();basinAt(1,0,0,chip,'');A.good(4);
  await okay('My glasses are ready for Pesach.','',W?'The next morning':'Go on');if(gone())return}


 /* ================= 5. the firstborn ================= */
 /* Daniel is his parents' firstborn. He learns on the 13th what the fast is, and why a siyum frees him from it: 13-03, 13-05. Rachel isn't a firstborn */
 if(!W){await next(900,()=>day('living'));if(gone())return;A.buzz();
  await okay('A message from my Rabbi.','','Read it');if(gone())return;
  const r1=bub('Tomorrow is the Fast of the Firstborn. You’re a firstborn, so come to our siyum after Shacharit.'),r2=bub('In Egypt the firstborn of the Egyptians died, and the firstborn of Israel were saved. To remember it, firstborn sons have a custom to fast on the day before Pesach.'),
   r3=bub('Yes. A siyum is when someone finishes learning a tractate of Talmud, and we eat together to celebrate. That meal is a mitzvah. The fast is only a custom, so a firstborn who shares in the meal doesn’t have to fast.');
  await step_(r1,[['ok','What is the fast for?']]);if(gone())return;
  await step_(bub('What is the fast for?',1)+r2,[['ok','And at the siyum I may eat?']]);if(gone())return;
  await step_(bub('And at the siyum I may eat?',1)+r3,[['ok','Then I’ll come']]);if(gone())return;
  await step_(bub('Then I’ll come.',1)+bub('Good. We start as soon as Shacharit is over.'),[['ok','Put my phone away']]);if(gone())return;$('#panel').innerHTML='';o.first='siyum'}
 /* the night between: the search is its own chapter */
 await next(450,()=>day('living'));if(gone())return;
 await okay('It’s the morning before Pesach. Last night I searched for chametz.','What I found is waiting in a bag by the door.','Good morning');if(gone())return;
 if(W)await okay('Today is the Fast of the Firstborn. I’m not a firstborn, so I don’t fast.','','Get on with the morning');
 else{await okay('I’m a firstborn, and today firstborns fast. I’m going to the siyum, so I won’t have to.','Peninei Halacha, Pesach 13:5','Go to shul');if(gone())return;
  {await next(470,()=>shulView(0,'wd'));if(gone())return;
   await okay('After Shacharit, someone finishes a tractate of Talmud. The last lines are read out.','','Join them');if(gone())return;
   {const had=[],plate=(x,y)=>`<ellipse cx="${x}" cy="${y+10}" rx="128" ry="40" fill="#3a2010" opacity=".22"/><ellipse cx="${x}" cy="${y}" rx="124" ry="42" fill="#fbf7ec" ${L}/><ellipse cx="${x}" cy="${y-2}" rx="88" ry="26" fill="#efe7d3"/>`,
     tbl=()=>pic('kid_sp',0,0,1024,1536)+`<text x="512" y="1122" transform="rotate(-2 512 1110)" pointer-events="none" text-anchor="middle" font-size="54" fill="#3a2417" font-family="Lexend,sans-serif" font-weight="600">Siyum</text>`
      +`<g data-near="1" pointer-events="none"><ellipse cx="766" cy="1262" rx="72" ry="16" fill="#3a2010" opacity=".22"/>${pic(had.includes('drink')?'oj2':'oj0',656,1110,220,220*298/420)}</g>`+(!had.includes('cake')?'<g pointer-events="none"><circle cx="800" cy="596" r="11" fill="#fff" stroke="#ffffff66" stroke-width="10"/></g>':'')+(had.includes('cake')?plate(330,1300)+`<path d="M262 1296l16 -9 12 8 -10 9zM306 1306l12 -6 14 7 -12 6zM334 1288l9 -5 8 6 -9 5z" fill="#8a5a30"/>`:''),
     /* the sponsored kiddush's table, with a card that says what today is. The cake and the noodle kugel both have mezonot */
     at=(c,s2)=>byHand({W:1024,H:1536,full:1,box:[0,0,1024,1536],say:c,sub:s2,back:tbl,things:()=>[!had.includes('cake')&&{k:'cake',x:736,y:510,w:288,h:172,name:'The cake',dot:0,tap:ui=>ui.done('cake')},!had.includes('cake')&&{k:'kugel',x:505,y:700,w:505,h:250,name:'The noodle kugel',dot:0,tap:ui=>ui.done('kugel')},!had.includes('drink')&&{k:'drink',x:680,y:1090,w:176,h:190,name:'A glass of orange juice',tap:ui=>{if(had.length)return ui.done('drink');ui.say('Mezonot comes before Shehakol. The cake is first.','',1)}}]});
    let c='There is cake on the table, and a drink. Sharing this meal takes the place of the fast.',s2='I tap what I’ll have first.';
    while(had.length<2){q=await at(c,s2);if(gone())return;s2='';cap('');await sayIt(q==='drink'?'shehakol':'mezonot');if(gone())return;had.push(q==='drink'?q:'cake');A.good(2);c='And the drink.'}
    await byHand({W:1024,H:1536,full:1,box:[0,0,1024,1536],say:'I’ve shared the meal of the siyum, and so I don’t fast today.',back:tbl,bar:()=>['Go home',ui=>ui.done(1)]})}}
  }
 if(gone())return;

 /* ================= 6. the last chametz ================= */
 /* eaten to the end of the fourth hour of the day, gone before the sixth: 13-07, 03-06, 05-04. No matza today: 13-06 */
 let hour=3,ate=false;
 const TIMES=()=>S.t=Math.round(405+(hour-1)*59),hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,endOf=h=>hm(Math.round(405+h*59));
 const dial=()=>{const cell=i=>{const x=40+(i-1)*120;return`<rect x="${x}" y="90" width="118" height="80" fill="${i<=4?'#cfe3b0':i===5?'#f5d98a':'#e59a8a'}" ${L}/>${words(x+59,143,String(i),38)}`},sx=99+(hour-1)*120;
  return`${words(400,45,'The hours of the day',38)}${[1,2,3,4,5,6].map(cell).join('')}${words(280,266,'eat chametz',32)}${words(580,266,'no eating',28)}${words(280,298,'until '+endOf(4),28,'#5a3a1c')}${words(580,298,'burnt by '+endOf(5),26,'#5a3a1c')}<path d="M42 232h474M522 232h114" stroke="#3a2417" stroke-width="5"/>${words(400,340,'It’s the '+['','first','second','third','fourth','fifth','sixth'][hour]+' hour: '+endOf(hour-1)+' to '+endOf(hour)+'.',34)}<rect x="30" y="366" width="740" height="230" rx="24" fill="#b98552" ${L}/>${ate?`<ellipse cx="160" cy="490" rx="112" ry="58" fill="#f4f0e6" ${L}/>${bit([160,486,'crumb'])}`:''}`};
 await next(TIMES(),()=>{$('#shul').innerHTML=''});if(gone())return;
 {let c='There’s still toast, and a bag to burn.',s='My shul’s calendar gives today’s times.',late=0;const on_=()=>{TIMES();clk()};
  for(;;){on_();q=await handsOn({W:800,H:610,box:[14,0,772,604],bg:'#d9c3a0',say:c,sub:s,back:dial,
    things:()=>[{k:'sun',x:33+(hour-1)*120,y:166,w:132,h:82,name:'The sun. I let an hour pass',dot:0,art:`<circle cx="${99+(hour-1)*120}" cy="204" r="28" fill="#ffc75e" ${L}/>${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4,x=99+(hour-1)*120;return`<path d="M${x+Math.cos(a)*35} ${204+Math.sin(a)*35}L${x+Math.cos(a)*45} ${204+Math.sin(a)*45}" stroke="#c98a1c" stroke-width="6" stroke-linecap="round"/>`}).join('')}`,tap:ui=>ui.done('wait')},
     ...(ate?[]:[{k:'toast',x:44,y:420,w:232,h:140,name:'Toast for breakfast',art:`<ellipse cx="160" cy="490" rx="112" ry="58" fill="#f4f0e6" ${L}/>${food('toast',160,480,140)}`,tap:ui=>ui.done('toast')}]),
     {k:'matza',x:296,y:420,w:200,h:140,name:'The matza',art:`${bd_sh(396,552,84)}<g transform="translate(396 486) scale(1.15)">${ART.matza}</g>`,tap:ui=>{helped('prep');ui.say('Not matza today. It waits for the seder tonight.','',1)}},
     {k:'bag',x:526,y:410,w:220,h:160,name:'The bag of chametz, to burn',dot:0,art:`${bd_sh(636,560,94)}${pic('bf_sack',558,386,156,173)}${words(638,510,'Chametz',29)}`,tap:ui=>{if(!ate&&hour<5){helped('prep');return ui.say('Breakfast first. What’s left after it goes on the fire.','',1)}ui.done('burn')}}]});if(gone())return;s='';
   if(q==='wait'){hour++;A.tick();if(hour<6){c=hour===5?'The fifth hour. No more eating chametz, but it can still go on the fire.':'The fourth hour. I can still have toast.';continue}
    wrong();draw(dial());on_();await okay('The sixth hour has begun. My chametz should have been gone before now.','','Try that morning again');if(gone())return;hour=5;c='It’s the fifth hour again. What now?';continue}
   if(q==='toast'){if(hour>4){wrong();wrongCap();ate=true;c='From the fifth hour I don’t eat chametz. The toast goes with the rest.';o.late=1;continue}
    ate=true;A.good(2);c='My last toast until after Pesach. I brush the crumbs into the bag.';continue}
   if(!ate)o.late=1;break}}

 /* what I left uncleaned comes back now, while there's still time */
 const FOUND={seat:['slice','a piece of bread by the cushions'],bag:['rusk','a rusk in my bag'],coat:['bisc','a biscuit in my coat pocket'],drawer:['crack','crackers in my desk drawer'],car:['bagel','a bagel in the car']};
 const burn=[...(o.late?['toast']:[]),...o.missed.map(k=>FOUND[k][0]),'bread','crack'];
 if(o.missed.length){const M=o.missed,m3=M.length>3;draw(`<path d="M-2000 330H3000V3000H-2000z" fill="#b98552" ${L}/><path d="M-2000 620H3000" stroke="#9a6a3c" stroke-width="4"/>${bd_sh(400,386,105)}${pic('bf_sack',311,190,178,197)}${words(400,332,'Chametz',32)}`+M.map((k,i)=>{const up=m3&&i<2,n=up?2:m3?M.length-2:M.length,j=up||!m3?i:i-2;return bit([up?[165,635][i]:400+(j-(n-1)/2)*190,up?400:510,FOUND[k][0],120])}).join(''),'#e9dcc2');
  const l=o.missed.map(k=>FOUND[k][1]);A.tone(392,.3,.08);await okay(`On my way out I find ${l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]}.`,'I left that for later. There’s still time, so it goes on the fire.','Add it to the bag');if(gone())return}
 await next(TIMES(),()=>scene(900,900,behind('bp_fire',0,0,900,'#8fb9dd','#d9ad7c')+'<g id="drop"></g><g id="blaze"></g>',[60,210,780,670]));if(gone())return;
 {const left=new Set(burn.map((k,i)=>i)),spot=i=>[[150,740],[760,740],[300,845],[620,845],[460,845],[140,600],[760,600],[150,845]][i],
   /* they lie nearer to me than the drum: 8 pixels to a centimetre */
   one=(k,x,y)=>{const n=BITS[k]||{crack:'p_crack',bagel:'bagel',toast:'o_toast'}[k];return`<g data-cm="8">${nearAt(8,n,x,y+40)}</g>`},
   flare=()=>{const k=1+.16*(burn.length-left.size),w=250*k,h=w*META.bp_flame[1]/META.bp_flame[0];$('#blaze').innerHTML=left.size<burn.length?pic('bp_flame',452-w/2,478-h,w,h):'';$('#blaze').classList.toggle('big',left.size<burn.length)};
  const lay=()=>{$$('#shul .lay').forEach(e=>e.remove());$('#shul svg').insertAdjacentHTML('beforeend',`<g class="lay">${[...left].map(i=>{const[x,y]=spot(i);return`${one(burn[i],x,y)}${TP('b'+i,x-64,y-62,128,116,'A piece of chametz')}`}).join('')}</g>`)};
  let c='I put it on the fire, piece by piece.';while(left.size){lay();q=await pickOne(c,'',[]);if(gone())return;const i=+q.slice(1);if(!left.has(i))continue;left.delete(i);$$('#shul .lay').forEach(e=>e.remove());
   $('#drop').innerHTML=`<g class="fall">${one(burn[i],452,420)}</g>`;A.noise(420,.6,.2,0,.6);await wait(550);if(gone())return;flare();$('#drop').innerHTML='';c=left.size?'And the next.':''}}
 await okay('It’s all burning. Now I give up any chametz I haven’t seen.','','Say Kol Chamira');if(gone())return;await sayIt('chamira2');if(gone())return;

 yearEnd('Ready for Pesach',[o.missed.length?'What I missed turned up in time, and burnt.':'I cleaned everywhere I take food.',
  'My chametz to keep is sold and taped up.',
  o.first==='siyum'?'My glasses soaked for three days, and I went to a siyum.':'My kitchen is kashered, and my glasses soaked for three days.'],'Get ready again',()=>openYear(S.who,'prep'))})()}
