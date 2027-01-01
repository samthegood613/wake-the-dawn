/* ===== SUKKOT, part one: building the sukkah, choosing an etrog, the first night, and the lulav in shul =====
   Sam's brief: "you choose where to build your sukkah, how do you design the sukkah, so you actually have to learn the laws of sukkah to make sure
   that you build it correctly … ask the rabbi with photos … you go to the Judaica store to buy an etrog … Rachel doesn't buy her own, but she has
   the option of taking someone else's". His rule: do, then show, then tell, and what I choose comes back later.
   Built in wireframe: the yard, the sukkah and the etrogim are plain drawings, and the rooms, people and lulav we have stand in.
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
THUMB.suk=()=>`<img src="${IMG.living}" alt="" style="object-position:52% 60%"><svg viewBox="-60 -70 120 120"><path d="M-42 44V-22H42V44H24V-4H-24V44z" fill="#b98552" stroke="#4a2c14" stroke-width="3"/><path d="M-52 -24q26-20 52-6q28-18 52 4q-28-4-52 4q-26-10-52-2z" fill="#5f8a3c" stroke="#2f4a1e" stroke-width="3"/></svg>`;

/* ----- the sukkah. Drawn once, about its own front step (0,0), 600 wide and about 500 high ----- */
function sukArt(o,x={}){const S_=(a,f='none',w=4)=>`fill="${f}" stroke="${a}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,n=o.walls,m=o.mat;
 const wall=pts=>{const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),a=Math.min(...xs),b=Math.max(...xs),t=Math.min(...ys),u=Math.max(...ys),d='M'+pts.map(p=>p.join(' ')).join('L')+'Z';
  if(m==='sheet')return`<g class="flap"><path d="M${pts[0]} Q${(a+b)/2} ${u-70} ${pts[1]} Q${b+26} ${(t+u)/2} ${pts[2]} Q${(a+b)/2} ${t+22} ${pts[3]} Q${a-22} ${(t+u)/2} ${pts[0]}Z" ${S_('#8c93ad','#eef0f8')}/></g>`;
  if(m==='canvas'){const low=o.tied==='top';return`<path d="${low?`M${pts[0][0]+34} ${pts[0][1]-70}Q${(a+b)/2} ${u-130} ${pts[1][0]+14} ${pts[1][1]-44}L${pts[2]}L${pts[3]}Z`:d}" ${S_('#8a7750','#e8dcb9')}/>`+pts.filter((p,i)=>i>1||!low&&o.tied).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#7a3d22"/>`).join('')}
  let l='';for(let q=a+34;q<b;q+=34)l+=`M${q} ${t}V${u}`;const id='wc'+Math.round(a+b+900);return`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" ${S_('#4a2c14','#c08d58')}/><path d="${l}" ${S_('#8a5c34','none',3)} clip-path="url(#${id})"/>`};
 let s='<ellipse cx="0" cy="0" rx="330" ry="36" fill="#22351a" opacity=".22"/>';
 if(n){s+=`<path d="M-300 0L-230 -70H230L300 0Z" fill="#b9a57e"/>`+wall([[-230,-70],[230,-70],[230,-420],[-230,-420]])+wall([[-300,0],[-230,-70],[-230,-420],[-300,-440]]);
  if(n==='bit')s+=wall([[232,-70],[262,-38],[262,-428],[232,-420]]);
  if(n==='three'||n==='four')s+=wall([[300,0],[230,-70],[230,-420],[300,-440]])}
 /* what hangs inside */
 const D=o.deco||new Set();
 if(D.has('pics'))s+=[[-150,-300,'#7fb2d8'],[-20,-320,'#e7a45c'],[110,-295,'#9cc27a']].map(([a,b,c])=>`<g transform="translate(${a} ${b})"><rect width="66" height="54" fill="#fff6e2" stroke="#4a2c14" stroke-width="5"/><path d="M8 46l18-24 12 14 8-8 12 18z" fill="${c}"/></g>`).join('');
 if(x.night)s+=`<rect x="-300" y="-440" width="600" height="440" fill="#ffc75e" opacity=".14"/>`;
 if(x.people)s+=x.people;
 if(x.table){const br=`<ellipse cx="-30" cy="-168" rx="40" ry="17" fill="#c98a45" stroke="#6b4320" stroke-width="3"/><path d="M-58 -171q14-12 28 0q14-12 28 0" fill="none" stroke="#6b4320" stroke-width="3"/><path d="M40 -196h28l-4 20h-20zM54 -176v18M42 -156h24" ${S_('#8a8f9c','#d9dde6',5)}/>`;
  s+=`<path d="M-150 -40V-140M150 -40V-140" ${S_('#5a3418','none',14)}/><path d="M-200 -158h400v26h-400z" ${S_('#8a7750','#fbf6e8')}/>`+br}
 if(n){/* the roof: one branch or pole for every time I laid one */
  const kinds=[...(o.sech||[])].filter(k=>k==='palm'||k==='bamboo');if(!kinds.length)kinds.push('palm');
  s+=`<path d="M-300 -440L-230 -420H230L300 -440" ${S_('#5a3418','none',9)}/>`;
  for(let i=0;i<(o.thick||0);i++){const k=kinds[i%kinds.length],y=-438-((i*29)%61)-i*3,dx=(i*97)%140-70;
   if(k==='bamboo')s+=`<path d="M${-320+dx/3} ${y+(i%2?14:-6)}L${320+dx/3} ${y+(i%2?-8:12)}" ${S_('#8a6a2c','none',17)}/><path d="M${-320+dx/3} ${y+(i%2?14:-6)}L${320+dx/3} ${y+(i%2?-8:12)}" ${S_('#d9b866','none',11)}/>`;
   else{let l='';for(let q=-300;q<300;q+=40)l+=`M${q+dx/2} ${y}l34 -24M${q+dx/2} ${y}l30 26`;s+=`<path d="M${-320+dx} ${y}Q${dx} ${y-18} ${320+dx/4} ${y+4}${l}" ${S_(i%2?'#4d7a2f':'#6b9a3f','none',10)}/>`}}}
 /* and what hangs from the roof */
 if(D.has('chain'))s+=[-190,-65,60].map((a,j)=>[...Array(9)].map((_,i)=>{const t=i/8;return`<ellipse cx="${a+t*130}" cy="${-412+Math.sin(t*Math.PI)*46}" rx="11" ry="9" fill="none" stroke="${['#d9443b','#f2b134','#3f7fc4','#4e9a51'][(i+j)%4]}" stroke-width="6"/>`}).join('')).join('');
 if(D.has('lights'))s+=`<path d="M-228 -402Q-110 -360 0 -398Q110 -360 228 -402" ${S_('#3b3f55','none',3)}/>`+[-200,-155,-105,-50,0,55,108,160,205].map((a,i)=>{const b=-398+[14,27,29,18,1,19,29,25,12][i];return`<circle cx="${a}" cy="${b}" r="20" fill="#ffd96a" opacity="${x.night?.45:.2}"/><circle cx="${a}" cy="${b}" r="7" fill="#fff2b0" stroke="#b8862c" stroke-width="2"/>`}).join('');
 if(D.has('fruit')||x.apple)s+=(D.has('fruit')?[[-208,'#d9443b'],[-55,'#f2a02c'],[52,'#8fbf3f'],[208,'#d9443b']]:[[52,'#d9443b']]).map(([a,c])=>`<path d="M${a} -420v62" stroke="#5a4a32" stroke-width="3"/><circle cx="${a}" cy="-338" r="21" fill="${c}" stroke="#4a2c14" stroke-width="3"/><path d="M${a} -358q4-12 14-12" fill="none" stroke="#3f6a2a" stroke-width="4"/>`).join('');
 if(n==='four')s+=[[-300,-214],[214,300]].map(([a,b])=>wall([[a,0],[b,0],[b,-440],[a,-440]])).join('')+`<path d="M-214 0V-440M214 0V-440" ${S_('#5a3418','none',12)}/>`;
 return s}

