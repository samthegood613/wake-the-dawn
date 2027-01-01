/* ===== SUKKOT, part one: building the sukkah, choosing an etrog, the first night, and the lulav in shul =====
   Sam's brief: "you choose where to build your sukkah, how do you design the sukkah, so you actually have to learn the laws of sukkah to make sure
   that you build it correctly … ask the rabbi with photos … you go to the Judaica store to buy an etrog … Rachel doesn't buy her own, but she has
   the option of taking someone else's". His rule: do, then show, then tell, and what I choose comes back later.
   Rebuilt on 1 January 2027, so that I do it and don't read it (team/play-not-read.md): I carry the walls and the branches, hang things up, pick up the etrogim,
   bind the lulav, turn it round in my hands and wave it, and say Leishev over my bread.
   The yard, the sukkah, the etrogim and the lulav are Painter's, cut into layers by tools/prep_sukkot_yard.py. The table in the yard at night is still drawn.
   The counter of the shop is Painter's sukkot-shop.png, with its boxes emptied (tools/prep_play5.py).
   Halachah: only what is in team/sources/sukkot.md (Peninei Halacha, Sukkot). Showing the Rabbi a photo is Sam's idea for the game, not a rule.
   The first night's Kiddush and meal are played: kiddushAt() (rosh-hashanah.js) and then the shared meal (meal.js), at a table seen from my seat.
   On Yom Tov Leishev is added to Kiddush (Festivals 2:5), so it isn't said again after Hamotzi. Bentshing has Ya'aleh veYavo (Berakhot 4:7) */
YEAR.suk={n:'Sukkot',s:'A sukkah, an etrog, the first night and the lulav',b:'Shulchan Aruch',src:'Orach Chaim 625 to 669',c:'#4f6b3a',own:1,p:[],go:sukkot};
Object.assign(SAY,{
 leishev:{n:'The bracha for the sukkah',he:'לישב בסוכה',en:'When I eat in it',ph:[B1,K1,['לֵישֵׁב בַּסֻּכָּה','leishev basukkah','to dwell in the sukkah.']]},
 lulav:{n:'The bracha on the lulav',he:'נטילת לולב',en:'Standing, before I wave',ph:[B1,K1,['עַל נְטִילַת לוּלָב','al netilat lulav','concerning the taking of the lulav.']]}});
Object.assign(PAGES,{leishev:[2,1],lulav:[2,1],lulav1:[2,1,2]});
/* the first day has Shehecheyanu straight after */
SAY.lulav1={...SAY.lulav,ph:[...SAY.lulav.ph,...SHH]};
THUMB.suk=()=>`<img src="${IMG.yd}" alt="" style="object-position:60% 40%"><svg viewBox="-330 -520 660 580">${sukArt({walls:'three',mat:'wood',thick:7,sech:new Set(['palm'])})}</svg>`;

/* ----- the sukkah, in Painter's layers. Everything is measured on his frame, 660 by 510, which stands with the middle of its open front at (0,0) ----- */
const SUK_AT={sr_w:[429,88],sr_c:[429,88],sr_s:[427,113],sr_l:[427,113],sd_w:[60,88],sd_c:[60,87],sd_s:[60,87],sd_l:[60,87],sl_1:[151,48],sl_2:[46,48],sl_3:[44,38],sl_4:[18,18]};
const sukP=(k,x,y,z=1)=>{const a=SUK_AT[k]||[0,0];return pic(k,x??a[0],y??a[1],META[k][0]*z,META[k][1]*z)};
/* the poles lie from side to side, on the two side beams: the first number is how far back, the second how high in the pile */
const POLES=[[.42,0],[.8,0],[.2,0],[.6,0],[0,5],[.95,1],[.32,3],[.52,3]];
const pole=([d,up])=>{const a=[46+138*d,101+40*d-up],b=[428+102*d,64+52*d-up],t=(19-7*d)/22;return`<image href="${IMG.s_pole}" width="300" height="22" preserveAspectRatio="none" transform="matrix(${(b[0]-a[0])/300} ${(b[1]-a[1])/300} 0 ${t} ${a[0]} ${a[1]-7})"/>`};
/* the branches: Painter's four thicknesses, and one more branch laid on for the steps between them */
const leaves=t=>{const more=`<g transform="translate(74 50) scale(.9)">${sukP('sl_1')}</g>`,left=`<g transform="translate(-84 14)">${sukP('sl_1')}</g>`;return['',sukP('sl_1'),sukP('sl_1')+more,sukP('sl_2'),sukP('sl_3'),sukP('sl_3')+more,more+sukP('sl_3')+left,sukP('sl_4'),`<g transform="translate(6 -15)">${sukP('sl_4')}</g>`+sukP('sl_4')][t]};
function sukArt(o,x={}){const n=o.walls,k=!n||o.mat==='canvas'&&!o.tied?'0':{wood:'w',sheet:'s',canvas:o.tied==='top'?'l':'c'}[o.mat]||'0',loose=k==='s'||k==='l',D=o.deco||new Set,kinds=o.sech||new Set,t=o.thick||0,palm=kinds.has('palm')||!kinds.has('bamboo'),
  np=kinds.has('bamboo')?palm?t>>1:t:0,base=sukP('sf_'+k,0,0),tilt=i=>`<g transform="translate(66 120) rotate(-6)">${i}</g>`;
 let s=`<path d="M-190 -2L190 14L300 -58L-40 -70Z" fill="#14260f" stroke="#14260f" stroke-width="22" stroke-linejoin="round" opacity=".28"/>${x.night?'<filter id="sukn" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix values=".94 0 0 0 0 0 .76 0 0 0 0 0 .54 0 0 0 0 0 1 0"/></filter>':''}<g transform="translate(-229 -487)"${x.night?' filter="url(#sukn)"':''}>`+base;
 if(k!=='0'&&n!=='two'){const r='sr_'+k;s+=n==='bit'?loose?`<g transform="translate(290 0) scale(.43 1)">${sukP(r)}</g>`:`<svg x="468" y="0" width="76" height="510" viewBox="468 0 76 510">${sukP(r)}</svg>`:sukP(r)}
 if(x.night)s+=`<path d="M66 100L393 70V470L66 455Z" fill="#ffc75e" opacity=".22"/>`;
 /* what stands and hangs inside, close under the roof */
 if(x.table)s+=`<path d="M128 372V442M336 372V446" stroke="#5a3418" stroke-width="10" stroke-linecap="round"/><path d="M118 352L346 348L362 366V402Q300 412 236 405Q160 413 104 404V368Z" fill="#f4ead2" stroke="#6b4a2a" stroke-width="2.5" stroke-linejoin="round"/><path d="M104 368L362 366M150 372Q146 390 150 408M236 370Q232 388 236 405M306 369Q312 390 308 407" fill="none" stroke="#cdbb95" stroke-width="2.5"/>`+pic('ml_cov',142,312,90,55)+pic('sh_kcup',262,318,44,44);
 const door=n==='four'&&k!=='0',hang=(q,x0,y0,w,h)=>D.has(q)?pic('sm_'+q,x0,y0,w,h,'preserveAspectRatio="none"'):'';
 /* with a front wall, what shows is what hangs in the doorway */
 if(D.size)s+=tilt(door?hang('pics',88,34,80,46)+hang('fruit',158,34,70,50)+hang('chain',92,-2,134,50)+hang('lights',90,2,138,38)
  :hang('pics',D.has('fruit')?4:96,38,148,78)+hang('fruit',D.has('pics')?172:92,36,136,86)+hang('chain',2,-2,150,70)+hang('chain',176,-2,150,70)+hang('lights',0,2,165,48)+hang('lights',165,2,165,48)
  +(x.night&&D.has('lights')?`<ellipse cx="165" cy="26" rx="175" ry="34" fill="#ffd96a" opacity=".2"/>`:''));
 /* the apple hangs on its string from a roof pole, with its stalk, a leaf and the light on one side */
 if(x.apple)s+=`<path d="M252 70V198" stroke="#3a2417" stroke-width="5"/><path d="M252 70V198" stroke="#f4ead2" stroke-width="2.6"/><g transform="translate(38 77) scale(.85)"><path d="M252 153Q249 144 252 139Q255 136 255 142" fill="none" stroke="#5a3418" stroke-width="4" stroke-linecap="round"/><path d="M254 149Q261 138 273 142Q267 153 254 149Z" fill="#6f9a3e" stroke="#35511f" stroke-width="2"/><path d="M252 154Q262 147 270 153Q278 162 271 176Q263 189 252 184Q241 189 233 176Q226 162 234 153Q242 147 252 154Z" fill="#d2402f" stroke="#4a1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M262 183Q276 172 270 156Q266 174 252 181Z" fill="#8f2418" opacity=".55"/><path d="M245 155Q252 160 259 155" fill="none" stroke="#7a2015" stroke-width="2"/><path d="M236 170Q233 161 240 157" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/></g>`;
 s+=POLES.slice(0,np).filter(p=>p[0]).sort((a,b)=>b[0]-a[0]).map(pole).join('');
 /* the front posts and their beam stand before all that */
 if(n==='four'&&k!=='0')s+=sukP('sd_'+k);
 s+=`<clipPath id="sukf"><path d="M20 76H68V90L390 50V40H434V510H388V86L68 126V500H20Z"/></clipPath><g clip-path="url(#sukf)">${base}</g>`;
 if(np>4)s+=pole(POLES[4]);
 if(palm)s+=leaves(t);
 return s+'</g>'+(x.people||'')}

