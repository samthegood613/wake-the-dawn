/* ===== TEFILLIN, PUT ON BY HAND =====
   Sam, 1 January 2027: "in the same way we did him putting the ring onto Rachel's finger… he has to put on his tefillin according to the Ashkenazi custom…
   So maybe there's a time that he's shown it in a picture." Weekdays, in shul, before davening. The first time there's a book of pictures; after that it's quicker.
   Sam's book, 6.4, and his rulings (team/decisions.md) come first. The rest is Peninei Halacha, Chafatzei Kodesh 3 (ph.yhb.org.il/21-03-NN):
   3:4  on the muscle of the upper arm, turned a little in towards the heart.   3:5  seven windings on the forearm, three round the middle finger, the shin on the hand;
   nothing between the tefillin and me.   3:6  some Ashkenazim wind in, towards themselves; Sephardim and many Ashkenazim wind out. Both are good.
   3:7  the weaker arm.   3:9  the whole box above the hairline, in the middle; the knot where the nape meets the skull; not further back than the soft place on a baby's head.
   3:10  arm, then head, and no word or sign between them; the fingers wait until the head tefillin are on.
   3:11  each bracha comes when the tefillin are in place and before they're tightened; Baruch Shem Kevod after tightening the head.   3:12  the head comes off before the arm.
   The Hebrew is from the Ashkenazi siddur on Sefaria */
Object.assign(SAY,{
 tefyad:{n:'Lehaniach Tefillin',he:'להניח תפילין',en:'Before tightening the arm tefillin',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['לְהָנִיחַ תְּפִלִּין','lehaniach tefillin','to put on tefillin.']]},
 tefrosh:{n:'Al Mitzvat Tefillin',he:'על מצות תפילין',en:'For the head tefillin',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],[KID,KIDt,'who made us holy with His mitzvot and commanded us'],['עַל מִצְוַת תְּפִלִּין','al mitzvat tefillin','concerning the mitzvah of tefillin.']]},
 tefshem:{n:'Baruch Shem Kevod',he:'ברוך שם כבוד',en:'After tightening the head tefillin',ph:[['בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד','Baruch shem kevod malchuto le’olam va’ed','Blessed is the name of His glorious kingdom for ever and ever.']]},
 erast:{n:'The verses from Hoshea',he:'וארשתיך לי',en:'While winding the strap round the hand',ph:[['וְאֵרַשְׂתִּיךְ לִי לְעוֹלָם','ve’erastich li le’olam','I will betroth you to Me for ever.'],['וְאֵרַשְׂתִּיךְ לִי בְּצֶדֶק וּבְמִשְׁפָּט וּבְחֶסֶד וּבְרַחֲמִים','ve’erastich li betzedek uvemishpat, uvechesed uverachamim','I will betroth you to Me with righteousness and justice, with kindness and mercy.'],['וְאֵרַשְׂתִּיךְ לִי בֶּאֱמוּנָה וְיָדַעַתְּ אֶת ה׳','ve’erastich li be’emunah, veyada’at et Hashem','I will betroth you to Me with faithfulness, and you will know Hashem.']]}});
/* ---- THE PATH OF THE STRAP. This table is the only place it's written. ----
   The points are pixels of originals/daniel-tefillin-review-2.png (1024 by 1536), the picture Sam approved, which copies the photos of his own arm and hand
   (team/pictures/tefillin-reference). Each line is the part of the strap that can be seen, in the order and the direction I wind it: where it comes out from behind,
   and where it goes behind again. To change the winding, change the points, or add or take out a line. w: how wide. under: it lies below the strap round the palm. */
const STRAP={
 band:{w:12,p:[[630,500],[642,500],[652,507]]},
 arm:[/* down across the elbow */{w:11,p:[[653,527],[640,541],[622,558],[609,577],[601,599]]},
  /* seven times round the forearm */{w:11.5,p:[[674,592],[664,586],[646,586],[626,595],[613,607],[606,618]]},{w:11.5,p:[[680,617],[668,611],[650,611],[632,620],[620,631],[613,642]]},
  {w:11.5,p:[[684,642],[673,636],[655,636],[638,645],[627,655],[621,667]]},{w:11.5,p:[[688,666],[678,660],[661,660],[647,668],[637,678],[631,688]]},
  {w:11,p:[[691,689],[682,683],[667,683],[653,690],[645,699],[641,709]]},{w:11,p:[[695,712],[687,706],[673,706],[661,712],[653,720],[649,729]]},
  {w:10.5,p:[[699,734],[692,729],[680,729],[668,733],[660,740],[656,750]]}],
 /* what is left over, round the palm */palm:[{w:8.5,p:[[716,790],[703,780],[687,777],[672,781],[660,789]]},{w:8.5,p:[[718,797],[704,787],[687,784],[671,788],[658,796]]},{w:8.5,p:[[719,804],[704,794],[687,791],[671,796],[657,804]]}],
 hand:[/* the shin: in from the wrist, and under my palm to the fingers */{w:9,under:1,p:[[702,748],[690,758],[675,771],[664,784],[657,798]]},
  /* round the middle finger, and again, higher */{w:8,p:[[696,838],[686,834.5],[675,832.5]],v:0},{w:8,p:[[694,849],[684,847],[673.5,845]],v:1},
  /* round the middle and ring fingers together */{w:8.5,p:[[707,832],[694,827],[677,823]],v:2},
  /* back across the knuckles, from between the ring finger and the little finger */{w:9,under:1,open:1,p:[[707,832],[695,815],[682,801],[669,791]]},
  /* round the palm */{w:8.5,p:[[718,797],[704,787],[687,784],[671,788],[658,796]]}],
 head:{w:9.5,loose:[[524,116],[500,126],[467,148],[441,178],[424,216],[415,258]],tight:[[524,116],[500,121],[470,133],[446,150],[430,173],[421,198],[422,220],[432,238]],tail:[[433,240],[440,258],[452,282],[461,312],[470,346]]}};