/* ----- the back yard, 900 by 800, with room all round it so that it fills any screen ----- */
const SPOTS={tree:[770,672,'under the tree','Under the tree'],roof:[205,645,'under the roof’s edge','Under the roof’s edge'],wall:[392,488,'beside the tall wall','Beside the tall wall'],line:[595,575,'under the washing line','Under the washing line'],lawn:[440,742,'on the open lawn','On the open lawn']};
function yardArt(o,x={}){const L='stroke="#3a2417" stroke-width="3" stroke-linejoin="round"';let br='';for(let y=218;y<430;y+=36)br+=`M-1500 ${y}H2400`;for(let q=-1500;q<2400;q+=70)for(let j=0;j<6;j++)br+=`M${q+(j%2)*35} ${182+j*36}v36`;
 const at=SPOTS[o.spot],suk=at&&(o.walls||o.pile)?`<g transform="translate(${at[0]} ${at[1]}) scale(.43)">${sukArt(o,x)}</g>`:'';
 return`<rect x="-1500" y="-1500" width="3900" height="1930" fill="#bfe0ee"/><rect x="-1500" y="182" width="3900" height="250" fill="#c99a7c" ${L}/><path d="${br}" stroke="#a87a60" stroke-width="3" fill="none"/><rect x="-1500" y="166" width="3900" height="18" fill="#8f6a55" ${L}/>
 <rect x="-1500" y="430" width="3900" height="2000" fill="#8dbb5f"/><rect x="-1500" y="430" width="3900" height="62" fill="#3f5d2c" opacity=".34"/>
 <path d="M80 640l14-14M300 780l12-12M640 760l14-10M560 690l10-14M160 760l12-10M860 600l12-12" stroke="#5f8a3c" stroke-width="5" stroke-linecap="round"/>
 <rect x="-1500" y="250" width="1650" height="380" fill="#f3e3c2" ${L}/><rect x="20" y="460" width="86" height="170" fill="#c9783f" ${L}/><circle cx="90" cy="550" r="6" fill="#ffd96a"/><rect x="24" y="300" width="96" height="86" fill="#a9d3ea" ${L}/><path d="M72 300v86M24 343h96" ${L}/>
 <path d="M150 630H320L350 668H-1500V630z" fill="#c8bfae" ${L}/>
 <path d="M752 640q14-150 2-280h44q-8 140 16 280z" fill="#8a5c34" ${L}/><ellipse cx="780" cy="676" rx="150" ry="40" fill="#3f5d2c" opacity=".3"/>
 ${suk}
 <g ${L}><path d="M478 560V352M718 560V352" fill="none" stroke="#6b6f7c" stroke-width="9"/><path d="M478 362Q598 386 718 362" fill="none"/><path d="M505 370l52 7-5 56-25-6-20 5z" fill="#e8e4f4"/><path d="M640 376l46-6 6 46-44 6z" fill="#e59a8a"/></g>
 <g ${L}><path d="M-1500 300H150L350 424V448L150 372H-1500z" fill="#b0553c"/><path d="M150 372L350 448" fill="none"/><path d="M322 432V628" fill="none" stroke="#8a5c34" stroke-width="11"/></g>
 <g fill="#5f9a45" ${L}><circle cx="700" cy="350" r="78"/><circle cx="870" cy="352" r="90"/><circle cx="780" cy="260" r="112"/><circle cx="790" cy="384" r="74"/></g>`}