/* ----- the back yard, 1370 by 2064: Painter's yard, with the sky carried on up and the lawn carried on towards me. The washing line stands on two posts ----- */
const SPOTS={tree:[1068,1112,'under the tree','Under the tree',.8],roof:[424,1168,'under the roof’s edge','Under the roof’s edge',1.3],wall:[800,1030,'beside the tall wall','Beside the tall wall',.55],line:[488,1070,'under the washing line','Under the washing line',.62],lawn:[758,1262,'on the open lawn','On the open lawn',1.06]};
function washLine(n){const k=n?'yln':'yld',p=(x,f)=>`<svg x="${x}" y="712" width="30" height="362" viewBox="266 0 26 224" preserveAspectRatio="none">${pic(k,0,0,292,224)}</svg>`;
 return p(296)+p(666)+`<path d="M312 740Q430 824 560 806Q626 796 680 752" fill="none" stroke="#4a2c14" stroke-width="7" opacity=".55"/><svg x="308" y="712" width="368" height="130" viewBox="38 26 234 82" preserveAspectRatio="none">${pic(k,0,0,292,224)}</svg>`}
function yardArt(o,x={}){const at=SPOTS[o.spot],on=at&&(o.walls||o.pile||o.frame),n=!!x.night,bad=o.spot==='tree'||o.spot==='roof',
  suk=on?`<g transform="translate(${at[0]} ${at[1]}) scale(${at[4]})">${sukArt(o,x)}</g>`:'';
 return`<rect x="0" y="-1500" width="1370" height="1502" fill="${n?'#020a3a':'#6f9ddf'}"/>${pic(n?'yn':'yd',0,0,1370,2064)}<g transform="translate(0 4126) scale(1 -1)">${pic(n?'yn':'yd',0,0,1370,2064)}</g>`
  +(o.spot==='wall'?suk:'')+(bad||o.spot==='lawn'?washLine(n)+suk:o.spot==='line'?suk+washLine(n):washLine(n))
  +(on&&bad?o.spot==='tree'?pic('ytr',870,420,...META.ytr):pic('yrf',-3,420,...META.yrf):'')}

/* ----- an etrog, about its own middle, 150 high ----- */
const ETR={broken:1,never:1,scab:1,spot:1,small:.52,fine:1};
const etrog=(k,x,y,z=1,flip)=>{const[w,h]=META['et_'+k],H=150*h/498*(k==='small'?498/251:1),W=H*w/h;return`<g transform="translate(${x} ${y}) scale(${z*ETR[k]})"><ellipse cx="4" cy="${75-3}" rx="46" ry="9" fill="#3a2417" opacity=".3"/><g${flip?' transform="rotate(180)"':''}>${pic('et_'+k,-W/2,75-H,W,H)}</g></g>`};
const ESEE={broken:'The woody tip at the top has snapped right off. There’s only a rough stump.',never:'No woody tip at all, and no break either. The top is smooth, as if it simply grew that way.',scab:'A brown, scabbed mark, low down on one side. The rest is clean.',spot:'A dark spot up on the sloping top. I saw it as soon as I picked it up.',small:'A neat little thing. I hold an egg beside it, and the egg is bigger.',fine:'Fresh, clean and well shaped, with its tip standing up.'},
 EBAD={broken:'“Not that one, my dear. When the woody tip has gone completely, it isn’t kosher.”',spot:'“Not that one. A dark stain on the sloping top, that shows at a glance, spoils it.”',small:'“Not that one. An etrog has to be at least as big as an egg.”'},
 ENAME={never:'the one that grew without a tip',scab:'the one with the brown mark',fine:'the clean, well-shaped one'};

/* ----- my two hands with the lulav and the etrog, 512 by 728. lv_1 to lv_6 are forward, right, towards me, left, up and down; the etrog's tip is its own piece,
   because the one I bought may have grown without it. [x, y, turn, size] of the tip, and of the brown mark ----- */
const LVT={1:[259,256,0,.8],2:[330,273,2,.9],3:[225,281,0,1],4:[159,261,0,1],5:[233,189,0,.9],6:[210,317,0,.9]},LVS={1:[246,322,.6],2:[306,366,.75],3:[203,386,.85],4:[140,360,.75],5:[222,262,.65],6:[200,390,.7]};
const held=(i,mine)=>{const[a,b,d,z]=LVT[i],[e,f,q]=LVS[i];return pic('lv_'+i,-130,0,...META.lv_1)+(mine==='never'?'':`<g transform="translate(${a} ${b}) rotate(${d}) scale(${z})">${pic('lv_tip',-9,-20,19,25)}</g>`)+(mine==='scab'?pic('lv_scab',e-20*q,f-24*q,40*q,47*q):'')};
/* before the bracha they are apart: the etrog in its own hand, and the bound lulav in the other */
const heldEtrog=(mine,flip)=>{const[w,h]=META['et_'+mine],H=150*h/446;return pic('lv_l',-130,0,...META.lv_1)+`<g transform="translate(209 358)${flip?' rotate(180)':''} scale(.9 1)">${pic('et_'+mine,-H*w/h/2,75-H,H*w/h,H)}</g>`};

/* a table from my own seat, in a place the shared meal has no painting of. inner is the place, 900 by 1350, in lines; guest is who sits across from me.
   It becomes a picture, and a place meal() knows by the name at. This should move into meal.js, and the pictures should be painted */