/* the two pictures with nothing on (tools/prep_tefillin_bare.py), and where they are in the painting: k times as large, from x,y */
/* my arm's own edge: the strap goes behind it there */
const TFEDGE='M598 470L587 500L588.5 525L593 550L599.3 580L605 608L612 633L623 662L637 692L647 716L654 735L655.5 752L650 780L654 800L664 808L668 870L722 870L722 806L718.5 792L712.5 773L706 752L701 737L696 712L692 687L688 662L684 637L681 614L676 594L670 575L662 555L656 535L651 508L648 470Z',tf_clip=s=>`<g clip-path="url(#tfc)">${s}</g>`;
const TFP={arm:{n:'t_bare',W:630,H:1620,k:3,x:540,y:350},head:{n:'t_hbare',W:600,H:1100,k:2.977,x:398.36,y:-51.5}},
 tf_ln=p=>'M'+p[0]+p.slice(1).map((b,i)=>{const a=p[i],z=p[i-1]||a,n=p[i+2]||b;return`C${a[0]+(b[0]-z[0])/6} ${a[1]+(b[1]-z[1])/6} ${b[0]-(n[0]-a[0])/6} ${b[1]-(n[1]-a[1])/6} ${b}`}).join(''),
 tf_st=(p,w,t=1,cap='butt')=>t<=0?'':[[w+1.9,'#0a090b'],[w,'#2b2a2e'],[w*.3,'#4d4b52']].map(([v,c])=>`<path d="${tf_ln(p)}" fill="none" stroke="${c}" stroke-width="${v}" stroke-linecap="${cap}" stroke-linejoin="round"${t<1?` pathLength="1" stroke-dasharray="${t} 2"`:''}/>`).join(''),
 /* past both ends, so that the edge of my arm cuts it off */tf_past=p=>{const f=([a,b],[c,d])=>{const k=5/Math.hypot(a-c,b-d);return[a+(a-c)*k,b+(b-d)*k]};return[f(p[0],p[1]),...p,f(p[p.length-1],p[p.length-2])]},
 tf_row=(l,n)=>l.slice(0,n).map(s=>tf_st(s.v!=null||s.open?s.p:tf_past(s.p),s.w)).join(''),
 tf_g=(f,s)=>`<defs><clipPath id="tfc"><path d="${TFEDGE}"/></clipPath></defs><g transform="scale(${f.k}) translate(${-f.x} ${-f.y})">${s}</g>`,
 tf_boxA=(x=566,y=455,h=74)=>pic('t_boxa',x,y,h*70/74,h),
 /* the shin that stands out on the side of the head box: three strokes on my right, as on every pair */
 tf_boxH=(x=513,y=69,h=60)=>`<g transform="translate(${x} ${y}) scale(${h/60})">${pic('t_boxh',0,0,67,60)}<path d="M20 15L17.5 32Q17 35 20 35L31 38Q33.5 38 33.6 35L35.5 17M27.8 16.5Q27.5 29 19.5 33" fill="none" stroke="#77747d" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 /* my arm. s.box: the box is on; s.n: how many lines of STRAP.arm are wound; s.pm: how much is round my palm; s.h: how many of STRAP.hand */
 tf_arm=s=>{const H=STRAP.hand.slice(0,s.h||0);return tf_clip((s.box?tf_st(tf_past(STRAP.band.p),STRAP.band.w):'')+tf_row(STRAP.arm,s.n||0)+tf_row(H.filter(q=>q.under),9)+tf_row(H.filter(q=>!q.under&&q.v==null),9)+tf_row(STRAP.palm,s.pm||0)+tf_row(H.filter(q=>q.v!=null),9))+(s.box?tf_boxA():'')},
 tf_head=s=>s.box?(s.tight?tf_st(STRAP.head.tail,8)+tf_st(STRAP.head.tight,STRAP.head.w)+tf_knot(433,239):tf_st(STRAP.head.loose,STRAP.head.w)+(s.held?'':tf_knot(415,260)))+tf_boxH():'',
 tf_knot=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="-8" width="16" height="16" rx="3.5" fill="#29282c" stroke="#0a090b" stroke-width="1.6"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#55525a" stroke-width="1.8"/></g>`,
 /* behind me: the shul, out of focus; and on a wide screen the other half of my shirt */
 tf_back=k=>{const f=TFP[k];return`<image href="${IMG.t_bg}" x="-1300" y="-700" width="3200" height="3200" preserveAspectRatio="none"/>`+(k==='arm'?`<g transform="scale(-1 1)">${pic(f.n,-2,0,f.W,f.H)}</g><path d="M-122 -40H2V1292H-122z" fill="#f3ebe5"/>`:'')+pic(f.n,0,0,f.W,f.H)+(k==='arm'?tf_ledge(1622):'')},
 /* the ledge on the back of the pew in front of me. What I put down stands on it */
 tf_ledge=y=>`<rect x="-1300" y="${y}" width="3200" height="26" fill="#b98450" stroke="#4a2c1c" stroke-width="4"/><rect x="-1300" y="${y+26}" width="3200" height="1400" fill="#8f5f37"/><path d="M-1300 ${y+62}H1900" stroke="#6f4526" stroke-width="5"/>`,
 tf_see=(k,s,box,more='')=>{const f=TFP[k];easel(f.W,f.H,f.W/2,tf_back(k)+tf_g(f,(k==='arm'?tf_arm:tf_head)(s)+more)+(k==='head'?tf_ledge(1100):''));tf_fit(box)};
