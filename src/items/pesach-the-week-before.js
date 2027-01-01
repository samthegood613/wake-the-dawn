/* ===== THE WEEK BEFORE PESACH: looking round my home, sorting the cupboard, selling, kashering, and the last chametz =====
   Sam: "when you can do, do. When you can't, show. When you can't, tell." and "It's explore and have consequences, not just go on the rails."
   A place I leave uncleaned turns up again on the last morning.
   Built in wireframe: the rooms and the street we have stand in, and the small things are drawn here.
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
  /* my own drawings are 800 by 600, on a plain ground that fills the screen */
  draw=(inner,bg='#d9c3a0',box=[0,0,800,600])=>scene(800,600,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${inner}`,box),
  put_=(id,s)=>{const e=$('#shul #'+id);if(e)e.innerHTML=s},
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,
  tag=(x,y,t,sz=34)=>`<g pointer-events="none"><rect x="${x-t.length*sz*.27-12}" y="${y-sz}" width="${t.length*sz*.54+24}" height="${sz*1.35}" rx="${sz*.6}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/>${words(x,y,t,sz)}</g>`,
  tick=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="30" fill="#4e8a4a" stroke="#fff6e2" stroke-width="5"/><path d="M${x-14} ${y}l10 11l19 -22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`,

  /* ---- what I clean with my finger. Each bit goes when I brush over it or tap it ---- */
  bit=([x,y,k,w=60])=>k==='crumb'?[[0,0,11],[24,8,7],[-20,10,6],[8,-14,5]].map(([a,b,r])=>`<ellipse cx="${x+a}" cy="${y+b}" rx="${r}" ry="${r*.75}" fill="#d9a35c" stroke="#5e3a1c" stroke-width="2"/>`).join('')
   :k==='cake'?`<path d="M${x-36} ${y+24}L${x+40} ${y+12}L${x+28} ${y-28}Z" fill="#e8b96a" ${L}/><path d="M${x-22} ${y+10}L${x+32} ${y}" stroke="#a3503c" stroke-width="7"/>`
   :k==='smear'?`<path d="M${x-40} ${y}q20 -26 44 -8t34 6q-10 26 -40 18t-38 -16z" fill="#7a4a1e" opacity=".6"/>`
   :food(k,x,y,w),
  scrub=(c,sub,bg,bits)=>kept(()=>new Promise(f=>{const m=run;draw(bg+bits.map((b,i)=>`<g class="bit" data-b="${i}" tabindex="0" role="button" aria-label="Something to clean away" style="cursor:pointer">${bit(b)}<circle cx="${b[0]}" cy="${b[1]}" r="46" fill="#0000"/></g>`).join(''));
   cap(c,sub);panel('<p class="und" role="status">I brush it away with my finger.<small>I tap, or wipe across.</small></p>',0);document.body.className='pan sh';shulFit();
   const sv=$('#shul svg');sv.style.touchAction='none';let left=bits.length,down=0,done=0;
   const take=e=>{if(done||m!==run||!e||e.dataset.gone)return;e.dataset.gone=1;e.remove();left--;A.noise(1400,.08,.08,0,.8);if(!left){done=1;A.good(2);setTimeout(()=>{if(m===run){sv.onpointerdown=sv.onpointermove=sv.onpointerup=null;f(1)}},350)}},
    wipe=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());$$('#shul .bit').forEach(g=>{const b=bits[+g.dataset.b];if(Math.hypot(p.x-b[0],p.y-b[1])<55)take(g)})};
   sv.onpointerdown=e=>{down=1;wipe(e)};sv.onpointermove=e=>{if(down)wipe(e)};sv.onpointerup=sv.onpointercancel=sv.onpointerleave=()=>down=0;
   $$('#shul .bit').forEach(g=>{g.onclick=()=>take(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();take(g)}}})})),

  /* ---- hold the button. What I've done stays if I let go ---- */
  hold=(c,sub,label,show,ms=1500)=>kept(()=>new Promise(f=>{const m=run;let lv=0,tm=0,done=0;show(0);cap(c,sub);
   panel(`<p class="und" role="status">I hold the button down.<small data-s></small></p><div class="shade" role="meter" aria-label="How far I’ve got" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style="width:0%"></i></div><button class="btn" data-pr style="touch-action:none;user-select:none">${label}</button>`,0);document.body.className='pan sh';shulFit();
   const b=$('#panel [data-pr]'),stop=()=>{clearInterval(tm);tm=0;if(!done&&lv>0&&b.isConnected)$('#panel [data-s]').textContent='Not finished yet. I keep holding.'},
    go=e=>{e.preventDefault();if(tm||done)return;A.on();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);lv=Math.min(1,lv+40/ms);show(lv);const i=$('#panel .shade i');i.style.width=lv*100+'%';i.parentNode.setAttribute('aria-valuenow',Math.round(lv*100));if(lv>=1){done=1;clearInterval(tm);tm=0;A.good(2);setTimeout(()=>{if(m===run)f(1)},300)}},40)};
   b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop;b.oncontextmenu=e=>e.preventDefault()})),

  /* ---- several things chosen at once ---- */
  several=(c,sub,items,on1,label,show)=>kept(()=>new Promise(f=>{cap(c,sub);panel(`<div class="list duo sm6">${items.map(([k,t])=>`<button class="btn alt" data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">${label}</button>`,0);document.body.className='pan sh';show();shulFit();
   on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick();show()});on('[data-go]',()=>f([...on1].join(',')||'none'))})),

  /* ---- my phone ---- */
  phone_=(body,btns)=>{cap('');panel(`<div class="dev"><div class="pscr">${bar()}<div class="app th"><div class="phd">${avDot(ASKS.rabbi.av)}<b>${ASKS.rabbi.n}</b></div><div class="ms1">${body}${btns.map(([k,t],i)=>`<button class="btn${btns.length>1?' alt':''}" data-v="${k}" style="margin-top:8px;flex:none${btns.length>1?';background:#3a4a7a':''}">${t}</button>`).join('')}</div></div></div></div>`,0);document.body.className='pan sh';$('#panel .ms1').scrollTop=9999},
  step_=(body,btns)=>kept(()=>new Promise(f=>{phone_(body,btns);on('[data-v]',b=>{A.tick();f(b.dataset.v)})})),
  bub=(t,me)=>`<p class="bub${me?' me':''}" style="flex:none">${t}</p>`;

 /* ================= 1. where might chametz be? ================= */
 S.L=S.Ls=1;NO=0;
 const BOX={living:[60,300,1000,470],bed:[40,200,750,560],street:[150,350,900,520]};
 const day=(k,x='',box=BOX[k])=>k==='street'?scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/>${pic('car2_s',330,690,380,199)}${x}`,box):scene(ROOMS[k][1],800,roomPic(k,'')+x,box);
 await next(600,()=>day('living'));if(gone())return;
 /* chametz: 02-03. None of it mine at home: 03-02 */
 await okay('It’s the week before Pesach. Soon there must be no chametz of mine at home.','Chametz is wheat, barley, oats, rye or spelt that has risen, like bread and cake.','Look round my home');if(gone())return;

 const coat=`<g ${L}><path d="M668 262q22 -16 44 0l22 34 -10 14 -10 -8 6 150H652l6 -150 -10 8 -10 -14z" fill="#3f5f93"/><path d="M690 262v188M662 400h20M698 400h20" fill="none"/></g>`,
  jeans=`<g ${L}><path d="M430 470h110l-8 66h-38l-9 -46 -9 46h-38z" fill="#5b7fb0"/><path d="M432 484h106" fill="none"/></g>`,
  desk=`<g ${L}><path d="M60 640h220v22H60z" fill="#b98552"/><path d="M76 662v96M264 662v96" fill="none" stroke-width="12"/><rect x="100" y="662" width="140" height="40" fill="#c99a63"/><circle cx="170" cy="682" r="6" fill="#3a2417"/></g>`,
  seatBg=`<rect x="90" y="240" width="620" height="230" rx="30" fill="#b9775c" ${L}/><path d="M110 360h580" stroke="#8a5340" stroke-width="5"/><g transform="rotate(-12 180 150)"><rect x="60" y="80" width="260" height="150" rx="50" fill="#eadcc0" ${L}/></g><rect x="90" y="470" width="620" height="60" fill="#a8764c" ${L}/>`,
  bagBg=`<path d="M170 190q230 -60 460 0l40 340q-270 60 -540 0z" fill="#8a5c34" ${L}/><ellipse cx="400" cy="215" rx="215" ry="52" fill="#3a2417" ${L}/><path d="M270 190q10 -130 130 -130t130 130" fill="none" stroke="#5a3418" stroke-width="22"/><ellipse cx="400" cy="420" rx="180" ry="80" fill="#c99a63" ${L}/>`,
  coatBg=`<path d="M160 20h480l20 560H140z" fill="#3f5f93" ${L}/><path d="M400 20v560" stroke="#2a3f66" stroke-width="7"/><path d="M230 250h340v170q-170 70 -340 0z" fill="#32507f" ${L}/><path d="M230 250h340" stroke="#c9d4ea" stroke-width="5" stroke-dasharray="10 10"/>`,
  drawBg=`<path d="M110 140h580l40 400H70z" fill="#b98552" ${L}/><path d="M150 180h500l26 310H124z" fill="#e2c091" ${L}/><path d="M180 220l150 16M200 250l120 12" stroke="#3f5f93" stroke-width="12" stroke-linecap="round"/><rect x="480" y="210" width="130" height="90" fill="#fdf6e6" ${L}/><rect x="330" y="510" width="140" height="22" rx="11" fill="#6b6f7c"/>`,
  carBg=`<rect x="0" y="0" width="800" height="600" fill="#4a4d5c"/><path d="M180 40h320q50 0 50 60l-10 280H160L130 100q0 -60 50 -60z" fill="#6f7484" ${L}/><path d="M120 400h480l30 100H90z" fill="#7c8192" ${L}/><path d="M40 560h720" stroke="#2a2d38" stroke-width="14"/><circle cx="710" cy="150" r="90" fill="none" stroke="#2a2d38" stroke-width="30"/>`;
 /* places: room, the tap box, its name, what I think, the close-up, what is in it, what I say after. None of the last three: it can be left */
 const PL={
  seat:['living',[70,420,210,150],'The window seat','Under the cushions on the window seat. I sit there with tea and cake.',seatBg,[[270,390,'cake'],[430,420,'crumb'],[560,380,'crumb'],[640,430,'crumb']],'A piece of cake, bigger than an olive. That’s the sort of piece I’m really hunting.'], /* 04-04, 04-06 */
  bag:['living',[850,600,130,110],'My bag','My work bag. I often carry my lunch in it.',bagBg,[[350,410,'rusk',150],[470,440,'crumb'],[300,450,'crumb']],'A rusk at the bottom. A bag that I put food in needs looking at.'], /* 04-04 */
  gaps:['living',[500,710,220,80],'The floor gaps','The gaps between the floorboards. Anything down there is too dirty to eat, so I needn’t dig for it.'], /* 04-06 */
  coat:['bed',[636,255,110,210],'My coat','My coat. I do slip a biscuit into the pocket now and then.',coatBg,[[380,340,'bisc',110],[470,360,'crumb'],[300,370,'crumb']],'A biscuit. If I never put food in my pockets, I wouldn’t need to look.'], /* 04-04 */
  drawer:['bed',[70,630,210,100],'My desk drawer','My desk drawer. There are crackers in it for late nights.',drawBg,[[300,390,'crack',150],[450,420,'crumb'],[560,390,'crumb']],'Crackers, and their crumbs. Anywhere I sometimes take food needs looking at.'], /* 04-04 */
  robe:['bed',[706,460,94,130],'My clothes cupboard','My cupboard of clean clothes. I don’t eat near it and there are no children here, so I can leave it.'], /* 04-04 */
  jeans:['bed',[420,455,130,100],'Washed jeans','These jeans were washed, and I emptied the pockets first. Nothing to do.'], /* 04-04 */
  car:['street',[330,690,380,200],'My car','My car. I often eat on the way to work.',carBg,[[300,330,'bagel',150],[420,450,'crumb'],[220,460,'crumb'],[520,350,'crumb']],'A bagel by the seat. A car that I eat in needs cleaning.']}; /* 04-04 */
 const NAME={living:'Living room',bed:'Bedroom',street:'My street'},FOODP=['seat','bag','coat','drawer','car'],done=new Set(),seen=new Set();
 let at='living',say='Where might chametz be?',sub='I tap a place. I can go from room to room.';
 const places=()=>{const x=(at==='bed'?coat+jeans+desk:at==='living'?pic('o_bag',868,628,100,75):'')+Object.entries(PL).filter(p=>p[1][0]===at).map(([k,p])=>{const[a,b,w,h]=p[1],cx=a+w/2;return TP(k,a,b,w,h,p[2])+(done.has(k)?tick(cx,b+h/2):'')}).join('');day(at,x);
  $$('#shul .tp circle').forEach(c=>{c.setAttribute('r',20);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',7)});$$('#shul .tp').forEach(e=>{if(done.has(e.dataset.g))e.querySelector('circle').remove()})};
 for(;;){places();q=await pickOne(say,sub,[...Object.keys(NAME).filter(k=>k!==at).map(k=>[k,NAME[k]]),['end','I’ve finished',1]]);if(gone())return;sub='';
  if(NAME[q]){at=q;A.step();say=NAME[q]+'.';continue}
  if(q==='end'){const miss=FOODP.filter(k=>!done.has(k));if(!miss.length)break;wrong();
   q=await pickOne('There’s still somewhere I take food that I haven’t cleaned.','',[['more','Look some more',1],['leave','Leave it for now']]);if(gone())return;if(q==='more'){say='Where else do I eat, or carry food?';continue}o.missed=miss;break}
  const p=PL[q];if(!p)continue;A.tick();
  if(!p[4]){seen.add(q);done.add(q);places();await okay(p[3],'');if(gone())return;say='Where else?';continue}
  if(done.has(q)){say='That one’s clean. Where else?';continue}
  await scrub(p[3],'',p[4],p[5]);if(gone())return;done.add(q);draw(p[4]+tick(400,300));await okay(p[6],'');if(gone())return;say='Where else?'}
 /* where food goes on Pesach, not a crumb: 04-06 */
 await next(640,()=>day('living','',[300,380,600,380]));if(gone())return;
 await until('prep','My table is where food will go on Pesach. How clean does it need to be?','',[['big','Only the big pieces off'],['all','Not a single crumb']],'all',{big:'Where food goes on Pesach, not even one crumb may stay.'});if(gone())return;
 await scrub('So I wipe it, all over.','',`<ellipse cx="400" cy="300" rx="370" ry="260" fill="#b98552" ${L}/><ellipse cx="400" cy="300" rx="330" ry="225" fill="none" stroke="#8a5c34" stroke-width="4"/>`,[[220,200,'crumb'],[400,140,'smear'],[570,230,'crumb'],[300,370,'smear'],[520,420,'crumb'],[400,290,'crumb']]);if(gone())return;

 /* ================= 2. the food cupboard ================= */
 /* kitniyot: 09-04, and it may stay in the house: 09-05 */
 await next(700,()=>scene(1200,800,roomPic('kit',''),[150,150,900,560]));if(gone())return;
 await okay('Ashkenazim don’t eat kitniyot on Pesach: rice, lentils and foods like them.','It isn’t chametz, and it may stay in the house.','Open the food cupboard');if(gone())return;
 const S_=(d,f)=>`<path d="${d}" fill="${f}" ${L}/>`,
  jar=c=>S_('M-42 -30h84v70q0 12 -12 12h-60q-12 0 -12 -12z','#dff1ff88')+S_('M-36 -8h72v48q0 6 -8 6h-56q-8 0 -8 -6z',c)+S_('M-34 -48h68v18h-68z','#8a5c34'),
  box=(c,t)=>S_('M-36 -52h72v104h-72z',c)+t,
  dots=(c,r=6)=>[[-18,8],[0,4],[18,10],[-9,24],[12,27],[-22,34],[2,39],[22,36]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join(''),
  ART={bread:pic('br0',-60,-46,120,90),
   cake:S_('M-52 -8h104v48h-104z','#e8b96a')+S_('M-52 -8q10 -24 26 -12q12 -22 28 -8q18 -18 28 2q20 -6 22 18z','#a3503c')+'<circle cy="-36" r="9" fill="#d9443b"/>',
   pasta:box('#3f7fc4','<path d="M-22 -26l44 14M-24 -6l46 16M-20 14l42 16" stroke="#f5d36a" stroke-width="8" stroke-linecap="round"/>'),
   beer:S_('M-12 -56h24v26q18 8 18 28v54h-60v-54q0 -20 18 -28z','#8a5a20')+S_('M-30 4h60v26h-60z','#f5e2b0'),
   matza:S_('M-52 -38h104v78h-104z','#e8cf98')+'<path d="M-34 -30v62M-17 -30v62M0 -30v62M17 -30v62M34 -30v62" stroke="#a8763c" stroke-width="5" stroke-dasharray="3 9"/>',
   potato:[[-22,14,30,23],[24,18,28,22],[2,-18,29,22]].map(([a,b,c,d])=>`<ellipse cx="${a}" cy="${b}" rx="${c}" ry="${d}" fill="#d9a04a" ${L}/>`).join(''),
   flour:S_('M-38 -40l10 -12h56l10 12v88h-76z','#f4ead2')+'<ellipse cy="12" rx="22" ry="17" fill="#d9a04a" stroke="#3a2417" stroke-width="3"/>',
   eggs:[[-28,6],[4,-10],[32,10]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="21" ry="28" fill="#fdf6e6" ${L}/>`).join('')+S_('M-58 28h116l-12 24h-92z','#b98552'),
   rice:jar('#fbf6e8')+dots('#d9cfa8',5),lentils:jar('#b0663a')+dots('#e8a36a'),chickpeas:jar('#d9b070')+dots('#f0d49a',9),
   flakes:box('#d9443b',[[-10,0],[14,8],[-6,24],[10,-18],[-18,-22]].map(([a,b])=>`<path d="M${a-10} ${b}l8 -9 14 5 -5 12 -13 1z" fill="#f5c542" stroke="#8a5c14" stroke-width="2"/>`).join(''))};
 /* examples from the source: chametz 02-03 (bread), 06-03 (pasta), 07-04 (beer), 11-06 (pastries, cakes); matza 02-03; potato flour and potatoes 09-04; eggs bought before Pesach 08-06; kitniyot 09-04 */
 const FOOD={bread:['Bread','sell'],rice:['Rice','kit'],matza:['Matza','fine'],beer:['Beer','sell'],potato:['Potatoes','fine'],lentils:['Lentils','kit'],cake:['Cake','sell'],eggs:['Eggs','fine'],flakes:['Corn flakes','kit'],pasta:['Pasta','sell'],chickpeas:['Chickpeas','kit'],flour:['Potato flour','fine']},
  BIN={sell:['Use up or sell','#a3503c'],fine:['Fine for Pesach','#4e8a4a'],kit:['Kitniyot','#8a6a2c']},placed=new Set();
 const WHY=(k,b)=>{const[n,r]=FOOD[k],many=['potato','eggs','flakes','lentils','chickpeas'].includes(k),is=many?'are':'is',it=many?'They’re':'It’s',its=many?'They go':'It goes';
  if(r==='sell')return b==='fine'?`${n} ${is} chametz, made from grain that has risen. Not for Pesach.`:`Kitniyot are things like rice and lentils. ${n} ${is} chametz.`;
  if(r==='kit')return b==='sell'?`${n} ${is} kitniyot, not chametz. ${many?'They':'It'} may stay in the house.`:`Ashkenazim don’t eat ${n.toLowerCase()} on Pesach. ${its} with the kitniyot.`;
  return b==='sell'?`${n} ${is==='are'?'aren’t':'isn’t'} chametz. ${many?'They':'It'} can stay out for Pesach.`:`${n} ${is==='are'?'aren’t':'isn’t'} kitniyot. ${it} fine for Pesach.`};
 let pickd='';
 const shelves=()=>{draw(`<rect x="6" y="0" width="788" height="600" fill="#b98552" ${L}/>`+[196,394,592].map(y=>`<path d="M6 ${y}h788" stroke="#6b452a" stroke-width="12"/>`).join('')+Object.entries(FOOD).map(([k,[n]],i)=>{const x=104+(i%4)*197,y=80+Math.floor(i/4)*198,d=placed.has(k);
   return`<g class="tp" data-g="f_${k}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer"><rect x="${x-95}" y="${y-74}" width="190" height="184" rx="16" fill="${pickd===k?'#ffc75e':'#fff6e2'}" opacity="${pickd===k?1:d?.35:.82}"/><g transform="translate(${x} ${y})" opacity="${d?.45:1}">${ART[k]}</g>${words(x,y+88,n,30)}${d?`<rect x="${x-92}" y="${y+28}" width="184" height="34" rx="17" fill="${BIN[FOOD[k][1]][1]}"/>`+words(x,y+52,BIN[FOOD[k][1]][0],21,'#fff'):''}</g>`}).join(''),'#8a6a50')};
 {let c='Where does each one belong?',s='I tap a food first.';
  while(placed.size<12){shelves();
   q=await kept(()=>new Promise(f=>{cap(c,s);panel(`<div class="list sm6" style="grid-template-columns:1fr 1fr 1fr;gap:6px">${Object.entries(BIN).map(([k,[t]])=>`<button class="btn alt" data-v="${k}" style="grid-column:auto">${t}</button>`).join('')}</div>`,0);document.body.className='pan sh';shulFit();
    on('[data-v]',b=>f(b.dataset.v));$$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=k=>k.key==='Enter'&&f(e.dataset.g)})}));if(gone())return;s='';
   if(q.startsWith('f_')){const k=q.slice(2);if(!placed.has(k)){pickd=k;A.tick();c=FOOD[k][0]+'. Where does it go?'}continue}
   if(!pickd){c='First I tap a food on the shelf.';continue}
   if(q!==FOOD[pickd][1]){wrong();c=WHY(pickd,q);continue}
   placed.add(pickd);A.good(2);pickd='';c=placed.size<12?'And the next one?':''}
  shelves()}
 /* factory food needs certification for Pesach: 08-04 */
 await okay('All sorted. Anything from a factory that I’ll eat on Pesach, I buy certified for Pesach.','','Sell some of it');if(gone())return;

 /* ================= 3. selling ================= */
 /* a real sale, through the rabbi: 06-03, 06-04 */
 await next(780,()=>day('living'));if(gone())return;
 await okay('Some chametz I’d like to keep. My Rabbi can sell it for me to someone who isn’t Jewish.','Over Pesach it really is theirs. His form is on my table.','Read the form');if(gone())return;
 /* 06-04: read it, name and address, a number to reach me, where it is, and nothing stuck to my pots. I tap the lines of the form */
 {const f={name:0,num:0,where:0,sign:0},ink=(x,y,n)=>`<path d="M${x} ${y}${[...Array(n)].map((_,i)=>`q${9+i%3*3} ${i%2?16:-16} ${20+i%3*4} 0`).join('')}" fill="none" stroke="#2c3f8a" stroke-width="4" stroke-linecap="round"/>`,
   line=(k,y,t,h=50)=>`${words(130,y-9,t,23).replace('text-anchor="middle"','text-anchor="start"')}<rect x="130" y="${y}" width="540" height="${h}" rx="6" fill="#fffdf6" stroke="#8a7750" stroke-width="2.5"/>`+TP(k,130,y,540,h,t),
   box=(k,y,t,on1)=>`<rect x="134" y="${y}" width="34" height="34" rx="5" fill="#fffdf6" stroke="#8a7750" stroke-width="2.5"/>${on1?'<path d="M140 '+(y+17)+'l9 10l16 -21" fill="none" stroke="#2c3f8a" stroke-width="6" stroke-linecap="round"/>':''}${words(184,y+26,t,23).replace('text-anchor="middle"','text-anchor="start"')}`+TP(k,130,y-6,540,46,t),
   form=()=>`<rect x="100" y="8" width="600" height="744" rx="8" fill="#f8efd8" ${L}/>${words(400,58,'Sale of chametz',36)}${['I ask my Rabbi to sell all my chametz for me.','The sale is complete, and the buyer may come','and take what he has bought.'].map((t,i)=>words(400,98+i*27,t,21,'#4a3a2a')).join('')}`
    +line('name',208,'Name and address',62)+(f.name?ink(150,232,9)+ink(150,256,13):'')+line('num',316,'Phone number',46)+(f.num?ink(150,341,7):'')
    +words(130,408,'Where the chametz is',23).replace('text-anchor="middle"','text-anchor="start"')+box('any',424,'Somewhere at home',0)+box('cup',474,'The upper left kitchen cupboard',f.where)+box('pots',540,'And what is stuck to my pots',0)
    +line('sign',638,'Signed',56)+(f.sign?ink(160,668,8):''),
   show=()=>draw(form(),'#b98552',[90,0,620,760]);
  let c='“I ask my Rabbi to sell all my chametz for me. The sale is complete, and the buyer may come and take what he has bought.”',s2='I fill it in. I tap a line of the form.';
  for(;;){show();$$('#shul .tp circle').forEach(e=>e.remove());q=await pickOne(c,s2,[]);if(gone())return;s2='';
   if(q==='name'){f.name=1;A.page();c='My name and address, written clearly. The buyer needs to know who I am and where I live.'}
   else if(q==='num'){f.num=1;A.page();c='My phone number, so that the buyer can reach me.'}
   else if(q==='any'){wrong();c='It’s proper to say exactly where it is.'}
   else if(q==='cup'){f.where=1;A.tick();c='The upper left kitchen cupboard.'}
   else if(q==='pots'){wrong();c='Nobody buys what’s stuck to a pot, and it isn’t put on the form.'}
   else if(q==='sign'){if(!f.name){wrong();c='The buyer needs to know who is selling. My name and address go in first.'}else if(!f.num){wrong();c='If the buyer wants to come for what’s his, he has to be able to reach me. My number goes in first.'}else if(!f.where){wrong();c='The form has to say where the chametz is.'}else{f.sign=1;A.page();break}}}
  show();$$('#shul .tp').forEach(e=>e.remove());await okay('Signed. Name, address, number and the upper left cupboard: all my chametz.','','Take it to my Rabbi');if(gone())return;
  draw(`<g transform="translate(40 150) scale(.5)">${form()}</g><ellipse cx="590" cy="588" rx="95" ry="16" fill="#3a2010" opacity=".3"/>${pic('rb_show',495,70,178,530)}`,'#d9c3a0',[40,40,720,580]);$$('#shul .tp').forEach(e=>e.remove());A.good(3);
  await okay('My Rabbi takes the form. “I’ll sell it with everyone else’s. Shut it away, and label the door. Chag sameach.”','','Chag sameach');if(gone())return}

 /* the cupboard: 06-03 (pasta, flavoured medicine), 06-04 (label and close), 09-05 (kitniyot may stay) */
 const CUP=[['pasta','The pasta'],['beer','The beer'],['med','Flavoured medicine'],['rice','The rice'],['matza','The matza']],inn=new Set();
 const MED=S_('M-24 -30h48v78h-48z','#8a4a6a')+S_('M-16 -50h32v20h-32z','#f1ead8')+S_('M-24 -6h48v28h-48z','#fdf6e6')+'<path d="M-10 8h20M0 -2v20" stroke="#d9443b" stroke-width="7"/>';
 const cup=(...a)=>draw(cupArt(...a),'#d9c3a0',[90,30,620,500]),cupArt=(tape=0,label='',shut=0)=>`<rect x="110" y="30" width="580" height="500" fill="#8a5c34" ${L}/><rect x="140" y="60" width="520" height="440" fill="#5a3a24"/><path d="M140 290h520" stroke="#b98552" stroke-width="16"/>`
   +(shut?`<rect x="140" y="60" width="260" height="440" fill="#c99a63" ${L}/><rect x="400" y="60" width="260" height="440" fill="#c99a63" ${L}/><circle cx="372" cy="290" r="11" fill="#3a2417"/><circle cx="428" cy="290" r="11" fill="#3a2417"/>`
   :[...inn].map((k,i)=>`<g transform="translate(${230+(i%3)*170} ${i<3?200:412}) scale(1.7)">${k==='med'?MED:ART[k]}</g>`).join(''))
   +(tape?`<rect x="90" y="262" width="${620*tape}" height="56" fill="#e8d9a0" opacity=".95" stroke="#8a7750" stroke-width="3"/>`:'')
   +(label?`<rect x="220" y="120" width="360" height="90" fill="#fff" ${L}/>`+words(400,178,label,42):'');
 await next(800,()=>cup());if(gone())return;
 {let c='What goes in the closed cupboard?',s='It’s what I’m selling.';for(;;){q=await several(c,s,CUP,inn,'That’s everything',()=>cup());if(gone())return;s='';
   if(inn.has('rice')){wrong();inn.delete('rice');c='Rice is kitniyot. It may stay in the house, so it doesn’t need selling.';continue}
   if(inn.has('matza')){wrong();inn.delete('matza');c='The matza is for Pesach. It stays out.';continue}
   const m=['pasta','beer','med'].find(k=>!inn.has(k));
   if(m){wrong();c={pasta:'The pasta is still on the side. It’s chametz.',beer:'The beer is still out. It’s chametz too.',med:'The medicine may have a little chametz in it. It goes in too.'}[m];continue}
   break}}
 A.cloth();
 await hold('I close the doors and tape them shut.','','Pull the tape across',v=>cup(v,'',1),1300);if(gone())return;
 {let c='What do I write on it?';for(;;){cup(1,'',1);q=await pickOne(c,'',[['sold','“Sold chametz”'],['food','“Food”'],['bare','Nothing']]);if(gone())return;if(q==='sold')break;wrong();c='It’s best to say what it is, so I don’t open it by mistake on Pesach.'}}
 cup(1,'Sold chametz',1);A.good(3);await okay('Sold chametz. I won’t open that door until after Pesach.','','On to the kitchen');if(gone())return;

 /* ================= 4. kashering ================= */
 /* each thing the way it took chametz in: 10-06. Clean first: 10-09. Hob 11-02, oven 11-03, sink and counters 11-01, fridge 11-07,
    cutlery and non-stick 11-08 (a day unused or soap, then a cold rinse: 10-11), earthenware 11-11, glass 11-12 */
 const flames=(x,y,v)=>v?[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return`<circle cx="${x+Math.cos(a)*48}" cy="${y+Math.sin(a)*48}" r="11" fill="#4a9be8" opacity="${.5+.5*Math.sin(v*30+i)**2}"/>`}).join(''):'',
  BURN=[[240,170],[560,170],[240,420],[560,420]],
  hob=(v=0,foil=0)=>`<rect x="60" y="20" width="680" height="560" rx="30" fill="#c9ccd4" ${L}/>`+BURN.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="34" fill="#4a4d5c" ${L}/>${flames(x,y,v)}<path d="M${x-90} ${y}h55M${x+35} ${y}h55M${x} ${y-90}v55M${x} ${y+35}v55" stroke="${foil?'#eef1f8':'#2a2d38'}" stroke-width="${foil?26:18}" stroke-linecap="round"/>${foil?`<path d="M${x-80} ${y-7}l20 12M${x+50} ${y+7}l22 -10M${x-6} ${y-75}l12 18" stroke="#9aa0b4" stroke-width="4"/>`:''}`).join(''),
  oven=(v=0)=>`<rect x="100" y="20" width="600" height="560" rx="20" fill="#9aa0ac" ${L}/><rect x="120" y="40" width="560" height="90" fill="#6f7484" ${L}/><g transform="translate(400 85) rotate(${v?150:-120})"><circle r="34" fill="#e8e4da" ${L}/><path d="M0 0v-30" stroke="#b0453c" stroke-width="8"/></g><rect x="160" y="170" width="480" height="370" rx="16" fill="#2a2d38" ${L}/><rect x="180" y="190" width="440" height="330" rx="10" fill="#ff7a2a" opacity="${v*.75}"/><path d="M180 310h440M180 420h440" stroke="#c9ccd4" stroke-width="8"/>`,
  sink=(lit='',foil=0)=>{const a=(k,d,f)=>`<path d="${d}" fill="${lit.includes(k)?'#bfe4f5':f}" ${L}/>`;return a('far','M20 80h210v440H20z','#d9d2c4')+a('near','M230 80h110v440H230z','#e6e0d4')+a('walls','M340 80h440v440H340z','#b9bfc9')+a('bottom','M400 150h320v300H400z','#cfd5df')+'<circle cx="560" cy="300" r="24" fill="#4a4d5c"/><path d="M560 20v120" stroke="#8d96a5" stroke-width="26" stroke-linecap="round"/>'
    +(foil&1?'<g opacity=".95"><path d="M20 80h320v440H20z" fill="#dfe4ee" stroke="#8a8f9c" stroke-width="4"/><path d="M60 130l90 60M240 120l50 90M80 380l130 40M200 260l90 30" stroke="#aab0c0" stroke-width="6"/></g>':'')+(foil&2?'<rect x="385" y="135" width="350" height="330" rx="40" fill="#e06a52" opacity=".92" stroke="#3a2417" stroke-width="5"/>':'')},
  kettle=(x,y,v)=>`<g transform="translate(${x} ${y}) rotate(-35)"><path d="M-55 -20q55 -60 110 0l-8 90h-94z" fill="#d9dde6" ${L}/><path d="M-50 0L-105 -20l8 30z" fill="#d9dde6" ${L}/><path d="M55 0q45 10 0 50" fill="none" stroke="#3a2417" stroke-width="14"/></g>`+(v?`<path d="M${x-100} ${y+44}q-24 30 -20 90" fill="none" stroke="#7fc1e8" stroke-width="${10+8*Math.sin(v*40)**2}" stroke-linecap="round"/>`:''),
  fridge=`<rect x="160" y="10" width="480" height="580" rx="30" fill="#e8ecf2" ${L}/><rect x="195" y="45" width="410" height="510" fill="#cfdbe8" ${L}/><path d="M195 215h410M195 385h410" stroke="#8d96a5" stroke-width="12"/>`,
  PAN=S_('M-70 -10h120q0 50 -60 50t-60 -50z','#2a2d38')+'<path d="M50 -4l62 -18" stroke="#3a2417" stroke-width="18" stroke-linecap="round"/>',
  FORKS='<g fill="none" stroke="#8a8f9c" stroke-width="12" stroke-linecap="round"><path d="M-34 -40v26q0 14 14 14t14 -14v-26M-20 0v48M28 -42q-18 8 -12 42h12v48"/></g>',
  MUG=S_('M-40 -36h70v66q0 16 -35 16t-35 -16z','#b0663a')+'<path d="M30 -20q36 4 0 38" fill="none" stroke="#3a2417" stroke-width="10"/>',
  GLASS=(x,foot,h=90)=>pic('gl0',x-h*1.118,foot-h*1.13,h*2.1875,h*1.333),GLASSES=GLASS(-34,38)+GLASS(36,44),
  /* the glasses in a basin under the kitchen tap. lv how full it is, n how many glasses are in it, run 1 while the water runs, chip the day */
  /* clear, so that the water line is seen above the glasses. Y is how high the water stands */
  tub=(lv,n,run=0,Y=520-180*lv,x=120+(Y-300)*.214)=>`<ellipse cx="400" cy="300" rx="280" ry="34" fill="#f2f6f8" ${L}/><path d="M120 300L165 510Q172 534 200 534H600Q628 534 635 510L680 300A280 34 0 0 1 120 300z" fill="#f2f6f8" opacity=".8"/>${[[265,500],[400,514],[535,500]].slice(0,n).map(([a,b])=>`<ellipse cx="${a}" cy="${b-4}" rx="44" ry="8" fill="#3a2010" opacity=".2"/>`+GLASS(a,b,128)).join('')}${lv>.04?`<path d="M${x} ${Y}L165 510Q172 534 200 534H600Q628 534 635 510L${800-x} ${Y}z" fill="#5fb0e0" opacity=".46"/><ellipse cx="400" cy="${Y}" rx="${400-x}" ry="20" fill="#b9e0f5" opacity=".9" stroke="#3f88b8" stroke-width="5"/>${lv>.6?`<path d="M210 ${Y}q26 -9 52 0t52 0M440 ${Y-6}q24 -8 48 0t48 0M350 ${Y+8}q22 -7 44 0t44 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`:''}`:''}${run?`<path d="M481 140V${Y-4}" stroke="#9fd2ee" stroke-width="20" stroke-linecap="round"/>`:''}<path d="M120 300L165 510Q172 534 200 534H600Q628 534 635 510L680 300M120 300A280 34 0 0 0 680 300" fill="none" ${L}/><path d="M156 352L180 470" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/>`,
  basin=(lv,n,run=0,chip=null,tips=0)=>`<rect x="300" y="34" width="26" height="96" rx="12" fill="#9aa0ac" ${L}/><path d="M322 62h146q34 0 34 34v44h-42v-34h-138z" fill="#b9bfc9" ${L}/><ellipse cx="400" cy="534" rx="260" ry="22" fill="#3a2010" opacity=".28"/><g transform="rotate(${tips} 640 530)">${tub(lv,n,run)}</g>`
   +(chip?`<rect x="20" y="12" width="250" height="116" rx="18" fill="#fff6e2" ${L}/>${words(145,58,chip[0],38)}${words(145,102,chip[1],30,'#5a3a1c')}`:'')+[0,1,2].slice(n).map(i=>`<ellipse cx="${220+i*180}" cy="680" rx="50" ry="10" fill="#3a2010" opacity=".25"/>`+GLASS(220+i*180,686,128)).join(''),
  basinAt=(...a)=>{const t=a.pop();draw(`<rect x="-2000" y="-2000" width="5000" height="2190" fill="#e6ece9"/><path d="M-2000 90H3000M-2000 -10H3000M-2000 -110H3000M-2000 -210H3000${[...Array(21)].map((_,i)=>`M${-600+i*100} -2000V186`).join('')}" stroke="#c3cfcb" stroke-width="4"/><path d="M-2000 188H3000" stroke="#8a7750" stroke-width="6"/>`+basin(...a)+t,'#b8a284',[20,0,760,700])},
  /* Nisan, from today to the seder. from and to: the days the glasses are in the water */
  NIS=[10,11,12,13,14],cellX=d=>30+(d-10)*124,
  nisan=(from,tap)=>draw(words(400,70,'Nisan',48)+NIS.map(d=>`<rect x="${cellX(d)}" y="110" width="118" height="150" rx="12" fill="${d===14?'#f5d98a':'#fff6e2'}" ${L}/>${words(cellX(d)+59,185,String(d),56)}${d===10?words(cellX(d)+59,235,'today',30,'#8c1f2c'):''}`).join('')+`<rect x="650" y="110" width="120" height="150" rx="12" fill="#2c3a6a" ${L}/><path d="M722 138a30 30 0 1 0 14 46a34 34 0 0 1 -14 -46z" fill="#ffe08a"/>${words(710,238,'seder',34,'#fff')}`
   +(from?`<rect x="${cellX(from)+59}" y="290" width="372" height="58" rx="29" fill="#7fc1e8" ${L}/>${words(cellX(from)+245,331,'in the water',34)}${words(cellX(from)+59,390,'in',32)}${words(cellX(from)+431,390,'out',32)}`:'')+(tap?NIS.map(d=>TP('n'+d,cellX(d),110,118,150,d+' Nisan')).join(''):''),'#d9c3a0',[0,10,800,400]),
  flow=async(n,fn)=>{for(let i=1;i<=n;i++){fn(i/n);await wait(65);if(gone())return}},
  TRAY=S_('M-90 -25h180l-14 58h-152z','#6f7484')+'<path d="M-66 -4h132" stroke="#3a2417" stroke-width="5"/>';
 const ST={hob:[375,445,150,50,'The hob'],oven:[385,495,140,135,'The oven'],sink:[520,440,230,80,'The sink and counters'],fridge:[90,300,115,330,'The fridge'],things:[905,210,145,165,'Pots and dishes']},
  overlay=`<g ${L}><rect x="392" y="496" width="128" height="134" fill="#9aa0ac"/><rect x="406" y="536" width="100" height="78" fill="#2a2d38"/><path d="M410 515h92" fill="none"/><rect x="396" y="462" width="120" height="20" fill="#4a4d5c"/></g>`,made=new Set();
 const kitchen=()=>{scene(1200,800,roomPic('kit','')+overlay+Object.entries(ST).map(([k,[x,y,w,h,n]])=>TP(k,x,y,w,h,n)+(made.has(k)?tick(x+w/2,y+h/2):'')).join(''),[80,200,980,440]);$$('#shul .tp').forEach(e=>{const c=e.querySelector('circle');if(made.has(e.dataset.g))c.remove();else{c.setAttribute('r',20);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',7)}})};
 await next(840,()=>kitchen());if(gone())return;
 await okay('Now the kitchen. Each thing is kashered the way it took chametz in.','And each one is cleaned first.','Begin');if(gone())return;

 const WAYS=[['clean','Clean it'],['heat','Heat it'],['water','Boiling water'],['cover','Cover it']],
  /* clean it, and then what? Gives back the way chosen */
  method=async(name,pic_,bits,right,why,early)=>{let c=name+'. What first?';
   for(;;){draw(pic_);q=await pickOne(c,'',WAYS);if(gone())return;if(q==='clean')break;wrong();c=early||'First it has to be clean. What first?'}
   await scrub('I clean it well, with soap where I can.','',pic_,bits);if(gone())return;c='It’s clean. What now?';
   for(;;){draw(pic_);q=await pickOne(c,'',[...WAYS.slice(1),['none','Nothing more']]);if(gone())return;if(right.includes(q))return q;wrong();c=why[q]}};
 /* I tap the kitchen tap, and the basin fills */
 const fillUp=async(chip,c)=>{basinAt(0,3,0,chip,TP('tap',400,40,160,150,'The tap'));await pickOne(c,'I turn on the tap.',[]);if(gone())return;cap('');$('#panel').innerHTML='';A.water();await flow(16,v=>basinAt(v,3,1,chip,''));if(gone())return;basinAt(1,3,0,chip,'')};
 let way={};
 const DO={
  async hob(){const m=await method('The gas hob',hob(),[[240,300,'crumb'],[400,200,'smear'],[470,420,'crumb'],[600,300,'smear']],['heat','cover'],
    {water:'Not water. The bars that hold my pots are heated, or wrapped in thick foil.',none:'For the bars, the custom is more than cleaning. They’re heated, or wrapped.'});if(gone())return;way.hob=m;
   if(m==='cover')await hold('I wrap thick foil round the bars that hold my pots.','','Wrap the bars',v=>draw(hob(0,v>.5)),1200);else await hold('I heat the bars that hold my pots.','','Heat the bars',v=>draw(hob(v)),1600);if(gone())return;
   await hold('Then, as is the custom, all the flames burn for about 15 minutes.','','Let them burn',v=>{draw(hob(v||.01,m==='cover')+words(400,310,Math.round(v*15)+' min',52))},2200);if(gone())return;
   draw(hob(0,m==='cover'));await okay('The hob is ready. The top under the bars only needed cleaning.','')},
  async oven(){await method('The oven and its racks',oven(),[[260,480,'smear'],[420,300,'crumb'],[540,480,'smear'],[300,330,'crumb']],['heat'],
    {water:'Boiling water isn’t the oven’s way. It bakes, so it’s run hot.',cover:'Covering isn’t how the oven is done. It’s run hot.',none:'Clean isn’t enough here. The oven is run on its hottest.'});if(gone())return;
   await hold('On its hottest, for half an hour.','','Run the oven hot',v=>draw(oven(v)+words(400,370,Math.round(v*30)+' min',60,'#fff6e2')),2400);if(gone())return;
   const tr=`<g transform="translate(400 330) scale(2.6)">${TRAY}</g>`;let c='And my old baking trays?';
   for(;;){draw(tr,'#d9c3a0',[150,200,500,260]);q=await pickOne(c,'',[['in','Heat them in the oven too'],['boil','Pour boiling water on them'],['away','Clean them and put them away']]);if(gone())return;if(q==='away')break;wrong();c='The trays took it in by fire. The heat they’d need would likely ruin them. What then?'}
   A.cloth();draw(tr+tick(620,240),'#d9c3a0',[150,200,500,260]);await okay('They go away with the other chametz things. For Pesach I’ll use other trays.','')},
  async sink(){const m=await method('The sink and counters',sink(),[[120,200,'crumb'],[280,420,'smear'],[440,200,'crumb'],[640,400,'smear'],[180,380,'crumb']],['water','cover'],
    {heat:'I can’t put these in a fire. Hot liquids get onto them, so boiling water, or a cover.',none:'Hot food and drink get onto these. The custom is boiling water, or a cover.'});if(gone())return;way.sink=m;
   if(m==='water'){await until('prep','The kettle has boiled. The sink is still wet.','',[['now','Pour it straight on'],['dry','Dry everything first']],'dry',{now:'Cold water on top would cool the boiling water. The boiling water should touch the surface itself.'});if(gone())return;A.cloth();
    const ORD=[['bottom','Bottom of the sink',560,300],['walls','Sides of the sink',370,120],['near','Counter by the sink',285,300],['far','Counter farther off',125,300]];let lit=[],c='I pour in stages, a kettle at a time. Where first?';
    while(lit.length<4){draw(sink(lit.join(' '))+[...ORD].map(([k,n,x,y])=>lit.includes(k)?tick(x,y):TP(k,x-55,y-55,110,110,n)).join(''));
     q=await pickOne(c,'',ORD.filter(a=>!lit.includes(a[0])).reverse().map(a=>[a[0],a[1]]));if(gone())return;
     if(q!==ORD[lit.length][0]){wrong();c='The sink first, bottom and then sides. Then the counter, moving away from the sink.';continue}
     const[k,n,x,y]=ORD[lit.length];await hold(n+'.','','Pour',v=>draw(sink([...lit,v>.5?k:''].join(' '))+kettle(x+90,y-130,v)),900);if(gone())return;lit.push(k);c=lit.length<4?'Where next?':''}
    draw(sink(lit.join(' ')));await okay('Every part has had its boiling water.','')}
   else{const got=new Set();let c='I cover them. I tap each one.';
    while(got.size<2){const f=(got.has('c')?1:0)|(got.has('s')?2:0);draw(sink('',f)+(got.has('c')?tick(180,300):TP('c',60,180,240,240,'The counters'))+(got.has('s')?tick(560,300):TP('s',440,180,240,240,'The sink')));
     q=await pickOne(c,'',[['c','Foil on the counters'],['s','An insert in the sink']].filter(a=>!got.has(a[0])));if(gone())return;got.add(q);A.cloth();c=got.size<2?'And the other one.':''}
    draw(sink('',3));await okay('Foil on the counters, and a plastic insert in the sink.','')}},
  async fridge(){const why='Only cold food goes in here, so crumbs are the worry. Cleaning is enough.';
   await method('The fridge',fridge,[[300,190,'crumb'],[500,200,'smear'],[340,360,'crumb'],[470,520,'smear'],[260,525,'crumb']],['none'],{heat:why,water:why,cover:why});if(gone())return;
   draw(fridge+tick(400,300));await okay('Clean, and that’s all it needs. The food cupboards are the same.','')},
  async things(){const TH={cut:['My metal cutlery',FORKS,215,200],pan:['My non-stick pan',PAN,590,200],mug:['My clay mug',MUG,215,430],glass:['My glasses',GLASSES,590,430]},got={};
   const table=()=>draw(`<rect x="10" y="40" width="780" height="540" rx="30" fill="#b98552" ${L}/>`+Object.entries(TH).map(([k,[n,a,x,y]])=>`<g transform="translate(${x} ${y}) scale(${k==='glass'&&got[k]?.3:1.4})">${k==='glass'&&got[k]?`<g transform="translate(-400 -420)">${basin(1,3).replace(/^<rect[^>]*><path[^>]*>/,'')}</g>`:a}</g>${TP('t_'+k,x-140,y-100,280,180,n)}${tag(x,y+95,n.slice(3),32)}${got[k]?tick(x+120,y-70):''}`).join(''));
   let c='Which of these first? I tap one.';
   while(Object.keys(got).length<4){table();q=await pickOne(c,'',[]);if(gone())return;const k=q.slice(2);if(!TH[k]||got[k]){c='Which of the others?';continue}
    const[n,a]=TH[k],one=()=>draw(`<g transform="translate(400 300) scale(3)">${a}</g>`,'#d9c3a0',[150,110,500,380]);A.tick();let t=n+'. What do I do?';
    for(;;){one();q=await pickOne(t,'',k==='glass'?[['ask','Ask my Rabbi']]:[['boil','Into boiling water'],['oven','Into a hot oven'],['away','Put it away']]);if(gone())return;
     if(k==='cut'&&q==='oven'){wrong();t='For forks and spoons, a pot of boiling water is the way.';continue}
     if((k==='pan'||k==='mug')&&q!=='away'){wrong();t=k==='pan'?'A non-stick pan can’t be kashered. The heat it would need would ruin it.':'Clay has soaked it in, and boiling water won’t draw it all out. It can’t be kashered.';continue}
     break}
    if(q==='boil'){way.cut='boil';const pot=v=>`<path d="M220 270h360v220q0 40 -40 40h-280q-40 0 -40 -40z" fill="#9aa0ac" ${L}/><ellipse cx="400" cy="270" rx="180" ry="44" fill="#7fc1e8" ${L}/>${[...Array(9)].map((_,i)=>`<circle cx="${270+i*32}" cy="${270+((i*7)%5)*6-12}" r="${6+Math.sin(v*25+i)**2*8}" fill="#fff" opacity=".8"/>`).join('')}<g transform="translate(400 ${140+v*100}) scale(2)">${FORKS}</g>`+[...Array(6)].map((_,i)=>`<circle cx="${300+i*40}" cy="555" r="14" fill="#4a9be8"/>`).join('');
      await hold('Clean, and a day unused or with soap in the water, they go in boiling water.','','Dip them in',v=>draw(pot(v)),1300);if(gone())return;got[k]='boil';A.glug();c='A cold rinse, and they’re kashered. Which next?'}
    else if(q==='ask'){/* 11-12 and 10-13, and Sam's ruling for South Africa */
     const me1=bub('Rabbi, may I use my glasses on Pesach? They’ve only held cold drinks. Once, beer stood in one for a whole day.',1);
     table();await step_(me1,[['ok','Send']]);if(gone())return;
     await step_(bub('There are three opinions about glass. Some say it takes nothing in, so washing is enough. Some say it’s like clay, and can’t be kashered.'),[['ok','And the third?']]);if(gone())return;
     await step_(bub('And the third?',1)+bub('That glass is like metal, and is kashered in boiling water. It’s the main opinion, but many Ashkenazim don’t kasher glass at all.'),[['ok','So what do we do?']]);if(gone())return;
     await step_(bub('So what do we do?',1)+bub('In South Africa we soak glass for three days. Put the glasses under water, and change it every 24 hours.'),[['ok','And a glass dish from the oven?']]);if(gone())return;
     await step_(bub('And a glass dish from the oven?',1)+bub('That has held hot chametz. Ask me about it before you use it on Pesach.'),[['ok','Thank you, Rabbi']]);if(gone())return;$('#panel').innerHTML='';
     t='Three days in the water. Which day do I start?';
     for(let s='I tap a day.';;s=''){nisan(0,1);$$('#shul .tp circle').forEach(e=>e.remove());q=await pickOne(t,s,[]);if(gone())return;const d=+q.slice(1);if(d===10)break;
      if(d===11){t='They’d only come out on the 14th, the morning I burn my chametz. Is there an earlier day?';continue}
      wrong();t=`From the ${d}th, three days end on the ${d+3}th. By then it’s already Pesach.`}
     A.good(2);nisan(10);await okay('Today. They go in on the 10th, and come out on the 13th.','Peninei Halacha, Pesach 10:13','Wash them first');if(gone())return;
     await hold('I wash the glasses well.','','Wash them',v=>draw(`<g transform="translate(400 300) scale(3)">${a}</g>`+[...Array(9)].map((_,i)=>`<circle cx="${190+i*52}" cy="${200+((i*37)%90)+v*60}" r="${8+i%3*3}" fill="#bfe3f5" opacity="${v<1?.85:0}" ${L}/>`).join(''),'#d9c3a0',[150,110,500,380]),1000);if(gone())return;
     const day1=['10 Nisan','Day 1 of 3'];
     for(let i=0;i<3;i++){basinAt(0,i,0,day1,[0,1,2].slice(i).map(j=>TP('gl'+j,160+j*180,550,120,140,'A glass')).join(''));await pickOne(i?'':'They go into the basin.',i?'':'I tap each one.',[]);if(gone())return;A.tone(1500+i*150,.12,.05)}
     await fillUp(day1,'Now the water. It has to cover them.');if(gone())return;
     await okay('They’re under the water. Tomorrow at this time I change it.','');if(gone())return;got[k]='soak';c='The glasses are soaking. Which next?'}
    else{got[k]='away';A.cloth();await okay(n.replace('My ','The ')+' goes away until after Pesach.','');if(gone())return;c='Which next?'}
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
  {await next(470,()=>shulView());if(gone())return;
   await okay('After Shacharit, someone finishes a tractate of Talmud. The last lines are read out.','','Join them');if(gone())return;
   {const had=[],tbl=()=>draw(`<rect x="40" y="250" width="720" height="330" rx="26" fill="#f4f0e6" ${L}/><path d="M40 300h720" stroke="#d9cfb8" stroke-width="4"/>`
      +(had.includes('cake')?`<ellipse cx="270" cy="430" rx="120" ry="52" fill="#fdf7e8" ${L}/>`+bit([250,425,'crumb']):`<ellipse cx="270" cy="430" rx="120" ry="52" fill="#fdf7e8" ${L}/><g transform="translate(270 405) scale(1.7)">${ART.cake}</g>`+TP('cake',150,330,240,160,'A slice of cake'))
      +`<ellipse cx="560" cy="440" rx="50" ry="10" fill="#3a2010" opacity=".25"/>${pic(had.includes('drink')?'oj2':'oj0',485,340,150,150*298/420)}`+(had.includes('drink')?'':TP('drink',490,330,140,150,'A glass of orange juice')),'#d9c3a0',[20,200,760,400]);
    let c='There is cake on the table, and a drink. Sharing this meal takes the place of the fast.',s2='I tap what I’ll have first.';
    while(had.length<2){tbl();q=await pickOne(c,s2,[]);if(gone())return;s2='';
     if(q==='drink'&&!had.includes('cake')){wrong();c='Mezonot comes before Shehakol. The cake is first.';continue}
     if(q!=='cake'&&q!=='drink')continue;cap('');await sayIt(q==='cake'?'mezonot':'shehakol');if(gone())return;had.push(q);A.good(2);c=q==='cake'?'And the drink.':''}
    tbl();await okay('I’ve shared the meal of the siyum, and so I don’t fast today.','','Go home')}}
  }
 if(gone())return;

 /* ================= 6. the last chametz ================= */
 /* eaten to the end of the fourth hour of the day, gone before the sixth: 13-07, 03-06, 05-04. No matza today: 13-06 */
 let hour=3,ate=false;
 const TIMES=()=>S.t=Math.round(405+(hour-1)*59),hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,endOf=h=>hm(Math.round(405+h*59));
 const dial=()=>{const cell=i=>{const x=40+(i-1)*120;return`<rect x="${x}" y="90" width="118" height="80" fill="${i<=4?'#cfe3b0':i===5?'#f5d98a':'#e59a8a'}" ${L}/>${words(x+59,143,String(i),38)}`},sx=99+(hour-1)*120;
  draw(`${words(400,45,'The hours of the day',38)}${[1,2,3,4,5,6].map(cell).join('')}<circle cx="${sx}" cy="204" r="26" fill="#ffc75e" ${L}/>${words(280,266,'eat chametz',32)}${words(580,266,'no eating',28)}${words(280,298,'until '+endOf(4),28,'#5a3a1c')}${words(580,298,'burnt by '+endOf(5),26,'#5a3a1c')}<path d="M42 232h474M522 232h114" stroke="#3a2417" stroke-width="5"/>${words(400,340,'It’s the '+['','first','second','third','fourth','fifth','sixth'][hour]+' hour: '+endOf(hour-1)+' to '+endOf(hour)+'.',34)}<rect x="60" y="360" width="680" height="220" rx="24" fill="#b98552" ${L}/>`
   +(ate?'':`<ellipse cx="240" cy="480" rx="130" ry="70" fill="#f4f0e6" ${L}/>${food('toast',240,470,150)}`)+`<g transform="translate(560 470)"><path d="M-80 -40q80 -40 160 0l14 100q-94 30 -188 0z" fill="#c9a66b" ${L}/><path d="M-60 -48q60 -46 120 0" fill="none" ${L}/></g>`+words(560,490,'Chametz',32))};
 await next(TIMES(),dial);if(gone())return;
 {let c='There’s still toast, and a bag to burn.',s='My shul’s calendar gives today’s times.';
  for(;;){TIMES();clk();dial();q=await pickOne(c,s,[...(ate?[]:[['eat','Have breakfast']]),['burn','Burn the chametz'],['wait','Let an hour pass']]);if(gone())return;s='';
   if(q==='wait'){hour++;A.tick();if(hour<6){c=hour===5?'The fifth hour. No more eating chametz, but it can still go on the fire.':'';continue}
    TIMES();clk();dial();wrong();await okay('The sixth hour has begun. My chametz should have been gone before now.','','Try that morning again');if(gone())return;hour=5;c='It’s the fifth hour again. What now?';continue}
   if(q==='eat'){if(hour>4){wrong();ate=true;c='From the fifth hour I don’t eat chametz. The toast goes with the rest.';o.late=1;continue}
    q=await pickOne('What’s for breakfast?','',[['matza','A piece of matza'],['toast','Toast']]);if(gone())return;
    if(q==='matza'){wrong();c='Not matza today. It waits for the seder tonight.';continue}
    ate=true;A.good(2);dial();await okay('My last toast until after Pesach. I brush the crumbs into the bag.','');if(gone())return;c='Breakfast is done.';continue}
   if(!ate&&hour<5){wrong();c='Breakfast first. What’s left after it goes on the fire.';continue}
   if(!ate)o.late=1;break}}

 /* what I left uncleaned comes back now, while there's still time */
 const FOUND={seat:['cake','a piece of cake under the cushions'],bag:['rusk','a rusk in my bag'],coat:['bisc','a biscuit in my coat pocket'],drawer:['crack','crackers in my desk drawer'],car:['bagel','a bagel in the car']};
 const burn=[...(o.late?['toast']:[]),...o.missed.map(k=>FOUND[k][0]),'bread','crack'];
 if(o.missed.length){draw(o.missed.map((k,i)=>`<g transform="translate(${400+(i-(o.missed.length-1)/2)*150} 300)">${bit([0,0,FOUND[k][0],130])}</g>`).join(''),'#e9dcc2');
  const l=o.missed.map(k=>FOUND[k][1]);A.tone(392,.3,.08);await okay(`On my way out I find ${l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]}.`,'I left that for later. There’s still time, so it goes on the fire.','Add it to the bag');if(gone())return}
 await next(TIMES(),()=>scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/>${tin(0)}`,[540,560,440,340]));if(gone())return;
 {const left=new Set(burn.map((k,i)=>i)),spot=i=>[[605,860],[915,860],[605,775],[915,775],[715,872],[815,872],[605,690],[915,690]][i],one=(k,x,y)=>k==='bisc'||k==='cake'?bit([x,y,k,46]):food(k==='bread'?'rusk2':k,x,y,70);
  const lay=()=>{$$('#shul .lay').forEach(e=>e.remove());$('#shul svg').insertAdjacentHTML('beforeend',`<g class="lay">${[...left].map(i=>{const[x,y]=spot(i);return`${one(burn[i],x,y)}${TP('b'+i,x-52,y-36,104,70,'A piece of chametz')}`}).join('')}</g>`)};
  let c='I put it on the fire, piece by piece.';while(left.size){lay();q=await pickOne(c,'',[]);if(gone())return;const i=+q.slice(1);if(!left.has(i))continue;left.delete(i);$$('#shul .lay').forEach(e=>e.remove());
   $('#drop').innerHTML=`<g class="fall">${one(burn[i],760,662)}</g>`;A.noise(420,.6,.2,0,.6);await wait(550);if(gone())return;$('#blaze').classList.add('big');$('#drop').innerHTML='';c=left.size?'And the next.':''}}
 await okay('It’s all burning. Now I give up any chametz I haven’t seen.','','Say Kol Chamira');if(gone())return;await sayIt('chamira2');if(gone())return;

 yearEnd('Ready for Pesach',[o.missed.length?'What I missed turned up in time, and burnt.':'I cleaned everywhere I take food.',
  'My chametz to keep is sold and taped up.',
  o.first==='siyum'?'My glasses soaked for three days, and I went to a siyum.':'My kitchen is kashered, and my glasses soaked for three days.'],'Get ready again',()=>openYear(S.who,'prep'))})()}