const SEAT64={},pic64=async u=>SEAT64[u]??=await new Promise(f=>fetch(u).then(r=>r.blob()).then(b=>{const r=new FileReader;r.onload=()=>f(r.result);r.onerror=()=>f('');r.readAsDataURL(b)}).catch(()=>f('')));
/* a picture made of pictures has to carry them inside it */
const inside64=async s=>{for(const u of new Set([...s.matchAll(/href="(blob:[^"]+)"/g)].map(m=>m[1])))s=s.split(u).join(await pic64(u));return s};
async function seatTable(at,inner,guest,gy=690,gH=520){
 inner=await inside64(inner);const g=guest&&await pic64(IMG[guest]),[gw,gh]=guest?META[guest]:[1,1],k='seat_'+at,
  svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1350" width="900" height="1350">${inner}${g?`<image href="${g}" x="${450-gH*gw/gh/2}" y="${gy}" width="${gH*gw/gh}" height="${gH}"/>`:''}<path d="M-20 900H920V1350H-20z" fill="#fbf6e8"/><path d="M-20 900H920" stroke="#8a7750" stroke-width="5"/><path d="M-20 1215H920V1350H-20z" fill="#e9dfc6"/><path d="M-20 1215H920" stroke="#cbbf9f" stroke-width="3"/></svg>`;
 if(IMG[k])URL.revokeObjectURL(IMG[k]);IMG[k]=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));META[k]=[900,1350];MTAB[at]=[k,[[450,1125],[316,1000],[584,1000],[288,1135],[618,1125]],MTAB.home[2],1]}
/* my sukkah from inside, at night, 900 by 1350: the sky, the sechach I laid, the wall I chose and what I hung. The table covers it from 900 down */
function sukInside(o){const D=o.deco||new Set,K=o.sech||new Set,cv=o.mat==='canvas',palm=K.has('palm')||!K.has('bamboo'),
  part=(k,x,y,w,h,a,b,c,d)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a} ${b} ${c} ${d}" preserveAspectRatio="none">${sukP(k,0,0)}</svg>`;
 let s=`<rect width="900" height="1350" fill="#0b1240"/>${[[90,60],[230,130],[380,40],[520,110],[660,70],[840,140],[160,330],[470,300],[760,360],[60,440],[330,420],[610,450],[850,430]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4.5" fill="#fff6d6"/>`).join('')}`;
 for(let i=0;i<3;i++)s+=cv?part('sf_c',i*300-2,650,304,300,i%2?216:212,148,i%2?164:160,210):part('sf_w',i*300-2,650,304,300,206,140,92,170);
 s+=`<rect y="650" width="900" height="300" fill="#ffb84e" opacity=".13"/>`;
 if(K.has('bamboo'))for(let i=0;i<(palm?3:7);i++)s+=`<g transform="translate(${-30+i%2*24} ${648-i*(palm?34:17)}) rotate(${i%2?.7:-.6})">${pic('s_pole',0,-26,480,30,'preserveAspectRatio="none"')+pic('s_pole',436,-26,514,30,'preserveAspectRatio="none"')}</g>`;
 if(palm)s+=pic('sl_4',-60,500,760,188,'preserveAspectRatio="none"')+`<g transform="translate(960 0) scale(-1 1)">${pic('sl_4',-60,512,760,176,'preserveAspectRatio="none"')}</g>`+part('sl_3',-20,572,500,96,0,0,330,111)+part('sl_3',430,576,500,92,0,0,330,111);
 if(D.has('pics'))s+=pic('sm_pics',30,690,220,117)+(D.has('fruit')?'':pic('sm_pics',650,690,220,117));
 if(D.has('fruit'))s+=pic('sm_fruit',650,682,220,140)+(D.has('pics')?'':pic('sm_fruit',30,682,220,140));
 if(D.has('chain'))s+=[0,300,600].map(a=>pic('sm_chain',a,648,300,92,'preserveAspectRatio="none"')).join('');
 if(D.has('lights'))s+=[0,300,600].map(a=>pic('sm_lights',a,654,300,92,'preserveAspectRatio="none"')+`<ellipse cx="${a+150}" cy="706" rx="160" ry="60" fill="#ffd96a" opacity=".12"/>`).join('');
 return s}

/* a sprig of hadas: three leaves from one point, all the way up. And an aravah: long thin leaves and a red stem. Drawn here, 260 high, x and y at the cut end */
const hadasS=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="#2f4a1f" stroke-width="2" stroke-linejoin="round"><path d="M0 0V-236" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/>${[...Array(9)].map((_,i)=>`<g transform="translate(0 ${-44-i*23})"><path d="M0 0Q-26 -4 -30 -28Q-8 -24 0 0z" fill="#3f7a35"/><path d="M0 0Q26 -4 30 -28Q8 -24 0 0z" fill="#4c8a3f"/><path d="M0 0Q-9 -18 0 -36Q9 -18 0 0z" fill="#5c9a4a"/></g>`).join('')}</g>`,
 aravahS=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="#4a5f2a" stroke-width="2" stroke-linejoin="round"><path d="M0 0V-226" stroke="#a04a38" stroke-width="6" stroke-linecap="round"/>${[...Array(8)].map((_,i)=>`<path transform="translate(0 ${-40-i*24}) rotate(${i%2?-28:28})" d="M0 0Q-9 -30 0 -66Q9 -30 0 0z" fill="${i%2?'#9dbb62':'#8aac52'}"/>`).join('')}</g>`,
 palmS=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="#4f6328" stroke-linejoin="round"><path d="M-15 0L-22 -250Q-16 -400 0 -478Q16 -400 22 -250L15 0z" fill="#b6c766" stroke-width="4"/><path d="M0 0V-470" stroke-width="5"/><path d="M-9 -6L-12 -250Q-9 -360 -3 -440M9 -6L12 -250Q9 -360 3 -440" stroke="#8aa04a" stroke-width="3" fill="none"/></g>`;

