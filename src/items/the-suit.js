/* ===== WOOL AND LINEN: shaatnez, before the wedding =====
   Sam, 31 December 2026: "Maybe as Daniel when you're shopping for a suit for your wedding you choose from different options and read the labels and
   one with wool and linen is definitely no good, and one with wool only or linen only still needs to be checked. Polyester only probably doesn't."
   Daniel chooses a suit with Ezra, and Rachel a coat with Noa. If the one I buy needs no check, my friend's does, and I go along: so the check is always played.
   Peninei Halacha, Kashrut (book 17) chapter 5. 5:1 the verse, wool is from sheep and linen is from flax, and two separate garments may be worn together.
   Sam, 1 January 2027: "An expensive one" must be checked, and not every wool suit.
   5:4 and 5:6 what joins them: weaving, sewing. 5:8 what is found today. A label with neither wool nor linen needs no check. An ordinary wool suit or coat needs none:
   "גם בחליפות ובמעילים רגילים מצמר, הסיכוי שיערבו פשתן רחוק עד שאין צריך לחשוש לו". A very expensive one must be checked, because its collar, its buttonholes or its
   shoulders are sometimes stiffened with linen: "הקונה חליפה או מעיל יקרים מאוד מצמר ... חובה עליו לבודקם". A linen suit should be checked, in case there is wool in its collar.
   The check is done in a laboratory, with a microscope, because each fibre has its own shape. So there are two in wool on the rail, one ordinary and one expensive, made by hand.
   5:2, note 1: shaatnez found in a garment is taken out of it.
   The shop, the clothes, the open jackets and the checking table are painted (tools/prep_suit_moon_window.py). The fibres under the microscope, the words on the label and the tickets are drawn */
YEAR.suit={n:'Wool and linen',s:'Reading the label before I buy',b:'Peninei Halacha',src:'Kashrut 5',c:'#4a5a78',own:1,p:[],go:()=>theSuit()};
const INK7='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',INK7s='stroke="#3a2417" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',
 /* a word in the picture, for a place that can be tapped */
 tag7=(x,y,t,z=26)=>`<g pointer-events="none"><rect x="${x-t.length*z*.27-12}" y="${y-z}" width="${t.length*z*.54+24}" height="${z*1.4}" rx="${z*.6}" fill="#fff6e2f2" stroke="#3a2417" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" fill="#2a1c22">${t}</text></g>`,
 /* something to tap: what it looks like, and the place around it */
 thing7=(g,n,x,y,w,h,inner='')=>`<g class="tp" data-g="${g}" tabindex="0" role="button" aria-label="${n}">${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/></g>`,
 dot7=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="17" fill="#fff" opacity=".55"/><circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#3a2417" stroke-width="2"/></g>`,
 tick7=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="19" fill="#4e8a4a" stroke="#fff6e2" stroke-width="4"/><path d="M${x-9} ${y}l6 7l12 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 /* a painting, its middle on x, its foot on y */
 stand7=(n,x,y,h)=>{const[w,H]=META[n],W=w*h/H;return`<ellipse cx="${x}" cy="${y-2}" rx="${h*.17}" ry="${h*.026}" fill="#2a1408" opacity=".3"/>${pic(n,x-W/2,y-h,W,h)}`},
 prop7=(n,x,y,w)=>{const h=w*META[n][1]/META[n][0];return`<ellipse cx="${x}" cy="${y-4}" rx="${w*.42}" ry="${Math.min(12,w*.07)}" fill="#3a2010" opacity=".28"/>${pic(n,x-w/2,y-h,w,h)}`};
/* lim: a painting that has an edge, so the screen stops there.
   A picture with one part of it (box) always whole between the words and the buttons. What is drawn outside the box fills the rest of the screen */
