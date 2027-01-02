/* ===== YOM TOV IN MY KITCHEN: Shavuot on Thursday and Friday, and then Shabbat =====
   Sam: "when you can, do. When you can't, show. When you can't, tell." and "It's explore and have consequences, not just go on the rails."
   What I leave undone on Wednesday comes back later: no eruv shows on Friday, no flame on Thursday.
   Since 1 January 2027 it is played with the hands (team/play-not-read.md): one flame, lit before Yom Tov, and everything is lit from it. The text as it was is in team/archive/yom-tov-kitchen.md.
   The table, fridge, candles and street are paintings. The stove, the pots and the vegetables are drawn here until they are painted.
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

/* the part of a picture to keep in sight, made deeper where the phone has room for it. foot is the bottom edge of the painting: it comes as near to the bottom of the screen as the things in the box allow,
   so no plain strip is left under it. Then as much is shown above as fits */
const deepBox=([x,y,w,h],foot,bar)=>{const u=bar?205:90,k=w/vw,H=(vh-u-140)*k,b=Math.max(y+h,foot-u*k);return H<b-y?[x,y,w,h]:[x,b-H,w,H]};
document.head.insertAdjacentHTML('beforeend','<style>@keyframes ytfade{from{opacity:0}to{opacity:1}}</style>');
function yomTovKitchen(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',o={};let q;
 const L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
  clk=()=>$('#clk').textContent=clock(),
  pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await pause(600);if(gone())return;S.t=t;fn&&fn();clk();$('#fade').style.opacity=0;await pause(250)},
  /* a picture with one part of it (box) kept between the words and the buttons. With top:{t:0} it doesn't jump when the words above it change */
  scene=(W0,H0,inner,box,top)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=Math.max(top?top.t:0,$('#cap').innerText&&c.height?c.bottom+6:62),b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(.1,Math.min(vw/w,(b-t)/h,2));if(top)top.t=Math.min(t,vh*.34);
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();clk()},
  words=(x,y,t,sz=34,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}" pointer-events="none">${t}</text>`,
  tag=(x,y,t,sz=24)=>`<g pointer-events="none"><rect x="${x-t.length*sz*.28-10}" y="${y-sz}" width="${t.length*sz*.56+20}" height="${sz*1.35}" rx="${sz*.6}" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/>${words(x,y,t,sz)}</g>`,
  tick=(x,y)=>`<g pointer-events="none"><circle cx="${x}" cy="${y}" r="26" fill="#4e8a4a" stroke="#fff6e2" stroke-width="5"/><path d="M${x-12} ${y}l9 10l16 -19" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`,
  S_=(d,f)=>`<path d="${d}" fill="${f}" ${L}/>`,
  sh=()=>{document.body.className='pan sh';shulFit&&shulFit()},
  und=(t,sub)=>`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`,
  oops=(ui,t)=>{helped('yomtov');ui.say(t,'',1);return false},
  /* my phone, before Yom Tov */
  phone_=(body,btns)=>{cap('');panel(`<div class="dev"><div class="pscr">${bar()}<div class="app th"><div class="phd">${avDot(ASKS.rabbi.av)}<b>${ASKS.rabbi.n}</b></div><div class="ms1">${body}${btns.map(([k,t])=>`<button class="btn alt" data-v="${k}" style="margin-top:8px;flex:none;background:#3a4a7a">${t}</button>`).join('')}</div></div></div></div>`,0);document.body.className='pan sh';$('#panel .ms1').scrollTop=9999},
  step_=(body,btns)=>kept(()=>new Promise(f=>{phone_(body,btns);on('[data-v]',b=>{A.tick();f(b.dataset.v)})})),
  bub=(t,me)=>`<p class="bub${me?' me':''}" style="flex:none">${t}</p>`,

  /* ---- my table: one painting for most of the chapter. It is 900 wide, its top runs from y 890 to 1190, and things stand on it ---- */
  TBOX=deepBox([150,690,600,560],1342),
  /* beyond the painting, for a wide screen and a tall one */
  round_=`<rect x="-3000" y="-3000" width="7000" height="3900" fill="#f4e6cb"/><rect x="-3000" y="890" width="7000" height="306" fill="#dcae75"/><rect x="-3000" y="1196" width="7000" height="44" fill="#a06a3e"/><rect x="-3000" y="1240" width="7000" height="3000" fill="#b88a60"/>`,
  NIGHT='<rect x="-3000" y="-3000" width="7000" height="8000" fill="#101a4a" opacity=".3" pointer-events="none"/>',
  table=()=>round_+pic('ml_home',0,0,900,1342)+`<g transform="matrix(1 0 0 -1 0 2683)">${pic('ml_home',0,0,900,1342)}</g><rect x="-3000" y="1454" width="7000" height="1500" fill="#8a5c34"/>`,
  shade=(x,y,w)=>`<ellipse cx="${x}" cy="${y-5}" rx="${w*.5}" ry="${Math.max(6,w*.08)}" fill="#3a2010" opacity=".26" pointer-events="none"/>`,
  /* a painted thing (pt) or a drawn one (dr): it stands with its foot at x,y. In a drawn one, 0 0 is its foot */
  /* what I give as a width is for a thing the ruler doesn't know */
  pt=(k,n,name,x,y,w0,m={})=>{const w=cmOf(n)?tallAt('ml_home',n,x,y)*META[n][0]/META[n][1]:w0,h=w*META[n][1]/META[n][0],bw=Math.max(w,86),bh=Math.max(h,86);return{k,x:x-bw/2,y:y-h/2-bh/2,w:bw,h:bh,name,art:shade(x,y,w)+pic(n,x-w/2,y-h,w,h)+(m.x||''),...m}},
  dr=(k,name,x,y,w,h,svg,m={})=>({k,x:x-Math.max(w,86)/2,y:y-h/2-Math.max(h,86)/2,w:Math.max(w,86),h:Math.max(h,86),name,art:shade(x,y,w)+`<g transform="translate(${x} ${y})">${svg}</g>`,...m}),
  hand=(d,b={})=>byHand({W:900,H:1342,bg:'#f4e6cb',box:TBOX,...d,back:()=>table()+(d.back?d.back():''),...b,...(b.box?{box:deepBox(b.box,1342,d.bar)}:{})}),

  /* ---- flames ---- */
  flame=(x,y,h=70)=>`<image href="${IMG.flame}" x="${x-h*.23}" y="${y-h}" width="${h*.46}" height="${h}" pointer-events="none"><animate attributeName="opacity" values="1;.8;1;.9;1" dur="1.3s" repeatCount="indefinite"/></image>`,
  glow=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc75e" opacity=".28" pointer-events="none"/>`,
  /* the long candle on a tin dish, with its foot at x,y */
  /* the long candle, with its foot at x,y and h high. Unlit, the painted flame is left out */
  CNH=(x,y)=>tallAt('ml_home','yt_candle',x,y),TOP=7.6,
  longc=(x,y,lit=1,h=CNH(x,y))=>{const w=h*META.yt_candle[0]/META.yt_candle[1];return shade(x,y,w*1.3)+(lit?glow(x,y-h*.9,h*.3)+pic('yt_candle',x-w/2,y-h,w,h):`<clipPath id="unl"><path d="M${x-w} ${y-h*.81}h${w*2}v${h}h${-w*2}z"/></clipPath><g clip-path="url(#unl)">${pic('yt_candle',x-w/2,y-h,w,h)}</g><path d="M${x} ${y-h*.8}v${-h*.05}" stroke="#3a2417" stroke-width="4" stroke-linecap="round"/>`)},
  /* the worktop, seen from above: the same painted wood, longer. Everything on the hob is as big as the ruler says, at TOP pixels to a centimetre */
  top_=()=>round_+`<svg x="0" y="0" width="900" height="900" viewBox="0 265 900 900">${pic('ml_home',0,0,900,1342)}</svg><g transform="matrix(1 0 0 -1 0 2065)"><svg x="0" y="935" width="900" height="231" viewBox="0 935 900 231">${pic('ml_home',0,0,900,1342)}</svg></g><svg x="0" y="1129" width="900" height="213" viewBox="0 1129 900 213">${pic('ml_home',0,0,900,1342)}</svg><g transform="matrix(1 0 0 -1 0 2683)"><svg x="0" y="1200" width="900" height="142" viewBox="0 1200 900 142">${pic('ml_home',0,0,900,1342)}</svg></g><rect x="-3000" y="1482" width="7000" height="1500" fill="#8a5c34"/>`,
  onTop=(d,b={})=>hand(d,{back:()=>top_()+(d.back?d.back():''),...b}),
  nearT=(n,cx,cy,fx=.5,fy=.5)=>{const h=cmOf(n)*TOP,w=h*META[n][0]/META[n][1];return`<g data-cm="${TOP}" pointer-events="none">${pic(n,cx-w*fx,cy-h*fy,w,h)}</g>`},
  /* the hob, from above. Ring a is big, b is small, and c, behind a, has the kettle. KN: where their knobs are */
  RING={a:[400,922],b:[615,922],c:[400,757]},KN={a:391,b:621,c:466},
  gasUp=([x,y],v,k)=>{if(!v)return'';const d=(128+v*48)*(k==='b'?.92:1);return`<g pointer-events="none" opacity="${.72+Math.min(.28,v*.16)}">${pic('yt_ring',x-d/2,y-d/2,d,d)}<animate attributeName="opacity" values="1;.78;1" dur=".9s" repeatCount="indefinite"/></g>`},
  knobS=(x,v)=>`<g transform="translate(${x} 1049) rotate(${-90+v*90})" pointer-events="none"><path d="M0 -3v-14" stroke="#3a2417" stroke-width="7" stroke-linecap="round"/><path d="M0 -3v-14" stroke="#fff6e2" stroke-width="3.500" stroke-linecap="round"/></g>`,
  /* a pot or a pan from above, with its middle at x,y, and what is in it */
  potS=(x,y,n,name,boil)=>nearT(n,x,y,n==='yt_sauce'?.321:.5,n==='yt_sauce'?.636:.5)+(name?tag(x,y+9,name,23):'')+(boil?[0,1,2].map(i=>`<path d="M${x-30+i*30} ${y-34}q-9 -16 0 -32t0 -28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.75;0" dur="1.8s" begin="${i*.4}s" repeatCount="indefinite"/></path>`).join(''):''),
  kettle=()=>nearT('yt_kettle',RING.c[0],RING.c[1],.57,.5),
  smoke=([x,y])=>[0,1,2].map(i=>`<circle cx="${x-34+i*34}" cy="${y}" r="20" fill="#6a625c" opacity="0" pointer-events="none"><animate attributeName="cy" values="${y-20};${y-150}" dur="1.8s" begin="${i*.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.6;0" dur="1.8s" begin="${i*.5}s" repeatCount="indefinite"/></circle>`).join(''),
  /* v: how high each ring is, 0 to 2. pots: what stands on them. With a candle for my flame, the candle stands beside the hob */
  GAS=()=>o.flame==='gas',
  stove=(v,pots='')=>{const g=GAS(),V={c:g?.6:0,...v};return`<ellipse cx="509" cy="1094" rx="236" ry="14" fill="#3a2010" opacity=".3"/>`+nearT('yt_hob',509,874)+['a','b','c'].map(k=>gasUp(RING[k],V[k]||0,k)+knobS(KN[k],V[k]||0)).join('')+(g&&!v.bare?kettle():'')+(!g&&o.flame?onCm(longc(205,1040,1,cmOf('yt_candle')*TOP)):'')+pots},
  FOODPOT={Soup:b=>b?'yt_soup1':'yt_soup0',Sauce:()=>'yt_sauce',Stew:()=>'yt_stew'},
  /* my taper, with its wick at 0,0 */
  TPR=(lit,h=118)=>{const n=lit?'yt_taper1':'yt_taper0',w=h*META[n][0]/META[n][1];return`<g transform="rotate(-29)">${pic(n,-w/2,lit?-h*.12:0,w,h)}</g>`},
  SRC=()=>GAS()?[480,757,'The flame']:[205,1040-cmOf('yt_candle')*TOP*.9,'The flame'],
  onR=(k,name,boil)=>potS(...RING[k],FOODPOT[name](boil),name,boil),
  matchbox=(k,x,y)=>pt(k,'hv_match','The matches',x,y,100),
  onCm=s=>`<g data-cm="${TOP}">${s}</g>`,matchT=(k,x,y)=>{const m=matchbox(k,x,y);return{...m,art:onCm(m.art)}},

  /* ---- taking fire from fire: I drag the taper to the flame, then to each wick or ring. Tapping does the same ---- */
  carry=({c='',sub='',base,src,tg,no={},match,at=[560,1120],box=TBOX,bk=table})=>kept(()=>new Promise(f=>{const m=run,lit=new Set(),top={t:0};let hot=0,down=0,done=0;at=[...at];
   const zone=(g,[x,y,n])=>TP(g,x-52,y-62,104,104,n),
    taper=()=>!match?`<g transform="translate(${at[0]} ${at[1]})" pointer-events="none">${hot?glow(0,-16,46):''}${TPR(hot)}</g>`:`<g transform="translate(${at[0]} ${at[1]})" pointer-events="none"><path d="M0 0L52 92" stroke="#3a2417" stroke-width="15" stroke-linecap="round"/><path d="M0 0L52 92" stroke="${match?'#e2c091':'#fdf3da'}" stroke-width="8" stroke-linecap="round"/>${hot?glow(0,-16,46)+flame(0,6,54):'<circle r="8" fill="#a3503c"/>'}</g>`,
    paint=()=>{scene(900,1342,bk()+base(lit)+(hot?'':zone('src',src))+Object.entries(tg).filter(([k])=>!lit.has(k)).map(([k,t])=>zone(k,t)).join('')+Object.entries(no).map(([k,[x,y,w,h,n]])=>TP(k,x-w/2,y-h,w,h,n)).join('')+`<g id="tpr">${taper()}</g>`,box,top);
     const sv=$('#shul svg');sv.style.touchAction='none';
     $$('#shul .tp').forEach(e=>{const g=e.dataset.g;e.onclick=()=>{if(done)return;if(no[g]){A.no();helped('yomtov');wrongCap();cap(no[g][5]);shulFit();return}const p=g==='src'?src:tg[g];at=[p[0],p[1]];near();move()};e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();e.onclick()}}});
     sv.onpointerdown=e=>{down=1;const p=pt_(e);if(Math.hypot(p.x-at[0]-26,p.y-at[1]-46)<130)follow(e)};sv.onpointermove=e=>{if(down)follow(e)};sv.onpointerup=sv.onpointercancel=()=>down=0},
    pt_=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform($('#shul svg').getScreenCTM().inverse()),
    move=()=>{const g=$('#shul #tpr');if(g)g.innerHTML=taper()},
    follow=e=>{if(done||m!==run)return;const p=pt_(e);if(Math.hypot(p.x-at[0],p.y-at[1])<3)return;at=[p.x,p.y];near();move()},
    close=([x,y])=>Math.hypot(at[0]-x,at[1]-y)<48,
    near=()=>{if(!hot){if(close(src)){hot=1;A.noise(2600,.2,.1,0,.7);cap('');paint()}else if(Object.values(tg).some(close))cap(match?'First I strike the match.':'It isn’t alight yet. First to the flame.');return}
     for(const[k,t]of Object.entries(tg))if(!lit.has(k)&&close(t)){lit.add(k);A.tone(660+lit.size*110,.4,.06);if(lit.size===Object.keys(tg).length){done=1;paint();setTimeout(()=>{if(m===run)f('ok')},rewinding()?0:700)}else paint()}};
   $('#panel').innerHTML='';cap(c,sub);paint();sh()})),
  /* turning a knob: I drag it round, or tap it a few times. show(0 to 1) draws what changes */
  turn=({c='',sub='',show,x,no={}})=>kept(()=>new Promise(f=>{const m=run;let lv=0,from=null,was=0,mv=0,done=0;$('#panel').innerHTML='';cap(c,sub);
   scene(900,1342,top_()+`<g id="lv">${show(0)}</g>`+Object.entries(no).map(([k,[a,b,w,h,n]])=>TP(k,a-w/2,b-h,w,h,n)).join('')+TP('knob',x-50,1000,100,98,'The knob'),TBOX,{t:0});sh();
   const set=v=>{if(done)return;lv=Math.max(0,Math.min(1,v));$('#shul #lv').innerHTML=show(lv);if(lv>=.99){done=1;A.tick();setTimeout(()=>{if(m===run)f('ok')},rewinding()?0:600)}},k=$('#shul .tp[data-g=knob]');k.style.touchAction='none';
   $$('#shul .tp').forEach(e=>{const g=e.dataset.g,hit=()=>{if(done)return;if(no[g]){A.no();helped('yomtov');wrongCap();cap(no[g][5]);shulFit();return}if(mv){mv=0;return}A.tick();set(lv+.34)};e.onclick=hit;e.onkeydown=v=>v.key==='Enter'&&hit()});
   k.onpointerdown=e=>{from=[e.clientX,e.clientY];was=lv;mv=0;k.setPointerCapture(e.pointerId)};k.onpointermove=e=>{if(!from)return;const d=Math.hypot(e.clientX-from[0],e.clientY-from[1]);if(d>8){mv=1;set(was+d/90)}};k.onpointerup=k.onpointercancel=()=>{from=null;setTimeout(()=>mv=0,0)}})),

  /* ---- the kitchen, seen whole: the long candle or the low ring is there from the time I light it ---- */
  overlay=`<g ${L} pointer-events="none"><rect x="392" y="496" width="128" height="134" fill="#9aa0ac"/><rect x="406" y="536" width="100" height="78" fill="#2a2d38"/><path d="M410 515h92" fill="none"/><rect x="396" y="470" width="120" height="14" fill="#4a4d5c"/></g>`,
  KBOX=deepBox([70,190,670,520],800),
  candS=(x,y,w,lit)=>{const n=lit?'sh_candles1':'sh_candles0',h=w*META[n][1]/META[n][0];return shade(x,y,w)+pic(n,x-w/2,y-h,w,h)},
  kitchen=(x='',n='',box=KBOX)=>scene(1200,800,'<path d="M-3000 -3000h7000v3002h-7000z" fill="#e4d8c5"/><path d="M-3000 798h7000v3000h-7000z" fill="#ccac88"/>'+roomPic('kit',n)+overlay+(o.flame==='candle'||o.flame==='borrow'?longc(548,482,1,tallAt('kit','yt_candle',548,475)):GAS()?[0,1,2,3,4,5].map(i=>`<path d="M${402+i*7} 470q-3 -8 3 -14q6 6 3 14z" fill="#4a9be8"/>`).join(''):'')+x,box),
  /* ---- two candles on my table. Their wicks are at CW ---- */
  CANW=tallAt('ml_home','sh_candles0',469,1085)*META.sh_candles0[0]/META.sh_candles0[1],cwk=CANW/300,CW={c0:[469-53*cwk,1085-373*cwk,'The first candle'],c1:[469+53*cwk,1085-373*cwk,'The second candle']},
  two=lit=>candS(469,1085,CANW,0)+Object.entries(CW).filter(([k])=>lit.has(k)).map(([,[x,y]])=>glow(x,y-16,50)+flame(x,y+5,50)).join(''),
  LIT=new Set(['c0','c1']),
  /* what the taper takes its light from, beside my candles */
  stand=()=>GAS()?shade(215,1090,150)+`<g ${L}><path d="M150 1000H280L292 1052H138z" fill="#d9dce2"/><path d="M138 1052H292V1090H138z" fill="#c3c8d0"/></g>`+`<g transform="translate(215 1030) scale(.62 .28)">${pic('yt_ring',-95,-95,190,190)}</g><ellipse cx="215" cy="1030" rx="34" ry="10" fill="#3c3f4a" ${L}/>`:longc(215,1085),
  STAND=()=>GAS()?[215,1012,'The flame']:[215,1085-CNH(215,1085)*.9,'The flame'],
  water=(x,y)=>['water','A glass of water',x,y,70,100,'<path d="M-34 -100L-26 -6Q0 4 26 -6L34 -100z" fill="#eaf4f8" '+L+' fill-opacity=".8"/><path d="M-31 -70L-26 -8Q0 2 26 -8L31 -70Q0 -58 -31 -70z" fill="#8fc4dc" opacity=".8"/>'],
  /* lighting candles. first: 'bracha' (I say it, then light) or 'light' (I light, then say it). say: the bracha. tool: a match before Yom Tov, a taper from my flame after */
  nerot=async({c,first,say,match,night,why,c2=''})=>{const N=()=>night?NIGHT:'',src=()=>match?'':stand(),
    my_=()=>({k:'eyes',x:300,y:1120,w:190,h:180,name:'My hands',art:`<g pointer-events="none">${pic('hL',300,1130,92,146)}${pic('hR',398,1130,92,146)}</g>`}),
    book=()=>pt('bracha','o_siddur','My siddur, open at the bracha',660,1180,118),
    flameIt=async()=>{/* lighting, and then the match goes down where it can burn out (05-03) */
     await carry({c:'',base:lit=>two(lit)+src()+(match?matchbox('mb',240,1180).art:'')+N(),src:match?[250,1140,'The matches']:STAND(),tg:CW,match,at:[600,1090]});if(gone())return;
     await hand({say:c2||'Both are burning, and so is '+(match?'the match':'my taper')+'.',back:()=>two(LIT)+src()+N(),
      things:()=>[{k:'match',x:545,y:1000,w:120,h:130,name:match?'The burning match':'The burning taper',art:!match?`<g transform="translate(580 1040)" pointer-events="none">${TPR(1,100)}</g>`:`<g transform="translate(590 1050)" pointer-events="none"><path d="M0 0L46 66" stroke="#3a2417" stroke-width="15" stroke-linecap="round"/><path d="M0 0L46 66" stroke="${match?'#e2c091':'#fdf3da'}" stroke-width="8" stroke-linecap="round"/>${flame(0,6,48)}</g>`}],
      places:()=>({dish:[610,1120,150,86,'A china dish'],water:[330,1090,100,110,'The glass of water']}),
      front:()=>'',
      drop:(k,to,ui)=>{if(to==='water')return oops(ui,'That would put it out, and so would blowing. I set it down to burn out by itself.');ui.done('down');return true}},
      {back:()=>table()+two(LIT)+src()+dr(...water(380,1185)).art+shade(685,1186,140)+pic('tea_saucer0',615,1118,140,69)+N()});if(gone())return;
     A.tick();scene(900,1342,table()+two(LIT)+src()+shade(685,1186,140)+pic('tea_saucer0',615,1118,140,69)+`<path d="M655 1150L715 1158" stroke="#3a2417" stroke-width="9" stroke-linecap="round"/>${flame(655,1154,34)}`+N(),TBOX);cap('');await pause(900)};
   const choose=()=>hand({say:c,back:()=>two(new Set())+src()+N(),things:()=>[{k:'light',x:350,y:790,w:240,h:295,name:'The candles',art:''},...(match?[matchbox('mb',240,1180)]:[]),book(),my_()],
     bar:null,...{}},{things:()=>[['light',{k:'light',x:330,y:690,w:280,h:390,name:'The candles',art:''}],...(match?[['light',matchbox('mb',240,1180)]]:[]),['bracha',book()],['eyes',my_()]].map(([v,t])=>({...t,tap:ui=>v===first?ui.done(v):oops(ui,why[v])}))});
   await choose();if(gone())return;
   if(first==='bracha'){await sayIt(say);if(gone())return;await flameIt();if(gone())return;A.good(3)}
   else{await flameIt();if(gone())return;
    await hand({say:'Now I cover my eyes.',back:()=>two(LIT)+src()+N(),things:()=>[{...my_(),tap:ui=>ui.done()}]});if(gone())return;
    $('#lids').className='';await pause(600);if(gone())return;cap('');await sayIt(say);if(gone())return;$('#lids').className='open'}},

  /* ---- people, out in the street, with their feet on the pavement ---- */
  /* in the street people stand on the pavement at 850, and the ruler says how tall that is. What is near them keeps its own numbers, and G lays it over the street */
  GK=tallAt('street','m_shab',0,850,1)/330,gr=([x,y,w,h,...n])=>[587+(x-587)*GK,850+(y-782)*GK,w*GK,h*GK,...n],G=s=>`<g transform="translate(${587-587*GK} ${850-782*GK}) scale(${GK})">${s}</g>`,
  fig=(n,x,y,H=tallAt('street',n,0,850,1)/GK)=>{const[w,h]=META[n];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${pic(n,x-H*w/h/2,y-H,H*w/h,H)}`},
  me=(x,y)=>fig(shabMe(),x,y),
  palK=W?'noa':'ez',
  STREET=`<rect x="-3000" y="-3000" width="7000" height="3700" fill="#dfeaf0"/><rect x="-3000" y="700" width="7000" height="4000" fill="#9c96a0"/><image href="${IMG.street}" width="1190" height="898"/><g transform="matrix(1 0 0 -1 0 1795)"><image href="${IMG.street}" width="1190" height="898"/></g><rect x="-3000" y="960" width="7000" height="3000" fill="#9c96a0"/>`,
  SBOX=deepBox(gr([290,400,600,400]),898),
  gt=q=>{const[x,y,w,h]=gr([q.x,q.y,q.w,q.h]);return{...q,x,y,w,h,art:q.art?G(q.art):''}},
  out_=d=>byHand({W:1190,H:898,box:SBOX,bg:'#9c96a0',...d,back:()=>STREET+G(d.back()),things:()=>d.things().filter(Boolean).map(gt),...(d.places?{places:k=>Object.fromEntries(Object.entries(d.places(k)).map(([n,q])=>[n,gr(q)]))}:{})}),
  road=s=>scene(1190,898,STREET+G(s),SBOX),

  /* ---- Kiddush and the meals: the shared ones. By night my two candles burn on the table ---- */
  kidBack=night=>()=>{if(!night)return'';const[w,h]=META.sh_candles1,cw=250*w/h;return`<rect x="-3000" y="-3000" width="7000" height="8000" fill="#101a4a" opacity=".26" pointer-events="none"/><ellipse cx="450" cy="958" rx="100" ry="14" fill="#3a2010" opacity=".3" pointer-events="none"/>`+pic('sh_candles1',450-cw/2,965-250,cw,250)},
  kid=(id,c,night=1)=>kiddushAt({at:'home',id,k:'yomtov',c,back:kidBack(night)},gone),
  sheh=()=>kid(o.sheh==='light'?'ytKid0':'ytKid','Kiddush for Yom Tov is said over a full cup of wine.'),
  supper=async m=>{const r=await meal({at:'home',teach:1,k:'yomtov',...m});return!r||r.left},
  /* Shehecheyanu at Kiddush is best, and many women say it as they light (02-02) */
  whenSheh=async()=>{for(;;){q=await pickOne('Shehecheyanu. Do I say it now with my candles, or at Kiddush?','',[['light','Now, as I light'],['kid','At Kiddush'],...(o.askedS?[]:[['ask','Ask my Rabbi']])]);if(gone())return;if(q==='ask'){await askS();if(gone())return;continue}o.sheh=q;return}},
  askS=async()=>{await step_(bub('Shehecheyanu on Yom Tov: with my candles, or at Kiddush?',1)+bub('Both are done. Kiddush is where it fits best, and many women say it as they light. Either way is good.'),[['ok','Thank you']]);o.askedS=1};

 /* ================= 1. Wednesday afternoon ================= */
 S.L=S.Ls=1;NO=0;
 const LIGHT=1045,
  ZN={eruv:[88,260,120,320,'My fridge'],flame:[385,440,140,180,'The stove'],phone:[590,410,90,90,'My phone'],light:[268,390,100,110,'The candles for Yom Tov']},
  counter=`<g ${L} pointer-events="none"><rect x="612" y="424" width="38" height="58" rx="7" fill="#2b2f3a"/><rect x="618" y="432" width="26" height="40" fill="#bfe4f5" stroke="none"/></g>`+candS(318,486,tallAt('kit','sh_candles0',318,486)*META.sh_candles0[0]/META.sh_candles0[1],0),
  wed=()=>{kitchen(counter+Object.entries(ZN).map(([k,[x,y,w,h,n]])=>TP(k,x,y,w,h,n)+(o['d_'+k]?tick(x+w/2,y+h/2):'')).join(''));$$('#shul .tp').forEach(e=>{if(o['d_'+e.dataset.g])e.querySelector('circle').remove()})};

 /* ---- the fridge, with my table in front of it. The shelves are at y 450 and 674, the table runs from 850 ---- */
 const plate=(c,inner)=>S_(`M-62 6h124q-12 40 -62 40t-62 -40z`,c)+inner,
  PF={egg:'yt_eggs',fish:'yt_fish',rice:'yt_rice',noodle:'yt_noodles',bread:'yt_bread'},
  FA={spread:plate('#8a4a6a','<path d="M-50 6q24 -36 50 -20t50 20z" fill="#c9a66b" stroke="#3a2417" stroke-width="4"/><path d="M4 -14l48 -34" stroke="#8d96a5" stroke-width="9" stroke-linecap="round"/>'),
   raw:`<g ${L}><ellipse cx="-34" cy="2" rx="20" ry="26" fill="#e8c9a0"/><ellipse cx="2" cy="0" rx="20" ry="26" fill="#f0d8b8"/><ellipse cx="38" cy="2" rx="20" ry="26" fill="#e8c9a0"/></g>`+S_('M-66 8h132l-8 38h-116z','#a9a49a'),
   carrot:`<g transform="translate(0 14)">${S_('M-60 16L44 -22q18 14 6 34z','#f08a3a')}<path d="M46 -12l24 -20M48 -6l28 -6" stroke="#4e8a4a" stroke-width="8" stroke-linecap="round"/></g>`},
  FOOD={egg:['The boiled eggs','Boiled egg',276,404],fish:['The cooked fish','Fish',424,404],spread:['The cooked spread','Spread',572,404],rice:['The plain rice','Rice',276,628,'Cooked or not, rice isn’t a food to eat with bread. It can’t be my eruv.'],noodle:['The noodles','Noodles',424,628,'Noodles aren’t a food to eat with bread. They can’t be my eruv.'],raw:['The raw eggs','Raw eggs',572,628,'They’re raw. The food for the eruv has to be cooked.'],
   bread:['The bread','Bread',215,940],carrot:['A raw carrot','Raw carrot',640,940,'It’s raw. The food for the eruv has to be cooked.']},
  FW=848,FBOX=[114,290,620,890],
  fridgeB=()=>`<rect x="-3000" y="-3000" width="7000" height="5000" fill="#ecd9b4"/>${pic('fr_open',0,0,848,1264)}${['juice','milk','yog','cheese','salad','pot'].map(k=>{const[w,h,x,y]=META['fr_no_'+k];return pic('fr_no_'+k,x,y,w,h)}).join('')}<path d="M-3000 850h7000v70h-7000z" fill="#c99a63" ${L}/><path d="M-3000 870h7000v3000h-7000z" fill="#d9ae78"/><path d="M-3000 940h7000M-3000 1030h7000M-3000 1110h7000" stroke="#b98552" stroke-width="3" fill="none"/>`,
  food=(k,x,y,z=1,lab=1)=>`<g transform="translate(${x} ${y}) scale(${z})" data-cm="6.500" pointer-events="none"><ellipse cy="46" rx="60" ry="8" fill="#3a241733"/>${PF[k]?nearAt(6.5,PF[k],0,50):FA[k]}</g>${lab?tag(x,y+72,FOOD[k][1],20):''}`,
  two_=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})" pointer-events="none"><ellipse cy="62" rx="150" ry="20" fill="#3a241733"/><ellipse cy="44" rx="156" ry="34" fill="#fdf6e6" ${L}/><ellipse cy="40" rx="122" ry="23" fill="#fff" stroke="#c9b48a" stroke-width="2"/></g>`,
  /* the cooked food on its plate, with the bread on it too. big: how wide the plate is */
  dishOf=(l,x,y,z=1)=>{const m=l.find(k=>k!=='bread'),n=PF[m],w=230*z,at=(n,cx,b,w)=>{const h=w*META[n][1]/META[n][0];return pic(n,cx-w/2,b-h,w,h)};return(n?`<ellipse cx="${x}" cy="${y+66*z}" rx="${w*.5}" ry="${16*z}" fill="#3a241733"/>`+at(n,x,y+76*z,w):two_(x,y,z)+(m?food(m,x-58*z,y-10*z,.95*z,0):''))+(l.includes('bread')?at('yt_bread',x+72*z,y+(n?4:40)*z,120*z):'')},
  eruvP=(x,y,z=1)=>dishOf([o.food,'bread'],x,y,z),
  NOTE=(x,y,r=-4)=>`<g transform="translate(${x} ${y}) rotate(${r})" pointer-events="none"><rect x="-62" y="-32" width="124" height="60" fill="#fff6c8" ${L}/>${words(0,-6,'Eruv.',24)}${words(0,20,'Leave!',24)}</g>`;
 /* ---- the eruv tavshilin: 08-01, 08-02, 08-03 ---- */
 const eruv=async()=>{const got=[];
  await next(S.t);if(gone())return;
  q=await byHand({W:FW,H:1264,box:FBOX,bg:'#d9ae78',say:'An eruv tavshilin is a cooked food and some bread, set aside now for Shabbat.',sub:'With it, what I cook on Friday carries on what I’ve already begun.',
   back:()=>fridgeB()+(got.length?'':two_(424,1070)),
   things:()=>[...Object.keys(FOOD).filter(k=>!got.includes(k)).map(k=>{const[n,,x,y]=FOOD[k];return{k,x:x-68,y:y-52,w:136,h:134,name:n,art:food(k,x,y)}}),
    ...(got.length?[{k:'plate',x:270,y:1000,w:310,h:140,name:'My plate',dot:got.length>1?1:0,art:dishOf(got,424,1070),still:1,tap:ui=>{const m=got.find(k=>k!=='bread');if(!m)return oops(ui,'Bread alone won’t do. The cooked food is the main part of the eruv.');if(!got.includes('bread'))return oops(ui,'The cooked food is the main part. It’s best to set bread beside it too.');ui.done(m)}}]:[])],
   places:()=>({dish:[254,990,340,170,'My plate']}),
   drop:(k,to,ui)=>{if(FOOD[k][4])return oops(ui,FOOD[k][4]);const old=got.findIndex(g=>(g==='bread')===(k==='bread'));if(old>=0)got.splice(old,1);k==='bread'?got.push(k):got.unshift(k);A.cloth();ui.say(got.length>1?'I take the plate in my hands.':'');return true}});if(gone())return;o.food=q;
  /* I lift it, and say the bracha */
  const up=y=>{scene(FW,1264,fridgeB()+`<g id="lft">${eruvP(424,y,1.35)}</g>`,FBOX)};up(1050);{const g=$('#shul #lft');g.style.transition='transform .8s ease-out';await pause(60);if(gone())return;g.style.transform='translateY(-210px)';A.cloth()}cap('');await pause(1000);if(gone())return;
  await sayIt('ytEruv');if(gone())return;
  /* 08-03: the declaration may be said in translation */
  up(840);await okay('“With this eruv it shall be permitted to us to bake, cook, light a flame, and do everything necessary on Yom Tov for the sake of Shabbat.”','I may say it in English, or in the Aramaic in the siddur.','I’ve said it');if(gone())return;
  /* 08-02: at least an olive's bulk of the cooked food has to be left when I cook */
  {let at='hand';const P={hand:[424,1040],top:[424,392]},TRAY=`<g pointer-events="none"><path d="M560 1000h170v26h-170z" fill="#8a5c34" ${L}/>${pic('yt_bread',566,938,88,68)}<path d="M676 1000l6 -60h30l6 60z" fill="#8fc4dc" ${L}/></g>`+tag(645,1060,'Lunch',20),BOWL=`<g pointer-events="none"><circle cx="175" cy="960" r="26" fill="#d9443b" ${L}/><circle cx="222" cy="958" r="26" fill="#f5c542" ${L}/><path d="M130 964q70 110 140 0z" fill="#c9a66b" ${L}/></g>`+tag(200,1060,'Snacks',20);
   await byHand({W:FW,H:1264,box:FBOX,bg:'#d9ae78',say:'Where does it stay until Friday, so that nobody eats it by mistake?',back:()=>fridgeB()+food('rice',276,628,1,0)+food('noodle',424,628,1,0)+food('raw',572,628,1,0)+BOWL+TRAY,
    things:()=>[{k:'eruv',x:P[at][0]-130,y:P[at][1]-60,w:260,h:130,name:'My eruv',dot:at==='hand'?1:0,still:at==='top',art:eruvP(...P[at],at==='top'?.9:.84),...(at==='top'?{tap:()=>{}}:{})},...(at==='top'?[{k:'note',x:350,y:1000,w:150,h:90,name:'A note: Eruv. Leave!',art:NOTE(424,1045)}]:[])],
    places:k=>k==='note'?{top:[290,290,270,170,'My eruv']}:{top:[215,290,420,165,'The top shelf']
     ,bowl:[115,920,170,150,'Beside the snacks'],tray:[550,930,190,140,'On the lunch tray']},
    drop:(k,to,ui)=>{if(k==='note'){at='noted';ui.done('ok');return true}if(to==='top'){at='top';A.door();ui.say('And a note.');return true}
     return oops(ui,to==='bowl'?'Someone could eat it there, me included. With less than an olive’s bulk left, I couldn’t cook for Shabbat.':'That’s for Yom Tov lunch. The eruv has to stay until my Shabbat food is cooked.')}});if(gone())return;
   scene(FW,1264,fridgeB()+food('rice',276,628,1,0)+food('noodle',424,628,1,0)+food('raw',572,628,1,0)+eruvP(424,392,.9)+NOTE(424,345),FBOX);cap('My eruv is set.');A.good(3);await pause(1700)}
  o.eruv=1};

 /* ---- a flame to last: fire is taken from fire on Yom Tov (05-01) ---- */
 const CMH=()=>cmOf('yt_candle')*TOP,fire=async()=>{let pick='';const TEA=(x,y,lit)=>dr('tea','A little tea light',x,y,86,50,`<path d="M-40 -34v24q40 20 80 0v-24z" fill="#c3c8d0" ${L}/><ellipse cy="-34" rx="40" ry="12" fill="#fdf6e6" ${L}/><path d="M0 -36v-12" ${L}/>${lit?flame(0,-42,36):''}`).art;
  await next(S.t);if(gone())return;
  const was=o.flame;o.flame='gas';/* so that the stove stands with all its rings */
  const base=(g=0)=>{const f=o.flame;o.flame='gas';const s=stove({c:0,a:0,b:g});o.flame=f;return s};
  q=await onTop({say:'On Yom Tov I don’t strike a match. I take fire from a flame that’s already burning.',sub:'What shall I leave burning, from now until Friday?',back:()=>base()+onCm(longc(690,1200,0,CMH()))+tag(670,1236,'Three days',20)+TEA(300,1190)+tag(300,1232,'Tea light',20),
   things:()=>[{k:'match',x:400,y:1090,w:130,h:110,name:'The match',art:onCm(pic('hv_match',400,1087,112,92))+`<path d="M452 1100l56 -34" stroke="#3a2417" stroke-width="12" stroke-linecap="round"/><path d="M452 1100l56 -34" stroke="#e2c091" stroke-width="6" stroke-linecap="round"/>${flame(508,1070,34)}`}],
   places:()=>({gas:[550,860,130,120,'A gas ring']
    ,tea:[245,1120,110,84,'The tea light'],candle:[632,1030,116,170,'The long candle']}),
   drop:(k,to,ui)=>{if(to==='tea')return oops(ui,'A tea light burns for a few hours. I need one still burning on Friday afternoon.');A.noise(2600,.25,.1,0,.7);ui.done(to);return true}});if(gone())return;
  if(q==='gas'){o.flame='gas';await turn({c:'I turn it down low, to last until Friday.',x:KN.b,show:v=>base(2-v*1.4)});if(gone())return}
  else{scene(900,1342,top_()+base()+onCm(longc(690,1200,1,CMH()))+TEA(300,1190),TBOX);cap('It will burn until Friday.');A.good(2);await pause(1500)}
  o.flame=q};

 const rabbi=async()=>{q=await step_(bub('Chag sameach in advance! Anything before Yom Tov?'),[['eruv','“I’m only cooking for me. Do I need an eruv?”'],...(W?[['sheh','“When do I say Shehecheyanu?”']]:[]),['no','“Only chag sameach!”']]);if(gone())return;
  if(q==='eruv'){/* 08-02, 08-03 */await step_(bub('I’m only cooking for me. Do I need an eruv?',1)+bub('Yes, do set one aside, even if you’re not sure you’ll cook. A cooked food you’d eat with bread, and some bread.'),[['ok','Thank you']])}
  else if(q==='sheh')await askS();
  else await step_(bub('Only chag sameach!',1)+bub('Chag sameach!'),[['ok','Put the phone away']])};

 await next(930,()=>kitchen(counter));if(gone())return;
 {let c='Wednesday afternoon. This year Shavuot is Thursday and Friday, and Shabbat comes straight after.',s='On Yom Tov I may cook for that day. What do I get ready before it begins?',warned=0;const DO={eruv,flame:fire,phone:rabbi};
  for(;;){wed();q=await pickOne(c,s,[]);if(gone())return;s='';
   if(q==='light'){if(!(o.d_eruv&&o.d_flame)&&!warned){warned=1;A.tick();c='Is there anything else I want ready before Yom Tov?';s='Once I light the candles it begins, and some things can’t be done.';continue}break}
   if(!DO[q])continue;if(o['d_'+q]){c='That’s done.';continue}A.tick();const k=q;await DO[k]();if(gone())return;if(k!=='phone')o['d_'+k]=1;c=o.d_eruv&&o.d_flame?'Now my candles.':'What else?'}}

 /* ================= 2. candles for Yom Tov: bracha first, then light; the match is put down (02-02, 05-03) ================= */
 await next(LIGHT);if(gone())return;
 await nerot({c:'Two candles for Yom Tov. What do I do first?',first:'bracha',say:'ytNer',match:1,why:{light:W?'On Shabbat I light first. On Yom Tov lighting is allowed, so the bracha comes first.':'The bracha comes first, and then I light.',eyes:'On Yom Tov there’s no need to cover my eyes. I say the bracha, and then I light.'}});if(gone())return;
 if(W){await whenSheh();if(gone())return;if(o.sheh==='light'){await sayIt('ytSheh');if(gone())return}}
 await next(LIGHT+110);if(gone())return;
 await sheh();if(gone())return;

 /* ================= 3. Thursday: cooking for today ================= */
 if(!o.flame){/* 05-01, 02-12: with nothing burning, borrow fire */
  await next(690);if(gone())return;
  const jar=(x,y,lit)=>`<g transform="translate(${x} ${y})" pointer-events="none">${lit?'<circle cy="-62" r="62" fill="#ffd97a" opacity=".3"/>':''}<path d="M-32 -78v66q32 16 64 0v-66" fill="#dff0f5" fill-opacity=".55"/><rect x="-19" y="-52" width="38" height="44" rx="5" fill="#fdf3da" stroke="#3a2417" stroke-width="3"/>${lit?flame(0,-49,34):'<path d="M0 -52v-10" stroke="#3a2417" stroke-width="4"/>'}<path d="M-32 -78v66q32 16 64 0v-66" fill="none" ${L}/><path d="M-24 -66v46" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/><ellipse cy="-78" rx="32" ry="7" fill="#eef8fb" fill-opacity=".7" stroke="#3a2417" stroke-width="3.500"/></g>`;
  await onTop({say:'Thursday. I’m home from shul and hungry. The stove is cold, and I left nothing burning.',sub:'On Yom Tov I may cook the food for today.',back:()=>stove({}),
   things:()=>[{...matchT('match',250,1180),tap:ui=>oops(ui,'Striking a match makes a new fire, and I don’t do that on Yom Tov.')},{k:'spark',x:KN.a-50,y:1000,w:100,h:98,name:'The stove’s lighter',art:'',tap:ui=>oops(ui,'A spark from the lighter is a new fire too. I need one that’s already burning.')},
    {k:'jar',x:590,y:1080,w:130,h:110,name:'A candle in a jar, to take next door',art:shade(655,1186,80)+jar(655,1190,0)+tag(655,1224,'For next door',20),tap:ui=>{A.cloth();ui.done('nb')}}]});if(gone())return;
  await next(700);if(gone())return;
  /* at her door. My candle hangs from my hand in its jar, by a wire, and she holds hers out */
  const H1=tallAt('nb_door',shabMe(),185,1600,1),HAND=W?[212,1600-H1*.56]:[185+H1*META.m_shab[0]/META.m_shab[1]*.4,1600-H1*.43],
   hung=(x,y,k,lit)=>`<g transform="translate(${x} ${y}) scale(${k})" pointer-events="none"><path d="M-33 46Q0 -44 33 46" fill="none" stroke="#3a2417" stroke-width="3"/></g><g transform="translate(${x} ${y+122*k}) scale(${k})">${jar(0,0,lit)}</g>`,
   door9=`${pic('nb_door',-400,0,1850,1900)}${whoAt('nb_door',shabMe(),185,1600)}`;
  await byHand({W:1230,H:1725,box:[0,90,1130,1560],say:'My neighbour left a candle burning before Yom Tov. “Of course! Take a light from mine.”',back:()=>door9,
   things:()=>[{k:'jar',x:HAND[0]-95,y:HAND[1]+20,w:190,h:240,name:'My candle',art:hung(...HAND,2)}],places:()=>({hers:[700,450,200,240,'Her candle']}),drop:(k,to,ui)=>{ui.done();return true}});if(gone())return;
  A.noise(2600,.2,.1,0,.7);scene(1230,1725,door9+hung(...HAND,2,1),[0,90,1130,1560]);cap('');await pause(1300);if(gone())return;
  {const h=tallAt('street',shabMe(),0,850,1)/GK;road(me(587,782)+hung(W?594:587+h*META.m_shab[0]/META.m_shab[1]*.4,782-h*(W?.56:.43),.62,1))}cap('I carry it home, and stand it safely.');await pause(1900);if(gone())return;o.flame='borrow';o.borrowed=1}
 /* what may be cooked: 03-04, 09-05; nothing picked: 03-02. 03-04 also: a big pot is fine if it all goes in before the fire, and nobody says it's for after */
 const VEG={carrot:['Carrots',250,1090,`<g transform="translate(0 -22)">${S_('M-44 14L34 -18q16 10 6 28z','#f08a3a')}${S_('M-40 24L30 4q14 10 4 22z','#e8792c')}<path d="M36 -10l18 -16M36 2l24 -6" stroke="#4e8a4a" stroke-width="7" stroke-linecap="round"/></g>`],spud:['Potatoes',660,1080,`<g fill="#c9a06a" ${L}><ellipse cx="-22" cy="-20" rx="26" ry="20"/><ellipse cx="24" cy="-19" rx="25" ry="19"/><ellipse cy="-44" rx="25" ry="19"/></g>`],onion:['Onions',245,1185,`<g ${L}><path d="M-20 -66q-4 24 -22 30q-10 32 22 36q32 -4 22 -36q-18 -6 -22 -30z" fill="#c98a4a"/><path d="M24 -50q-3 18 -16 24q-8 24 16 26q24 -2 16 -26q-13 -6 -16 -24z" fill="#dca05c"/></g>`],extra:['More vegetables',665,1185,`<g ${L}><circle cx="-26" cy="-50" r="17" fill="#c9a06a"/><path d="M-4 -44l26 -42q12 4 12 14l-22 34z" fill="#f08a3a"/><circle cx="34" cy="-46" r="15" fill="#7fa352"/><path d="M-62 -46h124l-14 44h-96z" fill="#b98552"/></g>`]};
 {const inn=new Set(),LEMON=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" pointer-events="none"><path d="M-26 0q0 -20 22 -20q16 0 22 12q8 2 10 8q-2 6 -10 8q-6 12 -22 12q-22 0 -22 -20z" fill="#f5d33f" stroke="#3a2417" stroke-width="3"/></g>`,
   /* a little lemon tree in a pot, at the back of the worktop */
   tree=shade(250,905,110)+`<g pointer-events="none"><path d="M206 848h88l-14 58h-60z" fill="#b5623a" ${L}/><path d="M200 838h100v18h-100z" fill="#c9744a" ${L}/><path d="M250 840q-6 -40 2 -70" stroke="#6a4526" stroke-width="10" fill="none"/><g ${L}><circle cx="222" cy="764" r="36" fill="#5f8a3e"/><circle cx="278" cy="768" r="34" fill="#6f9a48"/><circle cx="250" cy="734" r="38" fill="#679245"/></g>${LEMON(222,770,.7)}${LEMON(262,736,.7)}${LEMON(286,780,.7)}</g>`;
  await next(700);if(gone())return;
  q=await onTop({say:o.borrowed?'What goes in my pot?':'Thursday. I’m home from shul, and hungry. What goes in my pot?',sub:'Everything goes in before the pot is on the fire.',back:()=>tree,
   things:()=>[{k:'pot',x:360,y:860,w:200,h:180,name:'My pot',dot:0,still:1,art:shade(455,1040,190)+potS(455,960,inn.has('water')?'yt_soup0':'yt_pot0','',0)+[...inn].filter(k=>VEG[k]).map((k,i)=>`<circle cx="${418+i*26}" cy="${948+i%2*26}" r="12" fill="${{carrot:'#f08a3a',spud:'#e9c87e',onion:'#f3e3c0',extra:'#7fa352'}[k]}" stroke="#3a2417" stroke-width="2"/>`).join('')+(inn.has('lemon')?LEMON(462,1000,.6):''),
     tap:ui=>{const n=['carrot','spud','onion'].filter(k=>inn.has(k)).length;if(n<3)return oops(ui,'Not all my vegetables are in yet.');if(!inn.has('water'))return oops(ui,'It needs water.');if(!inn.has('lemon'))return oops(ui,'I’d like a lemon in it.');ui.done([...inn].join())}},
    ...Object.entries(VEG).filter(([k])=>!inn.has(k)).map(([k,[n,x,y,a]])=>dr(k,n,x,y,110,76,a)),
    ...(inn.has('water')?[]:[pt('water','jug','A jug of water',468,1196,190)]),
    dr('bowl','The fruit bowl',360,1188,120,86,`<g ${L}><circle cx="-26" cy="-50" r="20" fill="#d9443b"/><circle cx="26" cy="-50" r="20" fill="#7fa352"/></g>${inn.has('lemon')?'':LEMON(0,-62,.9)}${S_('M-58 -44h116q-8 42 -58 42t-58 -42z','#c9a66b')}`,inn.has('lemon')?{dot:0,still:1,tap:()=>{}}:{name:'A lemon from the fruit bowl'}),
    {k:'tree',x:190,y:710,w:120,h:190,name:'My lemon tree',art:'',tap:ui=>oops(ui,'Picking fruit isn’t done on Yom Tov, even for today’s meal. There’s a lemon in the bowl.')},
    {...dr('fri','Friday’s vegetables',590,850,100,86,S_('M-46 -76h92v74h-92z','#e8ecf2')+S_('M-50 -84h100v16h-100z','#8fb0c2')+words(0,-28,'Friday',22)),tap:ui=>oops(ui,'Tomorrow is Yom Tov too, but I don’t cook on the first day for the second.')},
    {...dr('week','Lentils for next week',698,850,90,86,S_('M-38 -70h76v64q-38 10 -76 0z','#eadfc8')+'<path d="M-36 -48h72v40q-36 10 -72 0z" fill="#b5762f"/>'+S_('M-42 -86h84v18h-84z','#a9733f')+`<rect x="-36" y="-44" width="72" height="28" fill="#fff6e2"/>`+words(0,-23,'Sunday',20)),tap:ui=>oops(ui,'On Yom Tov I cook for Yom Tov. Next week’s food waits until after.')}],
   places:()=>({pot:[345,860,225,190,'My pot']}),
   drop:(k,to,ui)=>{inn.add(k==='bowl'?'lemon':k);k==='water'?A.glug():A.noise(420,.14,.12,0,.8);const all=['carrot','spud','onion','water','lemon'].every(j=>inn.has(j));ui.say(all?'I lift the pot onto the big ring.':'');return true}});if(gone())return;o.big=q.includes('extra')}
 const bowlX=o.big?'':dr(...['extra',...[VEG.extra[0]],210,1186,110,76,VEG.extra[3]]).art;
 await carry({c:'I turn on the gas, and take a light to both rings.',base:lit=>stove({a:lit.has('a')?1:0,b:lit.has('b')?1:0},onR('a','Soup'))+bowlX+matchT('mb',340,1186).art,src:SRC(),bk:top_,tg:{a:[RING.a[0],RING.a[1]+84,'The big ring'],b:[...RING.b,'The small ring']},no:{match:[340,1190,110,96,'The matches','No new fire on Yom Tov. I take it from the flame that’s burning.']},at:[560,1100]});if(gone())return;
 /* 03-02: up or down as the cooking needs */
 const noExtra=o.big?{}:{extra:[210,1190,120,100,'More vegetables','Once the pot is on the fire, I don’t add more for after Yom Tov.']};
 await turn({c:'The soup is barely warm, and lunch is soon.',sub:'On Yom Tov I may turn a flame up for my cooking.',x:KN.a,no:noExtra,show:v=>stove({a:1+v,b:1},onR('a','Soup',v>.6))+bowlX});if(gone())return;
 /* 05-02: a smaller flame that's free comes first */
 await onTop({say:'The soup is catching at the bottom. The small ring is free.',back:()=>stove({a:2,b:1},smoke(RING.a))+bowlX,
  things:()=>[{k:'soup',x:300,y:838,w:200,h:150,name:'The pot of soup',art:onR('a','Soup',1)},{k:'knob',x:KN.a-50,y:1000,w:100,h:98,name:'The knob of the big ring',art:'',dot:0,tap:ui=>oops(ui,'There’s a smaller flame free. I move the pot there, and none of the fire goes out.')},...(o.big?[]:[{k:'extra',x:150,y:1090,w:120,h:100,name:'More vegetables',art:'',dot:0,tap:ui=>oops(ui,noExtra.extra[5])}])],
  places:()=>({small:[530,840,170,160,'The small ring']}),drop:(k,to,ui)=>{ui.done();return true}});if(gone())return;A.cloth();
 /* and when none is free, I may turn it down (05-02) */
 const sauce=(v,burn)=>stove({a:v,b:1},onR('a','Sauce',1)+(burn?smoke(RING.a):'')+onR('b','Soup',1));
 scene(900,1342,top_()+stove({a:2,b:1},onR('b','Soup',1)),TBOX);cap('');await pause(900);if(gone())return;
 await turn({c:'Now the sauce is about to burn, and no smaller ring is free.',sub:'To keep food from burning, I may turn the flame down.',x:KN.a,no:{sauce:[400,990,150,136,'The pot of sauce','The small ring is taken. I turn this one down.']},show:v=>sauce(2-v*1.3,v<.6)});if(gone())return;
 /* 05-02, 05-05: nothing is turned off. Cloths and paper go well away from it */
 {const put=new Set(),CL=(x,y)=>`<g transform="translate(${x} ${y})" pointer-events="none"><path d="M-50 0q-6 -30 20 -34h60q24 6 20 34q-50 12 -100 0z" fill="#e8eef4" ${L}/><path d="M-36 -8q36 8 74 0M-34 -20q34 6 68 0" stroke="#4f7ba6" stroke-width="5" fill="none"/></g>`,
   DRAWER=`<g pointer-events="none"><path d="M180 1210h240v66h-240z" fill="#a9733f" ${L}/><circle cx="300" cy="1243" r="11" fill="#e3bd5a" ${L}/></g>`,
   BOARD=`<g pointer-events="none"><rect x="420" y="1092" width="340" height="158" rx="16" fill="#b98552" ${L}/><path d="M440 1130h300M440 1172h300M440 1212h300" stroke="#9a6a3c" stroke-width="3"/></g>`,ONB=i=>i?[642,1172]:[480,1172];
  await onTop({say:'Lunch is ready. I take the pots to the board, and the cloth away from the flame.',back:()=>stove({a:.7,b:1})+DRAWER+BOARD,
   things:()=>[...['sauce','soup'].map((k,i)=>put.has(k)?{k,x:ONB(i)[0]-60,y:1110,w:120,h:120,name:k,dot:0,still:1,tap:()=>{},art:potS(...ONB(i),i?'yt_soup1':'yt_sauce',i?'Soup':'Sauce',1)}:{k,x:i?535:320,y:845,w:160,h:146,name:i?'The soup':'The sauce',art:onR(i?'b':'a',i?'Soup':'Sauce',1)}),
     put.has('cloth')?{k:'cloth',x:240,y:1180,w:120,h:60,name:'The cloth, in the drawer',dot:0,still:1,tap:()=>{},art:`<g transform="translate(0 18) scale(1 .99)">${CL(300,1196)}</g><path d="M180 1210h240v66h-240z" fill="#a9733f" ${L} pointer-events="none"/><circle cx="300" cy="1243" r="11" fill="#e3bd5a" ${L} pointer-events="none"/>`}:{k:'cloth',x:262,y:1090,w:120,h:90,name:'The kitchen cloth',art:shade(322,1164,100)+CL(322,1160)},
     ...['a','b'].map(k=>({k:'off_'+k,x:KN[k]-50,y:1000,w:100,h:98,name:'A knob',art:'',dot:0,tap:ui=>oops(ui,'Turning it off puts the flame out, and the food doesn’t need that. It stays on.')}))],
   places:k=>k==='cloth'?{drawer:[190,1190,220,76,'The drawer']}:{board:[456,1090,300,150,'The board']},
   drop:(k,to,ui)=>{put.add(k);k==='cloth'?A.cloth():A.noise(420,.14,.12,0,.8);if(put.size===3){ui.say('The gas stays on.','There are Yom Tov gas timers, set before cooking, that turn it off by themselves.');ui.busy=1;ui.draw();ui.wait(3200).then(()=>ui.done())}else ui.say('');return true}});if(gone())return}
 /* Kiddush by day, and then the meal with bread (02-05) */
 await next(S.t+15);if(gone())return;
 await kid('ytKidDay','By day, Kiddush is the bracha on the wine, with a verse before it.',0);if(gone())return;
 if(await supper({bread:'challot',food:['soup'],day:['yt'],yt:'shavuot'}))return;

 /* ================= 4. carrying: what's useful today (06-01, 06-02) ================= */
 MFOOD.yt_cake=['yt_cake',160,'The cheesecake','shehakol'];
 {const got=[],IT={dish:['The cheesecake',230,1085,'yt_cake',120],siddur:['My siddur',350,1085,'o_siddur',92],key:['My house key',660,1085,'o_keys',74],jersey:['A jersey',560,1085],tissue:['The tissues',225,1188,'sh_tissues',92],coins:['Some coins',340,1188,'','','I won’t spend money today, so the coins have no use. They stay.'],work:['A work report',560,1188,'','','That’s for a weekday. I don’t carry it on Yom Tov.'],phone:['My phone',670,1188,'phone',104,'I won’t use my phone today, so it isn’t carried anywhere.']},
   DR={jersey:`<g transform="translate(0 -34) scale(1.05)">${S_('M-20 -34h40l26 22 -12 16 -10 -8v36h-48v-36l-10 8 -12 -16z','#4e8a4a')}</g>`,coins:`<g ${L}><circle cx="-16" cy="-20" r="20" fill="#d8b04a"/><circle cx="16" cy="-30" r="18" fill="#c9c9c9"/><circle cx="20" cy="-10" r="15" fill="#d8b04a"/></g>`,work:S_('M-30 -78h60v76h-60z','#fff')+'<path d="M-18 -62h36M-18 -48h36M-18 -34h22" stroke="#8d96a5" stroke-width="5"/><path d="M-18 -12v-10M-4 -12v-16M10 -12v-12" stroke="#c8352b" stroke-width="7"/>'},
   one=(k,x,y,z=1)=>{const[n,,,a,w]=IT[k];return a?pt(k,a,n,x,y,w*z):dr(k,n,x,y,86*z,76*z,`<g transform="scale(${z})">${DR[k]}</g>`)};
  await next(900);if(gone())return;
  await hand({say:`${pal} has asked me round with some cheesecake. There’s no eruv here.`,sub:'On Shabbat I’d carry nothing. Today is Yom Tov, and what’s useful today comes with me.',
   back:()=>shade(455,962,330)+`<path d="M330 850q125 -190 250 0" fill="none" stroke="#3a2417" stroke-width="24"/><path d="M330 850q125 -190 250 0" fill="none" stroke="#b98552" stroke-width="15"/>`,
   things:()=>[{k:'basket',x:310,y:830,w:290,h:135,name:'My basket. I’m ready to go',dot:got.length?1:0,still:1,art:got.map((k,i)=>one(k,345+i*55,875+i%2*6,.86).art).join('')+`<g pointer-events="none"><path d="M310 852h290l-26 108h-238z" fill="#c9a66b" ${L}/><path d="M320 886h270M328 922h254" stroke="#8a5c34" stroke-width="5"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${348+i*36} 854l${(i-3)*-3} 104" stroke="#8a5c34" stroke-width="4"/>`).join('')}</g>`,
      tap:ui=>{if(!got.includes('dish'))return oops(ui,'The cheesecake is why I’m going. It’s food for today, so it comes.');if(!got.includes('key'))return oops(ui,'I’ll need to get back in. My key is useful today, so it comes.');ui.done()}},
     ...Object.keys(IT).filter(k=>!got.includes(k)).map(k=>one(k,IT[k][1],IT[k][2]))],
   places:()=>({basket:[300,760,310,210,'My basket']}),
   drop:(k,to,ui)=>{if(IT[k][5])return oops(ui,IT[k][5]);got.push(k);A.cloth();ui.say(got.includes('dish')&&got.includes('key')?'I pick up the basket when I’m ready.':'');return true}});if(gone())return}
 await next(905);if(gone())return;
 {/* in my basket, as big as it is beside me */
  const c=tallAt('street','m_shab',0,850,1)/176,cake=(x,y)=>{const k=c/GK,w=46*k,h=24*k,ch=cmOf('yt_cake')*1.3*k,cw=ch*META.yt_cake[0]/META.yt_cake[1];return`<g pointer-events="none"><path d="M${x-w*.4} ${y-h*.9}q${w*.4} ${-h*1.5} ${w*.8} 0" fill="none" stroke="#3a2417" stroke-width="6"/><path d="M${x-w*.4} ${y-h*.9}q${w*.4} ${-h*1.5} ${w*.8} 0" fill="none" stroke="#b98552" stroke-width="3"/><g data-cm="${k}">${pic('yt_cake',x-cw/2,y-h-ch*.5,cw,ch)}</g><path d="M${x-w/2} ${y-h}h${w}l${-w*.1} ${h}h${-w*.8}z" fill="#c9a66b" stroke="#3a2417" stroke-width="3"/><path d="M${x-w*.47} ${y-h*.66}h${w*.94}M${x-w*.44} ${y-h*.33}h${w*.88}" stroke="#8a5c34" stroke-width="2.500"/></g>`},gate=me(420,782);
  /* the cake stands on the pillar of the garden wall */
  await out_({say:'',back:()=>gate+fig(palK+'1',770,782),things:()=>[{k:'dish',x:440,y:560,w:110,h:90,name:'My basket, with the cheesecake',art:cake(490,640)}],places:()=>({pal:[670,440,200,340,pal]}),drop:(k,to,ui)=>{ui.done();return true}});if(gone())return;
  road(gate+fig(palK+(W?'3':'2'),770,782)+cake(668,640));A.good(2);
  await okay(`${pal}: “Chag sameach! You carried it over!”`,'','“Chag sameach!”');if(gone())return}
 if(await supper({at:W?'noa':'home',food:['yt_cake']}))return;

 /* two things lost on the way home (lost-property.js; Moadim 6:1, 6:5): the toy comes with me, the money stays where it is.
    Shabbat follows this Yom Tov, so both notices wait for Saturday night */
 const STEPS=`<g fill="#5a4a5a" opacity=".55" pointer-events="none">${[0,1,2,3].map(i=>`<ellipse cx="${786+i*26}" cy="${760+(i%2)*16}" rx="11" ry="5"/>`).join('')}<path d="M888 752l16 16l-16 16" fill="none" stroke="#5a4a5a" stroke-width="6"/></g>`,
  found=(k,c,sub,right,why)=>out_({say:c,sub,back:()=>me(420,782)+(k==='late'?'':STEPS),things:()=>[{k:'it',x:545,y:650,w:160,h:140,name:L_THINGS[k].n,art:lostLying(k,625,735,.85)},{k:'on',x:775,y:700,w:115,h:100,name:'The way home',art:'',tap:ui=>right==='on'?ui.done('on'):oops(ui,why)}],
   places:()=>({me:[345,450,150,330,'My arms']}),drop:(j,to,ui)=>{if(right!=='me')return oops(ui,why);ui.done('me');return true}});
 await next(950);if(gone())return;
 await found('toy','A child’s soft toy is lying on the pavement. On Yom Tov I may carry it, if it isn’t muktzeh.','Muktzeh means things set aside from Shabbat and Yom Tov use, like money.','me','Returning it is a mitzvah. A soft toy isn’t muktzeh, so on Yom Tov it can come with me.');if(gone())return;
 const boardB=(k,f=`.lnd`)=>{lostBoard(k);const s=$('#shul svg'),c=s.querySelector(f),t=c&&c.innerHTML;if(c)c.remove();return[s.innerHTML,t]},BBOX=()=>[110,innerHeight<640?250:140,680,880];
 await next(960);if(gone())return;
 {const[b]=boardB();await byHand({W:900,H:1100,box:[110,innerHeight<640?560:430,680,innerHeight<640?520:640],bg:'#a86f40',say:'I leave the toy somewhere safe at shul.',sub:'The notice can go up when Yom Tov and Shabbat are over.',back:()=>b+`<rect x="-3000" y="1096" width="7000" height="2000" fill="#a86f40"/>`+`<g ${L}><path d="M470 900h260l-14 150h-232z" fill="#c9a66b"/><path d="M470 900h260l-22 -34h-216z" fill="#8a5c34"/></g>`+words(600,990,'Lost property',30),
   things:()=>[{k:'toy',x:170,y:900,w:170,h:150,name:'The soft toy',art:lostLying('toy',255,990,1)}],places:()=>({box:[460,850,280,210,'The lost property box']}),drop:(k,to,ui)=>{A.cloth();ui.done();return true}});if(gone())return}
 await next(975);if(gone())return;
 await found('purse','A purse is lying on the pavement, with money in it.','','on','Money is muktzeh, so on Yom Tov I don’t move it. I come back when Yom Tov and Shabbat are over.');if(gone())return;

 /* ================= 5. the second night: nothing made ready early; light after nightfall (09-05) ================= */
 await next(1000);if(gone())return;
 const waiting=()=>[pt('wine','sh_wine','The wine',240,1040,66),pt('cup','sh_kcup','The Kiddush cup',330,1060,96),pt('bread','ml_two','Two challot',640,1060,180)];
 await hand({say:'Late afternoon. Tomorrow is Yom Tov too. Shall I lay the table, while it’s light?',
  things:()=>[...waiting().map(t=>({...t,tap:ui=>oops(ui,t.k==='bread'?'I don’t get the second day ready on the first. The challot wait for tonight.':'Laying the table now is getting ready for tomorrow. It waits for tonight.')})),{...pt('tea','tea_cup2','My cup of tea. I sit down',455,1185,150),tap:ui=>ui.done()}]});if(gone())return;
 cap('');await sayIt('shehakol');if(gone())return;sipIt();scene(900,1342,table()+waiting().map(t=>t.art).join('')+shade(455,1180,150)+pic('tea_cup5',391,1027,128,153),TBOX);cap('');await pause(900);if(gone())return;
 /* the sky: the sun goes down, the light goes, and I find three stars. Then I light */
 {let n=0,t0=0;const ST=[[195,184],[454,116],[706,169]],seen=new Set(),T=[1055,1085,1120],PIC=['win_sun','win_dusk','win_star'];S.t=T[0];clk();
  /* the same window three times over. One fades into the next, and a tap in the meantime doesn't start the fading again */
  const skyB=()=>{const gone_=rewinding()?9e3:performance.now()-t0;return[-1100,-300,500,1300].map(x=>pic('cs_wood',x,897,801,400,'style="filter:brightness(.72)"')+pic('cs_wood',x,-397,801,400,'style="filter:brightness(.84)"')).join('')+(n&&gone_<2400?pic(PIC[n-1],0,0,900,900):'')+pic(PIC[n],0,0,900,900,n&&gone_<2400?`style="animation:ytfade 2.2s ${-gone_|0}ms both"`:'')},
   glow=i=>{const[x,y]=ST[i],r=seen.has(i)?58:0;return r?pic('star'+i,x-r,y-r,r*2,r*2):''};
  await byHand({W:900,H:900,box:[110,20,680,880],say:'The candles for the second night. When do I light them?',back:skyB,
   things:()=>[...(n<2?[{k:'sky',x:120,y:40,w:660,h:560,name:'The sky. I wait, and watch it',art:'',tap:ui=>{n++;t0=performance.now();S.t=T[n];clk();A.tick();ui.say(n===1?'The sun is down. The sky hasn’t finished.':'It’s dark. I look for three stars.');ui.draw()}}]:ST.map(([x,y],i)=>({k:'star'+i,x:x-60,y:y-60,w:120,h:120,name:'A star',dot:0,still:1,art:glow(i),tap:ui=>{if(seen.has(i))return;seen.add(i);A.tone(700+seen.size*120,.5,.06);if(seen.size===3)ui.say('Three stars. Now it’s the second day, and I light.');ui.draw()}}))),
    {k:'light',x:490,y:620,w:220,h:240,name:'My candles',art:`<g pointer-events="none">${candS(600,848,200,0)}</g>`,tap:ui=>{if(n<2||seen.size<3)return oops(ui,n<2?'The custom is to light after nightfall, so that the first day doesn’t get the second ready.':'Three stars first, and then it’s night.');ui.done()}}]});if(gone())return;S.t=1120;clk()}
 await next(1121);if(gone())return;
 await nerot({c:'I light from the flame that’s been burning since '+(o.borrowed?'this morning':'Wednesday')+'. What first?',first:'bracha',say:'ytNer',night:1,why:{light:'On Yom Tov the bracha comes first, and then I light.',eyes:'On Yom Tov there’s no need to cover my eyes. I say the bracha, and then I light.'}});if(gone())return;
 if(W){o.sheh='';await whenSheh();if(gone())return;if(o.sheh==='light'){await sayIt('ytSheh');if(gone())return}}
 /* now it is the second day, and the table may be laid. Then Kiddush and the meal */
 {const put=new Set(),IT={bread:['Two challot',265,1322,'ml_two',150,450,1125,225],cover:['The challah cover',520,1352],wine:['The wine',600,1296,'sh_wine',44,294,1000,74],cup:['The Kiddush cup',716,1334,'sh_kcup',100,612,1000,118]},
   TRAY=`<path d="M110 1262h680l24 92h-728z" fill="#b98552" ${L}/><path d="M86 1354h728v20h-728z" fill="#8a5c34" ${L}/>`,
   laidT=()=>[...put].filter(k=>k!=='cover').map(k=>k==='bread'&&put.has('cover')?pt(k,'ml_cov','',450,1125,235).art:pt(k,IT[k][3],'',...IT[k].slice(5)).art).join('');
  await next(S.t+5);if(gone())return;
  await hand({say:'Now I lay the table.',back:()=>kidBack(1)()+TRAY+laidT(),
   things:()=>Object.keys(IT).filter(k=>!put.has(k)).map(k=>k==='cover'?dr(k,IT[k][0],IT[k][1],IT[k][2],110,50,`<path d="M-54 -6q-4 -32 18 -36h72q22 4 18 36q-54 12 -108 0z" fill="#fdf8ee" ${L}/><path d="M-44 -14q44 10 88 0" stroke="#4f7ba6" stroke-width="5" fill="none"/><path d="M-50 -2v10M-34 2v10M-16 4v10M0 4v10M16 4v10M34 2v10M50 -2v10" stroke="#3a2417" stroke-width="3"/>`):pt(k,IT[k][3],IT[k][0],...IT[k].slice(1,3),IT[k][4])),places:()=>({tab:[170,900,560,290,'My table']}),
   drop:(k,to,ui)=>{if(k==='cover'&&!put.has('bread')){ui.say('The challot first, and then their cover.');return false}put.add(k);A.cloth();ui.say('');if(put.size===4){ui.busy=1;ui.draw();ui.wait(900).then(()=>ui.done())}return true}},{box:[80,720,740,670]});if(gone())return}
 await sheh();if(gone())return;
 if(await supper({over:kidBack(1)(),bread:'challot',food:['chick','salad'],day:['yt'],yt:'shavuot'}))return;

 /* ================= 6. Friday: cooking for Shabbat (08-01), or the Rabbi's eruv (08-04) ================= */
 await next(600);if(gone())return;
 if(o.eruv){await byHand({W:FW,H:1264,box:FBOX,bg:'#d9ae78',say:'Friday. Shabbat food needs cooking. Is my eruv still there?',back:()=>fridgeB()+food('rice',276,628,1,0)+food('raw',572,628,1,0),things:()=>[{k:'eruv',x:290,y:290,w:270,h:165,name:'My eruv, with its note',art:eruvP(424,392,.9)+NOTE(424,345),tap:ui=>{A.good(2);ui.say('It is. So today I may cook for Shabbat too.');ui.busy=1;ui.wait(2200).then(()=>ui.done())}}]});if(gone())return}
 else{kitchen(TP('cook',385,440,140,180,'The stove')+`<g ${L} pointer-events="none"><rect x="612" y="424" width="38" height="58" rx="7" fill="#2b2f3a"/></g>`+TP('msg',590,410,86,90,'My phone')+TP('go',500,230,190,150,'The window. My Rabbi is walking home'));
  await until('yomtov','Friday. Shabbat food needs cooking, and I never set an eruv aside.','Out of the window I see my Rabbi, on his way home from shul.',[],'go',{cook:'Without an eruv I mustn’t cook on Yom Tov for Shabbat. I ask first.',msg:'It’s Yom Tov, and I don’t use my phone. He’s just outside, so I can ask him in person.'});if(gone())return;
  await next(720);if(gone())return;
  await out_({say:'',back:()=>me(420,782),things:()=>[{k:'rav',x:680,y:440,w:160,h:345,name:'My Rabbi',art:fig('rb_show',760,782),tap:ui=>ui.done()}]});if(gone())return;
  road(me(420,782)+fig('rb_show',760,782));
  await okay('“I set one aside for everyone here, as I do each year. You forgot this once, so you may rely on it.”','“Set your own next time. Forget twice in a row, and you couldn’t.”','“Thank you, Rabbi”');if(gone())return;o.rav=1}
 {const inn=new Set(),IT={meat:['Meat',250,1090,`<path d="M-50 -20q0 -44 50 -44t50 44q-4 20 -50 20t-50 -20z" fill="#b5483a" ${L}/><path d="M-26 -30q24 -16 50 0" stroke="#f0c9b4" stroke-width="8" fill="none" stroke-linecap="round"/>`],spud:['Potatoes',660,1080,VEG.spud[3]],beans:['Beans and barley',250,1188,S_('M-38 -70h76v64q-38 10 -76 0z','#eadfc8')+'<path d="M-36 -54h72v46q-36 10 -72 0z" fill="#8a4a2a"/><g fill="#e8d2a0"><circle cx="-18" cy="-36" r="6"/><circle cx="6" cy="-26" r="6"/><circle cx="20" cy="-42" r="6"/><circle cx="-8" cy="-16" r="6"/></g>'+S_('M-42 -86h84v18h-84z','#a9733f')]};
  await next(735);if(gone())return;
  await onTop({say:'A Shabbat stew.',back:()=>'',things:()=>[{k:'pot',x:360,y:900,w:200,h:150,name:'My pot',dot:inn.size===4?1:0,still:1,art:shade(455,1040,190)+potS(455,960,inn.has('water')?'yt_stew':'yt_pot0','',0)+[...inn].filter(k=>k!=='water'&&!inn.has('water')).map((k,i)=>`<circle cx="${425+i*30}" cy="${955+i%2*20}" r="14" fill="${{meat:'#b5483a',spud:'#e9c87e',beans:'#8a4a2a'}[k]}" stroke="#3a2417" stroke-width="2"/>`).join(''),tap:ui=>inn.size<4?oops(ui,'It isn’t all in yet.'):ui.done()},
    ...Object.entries(IT).filter(([k])=>!inn.has(k)).map(([k,[n,x,y,a]])=>dr(k,n,x,y,100,80,a)),...(inn.has('water')?[]:[pt('water','jug','A jug of water',468,1196,190)]),
    {...pt('late','bk6_0','My book. The stew can wait',680,1188,100),art:shade(680,1188,90)+`<g transform="translate(680 1188)" pointer-events="none">${S_('M-46 -30h88q8 14 0 28h-88q-10 -14 0 -28z','#2c4a7c')}<path d="M-40 -24h80M-40 -10h80" stroke="#fdf6e6" stroke-width="5"/><path d="M-28 -32q28 -14 56 0" fill="none" stroke="#3a2417" stroke-width="4"/><circle cx="-16" cy="-40" r="12" fill="#cfe6ee99" ${L}/><circle cx="18" cy="-40" r="12" fill="#cfe6ee99" ${L}/></g>`,tap:ui=>oops(ui,'The stew first. It has to be cooked while it could still be eaten today, so I don’t leave it to the last minute.')}],
   places:()=>({pot:[345,850,225,200,'My pot']}),drop:(k,to,ui)=>{inn.add(k);k==='water'?A.glug():A.noise(420,.14,.12,0,.8);ui.say(inn.size===4?'I lift the pot onto the big ring.':'');return true}});if(gone())return;
  await carry({c:'I turn on the gas, and take a light to it.',base:lit=>stove({a:lit.has('a')?1:0},onR('a','Stew',lit.has('a')))+matchT('mb',340,1186).art,src:SRC(),bk:top_,tg:{a:[RING.a[0],RING.a[1]+84,'The big ring']},no:{match:[340,1190,110,96,'The matches','No new fire on Yom Tov. I take it from the flame that’s burning.']},at:[560,1100]});if(gone())return}
 /* before Shabbat the flame is covered, so that a pot may stay on it: Peninei Halacha, Shabbat 10:16. A metal sheet over the burners, and best over the knobs too */
 await next(LIGHT-22);if(gone())return;
 {let off=0,sheet=0;const SH=(x,y,w,h)=>`<g ${L} pointer-events="none"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#dfe4ea"/><path d="M${x+12} ${y+h-12}h${w-24}" stroke="#aab2bd" stroke-width="5"/><path d="M${x+30} ${y+h*.22}h${w*.34}M${x+w*.5} ${y+h*.42}h${w*.38}" stroke="#fff" stroke-width="7"/></g>`,BD=`<rect x="556" y="1092" width="200" height="158" rx="16" fill="#b98552" ${L}/>`;
  await onTop({say:'The stew stays on the fire until Shabbat lunch. First the flame has to be covered, with a metal sheet.',sub:'Then nobody turns the fire up on Shabbat. It’s best to cover the knobs too. Peninei Halacha, Shabbat 10:16',
   back:()=>stove({a:1,bare:1})+(sheet?SH(288,826,442,262):'')+BD,
   things:()=>[sheet?0:{k:'sheet',x:160,y:1120,w:380,h:110,name:'The metal sheet',art:shade(350,1236,390)+SH(160,1116,380,116)},
    {k:'pot',...(off?{x:580,y:1090,w:160,h:150,art:potS(657,1170,'yt_stew','Stew',1)}:{x:315,y:845,w:170,h:146,art:onR('a','Stew',1)}),name:'The pot of stew'},
    ...(sheet?[]:['a','b'].map(k=>({k:'off_'+k,x:KN[k]-50,y:1000,w:100,h:86,name:'A knob',art:'',dot:0,still:1,tap:ui=>oops(ui,'Turning it off puts the fire out, and it’s still Yom Tov. The sheet covers it.')})))],
   places:k=>k==='pot'&&!off?{board:[556,1092,200,150,'The board']}:{ring:[310,836,190,170,'The big ring']},
   drop:(k,to,ui)=>{if(k==='sheet'){if(!off)return oops(ui,'The sheet goes under the pot. I lift the pot off first.');sheet=1;A.click()}
    else if(!off)off=1;else{if(!sheet)return oops(ui,'The flame is still open. The sheet goes on first, and then the pot.');off=0;ui.busy=1}
    A.noise(420,.14,.12,0,.8);ui.say(ui.busy?'The flame and the knobs are covered, and the stew is back on the heat.':'');if(ui.busy){ui.draw();ui.wait(1900).then(()=>ui.done())}return true}});if(gone())return}
 /* Shabbat candles, from the flame. Ashkenazi women light first (02-02); Sam: Daniel says the bracha first */
 await next(LIGHT-8);if(gone())return;
 await nerot({c:W?'Shabbat candles, lit from the flame. It’s not like the Yom Tov ones. What do I do first?':'Shabbat candles, lit from the flame. I say the bracha, and then light.',first:W?'light':'bracha',say:'nerot',why:{bracha:'On Shabbat, saying the bracha is how I take Shabbat on. So I light first, and then say it.',light:'I say the bracha, and then I light.',eyes:W?'First I light. Then I cover my eyes and say the bracha.':'I say the bracha, and then I light.'}});if(gone())return;
 scene(900,1342,table()+two(LIT)+stand()+NIGHT,TBOX);A.good(4);await okay('Shabbat has come in, straight out of Yom Tov.','','“Shabbat shalom”');if(gone())return;

 /* ================= 7. Shabbat lunch, and Havdalah (08-02, 02-11) ================= */
 await next(780);if(gone())return;
 await byHand({W:1200,H:800,box:deepBox([330,225,550,545],800),bg:'#e9d9bd',say:`${pal} has come for Shabbat lunch.`,back:()=>roomPic('living','')+fig(shabMe(),455,744,tallAt('living',shabMe(),455,744,1)),things:()=>[{k:'pal',x:680,y:320,w:170,h:430,name:pal,art:fig(palK+'1',760,744,tallAt('living',palK+'1',760,744,1)),tap:ui=>{A.good(1);ui.say(`${pal}: “Shabbat shalom!”`);ui.busy=1;ui.wait(1500).then(()=>ui.done())}}]});if(gone())return;
 {const put=new Set();await hand({say:o.eruv?'I bring out the stew, and then the food from my eruv.':'I bring out the stew.',sub:o.eruv?'Many eat it on Shabbat: it has done one mitzvah, and now it helps another.':'Next time my own eruv will be on the table too.',
   back:()=>`<path d="M170 1266h560l24 84h-608z" fill="#b98552" ${L}/><path d="M146 1350h608v20h-608z" fill="#8a5c34" ${L}/>`,
   things:()=>[dr('stew','The stew',...(put.has('stew')?[330,1120]:[290,1330]),150,110,potS(0,-66,'yt_stew','Stew',1),put.has('stew')?{dot:0,still:1,tap:()=>{}}:{}),...(o.eruv?[{k:'eruv',...(p=>({x:p[0]-120,y:p[1]-60,w:240,h:120,art:eruvP(...p,put.has('eruv')?.7:.8)}))(put.has('eruv')?[590,1080]:[580,1284]),name:'The food from my eruv',...(put.has('eruv')?{dot:0,still:1,tap:()=>{}}:{})}]:[])],
   places:()=>({tab:[170,900,560,290,'My table']}),drop:(k,to,ui)=>{put.add(k);A.cloth();if(put.size===(o.eruv?2:1)){ui.busy=1;ui.draw();ui.wait(1100).then(()=>ui.done())}return true}},{box:[140,760,620,620]});if(gone())return}
 /* Shabbat lunch: Kiddush by day, the two challot, the stew, and Retzei in bentshing. The bowl of soup stands in for the stew */
 await kid('kidday','',0);if(gone())return;MFOOD.yt_stew=['ml_soup',165,'The stew'];
 if(await supper({bread:'challot',food:['yt_stew'],day:['shab'],men:W?0:1}))return;
 /* Havdalah, from the same drawer as every Saturday night (shabbat-day.js) */
 await next(1140);if(gone())return;
 {const N={cup:'The cup',wine:'The wine',candle:'The Havdalah candle',match:'The matches',stick:'A Shabbat candlestick',clove:'Cloves',cinn:'A cinnamon stick',box:'The spice box',mint:'Mint'},CELL={cup:[134,446],wine:[216,446],candle:[298,446],match:[380,446],stick:[462,446],clove:[160,536],cinn:[250,536],box:[340,536],mint:[430,536]},SP=['clove','cinn','box','mint'],onT=new Set(),
   at=k=>({cup:90,wine:190,candle:300,match:405}[k]||505),HB=deepBox([20,80,560,620],642),bk=`<rect x="-3000" y="-3000" width="7000" height="3200" fill="#f6ead2"/><rect x="-3000" y="200" width="7000" height="4000" fill="#9a6a42"/>${pic('hv_board',0,0,600,642.5)}<g transform="matrix(1 0 0 -1 0 1284)">${pic('hv_board',0,0,600,642.5)}</g>`,foot=k=>k==='candle'&&onT.has(k)?'<ellipse cx="300" cy="266" rx="27" ry="6.500" fill="#c9ced6" stroke="#6b7078" stroke-width="2"/>':'';
  q=await byHand({W:600,H:720,box:HB,bg:'#9a6a42',say:'Shabbat is out. Tonight’s Havdalah is the one for any Saturday night. What do I need?',back:()=>bk+pic('hv_drawer',10,335,580,352.8),
   things:()=>Object.keys(CELL).map(k=>onT.has(k)?{k,x:at(k)-46,y:140,w:92,h:136,name:N[k],dot:0,still:1,tap:()=>{},art:foot(k)+sdHv(k,at(k),268)}:{k,x:CELL[k][0]-41,y:CELL[k][1]-70,w:82,h:88,name:N[k],dot:0,art:sdHv(k,CELL[k][0],CELL[k][1],{s:Math.min(66/sdHvP[k][2],76/sdHvP[k][1]),rot:{wine:24,candle:-22,stick:18}[k]||.01})}),
   places:()=>({top:[30,120,540,165,'The table']}),
   drop:(k,to,ui)=>{if(k==='stick')return oops(ui,'One wick is one small flame. Havdalah wants a torch, with at least two wicks. The plaited candle has them.');if(SP.includes(k)&&[...onT].some(j=>SP.includes(j))){ui.say('One kind is enough.');return false}onT.add(k);ui.say('');if(onT.size===5){ui.busy=1;ui.draw();ui.wait(700).then(()=>ui.done([...onT].find(j=>SP.includes(j))))}return true}});if(gone())return;
  ['cup','wine','candle','match',q].forEach(k=>onT.add(k));const sp=q,f={full:0,lit:0};
  const shelf=()=>{scene(600,720,bk+pic('hv_front',80,350,440,97.2)+(f.lit?glow(300,118,90):'')+[...onT].map(k=>foot(k)+sdHv(k,at(k),268,f)+TP(k,at(k)-48,140,96,140,N[k])).join(''),[20,40,560,420])};
  for(const[ok_,c,hint]of[['wine','I fill the cup.','First the wine.'],['match','I light the candle.','The candle is lit before I begin.'],['cup','','The wine comes first, as it does at Kiddush.'],[sp,'','After the wine come the spices.'],['candle','','After the spices comes the flame.'],['cup','','Hamavdil comes last, over the cup.']]){
   shelf();await tapFor('yomtov',c,'',[ok_],{x:hint});if(gone())return;
   if(ok_==='wine'){f.full=1;A.glug()}else if(ok_==='match'){f.lit=1;A.noise(2600,.2,.1,0,.7)}else{shelf();cap('');const i=o.hv||0;o.hv=i+1;await sayIt('hav'+i);if(gone())return}}
  f.full=0;shelf()}
 A.good(4);await okay('“Shavua tov.” A good week.','After a Yom Tov that ends on a weekday, Havdalah is shorter: the wine and Hamavdil, with no spices or flame.','Shavua tov');if(gone())return;

 /* ================= 8. back for the purse, and both notices go up ================= */
 await next(1160);if(gone())return;
 await out_({say:'Shabbat is over, and the purse is still there.',back:()=>me(420,782)+NIGHT,things:()=>[{k:'it',x:545,y:650,w:160,h:140,name:L_THINGS.purse.n,art:lostLying('purse',625,735,.85)}],places:()=>({me:[345,450,150,330,'My arms']}),drop:(j,to,ui)=>{A.cloth();ui.done();return true}});if(gone())return;
 await next(1170);if(gone())return;
 {const up=new Set(),small=innerHeight<640,cards={toy:boardB('toy')[1],purse:boardB('purse')[1]},[b]=boardB(),dy=small?210:70,K=['toy','purse'],
   /* the card as the board draws it stands at 450,645; here it is half the size, and the two hang side by side */
   card=(k,x,y)=>`<g transform="translate(${x-450*.52} ${y-645*.52}) scale(.52)" pointer-events="none">${cards[k]}</g>`;
  await byHand({W:900,H:1180,box:[150,small?330:190,600,small?810:950],bg:'#a86f40',say:'I write what I found, and my number. Now both notices can go up.',back:()=>b+`<rect x="-3000" y="1096" width="7000" height="2000" fill="#a86f40"/><path d="M170 ${dy+1000}h560v40h-560z" fill="#8a5a30" ${L}/>`,
   things:()=>K.map((k,i)=>up.has(k)?{k,x:220+i*240,y:dy+560,w:220,h:200,name:'Pinned up',dot:0,still:1,tap:()=>{},art:card(k,330+i*240,dy+650)}:{k,x:220+i*240,y:dy+900-20,w:220,h:200,name:'My notice: '+L_THINGS[k].n,art:card(k,330+i*240,dy+905)}),
   places:()=>({board:[205,dy+440,490,420,'The board']}),
   drop:(k,to,ui)=>{up.add(k);A.tick();if(up.size===2){A.good(3);ui.say('Now their owners can find me.');ui.busy=1;ui.draw();ui.wait(2000).then(()=>ui.done())}else ui.say('');return true}});if(gone())return}

 yearEnd('Yom Tov at home',[o.eruv?'I set my eruv before Yom Tov.':'I forgot my eruv, and asked the Rabbi.',
  o.borrowed?'I borrowed a flame from next door.':'I cooked from a flame I left burning.',
  'Two days of Yom Tov, and then Shabbat.'],'Cook for Yom Tov again',()=>openYear(S.who,'yomtov'))})()}