/* keep that part of the picture between the words and the buttons, without jumping when the words change */
function tf_fit(box,low=0){const sv=$('#shul svg'),[bx,by,bw,bh]=box,[,,W,H]=sv.getAttribute('viewBox').split(' ').map(Number);let top=0;
 shulFit=()=>{const c=$('#cap').getBoundingClientRect(),pn=$('#panel'),t0=c.height&&$('#cap').innerText?c.bottom+6:62,ph=pn.innerHTML?pn.offsetHeight+(parseFloat(getComputedStyle(pn).bottom)||88)+6:90;top=Math.max(top,Math.min(t0,vh*.3));low=Math.max(low,ph);
  const a=Math.max(top,t0),z=vh-low,s=Math.max(.1,Math.min(vw/bw,(z-a)/bh,1.5));sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${vw/2-(bx+bw/2)*s}px;top:${(a+z)/2-(by+bh/2)*s}px;overflow:visible`};shulFit()}

/* ---- pulling a real strap. o.step(i) gives the next stretch: {p,w,name, draw:t=>svg, more:[{k,at,name}] places that are wrong}, or nothing when it's finished.
   The strap follows my finger. I can keep my finger down from one turn to the next, or lift it; a tap on the white dot does it too. o.under(i): what is already there.
   o.quick: once the first stretch is down, I pull down my arm and the rest follow. Resolves 'done', or the key of a wrong place when o.stop says so, or 'bar' */
function strapGo(o){return kept(()=>new Promise(res=>{const my=run,f=TFP[o.pic];let i=0,t=0,q,from=null,moved=0,end=0,auto=0;
 easel(f.W,f.H,f.W/2,tf_back(o.pic)+(o.back||'')+tf_g(f,'<g id="tf0"></g><g id="tf1"></g><g id="tf2"></g>')+`<rect class="hold" id="tfp" x="-1300" y="-700" width="3200" height="3200" fill="#0000" style="cursor:grab;touch-action:none"/>`);
 const pn=$('#panel'),sv=$('#shul svg'),pad=$('#shul #tfp'),over=()=>end||my!==run,fin=v=>{if(end)return;end=1;res(v)};
 pn.classList.remove('no','tall');pn.innerHTML=o.panel||(o.bar?`<button class="btn" data-hb>${o.bar}</button>`:'');on('[data-hb]',()=>{if(!over()){A.tick();fin('bar')}});
 cap(o.say||'',o.sub||'');tf_fit(o.box,o.low);
 const at=u=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',tf_ln(q.p));const p=e.getPointAtLength(e.getTotalLength()*u);return[p.x,p.y]},
  dot=(k,[x,y],n)=>`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${n}"><rect x="${x-18}" y="${y-18}" width="36" height="36" fill="#0000"/><circle cx="${x}" cy="${y}" r="3.4" fill="#fff" stroke="#ffffff66" stroke-width="3"/></g>`,
  live=()=>{const[x,y]=at(t),L=q.tail==null?52:q.tail;put('tf1',(q.draw?q.draw(t):o.free?tf_st(q.p,q.w,t):tf_clip(tf_st(q.p,q.w,t)))+(L?tf_st([[x,y],[x+4,y+L*.45],[x-2,y+L]],q.w,1):'')+`<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#ffc75e" stroke-width="2"/>`)},
  next=()=>{q=o.step(i);if(!q)return fin('done');t=0;put('tf0',o.under(i));put('tf2',dot(o.key||'strap',at(1),q.name)+(q.more||[]).map(m=>dot(m.k,m.at,m.name)).join(''));live();
   $$('#shul #tf2 .tp').forEach(e=>e.onkeydown=v=>(v.key==='Enter'||v.key===' ')&&hit(e.dataset.g));if(o.quick&&i)auto=1,roll()},
  laid=()=>{t=1;A.cloth();i++;if(o.laid)o.laid(i);if(o.boxes&&o.boxes[i])tf_fit(o.boxes[i],o.low);next()},
  roll=async()=>{while(t<1&&!over()){t=Math.min(1,t+.2);live();await wait(28)}if(!over()){auto=0;laid()}},
  bad=k=>{from=null;t=0;live();if(o.wrong)o.wrong(k,i);requestAnimationFrame(()=>!over()&&shulFit());if(o.stop)fin(k)},
  hit=k=>{if(over()||auto)return;if(k===(o.key||'strap')){auto=1;roll()}else bad(k)},
  pt=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());return[p.x/f.k+f.x,p.y/f.k+f.y]},far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 pad.onpointerdown=v=>{if(over())return;const p=pt(v),h=at(t);/* my finger needn't be on the end itself: the strap moves as my finger moves */from={p,d:far(p,h)<30?[h[0]-p[0],h[1]-p[1]]:[0,0]};moved=0;try{pad.setPointerCapture(v.pointerId)}catch(e){}};
 pad.onpointermove=v=>{if(!from||over())return;const r=pt(v);if(far(r,from.p)>4)moved=1;if(!moved||auto)return;const p=[r[0]+from.d[0],r[1]+from.d[1]];
  for(const m of q.more||[])if(far(p,m.at)<(m.r||12)&&far(p,at(1))>12)return bad(m.k);
  let b=null,d=34;for(let u=Math.max(0,t-.2);u<=Math.min(1,t+.4);u+=.04){const e=far(p,at(u));if(e<d){d=e;b=u}}
  if(b!=null){t=b;live()}if(t>.84&&far(p,at(1))<(o.near||16))laid()};
 pad.onpointerup=pad.onpointercancel=v=>{if(!from||over())return;const tap=!moved&&v.type==='pointerup',p=pt(v);from=null;
  if(tap&&!auto){let b=null,d=26;$$('#shul #tf2 .tp').forEach(e=>{const c=e.querySelector('circle'),z=far(p,[+c.getAttribute('cx'),+c.getAttribute('cy')]);if(z<d){d=z;b=e.dataset.g}});if(b)hit(b)}
  else if(!auto&&t<1){t=0;live()}};
 next()}))}

