/* ===== SUKKOT, part one: building the sukkah, choosing an etrog, the first night, and the lulav in shul =====
   Sam's brief: "you choose where to build your sukkah, how do you design the sukkah, so you actually have to learn the laws of sukkah to make sure
   that you build it correctly … ask the rabbi with photos … you go to the Judaica store to buy an etrog … Rachel doesn't buy her own, but she has
   the option of taking someone else's". His rule: do, then show, then tell, and what I choose comes back later.
   The yard, the sukkah, the etrogim and the lulav are Painter's, cut into layers by tools/prep_sukkot_yard.py. The table in the yard at night is still drawn.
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

function sukkot(){const my=++run,gone=()=>my!==run;(async()=>{const o={deco:new Set,sech:new Set,thick:0},W=S.who==='w',pal=W?'Noa':'Ezra',she=W?'she':'he',hs=W?'her':'him';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  who=(k,x,y,H)=>{const[w,h]=META[k];return pic(k,x-H*w/h/2,y-H,H*w/h,H)},
  /* a drawing of my own, with one part of it kept between the words and the buttons */
  scene=(W0,H0,inner,box)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');sv.style.overflow='visible';Z=[0,0,0];sides();
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.getBoundingClientRect().height:0,t=c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,yd=W0===1370,s=Math.max(yd?vw/W0:.1,Math.min(vw/w,(b-t)/h,2.4)),l=vw/2-(x+w/2)*s;
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${yd&&vw<=vh?Math.min(0,Math.max(vw-W0*s,l)):l}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock()},
  put_=s=>{const e=$('#shul svg');if(e){e.innerHTML=s;shulFit&&shulFit()}},
  yard=(x={},zoom,extra='')=>{const at=SPOTS[o.spot],z=at?at[4]:1,box=zoom&&at?(zoom==='roof'?[at[0]-226*z,at[1]-500*z,566*z,290*z]:[at[0]-226*z,at[1]-500*z,566*z,560*z]):[0,560,1370,860];scene(1370,2064,yardArt(o,x)+extra,box)},
  redraw=(x={},extra='')=>put_(yardArt(o,x)+extra),
  mark=()=>$$('#shul .tp circle').forEach(c=>{c.setAttribute('r',32);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',10)}),
  /* a panel of my own, under the picture */
  sheet=(c,html,wire)=>kept(()=>new Promise(f=>{cap(c,'');panel(html,0);document.body.className='pan sh';wire(f);shulFit&&shulFit()}));

 /* ---- where ---- */
 S.t=600;S.L=S.Ls=1;NO=0;
 await next(()=>yard());if(gone())return;
 await okay('Sukkot is five days after Yom Kippur. I’m going to build a sukkah in my back yard, and eat in it for the festival.','','Look at the yard');if(gone())return;
 const spots=TP('roof',125,955,190,190,'Under the roof’s edge')+TP('line',395,960,190,190,'Under the washing line')+TP('wall',735,910,190,190,'Beside the tall wall')+TP('lawn',640,1180,240,200,'On the open lawn')+TP('tree',1010,1000,230,190,'Under the tree');
 let said='Where shall I build it?',sub='I tap a place in the yard.';
 for(;;){redraw({},spots);mark();q=await pickOne(said,sub,[]);if(gone())return;A.tick();
  if(q==='roof'||q==='tree'){o.spot=q;o.pile=1;o.walls='three';o.mat='wood';o.thick=5;redraw();A.no();helped('suk');await okay(q==='tree'?'Not under the tree. A sukkah has to be under the open sky, and here the branches would be over my head.':'Not under the roof’s edge. A sukkah has to be under the open sky, and here the house is over it.','','Try somewhere else');if(gone())return;o.spot=o.walls=o.mat='';o.pile=o.thick=0;said='Where else could it go?';continue}
  o.spot=q;redraw({},`<g transform="translate(${SPOTS[q][0]} ${SPOTS[q][1]}) scale(${SPOTS[q][4]})"><path d="M-188 -28L180 -12L294 -79L-46 -89Z" fill="#fff6e2" opacity=".7" stroke="#3a2417" stroke-width="3" stroke-dasharray="12 8"/></g>`);A.good(2);
  await okay({wall:'The wall next door shades this corner. That’s fine. It stands beside the sukkah, and nothing is over it.',line:'A washing line overhead is fine. The sky is still open above me.',lawn:'Open lawn, with nothing but sky above it. That’s good.'}[q],'','Build it here');if(gone())return;break}

 /* ---- walls first, then the sechach ---- */
/* the boards and the branches lie on the grass, either side of where it will stand */
 const [ax,ay,,,az]=SPOTS[o.spot],P2=[[Math.max(30,ax-330*az-150),ay+40],[Math.min(1110,ax+330*az-40),ay+50]],heap=(k,[x,y])=>`<ellipse cx="${x+118}" cy="${y+108}" rx="122" ry="20" fill="#14260f" opacity=".35"/>`+pic('sm_'+k,x,y,230,230*META['sm_'+k][1]/META['sm_'+k][0]),
  stacks=heap('planks',P2[0])+heap('palm',P2[1])+TP('walls',P2[0][0],P2[0][1]-20,230,180,'The wall panels')+TP('sech',P2[1][0],P2[1][1]-20,230,180,'The pile of branches');
 said='The boards for the walls are on one side, and a pile of branches for the roof on the other.';sub='What do I put up first?';
 for(;;){redraw({},stacks);mark();q=await pickOne(said,sub,[['walls','The walls'],['sech','The roof']]);if(gone())return;if(q==='walls')break;A.no();helped('suk');said='Walls first, then the sechach. The sechach is the roof of branches. I leave the pile where it is for now.';sub=''}
 o.frame=1;yard({},1);
 const WL={two:'Two walls',bit:'Two, and a bit of a third',three:'Three walls',four:'Four, with a door'};
 said='How many walls?';sub='';
 for(;;){o.walls='';redraw();q=await pickOne(said,sub,Object.entries(WL));if(gone())return;o.walls=q;o.mat='wood';A.tick();redraw();
  if(q==='two'){A.no();helped('suk');await okay('Two walls aren’t enough. I need at least two, and a little of a third.','','Put up more');if(gone())return;continue}break}
 A.good(2);
 said='What are the walls made of?';sub='Each one stands at least about 80 cm high, and starts close to the ground.';
 for(;;){o.mat='';o.tied='';const w0=o.walls;o.walls='';redraw();o.walls=w0;q=await pickOne(said,sub,[['wood','Wooden panels'],['canvas','Canvas'],['sheet','A loose bedsheet']]);if(gone())return;o.mat=q;redraw();
  if(q==='sheet'){A.no();helped('suk');await okay('The wind takes the sheet, and it flaps about. A wall has to stand in a normal wind.','','Take it down');if(gone())return;sub='';continue}
  if(q==='canvas'){let t='Canvas is light. How do I fasten it?';for(;;){q=await pickOne(t,'',[['top','Tie it along the top'],['both','Tie it top and bottom']]);if(gone())return;o.tied=q;redraw();
     if(q==='both')break;A.no();helped('suk');await okay('Up it goes, and the bottom swings out in the wind. Cloth has to be fastened well.','','Tie it again');if(gone())return;o.tied='';redraw()}}
  break}
 A.good(3);await okay('The walls are up.','Now the roof.','Go to the pile');if(gone())return;

 /* ---- the sechach: what, and then how much ---- */
 const IT=[['palm','Palm branches'],['bamboo','Bamboo poles'],['plastic','A plastic sheet'],['iron','An iron sheet'],['vine','The vine on the wall'],['door','An old wooden door'],['card','Cardboard']],
  BAD={plastic:'Not the plastic sheet. Plastic didn’t grow from the ground, and sechach has to.',iron:'Not the iron sheet. Metal never grew, and sechach has to have grown from the ground.',vine:'Not the vine. It’s still growing. Sechach has to be cut off from the ground.',door:'Not the door. Somebody made it into a thing to use, and even an old one can’t be sechach.',card:'Not the cardboard. It’s been made into something else, like paper, and it can’t be sechach.'};
 const on1=new Set;said='What goes on the roof? I choose from what’s lying about.';
 for(;;){q=await sheet(said,`<div class="mys smt">${IT.map(([k,t])=>`<button data-it="${k}" aria-pressed="${on1.has(k)}"><img src="${IMG['sm_'+k]}" alt="">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">Carry them over</button>`,f=>{on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick()});on('[data-go]',()=>f([...on1].sort().join(',')||'-'))});if(gone())return;
  const s=q==='-'?[]:q.split(','),bad=IT.map(a=>a[0]).find(k=>BAD[k]&&s.includes(k));
  if(bad){A.no();helped('suk');said=BAD[bad];on1.delete(bad);continue}
  if(!s.length){A.no();said='There has to be something on top. What grew from the ground, and has been cut?';continue}
  o.sech=new Set(s);break}
 A.good(2);
 const SHADE=[0,15,30,45,62,74,85,96,100];
 const roofTalk=t=>t<4?'More sun than shade.':t<7?'More shade than sun.':'Hardly any light gets through.';
 const laying=c=>(yard({},'roof'),sheet(c,`<p class="und" role="status"><span id="shw">${o.thick?roofTalk(o.thick):'Nothing on top yet.'}</span></p><div class="shade" role="meter" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${SHADE[o.thick]}"><i style="width:${SHADE[o.thick]}%"></i><b></b></div><div class="list duo"><button class="btn alt" data-more>Lay one more</button><button class="btn alt" data-less>Take one off</button></div><button class="btn" data-done style="margin-top:8px">That’s enough</button>`,f=>{
   const upd=()=>{$('#shw').textContent=o.thick?roofTalk(o.thick):'Nothing on top yet.';$('#panel .shade i').style.width=SHADE[o.thick]+'%';$('#panel .shade').setAttribute('aria-valuenow',SHADE[o.thick]);redraw()};
   on('[data-more]',()=>{if(o.thick<8){o.thick++;A.cloth();upd()}});on('[data-less]',()=>{if(o.thick){o.thick--;A.tick();upd()}});on('[data-done]',()=>f(o.thick||'none'))}));
 said='One at a time. How much is enough?';
 for(;;){q=await laying(said);if(gone())return;o.thick=q==='none'?0:+q;redraw();
  if(o.thick<4){A.no();helped('suk');said='Still more sun than shade. It isn’t a sukkah yet.';continue}
  if(o.thick>6){A.no();helped('suk');q=await pickOne('It’s so thick that rain couldn’t get through. Some say a roof like that isn’t valid.','',[['off','Take some off'],['keep','Leave it, and ask my Rabbi']]);if(gone())return;if(q==='off'){said='Best is more shade than sun, with the stars showing.';o.thick=6;continue}}
  break}
 o.first=o.thick;A.good(3);yard({},1);

 /* ---- decorating: no wrong answer ---- */
 const DC=[['chain','Paper chains'],['pics','Pictures'],['fruit','Fruit on strings'],['lights','Fairy lights']];
 q=await sheet('Decorating the sukkah is a mitzvah too. What shall I hang?',`<div class="mys smt">${DC.map(([k,t])=>`<button data-dc="${k}" aria-pressed="false"><img src="${IMG['sm_'+k]}" alt="">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">That looks like mine</button>`,f=>{on('[data-dc]',b=>{const k=b.dataset.dc;o.deco.has(k)?o.deco.delete(k):o.deco.add(k);b.setAttribute('aria-pressed',o.deco.has(k));A.tick();redraw()});on('[data-go]',()=>f([...o.deco].join(',')||'-'))});if(gone())return;
 o.deco=new Set(q==='-'?[]:q.split(','));yard({},1);A.good(2);
 await okay(o.deco.size?'I hang it all close under the roof, and step back to look.':'I leave it plain.',o.deco.size?'Decorations hang within about 30 cm of the sechach.':'','Take a photo');if(gone())return;

 /* ---- a photo for the Rabbi. Sam: "Asking Rabbi is normal and fun." ---- */
const snap=async()=>{const[x,y,,,z]=SPOTS[o.spot];IMG.sukphoto='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(await inside64(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x-270*z} ${y-640*z} ${620*z} ${857*z}" width="620" height="857">${yardArt(o)}</svg>`))};
 const WHERE={wall:'It stands beside the neighbours’ wall. Shade from the side is fine.',line:'The washing line over it is no trouble.',lawn:'Open lawn, open sky. Good.'},
  WALLS={bit:'Two walls and a little of a third is enough. Four with a door would be better still.',three:'Three walls, good.',four:'Four walls and a door. That’s the nicest way.'},
  MAT={wood:'The wooden walls will stand up to the wind.',canvas:'Canvas tied top and bottom. It won’t flap.'};
 const thickTalk=()=>o.thick>6?'But that roof is very thick. If rain can’t get through, some say it isn’t valid. Take some off before tonight.':o.thick===6?'The roof is good and shady. Look up tonight, and see that a star or two shows.':'The roof is right: more shade than sun, and you’ll still see the stars.';
 await snap();if(gone())return;cap('');$('#panel').innerHTML='';
 await askPhoto('My sukkah. Does it look all right to you?','sukphoto',`${WHERE[o.spot]} ${WALLS[o.walls]} ${MAT[o.mat]} ${thickTalk()}${o.thick>6?'':' It’s a kosher sukkah.'}`);if(gone())return;
 if(o.thick>6){said='The Rabbi says it’s too thick.';
  for(;;){q=await laying(said);if(gone())return;o.thick=q==='none'?0:+q;redraw();if(o.thick>=4&&o.thick<=6)break;A.no();helped('suk');said=o.thick<4?'Now there’s more sun than shade. A little more.':'It’s still very thick. A few more off.'}
  await snap();if(gone())return;A.good(3);cap('');await askPhoto('I’ve taken some off. How’s this?','sukphoto','That’s it. More shade than sun, and room for the rain. It’s a kosher sukkah.');if(gone())return}

 /* ---- the etrog ---- */
 const PRICE={broken:150,never:150,scab:120,spot:150,small:150,fine:200};
 const spot6=shuffle(Object.keys(ETR)),P6=[[250,960],[450,960],[650,960],[250,1150],[450,1150],[650,1150]];
 const shop=()=>{const[w,h]=META.noa1;scene(900,1350,`<image href="${IMG.jshop}" width="900" height="1350"/>${W?`<clipPath id="ctr"><rect width="900" height="848"/></clipPath><g clip-path="url(#ctr)">${pic('noa1',130,420,700*w/h,700)}</g>`:''}${spot6.map((k,i)=>etrog(k,P6[i][0],P6[i][1],1.06)).join('')}${spot6.map((k,i)=>TP('e_'+k,P6[i][0]-90,P6[i][1]-90,180,180,'Etrog '+(i+1))).join('')}`,[150,850,600,410]);
  /* the dots sit under each etrog, so that they don't hide the marks */
  $$('#shul .tp circle').forEach(c=>c.setAttribute('cy',+c.getAttribute('cy')+92))};
 const close=k=>scene(600,600,`${[0,1,2].map(i=>`<g transform="translate(-600 ${-700+(i+i%2)*780}) scale(2 ${i%2?-2:2})"><svg width="900" height="391" viewBox="0 866 900 391">${pic('jshop',0,0,900,1350)}</svg></g>`).join('')}${k==='small'?etrog(k,205,330,2.9)+`<ellipse cx="412" cy="440" rx="66" ry="14" fill="#3a2417" opacity=".3"/>`+pic('et_egg',340,241,145,205):etrog(k,300,320,2.7)}`,[30,30,540,540]);
 await next(()=>{S.t=720;shop()});if(gone())return;
 await okay(W?'At the Judaica shop, the etrogim are laid out on the counter. Noa has come to look with me.':'At the Judaica shop, the etrogim are laid out on the counter. I need one for myself.',W?'Women aren’t obliged to take the four species, and I’m not buying a set. I want to learn to choose.':'With it come a lulav, hadassim and aravot.','Have a look');if(gone())return;
 said=W?'Noa: “Pick them up. Which would you choose?”':'“Pick them up. Take your time,” says the lady at the counter.';
 for(;;){shop();q=await pickOne(said,'I tap an etrog to look at it closely.',[]);if(gone())return;const k=q.slice(2);A.tick();close(k);
  q=await pickOne(ESEE[k],W?'':`R${PRICE[k]} with its set.`,[['take',W?'“I’d choose this one”':'Buy this one',1],['back','Put it back']]);if(gone())return;
  if(q==='back'){said='Which shall I look at next?';continue}
  if(EBAD[k]){A.no();helped('suk');await okay(EBAD[k],'','Look again');if(gone())return;said='Which shall I look at next?';continue}
  o.etrog=k;A.good(3);break}
 const PRAISE={never:'“That one grew without a tip. It’s fully kosher. People are often surprised.”',scab:'“That’s a kosher one. A brown mark like that is common. It’s less beautiful, so I ask less for it.”',fine:'“A beautiful one. It costs a third more, and up to a third more is a good thing to spend on a nicer set.”'};
 shop();await okay(PRAISE[o.etrog],W?'We leave it on the counter for somebody else.':'She wraps it up, and lays the lulav beside it.',W?'Walk home':'Take it home');if(gone())return;

 /* ---- the first night ---- */
const night=(x={})=>{const people=who(S.who+'_stand',-150,44,335)+who(W?'noa1':'ez1',172,40,335);yard({night:1,table:1,people,...x},1)};
 await next(()=>{S.t=1150;night({people:''})});if(gone())return;
 await okay(`It’s dark, and the first night of Sukkot. ${pal} is at the door: “Chag sameach! Show me!”`,W?'As a woman I’m not obliged to sit in the sukkah. When I do, it’s a mitzvah.':'','Go out to the sukkah');if(gone())return;
 /* Painter's table with the friends (Sam, 1 January 2027: "Yes, use it", both) */
 await next(()=>view('suk_f'+S.who,500,''));if(gone())return;
 await okay('Leah and Josh have come too.','The stars show through the roof.','Sit down');if(gone())return;
 /* the table inside, from my seat: Kiddush, and then the whole meal. Leishev is added to Kiddush (Festivals 2:5).
    The order is Sam's ruling: Leishev first on the first night, Shehecheyanu first on the second */
 await seatTable('suk',sukInside(o),W?'noa2':'ez2');if(gone())return;
 kidWords('sukkid','sukkot',[['Leishev basukkah. Tonight it comes first.',SAY.leishev.ph],['Then Shehecheyanu. Tomorrow night it comes before Leishev.',SHH]]);
 await next(()=>kidTable({at:'suk'},0));if(gone())return;
 await kiddushAt({at:'suk',id:'sukkid',k:'suk',c:'The festival Kiddush comes before the meal. I fill the cup.',ask:()=>until('suk','Tonight Kiddush has two more brachot: Leishev basukkah, for sitting in the sukkah, and Shehecheyanu, for reaching this day. Which comes first?','',[['shehe','Shehecheyanu'],['leish','Leishev basukkah']],'leish',{shehe:'On the first night Leishev comes first, and then Shehecheyanu.'})},gone);if(gone())return;
 await until('suk','Later in the week there’s no Kiddush. With bread in my hands, when will I say “leishev basukkah”?','',[['before','Before Hamotzi'],['after','After Hamotzi, then eat'],['end','When we’ve finished']],'after',{before:'The food’s bracha comes first. Ashkenazim say Leishev when eating, after that bracha.',end:'It goes with the eating. Ashkenazim say Leishev when eating, after the food’s bracha.'});if(gone())return;
 await until('suk','On the first night, how much bread do I have in the sukkah?','',[['crumb','Just a crumb'],['olive','At least an olive’s size']],'olive',{crumb:'On the first night it’s at least a piece the size of an olive.'});if(gone())return;
 {const r=await meal({at:'suk',bread:'challot',food:['soup','chick'],day:['yt'],yt:'sukkot',men:W?1:2,lead:'Josh',teach:1,k:'suk'});if(gone()||!r||r.left)return}
 await next(()=>night());if(gone())return;
 /* one decoration is a temptation */
 const own=o.deco.has('fruit'),hung=own?{}:{apple:1};
 if(!own){night(hung);await okay(`${pal} takes an apple on a string out of ${W?'her':'his'} bag. “For your sukkah,” ${she} says, and hangs it from the roof.`,'','Thank you');if(gone())return}
 night(hung);
 await until('suk',`Later on, ${pal} reaches up for a hanging apple. “I’m still hungry.”`,'What do I say?',shuffle([['yes','“Help yourself.”'],['bite','“Just one bite, then.”'],['leave','“Leave that one. There are apples inside.”']]),'leave',{yes:'Decorations aren’t eaten during the festival. It stays on its string.',bite:'Not even a bite. What’s hung to decorate isn’t eaten during the festival.'});if(gone())return;
 await okay(`${pal}: “Then it can stay and look pretty.”`,'','Goodnight');if(gone())return;

 /* ---- the next morning in shul: the lulav ---- */
 await next(()=>{S.t=560;shulView(0,'yt')});if(gone())return;
 let have=!W,mine=o.etrog||'fine';
 if(W){await okay('The first morning of Sukkot. All round me people are holding a lulav and an etrog.','','Daven');if(gone())return;
  q=await pickOne('The woman beside me holds out her set. “It’s yours,” she says, “on condition that you give it back to me.”','On the first day the set I take has to be my own.',[['take','Take it',1],['no','Not today']]);if(gone())return;
  if(q==='take'){have=1;mine='fine';o.lent=1;A.good(2);await okay('While I hold it, it’s mine.','Women aren’t obliged. Ashkenazi women who take it say the bracha.','Stand up')}else await okay('“Of course,” she smiles. “Another day, if you like.”','Women aren’t obliged to take it.','Stay for Hallel');if(gone())return}
 else{await okay('The first morning of Sukkot. I’ve brought my etrog and lulav to shul. It’s the moment before Hallel.','','Stand up');if(gone())return}
 if(have){
/* my two hands, in front of the stand in shul, and what goes in each */
  const room=`<svg x="-1500" y="-900" width="3512" height="2600" viewBox="0 0 160 240" preserveAspectRatio="xMidYMid slice">${pic('lv_bg',0,0,160,240)}</svg><svg x="-1500" y="420" width="3512" height="1900" viewBox="0 848 900 480" preserveAspectRatio="none">${pic('jshop',0,0,900,1350)}</svg>`,
   both=(i=3,t='translate(26 50) scale(.9)')=>room+`<g transform="${t}">${held(i,mine)}</g>`,
   apart=h=>room+(h.etrog?`<g transform="translate(-52 30)">${heldEtrog(mine,h.flip)}</g>`:etrog(mine,120,500,.95))+(h.bunch?`<g transform="translate(46 30)">${pic('lv_r',-130,0,...META.lv_r)}</g>`:`<ellipse cx="300" cy="574" rx="190" ry="12" fill="#3a2010" opacity=".3" transform="rotate(-7 300 574)"/><g transform="translate(292 536) rotate(83) scale(.82)">${pic('lv_b',-82,-240,164,480)}</g>`),
   show=(h,box=[30,30,452,560])=>scene(512,728,h.both?both():apart(h),box);
  await next(()=>show({}));if(gone())return;
  await until('suk','The bound lulav, with its hadassim and aravot. Which hand takes it?','',[['l','My left hand'],['r','My right hand']],'r',{l:'The bundle goes in my right hand, and the etrog in my left.'});if(gone())return;
  A.cloth();put_(apart({bunch:1}));
  await until('suk','And which way round does it face?','',[['me','Its spine towards me'],['away','Its spine away from me']],'me',{away:'I turn the spine of the lulav towards me.'});if(gone())return;
  A.tick();put_(apart({bunch:1,etrog:1}));
  await until('suk','The etrog is in my left hand. How do I hold it while I say the bracha?','',[['up','The way it grew'],['down','Upside down']],'down',{up:'Not yet. For the bracha it’s upside down, and I turn it over after.'});if(gone())return;
  put_(apart({bunch:1,etrog:1,flip:1}));A.tick();
  await okay('I stand, with the etrog upside down.','It’s the first day, so Shehecheyanu comes too.','Say the bracha');if(gone())return;
  cap('');await sayIt('lulav1');if(gone())return;show({bunch:1,etrog:1,flip:1});
  await okay('Now I bring the two together.','','Turn the etrog over');if(gone())return;A.good(2);put_(both());
  /* six directions, three shakes each. Sam: I face north, so east is on my right and south is behind me */
  const DIR=[['e','East'],['s','South'],['w','West'],['n','North'],['u','Up'],['d','Down']],WAVE={n:[1],e:[2],s:[3,'translate(-40 8) scale(1.15)'],w:[4],u:[5],d:[6]};
  show({both:1},[0,0,512,510]);
  q=await sheet('I face north. Now I wave, three times in each of six directions.',`<p class="und" role="status">Which way first?<small>East, south, west, north, up, down.</small></p><div class="list duo sm6" style="grid-template-columns:repeat(3,1fr)">${DIR.map(([k,t])=>`<button class="btn alt" data-w6="${k}">${t}</button>`).join('')}</div>`,f=>{let n=0,busy6=0;on('[data-w6]',async b=>{const k=b.dataset.w6;if(busy6||b.disabled)return;
    if(k!==DIR[n][0]){A.no();helped('suk');$('#panel .und').innerHTML=`${DIR[n][1]} comes next.<small>East, south, west, north, up, down. That’s one order. Customs differ.</small>`;return}
    busy6=1;for(let i=0;i<3;i++){put_(both(WAVE[k][0],WAVE[k][1]||''));A.noise(2600,.16,.05,0,.7);await wait(150);if(gone())return;put_(both());await wait(130);if(gone())return}
    b.disabled=true;n++;busy6=0;$('#panel .und').innerHTML=n<6?`${DIR[n-1][1]}. Three times.<small>Which way next?</small>`:'All six.<small>Some go another way round. Customs differ.</small>';if(n===6){A.good(4);await wait(900);f('ok')}})});if(gone())return;
  put_(both());
 }
 await next(()=>shulStand('yt'));if(gone())return;
 await okay(have?'Then Hallel, sung in full every day of Sukkot. We wave again at “Hodu” and at “Ana Hashem hoshia na”.':'Then Hallel, sung in full every day of Sukkot. All the lulavim move together at “Hodu”.','',o.lent?'Give it back':'Sing');if(gone())return;
 if(o.lent){await okay('I give her set back. “Thank you,” I say.','','Go home');if(gone())return}

 const WAS={bit:'two walls and a bit',three:'three walls',four:'four walls and a door'};
 yearEnd('Sukkot',[`My sukkah stood ${SPOTS[o.spot][2]}, with ${WAS[o.walls]}${o.first>6&&o.thick<7?', and I thinned the roof':''}.`,
  W?`I chose ${ENAME[o.etrog]}, and left it in the shop.`:`I bought ${ENAME[o.etrog]}.`,
  `I ate in the sukkah with ${pal}. `+(W?(o.lent?'In shul I borrowed a set, and gave it back.':'In shul I heard Hallel.'):'In shul I waved my lulav.')],'Build it again',()=>openYear(S.who,'suk'))})()}
