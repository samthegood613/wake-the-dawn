/* ===== YOM TOV IN MY KITCHEN: Shavuot on Thursday and Friday, and then Shabbat =====
   Sam: "when you can, do. When you can't, show. When you can't, tell." and "It's explore and have consequences, not just go on the rails."
   What I leave undone on Wednesday comes back later: no eruv shows on Friday, no flame on Thursday.
   Built in wireframe: the kitchen, rooms and street we have stand in, and the small things are drawn here.
   Halachah: only Peninei Halakha, Festivals (book 12), English, ph.yhb.org.il/en/12-CC-SS. Section numbers are beside each rule below, as CC-SS.
   The candles on Friday night as on any Shabbat (12-02-02 says the order, and Sam: Daniel says the bracha first).
   Kiddush and the meals (02-05, 02-06): at night the bracha on the wine, then the bracha on the day, then Shehecheyanu; by day the bracha on the wine with a
   verse before it (Vayikra 23:4, Sam's choice); bread at the meal by night and by day; Ya'aleh veYavo in bentshing. Each meal is the shared meal (meal.js).
   The cheesecake is Shehakol with Borei Nefashot after it, and the tea is Shehakol with nothing after it (Berakhot 8:3, 10:4, 10:10, and tea-at-noas.js; Sam, 31 December).
   The words of Kiddush are the siddur's: its middle is the same as the Amidah's (Sefaria, Siddur Ashkenaz, Shalosh Regalim, Sanctity of the Day).
   The Hebrew is Sefaria's: the eruv bracha as in Kitzur Shulchan Arukh 102, the Yom Tov candles as in Siddur Sefard (the words are the same) */