/* ---- the book, with a picture for each step. The first time I go through it; after that it's at hand, and looking in it is no mistake, only not "by myself" ---- */
const tf_arw=p=>`<path d="${tf_ln(p)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="${tf_ln(p)}" fill="none" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>${(([a,b])=>{const r=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return`<path transform="translate(${b}) rotate(${r})" d="M11 0L-4 -8L-4 8z" fill="#c0392b" stroke="#fff" stroke-width="1.6"/>`})(p.slice(-2))}`,
 TFBOOK=[
 ['The arm tefillin go on first, on my weaker arm. The box sits on the muscle of my upper arm, turned in towards my heart.','Chafatzei Kodesh 3:4, 3:7','arm',[556,440,130,172],{box:1},[[668,478],[650,470],[630,478]]],
 ['With the strap still loose, I say the bracha. Then I pull it tight.','Chafatzei Kodesh 3:11','arm',[556,440,130,172],{box:1,pull:1},[[672,520],[676,545],[676,572]]],
 ['I wind the strap over the top of my arm and in towards me, seven times round my forearm.','That is our Ashkenazi custom. Many others wind it outwards. 3:5, 3:6','arm',[575,560,140,200],{box:1,n:5},[[706,686],[690,668],[664,668],[640,690]]],
 ['The rest goes round my palm for now. Until the head tefillin are on I don’t say a word, or make a sign to anyone.','Chafatzei Kodesh 3:10','arm',[630,718,104,172],{box:1,n:8,pm:3}],
 ['The whole box sits above my hairline, in the middle. I say the bracha, and then tighten it: the knot goes where my neck meets my skull.','Chafatzei Kodesh 3:9, 3:11','head',[402,55,196,262],{box:1,tight:1},[[411,304],[414,280],[424,254]]],
 ['Then my hand. In from the wrist, twice round my middle finger, once round it and my ring finger together, and the rest round my palm. Each turn on my fingers has a line from Hoshea.','Chafatzei Kodesh 3:5','arm',[630,718,104,172],{box:1,n:8,h:6,pm:2}],
 ['When I take them off, I go the other way round: my hand, then my head, then my arm.','Chafatzei Kodesh 3:12']],
 tf_page=i=>{const[, ,k,c,s,a]=TFBOOK[i],card=(k,c,s,a,x,y,w,h)=>{const f=TFP[k],[X,Y,V,Z]=c;return`<rect x="${x-5}" y="${y-5}" width="${w+10}" height="${h+10}" fill="#4a3a2c"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${(X-f.x)*f.k} ${(Y-f.y)*f.k} ${V*f.k} ${Z*f.k}" preserveAspectRatio="xMidYMid slice">${tf_back(k)}${tf_g(f,(s.pull?tf_st([[652,507],[660,530],[661,562]],11):'')+(k==='arm'?tf_arm:tf_head)(s)+(a?tf_arw(a):''))}</svg>`};
  return`<rect x="14" y="16" width="592" height="850" rx="10" fill="#3a201055"/><rect x="0" y="0" width="596" height="852" rx="10" fill="#7c2f35" stroke="#3a1418" stroke-width="5"/><path d="M14 10H582V840H14z" fill="#fdf6e4" stroke="#b79b6c" stroke-width="3"/><path d="M14 10H44V840H14z" fill="#00000012"/>`
   +(k?card(k,c,s,a,62,44,490,720):card('arm',[600,772,160,74],{box:1,n:8,h:6,pm:2},0,62,44,490,226)+card('head',[395,60,200,92],{box:1,tight:1},0,62,290,490,226)+card('arm',[540,452,160,74],{box:1,n:2},0,62,536,490,226)+[1,2,3].map(n=>`<circle cx="92" cy="${n*246-172}" r="25" fill="#c0392b" stroke="#fff" stroke-width="4"/><text x="92" y="${n*246-161}" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">${n}</text>`).join(''))
   +`<text x="300" y="812" text-anchor="middle" font-size="26" fill="#6b5232">${i+1}</text><path d="M582 760V840H492Q560 830 582 760z" fill="#ead9b4" stroke="#b79b6c" stroke-width="3"/>`};
async function tf_read(gone){for(let i=0;i<TFBOOK.length;i++){easel(596,852,298,`<rect x="-2400" y="-2400" width="5400" height="6000" fill="#9a6b43"/><path d="M-1300 200H1900M-1300 560H1900M-1300 -160H1900M-1300 920H1900" stroke="#7d5230" stroke-width="5"/>`+tf_page(i)+TP('page',440,690,150,150,i<TFBOOK.length-1?'Turn the page':'Close the book'));
  $('#panel').innerHTML='';cap(TFBOOK[i][0],TFBOOK[i][1]);tf_fit([-10,-6,620,872]);await pickOne(TFBOOK[i][0],TFBOOK[i][1],[]);if(gone())return;A.page()}}
/* the book lies within reach. p: the page I'd want now */
let tf_pg=null;
function tf_reach(p,peeked){tf_pg={p,peeked,my:run};let b=$('#tfbk');
 const sit=()=>{const e=$('#tfbk'),n=$('#panel');if(!e)return;e.style.bottom=(n.innerHTML&&n.offsetHeight?innerHeight-n.getBoundingClientRect().top+8:88)+'px';e.classList.toggle('rt',!!tf_pg&&tf_pg.p===4);e.style.display=n.querySelector('.lines')?'none':''};setTimeout(sit,40);if(b)return;b=document.createElement('button');b.id='tfbk';b.innerHTML='<svg viewBox="0 0 44 36" width="40" height="33" aria-hidden="true"><path d="M3 4h17q2 0 2 3q0-3 2-3h17v25H24q-2 0-2 3q0-3-2-3H3z" fill="#fdf6e4" stroke="#4a3a2c" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 7v24M8 11h9M8 16h9M8 21h9M27 11h9M27 16h9M27 21h9" stroke="#8a7350" stroke-width="2"/></svg><span>Book</span>';
 document.body.appendChild(b);const g=setInterval(()=>{if(!tf_pg||tf_pg.my!==run||!document.body.classList.contains('sh'))tf_away();else sit()},200);tf_away.g=g;
 b.onclick=()=>{if($('#tfbo'))return;const{p,peeked}=tf_pg;A.page();if(peeked)peeked();const d=document.createElement('div');d.id='tfbo';d.innerHTML=`<p>${TFBOOK[p][0]}<small>${TFBOOK[p][1]}</small></p><svg viewBox="0 0 606 866" role="img" aria-label="The picture in the book">${tf_page(p)}</svg><button class="btn">Close the book</button>`;document.body.appendChild(d);d.querySelector('.btn').onclick=()=>{A.page();d.remove()};d.querySelector('.btn').focus()}}
