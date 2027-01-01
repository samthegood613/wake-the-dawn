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
function sukArt(o,x={}){const n0=o.walls,k0=!n0||o.mat==='canvas'&&!o.tied?'':{wood:'w',sheet:'s',canvas:o.tied==='top'?'l':'c'}[o.mat]||'',
  /* w: what stands on each side. l left, b back, r right, f the front with its door. w wood, c canvas, l canvas loose at the bottom, s a sheet, b a short wooden wall */
  w=o.w||(k0?{l:k0,b:k0,...(n0==='bit'?{r:'b'}:n0!=='two'?{r:k0}:{}),...(n0==='four'?{f:k0}:{})}:{}),D=o.deco||new Set,kinds=o.sech||new Set,t=o.thick||0,palm=kinds.has('palm')||!kinds.has('bamboo'),
  np=kinds.has('bamboo')?palm?t>>1:t:0,base=sukP('sf_0',0,0),tilt=i=>`<g transform="translate(66 120) rotate(-6)">${i}</g>`;
 let s=`<path d="M-190 -2L190 14L300 -58L-40 -70Z" fill="#14260f" stroke="#14260f" stroke-width="22" stroke-linejoin="round" opacity=".28"/>${x.night?'<filter id="sukn" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix values=".94 0 0 0 0 0 .76 0 0 0 0 0 .54 0 0 0 0 0 1 0"/></filter>':''}<g transform="translate(-229 -487)"${x.night?' filter="url(#sukn)"':''}>`+base;
 /* Painter's back and left walls are one picture, so each side of it is cut out */
 const cut=(m,id,d)=>`<clipPath id="suk${id}"><path d="${d}"/></clipPath><g clip-path="url(#suk${id})">${sukP('sf_'+m,0,0)}</g>`,fl=m=>m==='s'||m==='l';
 if(w.b)s+=w.b==='b'?cut('w','b','M164 100H250V420H164z'):cut(w.b,'b',fl(w.b)?'M158 60H660V510H222V300L158 282z':'M158 60H660V510H158z');
 if(w.l)s+=w.l==='b'?cut('w','l','M50 90H106V460H50z'):cut(w.l,'l',fl(w.l)?'M50 80H158V282L222 300V450H50z':'M50 80H158V490H50z');
 if(w.r)s+=w.r==='b'?`<svg x="468" y="0" width="76" height="510" viewBox="468 0 76 510">${sukP('sr_w')}</svg>`:sukP('sr_'+w.r);
 if(x.night)s+=`<path d="M66 100L393 70V470L66 455Z" fill="#ffc75e" opacity=".22"/>`;
 /* what stands and hangs inside, close under the roof */
 if(x.table)s+=(x.sit||'')+`<path d="M128 372V442M336 372V446" stroke="#5a3418" stroke-width="10" stroke-linecap="round"/><path d="M118 352L346 348L362 366V402Q300 412 236 405Q160 413 104 404V368Z" fill="#f4ead2" stroke="#6b4a2a" stroke-width="2.5" stroke-linejoin="round"/><path d="M104 368L362 366M150 372Q146 390 150 408M236 370Q232 388 236 405M306 369Q312 390 308 407" fill="none" stroke="#cdbb95" stroke-width="2.5"/>`+pic('ml_cov',142,312,90,55)+pic('sh_kcup',262,318,44,44);
 const door=w.f&&w.f!=='b',hang=(q,x0,y0,w,h)=>D.has(q)?pic('sm_'+q,x0,y0,w,h,'preserveAspectRatio="none"'):'';
 /* with a front wall, what shows is what hangs in the doorway */
 if(D.size)s+=tilt(door?hang('pics',88,34,80,46)+hang('fruit',158,34,70,50)+hang('chain',92,-2,134,50)+hang('lights',90,2,138,38)
  :hang('pics',D.has('fruit')?4:96,38,148,78)+hang('fruit',D.has('pics')?172:92,36,136,86)+hang('chain',2,-2,150,70)+hang('chain',176,-2,150,70)+hang('lights',0,2,165,48)+hang('lights',165,2,165,48)
  +(x.night&&D.has('lights')?`<ellipse cx="165" cy="26" rx="175" ry="34" fill="#ffd96a" opacity=".2"/>`:''));
 /* the apple hangs on its string from a roof pole, with its stalk, a leaf and the light on one side */
 if(x.apple)s+=`<path d="M252 70V198" stroke="#3a2417" stroke-width="5"/><path d="M252 70V198" stroke="#f4ead2" stroke-width="2.6"/><g transform="translate(38 77) scale(.85)"><path d="M252 153Q249 144 252 139Q255 136 255 142" fill="none" stroke="#5a3418" stroke-width="4" stroke-linecap="round"/><path d="M254 149Q261 138 273 142Q267 153 254 149Z" fill="#6f9a3e" stroke="#35511f" stroke-width="2"/><path d="M252 154Q262 147 270 153Q278 162 271 176Q263 189 252 184Q241 189 233 176Q226 162 234 153Q242 147 252 154Z" fill="#d2402f" stroke="#4a1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M262 183Q276 172 270 156Q266 174 252 181Z" fill="#8f2418" opacity=".55"/><path d="M245 155Q252 160 259 155" fill="none" stroke="#7a2015" stroke-width="2"/><path d="M236 170Q233 161 240 157" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/></g>`;
 s+=POLES.slice(0,np).filter(p=>p[0]).sort((a,b)=>b[0]-a[0]).map(pole).join('');
 /* the front posts and their beam stand before all that */
 if(w.f)s+=w.f==='b'?`<svg x="60" y="88" width="84" height="394" viewBox="60 88 84 394">${sukP('sd_w')}</svg>`:sukP('sd_'+w.f);
 s+=`<clipPath id="sukf"><path d="M20 76H68V90L390 50V40H434V510H388V86L68 126V500H20Z"/></clipPath><g clip-path="url(#sukf)">${base}</g>`;
 if(np>4)s+=pole(POLES[4]);
 if(palm)s+=leaves(t);
 if(o.odd)s+=`<g transform="matrix(.62 -.06 .2 .085 46 97)">${o.odd}</g>`;
 return s+'</g>'+(x.people||'')}

/* ----- the back yard, 1370 by 2064: Painter's yard, with the sky carried on up and the lawn carried on towards me. The washing line stands on two posts ----- */
/* [x and y of the middle of its open front, how it's said, its name, its size]. One ruler: everything as high as 780 is at the painter's eye, so the size is (y-780)*.0022 and the nearer it stands the bigger it is */
const szY=y=>+((y-780)*.0022).toFixed(3),SPOTS=Object.fromEntries(Object.entries({tree:[1068,1112,'under the tree','Under the tree'],roof:[388,1190,'under the roof’s edge','Under the roof’s edge'],wall:[872,1030,'beside the tall wall','Beside the tall wall'],line:[502,1075,'under the washing line','Under the washing line'],bins:[470,1330,'beside the rubbish bins','Beside the rubbish bins'],lawn:[758,1262,'on the open lawn','On the open lawn']}).map(([k,v])=>[k,[...v,szY(v[1])]]));
/* two rubbish bins and a bag, by the house */
const binsS=n=>{const b=(x,y,h,f)=>`<g transform="translate(${x} ${y}) scale(${h/100})" stroke="#2a1a10" stroke-width="2.4" stroke-linejoin="round"><ellipse cy="-1" rx="34" ry="6" fill="#14260f" opacity=".45" stroke="none"/><path d="M-27 -84H27L22 -4H-22z" fill="${f}"/><path d="M-16 -74L-13 -12M0 -74V-12M16 -74L13 -12" fill="none" opacity=".5"/><path d="M-32 -94Q0 -104 32 -94L30 -82H-30z" fill="${f}"/><circle cx="-18" cy="-4" r="5.5" fill="#26262c"/><circle cx="18" cy="-4" r="5.5" fill="#26262c"/></g>`;
 return`<g${n?' opacity=".8"':''}>${b(112,1318,205,n?'#22384a':'#4b6f57')+b(62,1400,236,n?'#1e2c3e':'#4d525c')}<g transform="translate(160 1412)" stroke="#2a1a10" stroke-width="4.5" stroke-linejoin="round"><ellipse cy="-3" rx="56" ry="10" fill="#14260f" opacity=".45" stroke="none"/><path d="M-50 -6Q-62 -60 -14 -84L-22 -104L0 -96L20 -106L14 -84Q62 -58 50 -6Q0 6 -50 -6z" fill="${n?'#171a2a':'#3d3d47'}"/><path d="M-26 -58Q-34 -40 -30 -22M4 -66Q2 -44 8 -24" fill="none" stroke="#7d7d8a" stroke-width="4"/></g></g>`};
function washLine(n){const k=n?'yln':'yld',p=(x,f)=>`<svg x="${x}" y="640" width="30" height="434" viewBox="266 0 26 224" preserveAspectRatio="none">${pic(k,0,0,292,224)}</svg>`;
 return p(316)+p(712)+`<path d="M332 664Q450 738 590 724Q662 714 726 676" fill="none" stroke="#4a2c14" stroke-width="7" opacity=".55"/><svg x="328" y="640" width="396" height="112" viewBox="38 26 234 82" preserveAspectRatio="none">${pic(k,0,0,292,224)}</svg>`}
function yardArt(o,x={}){const at=SPOTS[o.spot],on=at&&(o.walls||o.pile||o.frame),n=!!x.night,bad=o.spot==='tree'||o.spot==='roof',
  suk=on?`<g transform="translate(${at[0]} ${at[1]}) scale(${at[4]})">${sukArt(o,x)}</g>`:'';
 return`<g transform="translate(2738 0) scale(-1 1)">${pic(n?'yn':'yd',0,0,1370,2064)}</g><rect x="0" y="-1500" width="2740" height="1502" fill="${n?'#020a3a':'#6f9ddf'}"/>${pic(n?'yn':'yd',0,0,1370,2064)}<g transform="translate(0 4126) scale(1 -1)">${pic(n?'yn':'yd',0,0,1370,2064)}</g>`
  +(o.spot==='wall'?suk:'')+binsS(n)+(bad||o.spot==='lawn'||o.spot==='bins'?washLine(n)+suk:o.spot==='line'?suk+washLine(n):washLine(n))
  +(on&&bad?o.spot==='tree'?pic('ytr',870,420,...META.ytr):pic('yrf',-3,420,...META.yrf):'')}

/* ----- an etrog, about its own middle, 150 high ----- */
const ETR={broken:1,never:1,scab:1,spot:1,small:.52,fine:1};
const etrog=(k,x,y,z=1,flip)=>{const[w,h]=META['et_'+k],H=150*h/498*(k==='small'?498/251:1),W=H*w/h;return`<g transform="translate(${x} ${y}) scale(${z*ETR[k]})"><ellipse cx="4" cy="${75-3}" rx="46" ry="9" fill="#3a2417" opacity=".3"/><g${flip?' transform="rotate(180)"':''}>${pic('et_'+k,-W/2,75-H,W,H)}</g></g>`};
const ESEE={broken:'The woody tip at the top has snapped right off. There’s only a rough stump.',never:'No woody tip at all, and no break either. The top is smooth, as if it simply grew that way.',scab:'A brown, scabbed mark, low down on one side. The rest is clean.',spot:'A dark spot up on the sloping top. I saw it as soon as I picked it up.',small:'A neat little thing. I hold an egg beside it, and the egg is bigger.',fine:'Fresh, clean and well shaped, with its tip standing up.'},
 EBAD={broken:'“Not that one, my dear. When the woody tip has gone completely, it isn’t kosher.”',spot:'“Not that one. A dark stain on the sloping top, that shows at a glance, spoils it.”',small:'“Not that one. An etrog has to be at least as big as an egg.”'},
 EEND={never:'that grew without a tip',scab:'with the brown mark',fine:'with no marks'};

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