YEAR.yomtov={n:'Yom Tov in my kitchen',s:'Shavuot at home, and then Shabbat',b:'Peninei Halacha',src:'Festivals 2 to 8',c:'#2c4a7c',own:1,p:[],go:yomTovKitchen};
THUMB.yomtov=()=>`<img src="${IMG.kit}" alt="" style="object-position:50% 70%"><svg viewBox="-60 -70 120 120"><circle r="50" fill="#fdf7e8cc"/><path d="M-30 -6h60v26q0 14 -14 14h-32q-14 0 -14 -14z" fill="#3f7fc4" stroke="#3a2417" stroke-width="3"/><path d="M-34 -6h68" stroke="#3a2417" stroke-width="5" stroke-linecap="round"/><path d="M-12 -18q-8 -10 0 -20M10 -18q8 -10 0 -20" fill="none" stroke="#3a2417" stroke-width="3" stroke-linecap="round"/></svg>`;
{const l=MONTHS.find(q=>q[2].includes('shav'))[2];l.splice(l.indexOf('shav')+1,0,'yomtov')}
Object.assign(SAY,{
 ytEruv:{n:'The bracha on the eruv',he:'עירוב תבשילין',en:'Holding the food',ph:[B1,K1,['עַל מִצְוַת עֵרוּב','al mitzvat eruv','concerning the mitzvah of the eruv.']]},
 ytNer:{n:'Lighting the Yom Tov candles',he:'הדלקת נרות',en:'Before lighting',ph:[B1,K1,['לְהַדְלִיק נֵר שֶׁל יוֹם טוֹב','lehadlik ner shel Yom Tov','to light the Yom Tov light.']]},
 ytKid:{n:'Kiddush for Yom Tov night',he:'קידוש',en:'Over a full cup',part:['The bracha on the wine.','The bracha on the day.','Shehecheyanu.'],ph:[B1,['בּוֹרֵא פְּרִי הַגָּפֶן','borei pri hagafen','who creates the fruit of the vine.'],
  B1,['אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם, וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו','asher bachar banu mikol am, veromemanu mikol lashon, vekideshanu bemitzvotav','who chose us from every people, raised us above every tongue, and made us holy with His mitzvot.'],
  ['וַתִּתֶּן לָנוּ ה׳ אֱלֹהֵינוּ בְּאַהֲבָה מוֹעֲדִים לְשִׂמְחָה, חַגִּים וּזְמַנִּים לְשָׂשׂוֹן','Vatiten lanu, Hashem Eloheinu, be’ahavah mo’adim lesimchah, chagim uzmanim lesason','In love You gave us, Hashem our God, appointed times for gladness, festivals and seasons for joy:'],
  ['אֶת יוֹם חַג הַשָּׁבֻעוֹת הַזֶּה, זְמַן מַתַּן תּוֹרָתֵנוּ','et yom Chag haShavuot hazeh, zman matan Torateinu','this day of the festival of Shavuot, the time our Torah was given …'],
  ['בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים','Baruch atah Hashem, mekadesh Yisrael vehazmanim','Blessed are You, Hashem, who makes Israel and the festive seasons holy.'],
  B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']]},
 ytKidDay:{n:'Kiddush by day',he:'קידושא רבא',en:'Over a full cup',ph:[['אֵלֶּה מוֹעֲדֵי ה׳ מִקְרָאֵי קֹדֶשׁ אֲשֶׁר תִּקְרְאוּ אֹתָם בְּמוֹעֲדָם','Eleh mo’adei Hashem, mikra’ei kodesh, asher tikre’u otam bemo’adam','These are the appointed times of Hashem, holy gatherings, which you shall call at their set time.'],B1,['בּוֹרֵא פְּרִי הַגָּפֶן','borei pri hagafen','who creates the fruit of the vine.']]},
 ytSheh:{n:'Shehecheyanu',he:'שהחיינו',en:'For reaching this day',ph:[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']]}});
/* a woman who said Shehecheyanu as she lit doesn't say it again at Kiddush */
SAY.ytKid0={...SAY.ytKid,part:SAY.ytKid.part.slice(0,2),ph:SAY.ytKid.ph.slice(0,7)};Object.assign(PAGES,{ytKid:[2,5,2],ytKid0:[2,5]});

function yomTovKitchen(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',o={};let q;
 const L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  wrong=()=>{A.no();helped('yomtov')},
  clk=()=>$('#clk').textContent=clock(),
  pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await pause(250)},
  /* a picture with one part of it (box) kept between the words and the buttons */
  scene=(W0,H0,inner,box)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(.1,Math.min((vw-8)/w,(b-t)/h,2));
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();clk()},
  draw=(inner,bg='#d9c3a0',box=[0,0,800,600])=>scene(800,600,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${inner}`,box),
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,
  tag=(x,y,t,sz=34)=>`<g pointer-events="none"><rect x="${x-t.length*sz*.27-12}" y="${y-sz}" width="${t.length*sz*.54+24}" height="${sz*1.35}" rx="${sz*.6}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/>${words(x,y,t,sz)}</g>`,
  tick=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="30" fill="#4e8a4a" stroke="#fff6e2" stroke-width="5"/><path d="M${x-14} ${y}l10 11l19 -22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`,
  S_=(d,f)=>`<path d="${d}" fill="${f}" ${L}/>`,
  sh=()=>{document.body.className='pan sh';shulFit&&shulFit()},
  und=(t,sub)=>`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`,
  /* hold the button. What I've done stays if I let go */
  hold=(c,sub,label,show,ms=1300)=>kept(()=>new Promise(f=>{const m=run;let lv=0,tm=0,done=0;show(0);cap(c,sub);
   panel(und('I hold the button down.','<span data-s></span>')+`<div class="shade" role="meter" aria-label="How far I’ve got" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style="width:0%"></i></div><button class="btn" data-pr style="touch-action:none;user-select:none">${label}</button>`,0);sh();
   const b=$('#panel [data-pr]'),stop=()=>{clearInterval(tm);tm=0;if(!done&&lv>0&&b.isConnected)$('#panel [data-s]').textContent='Not finished yet. I keep holding.'},
    go=e=>{e.preventDefault();if(tm||done)return;A.on();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);lv=Math.min(1,lv+40/ms);show(lv);const i=$('#panel .shade i');i.style.width=lv*100+'%';i.parentNode.setAttribute('aria-valuenow',Math.round(lv*100));if(lv>=1){done=1;clearInterval(tm);tm=0;A.good(2);setTimeout(()=>{if(m===run)f(1)},300)}},40)};
   b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop;b.oncontextmenu=e=>e.preventDefault()})),
  /* several things chosen at once */
  several=(c,sub,items,on1,label,show=()=>{})=>kept(()=>new Promise(f=>{cap(c,sub);panel(`<div class="list duo sm6">${items.map(([k,t])=>`<button class="btn alt" data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">${label}</button>`,0);show();sh();
   on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick();show()});on('[data-go]',()=>f([...on1].join(',')||'none'))})),
  /* my phone, before Yom Tov */
  phone_=(body,btns)=>{cap('');panel(`<div class="dev"><div class="pscr">${bar()}<div class="app th"><div class="phd">${avDot(ASKS.rabbi.av)}<b>${ASKS.rabbi.n}</b></div><div class="ms1">${body}${btns.map(([k,t])=>`<button class="btn alt" data-v="${k}" style="margin-top:8px;flex:none;background:#3a4a7a">${t}</button>`).join('')}</div></div></div></div>`,0);document.body.className='pan sh';$('#panel .ms1').scrollTop=9999},
  step_=(body,btns)=>kept(()=>new Promise(f=>{phone_(body,btns);on('[data-v]',b=>{A.tick();f(b.dataset.v)})})),
  bub=(t,me)=>`<p class="bub${me?' me':''}" style="flex:none">${t}</p>`,

  /* ---- flames, pots and the hob ---- */
  flame=(x,y,h=70)=>`<image href="${IMG.flame}" x="${x-h*.23}" y="${y-h}" width="${h*.46}" height="${h}" pointer-events="none"><animate attributeName="opacity" values="1;.8;1;.9;1" dur="1.3s" repeatCount="indefinite"/></image>`,
  BURN=[[210,135,1],[500,135,.7],[210,340,.8],[500,340,.8]],
  gas=([x,y,z],v)=>v?[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,r=(70+v*12)*z;return`<circle cx="${x+Math.cos(a)*r}" cy="${y+Math.sin(a)*r}" r="${(4+v*6)*z}" fill="#4a9be8" pointer-events="none"><animate attributeName="opacity" values="1;.45;1" dur="${.5+i%3*.17}s" repeatCount="indefinite"/></circle>`}).join(''):'',
  burner=(b,v)=>{const[x,y,z]=b;return`<circle cx="${x}" cy="${y}" r="${96*z}" fill="#b9bdc8" ${L}/><circle cx="${x}" cy="${y}" r="${32*z}" fill="#4a4d5c" ${L}/>${gas(b,v)}<path d="M${x-96*z} ${y}h${50*z}M${x+46*z} ${y}h${50*z}M${x} ${y-96*z}v${50*z}M${x} ${y+46*z}v${50*z}" stroke="#2a2d38" stroke-width="${14*z}" stroke-linecap="round"/>`},
  pot=([x,y,z],name,food,boil=0,r=z<1?46:64)=>`<g pointer-events="none"><path d="M${x+r-4} ${y}h${r*.8}" stroke="#3a2417" stroke-width="22" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="#9aa0ac" ${L}/><circle cx="${x}" cy="${y}" r="${r-14}" fill="${food}" ${L}/>${boil?[...Array(7)].map((_,i)=>`<circle cx="${x+Math.cos(i*2.4)*r*.5}" cy="${y+Math.sin(i*2.4)*r*.5}" r="7" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="${.7+i*.13}s" repeatCount="indefinite"/><animate attributeName="r" values="3;11;3" dur="${.7+i*.13}s" repeatCount="indefinite"/></circle>`).join(''):''}${tag(x,y+r*.4,name,30)}</g>`,
  smoke=([x,y])=>[0,1,2].map(i=>`<circle cx="${x-30+i*30}" cy="${y-50}" r="18" fill="#6a625c" opacity="0" pointer-events="none"><animate attributeName="cy" values="${y-40};${y-160}" dur="1.8s" begin="${i*.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.7;0" dur="1.8s" begin="${i*.5}s" repeatCount="indefinite"/></circle>`).join(''),
  /* the long candle: its wick is at x,y */
  longc=(x,y)=>`<g pointer-events="none"><path d="M${x-42} ${y+10}h84v150h-84z" fill="#fdf3da" ${L}/><path d="M${x-52} ${y+160}h104v18h-104z" fill="#b98552" ${L}/><path d="M${x} ${y+10}v-12" ${L}/>${flame(x,y+4,74)}</g>`,
  hob=(v=[0,0,0,0],x='')=>`<rect x="40" y="20" width="610" height="420" rx="30" fill="#d3d6de" ${L}/>${BURN.map((b,i)=>burner(b,v[i])).join('')}${x}`,
  /* where the standing flame is, on the hob drawing */
  SRC=()=>o.flame==='gas'?[210,295]:[725,240],
  HBOX=[30,10,760,440],
  cook=x=>draw(x,'#d9c3a0',HBOX),
  /* what the taper takes its light from, beside the candles */
  stand=()=>o.flame==='gas'?burner([720,300,.65],.6):longc(720,300),
  atHob=(v,x='')=>{const l=o.flame==='gas'?[v[0],v[1],v[2]||.6,v[3]]:v;return hob(l,x+(o.flame==='gas'?'':longc(725,240)))},

  /* ---- taking fire from fire: I drag the taper to the flame, then to each wick or ring. Tapping does the same ---- */
  carry=(c,sub,base,src,tg,extra=[],match,box)=>kept(()=>new Promise(f=>{const m=run,lit=new Set(),[,by,,bh]=box||[0,0,800,600];let hot=0,down=0,at=[400,by+bh-70],done=0;
   const zone=(g,[x,y],n)=>TP(g,x-60,y-60,120,120,n),
    taper=()=>`<g transform="translate(${at[0]} ${at[1]})" pointer-events="none"><path d="M0 0L60 105" stroke="#3a2417" stroke-width="16" stroke-linecap="round"/><path d="M0 0L60 105" stroke="${match?'#e2c091':'#fdf3da'}" stroke-width="9" stroke-linecap="round"/>${hot?flame(0,6,58):'<circle r="9" fill="#3a2417"/>'}</g>`,
    paint=()=>{draw(base(lit)+(match&&!hot?`<g ${L}><path d="M${src[0]-60} ${src[1]-10}h120v60h-120z" fill="#a3503c"/></g>${words(src[0],src[1]+30,'Matches',28,'#fff6e2')}`:'')+(hot?'':zone('src',src,match?'The matches':'The flame'))+Object.entries(tg).filter(([k])=>!lit.has(k)).map(([k,[x,y,n]])=>zone(k,[x,y],n)).join('')+`<g id="tpr">${taper()}</g>`,'#d9c3a0',box);
     const sv=$('#shul svg');sv.style.touchAction='none';
     $$('#shul .tp').forEach(e=>{e.onclick=()=>{if(done)return;const p=e.dataset.g==='src'?src:tg[e.dataset.g];at=[p[0],p[1]];near();move()};e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();e.onclick()}}});
     sv.onpointerdown=e=>{down=1;follow(e)};sv.onpointermove=e=>{if(down)follow(e)};sv.onpointerup=sv.onpointercancel=()=>down=0},
    move=()=>{const g=$('#shul #tpr');if(g)g.innerHTML=taper()},
    follow=e=>{if(done||m!==run)return;const s=$('#shul svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());if(Math.hypot(p.x-at[0],p.y-at[1])<3)return;at=[p.x,p.y];near();move()},
    close=(x,y)=>Math.hypot(at[0]-x,at[1]-y)<55,
    near=()=>{if(!hot){if(close(...src)){hot=1;A.noise(2600,.2,.1,0,.7);cap(c,match?'The match is alight.':'The taper has caught.');paint()}else if(Object.values(tg).some(([x,y])=>close(x,y)))cap(c,match?'First I strike the match.':'The taper isn’t alight yet. First to the flame.');return}
     for(const[k,[x,y]]of Object.entries(tg))if(!lit.has(k)&&close(x,y)){lit.add(k);A.tone(660+lit.size*110,.4,.06);if(lit.size===Object.keys(tg).length){done=1;paint();setTimeout(()=>{if(m===run)f('ok')},rewinding()?0:600)}else paint()}};
   cap(c,sub);panel(und(match?'I drag the match to the box, then to each wick.':'I drag the taper to the flame, then to where I want fire.','Or I tap them in turn.')+(extra.length?`<div class="list sm6">${extra.map(([k,t])=>`<button class="btn alt" data-x="${k}">${t}</button>`).join('')}</div>`:''),0);
   on('[data-x]',b=>{wrong();cap(extra.find(e=>e[0]===b.dataset.x)[2])});paint();sh()})),

  /* ---- the pictures ---- */
  overlay=`<g ${L} pointer-events="none"><rect x="392" y="496" width="128" height="134" fill="#9aa0ac"/><rect x="406" y="536" width="100" height="78" fill="#2a2d38"/><path d="M410 515h92" fill="none"/><rect x="396" y="462" width="120" height="20" fill="#4a4d5c"/></g>`,
  kitchen=(x='',n='',box=[40,200,950,520])=>scene(1200,800,roomPic('kit',n)+overlay+(o.flame==='candle'||o.flame==='borrow'?`<g transform="translate(560 448) scale(.34)">${longc(0,-175)}</g>`:o.flame==='gas'?[0,1,2,3,4].map(i=>`<circle cx="${432+i*11}" cy="462" r="6" fill="#4a9be8"/>`).join(''):'')+x,box),
  /* two candles on my table */
  candles=(lit,x='')=>`<rect x="60" y="430" width="600" height="40" rx="12" fill="#f4f0e6" ${L}/><path d="M100 470v110M620 470v110" ${L}/>`+[250,390].map((cx,i)=>`<path d="M${cx-16} 232h32v150h-32z" fill="#fdf6e6" ${L}/><path d="M${cx-46} 430q0 -48 46 -48t46 48z" fill="#d9c58a" ${L}/><path d="M${cx} 232v-12" ${L}/>${lit.has('c'+i)?`<circle cx="${cx}" cy="190" r="80" fill="#ffc75e" opacity=".35" pointer-events="none"/>${flame(cx,224,76)}`:''}`).join('')+x,
  CAND={c0:[250,214,'The first candle'],c1:[390,214,'The second candle']},
  CBOX=[50,110,750,470],
  table=(lit,night,src,q0)=>draw(candles(lit,(src?stand():'')+(q0?TP('light',186,196,128,240,'The first candle. Light it')+TP('light',326,196,128,240,'The second candle. Light it'):'')),night?'#2b2f55':'#e9cfa6',CBOX),
  me=(x,y,H)=>{const k=S.who+'_stand',[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(k,x-H*w/h/2,y-H,H*w/h,H)}`},
  them=(x,y,H)=>{const k=W?'noa1':'ez1',[w,h]=META[k];return pic(k,x-H*w/h/2,y-H,H*w/h,H)},
  /* a plain stand-in for someone not yet painted: my neighbour, and the Rabbi on his way home */
  person=(x,y,coat,name)=>`<g ${L}><path d="M${x-50} ${y}l8 -150h84l8 150z" fill="#3a3a4a"/><path d="M${x-72} ${y-140}q4 -130 72 -130t72 130z" fill="${coat}"/><circle cx="${x}" cy="${y-312}" r="46" fill="#e8b890"/><path d="M${x-48} ${y-330}q48 -54 96 0z" fill="#2a2d38"/></g>${tag(x,y-390,name,34)}`,
  /* Shehecheyanu at Kiddush is best, and many women say it as they light (02-02) */
  /* the table for Kiddush: the candles, and once it is laid the covered challot, the wine and the full cup. The paintings are Shabbat's (shabbat-day.js, shabbat-friday.js) */
  /* the painted table, as on Rosh Hashanah (kiddushAt, rosh-hashanah.js). By night my two candles burn on it */
  kidBack=night=>()=>{if(!night)return'';const[w,h]=META.sh_candles1,cw=250*w/h;return`<rect width="900" height="1350" fill="#101a4a" opacity=".26" pointer-events="none"/><ellipse cx="450" cy="958" rx="100" ry="14" fill="#3a2010" opacity=".3" pointer-events="none"/>`+pic('sh_candles1',450-cw/2,965-250,cw,250)},
  layTab=()=>{const[w,h]=META.ml_home;easel(w,h,450,pic('ml_home',0,0,w,h)+kidBack(1)()+TP('tab',200,930,500,230,'My table'));Z=[450,880,760];shulFit()},
  kid=(id,c,night=1)=>kiddushAt({at:'home',id,k:'yomtov',c,back:kidBack(night)},gone),
  sheh=()=>kid(o.sheh==='light'?'ytKid0':'ytKid','Kiddush for Yom Tov is said over a full cup of wine.'),
  supper=async m=>{const r=await meal({at:'home',teach:1,k:'yomtov',...m});return!r||r.left},
  whenSheh=async()=>{for(;;){q=await pickOne('Shehecheyanu. Do I say it now with my candles, or at Kiddush?','',[['light','Now, as I light'],['kid','At Kiddush'],...(o.askedS?[]:[['ask','Message my Rabbi']])]);if(gone())return;if(q==='ask'){await askS();if(gone())return;continue}o.sheh=q;return}},
  askS=async()=>{await step_(bub('Shehecheyanu on Yom Tov: with my candles, or at Kiddush?',1)+bub('Both are done. Kiddush is where it fits best, and many women say it as they light. Either way is good.'),[['ok','Thank you']]);o.askedS=1};

 /* ================= 1. Wednesday afternoon ================= */
 S.L=S.Ls=1;NO=0;
 await next(930,()=>kitchen());if(gone())return;
 await okay('Wednesday afternoon. Shavuot is Thursday and Friday, and Shabbat comes straight after.','On Yom Tov I may cook for that day. There are things to see to before it begins.','Look round my kitchen');if(gone())return;

 const LIGHT=1045;
 const ZN={eruv:[88,260,120,320,'My food',148,380],flame:[392,460,128,170,'The hob',456,660],phone:[640,380,90,100,'My phone',690,372]};
 const wed=()=>{kitchen(`<g ${L}><rect x="655" y="418" width="40" height="58" rx="7" fill="#2b2f3a"/><rect x="661" y="426" width="28" height="40" fill="#bfe4f5" stroke="none"/></g>`+Object.entries(ZN).map(([k,[x,y,w,h,n,tx,ty]])=>TP(k,x,y,w,h,n)+tag(tx,ty,n,34)+(o['d_'+k]?tick(x+w/2,y+h/2):'')).join(''));$$('#shul .tp').forEach(e=>{if(o['d_'+e.dataset.g])e.querySelector('circle').remove()})};

 /* ---- the eruv tavshilin: 08-01, 08-02, 08-03 ---- */
 const FOOD={egg:['A boiled egg',0],fish:['Cooked fish',0],spread:['Cooked spread',0],bread:['Bread',0],rice:['Plain rice','Cooked or not, rice isn’t a food to eat with bread. It can’t be my eruv.'],noodle:['Noodles','Noodles aren’t a food to eat with bread. They can’t be my eruv.'],raw:['A raw egg','It’s raw. The food for the eruv has to be cooked.'],carrot:['A raw carrot','It’s raw. The food for the eruv has to be cooked.']},
  plate=(c,inner)=>S_(`M-62 6h124q-12 40 -62 40t-62 -40z`,c)+inner,
  FA={egg:plate('#fdf6e6','<ellipse cy="-8" rx="30" ry="38" fill="#fff" stroke="#3a2417" stroke-width="4"/><circle cy="-2" r="14" fill="#f5c542"/>'),
   fish:plate('#fdf6e6',S_('M-44 -8q34 -34 70 0l22 -18v36l-22 -18q-36 34 -70 0z','#c98a5a')+'<circle cx="-26" cy="-12" r="4" fill="#3a2417"/>'),
   spread:plate('#8a4a6a','<path d="M-50 6q24 -36 50 -20t50 20z" fill="#c9a66b" stroke="#3a2417" stroke-width="4"/>'),
   bread:S_('M-64 34q-4 -70 64 -70t64 70z','#d99b4e')+'<path d="M-30 -20l14 24M0 -28l14 26M30 -18l10 22" stroke="#7a4a1e" stroke-width="5" stroke-linecap="round"/>',
   rice:plate('#3f7fc4','<path d="M-52 6q52 -56 104 0z" fill="#fbf6e8" stroke="#3a2417" stroke-width="4"/><path d="M-24 -6l8 -3M-2 -14l8 2M18 -4l8 -2M0 -2l8 1" stroke="#b8a878" stroke-width="4" stroke-linecap="round"/>'),
   noodle:plate('#4e8a4a','<path d="M-46 4q12 -36 24 -8t24 -8t24 -2t20 12M-36 -2q14 -34 28 -12t30 -14t14 26" fill="none" stroke="#e8b54a" stroke-width="7" stroke-linecap="round"/>'),
   raw:'<ellipse cy="2" rx="34" ry="42" fill="#e8c9a0" stroke="#3a2417" stroke-width="4"/>',
   carrot:S_('M-60 16L44 -22q18 14 6 34z','#f08a3a')+'<path d="M46 -12l24 -20M48 -6l28 -6" stroke="#4e8a4a" stroke-width="8" stroke-linecap="round"/>'};
 const eruv=async()=>{
  await okay('An eruv tavshilin is food for Shabbat, set aside before Yom Tov.','With it, what I cook on Friday carries on what I’ve already begun.','Choose my food');if(gone())return;
  const got=new Set(),KEYS=Object.keys(FOOD),
   board=()=>draw(KEYS.map((k,i)=>{const x=100+(i%4)*200,y=170+Math.floor(i/4)*260;return`<rect x="${x-94}" y="${y-100}" width="188" height="220" rx="18" fill="${got.has(k)?'#ffc75e':'#fff6e2'}" stroke="#3a2417" stroke-width="${got.has(k)?6:2}"/><g transform="translate(${x} ${y-32}) scale(1.1)">${FA[k]}</g>`+FOOD[k][0].replace(/^(A|An) /,'').split(' ').map((w,j)=>words(x,y+64+j*34,j?w:w[0].toUpperCase()+w.slice(1),30)).join('')}).join(''),'#8a6a50');
  {let c='What do I set aside?',s='I choose from what’s in my kitchen.';for(;;){q=await several(c,s,KEYS.map(k=>[k,FOOD[k][0]]),got,'Set these aside',board);if(gone())return;s='';
   const bad=KEYS.find(k=>got.has(k)&&FOOD[k][1]);if(bad){wrong();got.delete(bad);c=FOOD[bad][1];continue}
   if(!['egg','fish','spread'].some(k=>got.has(k))){wrong();c=got.has('bread')?'Bread alone won’t do. The cooked food is the main part of the eruv.':'I need a cooked food that goes with bread.';continue}
   if(!got.has('bread')){wrong();c='The cooked food is the main part. It’s best to set bread beside it too.';continue}
   break}}
  const main=['egg','fish','spread'].find(k=>got.has(k));o.food=main;
  const both=y=>`<ellipse cx="400" cy="${y+60}" rx="240" ry="54" fill="#fdf6e6" ${L}/><g transform="translate(300 ${y+10}) scale(1.6)">${FA[main]}</g><g transform="translate(500 ${y+10}) scale(1.6)">${FA.bread}</g>`;
  await hold('I take the food in my hands.','At least an olive’s bulk of the cooked food, and an egg’s bulk of bread.','Lift them up',v=>draw(both(420-v*200)),1100);if(gone())return;
  await sayIt('ytEruv');if(gone())return;
  draw(both(220));
  /* 08-03: the declaration may be said in translation */
  await okay('“With this eruv it shall be permitted to us to bake, cook, light a flame, and do everything necessary on Yom Tov for the sake of Shabbat.”','I may say it in English, or in the Aramaic in the siddur.','I’ve said it');if(gone())return;
  /* 08-02: at least an olive's bulk of the cooked food has to be left when I cook */
  const places=()=>draw(`<rect x="30" y="60" width="230" height="500" rx="20" fill="#e8ecf2" ${L}/><path d="M30 250h230M30 400h230" ${L}/><g transform="translate(145 205)">${FA[main]}</g>${tag(145,110,'Fridge shelf',32)}<path d="M300 380q100 130 200 0z" fill="#c9a66b" ${L}/><circle cx="360" cy="360" r="34" fill="#d9443b" ${L}/><circle cx="430" cy="355" r="34" fill="#f5c542" ${L}/>${tag(400,500,'Snack bowl',32)}<rect x="545" y="340" width="230" height="90" rx="14" fill="#8a5c34" ${L}/><circle cx="660" cy="335" r="45" fill="#f4f0e6" ${L}/>${tag(660,500,'Lunch tray',32)}${TP('shelf',30,60,230,330,'The fridge shelf')}${TP('bowl',290,300,220,220,'The snack bowl')}${TP('tray',545,270,230,200,'The lunch tray')}`);
  places();
  await until('yomtov','Where do they go until Friday, so they aren’t eaten by mistake?','',[['shelf','The top shelf, with a note'],['bowl','Beside the snack bowl'],['tray','On tomorrow’s lunch tray']],'shelf',{bowl:'Someone could eat it, me included. With less than an olive’s bulk left, I couldn’t cook for Shabbat.',tray:'That’s for Yom Tov lunch. The eruv has to stay until my Shabbat food is cooked.'});if(gone())return;
  draw(`<rect x="200" y="60" width="400" height="500" rx="24" fill="#e8ecf2" ${L}/><path d="M200 300h400" ${L}/><g transform="translate(330 250) scale(1.2)">${FA[main]}</g><g transform="translate(470 250) scale(1.2)">${FA.bread}</g><g transform="rotate(-4 400 130)"><rect x="270" y="90" width="260" height="80" fill="#fff6c8" ${L}/>${words(400,144,'Eruv. Leave!',38)}</g>`);
  o.eruv=1;A.good(3);await okay('They’re on the shelf with a note. My eruv is set.','','Good');};

 /* ---- a flame to last: fire is taken from fire on Yom Tov (05-01) ---- */
 const fire=async()=>{
  const three=()=>draw(`<rect x="0" y="500" width="800" height="100" fill="#8a5c34"/><ellipse cx="140" cy="470" rx="55" ry="30" fill="#fdf6e6" ${L}/>${flame(140,455,44)}${tag(140,560,'Tea light',32)}<path d="M350 250h100v250h-100z" fill="#fdf3da" ${L}/>${flame(400,252,80)}${tag(400,560,'Long candle',32)}${burner([660,410,.9],.6)}${tag(660,560,'Gas, low',32)}${TP('tea',60,380,160,190,'A tea light')}${TP('candle',320,200,160,370,'A long candle')}${TP('gas',565,320,190,250,'A gas ring on low')}`);
  let c='On Yom Tov I don’t strike a match. I take fire from a flame that’s already burning.',s='What shall I leave burning, from now until Friday?';
  for(;;){three();q=await pickOne(c,s,[['candle','A long candle, for three days'],['gas','A gas ring on low'],['tea','A little tea light'],['none','Nothing. I have matches']]);if(gone())return;s='';
   if(q==='candle'||q==='gas')break;wrong();c=q==='tea'?'A tea light burns for a few hours. I need one still burning on Friday afternoon.':'Striking a match makes a new fire, and that waits until after Yom Tov and Shabbat.'}
  o.flame=q;A.noise(2600,.25,.1,0,.7);
  draw(q==='gas'?burner([400,320,2],.6):longc(400,260));
  await okay(q==='gas'?'I turn one ring down low, and leave it burning.':'I light the long candle, and stand it somewhere safe.','It was lit before Yom Tov, so I may take fire from it.','Good')};

 const rabbi=async()=>{q=await step_(bub('Chag sameach in advance! Anything before Yom Tov?'),[['eruv','“I’m only cooking for me. Do I need an eruv?”'],...(W?[['sheh','“When do I say Shehecheyanu?”']]:[]),['no','“Only chag sameach!”']]);if(gone())return;
  if(q==='eruv'){/* 08-02, 08-03 */await step_(bub('I’m only cooking for me. Do I need an eruv?',1)+bub('Yes, do set one aside, even if you’re not sure you’ll cook. A cooked food you’d eat with bread, and some bread.'),[['ok','Thank you']])}
  else if(q==='sheh')await askS();
  else await step_(bub('Only chag sameach!',1)+bub('Chag sameach!'),[['ok','Put the phone away']])};

 {let c='It isn’t Yom Tov yet. What shall I see to?';const DO={eruv,flame:fire,phone:rabbi};
  for(;;){wed();q=await pickOne(c,'I tap things in my kitchen.',[['light','Time to light the candles',o.d_eruv&&o.d_flame?1:0]]);if(gone())return;
   if(q==='light'){if(!(o.d_eruv&&o.d_flame)){q=await pickOne('Is there anything else I want ready before Yom Tov?','Once it begins, some things can’t be done.',[['back','Look round some more',1],['light','Light the candles now']]);if(gone())return;if(q==='back'){c='What else?';continue}}break}
   const k=q;if(!DO[k])continue;if(o['d_'+k]){c='That’s done. What else?';continue}A.tick();await DO[k]();if(gone())return;if(k!=='phone')o['d_'+k]=1;c='What else?'}}

 /* ================= 2. candles for Yom Tov: bracha first, then light; the match is put down (02-02, 05-03) ================= */
 await next(LIGHT,()=>table(new Set(),0,0,1));if(gone())return;
 await until('yomtov','Two candles on my table, for Yom Tov. What do I do first?','',[['eyes','Cover my eyes'],['bracha','Say the bracha']],'bracha',{light:W?'On Shabbat I light first. On Yom Tov lighting is allowed, so the bracha comes first.':'The bracha comes first, and then I light.',eyes:'On Yom Tov there’s no need. I say the bracha, and then I light.'});if(gone())return;
 $$('#shul .tp').forEach(e=>e.remove());await sayIt('ytNer');if(gone())return;
 await carry('Now I light them.','',lit=>candles(lit),[660,330],CAND,[],1,CBOX);if(gone())return;
 table(new Set(['c0','c1']));A.good(3);
 await until('yomtov','Both are burning, and the match is still alight in my hand.','What do I do with it?',[['blow','Blow it out'],['shake','Shake it out'],['down','Set it down to burn out']],'down',{blow:'I’m careful not to blow it out. It goes down where it can burn out by itself.',shake:'Shaking it out puts it out just the same. I set it down to burn out.'});if(gone())return;
 if(W){await whenSheh();if(gone())return;if(o.sheh==='light'){await sayIt('ytSheh');if(gone())return}}
 await okay('Yom Tov.','','Chag sameach');if(gone())return;
 await next(LIGHT+110,()=>table(new Set(['c0','c1']),1));if(gone())return;
 await sheh();if(gone())return;

 /* ================= 3. Thursday: cooking for today ================= */
 await next(690,()=>kitchen());if(gone())return;
 await okay('Thursday. In shul this morning we heard the Ten Commandments. Now I’m home, and hungry.','On Yom Tov I may cook the food for today.','Make lunch');if(gone())return;
 if(!o.flame){/* 05-01, 02-12: with nothing burning, borrow fire */
  cook(hob());
  await until('yomtov','The hob is cold, and I left nothing burning.','How will I cook?',[['match','Strike a match'],['spark','Press the hob’s lighter'],['nb',`Ask next door for a flame`]],'nb',{match:'Striking a match makes a new fire, and I don’t do that on Yom Tov.',spark:'A spark from the lighter is a new fire too. I need one that’s already burning.'});if(gone())return;
  await next(700,()=>scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/>`+me(470,880,430)+person(720,875,'#7a6a2f','My neighbour'),[280,400,640,500]));if(gone())return;
  await okay('My neighbour left a candle burning before Yom Tov. “Of course! Take a light from mine.”','I carry a little lit candle home, and stand it safely.','Back to my kitchen');if(gone())return;o.flame='borrow';o.borrowed=1}
 /* what may be cooked: 03-04, 09-05; nothing picked: 03-02 */
 await next(700,()=>cook(atHob([0,0,0,0])));if(gone())return;
 await until('yomtov','What goes in my pot?','',[['today','Vegetable soup for today’s lunch'],['fri','Tomorrow’s soup, to save time'],['week','Lentils for next week']],'today',{fri:'Tomorrow is Yom Tov too, but I don’t cook on the first day for the second.',week:'On Yom Tov I cook for Yom Tov. Next week’s food waits until after.'});if(gone())return;
 await until('yomtov','I’d like a lemon in it.','',[['tree','Pick one off my tree'],['bowl','Take one from the fruit bowl']],'bowl',{tree:'Picking fruit isn’t done on Yom Tov, even for today’s meal. There’s one in the bowl.'});if(gone())return;
 /* 03-04: more may go in before the pot is on the fire, not after */
 await until('yomtov','If some soup is left after Yom Tov, I won’t mind. When can I make it a big pot?','',[['after','Add more once it’s cooking'],['before','Fill it before it goes on']],'before',{after:'Once the pot is on the fire I don’t add more for after Yom Tov. It all goes in at the start.'});if(gone())return;
 const kettle=()=>o.flame==='gas'?pot(BURN[2],'Kettle','#7fc1e8'):'',
  SOUP='#d8833a';
 await carry('I set the soup on the big ring, turn on the gas, and take a light to it. Then the small ring.','',lit=>atHob([lit.has('a')?1:0,lit.has('b')?1:0,0,0],pot(BURN[0],'Soup',SOUP)),SRC(),{a:[300,135,'The big ring'],b:[500,135,'The small ring']},[['match','Strike a match instead','No new fire on Yom Tov. I take it from the flame that’s burning.']],0,HBOX);if(gone())return;
 cook(atHob([1,1,0,0],pot(BURN[0],'Soup',SOUP)+kettle()));
 /* 03-02: up or down as the cooking needs */
 await until('yomtov','The soup is barely warm, and lunch is soon.','What can I do?',[['wait','Don’t touch the flame'],['up','Turn the flame up']],'up',{wait:'I may turn it up. Changing the flame for my cooking is allowed.'});if(gone())return;
 await hold('I turn the flame up.','','Turn the knob',v=>cook(atHob([1+v,1,0,0],pot(BURN[0],'Soup',SOUP,v>.6)+kettle())),900);if(gone())return;
 /* 05-02: a smaller flame that's free comes first; drag the pot, tap the ring, or use the button */
 const catching=()=>atHob([2,1,0,0],pot(BURN[0],'Soup',SOUP,1)+smoke(BURN[0])+kettle());
 {let c='The soup is catching at the bottom. The small ring is free.',s='I can drag the pot, or choose.';
  for(;;){q=await kept(()=>new Promise(f=>{const m=run;cook(catching()+TP('small',440,75,120,120,'The small ring'));cap(c,s);
    panel(`<div class="list sm6">${[['down','Turn the flame down'],['move','Move the pot to the small ring'],['blow','Blow the flame out']].map(([k,t])=>`<button class="btn alt" data-v="${k}">${t}</button>`).join('')}</div>`,0);sh();
    const sv=$('#shul svg');sv.style.touchAction='none';let from=null;const pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse()),end=v=>{sv.onpointerdown=sv.onpointerup=sv.onpointermove=null;f(v)};
    sv.onpointerdown=e=>{const p=pt(e);if(Math.hypot(p.x-210,p.y-135)<110)from=p};
    sv.onpointermove=e=>{if(!from)return;const p=pt(e);if(Math.hypot(p.x-500,p.y-135)<90){from=null;end('move')}};sv.onpointerup=()=>from=null;
    on('[data-v]',b=>f(b.dataset.v));$$('#shul .tp').forEach(e=>{e.onclick=()=>end('move');e.onkeydown=k=>k.key==='Enter'&&end('move')})}));if(gone())return;s='';
   if(q==='move')break;wrong();c=q==='down'?'There’s a smaller flame free. I move the pot there, and none of the fire goes out.':'Blowing it out puts out fire for nothing. There’s a smaller flame right beside it.'}}
 A.cloth();cook(atHob([2,1,0,0],pot(BURN[1],'Soup',SOUP)+kettle()));
 await okay('The soup settles on the small ring.','','Now the sauce');if(gone())return;
 const sauce=(v,burn)=>atHob([v,1,0,0],pot(BURN[0],'Sauce','#c9443b',burn)+(burn?smoke(BURN[0]):'')+pot(BURN[1],'Soup',SOUP)+kettle());
 cook(sauce(2,1));
 await until('yomtov','Now the sauce is about to burn. The small ring is taken.','What now?',[['leave','Leave it, I mustn’t touch'],['blow','Blow it out'],['down','Turn the flame down']],'down',{leave:'To keep food from burning, with no smaller flame free, I may turn it down.',blow:'I only need less fire, not none. I turn it down.'});if(gone())return;
 await hold('I turn it down, just enough.','','Turn the knob',v=>cook(sauce(2-v,v<.6)),900);if(gone())return;
 /* 05-02, 05-05 */
 await until('yomtov','Lunch is ready. What about the gas?','',[['off','Turn the knob off'],['blow','Blow the rings out'],['leave','Leave it burning']],'leave',{off:'Turning it off puts the flame out, and the food doesn’t need that. It stays on.',blow:'On Yom Tov I don’t put a flame out unless the food needs it.'});if(gone())return;
 await okay('I leave it burning, and keep cloths and paper well away.','There are Yom Tov gas timers, set before cooking, that turn the gas off by themselves.','Go to the table');if(gone())return;
 /* Kiddush by day, and then the meal with bread (02-05) */
 await kid('ytKidDay','By day, Kiddush is the bracha on the wine, with a verse before it.',0);if(gone())return;
 if(await supper({bread:'challot',food:['soup'],day:['yt'],yt:'shavuot'}))return;

 /* ================= 4. carrying: what's useful today (06-01, 06-02) ================= */
 await next(900,()=>atDoor());if(gone())return;
 await okay(`${pal} has asked me round with some cheesecake. There’s no eruv here.`,'On Shabbat I’d carry nothing. Today is Yom Tov, and what’s useful today comes with me.','Pack my basket');if(gone())return;
 {const IT={dish:['The cheesecake',0],siddur:['My siddur',0],jersey:['A jersey',0],key:['My house key',0],tissue:['A tissue',0],coins:['Some coins','I won’t spend money today, so the coins have no use. They stay.'],work:['A work report','That’s for a weekday. I don’t carry it on Yom Tov.'],phone:['My phone','I won’t use my phone today, so it isn’t carried anywhere.']},
   ART={dish:S_('M-44 -4h88l-10 28h-68z','#3f7fc4')+S_('M-36 -26h72v22h-72z','#f5e2b0'),siddur:S_('M-28 -36h56v68h-56z','#2c4a7c')+'<path d="M-12 -18h26M-12 -4h26" stroke="#e8d9a0" stroke-width="6"/>',jersey:S_('M-20 -34h40l26 22 -12 16 -10 -8v36h-48v-36l-10 8 -12 -16z','#4e8a4a'),key:'<circle cx="-20" r="16" fill="none" stroke="#a8842c" stroke-width="10"/><path d="M-4 0h40M22 0v18M36 0v14" stroke="#a8842c" stroke-width="10"/>',tissue:S_('M-30 26l8 -46 22 12 24 -14 6 48z','#fff'),coins:'<circle cx="-14" cy="6" r="22" fill="#d8b04a" stroke="#3a2417" stroke-width="4"/><circle cx="16" cy="-6" r="20" fill="#c9c9c9" stroke="#3a2417" stroke-width="4"/>',work:S_('M-28 -36h56v72h-56z','#fff')+'<path d="M-16 -20h32M-16 -6h32M-16 8h20" stroke="#8d96a5" stroke-width="5"/>',phone:S_('M-22 -38h44v76h-44z','#2b2f3a')},
   got=new Set(),basket=()=>draw(`<path d="M180 190q220 -240 440 0" fill="none" stroke="#8a5c34" stroke-width="22"/><path d="M70 210h660l-70 340h-520z" fill="#c9a66b" ${L}/><path d="M100 320h600M120 440h560" stroke="#8a5c34" stroke-width="6"/>`+[...got].map((k,i)=>`<g transform="translate(${190+(i%4)*140} ${280+Math.floor(i/4)*150}) scale(1.4)">${ART[k]}</g>`).join(''),'#d9c3a0',[60,60,680,500]);
  let c='What comes with me?',s='';
  for(;;){q=await several(c,s,Object.entries(IT).map(([k,[n]])=>[k,n]),got,'Walk over',basket);if(gone())return;
   const bad=Object.keys(IT).find(k=>got.has(k)&&IT[k][1]);if(bad){wrong();got.delete(bad);c=IT[bad][1];continue}
   if(!got.has('dish')){wrong();c='The cheesecake is why I’m going. It’s food for today, so it comes.';continue}
   if(!got.has('key')){wrong();c='I’ll need to get back in. My key is useful today, so it comes.';continue}
   break}}
 await next(905,()=>scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/><g><animateTransform attributeName="transform" type="translate" from="-260 0" to="240 0" dur="3.2s" fill="freeze"/>${me(450,880,440)}<g transform="translate(505 690) scale(1.3)">${S_('M-44 -4h88l-10 28h-68z','#3f7fc4')+S_('M-36 -26h72v22h-72z','#f5e2b0')}</g></g>`,[200,400,700,500]));if(gone())return;
 await okay(`${pal}: “Chag sameach! You carried it over!”`,'','Sit down');if(gone())return;
 /* the cheesecake, at their table. It is a drawing until it is painted, and Ezra's table is the plain one until his is painted */
 MFOOD.yt_cake=[standIn('yt_cake',240,170,'<ellipse cx="120" cy="128" rx="114" ry="36" fill="#fdf6e6" stroke="#3a5a86" stroke-width="6"/><g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M44 60v44q76 34 152 0v-44z" fill="#f6e3a8"/><path d="M44 96v8q76 34 152 0v-8q-76 34 -152 0z" fill="#b9793a"/><ellipse cx="120" cy="60" rx="76" ry="27" fill="#d99a48"/><path d="M120 60L180 76M120 60V87" fill="none"/></g>'),210,'The cheesecake','shehakol'];
 if(await supper({at:W?'noa':'home',food:['yt_cake']}))return;

 /* two things lost on the way home (lost-property.js; Moadim 6:1, 6:5): the toy comes with me, the money stays where it is.
    Shabbat follows this Yom Tov, so both notices wait for Saturday night */
 const walk=(k,late,q0)=>scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/>`+(late?'<rect width="1190" height="898" fill="#141a45" opacity=".4"/>':'')+me(470,880,430)+lostLying(k,700,810,1.1)+(q0?TP('take',606,706,k==='purse'?226:188,190,L_THINGS[k].n+'. Pick it up and take it to shul'):''),[280,400,640,500]);
 await next(950,()=>walk('toy',0,1));if(gone())return;
 await until('yomtov','A child’s soft toy is lying on the pavement. On Yom Tov I may carry it, if it isn’t muktzeh.','Muktzeh means things set aside from Shabbat and Yom Tov use, like money.',[['leave','Leave it there']],'take',{leave:'Returning it is a mitzvah. A soft toy isn’t muktzeh, so on Yom Tov it can come with me.'});if(gone())return;
 await next(960,()=>shulView(0,'yt'));if(gone())return;
 await okay('I leave the toy rabbit somewhere safe at shul.','The notice can go up when Yom Tov and Shabbat are over.','Carry on home');if(gone())return;
 await next(975,()=>walk('purse',0,1));if(gone())return;
 await until('yomtov','A purse is lying on the pavement, with money in it.','What do I do now?',[['leave','Leave it, and come back after Shabbat']],'leave',{take:'Money is muktzeh, so on Yom Tov I don’t move it. I come back when Yom Tov and Shabbat are over.'});if(gone())return;

 /* ================= 5. the second night: nothing made ready early; light after nightfall (09-05) ================= */
 await next(1000,()=>kitchen());if(gone())return;
 await until('yomtov','Late afternoon. Tomorrow is Yom Tov too, and I’m tempted to lay the table now, while it’s light.','',[['lay','Lay it now'],['cloth','Just put out the plates'],['sit','Sit down with a cup of tea']],'sit',{lay:'I don’t get the second day ready on the first. The table waits for tonight.',cloth:'Even the plates are getting ready for tomorrow. They wait for tonight.'});if(gone())return;
 /* my cup of tea, on the counter: Shehakol, and nothing after it */
 {const tea=(i,tp)=>scene(600,560,pic('sh_counter',0,0,600,559.7)+'<ellipse cx="300" cy="413" rx="36" ry="5" fill="#3a2a1a" opacity=".2"/>'+sdCup(250,i)+(tp?TP('cup',244,318,114,116,'My cup of tea'):''),[110,200,380,280]);
  tea(2,1);await tapFor('yomtov','','',['cup']);if(gone())return;cap('');await sayIt('shehakol');if(gone())return;sipIt();tea(4);await pause(700);if(gone())return}
 {let n=0;const SKY=['#e9a860','#8a6a9a','#1c2250'],T=[1055,1085,1120],sky=()=>{S.t=T[n];draw(`<rect x="150" y="40" width="500" height="420" fill="${SKY[n]}" ${L}/><path d="M400 40v420M150 250h500" stroke="#8a5c34" stroke-width="14"/><path d="M150 400q130 -80 250 -20t250 -30v110h-500z" fill="#3a3a4a"/>`+(n===0?'<circle cx="540" cy="340" r="46" fill="#ffd45e"/>':'')+(n===2?[[220,100],[330,170],[480,90],[590,190],[270,300],[540,300],[450,200]].map(([x,y])=>`<path d="M${x} ${y-12}l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z" fill="#fff6e2"/>`).join(''):'')+`<rect x="130" y="460" width="540" height="30" fill="#8a5c34" ${L}/>`)};
  let c='The candles for the second night. When do I light them?';
  for(;;){sky();q=await pickOne(c,n===2?'Three stars are out.':'',[['light','Light them now'],['wait','Wait and watch the sky']]);if(gone())return;
   if(q==='wait'){if(n<2){n++;A.tick();c=n===1?'The sun is down. The sky hasn’t finished.':'It’s nightfall. When do I light?'}else c='It’s nightfall now.';continue}
   if(n<2){wrong();c='The custom is to light after nightfall, so that the first day doesn’t get the second ready.';continue}break}}
 const srcName=o.flame==='gas'?'the gas ring':'my candle';
 table(new Set(),1,1,1);
 await until('yomtov',`Now it’s the second day. I bring a taper to ${srcName}.`,'What first?',[['match','Strike a match'],['bracha','Say the bracha']],'bracha',{light:'On Yom Tov the bracha comes first, and then I light.',match:'It’s still Yom Tov. No new fire: I take it from the flame.'});if(gone())return;
 $$('#shul .tp').forEach(e=>e.remove());await sayIt('ytNer');if(gone())return;
 await carry('I take the flame across.','',lit=>candles(lit,stand()),[720,300],CAND,[],0,CBOX);if(gone())return;
 table(new Set(['c0','c1']),1,1);
 await okay('I set the taper down and let it burn out.','I don’t put it out.','Good');if(gone())return;
 if(W){await whenSheh();if(gone())return;if(o.sheh==='light'){await sayIt('ytSheh');if(gone())return}}
 /* now it is the second day, and the table may be laid. Then Kiddush and the meal */
 layTab();await tapFor('yomtov','Now I lay the table.','',['tab']);if(gone())return;A.cloth();
 await sheh();if(gone())return;
 if(await supper({bread:'challot',food:['chick','salad'],day:['yt'],yt:'shavuot'}))return;

 /* ================= 6. Friday: cooking for Shabbat (08-01), or the Rabbi's eruv (08-04) ================= */
 await next(600,()=>kitchen());if(gone())return;
 if(o.eruv){await okay('Friday. My eruv is on the shelf where I left it.','So today I may cook for Shabbat too.','Cook for Shabbat');if(gone())return}
 else{await until('yomtov','Friday. Shabbat food needs cooking, and I never set an eruv aside.','What now?',[['cook','Just cook it'],['msg','Message my Rabbi'],['go','Catch him on his way home from shul']],'go',{cook:'Without an eruv I mustn’t cook on Yom Tov for Shabbat. I ask first.',msg:'It’s Yom Tov, and I don’t use my phone. He lives close by, so I can ask him in person.'});if(gone())return;
  await next(720,()=>scene(1190,898,`<image href="${IMG.street}" width="1190" height="898"/>`+me(480,880,430)+person(760,875,'#2c3f66','My Rabbi'),[280,400,640,500]));if(gone())return;
  await okay('“I set one aside for everyone here, as I do each year. You forgot this once, so you may rely on it.”','“Set your own next time. Forget twice in a row, and you couldn’t.”','Thank you, Rabbi');if(gone())return;o.rav=1;
  await next(735,()=>kitchen());if(gone())return}
 cook(atHob([0,0,0,0]));
 await until('yomtov','A Shabbat stew. When does it go on?','',[['late','Just before sunset'],['now','Now, this morning']],'now',{late:'It has to be cooked while it could still be eaten today. I don’t leave it to the last minute.'});if(gone())return;
 {const stew=lit=>atHob([lit.has('a')?1:0,0,0,0],pot(BURN[0],'Stew','#a3603c',lit.has('a')));
  await carry('I put the pot on, turn on the gas, and take a light to it.','',stew,SRC(),{a:[300,135,'The big ring']},[],0,HBOX);if(gone())return;
  cook(stew(new Set(['a'])))}
 await okay('The stew is on for Shabbat.','','Get ready for Shabbat');if(gone())return;
 /* Shabbat candles, from the flame. Ashkenazi women light first (02-02); Sam: Daniel says the bracha first */
 await next(LIGHT-8,()=>table(new Set(),0,1,W));if(gone())return;
 if(W){await until('yomtov','Shabbat candles, lit from the flame. It’s not like the Yom Tov ones. What do I do first?','',[['bracha','Say the bracha']],'light',{bracha:'On Shabbat, saying the bracha is how I take Shabbat on. So I light first, and then say it.'});if(gone())return;
  await carry('I take the flame across.','',lit=>candles(lit,stand()),[720,300],CAND,[],0,CBOX);if(gone())return;
  table(new Set(['c0','c1']),0,1);
  await okay('I set the taper down to burn out, and cover my eyes.','','Say the bracha');if(gone())return;
  $('#lids').className='';await pause(600);if(gone())return;cap('');await sayIt('nerot');if(gone())return;$('#lids').className='open';}
 else{await okay('Shabbat candles, lit from the flame. I say the bracha, and then light.','','Say the bracha');if(gone())return;await sayIt('nerot');if(gone())return;
  await carry('I take the flame across.','',lit=>candles(lit,stand()),[720,300],CAND,[],0,CBOX);if(gone())return;
  table(new Set(['c0','c1']),0,1);await okay('I set the taper down to burn out.','','Good');if(gone())return}
 A.good(4);await okay('Shabbat has come in, straight out of Yom Tov.','','Shabbat shalom');if(gone())return;

 /* ================= 7. Shabbat lunch, and Havdalah (08-02, 02-11) ================= */
 await next(780,()=>scene(1200,800,roomPic('living','')+me(455,744,410)+them(760,744,420),[280,250,660,520]));if(gone())return;
 await okay(o.eruv?`Shabbat lunch with ${pal}. I bring out the stew, and then the food from my eruv.`:`Shabbat lunch with ${pal}. I bring out the stew.`,o.eruv?'Many eat it on Shabbat: it has done one mitzvah, and now it helps another.':'Next time my own eruv will be on the table too.','Go to the table');if(gone())return;
 /* Shabbat lunch: Kiddush by day, the two challot, the stew, and Retzei in bentshing. The bowl of soup stands in for the stew */
 await kid('kidday','',0);if(gone())return;MFOOD.yt_stew=['ml_soup',165,'The stew'];
 if(await supper({bread:'challot',food:['yt_stew'],day:['shab'],men:W?0:1}))return;
 await next(1140,()=>scene(1200,800,roomPic('living')+me(455,744,410),[280,250,660,520]));if(gone())return;
 {const HV={wine:'A cup of wine',spice:'Sweet spices',fire:'A plaited candle'},got=new Set(),
   tray=()=>draw(`<rect x="60" y="420" width="680" height="60" rx="20" fill="#c9ccd4" ${L}/>`+(got.has('wine')?S_('M160 270h110q0 90 -55 90t-55 -90z','#c9ccd4')+'<path d="M215 360v50M180 415h70" stroke="#3a2417" stroke-width="10"/>':'')+(got.has('spice')?S_('M350 300h100v115h-100z','#c9a66b')+S_('M350 300l50 -60 50 60z','#8a5c34'):'')+(got.has('fire')?'<path d="M575 415l30 -200M605 415l-30 -200" stroke="#3a2417" stroke-width="22"/><path d="M575 415l30 -200M605 415l-30 -200" stroke="#fdf3da" stroke-width="14"/>'+flame(590,225,100):''),'#2b2f55');
  let c='Shabbat has gone. It’s ordinary Shabbat Havdalah. What goes on the tray?',s='';
  for(;;){q=await several(c,s,Object.entries(HV),got,'Make Havdalah',tray);if(gone())return;
   if(!got.has('wine')){wrong();c='Havdalah is said over a cup of wine.';continue}
   if(!got.has('spice')){wrong();c='When Shabbat goes we smell spices, to lift our spirits. They go on the tray.';continue}
   if(!got.has('fire')){wrong();c='On Saturday night there’s a bracha on a flame. It goes on the tray.';continue}
   break}
  tray()}
 await sayIt('havdalah');if(gone())return;
 A.good(4);await okay('A good week.','After a Yom Tov that ends on a weekday, Havdalah is shorter: the wine and HaMavdil, with no spices or flame.','Shavua tov');if(gone())return;

 /* ================= 8. back for the purse, and both notices go up ================= */
 await next(1160,()=>walk('purse',1));if(gone())return;
 await okay('Shabbat is over, and the purse is still there.','Now I can take it to shul.','Pick it up');if(gone())return;
 A.cloth();await next(1170,()=>lostBoard('toy'));if(gone())return;
 await lostPin('toy');if(gone())return;A.tick();
 await lostPin('purse');if(gone())return;A.good(3);
 await okay('My notices are on the board. Now their owners can find me.','','Go on');if(gone())return;

 yearEnd('Yom Tov at home',[o.eruv?'I set my eruv before Yom Tov.':'I forgot my eruv, and asked the Rabbi.',
  o.borrowed?'I borrowed a flame from next door.':'I cooked from a flame I left burning.',
  'Two days of Yom Tov, and then Shabbat.'],'Cook for Yom Tov again',()=>openYear(S.who,'yomtov'))})()}