function tf_away(){clearInterval(tf_away.g);tf_pg=null;['tfbk','tfbo'].forEach(i=>{const e=$('#'+i);if(e)e.remove()})}

const tf_cover='<path d="M226 540l150 -8l8 138l-150 10z" fill="#3a201055"/><path d="M222 532l150 -8l8 138l-150 10z" fill="#7c2f35" stroke="#3a1418" stroke-width="4" stroke-linejoin="round"/><path d="M230 672l150 -10l3 7l-148 10z" fill="#fdf6e4" stroke="#4a3a2c" stroke-width="2"/><path d="M236 531l7 138" stroke="#5a1e24" stroke-width="5"/><path d="M262 560h84v66h-84z" fill="#f3e3bd" stroke="#3a1418" stroke-width="2.5" transform="rotate(-3 300 590)"/><path d="M284 610v-28l18 -8l20 8v28z" fill="#29282c"/>';
/* ---- what I knew. dawn_tefknew: shown (I've been through the book), days (how many later days I've put them on), last (the steps I knew that day without a mistake or the book), best (the most on one day), all (how many days I knew every step).
   Looking in the book isn't a mistake, but that step isn't counted for that day. No badge is built: whoever builds it asks knewTefillin() ---- */
const TFSTEPS=['first','place','bracha','over','seven','quiet','hair','knot','hand'],
 tf_k=()=>({shown:0,days:0,last:[],best:0,all:0,...LS.get('tefknew',null)});
/* true once I have put my tefillin on, on a day after I was shown, with every step right the first time and the book closed */
function knewTefillin(){return tf_k().all>0}

/* ---- drawn by themselves, lying down. x,y is the middle of the foot of the box ---- */
const tf_lieA=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="6" cy="-4" rx="92" ry="17" fill="#3a201055"/>${tf_st([[40,-26],[96,-40],[112,-8],[40,12],[-70,10],[-104,-16],[-60,-34]],13)}${tf_st([[-60,-34],[-118,-10],[-60,26],[60,24],[118,2],[130,30],[92,52]],13,1,'round')}${tf_boxA(-62,-128,132)}</g>`,
 tf_lieH=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="4" cy="-4" rx="86" ry="16" fill="#3a201055"/>${tf_st([[-48,-46],[-116,-76],[-150,-40],[-120,-2],[-40,10],[40,-18]],12)}${tf_st([[-122,-2],[-150,26],[-110,50],[-60,44]],11,1,'round')}${tf_st([[-118,-2],[-90,24],[-30,28],[20,52]],11,1,'round')}<g transform="translate(-122 -4) scale(1.35)">${tf_knot(0,0)}</g>${tf_boxH(-66,-122,128)}</g>`,
 tf_seat='<rect x="-1300" y="-900" width="3200" height="3200" fill="#b5834c"/><path d="M-1300 60H1900M-1300 300H1900M-1300 540H1900M-1300 -180H1900M-1300 780H1900" stroke="#94683a" stroke-width="5"/>',
 TFA=[75,120,425,810],TFH=[0,330,600,870],TFHD=[255,1090,330,520],TFVIEW=[75,250,470,960];

/* Daniel, standing on the clear floor behind the last pew, as tall as the ruler says. tf_wear draws what he has on over his clothes, for a married man's tallit */
let tf_wear=null;
const inShul=(k,y=1504)=>{const[w,H]=META[k],h=tallAt('shul3','m_stand',650,y,1)*(k==='t_carry'?1.05:1);view('shul3',512,`<ellipse cx="650" cy="${y-6}" rx="${h*.17}" ry="${h*.024}" fill="#2a1830" opacity=".35"/>`+pic(k,650-h*w/H/2,y-h,h*w/H,h)+(tf_wear?tf_wear(650,y,h):''));lookAt(650,y-h*.5,h*1.12)},
 near=k=>{view(k,300,'');lookAt(300,480,900)};
/* the picture makes room for the question's buttons */
const tf_q=q=>{if(shulFit)shulFit();return q},tf_no=(c,s='')=>{A.no();helped('tef');wrongCap();cap(c,s)};