function sukkot(){const my=++run,gone=()=>my!==run;(async()=>{const o={deco:new Set,sech:new Set,thick:0},W=S.who==='w',pal=W?'Noa':'Ezra',she=W?'she':'he';let q;
 const pause=ms=>wait(rewinding()?0:ms),
  next=async(t,fn)=>{$('#fade').style.opacity=1;await pause(600);if(gone())return;if(t)S.t=t;$('#panel').innerHTML='';cap('');fn&&fn();$('#clk').textContent=clock();$('#fade').style.opacity=0;await pause(250)},
  say=(c,s)=>{cap(c,s||'');shulFit()},oops=(ui,c,s)=>{helped('suk');ui.say(c,s||'',1)},
  who=(k,x,y,H)=>{const[w,h]=META[k];return pic(k,x-H*w/h/2,y-H,H*w/h,H)},
  at=()=>SPOTS[o.spot],
  /* the yard close up, round the sukkah. Everything in it is measured in the sukkah's own size: 0,0 is the middle of its open front */
  near=(x,y,w,h)=>{const[a,b,,,z]=at();return[a+x*z,b+y*z,w*z,h*z]},
  inYard=s=>{const[a,b,,,z]=at();return`<g transform="translate(${a} ${b}) scale(${z})">${s}</g>`},
  BOX=[-330,-545,660,890],
  lie=(k,x,y,w=150)=>{const h=w*META['sm_'+k][1]/META['sm_'+k][0];return`<ellipse cx="${x}" cy="${y-4}" rx="${w*.53}" ry="13" fill="#14260f" opacity=".4"/>${pic('sm_'+k,x-w/2,y-h,w,h)}`},
  /* one thing lying on the grass: k, its middle and its foot, and what it's called */
  thing=(k,name,x,y,art,w=150,h=110)=>{const[a,b,c,d]=near(x-w/2,y-h,w,h);return{k,x:a,y:b,w:c,h:d,art:inYard(art),name}},
  stage=opt=>byHand({W:700*at()[4],H:900*at()[4],box:near(...BOX),back:()=>yardArt(o,o.seen||{}),...opt});

 /* ---- where: under the open sky ---- */
 S.t=600;S.L=S.Ls=1;NO=0;
 const mark=()=>$$('#shul .tp circle').forEach(c=>{c.setAttribute('r',32);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',10)}),
  spots=TP('roof',125,955,190,190,'Under the roof’s edge')+TP('line',395,960,190,190,'Under the washing line')+TP('wall',735,910,190,190,'Beside the tall wall')+TP('lawn',640,1180,240,200,'On the open lawn')+TP('tree',1010,1000,230,190,'Under the tree'),
  wide=x=>{boxed(1370,2064,yardArt(o)+x,[0,560,1370,860]);mark()};
 await next(600,()=>wide(spots));if(gone())return;
 {let c='Sukkot is five days after Yom Kippur. I’m going to build a sukkah in my back yard, and eat in it.',s='Where shall I build it?';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;s='';A.tick();o.spot=q;o.pile=1;
   if(q==='roof'||q==='tree'){o.walls='three';o.mat='wood';o.thick=5;wide(spots);A.no();helped('suk');wrongCap();c=q==='tree'?'Not under the tree. A sukkah has to be under the open sky, and here the branches would be over my head.':'Not under the roof’s edge. A sukkah has to be under the open sky, and here the house is over it.';s='Where else?';o.walls=o.mat='';o.thick=0;continue}
   o.pile=0;wide(`<g transform="translate(${SPOTS[q][0]} ${SPOTS[q][1]}) scale(${SPOTS[q][4]})"><path d="M-188 -28L180 -12L294 -79L-46 -89Z" fill="#fff6e2" opacity=".7" stroke="#3a2417" stroke-width="3" stroke-dasharray="12 8"/></g>`);A.good(2);
   say({wall:'The wall next door shades this corner. That’s fine. Nothing is over it.',line:'A washing line overhead is fine. The sky is still open above me.',lawn:'Open lawn, with nothing but sky above it.'}[q]);await pause(2600);if(gone())return;break}}
 o.frame=1;

 /* ---- the walls first, one at a time, and then the roof ---- */
 const roll=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="78" ry="12" fill="#14260f" opacity=".4"/><path d="M-66 -46H62Q78 -44 78 -24T62 -2H-66Q-80 -4 -80 -24T-66 -46z" fill="#e9dcc0" stroke="#3a2417" stroke-width="4"/><ellipse cx="62" cy="-24" rx="15" ry="22" fill="#d2c19b" stroke="#3a2417" stroke-width="4"/><path d="M62 -36Q72 -24 62 -14Q54 -24 62 -30" fill="none" stroke="#3a2417" stroke-width="2.5"/><path d="M-36 -46V-2M20 -46V-2" stroke="#8a5a32" stroke-width="6"/></g>`,
  sheetS=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="72" ry="12" fill="#14260f" opacity=".4"/>${[0,1,2].map(i=>`<path d="M-62 ${-6-i*16}Q-70 ${-22-i*16} -58 ${-22-i*16}H58Q70 ${-22-i*16} 62 ${-6-i*16}z" fill="${['#cfdcea','#dfe8f2','#eef3f8'][i]}" stroke="#3a2417" stroke-width="3.5"/>`).join('')}<path d="M-40 -44l12 -8M0 -44l12 -8M36 -44l12 -8" stroke="#9fb4cf" stroke-width="3"/></g>`,
  NW={two:'Two walls.',bit:'Two walls, and a bit of a third. That’s enough.',three:'Three walls.',four:'Four walls, with a door.'},UP=['','two','bit','three','four'];
 await next(0);if(gone())return;
 await stage({say:'Everything is on the grass. What goes up first?',sub:'I carry it over.',
  things:()=>[thing('wood','The wooden boards',-235,140,lie('planks',-235,140)),thing('canvas','The roll of canvas',-50,140,roll(-50,140),160,80),thing('sheet','A bedsheet',130,140,sheetS(130,140),145,90),thing('palm','The branches for the roof',215,290,lie('palm',215,290,170),180,120),
   o.mat==='canvas'&&o.tied==='top'&&o.walls&&thing('rope','The ropes along the bottom',20,20,'<path d="M-80 -2q12 -14 24 0t24 0t24 0t24 0t24 0" transform="translate(20 0)" fill="none" stroke="#8a5a32" stroke-width="7" stroke-linecap="round"/>',190,80)].filter(Boolean),
  places:k=>({fr:[...near(-250,-490,580,470),'Where the sukkah stands']}),
  drop:(k,p,ui)=>{const n=UP.indexOf(o.walls||'');
   if(k==='rope'){o.tied='both';A.cloth();ui.say('Now it holds, top and bottom.');return 1}
   if(k==='palm'){if(!n){oops(ui,'Walls first, then the sechach.','The sechach is the roof of branches.');return 0}
    if(o.mat==='sheet'){oops(ui,'Not with a wall that flaps.','A wall has to stand in a normal wind.');return 0}
    if(n<2){oops(ui,'Two walls aren’t enough.','I need at least two, and a little of a third.');return 0}
    if(o.mat==='canvas'&&o.tied!=='both'){oops(ui,'The bottom of the canvas swings out in the wind.','Cloth has to be fastened well, at the top and at the bottom.');return 0}
    A.good(3);ui.say('The walls are up. Now the roof.');ui.wait(1300).then(()=>ui.done(`${o.walls},${o.mat}`));return 1}
   if(o.mat!==k){o.mat=k;o.walls='two';o.tied=k==='canvas'?'top':'';A.cloth();if(k==='sheet'){oops(ui,'The wind takes the sheet, and it flaps about.','A wall has to stand in a normal wind.');return 1}
    ui.say(NW.two+(k==='canvas'?' I tie the canvas along the top.':''),'Each one stands at least about 80 cm high, and starts close to the ground.');return 1}
   if(k==='sheet'){oops(ui,'It still flaps.','A wall has to stand in a normal wind.');return 0}
   if(n>=4){ui.say('All four are up.','Next, the branches.');return 0}
   o.walls=UP[n+1];A.cloth();A.noise(300,.1,.12,.1);ui.say(NW[o.walls],o.walls==='bit'?'I can put up more, or start on the roof.':'');return 1}}).then(v=>{const[a,b]=v.split(',');o.walls=a;o.mat=b;if(b==='canvas')o.tied='both'});if(gone())return;

 /* ---- the sechach: what, and how much ---- */
 const BAD={plastic:['Not the plastic sheet.','Plastic didn’t grow from the ground, and sechach has to.'],iron:['Not the iron sheet.','Metal never grew, and sechach has to have grown from the ground.'],vine:['Not the vine. It’s still growing.','Sechach has to be cut off from the ground.'],door:['Not the door.','Somebody made it into a thing to use, and even an old one can’t be sechach.'],card:['Not the cardboard.','It’s been made into something else, like paper, and it can’t be sechach.']},
  roofTalk=t=>t<4?'More sun than shade.':t<7?'More shade than sun.':'Hardly any light gets through.',
  tableS=(x,y)=>`<ellipse cx="${x}" cy="${y-3}" rx="76" ry="11" fill="#14260f" opacity=".4"/><path d="M${x-58} ${y-50}V${y-4}M${x+58} ${y-50}V${y-4}" stroke="#3a2417" stroke-width="14" stroke-linecap="round"/><path d="M${x-58} ${y-50}V${y-4}M${x+58} ${y-50}V${y-4}" stroke="#a5713f" stroke-width="8" stroke-linecap="round"/><path d="M${x-60} ${y-70}H${x+66}L${x+76} ${y-48}H${x-76}z" fill="#a5713f" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>`,
  phoneS=(x,y)=>`<ellipse cx="${x}" cy="${y-3}" rx="40" ry="9" fill="#14260f" opacity=".4"/><rect x="${x-28}" y="${y-100}" width="56" height="98" rx="10" fill="#1d1a22" stroke="#0e0c12" stroke-width="4"/><rect x="${x-21}" y="${y-88}" width="42" height="72" rx="4" fill="#9fc6e8"/><circle cx="${x}" cy="${y-52}" r="13" fill="none" stroke="#fff" stroke-width="5"/>`,
  /* end is what I carry in when the roof is ready: the table, and after the Rabbi's answer my phone */
  roof=(c,s,end)=>{let warned=0;const nm=k=>({palm:'Palm branches',bamboo:'Bamboo poles',plastic:'A plastic sheet',iron:'An iron sheet',vine:'The vine on the wall',door:'An old wooden door',card:'Cardboard'})[k],
    PL=end==='table'?{palm:[-245,125,150],bamboo:[-85,125,140],plastic:[75,125,135],iron:[240,125,140],vine:[-250,300,115],door:[-130,300,78],card:[20,300,130]}:{palm:[-225,150,160],bamboo:[-40,150,150]},
    fin=ui=>{const t=o.thick;if(!t){oops(ui,'There has to be something on top.','It has grown from the ground, and been cut.');return 0}if(t<4){oops(ui,'Still more sun than shade.','It isn’t a sukkah yet.');return 0}
     if(t>6&&(end!=='table'||!warned)){warned=1;oops(ui,'It’s so thick that rain couldn’t get through.',end==='table'?'Some say a roof like that isn’t valid. I can take some off, or carry on and ask my Rabbi.':'A few more off.');return 0}
     o.seen={table:1};A.good(3);ui.say(t<7?'More shade than sun, and room for the stars.':'');ui.draw();ui.wait(1200).then(()=>ui.done(t+','+[...o.sech].join('.')));return 1};
   return stage({say:c,sub:s,
    things:()=>[...Object.entries(PL).map(([k,[x,y,w]])=>thing(k,nm(k),x,y,lie(k,x,y,w),Math.max(118,w),120)),
     o.thick&&(()=>{const[a,b,w,h]=near(-130,-500,330,110);return{k:'off',x:a,y:b,w,h,name:'The roof. I take one off',still:1,tap:ui=>{o.thick--;if(!o.thick)o.sech.clear();A.cloth();ui.draw();ui.say(o.thick?roofTalk(o.thick):'Nothing on top.')}}})(),
     end==='table'?thing('tab','The table',205,300,tableS(205,300),170,110):{...thing('phone','My phone',190,150,phoneS(190,150),120,115),still:1,tap:ui=>fin(ui)}].filter(Boolean),
    places:k=>k==='tab'?{inn:[...near(-180,-330,420,300),'Inside the sukkah']}:{top:[...near(-240,-530,580,210),'The roof']},
    drop:(k,p,ui)=>{if(k==='tab')return fin(ui);if(BAD[k]){oops(ui,...BAD[k]);return 0}
     if(o.thick>=8){ui.say('There’s no room for more.');return 0}o.sech.add(k);o.thick++;A.cloth();ui.say(roofTalk(o.thick),o.thick===1&&end==='table'?'I can take one off again, too.':'');return 1}})};
 const roofV=v=>{const[t,k]=v.split(',');o.thick=+t;o.sech=new Set(k.split('.'));o.seen={table:1}};
 roofV(await roof('What goes on the roof?','When there’s enough, I bring in the table.','table'));if(gone())return;o.first=o.thick;

 /* ---- decorating: no wrong answer ---- */
 const DC={chain:['The paper chains',-240,140],pics:['The children’s pictures',-75,140],fruit:['The fruit on strings',90,140],lights:['The fairy lights',245,140]},
  snap=async()=>{const[x,y,,,z]=at();IMG.sukphoto='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(await inside64(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x-270*z} ${y-640*z} ${620*z} ${857*z}" width="620" height="857">${yardArt(o,o.seen)}</svg>`))};
 o.deco=new Set((await stage({say:'Decorating the sukkah is a mitzvah too.',sub:'I hang what I like, and then take a photo for my Rabbi.',
  things:()=>[...Object.entries(DC).filter(([k])=>!o.deco.has(k)).map(([k,[n,x,y]])=>thing(k,n,x,y,lie(k,x,y,140),140,110)),thing('phone','My phone',190,305,phoneS(190,305),120,115)].map(t=>t.k==='phone'?{...t,still:1,tap:ui=>{A.tone(1400,.05,.1);A.tick();ui.done([...o.deco].join(',')||'-')}}:t),
  places:()=>({top:[...near(-240,-530,580,420),'Inside the sukkah']}),drop:(k,p,ui)=>{o.deco.add(k);A.cloth();ui.say(o.deco.size===1?'I hang it close under the roof, within about 30 cm of the sechach.':'');return 1}})).split(',').filter(k=>k!=='-'));if(gone())return;
 /* a photo for the Rabbi. Sam: "Asking Rabbi is normal and fun." */
 const WHERE={wall:'It stands beside the neighbours’ wall. Shade from the side is fine.',line:'The washing line over it is no trouble.',lawn:'Open lawn, open sky. Good.'},
  WALLS={bit:'Two walls and a little of a third is enough. Four with a door would be better still.',three:'Three walls, good.',four:'Four walls and a door. That’s the nicest way.'},
  MAT={wood:'The wooden walls will stand up to the wind.',canvas:'Canvas tied top and bottom. It won’t flap.'},
  thickTalk=()=>o.thick>6?'But that roof is very thick. If rain can’t get through, some say it isn’t valid. Take some off before tonight.':o.thick===6?'The roof is good and shady. Look up tonight, and see that a star or two shows.':'The roof is right: more shade than sun, and you’ll still see the stars.';
 await snap();if(gone())return;cap('');
 await askPhoto('My sukkah. Does it look all right to you?','sukphoto',`${WHERE[o.spot]} ${WALLS[o.walls]} ${MAT[o.mat]} ${thickTalk()}${o.thick>6?'':' It’s a kosher sukkah.'}`);if(gone())return;
 if(o.thick>6){o.seen={table:1};roofV(await roof('The Rabbi says it’s too thick.','I take some off, and then send him another photo.','phone'));if(gone())return;
  await snap();if(gone())return;cap('');await askPhoto('I’ve taken some off. How’s this?','sukphoto','That’s it. More shade than sun, and room for the rain. It’s a kosher sukkah.');if(gone())return}

 /* ---- the etrog. Painter's stall, with its boxes empty, and our own six etrogim in them ---- */
 const PRICE={broken:150,never:150,scab:120,spot:150,small:150,fine:200},order=shuffle(Object.keys(ETR)),P6=[[186,962],[364,962],[546,962],[155,1118],[366,1118],[570,1118]],
  shop=()=>boxed(900,1350,'<rect x="-3000" y="-3000" width="7000" height="4300" fill="#c79a72"/><rect x="-3000" y="1290" width="7000" height="3000" fill="#7a3f20"/>'+pic('stall',0,0,900,1350)+(W?`<clipPath id="ctr"><rect x="-200" width="1300" height="882"/></clipPath><g clip-path="url(#ctr)">${figW('noa1',150,1060,640)}</g>`:'')+order.map((k,i)=>thingS('e_'+k,'Etrog '+(i+1),P6[i][0]-86,P6[i][1]-78,172,158,etrog(k,...P6[i],.9),[P6[i][0],P6[i][1]+92])).join(''),[40,430,820,840],1),
  /* one etrog close up, on the counter, with its empty box beside it, and the person I hand it to */
  close=k=>boxed(600,760,`<svg x="-1200" y="-900" width="3000" height="2600" viewBox="640 1230 60 52" preserveAspectRatio="none">${pic('stall',0,0,900,1350)}</svg><rect x="-1200" y="-900" width="3000" height="2600" fill="#b5713c" opacity=".55"/>`+(k==='small'?etrog(k,205,250,2.5)+`<ellipse cx="412" cy="340" rx="66" ry="14" fill="#3a2417" opacity=".3"/>`+pic('et_egg',340,141,145,205):etrog(k,300,240,2.5))
   +`<clipPath id="lady"><circle cx="440" cy="600" r="102"/></clipPath><circle cx="440" cy="600" r="102" fill="#e9d3ac"/><g clip-path="url(#lady)">${W?figW('noa1',440,1130,680):`<svg x="330" y="490" width="220" height="220" viewBox="330 450 260 260">${pic('stall',0,0,900,1350)}</svg>`}</g><circle cx="440" cy="600" r="102" fill="none" stroke="#3a2417" stroke-width="5"/>`
   +thingS('back','Put it back in its box',60,500,210,210,`<svg x="60" y="510" width="210" height="190" viewBox="272 1040 186 210" preserveAspectRatio="xMidYMid slice">${pic('stall',0,0,900,1350)}</svg>`,[165,690])
   +thingS('give',W?'Show it to Noa':'Hand it to the lady at the counter',330,490,220,220,'',[440,690]),[30,20,540,710]);
 await next(720,shop);if(gone())return;
 {let c=W?'At the Judaica shop the etrogim are on the counter. I’m not buying a set, but I want to learn to choose.':'At the Judaica shop the etrogim are on the counter. I need one of my own.',s=W?'Women aren’t obliged to take the four species. Noa: “Which would you choose?”':'I pick one up to look at it.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;const k=q.slice(2);A.tick();close(k);q=await pickOne(ESEE[k],W?'I show it to Noa, or put it back.':`R${PRICE[k]} with its set. I hand it to her, or put it back.`,[]);if(gone())return;shop();c='Which shall I look at next?';s='';
   if(q==='back'){A.tick();continue}
   if(EBAD[k]){A.no();helped('suk');wrongCap();c=EBAD[k];continue}
   o.etrog=k;A.good(3);break}
  const PRAISE={never:'“That one grew without a tip. It’s fully kosher. People are often surprised.”',scab:'“That’s a kosher one. A brown mark like that is common. It’s less beautiful, so I ask less for it.”',fine:'“A beautiful one. It costs a third more, and up to a third more is a good thing to spend on a nicer set.”'};
  say(PRAISE[o.etrog],W?'We leave it on the counter for somebody else.':'She wraps it up, and lays the lulav, hadassim and aravot beside it.');await pause(4200);if(gone())return}

 /* binding the lulav: three hadassim on the right and two aravot on the left, and the spine of the lulav a tefach above them. The etrog isn't tied in.
    Peninei Halacha, Sukkot 5:2 (ph.yhb.org.il/en/13-05-02). Some place them another way; both are good */
 if(!W){const B={h1:0,h2:0,h3:0,a1:0,a2:0},XH={h1:[655,610],h2:[735,625],h3:[815,610]},XA={a1:[95,610],a2:[180,625]},inn=c=>Object.keys(B).filter(k=>B[k]&&k[0]===c).length,st={tied:0};
  await next(900);if(gone())return;
  await byHand({W:900,H:900,box:[40,170,830,660],say:'At home I bind the lulav, hadassim and aravot together.',sub:'The hadassim go on the right of the spine, and the aravot on the left.',
   back:()=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#a5713f"/><path d="M-3000 30h7000M-3000 420h7000M-3000 820h7000" stroke="#7d5129" stroke-width="5"/>`+(st.tied?`<ellipse cx="450" cy="700" rx="90" ry="14" fill="#3a2417" opacity=".3"/>${pic('lv_b',337,60,226,661)}`:['a2','a1'].filter(k=>B[k]).map((k,i)=>aravahS(430-i*12,690,-9-i*7)).join('')+['h3','h2','h1'].filter(k=>B[k]).map((k,i)=>hadasS(470+i*11,690,8+i*6)).join('')+palmS(450,710)),
   things:()=>st.tied?[]:[...Object.entries({...XH,...XA}).filter(([k])=>!B[k]).map(([k,[x,y]])=>({k,x:x-38,y:y-250,w:76,h:260,art:k[0]==='h'?hadasS(x,y):aravahS(x,y),name:k[0]==='h'?'A hadas branch':'An aravah branch'})),
    {k:'tie',x:600,y:690,w:130,h:110,art:'<ellipse cx="665" cy="784" rx="60" ry="10" fill="#3a2417" opacity=".3"/><ellipse cx="665" cy="748" rx="50" ry="32" fill="none" stroke="#3a2417" stroke-width="20"/><ellipse cx="665" cy="748" rx="50" ry="32" fill="none" stroke="#b9c56a" stroke-width="13"/><path d="M706 766q20 10 26 24" fill="none" stroke="#3a2417" stroke-width="11" stroke-linecap="round"/><path d="M706 766q20 10 26 24" fill="none" stroke="#b9c56a" stroke-width="6" stroke-linecap="round"/>',name:'A strip of palm leaf, for tying'},
    {k:'etr',x:180,y:680,w:120,h:150,art:etrog(o.etrog,240,752,.95),name:'My etrog'}],
   places:()=>({lul:[360,200,180,540,'The lulav']}),
   drop:(k,p,ui)=>{if(k==='etr'){oops(ui,'The etrog isn’t tied in.','It stays by itself, in my other hand.');return 0}
    if(k==='tie'){if(inn('h')<3||inn('a')<2){oops(ui,'Not yet.','There are three hadassim and two aravot.');return 0}st.tied=1;A.cloth();A.good(3);ui.say('The spine of the lulav stands up above the others.','Some people arrange them another way, and that’s fine too.');ui.wait(3600).then(()=>ui.done('tied'));return 1}
    B[k]=1;A.cloth();ui.say('');return 1}});if(gone())return}

 /* ---- the first night ---- */
 const night=(x={})=>'<rect x="-4000" y="-4000" width="9000" height="5060" fill="#1a2a4c"/><rect x="-4000" y="1060" width="9000" height="6000" fill="#1c3022"/>'+yardArt(o,{night:1,table:1,people:who(S.who+'_stand',-150,44,335)+who(W?'noa1':'ez1',172,40,335),...x}),nbox=()=>near(-250,-540,620,640);
 await next(1150,()=>boxed(1370,2064,night({people:who(W?'noa1':'ez1',-150,44,335)})+(()=>{const[a,b,w,h]=near(0,-380,200,330);return thingS('go','The sukkah',a,b,w,h)})(),nbox()));if(gone())return;
 await pickOne(`It’s dark, and the first night of Sukkot. ${pal} is here: “Chag sameach! Show me!”`,W?'As a woman I’m not obliged to sit in the sukkah. When I do, it’s a mitzvah.':'',[]);if(gone())return;A.step();
 /* Painter's table with the friends (Sam, 1 January 2027: "Yes, use it", both) */
 await next(0,()=>boxed(1000,1500,`<rect x="-3000" y="-3000" width="7000" height="3005" fill="#0b1240"/>`+pic('suk_f'+S.who,0,0,1000,1500)+thingS('up','The roof and the stars',300,380,400,120),[0,250,1000,900]));if(gone())return;
 await pickOne('Leah and Josh have come too.','I look up through the roof.',[]);if(gone())return;say('There are the stars.');A.good(2);await pause(1700);if(gone())return;
 /* the table inside, from my seat: Kiddush, and then the whole meal. Leishev is added to Kiddush (Festivals 2:5).
    The order is Sam's ruling: Leishev first on the first night, Shehecheyanu first on the second */
 await seatTable('suk',sukInside(o),W?'noa2':'ez2');if(gone())return;
 kidWords('sukkid','sukkot',[['Leishev basukkah. Tonight it comes first.',SAY.leishev.ph],['Then Shehecheyanu. Tomorrow night it comes before Leishev.',SHH]]);
 const leaf=(L,title,ok)=>boxed(700,pageH(L.length)+60,'<rect x="-3000" y="-3000" width="7000" height="7000" fill="#2b2c52"/>'+pageS(30,L.map(l=>[...l,(ok||[]).includes(l[0]),!(ok||[]).includes(l[0])]),title),[0,0,700,pageH(L.length)+60]);
 await next(1170,()=>kidTable({at:'suk'},0));if(gone())return;
 await kiddushAt({at:'suk',id:'sukkid',k:'suk',c:'The festival Kiddush comes before the meal. I fill the cup.',ask:async()=>{const L=[['shehe','שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ','Shehecheyanu vekiyemanu','for reaching this day'],['leish','לֵישֵׁב בַּסֻּכָּה','Leishev basukkah','for sitting in the sukkah']];
  cap('');leaf(L,'Kiddush');await tapFor('suk','Tonight Kiddush has two more brachot.','Which one comes first?',['leish'],{shehe:'On the first night Leishev comes first, and then Shehecheyanu.'});if(gone())return;leaf(L,'Kiddush',['leish']);A.good(2);await pause(700)}},gone);if(gone())return;
 {/* how much bread, on the first night */
  const[Wt,Ht]=META.seat_suk;boxed(Wt,Ht,pic('seat_suk',0,0,Wt,Ht)+`<ellipse cx="450" cy="1122" rx="330" ry="40" fill="#3a2010" opacity=".2"/><path d="M130 1060H770V1116H130z" fill="#a5713f" stroke="#3a2417" stroke-width="4"/>`+thingS('crumb','A crumb',200,950,140,120,'<path d="M258 1060q-4 -14 8 -16t12 8t-4 8z" fill="#e9c98a" stroke="#6b4320" stroke-width="2.5"/>',[268,1020])+thingS('olive','A slice of challah',440,920,240,150,'<path d="M452 1060Q440 940 560 934Q684 940 668 1060z" fill="#b8742c" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M468 1056Q462 956 560 950Q660 956 652 1056z" fill="#f6e3b6"/><path d="M510 990q12 -8 22 2M580 980q14 -4 20 8M540 1026q12 -6 22 4M610 1020q10 -4 16 6" fill="none" stroke="#dcbf84" stroke-width="5" stroke-linecap="round"/>',[560,1000]),[90,640,720,560]);
  await tapFor('suk','On the first night I eat bread in the sukkah. How much?','',['olive'],{crumb:'On the first night it’s at least a piece the size of an olive.'});if(gone())return;A.good(2)}
 {const r=await meal({at:'suk',bread:'challot',food:['soup','chick'],day:['yt'],yt:'sukkot',men:W?1:2,lead:'Josh',teach:1,k:'suk'});if(gone()||!r||r.left)return}
 /* one decoration is a temptation */
 {const own=o.deco.has('fruit'),hung=own?{}:{apple:1};await next(1290,()=>boxed(1370,2064,night(hung),nbox(),.85));if(gone())return;
  await until('suk',own?`Later on, ${pal} reaches up for one of the hanging fruits. “I’m still hungry.”`:`${pal} has hung an apple in my sukkah, and later on ${she} reaches up for it. “I’m still hungry.”`,'',shuffle([['yes','“Help yourself.”'],['bite','“Just one bite, then.”'],['leave','“Leave that one. There are apples inside.”']]),'leave',{yes:'Decorations aren’t eaten during the festival. It stays on its string.',bite:'Not even a bite. What’s hung to decorate isn’t eaten during the festival.'});if(gone())return;
  boxed(1370,2064,night(hung),nbox(),.85);say(`${pal}: “Then it can stay and look pretty.”`);await pause(2000);if(gone())return}

 /* ---- the next morning in shul: the lulav ---- */
 await next(560,()=>{shulView(0,'yt')});if(gone())return;
 let have=!W,mine=o.etrog||'fine';
 if(W){q=await pickOne('The first morning of Sukkot. The woman beside me holds out her set. “It’s yours, on condition that you give it back to me.”','On the first day the set I take has to be my own. Women aren’t obliged, and Ashkenazi women who take it say the bracha.',[['take','“Thank you. It’s mine, and then it’s yours again.”'],['no','“Not today, thank you.”']]);if(gone())return;
  if(q==='take'){have=1;mine='fine';o.lent=1;A.good(2)}}
 const room=`<svg x="-1500" y="-900" width="3512" height="2600" viewBox="0 0 160 240" preserveAspectRatio="xMidYMid slice">${pic('lv_bg',0,0,160,240)}</svg><svg x="-1500" y="420" width="3512" height="1900" viewBox="0 848 900 480" preserveAspectRatio="none">${pic('jshop',0,0,900,1350)}</svg>`,
  both=(i=3,t='translate(26 50) scale(.9)')=>`<g transform="${t}">${held(i,mine)}</g>`,
  /* my right hand with the bundle. away: its spine faces away from me, so the hadassim are on the left */
  right=away=>{const pc=pic('lv_r',-130,0,...META.lv_r);return`<g transform="translate(46 30)">${away?`<svg x="-130" y="290" width="772" height="1008" viewBox="-130 290 772 1008">${pc}</svg><g transform="translate(541 0) scale(-1 1)"><svg x="-130" y="0" width="772" height="290" viewBox="-130 0 772 290">${pc}</svg></g>`:pc}</g>`},
  left=f=>`<g transform="translate(-52 30)">${heldEtrog(mine,f)}</g>`;
 if(have){const st={bun:0,et:0,away:1,flip:0};await next(0);if(gone())return;
  /* the bundle in my right hand with its spine towards me, the etrog in my left, upside down, and then the bracha (5:3) */
  await byHand({W:512,H:728,box:[16,24,480,570],say:W?'It’s mine while I hold it. I stand up, just before Hallel.':'The first morning of Sukkot, in shul. I stand up with my set, just before Hallel.',sub:'I take one in each hand, and then say the bracha from my siddur.',back:()=>room+(st.et?left(st.flip):'')+(st.bun?right(st.away):''),
   things:()=>[{k:'sid',x:214,y:448,w:84,h:78,art:`<ellipse cx="256" cy="524" rx="42" ry="6" fill="#3a2417" opacity=".3"/>${pic('o_siddur',214,448,84,78)}`,name:'My siddur',still:1,tap:ui=>{const e=!st.bun||!st.et?['First the lulav and the etrog, one in each hand.']:st.away?['The spine of the lulav isn’t towards me yet.','I tap it to turn it round.']:!st.flip?['Not yet.','For the bracha the etrog is upside down, and I turn it over after.']:0;if(e)return oops(ui,...e);A.page();ui.done('ready')}},
    st.bun?{k:'bun',x:224,y:20,w:170,h:290,name:st.away?'The lulav. Its spine faces away from me':'The lulav. Its spine faces me',still:1,dot:st.away?undefined:0,tap:ui=>{st.away=st.away?0:1;A.cloth();ui.draw();ui.say(st.away?'Now its spine faces away from me.':'Its spine is towards me, with the hadassim on the right.')}}
     :{k:'bun',x:330,y:520,w:170,h:90,art:`<ellipse cx="390" cy="584" rx="190" ry="12" fill="#3a2010" opacity=".3" transform="rotate(-7 390 584)"/><g transform="translate(386 552) rotate(83) scale(.82)">${pic('lv_b',-82,-240,164,480)}</g>`,name:'The lulav, with its hadassim and aravot'},
    st.et?{k:'etr',x:96,y:300,w:130,h:170,name:st.flip?'The etrog, upside down':'The etrog, the way it grew',still:1,dot:st.flip?0:undefined,tap:ui=>{st.flip=st.flip?0:1;A.tick();ui.draw();ui.say(st.flip?'The etrog is upside down.':'The etrog is the way it grew.')}}:{k:'etr',x:50,y:430,w:130,h:150,art:etrog(mine,115,505,.95),name:'The etrog'}],
   places:k=>({rh:[290,120,200,300,'My right hand'],lh:[20,120,200,300,'My left hand']}),
   drop:(k,p,ui)=>{const ok=(k==='bun')===(p==='rh');if(!ok){oops(ui,k==='bun'?'The lulav goes in my right hand.':'The etrog goes in my left hand.');return 0}if(k==='bun')st.bun=1;else st.et=1;A.cloth();ui.say(k==='bun'?'Its spine faces away from me. I tap it to turn it.':'For the bracha, the etrog is upside down. I tap it to turn it.');return 1}});if(gone())return;
  cap('');boxed(512,728,room+right()+left(1),[16,24,480,570]);await sayIt('lulav1');if(gone())return;
  boxed(512,728,room+right()+left(1)+thingS('etr','The etrog',96,300,130,170),[16,24,480,570]);
  await pickOne('Now I turn the etrog over, and bring the two together.','',[]);if(gone())return;A.good(2);
  /* six directions, three shakes each. Sam: I face north, so east is on my right and south is behind me */
  const DIR={e:['East',452,250],s:['South',256,548],w:['West',60,250],n:['North',256,-34],u:['Up',452,-6],d:['Down',452,506]},SQ='eswnud',WAVE={n:[1],e:[2],s:[3,'translate(-40 8) scale(1.15)'],w:[4],u:[5],d:[6]};
  let n=0,c='I face north, and wave three times in each of six directions.',s='East, south, west, north, up, down.';
  const dr=(a=3,b)=>boxed(512,728,room+both(a,b)+Object.entries(DIR).map(([k,[t,x,y]])=>{const d=SQ.indexOf(k)<n;return`<g class="${d?'':'tp'}" data-g="${k}"${d?'':` tabindex="0" role="button" aria-label="${t}"`}><circle cx="${x}" cy="${y}" r="44" fill="${d?'#ffe6a3':'#fffdf4'}" stroke="#3a2417" stroke-width="3"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="22" fill="#2a1a10" font-family="Lexend,sans-serif">${t}</text></g>`}).join(''),[6,-84,500,682]);
  while(n<6){dr();q=await pickOne(c,s,[]);if(gone())return;if(q!==SQ[n]){A.no();helped('suk');wrongCap();c=DIR[SQ[n]][0]+' comes next.';s='East, south, west, north, up, down. That’s one order. Customs differ.';continue}
   cap('');for(let i=0;i<3&&!rewinding();i++){dr(...WAVE[q]);A.noise(2600,.16,.05,0,.7);await wait(170);if(gone())return;dr();await wait(140);if(gone())return}n++;c=n<6?DIR[q][0]+'. Three times.':'';s=''}
  dr();A.good(4);say('All six.','Some go another way round. Customs differ.');await pause(2200);if(gone())return}
 {/* Hallel: we wave at Hodu, and at Ana Hashem hoshia na, and not at hatzlicha na (5:5) */
  const L=[['hodu','הוֹדוּ לַה׳ כִּי טוֹב','Hodu laHashem ki tov','Thank Hashem, for He is good'],['hosh','אָנָּא ה׳ הוֹשִׁיעָה נָּא','Ana Hashem hoshia na','Please, Hashem, save us'],['hatz','אָנָּא ה׳ הַצְלִיחָה נָּא','Ana Hashem hatzlicha na','Please, Hashem, help us succeed']],got=[];
  await next(590,()=>leaf(L,'Hallel'));if(gone())return;
  let c='We sing all of Hallel, every day of Sukkot. The lulavim move at two of these lines.',s='Which two?';
  while(got.length<2){q=await pickOne(c,s,[]);if(gone())return;s='';if(q==='hatz'){A.no();helped('suk');wrongCap();c='Not at that one. We sing it standing still.';continue}got.push(q);for(let i=0;i<3;i++)A.noise(2600,.16,.06,i*.22,.7);A.tone(q==='hodu'?392:523,.8,.06,0,'triangle');leaf(L,'Hallel',got);c=got.length<2?(have?'I wave, and so does everyone round me.':'All round me the lulavim move.'):''}
  A.good(3);say(have?'I wave there too.':'And there.');await pause(1700);if(gone())return}
 if(o.lent){await next(0,()=>boxed(1000,1500,floor5(0,0)+SCREEN()+manS('fw1',420,1330,400)+`<g transform="translate(742 1216) rotate(14)">${pic('lv_b',-26,-170,52,160)}</g>`+manS('w_shab_pl_back',680,1400,410)+thingS('give','The woman beside me',330,930,180,400),[150,800,700,680]));if(gone())return;
  await pickOne('Hallel is over, and I give her set back.','',[]);if(gone())return;A.cloth();boxed(1000,1500,floor5(0,0)+SCREEN()+manS('fw1',420,1330,400)+`<g transform="translate(452 1196) rotate(10)">${pic('lv_b',-26,-170,52,160)}</g>`+manS('w_shab_pl_back',680,1400,410),[150,800,700,680]);say('“Thank you,” I say.');await pause(1800);if(gone())return}

 /* ---- lunch on one of the middle days. There's no Kiddush, so Leishev comes after Hamotzi and before I eat (3:5) ---- */
 {const st={bread:1},tb=x=>boxed(900,1350,pic('ml_suk',0,0,900,1350)+x,[60,560,780,660]),br=mThing('bread','br0','The bread',450,1040,230),cup=mThing('cup','o_natla','The washing cup',190,1040,130),
   card=thingS('card','The card with Leishev',620,900,210,170,'<ellipse cx="725" cy="1054" rx="96" ry="9" fill="#3a2010" opacity=".25"/><path d="M640 1052L654 920H804L818 1052z" fill="#fbf3dc" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><text x="729" y="974" text-anchor="middle" direction="rtl" font-size="30" fill="#2f4a78" font-family="\'Frank Ruhl Libre\',serif">לֵישֵׁב בַּסֻּכָּה</text><text x="729" y="1010" text-anchor="middle" font-size="18" fill="#3a2a18" font-family="Lexend,sans-serif">Leishev basukkah</text>',[729,1036]);
  await next(770,()=>tb(cup+br+card));if(gone())return;
  await tapFor('suk','Lunch in the sukkah, on one of the middle days. No Kiddush today.','There’s bread, so I wash first.',['cup'],{bread:'I wash my hands before Hamotzi.',card:'First I wash, and say Hamotzi.'});if(gone())return;
  await mealWash(1,'suk');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
  tb(br+card);await tapFor('suk','I hold the bread in both hands.','',['bread'],{card:'The bracha on the food comes first.'});if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;
  tb(br+card);await tapFor('suk','Hamotzi is said, and the bread is in my hand.','What now?',['card'],{bread:'Before I eat, I say Leishev.'});if(gone())return;cap('');await sayIt('leishev');if(gone())return;
  tb(mThing('bread','br0','The bread',450,1040,230));await pickOne('And now I eat.','',[]);if(gone())return;for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8);tb('');cap('');await pause(1200);if(gone())return;
  await mealBentsh(['yaaleh'],{day:['chm'],yt:'sukkot'});if(gone())return}

 const WAS={bit:'two walls and a bit',three:'three walls',four:'four walls and a door'};
 yearEnd('Sukkot',[`My sukkah stood ${SPOTS[o.spot][2]}, with ${WAS[o.walls]}${o.first>6&&o.thick<7?', and I thinned the roof':''}.`,
  W?`I chose ${ENAME[o.etrog]}, and left it in the shop.`:`I bought ${ENAME[o.etrog]}.`,
  `I ate in the sukkah with ${pal}. `+(W?(o.lent?'In shul I borrowed a set, and gave it back.':'In shul I heard Hallel.'):'In shul I waved my lulav.')],'Build it again',()=>openYear(S.who,'suk'))})()}