/* ----- an etrog, about its own middle, 150 high ----- */
const ETR={broken:['#f0cc2c',1],never:['#eccb33',1],scab:['#e6c531',1],spot:['#efce35',1],small:['#e3cf3c',.52],fine:['#f6d42a',1]};
function etrogArt(k){const[c]=ETR[k],L='stroke="#6b5312" stroke-width="3.5" stroke-linejoin="round"';
 return`<ellipse cx="6" cy="78" rx="52" ry="10" fill="#3a2417" opacity=".25"/><path d="M0 -74C20 -72 30 -50 46 -22C66 14 58 62 22 74C4 80 -18 78 -34 68C-62 48 -58 6 -42 -24C-28 -50 -18 -72 0 -74Z" fill="${c}" ${L}/><path d="M-30 -8q-12 24-4 48" fill="none" stroke="#fff3a8" stroke-width="7" stroke-linecap="round"/>${[[-14,18],[8,-20],[24,14],[-4,46],[18,48],[-24,-16],[30,38]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.4" fill="#b8941c"/>`).join('')}<path d="M-6 74l2 12h10l2-12z" fill="#7d8a32" ${L}/>`
  +(k==='never'?'<path d="M-6 -71q6 6 12 0" fill="none" stroke="#6b5312" stroke-width="3"/>':k==='broken'?`<path d="M-9 -72l1-9 6 5 4-8 3 9 5-4-1 8z" fill="#8a6a3c" ${L}/>`:`<path d="M-7 -72l2-14h10l2 14z" fill="#b89a4a" ${L}/><ellipse cx="0" cy="-90" rx="10" ry="7" fill="#8a6a3c" ${L}/>`)
  +(k==='scab'?'<path d="M16 40q12-8 22 0q6 10-4 16q-10 8-18-2q-8-8 0-14z" fill="#9a7440" stroke="#7a5a2c" stroke-width="2"/>':k==='spot'?'<path d="M-24 -40q9-9 17-1q4 11-7 14q-13 2-10-13z" fill="#2a1a10"/>':'')}
const etrog=(k,x,y,z=1,flip)=>`<g transform="translate(${x} ${y}) scale(${z*ETR[k][1]})${flip?' rotate(180)':''}">${etrogArt(k)}</g>`;
const ESEE={broken:'The woody tip at the top has snapped right off. There’s only a rough stump.',never:'No woody tip at all, and no break either. The top is smooth, as if it simply grew that way.',scab:'A brown, scabbed mark, low down on one side. The rest is clean.',spot:'A dark spot up on the sloping top. I saw it as soon as I picked it up.',small:'A neat little thing. I hold an egg beside it, and the egg is bigger.',fine:'Fresh, clean and well shaped, with its tip standing up.'},
 EBAD={broken:'“Not that one, my dear. When the woody tip has gone completely, it isn’t kosher.”',spot:'“Not that one. A dark stain on the sloping top, that shows at a glance, spoils it.”',small:'“Not that one. An etrog has to be at least as big as an egg.”'},
 ENAME={never:'the one that grew without a tip',scab:'the one with the brown mark',fine:'the clean, well-shaped one'};

/* a table from my own seat, in a place the shared meal has no painting of. inner is the place, 900 by 1350, in lines; guest is who sits across from me.
   It becomes a picture, and a place meal() knows by the name at. This should move into meal.js, and the pictures should be painted */
const SEAT64={};
async function seatTable(at,inner,guest,gy=690,gH=520){
 if(guest&&SEAT64[guest]==null)SEAT64[guest]=await new Promise(f=>fetch(IMG[guest]).then(r=>r.blob()).then(b=>{const r=new FileReader;r.onload=()=>f(r.result);r.onerror=()=>f('');r.readAsDataURL(b)}).catch(()=>f('')));
 const g=guest&&SEAT64[guest],[gw,gh]=guest?META[guest]:[1,1],k='seat_'+at,
  svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1350" width="900" height="1350">${inner}${g?`<image href="${g}" x="${450-gH*gw/gh/2}" y="${gy}" width="${gH*gw/gh}" height="${gH}"/>`:''}<path d="M-20 900H920V1350H-20z" fill="#fbf6e8"/><path d="M-20 900H920" stroke="#8a7750" stroke-width="5"/><path d="M-20 1215H920V1350H-20z" fill="#e9dfc6"/><path d="M-20 1215H920" stroke="#cbbf9f" stroke-width="3"/></svg>`;
 if(IMG[k])URL.revokeObjectURL(IMG[k]);IMG[k]=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));META[k]=[900,1350];MTAB[at]=[k,[[450,1125],[316,1000],[584,1000],[288,1135],[618,1125]],MTAB.home[2],1]}