/* o.first: whether the book comes first, when a chapter that can be picked up again has kept it. o.wear: see tf_wear */
async function tefillin(gone,o={}){const K=tf_k(),first=o.first??!K.shown,slips=new Set(),miss=k=>slips.add(k),tip=t=>first?t:'',book=(p,k)=>tf_reach(p,()=>{miss(k);helped('tef')});let q,V;tf_wear=o.wear||null;
 inShul('m_stand'+(F().out||''));
 await wait(rewinding()?0:900);if(gone())return;
 /* the first time, somebody stands beside me */
 if(first){const dh=tallAt('shul3','m_stand',650,1504,1),h=tallAt('shul3','ez2',650,1504,1),w=h*META.ez2[0]/META.ez2[1],x=650-dh*.38;$('#shul svg').insertAdjacentHTML('beforeend',`<ellipse cx="${x}" cy="1498" rx="${h*.17}" ry="${h*.024}" fill="#2a1830" opacity=".35"/>`+pic('ez2',x-w/2,1504-h,w,h)+TP('ezra',x-w/2,1504-h,w,h,'Ezra'));lookAt(650-dh*.19,1504-dh*.5,dh*1.12);
  await pickOne('Ezra is here early too.','',[]);if(gone())return;A.pop&&A.pop();await tf_q(okay('“Your first time? I’ll stand next to you.”','','“Please do!”'));if(gone())return}
 /* the bag. The first time, there's a book in it */
 V=0;await byHand({W:600,H:700,box:[0,20,600,660],bg:'#b5834c',say:'There’s time before we begin, so I put on my tefillin.',sub:'We wear tefillin on weekdays, and I put them on standing up.',back:()=>tf_seat+`<ellipse cx="300" cy="${V?226:398}" rx="${V?140:190}" ry="16" fill="#3a201055"/>`+(V?tf_lieH(180,500)+tf_lieA(440,500)+pic('o_tefillin',170,40,260,186):''),
  things:()=>[V?{k:'book',x:215,y:520,w:170,h:170,name:'A small book with pictures',art:tf_cover,tap:ui=>{A.page();ui.done('book')}}:{k:'bag',x:110,y:140,w:380,h:272,name:'My tefillin bag',art:pic('o_tefillin',110,130,380,272),tap:ui=>{A.cloth();if(!first)return ui.done('open');V=1;ui.say('In the bag there’s a small book with pictures. I go through it first.');ui.draw()}}]});if(gone())return;
 if(first){await tf_read(gone);if(gone())return;K.shown=1;LS.set('tefknew',K)}
 /* which first, and which arm */
 book(0,'first');await byHand({W:600,H:700,box:[0,20,600,660],bg:'#b5834c',say:'Which do I put on first?',back:()=>tf_seat+`<ellipse cx="300" cy="226" rx="140" ry="16" fill="#3a201055"/>`+pic('o_tefillin',170,40,260,186),
  things:()=>[{k:'head',x:20,y:340,w:270,h:230,name:'The head tefillin',art:tf_lieH(180,500),tap:ui=>{miss('first');helped('tef');ui.say('The arm comes first, and then the head.','',1)}},{k:'arm',x:310,y:340,w:270,h:230,name:'The arm tefillin',art:tf_lieA(440,500),tap:ui=>{A.cloth();ui.done('arm')}}]});if(gone())return;
 /* the same places on him, whatever his height: they were measured at 760 tall, with his feet at 792,1430 */
 if(first){const z=tallAt('shul3','m_stand',650,1504,1)/760,on=(x,y)=>[650+(x-792)*z,1504+(y-1430)*z],arm=()=>{inShul('m_stand'+(F().out||''));$('#shul svg').insertAdjacentHTML('beforeend',TP('right',...on(668,870),66*z,230*z,'My right arm')+TP('left',...on(848,860),66*z,230*z,'My left arm'));lookAt(...on(792,935),560*z)};arm();
  await until('tef','I’m right-handed. Which arm do I put it on?','Tap my arm.',[],'left',{right:'My right arm is the stronger one. It goes on the weaker arm, so for me that’s the left.'});if(gone())return}
 /* the box */
 book(0,'place');await byHand({W:630,H:1620,box:TFA,back:()=>tf_back('arm')+tf_ledge(880),say:first?'I roll up my sleeve. Where does the box go?':'Where does the box go?',sub:tip('I can look in the book.'),
  things:()=>[{k:'box',x:345,y:710,w:160,h:190,name:'The arm tefillin',art:`<ellipse cx="428" cy="890" rx="72" ry="9" fill="#3a201066"/>`+tf_boxA(345,705,192)}],
  places:()=>({heart:[130,330,120,170,'The muscle of my upper arm, turned in to my heart'],out:[262,330,76,170,'The outside of my arm'],sleeve:[170,170,130,120,'Over my sleeve'],low:[185,560,160,150,'Near my elbow']}),
  drop:(k,p,ui)=>{if(p==='heart'){ui.done('heart');return true}miss('place');helped('tef');ui.say(...{out:['It sits on the muscle, turned in a little, towards my heart.','Chafatzei Kodesh 3:4'],sleeve:['Nothing comes between the tefillin and my arm, so it goes on my skin.','Chafatzei Kodesh 3:5'],low:['That’s too low. It goes on the muscle of my upper arm.','Chafatzei Kodesh 3:4']}[p],1)}});if(gone())return;A.settle();
 /* the bracha, and then it's tightened */
 for(V=0;;){book(1,'bracha');q=await strapGo({pic:'arm',free:1,box:[75,320,425,620],bar:V?'':'Say the bracha',under:()=>tf_arm({box:1}),say:V?'Now I pull the strap tight.':'The box is in place, and the strap is still loose.',sub:V?'':tip('Bracha first, or pull the strap first?'),key:'pull',
   step:i=>i?null:{p:[[652,507],[662,530],[664,560]],w:11,name:'The end of the strap: pull it tight',more:[],tail:60}});if(gone())return;
  if(q==='bar'){await sayIt('tefyad');if(gone())return;V=1;continue}if(V)break;
  miss('bracha');tf_no('The bracha comes first, while the strap is loose, because tightening it is the mitzvah. I loosen it again.','Chafatzei Kodesh 3:11');await wait(rewinding()?0:2400);if(gone())return}
 A.good(2);
 /* round my arm */
 const WN=['','One.','Two.','Three.','Four.','Five.','Six.','Seven.'];book(2,'over');
 await strapGo({pic:'arm',box:[130,330,430,1040],quick:!first,under:i=>tf_arm({box:1,n:Math.min(i,8)}),say:'I wind the strap round my arm. Which way?',sub:tip('Over the top and in towards me, as in the book.'),
  laid:i=>{if(first)cap(i===1?'Down across my elbow. Now round and round.':i<9?WN[i-1]:'');else if(i===1)cap('In towards me, and round.');if(i===8)cap(first?'Seven. The rest goes round my palm.':'The rest goes round my palm.');shulFit()},
  step:i=>i<8?{...STRAP.arm[i],name:'Over my arm, in towards me',more:i===0?[{k:'out',at:[694,556],name:'Away from me, round the outside',r:15}]:i>1&&first?[{k:'palm',at:[690,i>6?812:800],name:'My palm'}]:[]}
   :i<11?{...STRAP.palm[i-8],name:'Round my palm',draw:t=>tf_clip(tf_row(STRAP.palm,i-8)+tf_st(STRAP.palm[i-8].p,8.5,t)),tail:i>9?16:34,more:i===8&&first?[{k:'eight',at:[664,762],name:'Once more round my arm',r:9}]:[]}:null,
  wrong:(k,i)=>{if(k==='out'){miss('over');tf_no('That winds it away from me. Many Jews do it that way. I keep the Ashkenazi custom in my book: over the top, and in towards me.','Chafatzei Kodesh 3:6')}
   else{miss('seven');tf_no(k==='palm'?`That’s ${['','one','two','three','four','five','six'][i-1]} so far. It goes seven times round my forearm.`:'That would be eight. It goes round seven times, and then round my palm.','Chafatzei Kodesh 3:5')}}});if(gone())return;A.good(3);
 /* no talking between the two */
 book(3,'quiet');tf_see('arm',{box:1,n:8,pm:3},TFVIEW);
 await tf_q(until('tef','Someone behind me says, “Morning, Daniel!” What do I do?',tip('My arm is done, and my head isn’t yet.'),shuffle([['quiet','Stay quiet for now'],['talk','Say good morning']]),'quiet',{get talk(){miss('quiet');return'I don’t speak between the arm and the head. I can say good morning in a minute.'}}));if(gone())return;
 /* the head */
 book(4,'hair');await byHand({W:600,H:1100,box:TFH,back:()=>tf_back('head')+tf_ledge(1100),say:'Now the head tefillin. Where does the box go?',
  things:()=>[{k:'box',x:250,y:950,w:200,h:185,name:'The head tefillin',art:`<ellipse cx="352" cy="1122" rx="84" ry="9" fill="#3a201066"/>`+tf_boxH(252,944,182)}],
  places:()=>({hair:[375,370,150,120,'Above my hairline, in the middle'],brow:[385,590,150,110,'On my forehead'],back:[110,400,160,110,'On the back of my head']}),
  drop:(k,p,ui)=>{if(p==='hair'){ui.done('hair');return true}miss('hair');helped('tef');ui.say(...{brow:['That’s too low. The whole box sits above the hairline, in line with the space between my eyes.','Chafatzei Kodesh 3:9'],back:['That’s too far back. It sits just above my hairline, in the middle.','Chafatzei Kodesh 3:9']}[p],1)}});if(gone())return;A.settle();
 for(V=0;;){book(4,V?'knot':'bracha');q=await strapGo({pic:'head',box:[0,340,600,760],bar:V?'':'Say the bracha',under:()=>'',back:tf_ledge(1100),say:V?'Now I tighten it. Where does the knot go?':'The box is in place, and the strap is loose round my head.',sub:'',key:'knot',near:10,stop:!V,
   wrong:(k)=>{if(!V)return;miss('knot');tf_no(k==='high'?'That’s too high. The knot goes lower, where my neck meets my skull.':'That’s my neck. The knot goes a little higher, where my neck meets my skull.','Chafatzei Kodesh 3:9')},
   step:i=>i?null:{p:[[415,260],[420,250],[433,238]],w:9,tail:0,name:'Where my neck meets my skull',draw:t=>{const L=STRAP.head,a=t>.5?L.tight:L.loose,e=[415+18*t,260-21*t],p=[...a.slice(0,-1),e];return tf_st(p,L.w)+tf_boxH()+tf_knot(...e)},more:V?[{k:'high',at:[412,172],name:'High up, by my kippah'},{k:'neck',at:[452,290],name:'My neck',r:14}]:[]}});if(gone())return;
  if(q==='bar'){await sayIt('tefrosh');if(gone())return;V=1;continue}if(V)break;
  miss('bracha');tf_no('The bracha comes first, while the strap is loose. I loosen it again.','Chafatzei Kodesh 3:11');await wait(rewinding()?0:2400);if(gone())return}
 tf_see('head',{box:1,tight:1},[0,340,600,760]);$('#panel').innerHTML='';A.good(3);await tf_q(okay('The box is above my hairline, and the knot sits at the base of my skull.','','Say Baruch Shem Kevod'));if(gone())return;await sayIt('tefshem');if(gone())return;
 /* my hand, with the verses */
 book(5,'hand');const ver=SAY.erast.ph,show=i=>{const v=ver[i];$('#panel').innerHTML=v?`<div class="tfv" role="status"><span class="he">${v[0]}</span><span class="tl">${v[1]}</span><span class="en">${v[2]}</span></div>`:'';shulFit()};
 const fing=[{k:'index',at:[658,845],name:'My index finger',r:11},{k:'little',at:[716,845],name:'My little finger',r:9}];
 await strapGo({pic:'arm',box:TFHD,under:i=>tf_arm({box:1,n:8,h:i}),say:'I take the strap off my palm again. In from the wrist.',sub:tip('Ezra follows in the book with me.'),low:200,boxes:{1:[300,1255,270,365],4:TFHD},
  laid:i=>{cap(['','Now my fingers. Which does it go round?','Once more, a little higher.','Now round my middle and ring fingers together.','Back across my knuckles.','The rest goes round my palm.',''][i]);show(i-1);shulFit()},
  step:i=>i<6?{...STRAP.hand[i],name:['In from my wrist','Round my middle finger','Round my middle finger, higher','My middle and ring fingers together','Back across my knuckles','Round my palm'][i],tail:i&&i<4?22:34,draw:i===4?t=>tf_clip(tf_st(STRAP.hand[4].p,9,t)):null,more:i===1?fing:[]}:null,
  wrong:k=>{miss('hand');tf_no('It goes round my middle finger.','')}});if(gone())return;
 tf_away();tf_wear=null;A.good(5);tf_see('arm',{box:1,n:8,h:6,pm:3},TFHD);$('#panel').innerHTML='';
 /* what I knew, on a later day */
 if(!first&&!rewinding()){K.last=TFSTEPS.filter(k=>!slips.has(k));K.days++;K.best=Math.max(K.best,K.last.length);if(K.last.length===TFSTEPS.length)K.all++;LS.set('tefknew',K)}
 await tf_q(okay('I wind until it’s used up, and tuck in the end.','Now I turn round. “Good morning!”','I’m ready to daven'));if(gone())return;
 F().tef=1;did('tef');save()}