function box7(W0,H0,inner,box,lim){easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];let k9=0;
 shulFit=()=>{sides();const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-88,[x,y,w,h]=box,thin=k9&&vw<vh&&ph&&b-t<vh*.3,s=thin?k9:Math.max(.1,Math.min((vw-6)/w,(b-t)/h,2),/* lim 2: on a phone the room always fills the width. What doesn't fit between the words and the buttons goes behind the buttons */lim===2&&vw<vh?vw/W0:0),l=(thin||(k9=s),vw/2-(x+w/2)*s);
  sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${lim&&W0*s>vw-1?Math.min(0,Math.max(vw-W0*s,l)):l}px;top:${thin||h*s>b-t+1?t-y*s:!ph&&vw<vh?b-(y+h)*s:(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit.see=1;shulFit();$('#clk').textContent=clock()}
/* I tap, and a wrong tap gets its reason. why may name each thing, and x is for all the rest */
async function tap7(k,c,sub,ok,why={}){let q;for(;;){q=await pickOne(c,sub,[]);if(ok.includes(q))return q;A.no();helped(k);wrongCap();c=why[q]||why.x||c;sub=''}}
/* pages to read, one after the other */
const pages7=(c,l,last)=>kept(()=>new Promise(f=>{let i=0;const draw=()=>{cap('');const p=l[i],end=i===l.length-1;panel(`<div class="page pg7" style="--c:${c}"><small>${p.b}</small><h3>${p.h}</h3>${p.t}</div><div class="list${i?' duo':''}" style="margin-top:10px">${i?'<button class="btn alt" data-p>Back</button>':''}<button class="btn" data-nx>${end?last:'Turn the page'}</button></div>`,0);document.body.className='pan sh';
 on('[data-p]',()=>{i--;A.page();draw()});on('[data-nx]',()=>{A.page();if(!end){i++;return draw()}$('#panel').innerHTML='';f('ok')})};draw()}));
document.head.insertAdjacentHTML('beforeend','<style>.pg7 small.sr{display:block;margin:-4px 0 8px}@media(max-height:620px){.pg7{padding:9px 12px 3px}.pg7 p{font-size:15px;line-height:1.3;margin-bottom:7px}.pg7 h3{font-size:18px}.pg7 .he{font-size:21px;line-height:1.35}}.st7{animation:st7 1.5s infinite ease-in-out}@keyframes st7{0%{opacity:0;transform:translateY(8px)}50%{opacity:.8}100%{opacity:0;transform:translateY(-16px)}}@keyframes in7{from{opacity:0}to{opacity:1}}</style>');

/* ----- the clothes. Each one: what its cloth looks like, its colour, its label, its price. fib is what the label says it is made of */
const CUT7={
 m:{mix:{n:'The grey check suit',l:['Wool 60%','Linen 40%'],r:'R3 400'},
  wool:{n:'The navy suit',l:['Pure wool','Made by hand'],r:'R24 000'},
  plain:{n:'The brown suit',l:['Pure wool'],r:'R2 800'},
  linen:{n:'The blue suit',l:['Pure linen'],r:'R4 200'},
  poly:{n:'The black suit',l:['Polyester 100%'],r:'R1 500'}},
 w:{mix:{n:'The grey check coat',l:['Wool 70%','Linen 30%'],r:'R2 900'},
  wool:{n:'The red coat',l:['Pure wool','Made by hand'],r:'R19 000'},
  plain:{n:'The brown coat',l:['Pure wool'],r:'R2 600'},
  poly:{n:'The green coat',l:['Cotton 100%'],r:'R1 300'}}},
 /* what each one is called in art/: su_ and co_ on a hanger, li_ open, cl_ on the checking table. Two of them share an open jacket */
 art7=(k,coat)=>(coat?'co_':'su_')+k,lin7=(k,coat)=>coat&&k==='mix'?'li_su_mix':'li_'+art7(k,coat),
 /* on its hanger: the hook's top at x,y, H high. It hangs, so nobody measures it from the floor under it (data-near) */
 hang7=(n,x,y,H)=>{const w=H*META[n][0]/META[n][1];return`<g data-near>${pic(n,x-w/2,y,w,H)}</g>`},
 /* wood, seen from above: a counter or a table */
 plank7=(y,h)=>[-1600,-800,0,800,1600].map(x=>pic('cs_wood',x,y,801,h,'preserveAspectRatio="none"')).join(''),
 /* our street, with its sky and its road going on to the edges of a tall screen */
 street7=()=>`<rect x="-1000" y="-1500" width="3200" height="1520" fill="#dce6ea"/><rect x="-1000" y="880" width="3200" height="2000" fill="#b5aba6"/><image href="${IMG.street}" width="1190" height="898"/>`;
/* three fibres under the microscope. Wool has scales, linen has joints, cotton is a twisted ribbon. r: the height of the fibre, along a width of w */
const FIB7={wool:(w,r)=>`<path d="M0 ${-r}H${w}V${r}H0Z" fill="#efe2c6" stroke="#6b5a3a" stroke-width="3"/>${[...Array(Math.round(w/(r*.9)))].map((_,i)=>`<path d="M${i*r*.9+4} ${-r}q${r*.75} ${r*.5} ${i%2?r*.3:r*.5} ${r}t${r*.1} ${r}" fill="none" stroke="#6b5a3a" stroke-width="2.500"/>`).join('')}`,
 linen:(w,r)=>{const n=Math.max(2,Math.round(w/(r*4)));return`<path d="M0 ${-r*.7}H${w}V${r*.7}H0Z" fill="#e6dcae" stroke="#6b5f2f" stroke-width="3"/><path d="M0 0H${w}" stroke="#6b5f2f" stroke-width="1.500"/>${[...Array(n)].map((_,i)=>{const x=(i+.5)*w/n;return`<path d="M${x-5} ${-r}V${r}M${x+5} ${-r}V${r}M${x-9} ${-r*.8}L${x+9} ${r*.8}" stroke="#6b5f2f" stroke-width="3.500"/>`}).join('')}`},
 cotton:(w,r)=>{const n=Math.max(2,Math.round(w/(r*3.2))),l=w/n;return[...Array(n)].map((_,i)=>`<path d="M${i*l} 0Q${(i+.5)*l} ${-r*1.7} ${(i+1)*l} 0Q${(i+.5)*l} ${r*1.7} ${i*l} 0Z" fill="${i%2?'#f4f1e8':'#fffdf6'}" stroke="#7a7668" stroke-width="3"/>`).join('')}};

function theSuit(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',K=CUT7[S.who],L=Object.keys(K),it=W?'coat':'suit',read=new Set();let mine,sel,q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  /* the rail, with a friend and me standing in front of it, clear of the clothes */
  rail=(shut)=>{const g=840/L.length,X=i=>30+g*(i+.5),H=tallAt('cs_shop',art7('wool',W),0,955,1);return box7(900,1600,pic('cs_shop',0,0,900,1600)+pic('cs_ceil',0,-299,900,300)
   +L.map((k,i)=>thing7(k,K[k].n,X(i)-g/2+2,366,g-4,250,`<ellipse cx="${X(i)+10}" cy="${380+H*.52}" rx="${H*.2}" ry="${H*.44}" fill="#7a4a22" opacity=".16"/>`+hang7(art7(k,W),X(i),379,H)+(read.has(k)?`<g transform="translate(${X(i)-1} ${379+H*.155})"><rect x="-13" y="-7" width="26" height="17" rx="2" fill="#fbf6ea" stroke="#3a2417" stroke-width="1.500"/><path d="M-8 -1h16M-8 5h11" stroke="#3a2417" stroke-width="1.800"/></g>`:''))).join('')
   +`<g pointer-events="none">${whoAt('cs_shop',W?'noa2':'ez2',X(.5),1130)}${whoAt('cs_shop',W?'w_stand':'m_stand',X(1.5),1150)}</g>`,shut?[110,345,640,830]:[8,340,884,960],1)},
  /* inside the jacket, close to. turned: whether the label shows its words */
  inside=(k,turned)=>{const g=K[k],lab=turned?`<rect x="250" y="190" width="300" height="200" rx="8" fill="#fbf6ea" ${INK7}/><path d="M262 202H538V378H262Z" fill="none" stroke="#b9ad98" stroke-width="3" stroke-dasharray="9 7"/>${g.l.map((t,i)=>`<text x="400" y="${g.l.length>1?275+i*62:305}" text-anchor="middle" font-size="38" font-weight="700" fill="#2a1c22">${t}</text>`).join('')}`
    :'';
   box7(800,920,`<g transform="translate(-365 -623) scale(1.7)">${pic('cs_shop',0,0,900,1600)}</g>`+`<g data-near>${pic(lin7(k,W),49,26,703,766)}</g>`+thing7('label','The label',250,135,300,185,turned?'':dot7(395,250))+(turned?`<g pointer-events="none">${lab}</g>`:'')
   +`<g transform="translate(660 330) rotate(7)"><path d="M0 -70V-22" stroke="#3a2417" stroke-width="3"/><path d="M-66 -22H66V46H-66Z" fill="#fff6e2" ${INK7}/><text y="24" text-anchor="middle" font-size="30" font-weight="700" fill="#2a1c22">${g.r}</text></g>`
   +plank7(700,400)+plank7(1099,400)+`<path d="M-2000 700H2800" ${INK7}/>`
   +thing7('back','Back on the rail',20,690,350,225,`<path d="M50 724H340" stroke="#3a2417" stroke-width="15" stroke-linecap="round"/><path d="M50 723H340" stroke="#d3a244" stroke-width="9" stroke-linecap="round"/>${hang7(art7(k,W),195,714,134)}${tag7(195,880,'Back on the rail')}`)
   +thing7('buy','Buy it',430,690,350,225,`<ellipse cx="605" cy="842" rx="84" ry="8" fill="#3a2010" opacity=".3"/>${pic('cs_till',530,720,150,125)}${tag7(605,880,'Buy it')}`),[0,0,800,920])},
  /* two places, from the pavement: the laboratory on the left and my own door */
  outside=()=>box7(1190,898,street7()+thing7('lab','The shaatnez laboratory',16,410,262,270,dot7(66,600)+tag7(168,440,'Shaatnez laboratory',27))+thing7('home','Home',560,410,262,270,dot7(774,600)+tag7(700,440,'Home',30))
   +stand7(W?'w_stand':'m_stand',420,860,265)+hang7(art7(sel,W),W?462:464,648,tallAt('street',art7(sel,W),0,860,1)),[16,320,836,550],1),
  /* the work table in the laboratory. st: 0 the jacket lies closed, 1 its collar is open, 2 the thread is pulled, 3 the stiff cloth is out, 4 new cloth, sewn, with its ticket */
  table=(st,tps)=>{const c='cl_'+art7(sel,W),strip=(n,x='')=>`<g ${x}>${pic(n,328,282,141,42)}</g>`,hand=(n,x,r,d)=>`<g transform="translate(${x} 262) rotate(${r}) scale(.66)"><path d="${d}" fill="#efe7d6" stroke="#8a7a62" stroke-width="3"/>${pic(n,-144,0,META[n][0],META[n][1])}</g>`;
   return box7(800,920,[-1200,-800,-400,0,400,800,1200].map(y=>plank7(y,401)).join('')+pic('cs_lab',0,-360,800,1610)+`<ellipse cx="402" cy="848" rx="250" ry="16" fill="#08302a" opacity=".35"/>`+pic(c+(st===1?1:0),106,262,588,598)
    +(st===3?strip('cl_gap')+strip('cl_cot','style="animation:in7 .7s 1.1s both"')+`<g transform="translate(-250 24) rotate(-9 398 303)"><path d="M334 322H466" stroke="#08302a" stroke-width="7" opacity=".4"/>${strip('cl_lin')}</g>`:'')
    /* whoever checks it sits across the table from me */
    +`<g pointer-events="none">${hand('hL',262,172,'M-142 448L-190 1700H90L27 436Z')}${hand('hR',540,188,'M-27 436L-90 1700H190L139 448Z')}</g>`
    +(st===4?`<g transform="translate(560 420) rotate(8)"><path d="M-56 -66L-30 -32" stroke="#fff6e2" stroke-width="3"/><rect x="-75" y="-34" width="150" height="66" rx="8" fill="#fff6e2" ${INK7}/><text y="10" text-anchor="middle" font-size="30" font-weight="700" fill="#2c5a3a">Checked</text></g>`:'')+(tps||''),st===1?[190,190,420,380]:st===3?[46,190,560,400]:[0,0,800,920],1)},
  /* what I see when I look down the microscope, and three cards on the table under it */
  CARD={wool:'Wool',linen:'Linen',cotton:'Cotton'},
  scope=(fib,ask)=>box7(800,920,[-800,-400,0,400,800,1200].map(y=>plank7(y,401)).join('')+`<circle cx="400" cy="290" r="284" fill="#2b2e38"/><circle cx="400" cy="290" r="252" fill="#f5f3e4"/><clipPath id="eye7"><circle cx="400" cy="290" r="252"/></clipPath><g clip-path="url(#eye7)"><g transform="translate(120 360) rotate(-15)">${FIB7[fib](600,46)}</g></g><circle cx="400" cy="290" r="252" fill="none" ${INK7}/>`
   +Object.keys(CARD).map((f,i)=>{const x=18+i*260,c=`<rect x="${x}" y="640" width="244" height="262" rx="16" fill="#fff6e2" ${INK7}/><g transform="translate(${x+24} 735)">${FIB7[f](196,30)}</g><text x="${x+122}" y="862" text-anchor="middle" font-size="38" font-weight="700" fill="#2a1c22">${CARD[f]}</text>`;return ask?thing7(f,CARD[f],x,640,244,262,c):c}).join(''),[0,0,800,920]);
 S.t=900;S.L=S.Ls=1;NO=0;
 /* ---- the shop, and the law before anything is asked ---- */
 await next(()=>rail(1));if(gone())return;
 await okay(W?'I need a new coat, and Noa has come to the shop with me.':'I need a suit for the wedding, and Ezra has come to the shop with me.',`${pal}: “Before you choose, look at this verse.”`,'“Show me”');if(gone())return;
 await pages7('#4a5a78',[
  {b:'Devarim 22:11',h:'Shaatnez',t:'<p class="he">לֹא תִלְבַּשׁ שַׁעַטְנֵז, צֶמֶר וּפִשְׁתִּים יַחְדָּו</p><p>“Don’t wear shaatnez, wool and linen together.”</p><p>Wool is from sheep, and linen is from the flax plant. When they’re woven or sewn together in one garment, I don’t wear it.</p><p>A wool jacket over a linen shirt is fine, because nothing joins them.</p><small class="sr">Peninei Halacha, Kashrut 5:1</small>'},
  {b:'Peninei Halacha, Kashrut 5:8',h:'What the label tells me',t:`<p><b>No wool and no linen:</b> there’s nothing to check.</p><p><b>A plain wool ${it}:</b> nothing to check.</p><p><b>A very expensive wool ${it}:</b> I have it checked before I wear it. Its collar may be stiffened with linen.</p>${W?'':'<p><b>A linen suit:</b> checked too. There may be wool in its collar.</p>'}<p><b>Wool and linen:</b> that’s shaatnez, and I leave it in the shop.</p>`}],'Choose');if(gone())return;
 /* ---- any one I like, in any order. Nothing is bought before its label is read ---- */
 let c=`Which ${it} do I look at?`,s='';
 for(;;){rail();sel=await pickOne(c,s,[]);if(gone())return;A.cloth();s='';
  let t=0;inside(sel,0);c=K[sel].n+'.';
  for(;;){q=await pickOne(c,t?'':'The label is folded over.',[]);if(gone())return;
   if(q==='label'){if(!t){A.page();t=1;read.add(sel);inside(sel,1)}else A.tick();c=K[sel].l.join('. ')+'.';continue}
   if(q==='back'){A.cloth();break}
   if(!t){A.no();helped('suit');wrongCap();c='I haven’t read the label yet.';continue}
   if(sel==='mix'){A.no();helped('suit');wrongCap();c='Wool and linen in one cloth. That’s shaatnez, so I don’t buy it to wear.';continue}
   mine=sel;break}
  if(mine)break;c=`Which ${it} do I look at?`}
 A.tone(988,.1,.08);A.tone(1319,.2,.07,.12);
 /* ---- what this one needs before I wear it ---- */
 const check={wool:`It’s wool, and very expensive. There may be linen in the collar, so it’s checked before I wear it.`,linen:'It’s linen. There may be wool in the collar, so it’s checked before I wear it.'};
 S.t=945;await next(outside);if(gone())return;
 if(mine==='poly'||mine==='plain'){
  await tap7('suit',`My ${it} is paid for. Where do I take it?`,'',['home'],{lab:mine==='plain'?`It’s wool, but a plain ${it}. Only a very expensive one has to be checked.`:`The label says ${W?'cotton':'polyester'}. There’s no wool and no linen, so there’s nothing to check.`});if(gone())return;
  await cupboard();if(gone())return;sel='wool';
  S.t=990;await next(()=>table(0));if(gone())return;
  await okay(`${pal} bought the ${W?'red coat':'navy suit'}. It’s wool, and very expensive, so it goes to the laboratory.`,`I go with ${W?'her':'him'}.`,'Watch the check');if(gone())return}
 else{await tap7('suit',`My ${it} is paid for. Where do I take it?`,'',['lab'],{home:check[mine]});if(gone())return;S.t=990;await next(()=>table(0));if(gone())return}
 /* ---- the laboratory ---- */
 const other=sel==='wool'?'linen':'wool',own=sel===mine;
 const spots=thing7('collar','The collar',250,240,300,140,dot7(398,300))+thing7('sleeve','The sleeve',100,500,150,300,dot7(164,640))+thing7('pocket','The pocket',450,490,170,150,dot7(528,562));
 table(0,spots);
 await tap7('suit','At the laboratory.',`The checker: “Where might there be ${other}?”`,['collar'],{sleeve:`The ${other} would be where the ${it} is made stiff. That’s the collar.`,pocket:`Not the pocket. The ${other} would be in the collar, to make it stiff.`});if(gone())return;
 A.noise(2400,.3,.1,0,1);table(1,thing7('thread','The loose thread',450,300,130,160,dot7(500,392)));
 await pickOne('The checker opens the collar. There’s a stiff cloth inside it.','A thread is hanging out.',[]);if(gone())return;
 const fib=sel==='wool'?'linen':'cotton';A.cloth();await next(()=>scope(fib));if(gone())return;
 await okay('I look through the microscope.','Wool has scales. Linen has joints, like bamboo. Cotton is twisted, like a ribbon.','Look again');if(gone())return;
 scope(fib,1);const SEE={wool:'I don’t see scales, so it isn’t wool.',linen:'I don’t see joints, so it isn’t linen.',cotton:'It’s straight. It doesn’t twist, so it isn’t cotton.'};
 await tap7('suit','Which one is our thread?','Peninei Halacha, Kashrut 5:8',[fib],SEE);if(gone())return;A.good(3);
 const g=`${own?'my':W?'Noa’s':'Ezra’s'} ${it}`;
 if(fib==='linen'){await next(()=>table(1,thing7('cloth','The stiff cloth',310,240,180,110,dot7(398,303))));if(gone())return;
  await tap7('suit',`Linen, in ${g}, which is wool. Joined like this it’s shaatnez.`,'The linen has to come out.',['cloth']);if(gone())return;A.noise(2400,.4,.12,0,1);table(3);
  await okay('The linen is out.','The checker puts cotton in its place.','Sew it up');if(gone())return}
 else{await next(()=>table(1));if(gone())return;await okay(`Cotton. There’s no wool in ${g}.`,'The checker sews the collar up again.','Go on');if(gone())return}
 A.cloth();A.good(4);table(4);
 await okay(`There’s no shaatnez in ${own?'it':g}, so ${own?'I':W?'she':'he'} can wear it.`,'',own?'Take it home':'Go home');if(gone())return;
 if(own){await cupboard();if(gone())return}
 const sew=sel==='wool'?'Linen was found in the collar and taken out.':'The collar was checked, and there was no wool in it.';
 yearEnd(W?'A new coat':'A suit for the wedding',[`I read ${read.size} of the ${L.length} labels.`,`I bought ${K[mine].n.replace('The','the')}. ${mine==='poly'?`It’s ${W?'cotton':'polyester'}, so there was nothing to check.`:mine==='plain'?`It’s a plain wool ${it}, so there was nothing to check.`:mine==='wool'?'It’s very expensive wool, so it went to the laboratory.':'It’s linen, so it went to the laboratory.'}`,own?sew:`${pal}’s was very expensive wool. ${sew}`],'Shop again',()=>openYear(S.who,'suit'));
 /* ---- my own cupboard ---- */
 async function cupboard(){const room=on=>box7(800,800,`<rect x="-600" y="-1400" width="2000" height="1420" fill="#e6dccd"/><rect x="-600" y="780" width="2000" height="1600" fill="#b98957"/><image href="${viewNow()}" x="${VIEW.bed[0]}" y="${VIEW.bed[1]}" width="${VIEW.bed[2]}" height="${VIEW.bed[3]}" preserveAspectRatio="none"/><image href="${IMG.bed}" width="800" height="800"/>`+whoAt('bed',W?'w_stand':'m_stand',545,745)+(on?`<path d="M676 250H796V570H676Z" fill="#3a2417"/><path d="M676 268H796" stroke="#c9a66b" stroke-width="6"/>${hang7(art7(mine,W),736,262,258)}`:hang7(art7(mine,W),W?622:632,335,tallAt('bed',art7(mine,W),0,745,1))+TP('cup',672,236,128,350,'My cupboard')),[330,190,470,590],1);
  S.t=['poly','plain'].includes(mine)?965:1050;await next(()=>room(0));if(gone())return;await pickOne(`I’m home with my ${it}.`,'I hang it in the cupboard.',[]);if(gone())return;A.cloth();room(1);await okay(['poly','plain'].includes(mine)?'There was nothing to check, so it’s ready to wear.':`My ${it} has been checked, and it’s ready to wear.`,'','Go on')}})()}