/* my sukkah from inside, at night, 900 by 1350: the sky, the sechach I laid, the wall I chose and what I hung. The table covers it from 900 down */
function sukInside(o){const L='stroke-linecap="round" stroke-linejoin="round"',D=o.deco||new Set,kinds=[...(o.sech||[])].filter(k=>k==='palm'||k==='bamboo'),cv=o.mat==='canvas';if(!kinds.length)kinds.push('palm');
 let s=`<rect width="900" height="1350" fill="#141a45"/>${[[90,60],[230,130],[380,40],[520,110],[660,70],[840,140],[160,330],[470,300],[760,360],[60,520],[330,500],[610,530],[850,490]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5" fill="#fff"/>`).join('')}<rect x="-20" y="650" width="940" height="300" fill="${cv?'#e8dcb9':'#c08d58'}"/>`;
 if(!cv)for(let q=46;q<900;q+=66)s+=`<path d="M${q} 650V950" stroke="#8a5c34" stroke-width="4"/>`;
 s+=`<rect x="-20" y="650" width="940" height="300" fill="#ffc75e" opacity=".16"/>`;
 if(D.has('pics'))s+=[[92,742,'#7fb2d8'],[716,736,'#9cc27a']].map(([a,b,c])=>`<g transform="translate(${a} ${b})"><rect width="92" height="74" fill="#fff6e2" stroke="#4a2c14" stroke-width="6"/><path d="M10 64l26-34 17 20 11-11 18 25z" fill="${c}"/></g>`).join('');
 for(let i=0;i<Math.max(o.thick||0,4)*2;i++){const k=kinds[i%kinds.length],y=572+((i*29)%64),dx=(i*97)%140-70;
  if(k==='bamboo')s+=`<path d="M${-30+dx/3} ${y+(i%2?10:-6)}L${930+dx/3} ${y+(i%2?-8:10)}" fill="none" stroke="#8a6a2c" stroke-width="20" ${L}/><path d="M${-30+dx/3} ${y+(i%2?10:-6)}L${930+dx/3} ${y+(i%2?-8:10)}" fill="none" stroke="#d9b866" stroke-width="13" ${L}/>`;
  else{let l='';for(let q=-20;q<920;q+=46)l+=`M${q+dx/2} ${y}l38 -26M${q+dx/2} ${y}l34 28`;s+=`<path d="M${-40+dx} ${y}Q${450+dx} ${y-20} ${940+dx/4} ${y+4}${l}" fill="none" stroke="${i%2?'#4d7a2f':'#6b9a3f'}" stroke-width="11" ${L}/>`}}
 s+=`<path d="M-20 652H920" stroke="#5a3418" stroke-width="14"/>`;
 if(D.has('chain'))s+=[40,330,620].map((a,j)=>[...Array(9)].map((_,i)=>{const t=i/8;return`<ellipse cx="${a+t*240}" cy="${668+Math.sin(t*Math.PI)*40}" rx="14" ry="11" fill="none" stroke="${['#d9443b','#f2b134','#3f7fc4','#4e9a51'][(i+j)%4]}" stroke-width="7"/>`}).join('')).join('');
 if(D.has('lights'))s+=`<path d="M-10 664Q225 724 450 672Q675 724 910 664" fill="none" stroke="#3b3f55" stroke-width="4"/>`+[[70,683],[160,696],[250,698],[345,689],[450,674],[555,689],[650,698],[740,696],[830,683]].map(([a,b])=>`<circle cx="${a}" cy="${b+8}" r="24" fill="#ffd96a" opacity=".45"/><circle cx="${a}" cy="${b+8}" r="9" fill="#fff2b0" stroke="#b8862c" stroke-width="2"/>`).join('');
 if(D.has('fruit'))s+=[[150,'#d9443b'],[270,'#f2a02c'],[630,'#8fbf3f'],[750,'#d9443b']].map(([a,c])=>`<path d="M${a} 655v62" stroke="#5a4a32" stroke-width="4"/><circle cx="${a}" cy="741" r="25" fill="${c}" stroke="#4a2c14" stroke-width="4"/><path d="M${a} 717q5-14 16-14" fill="none" stroke="#3f6a2a" stroke-width="5"/>`).join('');
 return s}

function sukkot(){const my=++run,gone=()=>my!==run;(async()=>{const o={deco:new Set,sech:new Set,thick:0},W=S.who==='w',pal=W?'Noa':'Ezra',she=W?'she':'he',hs=W?'her':'him';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  who=(k,x,y,H)=>{const[w,h]=META[k];return pic(k,x-H*w/h/2,y-H,H*w/h,H)},
  /* a drawing of my own, with one part of it kept between the words and the buttons */
  scene=(W0,H0,inner,box)=>{easel(W0,H0,W0/2,inner);const sv=$('#shul svg');sv.style.overflow='visible';Z=[0,0,0];
   shulFit=()=>{const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.getBoundingClientRect().height:0,t=c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-90,[x,y,w,h]=box,s=Math.max(.1,Math.min(vw/w,(b-t)/h,2.4));
    sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${vw/2-(x+w/2)*s}px;top:${(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock()},
  put_=s=>{const e=$('#shul svg');if(e){e.innerHTML=s;shulFit&&shulFit()}},
  yard=(x={},zoom,extra='')=>{const at=SPOTS[o.spot],box=zoom&&at?(zoom==='roof'?[at[0]-145,at[1]-245,290,150]:[at[0]-145,at[1]-225,290,240]):[0,170,900,610];scene(900,800,yardArt(o,x)+extra,box)},
  redraw=(x={},extra='')=>put_(yardArt(o,x)+extra),
  mark=()=>$$('#shul .tp circle').forEach(c=>{c.setAttribute('r',22);c.setAttribute('stroke','#6b3f1ecc');c.setAttribute('stroke-width',7)}),
  /* a panel of my own, under the picture */
  sheet=(c,html,wire)=>kept(()=>new Promise(f=>{cap(c,'');panel(html,0);document.body.className='pan sh';wire(f);shulFit&&shulFit()}));

 /* ---- where ---- */
 S.t=600;S.L=S.Ls=1;NO=0;
 await next(()=>yard());if(gone())return;
 await okay('Sukkot is five days after Yom Kippur. I’m going to build a sukkah in my back yard, and eat in it for the festival.','','Look at the yard');if(gone())return;
 const spots=TP('roof',100,470,210,180,'Under the roof’s edge')+TP('wall',320,420,150,110,'Beside the tall wall')+TP('line',495,430,200,160,'Under the washing line')+TP('lawn',325,620,230,160,'On the open lawn')+TP('tree',665,540,220,170,'Under the tree');
 let said='Where shall I build it?',sub='I tap a place in the yard.';
 for(;;){redraw({},spots);mark();q=await pickOne(said,sub,[]);if(gone())return;A.tick();
  if(q==='roof'||q==='tree'){o.spot=q;o.pile=1;o.walls='three';o.mat='wood';o.thick=5;redraw();A.no();helped('suk');await okay(q==='tree'?'Not under the tree. A sukkah has to be under the open sky, and here the branches would be over my head.':'Not under the roof’s edge. A sukkah has to be under the open sky, and here the house is over it.','','Try somewhere else');if(gone())return;o.spot=o.walls=o.mat='';o.pile=o.thick=0;said='Where else could it go?';continue}
  o.spot=q;redraw({},`<g transform="translate(${SPOTS[q][0]} ${SPOTS[q][1]})"><path d="M-129 0L-99 -30H99L129 0Z" fill="#fff6e2" opacity=".7" stroke="#3a2417" stroke-width="3" stroke-dasharray="12 8"/></g>`);A.good(2);
  await okay({wall:'The wall next door shades this corner. That’s fine. It stands beside the sukkah, and nothing is over it.',line:'A washing line overhead is fine. The sky is still open above me.',lawn:'Open lawn, with nothing but sky above it. That’s good.'}[q],'','Build it here');if(gone())return;break}

 /* ---- walls first, then the sechach ---- */
 const stacks=`<g transform="translate(150 705)" stroke="#4a2c14" stroke-width="3"><rect x="-70" y="0" width="150" height="18" fill="#c08d58"/><rect x="-62" y="-18" width="150" height="18" fill="#b4814e"/><rect x="-74" y="-36" width="150" height="18" fill="#c99a63"/></g><g transform="translate(755 725)" fill="none" stroke-linecap="round"><path d="M-80 0Q0 -30 80 -4M-70 16Q10 -14 76 14M-82 -14Q-6 -48 72 -24" stroke="#5f8a3c" stroke-width="12"/><path d="M-84 30L84 20" stroke="#d9b866" stroke-width="11"/></g>`+TP('walls',60,650,200,100,'The wall panels')+TP('sech',660,660,200,100,'The pile of branches');
 said='The boards for the walls are on one side, and a pile of branches for the roof on the other.';sub='What do I put up first?';
 for(;;){redraw({},stacks);mark();q=await pickOne(said,sub,[['walls','The walls'],['sech','The roof']]);if(gone())return;if(q==='walls')break;A.no();helped('suk');said='Walls first, then the sechach. The sechach is the roof of branches. I leave the pile where it is for now.';sub=''}
 yard({},1);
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
 const snap=()=>{IMG.sukphoto='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -640 680 940" width="340" height="470"><rect x="-340" y="-640" width="680" height="640" fill="#bfe0ee"/><rect x="-340" y="0" width="680" height="300" fill="#8dbb5f"/>${{tree:'',roof:'',wall:'<rect x="-340" y="-300" width="680" height="240" fill="#c99a7c"/>',line:'<path d="M-340 -590Q0 -550 340 -590" fill="none" stroke="#3a2417" stroke-width="6"/>',lawn:''}[o.spot]}${sukArt(o)}</svg>`)};
 const WHERE={wall:'It stands beside the neighbours’ wall. Shade from the side is fine.',line:'The washing line over it is no trouble.',lawn:'Open lawn, open sky. Good.'},
  WALLS={bit:'Two walls and a little of a third is enough. Four with a door would be better still.',three:'Three walls, good.',four:'Four walls and a door. That’s the nicest way.'},
  MAT={wood:'The wooden walls will stand up to the wind.',canvas:'Canvas tied top and bottom. It won’t flap.'};
 const thickTalk=()=>o.thick>6?'But that roof is very thick. If rain can’t get through, some say it isn’t valid. Take some off before tonight.':o.thick===6?'The roof is good and shady. Look up tonight, and see that a star or two shows.':'The roof is right: more shade than sun, and you’ll still see the stars.';
 snap();cap('');$('#panel').innerHTML='';
 await askPhoto('My sukkah. Does it look all right to you?','sukphoto',`${WHERE[o.spot]} ${WALLS[o.walls]} ${MAT[o.mat]} ${thickTalk()}${o.thick>6?'':' It’s a kosher sukkah.'}`);if(gone())return;
 if(o.thick>6){said='The Rabbi says it’s too thick.';
  for(;;){q=await laying(said);if(gone())return;o.thick=q==='none'?0:+q;redraw();if(o.thick>=4&&o.thick<=6)break;A.no();helped('suk');said=o.thick<4?'Now there’s more sun than shade. A little more.':'It’s still very thick. A few more off.'}
  snap();A.good(3);cap('');await askPhoto('I’ve taken some off. How’s this?','sukphoto','That’s it. More shade than sun, and room for the rain. It’s a kosher sukkah.');if(gone())return}

 /* ---- the etrog ---- */
 const PRICE={broken:150,never:150,scab:120,spot:150,small:150,fine:200};
 const spot6=shuffle(Object.keys(ETR)),P6=[[250,960],[450,960],[650,960],[250,1150],[450,1150],[650,1150]];
 const shop=()=>{const[w,h]=META.noa1;scene(900,1350,`<image href="${IMG.jshop}" width="900" height="1350"/>${W?`<clipPath id="ctr"><rect width="900" height="848"/></clipPath><g clip-path="url(#ctr)">${pic('noa1',130,420,700*w/h,700)}</g>`:''}${spot6.map((k,i)=>etrog(k,P6[i][0],P6[i][1],.95)).join('')}${spot6.map((k,i)=>TP('e_'+k,P6[i][0]-90,P6[i][1]-90,180,180,'Etrog '+(i+1))).join('')}`,[150,850,600,410]);
  /* the dots sit under each etrog, so that they don't hide the marks */
  $$('#shul .tp circle').forEach(c=>c.setAttribute('cy',+c.getAttribute('cy')+92))};
 const close=k=>scene(600,600,`<rect x="-1500" y="-1500" width="3600" height="3600" fill="#8a5530"/><ellipse cx="300" cy="320" rx="270" ry="250" fill="#b98557"/>${k==='small'?etrog(k,215,330,2.7)+'<g transform="translate(420 330)"><ellipse cx="0" cy="0" rx="66" ry="86" fill="#fbf3df" stroke="#6b5312" stroke-width="6"/></g>':etrog(k,300,320,2.7)}`,[30,30,540,540]);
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
 const dark=`<rect x="-1500" y="-1500" width="3900" height="3900" fill="#141a45" opacity=".38"/>`,
  stars=[[90,60],[230,130],[380,40],[520,110],[660,70],[840,140]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5" fill="#fff"/>`).join(''),
  /* night lies over the yard, and the sukkah is lit inside it */
  night=(x={})=>{const at=SPOTS[o.spot],people=who(S.who+'_stand',-135,-14,330)+who(W?'noa1':'ez1',145,-14,330);yard({},1);
   put_(yardArt({...o,walls:'',pile:0})+dark+stars+`<g transform="translate(${at[0]} ${at[1]}) scale(.43)">${sukArt(o,{night:1,table:1,people,...x})}</g>`)};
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
  /* my two hands, and what goes in each */
  const hand=x=>`<g transform="translate(${x} 470)" fill="#e2ac85" stroke="#6b4320" stroke-width="4" stroke-linejoin="round"><path d="M-34 170V40q-22-20-18-48q4-22 36-24h34q34 2 34 30q2 28-18 44v128z"/><path d="M-46 4h40M-48 26h38" fill="none"/></g>`,
   bunch=(t='')=>`<g transform="${t}"><g transform="translate(420 500) rotate(-37) scale(2) translate(-30 -212)"><clipPath id="lv"><path d="M0 0H190V128H130L70 180L62 240H0Z"/></clipPath><image href="${IMG.o_lulav}" width="190" height="240" clip-path="url(#lv)"/></g></g>`,
   held=(h={})=>`<rect x="-1500" y="-1500" width="3600" height="3600" fill="#e9dcc2"/>${h.bunch?bunch(h.t):''}${h.etrog?etrog(mine,190,392,1,h.flip):''}${hand(190)}${hand(420)}`,
   show=(h,box=[60,0,500,640])=>scene(600,640,held(h),box);
  await next(()=>show({}));if(gone())return;
  await until('suk','The bound lulav, with its hadassim and aravot. Which hand takes it?','',[['l','My left hand'],['r','My right hand']],'r',{l:'The bundle goes in my right hand, and the etrog in my left.'});if(gone())return;
  A.cloth();put_(held({bunch:1}));
  await until('suk','And which way round does it face?','',[['me','Its spine towards me'],['away','Its spine away from me']],'me',{away:'I turn the spine of the lulav towards me.'});if(gone())return;
  A.tick();put_(held({bunch:1,etrog:1}));
  await until('suk','The etrog is in my left hand. How do I hold it while I say the bracha?','',[['up','The way it grew'],['down','Upside down']],'down',{up:'Not yet. For the bracha it’s upside down, and I turn it over after.'});if(gone())return;
  put_(held({bunch:1,etrog:1,flip:1}));A.tick();
  await okay('I stand, with the etrog upside down.','It’s the first day, so Shehecheyanu comes too.','Say the bracha');if(gone())return;
  cap('');await sayIt('lulav1');if(gone())return;show({bunch:1,etrog:1,flip:1});
  await okay('Now I bring the two together.','','Turn the etrog over');if(gone())return;A.good(2);put_(held({bunch:1,etrog:1}));
  /* six directions, three shakes each. Sam: I face north, so east is on my right and south is behind me */
  const DIR=[['e','East'],['s','South'],['w','West'],['n','North'],['u','Up'],['d','Down']],TILT={n:'translate(70 120) scale(.82)',e:'rotate(32 420 500)',s:'translate(-84 -90) scale(1.18)',w:'rotate(-32 420 500)',u:'translate(0 -70)',d:'rotate(148 420 400)'};
  show({bunch:1,etrog:1},[60,60,500,510]);
  q=await sheet('I face north. Now I wave, three times in each of six directions.',`<p class="und" role="status">Which way first?<small>East, south, west, north, up, down.</small></p><div class="list duo sm6" style="grid-template-columns:repeat(3,1fr)">${DIR.map(([k,t])=>`<button class="btn alt" data-w6="${k}">${t}</button>`).join('')}</div>`,f=>{let n=0,busy6=0;on('[data-w6]',async b=>{const k=b.dataset.w6;if(busy6||b.disabled)return;
    if(k!==DIR[n][0]){A.no();helped('suk');$('#panel .und').innerHTML=`${DIR[n][1]} comes next.<small>East, south, west, north, up, down. That’s one order. Customs differ.</small>`;return}
    busy6=1;for(let i=0;i<3;i++){put_(held({bunch:1,etrog:1,t:TILT[k]}));A.noise(2600,.16,.05,0,.7);await wait(150);if(gone())return;put_(held({bunch:1,etrog:1}));await wait(130);if(gone())return}
    b.disabled=true;n++;busy6=0;$('#panel .und').innerHTML=n<6?`${DIR[n-1][1]}. Three times.<small>Which way next?</small>`:'All six.<small>Some go another way round. Customs differ.</small>';if(n===6){A.good(4);await wait(900);f('ok')}})});if(gone())return;
  put_(held({bunch:1,etrog:1}));
 }
 await next(()=>shulStand('yt'));if(gone())return;
 await okay(have?'Then Hallel, sung in full every day of Sukkot. We wave again at “Hodu” and at “Ana Hashem hoshia na”.':'Then Hallel, sung in full every day of Sukkot. All the lulavim move together at “Hodu”.','',o.lent?'Give it back':'Sing');if(gone())return;
 if(o.lent){await okay('I give her set back. “Thank you,” I say.','','Go home');if(gone())return}

 const WAS={bit:'two walls and a bit',three:'three walls',four:'four walls and a door'};
 yearEnd('Sukkot',[`My sukkah stood ${SPOTS[o.spot][2]}, with ${WAS[o.walls]}${o.first>6&&o.thick<7?', and I thinned the roof':''}.`,
  W?`I chose ${ENAME[o.etrog]}, and left it in the shop.`:`I bought ${ENAME[o.etrog]}.`,
  `I ate in the sukkah with ${pal}. `+(W?(o.lent?'In shul I borrowed a set, and gave it back.':'In shul I heard Hallel.'):'In shul I waved my lulav.')],'Build it again',()=>openYear(S.who,'suk'))})()}