/* after hagbah, on a Monday */
async function carryTorah(gone){inShul('t_carry');await okay('I’m asked to carry the Torah back to the ark. I hold it close, and everyone stands.','','Walk to the ark');if(gone())return;A.good(4)}

/* after davening, in the opposite order, and into the bag */
async function tefOff(gone,o={}){const on={hand:1,head:1,arm:1},box=()=>{/* my head, and my arm beside it */
  const card=(k,c,s,x,y,w,h)=>{const f=TFP[k],[X,Y,V,Z]=c;return`<rect x="${x-5}" y="${y-5}" width="${w+10}" height="${h+10}" fill="#4a3a2c"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${(X-f.x)*f.k} ${(Y-f.y)*f.k} ${V*f.k} ${Z*f.k}" preserveAspectRatio="xMidYMid slice">${tf_back(k)}${tf_g(f,(k==='arm'?tf_arm:tf_head)(s))}</svg>`};
  easel(700,820,350,`<rect x="-1300" y="-900" width="3200" height="3200" fill="#e6cfa4"/>`+card('head',[395,60,206,242],{box:on.head,tight:1},14,14,328,386)+card('arm',[552,446,140,165],{box:on.arm,n:8},358,14,328,386)+card('arm',[624,732,118,140],{box:on.arm,n:8,h:on.hand?6:0,pm:on.hand?3:0},186,418,328,388)
   +(on.head?TP('head',180,14,160,150,'The head tefillin'):'')+(on.hand?TP('hand',230,500,240,220,'The windings on my hand'):'')+TP('arm',380,40,190,180,'The arm tefillin'));cap('');$('#panel').innerHTML='';tf_fit([0,0,700,820])},
  off=(pn,bx,lines,under,say,after)=>strapGo({pic:'arm',box:bx,say,key:'pull',under:()=>'',step:i=>i?null:{p:pn,w:10,name:'The end of the strap: unwind it',tail:60,draw:t=>under(Math.ceil((1-t)*lines))}});
 box();await tf_q(until('tef',o.c||'Davening is over, and I take off my tefillin. What comes off first?',o.s||'I go in the opposite order, and I stay standing.',[],'hand',{head:'I start with the last thing I put on. That was my hand.',arm:'The arm went on first, so it comes off last.'}));if(gone())return;
 await off([[673,845],[690,862],[716,876]],TFHD,6,n=>tf_arm({box:1,n:8,h:n,pm:n>5?3:0}),'I pull the strap off my fingers and my hand.');if(gone())return;on.hand=0;A.cloth();
 box();await tf_q(until('tef','What comes off next?','',[],'head',{arm:'The arm went on first, so it comes off last.'}));if(gone())return;on.head=0;A.cloth();
 box();await wait(rewinding()?0:700);if(gone())return;
 await off([[656,750],[676,770],[712,786]],[130,330,430,1040],8,n=>tf_arm({box:1,n}),'Last, my arm. I unwind it, turn by turn.');if(gone()||o.keep)return;
 const bag=new Set();await byHand({W:600,H:700,box:[0,20,600,660],bg:'#b5834c',say:'I put them away in their bag.',back:()=>tf_seat+`<ellipse cx="300" cy="226" rx="140" ry="16" fill="#3a201055"/>`+pic('o_tefillin',170,40,260,186),
  things:()=>[!bag.has('head')&&{k:'head',x:20,y:340,w:270,h:230,name:'The head tefillin',art:tf_lieH(180,500)},!bag.has('arm')&&{k:'arm',x:310,y:340,w:270,h:230,name:'The arm tefillin',art:tf_lieA(440,500)}],places:()=>({bag:[160,30,280,210,'The tefillin bag']}),
  drop:(k,p,ui)=>{bag.add(k);A.cloth();if(bag.size===2)ui.done('away');return true}});if(gone())return;F().tef=2;save()}