/* a lulav and etrog in people's hands, in the standing shul: nine men in ten, and one woman in ten. They're seen from behind, so the lulav is in front of the right shoulder
   and its top shows over it: 50cm with its hadassim and aravot. The etrog, in the left hand, is hidden */
function lulavS(){const n={m:0,w:0};$$('#cong > g > g > g, #cong > g > g > g > g').forEach(g=>{if(g.parentNode.getAttribute('style')==null||!g.getAttribute('transform'))return;const e=g.querySelector('[data-cr]');if(!e)return;const w=e.dataset.cr[0],i=n[w]++,m=w==='m';g.dataset.man=w;if(m?i%10===9:i%10!==4)return;
 const H=m?314:273,t=document.createElementNS('http://www.w3.org/2000/svg','g');t.innerHTML=`<g data-lul="${w}"><g transform="translate(${m?176:132} ${m?-330:-270}) rotate(9)">${pic('lv_b',-H*164/480/2,-H,H*164/480,H)}</g></g>`;g.insertBefore(t.firstChild,g.firstChild)})}
/* the etrog's own box, open, 190 wide at z 1, with what lies in it */
const boxE=(x,y,z,inner='')=>`<g transform="translate(${x} ${y}) scale(${z})"><ellipse cy="74" rx="98" ry="12" fill="#3a2417" opacity=".3"/><path d="M-84 -66H84L90 66H-90z" fill="#c9a36a" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M-70 -52H70L74 44H-74z" fill="#f6ecd2" stroke="#8a6a3a" stroke-width="2.5"/></g>${inner}<g transform="translate(${x} ${y}) scale(${z})"><path d="M-92 40H92L88 74H-88z" fill="#d8b47a" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/></g>`;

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

 /* ---- where: under the open sky. Nothing is put right until the Rabbi has seen my photo (Sam, 1 January 2027) ---- */
 S.t=600;S.L=S.Ls=1;NO=0;o.w={};o.roof=[];o.heap=[];
 const mark=()=>$$('#shul .tp>circle').forEach(c=>{c.setAttribute('r',32);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',10)}),
  spots=TP('roof',200,1095,200,180,'Under the roof’s edge')+TP('line',440,960,200,160,'Under the washing line')+TP('wall',780,910,190,170,'Beside the tall wall')+TP('lawn',660,1180,240,190,'On the open lawn')+TP('tree',1010,1010,230,180,'Under the tree')+TP('bins',350,1290,220,180,'Beside the rubbish bins'),
  red=(c,s)=>{A.no();helped('suk');wrongCap();return[c,s]},
  eyeS=(x,y,z,up)=>`<g transform="translate(${x} ${y}) scale(${z})"><circle r="62" fill="#fffaf0" stroke="#3a2417" stroke-width="6"/><path d="M-42 0Q0 -42 42 0Q0 42 -42 0z" fill="#fff" stroke="#3a2417" stroke-width="6" stroke-linejoin="round"/><circle r="15" fill="#3f6f9a" stroke="#3a2417" stroke-width="5"/><path d="${up?'M-14 -46L0 -58L14 -46':'M-14 46L0 58L14 46'}" fill="none" stroke="#3a2417" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  EYE=['I look down from straight above','I look from the front again'],
  /* I carry the bare frame about, and it stands wherever I tap. Nothing is settled until I pick up the first boards, and nobody puts me right
     (Sam, 1 January 2027: "try out the spots and you can go back to make your final choice"). The eye shows what hangs over it */
  place=async no=>{let up=0,s='It stands under the open sky. Where?',c='Sukkot is five days after Yom Kippur. I’m going to build a sukkah in my back yard, and eat in it.';if(no)[c,s]=red(...no);else delete o.spot;
   for(;;){if(up)boxed(900,1080,fromAbove(1)+over()+thingS('eye',EYE[1],660,850,170,170,eyeS(745,935,1.15,1),0),[20,-20,860,1060]);
     else{boxed(1370,2064,yardArt(o)+spots+(o.spot?thingS('eye',EYE[0],1150,1290,190,190,eyeS(1245,1385,1.25),0)+thingS('go','The boards. I start to build here',880,1290,230,190,`<ellipse cx="995" cy="1452" rx="100" ry="16" fill="#14260f" opacity=".4"/>${pic('sm_planks',895,1325,200,121)}`,[995,1385]):''),[0,560,1370,960]);mark()}
    q=await pickOne(c,s,[]);if(gone())return;if(q==='go')break;if(q==='eye'){up^=1;A.tick();continue}
    o.spot=q;o.frame=1;A.step();c='I can move it, or look at it from above.';s='When it’s where I want it, I start on the boards.'}A.tick();cap('')};
 await next(600,()=>{boxed(1370,2064,yardArt(o)+spots,[0,560,1370,960]);mark()});if(gone())return;

 /* ---- the walls: I carry each one to its side of the frame, and it stands there. A tap takes one down again.
    Two walls and a third that's at least about 56 cm wide, wherever they stand: Peninei Halacha, Sukkot 2:6 (Rema 630:3). Cloth is fastened top and bottom, 2:8.
    The walls stand before the sechach is laid, 2:13, so to put a wall right I lift the branches off, and then lay them again ---- */
 const roll=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="70" ry="12" fill="#14260f" opacity=".4"/><path d="M-56 -46H52Q66 -44 66 -24T52 -2H-56Q-70 -4 -70 -24T-56 -46z" fill="#e9dcc0" stroke="#3a2417" stroke-width="4"/><ellipse cx="52" cy="-24" rx="15" ry="22" fill="#d2c19b" stroke="#3a2417" stroke-width="4"/><path d="M52 -36Q62 -24 52 -14Q44 -24 52 -30" fill="none" stroke="#3a2417" stroke-width="2.5"/><path d="M-36 -46V-2M14 -46V-2" stroke="#8a5a32" stroke-width="6"/></g>`,
  sheetS=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="-4" rx="68" ry="12" fill="#14260f" opacity=".4"/>${[0,1,2].map(i=>`<path d="M-58 ${-6-i*16}Q-66 ${-22-i*16} -54 ${-22-i*16}H54Q66 ${-22-i*16} 58 ${-6-i*16}z" fill="${['#cfdcea','#dfe8f2','#eef3f8'][i]}" stroke="#3a2417" stroke-width="3.5"/>`).join('')}<path d="M-40 -44l12 -8M0 -44l12 -8M36 -44l12 -8" stroke="#9fb4cf" stroke-width="3"/></g>`,
  shortS=(x,y)=>`<ellipse cx="${x}" cy="${y-4}" rx="52" ry="11" fill="#14260f" opacity=".4"/><g stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round"><path d="M${x-30} ${y-118}H${x+30}V${y-3}H${x-30}z" fill="#b87a3e"/><path d="M${x-30} ${y-95}h60M${x-30} ${y-72}h60M${x-30} ${y-49}h60M${x-30} ${y-26}h60" stroke-width="2.5"/><path d="M${x-30} ${y-118}h10v115h-10zM${x+20} ${y-118}h10v115h-10z" fill="#cf9450"/></g>`,
  SIDE={b:['The back',165,105,222,265],l:['The left side',54,120,98,290],r:['The right side',436,105,102,330],f:['The front',70,395,314,110]},
  onF=(x,y,w,h)=>near(x-229,y-487,w,h),
  WN={w:'a wooden wall',c:'canvas',l:'canvas, loose at the bottom',s:'a bedsheet',b:'a short wooden wall'},
  wstr=()=>Object.entries(o.w).map(q=>q.join(':')).join(','),
  /* enough walls: two and a third, which can be short. A wall that blows about doesn't count */
  stands=()=>{const V=Object.values(o.w),f=V.filter(x=>x==='w'||x==='c').length;return f>2||f===2&&V.includes('b')},
  setW=()=>{const v=Object.values(o.w),n=v.filter(x=>x!=='b').length;o.walls=['','two','two','three','four'][n];o.mat=v.some(x=>x==='c'||x==='l')&&!v.includes('w')?'canvas':'wood';o.tied='both'},
  did=x=>{if(o.did[o.did.length-1]!==x)o.did.push(x)},
  /* when the walls don't stand, whatever is on the roof wasn't laid on walls: fresh 0 */
  unlay=()=>{if(!stands())o.roof.forEach(p=>p.f=0)},
  /* all I've done so far, as a short string, because a stage is remembered by its answer */
  pack=to=>[to,wstr(),str(o.roof),str(o.heap),o.did.join('.')].join('|'),
  read=x=>!x||x==='-'?[]:x.split('_').map(y=>{const[k,d,a,b,f]=y.split('.');return{k,d:+d,x:+a,y:+b,f:+f}}),
  unpack=v=>{const[to,w,rf,hp,dd]=v.split('|');o.w=w?Object.fromEntries(w.split(',').map(x=>x.split(':'))):{};o.roof=read(rf);o.heap=read(hp);o.did=dd?dd.split('.'):[];setW();laid();return to},
  gateS=(x,y)=>`<ellipse cx="${x}" cy="${y-4}" rx="66" ry="11" fill="#14260f" opacity=".4"/><g stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round"><path d="M${x-58} ${y-112}h14v108h-14zM${x+44} ${y-112}h14v108h-14z" fill="#b87a3e"/>${[-38,-20,-2,16].map(i=>`<path d="M${x+i} ${y-84}l8 -12l8 12v76h-16z" fill="#f4ead2"/>`).join('')}<path d="M${x-44} ${y-66}h88v9h-88zM${x-44} ${y-30}h88v9h-88z" fill="#e4d3ac"/></g>`,
  /* from the front: I put walls up, take them down, tie them, and lift the whole roof off or on. Nobody says anything about it until the Rabbi has the photo */
  front=async no=>{laid();const old=o.was;o.was=1;return unpack(await stage({say:no||old?'':'Everything is in the yard. I build it in any order I like.',sub:no||old?'':'A sukkah has at least two walls and part of a third. Its roof is the sechach: cut branches.',start:ui=>{if(no){helped('suk');ui.say(no[0],no[1]+(o.asked>1?'':` Or I go out by the gate, and eat in ${pal}’s sukkah.`),1)}},
    things:()=>{const roofed=o.roof.length,[a,b,w,h]=near(-215,-505,530,105);return[...Object.entries(o.w).map(([s,m])=>{const[n,...r]=SIDE[s],[x,y,w,h]=onF(...r);return{k:'on'+s,x,y,w,h,name:`${n}: ${WN[m]}. I take it down`,still:1,dot:0,tap:ui=>{delete o.w[s];unlay();A.cloth();ui.draw();ui.say('')}}}),
     roofed&&{k:'lift',x:a,y:b,w,h,name:'The roof. I lift the branches off',still:1,tap:ui=>{o.heap=o.roof;o.roof=[];laid();A.cloth();ui.draw();ui.say('The branches are on the grass.')}},
     thing('wood','A wooden wall',-262,140,lie('planks',-262,140,130),130),thing('short','A short wooden wall',-140,140,shortS(-140,140),96,130),thing('canvas','A canvas wall',-10,140,roll(-10,140),140,90),thing('sheet','A bedsheet',140,140,sheetS(140,140),140,90),
     {...thing('rope','A rope, to tie along the bottom',262,135,'<ellipse cx="262" cy="126" rx="52" ry="10" fill="#14260f" opacity=".4"/><g fill="none"><ellipse cx="262" cy="104" rx="38" ry="20" stroke="#3a2417" stroke-width="18"/><ellipse cx="262" cy="104" rx="38" ry="20" stroke="#c39a62" stroke-width="11"/><path d="M296 112q18 10 26 22" stroke="#3a2417" stroke-width="11" stroke-linecap="round"/><path d="M296 112q18 10 26 22" stroke="#c39a62" stroke-width="5.5" stroke-linecap="round"/></g>',124,90)},
     o.heap.length?thing('heap','The branches I lifted off. I lay them on again',-215,290,lie('palm',-215,290,190),190,120):{...thing('palm','Branches, poles and beams. I lay them from above',-215,290,lie('bamboo',-245,280,120)+lie('palm',-195,292,150),200,120),still:1,tap:ui=>{A.tick();ui.done(pack('top'))}},
     {...thing('eye',EYE[0],-45,290,inYard?eyeS(-45,235,.8):'',116,116),still:1,dot:0,tap:ui=>{A.tick();ui.done(pack('top'))}},
     {...thing('phone','My phone. I send my Rabbi a photo',90,290,phoneS(90,290),110,115),still:1,tap:ui=>{A.tone(1400,.05,.1);A.tick();ui.done(pack('photo'))}},
     o.asked&&{...thing('gate',`The gate. I go and eat in ${pal}’s sukkah`,235,290,gateS(235,290),140,125),still:1,tap:ui=>{A.latch();ui.done(pack('gate'))}}].filter(Boolean)},
    places:k=>k==='rope'||k==='heap'?{all:[...onF(30,40,520,460),'The sukkah']}:Object.fromEntries(Object.entries(SIDE).filter(([s])=>!o.w[s]).map(([s,[n,...r]])=>[s,[...onF(...r),n]])),
    drop:(k,p,ui)=>{if(k==='heap'){const ok=stands()?1:0;o.roof=o.heap.map(x=>({...x,f:ok}));o.heap=[];did('again');laid();A.cloth();ui.say('');return 1}
     if(k==='rope'){let n=0;for(const s in o.w)if(o.w[s]==='l'){o.w[s]='c';n=1}if(!n){ui.say(Object.values(o.w).includes('s')?'The sheet is too thin to tie down. It still blows about.':'There’s nothing to tie yet.');return 0}did('tied');A.cloth();ui.say('');return 1}
     o.w[p]={wood:'w',short:'b',canvas:'l',sheet:'s'}[k];did('wall');unlay();if(k==='canvas'||k==='sheet')A.noise(900,.5,.07,0,.6);else A.noise(300,.1,.12,.1);ui.say('');return 1}}))};

 /* ---- the sechach, from straight above. The frame is 620 by 480, about 3 metres by 2.3, and everything lies on it where I put it. A tap turns a branch, and a second tap takes it off.
    Wooden beams: under a tefach wide, about 7.5 cm, is good for everybody; planks of 4 tefachim, about 30 cm, look like a ceiling and aren't used, and today we're strict
    with narrower planks as well. Peninei Halacha, Sukkot 2:4 (SA 629:18, MB 49). Branches rest on wooden beams, 2:5. More shade than sun, 2:3.
    Stars needn't show (2:3, SA 631:3). Rain has to be able to come through: some say that without that it isn't valid, and we follow them (2:3, MB 631:6); Sam, 1 January 2027 ---- */
 const TW=620,TH=480,GOOD={palm:.85,bamboo:.72,beam:.58},SLOT=[[0,60],[0,180],[0,300],[0,420],[0,120],[0,240],[0,360],[1,110],[1,310],[1,510],[1,210],[1,410]],
  BADAT={plank:[310,240],plastic:[420,150],iron:[190,330],card:[200,130],vine:[470,350]},BSZ={plank:[700,70],plastic:[300,220],iron:[250,180],card:[210,160],vine:[330,150]},
  /* one piece, lying across, about its own middle. d: dark, for its shadow on the grass */
  piece=(k,d)=>{const c=(a)=>d?'#0d1a08':a,ink=d?'none':'#2c3d16';
   if(k==='palm'){let a='',b='';for(let i=0;i<24;i++){const x=-318+i*27,L=i>20?30:50;a+=`M${x} 0C${x+6} -16 ${x+L*.5} ${-L*.9} ${x+L*.9} ${-L}C${x+L*.95} -26 ${x+38} -12 ${x+30} 0z`;b+=`M${x+8} 0C${x+14} 16 ${x+8+L*.5} ${L*.9} ${x+8+L*.9} ${L}C${x+8+L*.95} 26 ${x+46} 12 ${x+38} 0z`}return`<g stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"><path d="${a}" fill="${c('#8aa83f')}"/><path d="${b}" fill="${c('#6f9032')}"/></g><path d="M-335 3L345 0" stroke="${c('#5b4a1e')}" stroke-width="9" stroke-linecap="round"/><path d="M-335 2L345 -1" stroke="${c('#c9c26a')}" stroke-width="4"/>`}
   if(k==='bamboo')return[-36,-12,12,36].map((y,i)=>d?`<path d="M-335 ${y-8}H340V${y+8}H-335z" fill="#0d1a08"/>`:pic('s_pole',-338+i*7,y-10,674,20,'preserveAspectRatio="none"')).join('');
   if(k==='beam')return[-36,-12,12,36].map((y,i)=>`<path d="M${-340+i*6} ${y-7}H${330+i*5}V${y+7}H${-340+i*6}z" fill="${c('#c48a4c')}" stroke="${d?'none':'#3a2417'}" stroke-width="3"/>`+(d?'':`<path d="M-320 ${y-1}H180M-60 ${y+3}H320" stroke="#8f5c2c" stroke-width="1.6"/>`)).join('');
   if(k==='plank')return`<path d="M-345 -34H345V34H-345z" fill="${c('#b87a3e')}" stroke="${d?'none':'#3a2417'}" stroke-width="4"/>`+(d?'':'<path d="M-340 -18Q-80 -26 335 -16M-340 2Q-200 14 -90 2T335 4M-340 20Q60 10 335 22" stroke="#7d4d22" stroke-width="2.5" fill="none"/><ellipse cx="120" cy="2" rx="20" ry="9" fill="#9a622c" stroke="#7d4d22" stroke-width="2.5"/>');
   if(k==='plastic')return`<path d="M-150 -104L148 -110L152 106L-146 110z" fill="${c('#4fb3e6')}" opacity="${d?1:.86}" stroke="${d?'none':'#1f5e86'}" stroke-width="4"/>`+(d?'':'<path d="M-50 -106V108M52 -108V106M-148 -2H150" stroke="#2b86b8" stroke-width="3"/><path d="M-120 -80l60 -10M70 50l50 -8" stroke="#dff4ff" stroke-width="7" stroke-linecap="round"/>');
   if(k==='iron')return`<path d="M-125 -90H125V90H-125z" fill="${c('#a9b0b3')}" stroke="${d?'none':'#3a3a40'}" stroke-width="4"/>`+(d?'':[...Array(8)].map((_,i)=>`<path d="M${-110+i*31} -88V88" stroke="#6d7579" stroke-width="7"/><path d="M${-101+i*31} -88V88" stroke="#dfe5e6" stroke-width="5"/>`).join(''));
   if(k==='card')return`<path d="M-105 -76L102 -80L106 78L-100 80z" fill="${c('#cf9f68')}" stroke="${d?'none':'#5a3a1c'}" stroke-width="4"/>`+(d?'':'<path d="M-2 -78V79M-103 -30H104" stroke="#a87743" stroke-width="3"/><path d="M-22 -79H20V-52H-22z" fill="#e2c08c"/>');
   /* still growing: its stem runs down off the roof to the ground */
   return`<path d="M168 190Q150 120 60 60T-150 -50M60 60Q20 -10 90 -60M-40 10Q-90 50 -140 50" fill="none" stroke="${c('#5b3d1e')}" stroke-width="9" stroke-linecap="round"/>`+[[-150,-50],[-110,-36],[-70,-14],[-30,14],[10,30],[44,54],[84,76],[120,112],[150,150],[40,10],[60,-36],[92,-62],[-84,34],[-140,52],[-10,-8],[-118,-62]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) rotate(${i*47})" d="M0 0Q-26 -8 -20 -32L-6 -26L0 -44L8 -26L22 -32Q26 -8 0 0z" fill="${c(i%2?'#4f8a38':'#6ba54a')}" stroke="${d?'none':'#24451a'}" stroke-width="2.5"/>`).join('')},
  lay=(p,d)=>`<g transform="translate(${p.x} ${p.y})${p.d?' rotate(90) scale(.79 1)':''}">${piece(p.k,d)}</g>`,
  str=l=>l.map(p=>[p.k,p.d,p.x,p.y,p.f].join('.')).join('_')||'-',
  /* how much shade: a grid over the roof. m: how deep the branches lie; gap: the widest open strip from side to side, 48 being 3 tefachim (2:11) */
  roofOf=()=>{const G=o.roof.filter(p=>GOOD[p.k]);let sh=0,m=0,n=0;const row=[];for(let y=6;y<TH;y+=12)for(let x=10;x<TW;x+=20){let t=1;for(const p of G)if(Math.abs(p.d?x-p.x:y-p.y)<48){t*=1-GOOD[p.k];m++}n++;sh+=1-t;if(t<1)row[(y-6)/12]=1}let g=0,gap=0;for(let i=0;i<40;i++){g=row[i]?0:g+12;gap=Math.max(gap,g)}return{sh:sh/n,m:m/n,gap}};
 /* the same roof from the side, in the yard: Painter's eight thicknesses, and what shouldn't be there lying on top */
 function laid(){const G=o.roof.filter(p=>GOOD[p.k]),{sh,m}=roofOf(),n=G.length;o.sech=new Set(G.map(p=>p.k==='beam'?'bamboo':p.k));o.thick=!n?0:m>1.5?8:sh<.53?Math.min(3,n):Math.min(6,Math.max(4,n));
  o.odd=o.roof.filter(p=>!GOOD[p.k]).map(p=>lay(p)).join('')}
 const rain=()=>roofOf().m<=1.5,
  T0=[140,96],
  /* the yard from straight above, used both for trying the spots and for laying the roof. bare: only the frame */
  fromAbove=bare=>{const thick=!rain(),W0=o.w,ed=(s,m)=>{const H={b:[-20,-50,660,38],f:[-20,492,660,38],l:[-50,-20,38,520],r:[632,-20,38,520]}[s],v=s==='l'||s==='r';let[x,y,w,h]=H;if(m==='b')v?(h=130,y=s==='l'?370:-20):w=130;
     const col={w:'#a5692f',b:'#a5692f',c:'#efe2c2',l:'#efe2c2',s:'#f2f5f8'}[m],wob=m==='s'||m==='l',bar=(x,y,w,h)=>wob?v?`<path d="M${x} ${y}q30 ${h/8} 4 ${h/4}t-6 ${h/4}t10 ${h/4}t-4 ${h/4}h${w}q-14 ${-h/8} 2 ${-h/4}t4 ${-h/4}t-8 ${-h/4}t0 ${-h/4}z" fill="${col}" stroke="#3a2417" stroke-width="3.5"/>`:`<path d="M${x} ${y}q${w/8} 30 ${w/4} 4t${w/4} -6t${w/4} 10t${w/4} -4v${h}q${-w/8} -14 ${-w/4} 2t${-w/4} 4t${-w/4} -8t${-w/4} 0z" fill="${col}" stroke="#3a2417" stroke-width="3.5"/>`
       :`<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${col}" stroke="#3a2417" stroke-width="3.5"/>`+[...Array(Math.floor((v?h:w)/44))].map((_,i)=>v?`<path d="M${x} ${y+30+i*44}h${w}" stroke="#3a2417" stroke-width="2" opacity=".6"/>`:`<path d="M${x+30+i*44} ${y}v${h}" stroke="#3a2417" stroke-width="2" opacity=".6"/>`).join('');
     return s==='f'&&m!=='b'?bar(x,y,205,h)+bar(455,y,185,h):bar(x,y,w,h)};
   return`<svg x="-1400" y="-1300" width="3700" height="4000" viewBox="330 1420 700 640" preserveAspectRatio="none">${pic('yd',0,0,1370,2064)}</svg><g transform="translate(${T0[0]} ${T0[1]})"><path d="M-34 -34H654V524H-34z" fill="#14260f" opacity=".16"/>${Object.entries(W0).map(([s,m])=>ed(s,m)).join('')}
    ${bare?'':`<ellipse cx="316" cy="252" rx="152" ry="96" fill="#14260f" opacity=".3"/>${[[200,150],[420,150],[200,338],[420,338]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="25" fill="#a5713f" stroke="#3a2417" stroke-width="3.5"/>`).join('')}<path d="M172 172H448V316H172z" fill="#fbf3e0" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><path d="M184 184H436V304H184z" fill="none" stroke="#d9c69c" stroke-width="3"/>${[[286,232,-14],[318,262,-14]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})" stroke="#3a2417" stroke-width="2.6"><ellipse rx="42" ry="17" fill="#b9752e"/><path d="M-30 -8q12 8 8 20M-10 -14q14 10 8 28M12 -14q12 12 6 27M30 -9q6 10 0 17" fill="none" stroke="#6b3f16"/></g>`).join('')}<circle cx="404" cy="220" r="17" fill="#d5dade" stroke="#3a2417" stroke-width="3"/><circle cx="404" cy="220" r="10" fill="#6d1f33"/>`}
    <clipPath id="tin"><path d="M0 0H620V480H0z"/></clipPath><g clip-path="url(#tin)"><g transform="translate(20 26)" opacity=".36">${o.roof.map(p=>lay(p,1)).join('')}</g>${thick?'<path d="M0 0H620V480H0z" fill="#0a1406" opacity=".86"/>':''}</g>
    <path d="M-10 -10H630V490H-10z" fill="none" stroke="#3a2417" stroke-width="24"/><path d="M-10 -10H630V490H-10z" fill="none" stroke="#cf9450" stroke-width="17"/>${[[-10,-10],[630,-10],[-10,490],[630,490]].map(([x,y])=>`<path d="M${x-20} ${y-20}h40v40h-40z" fill="#dba35c" stroke="#3a2417" stroke-width="4"/>`).join('')}</g>`},
  /* what is over the sukkah, seen from above: the tree, the house's roof, or the line */
  over=()=>{const tr=[[560,-20,110],[640,90,120],[500,40,80],[690,-70,130],[600,170,70],[430,-40,70]],blob=(x,y,r,i)=>`transform="translate(${x} ${y}) rotate(${i*33}) scale(${r/100})" d="M-100 0Q-110 -60 -56 -66Q-40 -112 10 -98Q66 -104 76 -56Q118 -20 90 24Q92 78 36 80Q0 112 -42 84Q-100 72 -100 0z"`,
    shade=s=>`<clipPath id="tin2"><path d="M-20 -20H640V500H-20z"/></clipPath><g clip-path="url(#tin2)"><g transform="translate(-34 44)" fill="#0a1406" opacity=".42">${s}</g></g>`;
   return`<g transform="translate(${T0[0]} ${T0[1]})" pointer-events="none">${o.spot==='tree'?shade(tr.map((t,i)=>`<path ${blob(...t,i)}/>`).join(''))+tr.map(([x,y,r],i)=>`<path ${blob(x,y,r,i)} fill="${i%2?'#5f8f37':'#749f3f'}" stroke="#2c4418" stroke-width="5"/><path transform="translate(${x} ${y}) rotate(${i*33}) scale(${r/100})" d="M-50 -20q20 -24 40 0M10 -50q20 -20 40 4M0 30q22 -22 44 2M-54 40q20 -20 36 2" fill="none" stroke="#3d5d22" stroke-width="5"/>`).join('')
    :o.spot==='roof'?`<g transform="scale(-1 1)">${shade('<path d="M-260 -40H-150V560H-260z"/>')}</g><path d="M-1200 -900H190V1900H-1200z" fill="#c4643c" stroke="#3a2417" stroke-width="5"/>${[...Array(40)].map((_,i)=>`<path d="M-1200 ${-380+i*52}H190" stroke="#8a3f22" stroke-width="5"/>`).join('')}${[...Array(6)].map((_,i)=>`<path d="M${170-i*62} -900V1900" stroke="#8a3f22" stroke-width="2.5" opacity=".6"/>`).join('')}<path d="M190 -900V1900" stroke="#f0ead8" stroke-width="18"/>`
    :o.spot==='line'?`${shade('<path d="M-1200 116L1900 56L1900 64L-1200 126z"/>')}<path d="M-1200 120L1900 60" stroke="#3a2417" stroke-width="8"/><path d="M-1200 120L1900 60" stroke="#e9dcc0" stroke-width="4"/>`
    :o.spot==='wall'?'<path d="M-1200 -900H1900V-56H-1200z" fill="#8a9a5a" opacity=".9"/><path d="M-1200 -84H1900V-50H-1200z" fill="#e6c79a" stroke="#3a2417" stroke-width="5"/>'
    :o.spot==='bins'?`<g stroke="#3a2417" stroke-width="5" stroke-linejoin="round">${[[-136,60,'#3f6a4a'],[-136,190,'#4a4e57'],[-136,320,'#3f6a4a']].map(([x,y,f])=>`<path d="M${x} ${y}h92v112h-92z" fill="${f}"/><path d="M${x+10} ${y+14}h72v84h-72z" fill="none" stroke="#1d2620" stroke-width="3.5"/><path d="M${x-10} ${y+12}v88" stroke-width="9"/>`).join('')}<path d="M-96 452q-34 30 -8 62t66 4q26 -34 -2 -62q-26 -18 -56 -4z" fill="#3b3b44"/></g>`:''}</g>`},
  pileS=(k,x,y,w)=>{if(k==='palm'||k==='bamboo'||k==='plastic'||k==='iron'||k==='card'||k==='vine')return lie(k,x,y,w);
   return k==='beam'?`<ellipse cx="${x}" cy="${y-6}" rx="92" ry="14" fill="#14260f" opacity=".4"/>`+[0,1,2,3,4].map(i=>`<path d="M${x-88+i%2*6} ${y-20-i*14}l150 -16l16 5v9l-150 17l-16 -5z" fill="${i%2?'#d29a58':'#c48a4c'}" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/>`).join('')
    :`<ellipse cx="${x}" cy="${y-6}" rx="84" ry="13" fill="#14260f" opacity=".4"/>`+[0,1].map(i=>`<path d="M${x-78+i*5} ${y-38-i*24}L${x+40+i*5} ${y-76-i*24}L${x+80+i*5} ${y-58-i*24}V${y-42-i*24}L${x-36+i*5} ${y-4-i*24}L${x-78+i*5} ${y-22-i*24}z" fill="#b87a3e" stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x-78+i*5} ${y-38-i*24}L${x-36+i*5} ${y-20-i*24}L${x+80+i*5} ${y-58-i*24}M${x-36+i*5} ${y-20-i*24}V${y-4-i*24}" fill="none" stroke="#3a2417" stroke-width="2.5"/>`).join('')},
  RN={palm:'A palm branch',bamboo:'Bamboo poles',beam:'Narrow wooden beams',plank:'A wide plank',plastic:'A plastic sheet',iron:'An iron sheet',card:'Cardboard',vine:'The vine, still growing'};
 let pt0=null;const where=e=>{pt0=[e.clientX,e.clientY,Date.now()]};addEventListener('pointerup',where,true);
 const top=async no=>{laid();const PL={palm:[112,820],bamboo:[310,820],beam:[515,815],plank:[110,985],plastic:[285,985],iron:[450,985],card:[615,985],vine:[790,985]},
   free=()=>{for(const[d,v]of SLOT)if(!o.roof.some(p=>GOOD[p.k]&&p.d===d&&Math.abs((d?p.x:p.y)-v)<30))return d?[v,240,1]:[310,v,0];return[310,60+o.roof.length*37%380,0]};
  const v=await byHand({W:900,H:1080,box:[20,36,860,970],back:fromAbove,say:no||o.was2?'':'I look down on it from above, and lay the sechach across.',sub:no||o.was2++?'':'More shade than sun, and rain can come through. A tap turns a branch, and another tap takes it off.',start:ui=>{if(no){helped('suk');ui.say(...no,1)}},
   things:()=>[...o.roof.map((p,i)=>{const[w,h]=GOOD[p.k]?p.d?[108,TH]:[TW,108]:p.k==='plank'&&p.d?[70,TH]:p.d?[BSZ[p.k][1],BSZ[p.k][0]]:BSZ[p.k];return{k:'p'+i,x:T0[0]+Math.max(0,p.x-w/2),y:T0[1]+Math.max(0,p.y-h/2),w:Math.min(w,TW),h:Math.min(h,TH),art:`<g transform="translate(${T0[0]} ${T0[1]})">${lay(p)}</g>`,dot:0,name:RN[p.k]+' on the roof. '+(p.d||!(GOOD[p.k]||p.k==='plank')?'I take it off':'I turn it'),tap:ui=>{A.cloth();if(p.d||!(GOOD[p.k]||p.k==='plank'))o.roof.splice(i,1);else{p.d=1;p.f=stands()?1:0;did('roof');p.x=Math.max(48,Math.min(TW-48,p.x));o.roof.splice(i,1);o.roof.push(p)}ui.draw();ui.say('')}}}),
    ...Object.entries(PL).filter(([k])=>GOOD[k]||!o.roof.some(p=>p.k===k)).map(([k,[x,y]])=>({k,x:x-(GOOD[k]?92:78),y:y-(GOOD[k]?125:125),w:GOOD[k]?184:156,h:135,art:pileS(k,x,y,GOOD[k]?180:k==='vine'?118:150),name:RN[k]})),
    {k:'eye',x:735,y:690,w:140,h:140,art:eyeS(805,758,1,1),name:EYE[1],still:1,dot:0,tap:ui=>{A.tick();ui.done(pack('front'))}},
    {k:'phone',x:640,y:690,w:110,h:140,art:phoneS(692,820),name:'My phone. I take a photo for my Rabbi',still:1,tap:ui=>{A.tone(1400,.05,.1);A.tick();ui.done(pack('photo'))}}],
   places:k=>k[0]==='p'&&+k[1]>=0?{top:[T0[0]-20,T0[1]-20,TW+40,TH+40,'The roof'],off:[20,660,860,340,'The grass']}:{top:[T0[0]-40,T0[1]-40,TW+80,TH+80,'The roof']},
   front:over,
   drop:(k,p,ui)=>{const sv=$('#shul svg');let at=null;if(pt0&&Date.now()-pt0[2]<400&&sv){const z=new DOMPoint(pt0[0],pt0[1]).matrixTransform(sv.getScreenCTM().inverse()),x=z.x-T0[0],y=z.y-T0[1];if(x>-40&&x<TW+40&&y>-40&&y<TH+40)at=[Math.round(Math.max(0,Math.min(TW,x))),Math.round(Math.max(0,Math.min(TH,y)))]}
    A.cloth();const old=k[0]==='p'&&+k[1]>=0?o.roof.splice(+k.slice(1),1)[0]:null;if(old&&p==='off'){ui.say('');return 1}
    const K=old?old.k:k;if(o.roof.length>=18)return 0;const f0=stands()?1:0;did('roof');if(o.heap.length){o.roof.push(...o.heap.map(x=>({...x,f:f0})));o.heap=[];return 1}
    if(GOOD[K]||K==='plank'){const f=!at?GOOD[K]?free():[310,240,0]:old&&old.d?[at[0],240,1]:[310,at[1],0];o.roof.push({k:K,d:f[2],x:f[2]?Math.max(48,Math.min(TW-48,f[0])):310,y:f[2]?240:Math.max(40,Math.min(TH-40,f[1])),f:f0})}
    else{const[w,h]=BSZ[K],c=at||BADAT[K];o.roof.push({k:K,d:0,x:Math.max(w/2-20,Math.min(TW-w/2+20,c[0])),y:Math.max(h/2-20,Math.min(TH-h/2+20,c[1])),f:f0})}ui.say('');return 1}});if(gone())return;
  return unpack(v)};
 const phoneS=(x,y)=>`<ellipse cx="${x}" cy="${y-3}" rx="40" ry="9" fill="#14260f" opacity=".4"/><rect x="${x-28}" y="${y-100}" width="56" height="98" rx="10" fill="#1d1a22" stroke="#0e0c12" stroke-width="4"/><rect x="${x-21}" y="${y-88}" width="42" height="72" rx="4" fill="#9fc6e8"/><circle cx="${x}" cy="${y-52}" r="13" fill="none" stroke="#fff" stroke-width="5"/>`;

 /* ---- the photo. Sam: "Then the photo to the Rabbi. If you get it right you get the sukkah badge. If not he tells you what's wrong." One thing at a time, and I go back to that very part ---- */
 const ROOFNO={plank:['The wide plank has to come off. A plank 30 cm wide looks like the ceiling of a house. The narrow beams, under 7.5 cm, are fine.','No wide planks.','They’re like a ceiling. Narrow beams are fine.'],plastic:['The plastic has to come off. Sechach is something that grew from the ground, and plastic never did.','The plastic comes off.','Sechach has to have grown from the ground.'],iron:['The iron sheet has to come off. Sechach is something that grew from the ground, and metal never did.','The iron comes off.','Sechach has to have grown from the ground.'],card:['The cardboard has to come off. It was made into something else, like paper, and then it can’t be sechach.','The cardboard comes off.','It’s been made into something else.'],vine:['The vine is still growing. Sechach has to be cut off from the ground before it’s laid.','The vine comes off.','Sechach has to be cut from the ground.']},
  /* what the Rabbi sees and what I told him, the most serious first, one at a time: [where I put it right, what he says, my own words when I'm back in the yard].
     The bins: where the smell can't be borne it isn't fit for a person to live in, and isn't kosher (2:15, MB 629:38); a sukkah is a place to live in for the week (2:14, Rema 640:4).
     The roof before the walls: some say it isn't valid and we're strict (2:13 note 18; Rema 635:1, MB 10). What finishes a sukkah is laying the sechach, so I lift it off and lay it again */
  fault=()=>{const V=Object.values(o.w),full=V.filter(x=>x==='w'||x==='c').length,b=V.includes('b'),loose=V.filter(x=>x==='s'||x==='l').length,R=roofOf(),odd=o.roof.find(p=>!GOOD[p.k]),sh=V.includes('s');
   if(o.spot==='tree'||o.spot==='roof')return['spot',o.spot==='tree'?'It’s a lovely tree, and a sukkah can’t stand under it. Over the sechach there has to be open sky.':'It’s too close to the house. The edge of the roof hangs over it, and over the sechach there has to be open sky.','It has to be under the open sky.','Where else?'];
   if(o.spot==='bins')return['spot','Not beside the bins. We live in the sukkah for the week, and where the smell can’t be borne it isn’t fit to live in, and it isn’t kosher.','It can’t stand where the smell can’t be borne.','Where else?'];
   if(!stands())return loose&&(full+loose>2||full+loose===2&&b)?['front',sh?'The bedsheet blows about. A wall has to stand in an ordinary wind, so it can’t count as one.':'The canvas is only tied at the top, and the bottom blows about. Tie it along the bottom as well, and it’s a wall.',...sh?['The sheet doesn’t count as a wall.','It has to stand in an ordinary wind.']:['The canvas is loose at the bottom.','I tie it there as well.']]
     :['front',(V.length?'There aren’t enough walls yet. ':'I can’t see any walls. ')+'A sukkah needs at least two, and a third of about 56 cm or more.','It needs two walls, and a third that can be short.','Four with a door is best.'];
   if(odd)return['top',...ROOFNO[odd.k]];
   if(!o.roof.length)return['top','There’s no sechach on it yet. The roof is what makes it a sukkah: branches that have been cut, with more shade than sun.','There’s nothing on the roof yet.','Cut branches, with more shade than sun.'];
   if(o.roof.some(p=>!p.f))return['front',(o.asked?'The branches went on before the walls stood. ':'You laid the branches before the walls stood. The walls come first, and the sechach finishes the sukkah. ')+'You don’t have to build it again: lift the branches off, and lay them down again.','The walls come first, and then the sechach.','I lift the branches off, and lay them again.'];
   if(R.m>1.5)return['top','That’s a thick roof, and rain couldn’t get through it. Rain has to be able to come in, or it’s a roof like a house’s. Take some off.','Rain has to be able to come through.','I take some off.'];
   if(R.sh<.53)return['top','There’s still more sun than shade under it. Lay some more across.','There has to be more shade than sun.','I lay some more.'];
   if(R.gap>=48)return['top','There’s an open strip right across the roof, wider than 23 cm. Nobody can sit under that part. Lay something over it.','There’s a strip with nothing over it.','I close it.']},
  /* how I did it, in my own words, from what I really did */
  how=()=>{const V=Object.values(o.w),R=o.roof.length,late=o.roof.some(p=>!p.f);return[!V.length&&!R?'This is the frame.':!R?'The walls are up.':!V.length?'The roof is on.':late?'First the branches, then the walls.':o.did.includes('again')?'The walls, and then I laid the branches again.':'First the walls, then the branches.',
    V.includes('l')?'The canvas is tied at the top.':V.includes('c')?'The canvas is tied top and bottom.':'',V.includes('s')?'The bedsheet hangs from the top.':''].filter(Boolean).join(' ')},
  WHERE={wall:'The neighbours’ wall is beside it and not over it, and that’s fine.',line:'The washing line over it is no trouble.',lawn:'Open sky all over it.'},
  pin=`<svg viewBox="0 0 200 200" width="132" height="132" role="img" aria-label="The sukkah badge, a small round pin" style="display:block;margin:10px auto 4px"><ellipse cx="104" cy="186" rx="76" ry="9" fill="#000" opacity=".18"/><circle cx="100" cy="98" r="86" fill="#c9973c" stroke="#3a2417" stroke-width="4"/><circle cx="100" cy="98" r="74" fill="#9fd0ea" stroke="#3a2417" stroke-width="3"/><clipPath id="pinc"><circle cx="100" cy="98" r="72"/></clipPath><g clip-path="url(#pinc)"><path d="M20 128Q100 108 180 128V180H20z" fill="#7da24a" stroke="#3a2417" stroke-width="3"/><circle cx="146" cy="58" r="11" fill="#ffd977"/></g><g stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round"><path d="M58 82H142V146H58z" fill="#e9c98a"/><path d="M58 98H142M58 114H142M58 130H142" stroke-width="2"/><path d="M86 96H114V146H86z" fill="#6b4320"/><path d="M52 78H62V148H52zM138 78H148V148H138z" fill="#b87a3e"/><path d="M40 80Q48 58 66 64Q78 48 94 60Q108 46 120 60Q138 50 146 66Q160 66 160 82Q140 90 128 82Q114 92 100 82Q86 92 72 82Q56 92 40 80z" fill="#5f8f37"/></g><path d="M48 52Q66 30 92 28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".65"/></svg><b style="display:block;text-align:center">The sukkah badge.</b>`,
  snap=async()=>{const[x,y,,,z]=at();IMG.sukphoto='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(await inside64(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x-330*z} ${y-640*z} ${700*z} ${857*z}" width="700" height="857">${yardArt(o,{table:1})}</svg>`))};
 o.did=[];o.heap=[];o.asked=0;o.was=0;o.was2=0;
 await place();if(gone())return;await next(0);if(gone())return;
 {let to='front',no=0,long=1;
 for(;;){if(to==='front'||to==='top'){to=await(to==='front'?front(no):top(no));no=0;if(gone())return;continue}
  if(to==='gate'){o.gave=1;break}
  const f=fault();boxed(1370,2064,yardArt(o,{table:1}),near(...BOX));await snap();if(gone())return;cap('');
  const p=askPhoto((o.asked?'':'My sukkah. ')+how()+(o.asked?' How’s this?':' Is it all right?'),'sukphoto',f?f[1]:`${WHERE[o.spot]} The walls stand firm, there’s more shade than sun, and rain can come through. It’s a kosher sukkah.${pin}`);
  (async()=>{while(!gone()&&!$('[data-pd]'))await wait(60);if(gone())return;const u=$('#rp .bub');if(f){A.no();u&&u.classList.add('no')}else{A.good(5);LS.set('badge_sukkah_'+S.who,1);const m=$('#panel .ms1');if(m)m.scrollTop=9999}})();
  await p;if(gone())return;if(!f)break;o.asked++;await next(0);if(gone())return;no=f.slice(2);
  /* to move it I lift the branches off first */
  if(f[0]==='spot'){o.heap=[...o.heap,...o.roof];o.roof=[];laid();await place(no);if(gone())return;await next(0);if(gone())return;no=0;to='front'}else to=f[0]}}
 removeEventListener('pointerup',where,true);

 /* ---- and then I decorate it: no wrong answer ---- */
 const DC={chain:['The paper chains',-240,140],pics:['The children’s pictures',-75,140],fruit:['The fruit on strings',90,140],lights:['The fairy lights',245,140]};
 o.seen={table:1};
 if(!o.gave){await next(0);if(gone())return;
 o.deco=new Set((await stage({say:'Decorating the sukkah is a mitzvah too.',
  things:()=>Object.entries(DC).filter(([k])=>!o.deco.has(k)).map(([k,[n,x,y]])=>thing(k,n,x,y,lie(k,x,y,140),140,110)),
  bar:()=>o.deco.size?['That’s how I want it',ui=>ui.done([...o.deco].join(','))]:0,
  places:()=>({top:[...near(-240,-530,580,420),'Inside the sukkah']}),drop:(k,p,ui)=>{o.deco.add(k);A.cloth();ui.say(o.deco.size===1?'I hang it close under the roof, within about 30 cm of the sechach.':'');if(o.deco.size===4)ui.wait(1500).then(()=>ui.done([...o.deco].join(',')));return 1}})).split(','));if(gone())return;}

 /* ---- the etrog. Painter's stall, with its boxes empty, and our own six etrogim in them. Sam, 1 January 2027: "let me look at all of them before choosing. Give her the option
    of buying her own or not." I pick up any of them, turn it round and look close, and nobody says anything until I take one to the counter ---- */
 const PRICE={broken:150,never:150,scab:120,spot:150,small:150,fine:200},order=shuffle(Object.keys(ETR)),P6=[[186,962],[364,962],[546,962],[155,1118],[366,1118],[570,1118]],
  doorS=`<g stroke="#3a2417" stroke-linejoin="round"><path d="M6 300H236V890H6z" fill="#8a5a32" stroke-width="5"/><path d="M26 320H216V890H26z" fill="#a9713f" stroke-width="4"/><path d="M50 346H192V720H50z" fill="#bfe0ef" stroke-width="4"/></g><path d="M52 610Q120 580 190 604V718H52z" fill="#c9b893"/><path d="M52 560Q86 520 120 548T190 540V606Q120 582 52 612z" fill="#6f9a4a"/><path d="M70 370L120 352M74 420L160 372" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/><path d="M121 346V720M50 520H192" stroke="#8a5a32" stroke-width="8"/><circle cx="200" cy="762" r="11" fill="#e0b64c" stroke="#3a2417" stroke-width="3.5"/>`,
  stall0='<rect x="-3000" y="-3000" width="7000" height="4300" fill="#c79a72"/><rect x="-3000" y="1290" width="7000" height="3000" fill="#7a3f20"/>',
  shop=gap=>boxed(900,1350,stall0+pic('stall',0,0,900,1350)+(W?`<clipPath id="ctr"><rect x="-200" width="1300" height="882"/></clipPath><g clip-path="url(#ctr)">${thingS('door','The door. I go out without a set',6,300,230,582,doorS,[120,640])}</g>`:'')+order.map((k,i)=>k===gap?'':thingS('e_'+k,'Etrog '+(i+1),P6[i][0]-86,P6[i][1]-78,172,158,etrog(k,...P6[i],.9),[P6[i][0],P6[i][1]+92])).join(''),[40,430,820,840],1),
  /* the other side of one. The marks are only on one side of it, and the tip shows from everywhere */
  side=(k,t)=>{const j=t?k:k==='scab'||k==='spot'?'fine':k;return t?etrog(j,0,0,2.5):`<g transform="scale(-1 1)">${etrog(j,0,0,2.5)}</g>`},
  FAULT={broken:[300,62,46],spot:[322,112,40],small:[205,250,118]},
  close=(k,t,near1,told)=>boxed(600,760,`<svg x="-1200" y="-900" width="3000" height="2600" viewBox="640 1230 60 52" preserveAspectRatio="none">${pic('stall',0,0,900,1350)}</svg><rect x="-1200" y="-900" width="3000" height="2600" fill="#b5713c" opacity=".55"/>`
    +(near1?`<clipPath id="lens"><circle cx="300" cy="235" r="212"/></clipPath><circle cx="300" cy="235" r="212" fill="#c98b55"/><g clip-path="url(#lens)"><g transform="translate(300 ${k==='small'?320:440}) scale(2.05)">${side(k,t)}</g></g><circle cx="300" cy="235" r="212" fill="none" stroke="#3a2417" stroke-width="22"/><circle cx="300" cy="235" r="212" fill="none" stroke="#c9a04a" stroke-width="13"/>`
     :`<g transform="translate(${told&&k==='small'?'205 250':'300 240'})">${side(k,t)}</g>`)
    +(told?(k==='small'?pic('et_egg',352,141,145,205):'')+`<circle cx="${FAULT[k][0]}" cy="${FAULT[k][1]}" r="${FAULT[k][2]}" fill="none" stroke="#fff" stroke-width="13"/><circle cx="${FAULT[k][0]}" cy="${FAULT[k][1]}" r="${FAULT[k][2]}" fill="none" stroke="#c0392b" stroke-width="7"/>`
     :thingS('turn',`The etrog${t?': '+ESEE[k]:', from the other side'}. I turn it round`,120,40,360,400,'',0)+(near1?'':`<ellipse cx="62" cy="392" rx="34" ry="8" fill="#3a2417" opacity=".3"/>`+pic('et_egg',30,300,64,90)))
    +`<clipPath id="lady"><circle cx="470" cy="600" r="92"/></clipPath>`
    +`<svg x="30" y="510" width="180" height="170" viewBox="272 1040 186 210" preserveAspectRatio="xMidYMid slice">${pic('stall',0,0,900,1350)}</svg>`+thingS('back','Its box. I put it back',30,500,180,200,'',[120,682])
    +(told?'':thingS('lens',near1?'The magnifying glass. I put it down':'The magnifying glass. I look closer',232,520,130,180,`<ellipse cx="300" cy="684" rx="48" ry="8" fill="#3a2417" opacity=".3"/><path d="M300 612V676" stroke="#3a2417" stroke-width="24" stroke-linecap="round"/><path d="M300 612V676" stroke="#8a5a32" stroke-width="15" stroke-linecap="round"/><circle cx="300" cy="570" r="44" fill="#e8f4fa" fill-opacity=".75" stroke="#3a2417" stroke-width="15"/><circle cx="300" cy="570" r="44" fill="none" stroke="#c9a04a" stroke-width="8"/><path d="M276 562Q282 544 302 542" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,[300,570]))
    +(told?'':`<circle cx="470" cy="600" r="92" fill="#e9d3ac"/><g clip-path="url(#lady)"><svg x="370" y="500" width="200" height="200" viewBox="330 450 260 260">${pic('stall',0,0,900,1350)}</svg></g><circle cx="470" cy="600" r="92" fill="none" stroke="#3a2417" stroke-width="5"/>`+thingS('give','The lady at the counter. I take this one to her',370,500,200,200,'',[470,682])),[20,20,560,710]);
 o.own=0;await next(720,shop);if(gone())return;
 {let c='At the Judaica shop the etrogim lie in their open boxes.',s=W?'Women aren’t obliged to take the four species. I can buy a set, or go out without one.':'I can pick up as many as I like.';
  for(;;){q=await pickOne(c,s,[]);if(gone())return;if(q==='door'){A.step();break}
   const k=q.slice(2);let t=0,n=0;A.tick();
   for(;;){close(k,t,n);q=await pickOne(`R${PRICE[k]}, with its lulav, hadassim and aravot.`,'I can turn it round, look closer, put it back, or take it to the counter.',[]);if(gone())return;if(q==='turn'){t^=1;A.cloth()}else if(q==='lens'){n^=1;A.tick()}else break}
   c='Which shall I look at next?';s='';
   if(q==='back'){A.tick();shop();continue}
   if(EBAD[k]){close(k,1,0,1);A.no();helped('suk');wrongCap();q=await pickOne(EBAD[k],'I put it back.',[]);if(gone())return;A.tick();shop();continue}
   o.etrog=k;o.own=1;A.good(3);break}
  const PRAISE={never:'“That one grew without a tip. It’s fully kosher. People are often surprised.”',scab:'“That’s a kosher one. A brown mark like that is common. It’s less beautiful, so I ask less for it.”',fine:'“A beautiful one. It costs a third more, and up to a third more is a good thing to spend on a nicer set.”'};
  if(o.own){shop(o.etrog);say(PRAISE[o.etrog],'She lays it in a box, and the lulav, hadassim and aravot beside it.');await pause(4200);if(gone())return}}

 /* binding the lulav: three hadassim on the right and two aravot on the left, and the spine of the lulav a tefach above them. The etrog isn't tied in.
    Peninei Halacha, Sukkot 5:2 (ph.yhb.org.il/en/13-05-02). Some place them another way; both are good */
 if(o.own){const B={h1:0,h2:0,h3:0,a1:0,a2:0},XH={h1:[655,610],h2:[735,625],h3:[815,610]},XA={a1:[95,610],a2:[180,625]},inn=c=>Object.keys(B).filter(k=>B[k]&&k[0]===c).length,st={tied:0};
  await next(900);if(gone())return;
  await byHand({W:900,H:900,box:[40,170,830,660],say:'At home I bind the lulav, hadassim and aravot together.',sub:'The hadassim go on the right of the spine, and the aravot on the left.',
   back:()=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#a5713f"/><path d="M-3000 30h7000M-3000 420h7000M-3000 820h7000" stroke="#7d5129" stroke-width="5"/>`+(st.tied?`<ellipse cx="450" cy="700" rx="90" ry="14" fill="#3a2417" opacity=".3"/>${pic('lv_b',337,60,226,661)}`:['a2','a1'].filter(k=>B[k]).map((k,i)=>aravahS(430-i*12,690,-9-i*7)).join('')+['h3','h2','h1'].filter(k=>B[k]).map((k,i)=>hadasS(470+i*11,690,8+i*6)).join('')+palmS(450,710)),
   things:()=>st.tied?[]:[...Object.entries({...XH,...XA}).filter(([k])=>!B[k]).map(([k,[x,y]])=>({k,x:x-41,y:y-250,w:82,h:260,art:k[0]==='h'?hadasS(x,y):aravahS(x,y),name:k[0]==='h'?'A hadas branch':'An aravah branch'})),
    {k:'tie',x:600,y:690,w:130,h:110,art:'<ellipse cx="665" cy="784" rx="60" ry="10" fill="#3a2417" opacity=".3"/><ellipse cx="665" cy="748" rx="50" ry="32" fill="none" stroke="#3a2417" stroke-width="20"/><ellipse cx="665" cy="748" rx="50" ry="32" fill="none" stroke="#b9c56a" stroke-width="13"/><path d="M706 766q20 10 26 24" fill="none" stroke="#3a2417" stroke-width="11" stroke-linecap="round"/><path d="M706 766q20 10 26 24" fill="none" stroke="#b9c56a" stroke-width="6" stroke-linecap="round"/>',name:'A strip of palm leaf, for tying'},
    {k:'etr',x:160,y:670,w:170,h:170,art:boxE(245,760,1,etrog(o.etrog,245,742,.8)),name:'My etrog'}],
   places:()=>({lul:[360,200,180,540,'The lulav']}),
   drop:(k,p,ui)=>{if(k==='etr'){oops(ui,'The etrog isn’t tied in.','It stays by itself, in my other hand.');return 0}
    if(k==='tie'){if(inn('h')<3||inn('a')<2){oops(ui,'Not yet.','There are three hadassim and two aravot.');return 0}st.tied=1;A.cloth();A.good(3);ui.say('The spine of the lulav stands up above the others.','Some people arrange them another way, and that’s fine too.');ui.wait(3600).then(()=>ui.done('tied'));return 1}
    B[k]=1;A.cloth();ui.say('');return 1}});if(gone())return}

 /* ---- the first night ---- */
 const night=(x={})=>'<rect x="-4000" y="-4000" width="9000" height="5060" fill="#1a2a4c"/><rect x="-4000" y="1060" width="9000" height="6000" fill="#1c3022"/>'+yardArt(o,{night:1,table:1,people:who(S.who+'_stand',-150,44,335)+who(W?'noa1':'ez1',172,40,335),...x}),nbox=()=>near(-250,-540,620,640);
 const friends=()=>boxed(1000,1500,`<rect x="-3000" y="-3000" width="7000" height="3005" fill="#0b1240"/>`+pic('suk_f'+S.who,0,0,1000,1500)+thingS('up','The roof and the night sky',300,380,400,120),[0,250,1000,900]);
 if(o.gave){/* somebody else's sukkah is as good as mine, when they're happy to have me: Peninei Halacha, Sukkot 2:13; SA OC 637:2 */
  Object.assign(o,{w:{l:'w',b:'w',r:'w'},walls:'three',mat:'wood',tied:'both',roof:[],odd:'',thick:5,sech:new Set(['palm']),deco:new Set(['chain','lights','pics'])});
  await next(1150,friends);if(gone())return;await pickOne(`I take my plate to ${pal}’s sukkah. Leah and Josh are there too.`,'The sukkah I eat in doesn’t have to be my own. I look up through the roof.',[]);if(gone())return}
 else{await next(1150,()=>boxed(1370,2064,night({people:who(W?'noa1':'ez1',-150,44,335)})+(()=>{const[a,b,w,h]=near(0,-380,200,330);return thingS('go','The sukkah',a,b,w,h)})(),nbox()));if(gone())return;
  await pickOne(`It’s dark, and the first night of Sukkot. ${pal} is here: “Chag sameach! Show me!”`,W?'As a woman I’m not obliged to sit in the sukkah. When I do, it’s a mitzvah.':'',[]);if(gone())return;A.step();
  /* Painter's table with the friends (Sam, 1 January 2027: "Yes, use it", both) */
  await next(0,friends);if(gone())return;await pickOne('Leah and Josh have come too.','I look up through the roof.',[]);if(gone())return}
 say('The night sky.');A.good(2);await pause(1500);if(gone())return;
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
 /* What hangs in the sukkah is set aside for the mitzvah: nobody eats it, or takes it down to use it, until the end of Simchat Torah. Somebody who wants to must say so before the chag:
    that helps for decorations, and not for the sukkah itself. Peninei Halacha, Sukkot 2:16 (ph.yhb.org.il/en/13-02-16; SA OC 638:1-2).
    Sam, 1 January 2027: "Noa and the apple you need to explain to her that Sukkah decorations are Muktzeh" */
 {const ap=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 -24Q-2 -38 6 -44" fill="none" stroke="#5a3418" stroke-width="5" stroke-linecap="round"/><path d="M3 -32Q12 -46 28 -40Q20 -26 3 -32z" fill="#6f9a3e" stroke="#35511f" stroke-width="2.5"/><path d="M0 -24Q16 -36 29 -24Q42 -8 31 14Q18 36 0 28Q-18 36 -31 14Q-42 -8 -29 -24Q-16 -36 0 -24z" fill="#d2402f" stroke="#4a1a10" stroke-width="3.5"/><path d="M-22 -4Q-22 -16 -12 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`,
   st={told:0,given:0},[Wt,Ht]=META.seat_suk,
   dr=()=>boxed(Wt,Ht,pic('seat_suk',0,0,Wt,Ht)+thingS('pal',pal,350,690,210,205,'',[455,860])+thingS('apple','The apple that hangs in the sukkah',560,560,140,210,`<path d="M630 560V640" stroke="#3a2417" stroke-width="6"/><path d="M630 560V640" stroke="#f4ead2" stroke-width="3"/>${ap(630,688,1.25)}`,[630,690])
    +thingS('bowl','The bowl of apples',140,930,250,190,`<ellipse cx="265" cy="1106" rx="120" ry="15" fill="#3a2010" opacity=".25"/>${ap(215,985,1.1)+ap(318,985,1.1)+ap(266,966,1.15)+(st.given?'':ap(262,1002,1.1))}<path d="M150 1000H380Q370 1100 265 1104Q160 1100 150 1000z" fill="#7fa6c9" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/><path d="M164 1030Q265 1052 366 1030" fill="none" stroke="#dbe9f4" stroke-width="6"/>`,[265,1060])
    +(st.given?`<ellipse cx="520" cy="985" rx="66" ry="13" fill="#3a2010" opacity=".22"/><ellipse cx="520" cy="972" rx="66" ry="17" fill="#fff" stroke="#3a2417" stroke-width="3.5"/>${ap(520,944,1.05)}`:''),[90,540,720,620]),
   TELL=['“What hangs in the sukkah is for the mitzvah. It’s muktzeh until after Simchat Torah. Have one from the bowl.”',''];
  await next(1290,dr);if(gone())return;let c=`Later on, ${pal} looks up at the apple that hangs in ${o.gave?W?'her':'his':'my'} sukkah. “I’m still hungry. Can I have that one?”`,s='';
  while(!st.given){q=await pickOne(c,s,[]);if(gone())return;
   if(q==='apple'){A.no();helped('suk');wrongCap();c='That one stays on its string.';s='It was hung up for the mitzvah, and nobody eats it during the chag.';continue}
   if(q==='pal'){if(!st.told){st.told=1;A.tick();[c,s]=TELL}continue}
   st.given=1;A.tick();dr()}
  if(!st.told){say(...TELL);await pause(3600)}else{say(`${pal}: “Thank you.”`);await pause(1900)}if(gone())return}

 /* ---- the next morning in shul: the lulav ---- */
 await next(560,()=>{shulStand('yt');lulavS()});if(gone())return;
 let have=o.own,mine=o.etrog||'fine';
 if(W&&!o.own){q=await pickOne('The first morning of Sukkot. The woman beside me holds out her set. “It’s yours, on condition that you give it back to me.”','On the first day the set I take has to be my own. Women aren’t obliged, and Ashkenazi women who take it say the bracha.',[['take','“Thank you. It’s mine, and then it’s yours again.”'],['no','“Not today, thank you.”']]);if(gone())return;
  if(q==='take'){have=1;mine='fine';o.lent=1;A.good(2)}}
 const room=`<svg x="-1500" y="-900" width="3512" height="2600" viewBox="0 0 160 240" preserveAspectRatio="xMidYMid slice">${pic('lv_bg',0,0,160,240)}</svg><svg x="-1500" y="420" width="3512" height="1900" viewBox="0 848 900 480" preserveAspectRatio="none">${pic('jshop',0,0,900,1350)}</svg>`,
  both=(i=3,t='translate(26 50) scale(.9)')=>`<g transform="${t}">${held(i,mine)}</g>`,
  /* my right hand with the bundle. away: its spine faces away from me, so the hadassim are on the left */
  right=away=>{const pc=pic('lv_r',-130,0,...META.lv_r);return`<g transform="translate(46 30)">${away?`<svg x="-130" y="290" width="772" height="1008" viewBox="-130 290 772 1008">${pc}</svg><g transform="translate(541 0) scale(-1 1)"><svg x="-130" y="0" width="772" height="290" viewBox="-130 0 772 290">${pc}</svg></g>`:pc}</g>`},
  left=f=>`<g transform="translate(-52 30)">${heldEtrog(mine,f)}</g>`;
 if(have){const st={bun:0,et:0,away:1,flip:0};await next(0);if(gone())return;
  /* the bundle in my right hand with its spine towards me, the etrog in my left, upside down, and then the bracha (5:3) */
  await byHand({W:512,H:728,box:[16,24,480,570],say:o.lent?'It’s mine while I hold it. I stand up, just before Hallel.':'The first morning of Sukkot, in shul. I stand up with my set, just before Hallel.',sub:'I take one in each hand, and then say the bracha from my siddur.',back:()=>room+(st.et&&o.own?boxE(115,515,.88):'')+(st.et?left(st.flip):'')+(st.bun?right(st.away):''),
   things:()=>[{k:'sid',x:214,y:448,w:84,h:78,art:`<ellipse cx="256" cy="524" rx="42" ry="6" fill="#3a2417" opacity=".3"/>${pic('o_siddur',214,448,84,78)}`,name:'My siddur',still:1,tap:ui=>{const e=!st.bun||!st.et?['First the lulav and the etrog, one in each hand.']:st.away?['The spine of the lulav isn’t towards me yet.','I tap it to turn it round.']:!st.flip?['Not yet.','For the bracha the etrog is upside down, and I turn it over after.']:0;if(e)return oops(ui,...e);A.page();ui.done('ready')}},
    st.bun?{k:'bun',x:224,y:20,w:170,h:290,name:st.away?'The lulav. Its spine faces away from me':'The lulav. Its spine faces me',still:1,dot:st.away?undefined:0,tap:ui=>{st.away=st.away?0:1;A.cloth();ui.draw();ui.say(st.away?'Now its spine faces away from me.':'Its spine is towards me, with the hadassim on the right.')}}
     :{k:'bun',x:330,y:520,w:170,h:90,art:`<ellipse cx="390" cy="584" rx="190" ry="12" fill="#3a2010" opacity=".3" transform="rotate(-7 390 584)"/><g transform="translate(386 552) rotate(83) scale(.82)">${pic('lv_b',-82,-240,164,480)}</g>`,name:'The lulav, with its hadassim and aravot'},
    st.et?{k:'etr',x:96,y:300,w:130,h:170,name:st.flip?'The etrog, upside down':'The etrog, the way it grew',still:1,dot:st.flip?0:undefined,tap:ui=>{st.flip=st.flip?0:1;A.tick();ui.draw();ui.say(st.flip?'The etrog is upside down.':'The etrog is the way it grew.')}}:{k:'etr',x:40,y:420,w:150,h:170,art:o.own?boxE(115,515,.88,etrog(mine,115,500,.8)):etrog(mine,115,505,.95),name:'The etrog'}],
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
  /* the whole shul stands for Hallel. Sam, 1 January 2027: "Almost all the men and around 10% of the women" have a lulav and etrog */
  const hal=(lit=[])=>{boxed(1024,1536,`<g transform="translate(0 3070) scale(1 -1)">${pic('shul_yt',0,0,1024,1536)}</g>`+shulUp(S.who,F().out||'','yt')+`<g transform="translate(${W?68:452} 1130) scale(.72)">${pageS(0,L.map(l=>[...l,lit.includes(l[0]),!lit.includes(l[0])]),'Hallel')}</g>`,[W?0:384,780,640,770],1);lulavS()},
   wave=async()=>{for(let i=0;i<3&&!rewinding();i++){$$('#cong [data-lul]').forEach(e=>e.setAttribute('transform','translate(26 -46) rotate(5)'));await wait(190);if(gone())return;$$('#cong [data-lul]').forEach(e=>e.removeAttribute('transform'));await wait(150);if(gone())return}};
  await next(590,()=>hal());if(gone())return;
  let c='We sing all of Hallel, every day of Sukkot. The lulavim move at two of these lines.',s='Which two?';
  while(got.length<2){q=await pickOne(c,s,[]);if(gone())return;s='';if(q==='hatz'){A.no();helped('suk');wrongCap();c='Not at that one. We sing it standing still.';continue}got.push(q);for(let i=0;i<3;i++)A.noise(2600,.16,.06,i*.22,.7);A.tone(q==='hodu'?392:523,.8,.06,0,'triangle');hal(got);wave();c=got.length<2?(have?'I wave, and so does everyone round me.':'All round me the lulavim move.'):''}
  A.good(3);say(have?'I wave there too.':'And there.');await pause(1700);if(gone())return}
 if(o.lent){await next(0,()=>boxed(1000,1500,floor5(0,0)+SCREEN()+manS('fw1',420,1330,400)+`<g transform="translate(742 1216) rotate(14)">${pic('lv_b',-26,-170,52,160)}</g>`+manS('w_shab_pl_back',680,1400,410)+thingS('give','The woman beside me',330,930,180,400),[150,800,700,680]));if(gone())return;
  await pickOne('Hallel is over, and I give her set back.','',[]);if(gone())return;A.cloth();boxed(1000,1500,floor5(0,0)+SCREEN()+manS('fw1',420,1330,400)+`<g transform="translate(452 1196) rotate(10)">${pic('lv_b',-26,-170,52,160)}</g>`+manS('w_shab_pl_back',680,1400,410),[150,800,700,680]);say('“Thank you,” I say.');await pause(1800);if(gone())return}

/* ---- lunch on one of the middle days. There's no Kiddush, so Leishev comes after Hamotzi and before I eat (3:5).
    Women aren't obliged to eat in the sukkah. When they do it's a mitzvah, and Ashkenazi women say Leishev (3:1, ph.yhb.org.il/en/13-03-01).
    Sam, 1 January 2027: "Give the option of Rachel eating inside, but then Josh asks if he can still eat in the sukkah. You can say no and he goes elsewhere, yes and join him,
    or yes and don't join him. Yes and join him gives a hachnasat orchim badge." He knocks before I've washed, so nobody gets up in the middle of a meal with bread ---- */
 o.eat='out';
 const jo=(x,y,H)=>pic('josh_s',x-H*META.josh_s[0]/META.josh_s[1]/2,y-H,H*META.josh_s[0]/META.josh_s[1],H),ra=(x,y,H)=>pic('rach_s',x-H*META.rach_s[0]/META.rach_s[1]/2,y-H,H*META.rach_s[0]/META.rach_s[1],H),
  plateS=(x,y,w=170)=>`<ellipse cx="${x}" cy="${y-4}" rx="${w*.5}" ry="${w*.08}" fill="#3a2010" opacity=".3"/>`+pic('ml_chick',x-w/2,y-w*META.ml_chick[1]/META.ml_chick[0],w,w*META.ml_chick[1]/META.ml_chick[0]);
 if(W&&!o.gave){const[vx,vy]=near(-330,-560,1,1),vz=at()[4],
   /* my kitchen: the table, and the back door, whose lower half is shut. My sukkah stands outside. j: where Josh is, d: what is at the door */
   kit=({sit='',door='',plate='',front=''}={})=>`<rect x="-3000" y="-3000" width="7000" height="4060" fill="#efdfc0"/><path d="M-3000 1056H4000V4000H-3000z" fill="#c08a56"/><path d="M-3000 1120H4000M-3000 1190H4000M-3000 1290H4000" stroke="#96663a" stroke-width="4"/><path d="M-3000 1034H4000V1058H-3000z" fill="#fbf3e0" stroke="#3a2417" stroke-width="3"/>
    <svg x="392" y="250" width="440" height="800" viewBox="${vx} ${vy} ${560*vz} ${560*vz*800/440}" preserveAspectRatio="xMidYMid slice">${yardArt(o,{table:1,sit})}</svg><clipPath id="kdr"><path d="M392 250H832V1050H392z"/></clipPath><g clip-path="url(#kdr)">${door}</g>
    <path d="M392 716H832V1050H392z" fill="#5f8a7a" stroke="#3a2417" stroke-width="5"/><path d="M424 766H596V1016H424zM628 766H800V1016H628z" fill="#6f9c8b" stroke="#3a2417" stroke-width="4"/><path d="M376 700H848V726H376z" fill="#d9a866" stroke="#3a2417" stroke-width="4"/><circle cx="800" cy="745" r="9" fill="#e0b64c" stroke="#3a2417" stroke-width="3"/>
    <path d="M362 222H862V1054H834V250H390V1054H362z" fill="#fbf3e0" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>
    <path d="M60 430H300V442H60z" fill="#a9713f" stroke="#3a2417" stroke-width="3"/><path d="M86 430q-4 -52 22 -52t22 52zM150 430v-44h44v44zM216 430q-2 -36 24 -36t24 36z" fill="#9fb9c9" stroke="#3a2417" stroke-width="3"/>
    <ellipse cx="190" cy="1150" rx="170" ry="20" fill="#3a2010" opacity=".25"/><g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M44 860H64V1150H44zM314 860H334V1150H314z" fill="#a5713f"/><path d="M14 838H366L356 872H24z" fill="#b87a3e"/><path d="M40 800H340L372 840H8z" fill="#cf9450"/></g>${plate}${front}`,
   frame=[0,214,900,1046],atDoor=[372,236,520,560],jb=(k,x,y,H)=>`<ellipse cx="${x}" cy="${y-3}" rx="${H*.17}" ry="${H*.03}" fill="#14260f" opacity=".4"/>`+pic(k,x-H*META[k][0]/META[k][1]/2,y-H,H*META[k][0]/META[k][1],H),PIN=pin.replace(/The sukkah badge, a small round pin/,'The hachnasat orchim badge, a small round pin').replace(/<g clip-path="url\(#pinc\)">[\s\S]*?(?=<path d="M48 52)/,`<g clip-path="url(#pinc)"><path d="M20 20H180V180H20z" fill="#f2d79b"/><path d="M20 140H180V180H20z" fill="#b87a3e" stroke="#3a2417" stroke-width="3"/></g><g stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round"><path d="M68 62H132V146H68z" fill="#9fd0ea"/><path d="M68 62L44 50V158L68 146z" fill="#5f8a7a"/><circle cx="52" cy="104" r="3.5" fill="#e0b64c"/><path d="M84 118H148V126H84z" fill="#cf9450"/><path d="M92 126V150M140 126V150"/><path d="M96 118q0 -16 12 -16t12 16z" fill="#d79a4a"/><path d="M126 102h14l-3 16h-8z" fill="#d5dade"/></g>`).replace('The sukkah badge.','The hachnasat orchim badge.');
  await next(765);if(gone())return;
  o.eat=await byHand({W:900,H:1350,box:frame,say:'Lunch, on one of the middle days. I carry my plate to the table or out to the sukkah.',sub:'Women aren’t obliged to eat in the sukkah. When I do, it’s a mitzvah.',back:()=>kit({front:'<path d="M-3000 1120H4000V4000H-3000z" fill="#e6d3ae" stroke="#3a2417" stroke-width="5"/><path d="M-3000 1120H4000V1142H-3000z" fill="#f6ead0"/>'}),
   things:()=>[{k:'plate',x:350,y:1090,w:220,h:160,art:plateS(460,1246,200),name:'My plate'}],places:()=>({in:[30,720,320,160,'The kitchen table'],out:[410,300,400,400,'The sukkah']}),drop:(k,p,ui)=>{A.tick();ui.done(p);return 1}});if(gone())return;
  if(o.eat==='in'){const pl=plateS(190,836,150);boxed(900,1350,kit({plate:pl}),frame);cap('');await pause(900);if(gone())return;for(let i=0;i<3;i++)A.noise(260,.08,.3,i*.2,.9);await pause(700);if(gone())return;
   boxed(900,1350,kit({plate:pl,door:jb('josh_f',612,1046,690)}),atDoor,.5);
   q=await pickOne('It’s Josh, at the back door. “Chag sameach! Can I still eat in your sukkah?”','',[['no','“Not today, sorry.”'],['join','“Yes! I’ll come and join you.”'],['stay','“Yes. I’m eating in here.”']]);if(gone())return;o.josh=q;cap('');$('#panel').innerHTML='';
   if(q==='no'){say('“That’s all right. I’ll go round to the Abrahams.”');await pause(1500);for(let i=0;i<=12&&!rewinding();i++){boxed(900,1350,kit({plate:pl,door:jb('josh_b',612-i*27,1040-i*12,670-i*32)}),atDoor,.5);if(i%3===1)A.step();await wait(190);if(gone())return}boxed(900,1350,kit({plate:pl}),frame);await pause(700);if(gone())return}
   else if(q==='stay'){say('“Thank you!”');await pause(1100);if(gone())return;boxed(900,1350,kit({plate:pl,sit:jo(236,372,140)}),frame);say('Josh eats in my sukkah, and I eat at my table.');await pause(2800);if(gone())return}
   else{o.eat='out';
    /* open to the garden, with people going past: they aren't alone together */
    await next(0,()=>boxed(1370,2064,yardArt(o,{table:1,sit:ra(172,372,142)+jo(296,372,142),people:who('fw0',262,92,318)+who('fm1',180,120,340)}),near(-300,-540,640,720),1));if(gone())return;
    say('I take my plate out and sit down with Josh.','The sukkah is open to the garden, and the neighbours come past.');await pause(3400);if(gone())return;
    LS.set('badge_orchim_'+S.who,1);A.good(5);cap('');panel(PIN);shulFit();await pause(3200);if(gone())return;$('#panel').innerHTML=''}}}
 {const inn=o.eat==='in',tb=x=>boxed(900,1350,inn?pic('ml_home',0,0,900,1350)+x:pic('ml_suk',0,0,900,1350)+(o.josh==='join'?`<clipPath id="jcl"><path d="M0 0H900V690H0z"/></clipPath><g clip-path="url(#jcl)">${jo(640,694,250)}</g>`:'')+(o.own?boxE(180,905,.62,etrog(o.etrog,180,892,.5)):'')+x,[60,560,780,660]),br=mThing('bread','br0','The bread',450,1040,230),cup=mThing('cup','o_natla','The washing cup',190,1040,130),
   card=inn?'':thingS('card','The card with Leishev',620,900,210,170,'<ellipse cx="725" cy="1054" rx="96" ry="9" fill="#3a2010" opacity=".25"/><path d="M640 1052L654 920H804L818 1052z" fill="#fbf3dc" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/><text x="729" y="974" text-anchor="middle" direction="rtl" font-size="30" fill="#2f4a78" font-family="\'Frank Ruhl Libre\',serif">לֵישֵׁב בַּסֻּכָּה</text><text x="729" y="1010" text-anchor="middle" font-size="18" fill="#3a2a18" font-family="Lexend,sans-serif">Leishev basukkah</text>',[729,1036]);
  await next(770,()=>tb(cup+br+card));if(gone())return;
  await tapFor('suk',W&&!o.gave?'There’s bread, so I wash first.':`Lunch in ${o.gave?pal+'’s':'the'} sukkah, on one of the middle days. No Kiddush today.`,W&&!o.gave?'No Kiddush today.':'There’s bread, so I wash first.',['cup'],{bread:'I wash my hands before Hamotzi.',card:'First I wash, and say Hamotzi.'});if(gone())return;
  await mealWash(1,'suk');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
  tb(br+card);await tapFor('suk','I hold the bread in both hands.','',['bread'],{card:'The bracha on the food comes first.'});if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;
  tb(br+card);if(!inn){await tapFor('suk','Hamotzi is said, and the bread is in my hand.','What now?',['card'],{bread:'Before I eat, I say Leishev.'});if(gone())return;cap('');await sayIt('leishev');if(gone())return}
  tb(mThing('bread','br0','The bread',450,1040,230));await pickOne(inn?'I eat.':'And now I eat.','',[]);if(gone())return;for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8);tb('');cap('');await pause(1200);if(gone())return;
  await mealBentsh(['yaaleh'],{day:['chm'],yt:'sukkot'});if(gone())return}

 const wv=Object.values(o.w),nf=wv.filter(x=>x==='w'||x==='c').length,WAS=nf>3?'four walls and a door':nf>2?'three walls':'two walls and part of a third';
 yearEnd('Sukkot',[...(o.gave?[]:[`My sukkah stood ${SPOTS[o.spot][2]}, with ${WAS}.${o.asked?' I put it right with my Rabbi’s help.':''}`]),
  ...(o.own||o.lent?[]:['I left the shop without a set.']),
  (o.gave?`I ate in ${pal}’s sukkah. `:`I ate in the sukkah with ${pal}. `)+(o.own?`In shul I waved my own lulav. I chose the etrog ${EEND[o.etrog]}.`:o.lent?'In shul a woman gave me her set, and I gave it back.':'In shul I heard Hallel.'),
  ...(W&&!o.gave?[{no:'On a middle day I ate inside, and Josh went to eat somewhere else.',join:'On a middle day Josh came, and we ate in the sukkah together.',stay:'On a middle day Josh ate in my sukkah, and I ate inside.'}[o.josh]||'On a middle day I had lunch in the sukkah.']:[])],'Build it again',()=>openYear(S.who,'suk'))})()}
