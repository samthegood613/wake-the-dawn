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
   Everything in this chapter is drawn, but for the people and the two places outside. The briefs for the painter are in the pull request */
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
function box7(W0,H0,inner,box,lim){easel(W0,H0,W0/2,inner);const sv=$('#shul svg');Z=[0,0,0];
 shulFit=()=>{sides();const c=$('#cap').getBoundingClientRect(),d=$('#panel'),ph=d.innerHTML?d.offsetHeight:0,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=ph?vh-(parseFloat(getComputedStyle(d).bottom)||88)-ph-6:vh-88,[x,y,w,h]=box,s=Math.max(.1,Math.min((vw-6)/w,(b-t)/h,2)),l=vw/2-(x+w/2)*s;
  sv.style.cssText=`width:${W0*s}px;height:${H0*s}px;left:${lim&&W0*s>vw?Math.min(0,Math.max(vw-W0*s,l)):l}px;top:${!ph&&vw<vh?b-(y+h)*s:(t+b)/2-(y+h/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock()}
/* I tap, and a wrong tap gets its reason. why may name each thing, and x is for all the rest */
async function tap7(k,c,sub,ok,why={}){let q;for(;;){q=await pickOne(c,sub,[]);if(ok.includes(q))return q;A.no();helped(k);wrongCap();c=why[q]||why.x||c;sub=''}}
/* pages to read, one after the other */
const pages7=(c,l,last)=>kept(()=>new Promise(f=>{let i=0;const draw=()=>{cap('');const p=l[i],end=i===l.length-1;panel(`<div class="page pg7" style="--c:${c}"><small>${p.b}</small><h3>${p.h}</h3>${p.t}</div><div class="list${i?' duo':''}" style="margin-top:10px">${i?'<button class="btn alt" data-p>Back</button>':''}<button class="btn" data-nx>${end?last:'Turn the page'}</button></div>`,0);document.body.className='pan sh';
 on('[data-p]',()=>{i--;A.page();draw()});on('[data-nx]',()=>{A.page();if(!end){i++;return draw()}$('#panel').innerHTML='';f('ok')})};draw()}));
document.head.insertAdjacentHTML('beforeend','<style>.pg7 small.sr{display:block;margin:-4px 0 8px}@media(max-height:620px){.pg7{padding:9px 12px 3px}.pg7 p{font-size:15px;line-height:1.3;margin-bottom:7px}.pg7 h3{font-size:18px}.pg7 .he{font-size:21px;line-height:1.35}}.st7{animation:st7 1.5s infinite ease-in-out}@keyframes st7{0%{opacity:0;transform:translateY(8px)}50%{opacity:.8}100%{opacity:0;transform:translateY(-16px)}}</style>');

/* ----- the clothes. Each one: what its cloth looks like, its colour, its label, its price. fib is what the label says it is made of */
const CUT7={
 m:{mix:{n:'The grey check suit',c:'#8b8f98',d:'#63676f',pt:'chk',l:['Wool 60%','Linen 40%'],r:'R3 400'},
  wool:{n:'The navy suit',c:'#2f436e',d:'#1f2f52',pt:'tw',l:['Pure wool','Made by hand'],r:'R24 000'},
  plain:{n:'The brown suit',c:'#7d6350',d:'#5d4838',pt:'tw',l:['Pure wool'],r:'R2 800'},
  linen:{n:'The blue suit',c:'#8fb0c9',d:'#6b8ca6',pt:'slb',l:['Pure linen'],r:'R4 200'},
  poly:{n:'The black suit',c:'#3a3a42',d:'#26262d',pt:'',l:['Polyester 100%'],r:'R1 500'}},
 w:{mix:{n:'The grey check coat',c:'#a29a94',d:'#7a726c',pt:'chk',l:['Wool 70%','Linen 30%'],r:'R2 900'},
  wool:{n:'The red coat',c:'#a8453f',d:'#7f302c',pt:'tw',l:['Pure wool','Made by hand'],r:'R19 000'},
  plain:{n:'The brown coat',c:'#8a6f5a',d:'#68513f',pt:'tw',l:['Pure wool'],r:'R2 600'},
  poly:{n:'The green coat',c:'#5f7d5a',d:'#456043',pt:'',l:['Cotton 100%'],r:'R1 300'}}},
 DEF7='<defs><pattern id="chk" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 4h18M4 0v18" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M0 13h18M13 0v18" stroke="#2a2a33" stroke-width="2" opacity=".3"/></pattern><pattern id="tw" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#fff" stroke-width="1.2" opacity=".18"/></pattern><pattern id="slb" width="26" height="9" patternUnits="userSpaceOnUse"><path d="M0 3h17M9 7h17" stroke="#fff" stroke-width="1.6" opacity=".45"/></pattern></defs>',
 fill7=(k,d)=>`<path d="${d}" fill="${k.c}" ${INK7s}/>${k.pt?`<path d="${d}" fill="url(#${k.pt})"/>`:''}`,
 /* hanging from a rail: the hook at 0,0. A suit is a jacket with its trousers under it, and a coat is long and has a belt */
 hang7=(k,coat,turn,held)=>{const b=coat?350:232,mir=d=>d+'" transform="scale(-1 1)';
  return`<path d="M0 22V8q0 -12 9 -12t7 12" fill="none" stroke="#55505a" stroke-width="5" stroke-linecap="round"/>${coat||held?'':fill7(k,'M-44 222L-46 372H-5L0 262L5 372H46L44 222Z')}
  ${fill7(k,'M-54 44Q-80 52 -84 96L-88 228L-60 232L-54 110Z')}${fill7(k,mir('M-54 44Q-80 52 -84 96L-88 228L-60 232L-54 110Z'))}
  <path d="M-26 27Q0 40 26 27L22 120H-22Z" fill="${k.d}" ${INK7s}/><rect x="-15" y="42" width="30" height="20" rx="2" fill="#fbf6ea" stroke="#3a2417" stroke-width="1.500"/>${turn?'<path d="M-10 49h20M-10 55h14" stroke="#3a2417" stroke-width="2"/>':''}
  ${[1,-1].map(s=>`<g transform="scale(${s} 1)">${fill7(k,`M-26 27L-56 44L-${coat?66:58} ${b}Q-30 ${b+10} 0 ${b+7}V122Z`)}<path d="M-26 27L-42 66L-28 74L-33 88L0 124L-14 70Z" fill="${k.d}" ${INK7s}/><path d="M-50 ${coat?252:184}h28v10h-28z" fill="${k.d}" ${INK7s}/></g>`).join('')}
  ${coat?`<path d="M-62 206Q0 216 62 206V224Q0 234 -62 224Z" fill="${k.d}" ${INK7s}/><rect x="-11" y="206" width="22" height="24" rx="3" fill="none" stroke="#d9b35a" stroke-width="4"/>`:''}${[142,172].map(y=>`<circle cx="6" cy="${y}" r="5" fill="${k.d}" ${INK7s}/>`).join('')}`},
 /* our street, with its sky and its road going on to the edges of a tall screen */
 street7=()=>`<rect x="-1000" y="-1500" width="3200" height="1520" fill="#dce6ea"/><rect x="-1000" y="880" width="3200" height="2000" fill="#b5aba6"/><image href="${IMG.street}" width="1190" height="898"/>`,
 /* the shop: a wall, a rail and a wooden floor */
 WALL7='<rect x="-2000" y="-1500" width="4800" height="2160" fill="#ead9bd"/><g opacity=".5">'+[...Array(24)].map((_,i)=>`<path d="M${-1100+i*125} -1500V640" stroke="#dcc49e" stroke-width="12"/>`).join('')+`</g><rect x="-2000" y="640" width="4800" height="2200" fill="#b98957"/>${[700,775,868,985,1120].map(y=>`<path d="M-2000 ${y}H2800" stroke="#8f6237" stroke-width="3" opacity=".6"/>`).join('')}<path d="M-2000 622H2800V650H-2000Z" fill="#a5764a" ${INK7}/>`;
/* three fibres under the microscope. Wool has scales, linen has joints, cotton is a twisted ribbon. r: the height of the fibre, along a width of w */
const FIB7={wool:(w,r)=>`<path d="M0 ${-r}H${w}V${r}H0Z" fill="#efe2c6" stroke="#6b5a3a" stroke-width="3"/>${[...Array(Math.round(w/(r*.9)))].map((_,i)=>`<path d="M${i*r*.9+4} ${-r}q${r*.75} ${r*.5} ${i%2?r*.3:r*.5} ${r}t${r*.1} ${r}" fill="none" stroke="#6b5a3a" stroke-width="2.500"/>`).join('')}`,
 linen:(w,r)=>{const n=Math.max(2,Math.round(w/(r*4)));return`<path d="M0 ${-r*.7}H${w}V${r*.7}H0Z" fill="#e6dcae" stroke="#6b5f2f" stroke-width="3"/><path d="M0 0H${w}" stroke="#6b5f2f" stroke-width="1.500"/>${[...Array(n)].map((_,i)=>{const x=(i+.5)*w/n;return`<path d="M${x-5} ${-r}V${r}M${x+5} ${-r}V${r}M${x-9} ${-r*.8}L${x+9} ${r*.8}" stroke="#6b5f2f" stroke-width="3.500"/>`}).join('')}`},
 cotton:(w,r)=>{const n=Math.max(2,Math.round(w/(r*3.2))),l=w/n;return[...Array(n)].map((_,i)=>`<path d="M${i*l} 0Q${(i+.5)*l} ${-r*1.7} ${(i+1)*l} 0Q${(i+.5)*l} ${r*1.7} ${i*l} 0Z" fill="${i%2?'#f4f1e8':'#fffdf6'}" stroke="#7a7668" stroke-width="3"/>`).join('')}};

function theSuit(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',pal=W?'Noa':'Ezra',K=CUT7[S.who],L=Object.keys(K),it=W?'coat':'suit',read=new Set();let mine,sel,q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  /* the rail, with a friend and me standing in front of it, clear of the clothes */
  rail=x=>box7(800,920,DEF7+WALL7+`<path d="M8 96H792" stroke="#55505a" stroke-width="12" stroke-linecap="round"/><path d="M22 90V-1500M778 90V-1500" stroke="#55505a" stroke-width="9"/>`
   +L.map((k,i)=>{const X=800/L.length*(i+.5);return thing7(k,K[k].n,X-Math.min(96,400/L.length),70,Math.min(192,800/L.length),430,`<g transform="translate(${X} 100) scale(${L.length>4?.86:1})">${hang7(K[k],W,read.has(k))}</g>`)}).join('')
   +`<ellipse cx="290" cy="884" rx="210" ry="22" fill="#9c3f3a" ${INK7s}/>`+stand7(W?'noa2':'ez2',205,884,360)+stand7(W?'w_stand':'m_stand',370,884,350)+till(600,892)+(x||''),[0,0,800,920]),
  till=(x,y)=>`<path d="M${x-110} ${y-175}H${x+190}V${y}H${x-110}Z" fill="#a5764a" ${INK7}/><path d="M${x-125} ${y-190}H${x+205}V${y-170}H${x-125}Z" fill="#c99a68" ${INK7}/><path d="M${x-62} ${y-192}L${x-50} ${y-250}H${x+50}L${x+62} ${y-192}Z" fill="#6f7686" ${INK7}/><rect x="${x-32}" y="${y-292}" width="64" height="40" rx="6" fill="#cfe3d6" ${INK7}/>`,
  /* inside the jacket, close to. turned: whether the label shows its words */
  inside=(k,turned)=>{const g=K[k],lab=turned?`<rect x="250" y="190" width="300" height="200" rx="8" fill="#fbf6ea" ${INK7}/><path d="M262 202H538V378H262Z" fill="none" stroke="#b9ad98" stroke-width="3" stroke-dasharray="9 7"/>${g.l.map((t,i)=>`<text x="400" y="${g.l.length>1?275+i*62:305}" text-anchor="middle" font-size="38" font-weight="700" fill="#2a1c22">${t}</text>`).join('')}`
    :`<rect x="270" y="210" width="260" height="160" rx="8" fill="#efe6d2" ${INK7}/><path d="M282 222H518V358H282Z" fill="none" stroke="#b9ad98" stroke-width="3" stroke-dasharray="9 7"/><g fill="none" stroke="#8a7d68" stroke-width="5"><path d="M322 268l8 44h42l8 -44M322 278q14 -9 29 0t29 0"/><path d="M420 312l28 -44l28 44z"/></g>`;
   box7(800,920,DEF7+WALL7+`<path d="M400 60V-10q0 -40 34 -34" fill="none" stroke="#55505a" stroke-width="12" stroke-linecap="round"/><path d="M150 96Q400 30 650 96L700 640H100Z" fill="${g.d}" ${INK7}/>${[200,270,530,600].map(x=>`<path d="M${x} 130V630" stroke="#fff" stroke-width="2" opacity=".14"/>`).join('')}
   <path d="M150 96Q400 190 650 96L620 76Q400 20 180 76Z" fill="${g.c}" ${INK7}/>`+thing7('label','The label',235,175,330,230,lab)
   +[['M170 80L40 130L10 660H215L240 250Z'],['M630 80L760 130L790 660H585L560 250Z']].map(d=>fill7(g,d[0])).join('')
   +`<g transform="translate(668 250) rotate(7)"><path d="M0 -70V-22" stroke="#3a2417" stroke-width="3"/><path d="M-66 -22H66V46H-66Z" fill="#fff6e2" ${INK7}/><text y="24" text-anchor="middle" font-size="30" font-weight="700" fill="#2a1c22">${g.r}</text></g>`
   +`<path d="M-2000 700H2800V2800H-2000Z" fill="#c99a68" ${INK7}/><path d="M-2000 738H2800" stroke="#a5764a" stroke-width="5"/>`
   +thing7('back','Back on the rail',20,690,350,225,`<path d="M50 760H340" stroke="#55505a" stroke-width="12" stroke-linecap="round"/><g transform="translate(195 764) scale(.9)"><path d="M0 22V8q0 -12 9 -12t7 12M-70 62L0 22L70 62Z" fill="none" stroke="#7a4a22" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/></g>${tag7(195,880,'Back on the rail')}`)
   +thing7('buy','Buy it',430,690,350,225,`<path d="M505 840L520 772H690L705 840Z" fill="#6f7686" ${INK7}/><rect x="560" y="718" width="90" height="52" rx="7" fill="#cfe3d6" ${INK7}/><path d="M538 800h34M588 800h34M638 800h34M534 820h34M588 820h34M642 820h34" stroke="#e8ecf2" stroke-width="9"/>${tag7(605,880,'Buy it')}`),[0,0,800,920])},
  /* two places, from the pavement: the laboratory on the left and my own door */
  outside=()=>box7(1190,898,street7()+thing7('lab','The shaatnez laboratory',16,410,262,270,dot7(66,600)+tag7(168,440,'Shaatnez laboratory',27))+thing7('home','Home',560,410,262,270,dot7(774,600)+tag7(700,440,'Home',30))
   +stand7(W?'w_stand':'m_stand',420,860,265)+DEF7+`<g transform="translate(${W?452:456} ${W?728:732}) scale(${W?.34:.48})">${hang7(K[sel],W,0,1)}</g>`,[16,320,836,550],1),
  /* the work table in the laboratory. st: 0 the jacket lies closed, 1 its collar is open, 2 the thread is pulled, 3 the stiff cloth is out, 4 new cloth, sewn, with its ticket */
  table=(st,tps)=>{const g=K[sel],lin=sel==='wool';return box7(800,920,DEF7+`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#c99a68"/>${[60,300,560,840].map(y=>`<path d="M-2000 ${y}H3000" stroke="#a5764a" stroke-width="4" opacity=".7"/>`).join('')}<rect x="30" y="120" width="740" height="640" rx="22" fill="#5f8577" ${INK7}/><path d="M50 200H750M50 300H750M50 400H750M50 500H750M50 600H750M50 700H750M130 140V740M230 140V740M330 140V740M430 140V740M530 140V740M630 140V740" stroke="#fff" stroke-width="2" opacity=".16"/>
   <g transform="translate(400 120)">${fill7(g,'M-170 110Q-300 150 -320 330L-330 560L-215 575L-180 330Z')}${fill7(g,'M170 110Q300 150 320 330L330 560L215 575L180 330Z')}<path d="M-95 70Q0 110 95 70L80 350H-80Z" fill="${g.d}" ${INK7}/>${[1,-1].map(s=>`<g transform="scale(${s} 1)">${fill7(g,'M-95 70L-190 115L-205 590Q-100 606 0 600V360Z')}<path d="M-95 70L-148 190L-102 212L-116 250L0 360L-52 190Z" fill="${g.d}" ${INK7}/><path d="M-170 440h100v26h-100z" fill="${g.d}" ${INK7}/></g>`).join('')}<path d="M0 360V600" ${INK7} fill="none"/>${[410,490].map(y=>`<circle cx="18" cy="${y}" r="13" fill="${g.d}" ${INK7}/>`).join('')}
   ${st?`<path d="M-150 60Q0 150 150 60L126 20Q0 74 -126 20Z" fill="${st===3?g.d:st===4?'#fffdf6':lin?'#dcc98e':'#f1ecdd'}" ${INK7}/>${st===3?'':`<path d="M-118 52Q0 118 118 52M-122 40Q0 98 122 40" fill="none" stroke="#8a7d48" stroke-width="2.500" stroke-dasharray="7 6"/>`}`:''}${!st||st===4?fill7(g,`M-165 78Q0 178 165 78L128 ${st===4?30:6}Q0 ${st===4?80:60} -128 ${st===4?30:6}Z`):`<g transform="translate(0 -40)">${fill7(g,'M-165 64Q0 -36 165 64L150 84Q0 0 -150 84Z')}</g>`}
   ${st===1?'<path d="M24 96q34 26 12 54t26 46q22 10 36 -8" fill="none" stroke="#fff8dc" stroke-width="7" stroke-linecap="round"/><path d="M24 96q34 26 12 54t26 46q22 10 36 -8" fill="none" stroke="#6b5f2f" stroke-width="2"/>':''}
   ${st===4?`<g transform="translate(118 250) rotate(8)"><path d="M-40 -60L-10 -32" stroke="#3a2417" stroke-width="3"/><rect x="-75" y="-34" width="150" height="66" rx="8" fill="#fff6e2" ${INK7}/><text y="10" text-anchor="middle" font-size="30" font-weight="700" fill="#2c5a3a">Checked</text></g>`:''}</g>
   ${/* whoever checks it sits across the table from me: the two hands at the top */`<g transform="translate(182 128) rotate(168) scale(.44)">${pic('hL',-144,0,289,460)}</g><g transform="translate(618 128) rotate(192) scale(.44)">${pic('hR',-144,0,283,460)}</g>`}
   <g transform="translate(120 ${900})"><path d="M-62 0H62V-16H-62Z" fill="#33363f" ${INK7}/><path d="M28 -16Q62 -80 18 -126L2 -112Q30 -74 6 -16Z" fill="#5a6070" ${INK7}/><path d="M-46 -50H26V-38H-46Z" fill="#5a6070" ${INK7}/><path d="M-20 -60L-8 -136L16 -132L4 -56Z" fill="#cfd4de" ${INK7}/><path d="M-10 -136L-6 -156L20 -152L16 -132Z" fill="#33363f" ${INK7}/></g>
   ${st===3?`<path d="M330 850Q480 900 640 846L622 810Q480 854 352 812Z" fill="#dcc98e" ${INK7}/>`:`<g transform="translate(560 836) rotate(-14)"><path d="M0 0L150 -22L154 -12L10 12Z" fill="#cfd4de" ${INK7}/><path d="M0 12L150 30L154 20L10 0Z" fill="#dfe3ea" ${INK7}/><circle cx="-22" cy="-14" r="20" fill="none" stroke="#9c3f3a" stroke-width="11"/><circle cx="-22" cy="24" r="20" fill="none" stroke="#9c3f3a" stroke-width="11"/></g>`}${tps||''}`,[0,0,800,920])},
  /* what I see when I look down the microscope, and three cards on the table under it */
  CARD={wool:'Wool',linen:'Linen',cotton:'Cotton'},
  scope=(fib,ask)=>box7(800,920,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#c99a68"/><circle cx="400" cy="290" r="284" fill="#2b2e38"/><circle cx="400" cy="290" r="252" fill="#f5f3e4"/><clipPath id="eye7"><circle cx="400" cy="290" r="252"/></clipPath><g clip-path="url(#eye7)"><g transform="translate(120 360) rotate(-15)">${FIB7[fib](600,46)}</g></g><circle cx="400" cy="290" r="252" fill="none" ${INK7}/>`
   +Object.keys(CARD).map((f,i)=>{const x=18+i*260,c=`<rect x="${x}" y="640" width="244" height="262" rx="16" fill="#fff6e2" ${INK7}/><g transform="translate(${x+24} 735)">${FIB7[f](196,30)}</g><text x="${x+122}" y="862" text-anchor="middle" font-size="38" font-weight="700" fill="#2a1c22">${CARD[f]}</text>`;return ask?thing7(f,CARD[f],x,640,244,262,c):c}).join(''),[0,0,800,920]);
 S.t=900;S.L=S.Ls=1;NO=0;
 /* ---- the shop, and the law before anything is asked ---- */
 await next(()=>rail());if(gone())return;
 await okay(W?'I need a new coat, and Noa has come to the shop with me.':'I need a suit for the wedding, and Ezra has come to the shop with me.',`${pal}: “Before you choose, look at this verse.”`,'“Show me”');if(gone())return;
 await pages7('#4a5a78',[
  {b:'Devarim 22:11',h:'Shaatnez',t:'<p class="he">לֹא תִלְבַּשׁ שַׁעַטְנֵז, צֶמֶר וּפִשְׁתִּים יַחְדָּו</p><p>“Don’t wear shaatnez, wool and linen together.”</p><p>Wool is from sheep, and linen is from the flax plant. When they’re woven or sewn together in one garment, I don’t wear it.</p><p>A wool jacket over a linen shirt is fine, because nothing joins them.</p><small class="sr">Peninei Halacha, Kashrut 5:1</small>'},
  {b:'Peninei Halacha, Kashrut 5:8',h:'What the label tells me',t:`<p><b>No wool and no linen:</b> there’s nothing to check.</p><p><b>An ordinary wool ${it}:</b> nothing to check.</p><p><b>A very expensive wool ${it}:</b> I have it checked before I wear it. Its collar may be stiffened with linen.</p>${W?'':'<p><b>A linen suit:</b> checked too. There may be wool in its collar.</p>'}<p><b>Wool and linen:</b> that’s shaatnez, and I leave it in the shop.</p>`}],'Choose');if(gone())return;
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
  await tap7('suit',`My ${it} is paid for. Where do I take it?`,'',['home'],{lab:mine==='plain'?`It’s wool, but an ordinary ${it}. Only a very expensive one has to be checked.`:`The label says ${W?'cotton':'polyester'}. There’s no wool and no linen, so there’s nothing to check.`});if(gone())return;
  await cupboard();if(gone())return;sel='wool';
  S.t=990;await next(()=>table(0));if(gone())return;
  await okay(`${pal} bought the ${W?'red coat':'navy suit'}. It’s wool, and very expensive, so it goes to the laboratory.`,`I go with ${W?'her':'him'}.`,'Watch the check');if(gone())return}
 else{await tap7('suit',`My ${it} is paid for. Where do I take it?`,'',['lab'],{home:check[mine]});if(gone())return;S.t=990;await next(()=>table(0));if(gone())return}
 /* ---- the laboratory ---- */
 const other=sel==='wool'?'linen':'wool',own=sel===mine;
 const spots=thing7('collar','The collar',250,100,300,150,dot7(400,178))+thing7('sleeve','The sleeve',66,330,150,330,dot7(140,490))+thing7('pocket','The pocket',445,505,170,150,dot7(522,572));
 table(0,spots);
 await tap7('suit','At the laboratory.',`The checker: “Where might there be ${other}?”`,['collar'],{sleeve:`The ${other} would be where the ${it} is made stiff. That’s the collar.`,pocket:`Not the pocket. The ${other} would be in the collar, to make it stiff.`});if(gone())return;
 A.noise(2400,.3,.1,0,1);table(1,thing7('thread','The loose thread',380,180,170,170,dot7(490,300)));
 await pickOne('The checker opens the collar. There’s a stiff cloth inside it.','A thread is hanging out.',[]);if(gone())return;
 const fib=sel==='wool'?'linen':'cotton';A.cloth();await next(()=>scope(fib));if(gone())return;
 await okay('I look through the microscope.','Wool has scales. Linen has joints, like bamboo. Cotton is twisted, like a ribbon.','Look again');if(gone())return;
 scope(fib,1);const SEE={wool:'I don’t see scales, so it isn’t wool.',linen:'I don’t see joints, so it isn’t linen.',cotton:'It’s straight. It doesn’t twist, so it isn’t cotton.'};
 await tap7('suit','Which one is our thread?','Peninei Halacha, Kashrut 5:8',[fib],SEE);if(gone())return;A.good(3);
 const g=`${own?'my':W?'Noa’s':'Ezra’s'} ${it}`;
 if(fib==='linen'){await next(()=>table(1,thing7('cloth','The stiff cloth',250,90,300,150,dot7(400,214))));if(gone())return;
  await tap7('suit',`Linen, in ${g}, which is wool. Joined like this it’s shaatnez.`,'The linen has to come out.',['cloth']);if(gone())return;A.noise(2400,.4,.12,0,1);table(3);
  await okay('The linen is out.','The checker puts cotton in its place.','Sew it up');if(gone())return}
 else{await next(()=>table(1));if(gone())return;await okay(`Cotton. There’s no wool in ${g}.`,'The checker sews the collar up again.','Go on');if(gone())return}
 A.cloth();A.good(4);table(4);
 await okay(`There’s no shaatnez in ${own?'it':g}, so ${own?'I':W?'she':'he'} can wear it.`,'',own?'Take it home':'Go home');if(gone())return;
 if(own){await cupboard();if(gone())return}
 const sew=sel==='wool'?'Linen was found in the collar and taken out.':'The collar was checked, and there was no wool in it.';
 yearEnd(W?'A new coat':'A suit for the wedding',[`I read ${read.size} of the ${L.length} labels.`,`I bought ${K[mine].n.replace('The','the')}. ${mine==='poly'?`It’s ${W?'cotton':'polyester'}, so there was nothing to check.`:mine==='plain'?`It’s an ordinary wool ${it}, so there was nothing to check.`:mine==='wool'?'It’s very expensive wool, so it went to the laboratory.':'It’s linen, so it went to the laboratory.'}`,own?sew:`${pal}’s was very expensive wool. ${sew}`],'Shop again',()=>openYear(S.who,'suit'));
 /* ---- my own cupboard ---- */
 async function cupboard(){const room=on=>box7(800,800,`<rect x="-600" y="-1400" width="2000" height="1420" fill="#e6dccd"/><rect x="-600" y="780" width="2000" height="1600" fill="#b98957"/><image href="${IMG.view}" x="${VIEW.bed[0]}" y="${VIEW.bed[1]}" width="${VIEW.bed[2]}" height="${VIEW.bed[3]}" preserveAspectRatio="none"/><image href="${IMG.bed}" width="800" height="800"/>`+DEF7+whoAt('bed',W?'w_stand':'m_stand',545,745)+(on?`<path d="M676 250H796V570H676Z" fill="#3a2417"/><path d="M676 268H796" stroke="#c9a66b" stroke-width="6"/><g transform="translate(736 272) scale(.62)">${hang7(K[mine],W,1)}</g>`:`<g transform="translate(${W?609:617} ${W?485:495}) scale(${W?.67:.96})">${hang7(K[mine],W,1,1)}</g>`+TP('cup',672,236,128,350,'My cupboard')),[330,190,470,590],1);
  S.t=['poly','plain'].includes(mine)?965:1050;await next(()=>room(0));if(gone())return;await pickOne(`I’m home with my ${it}.`,'I hang it in the cupboard.',[]);if(gone())return;A.cloth();room(1);await okay(['poly','plain'].includes(mine)?'There was nothing to check, so it’s ready to wear.':`My ${it} has been checked, and it’s ready to wear.`,'','Go on')}})()}