document.head.insertAdjacentHTML('beforeend',`<style>#tfbk{position:fixed;left:12px;bottom:88px;z-index:30;display:grid;justify-items:center;gap:0;min-width:58px;min-height:54px;padding:5px 8px 4px;border:0;border-radius:14px;background:#7c2f35;color:#fff6e2;font:600 13px/1.1 inherit;font-family:inherit;box-shadow:0 3px 8px #0006;cursor:pointer}
#tfbk.rt{left:auto;right:12px}
#tfbo{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 14px 88px;box-sizing:border-box;background:#1b2250ee}#tfbo p{margin:0;max-width:560px;padding:10px 14px;border-radius:14px;background:#fdf6e4;color:#33261a;font-size:16px;line-height:1.35;text-align:center}#tfbo small{display:block;color:#7a6346;font-size:13px}#tfbo svg{flex:1;min-height:0;max-width:100%}#tfbo .btn{width:min(340px,100%);flex:none}
.tfv{display:grid;gap:1px;min-height:104px;align-content:center;text-align:center}.tfv .he{font-size:23px;line-height:1.35;color:var(--gold)}.tfv .tl{font-weight:500;font-size:15px;line-height:1.3}.tfv .en{color:var(--soft);font-size:14px;line-height:1.3}@media (max-height:640px){.tfv{min-height:84px}.tfv .he{font-size:19px;line-height:1.25}.tfv .tl{font-size:13.5px;line-height:1.2}.tfv .en{font-size:12.5px;line-height:1.2}}</style>`);
