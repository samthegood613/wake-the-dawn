/* ===== PAYDAY: what I give, and what I do without =====
   Sam, 1 January 2027: "allocate your tzedaka budget between different options that come your way, like the food bank kind of thing that we had already, a local Jewish
   school, the Eruv … You can give up to 20%. If you give less than 10% … you're able to buy more stuff. You're able to upgrade your car." And then: "You say this is more than what
   I budgeted for, I'm going to have to give up on something. What should it be?" Coffee: "every morning before you go to shul you can only have cold water", until a month at
   less than a fifth. The console pays for a month, the bicycle and the television for two, and "if you downgrade your car, then you've got the option of bigger tzedakah for the whole rest of
   the game". The design is team/designs/giving-eruv-school.md, sections 1, 7 and 8.
   And savings, 1 January 2027: "Every month you've got a bit of a savings account … If you give 15%, you're not saving anything. If you give 20%, you've got to give something up. If you
   give 10%, you're still saving a little bit. And if you give 5 or 0%, then you're saving a lot more, and you can buy your stuff 3 times quicker." The prices are Editor's (section "Savings").
   It comes six times: pay1 after Tuesday at work; pay1b after Purim, pay1c after Shavuot and pay1d before Rosh Hashanah, which can be done in one tap; pay2 when we've just been married; pay3
   after the days by the sea. The last two are decided together. Everything is counted in shares: half a pile of notes, a twentieth of the month. 8½ piles are for the month, and 3 shares are mine to give or to keep.
   Peninei Halacha, Likutim B, chapter 6, in Hebrew (https://ph.yhb.org.il/08-06-07/):
   6:5  "יש להקדים הנצרך למזון על פני הנצרך ללבוש, ואת הנצרך ללבוש על פני הנצרך לרהיטים … עניי עירך קודמים לעניי עיר אחרת"
   6:7  "מצווה מן המובחר לתת חמישית מהרווחים לצדקה, ומידה בינונית לתת מעשר מן הרווחים, והנותן פחות, מקיים את מצוות הצדקה כמידת עין רעה".
        Somebody who is really short of money "יסתפק בנתינת מתנה קטנה למי שעני ממנו"
   6:10 "צריך להפריש מהנטו, כי זה הכסף שהוא מקבל"
   6:11 "המנהג למעשה, שאפשר לתת את המעשר גם לשאר צורכי מצווה כגון בניית בית כנסת … אלא שלכתחילה יש להעדיף ליתנו לעניים או ללומדי תורה"
   6:12 "מי שחייב כסף לחבירו, ואינו יכול להחזיר לו את חובו וגם להפריש מעשר כספים, מוטב שישלם תחילה את חובו לחברו"
   6:2 says who counts as poor, and nothing here needs it.
   That nobody gives more than a fifth is Sam's "up to 20%". These sections don't say it, so no source is given for it.

   WHAT OTHER FILES USE
     gave('eruv')     tenths given so far to 'food', 'school' or 'eruv', in halves: 0, .5, 1 … 0 when nothing was given
     honour('eruv')   true when that place has had at least one whole tenth, or at least half of a total that is more than a tenth
     sold('con')      1 if I've given it up: 'con' the console, 'bike' Daniel's bicycle, 'coffee' the coffee machine, 'tv' the television, 'guit' the guitar, 'car' my car for the little green one
     noCoffee()       1 in a month without coffee
     treat('car')     1 if I've bought it: 'car', 'phone', 'guit' or 'coffee' (the machine on the kitchen counter)
   A chapter shows the flat as it was at that time of the story: what goes on the second payday is still there on Purim. PAYAT says how many paydays have been before a chapter.
   A new chapter adds its line there.
   Kept in dawn_gave_<who>, dawn_sold_<who> and dawn_treat_<who>, by the number of the payday, so playing one again only changes that one */
const PAYN={pay1:1,pay1b:2,pay1c:3,pay1d:4,pay2:5,pay3:6},
 PAYAT={pay1:0,bank:1,shab:1,shday:1,purim:1,pay1b:1,prep:2,cham:2,seder:2,seder2:2,omer:2,shav:2,yomtov:2,pay1c:2,friend:3,weeks:3,av:3,elul:3,pay1d:3,rosh:4,ten:4,kip:4,suk:4,chm:4,simt:4,chan:4,rc:4,tub:4,suit:4,wed:4,mar:4,tovel:4,pay2:4,
  fshab:5,honey:5,pay3:5,twins:6,eruv:6,school:6},
 /* what things cost, in shares */
 PRICE={phone:1,coffee:2,guit:2,bike2:2,coat:2,chair:3,bbq:3,away:4,car:6},
 /* how many months of giving more each of them pays for */
 PAYS={con:1,guit:1,bike:2,tv:2,coffee:2,car:99},MONTHS_={1:'one month',2:'two months',99:'every month from now on'};
const gaveAll=()=>S&&S.who&&LS.get('gave_'+S.who,{})||{},gaveSum=q=>q?(q.food||0)+(q.school||0)+(q.eruv||0):0,
 /* how many paydays there have been. An ordinary day at home is today, except in practice, where it is from before all this */
 paidBy=()=>!S?0:S.paid!=null?S.paid:S.yr?(S.yr in PAYAT?PAYAT[S.yr]:6):LS.pr&&!(S.f&&S.f.wan)?0:6,
 inFlat=(l,k)=>{const n=S&&S.who&&(LS.get(l+S.who,{})||{})[k];return n&&n<=paidBy()?1:0},
 /* what was given up before payday n that still pays for it */
 paysFor=n=>{const o=LS.get('sold_'+S.who,{})||{};const a=gaveAll();return Object.keys(o).find(k=>o[k]<n&&Object.keys(a).filter(p=>+p>=o[k]&&+p<n&&gaveSum(a[p])===2&&!a[p].cof).length<PAYS[k])},
 /* what there is in "For later" before payday n, in shares. It's always worked out again from what I gave and what I bought */
 savedTo=n=>{let t=0;const a=gaveAll();for(let p=1;p<n;p++)if(a[p])t=Math.max(0,t+Math.max(0,3-gaveSum(a[p])*2)-(PRICE[a[p].buy]||0));return t};
function gave(k){return Object.values(gaveAll()).reduce((n,q)=>n+(q&&+q[k]||0),0)}
function honour(k){const g=gave(k),t=Object.values(gaveAll()).reduce((n,q)=>n+gaveSum(q),0);return g>=1||t>1&&g>=t/2}
function sold(k){return inFlat('sold_',k)}
function treat(k){return sold(k)?0:inFlat('treat_',k)}
function noCoffee(){let off=0;const a=gaveAll();for(let p=1;p<=paidBy();p++)if(a[p])off=a[p].cof?1:gaveSum(a[p])<2?0:off;return off}
/* for tests/play_payday.py: how things are in a chapter */
function payLook(yr){const o=S.yr,p=S.paid,t=yr||o;S.yr=t;S.paid=null;const v={food:gave('food'),school:gave('school'),eruv:gave('eruv'),hon:['food','school','eruv'].filter(honour).join(),sold:Object.keys(PAYS).filter(sold).join(),treat:Object.keys(PRICE).filter(treat).join(),dry:noCoffee(),saved:savedTo(9),car:IMG.car2_s===IMG.car0_s?'green':IMG.car2_s===IMG['car_'+S.who+'_s_new']?'new':'mine'};S.yr=o;S.paid=p;return v}

/* ----- what is new or gone, wherever it's drawn ----- */
const PDI='stroke="#3a2417" stroke-width="1.400" stroke-linejoin="round" stroke-linecap="round"',
 /* the console stands at the end of the television cabinet, with its controller in front. 30cm high. Its foot at 0,0 */
 conPd=`<ellipse cx="2" cy="-1" rx="17" ry="3.500" fill="#3a2010" opacity=".28"/><path d="M-9 -3L-7 -57Q-6 -61 -2 -61H5Q9 -61 9 -57V-3Z" fill="#f2f0ea" ${PDI}/><path d="M-4 -60L-5 -3H3V-60Z" fill="#2b2d36"/><path d="M6 -52v9" stroke="#58a6e8" stroke-width="2" stroke-linecap="round"/><path d="M-20 -1q-3 -10 4 -11h11q7 1 4 11q-4 2 -6 -4h-7q-2 6 -6 4z" fill="#2b2d36" ${PDI}/><path d="M-16 -8h4M-14 -10v4M-7 -8h.1" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>`,
 /* a guitar on its hook, 100cm long, its middle on 0 and its top at 0 */
 guitPd=`<path d="M-5 0h10v4h-10z" fill="#7a4a26" ${PDI}/><path d="M-6 5L-5 22H5L6 5Q0 1 -6 5Z" fill="#6a3f20" ${PDI}/><path d="M-3.500 22H3.500V86H-3.500Z" fill="#8a5a30" ${PDI}/><path d="M0 76C-20 72 -24 90 -18 102C-16 107 -17 110 -22 115C-34 130 -24 152 0 152S34 130 22 115C17 110 16 107 18 102C24 90 20 72 0 76Z" fill="#d99a4e" ${PDI}/><path d="M0 81C-15 78 -19 91 -14 101" fill="none" stroke="#fff3d6" stroke-width="2" opacity=".6"/><circle cy="106" r="8" fill="#4a2c16" ${PDI}/><path d="M-11 131H11v4H-11Z" fill="#4a2c16"/><path d="M-2 8V132M0 8V132M2 8V132" stroke="#f6ead0" stroke-width=".6"/>`,
 noTvPd=(n,x='')=>`<g data-near="1"><image ${x} href="${IMG['notv'+n]}" x="783.300" y="392" width="191.300" height="112"/></g>`,
 /* the coffee machine: 88 high and 50 wide, its foot at 0,0. on: its screen is lit. jug: its metal milk jug stands on it */
 machPd=(on,jug=1)=>`<ellipse cy="-1" rx="28" ry="4" fill="#3a2010" opacity=".28"/><path d="M-20 -60H20V-6H-20Z" fill="#8f989e" ${PDI}/><path d="M-14 -54H14V-8H-14Z" fill="#5d666c"/><path d="M-25 -8H25V0H-25Z" fill="#3c4247" ${PDI}/><path d="M-25 -83Q-25 -88 -20 -88H20Q25 -88 25 -83V-54H-25Z" fill="#d3d8db" ${PDI}/><path d="M-19 -83H5V-65H-19Z" fill="${on?'#bfe9f5':'#2b2d36'}" ${PDI}/>${on?'<path d="M-13 -78H-4V-72Q-4 -69 -8.500 -69T-13 -72ZM-4 -76h3v4h-3" fill="none" stroke="#2f5f74" stroke-width="1.600"/>':''}<circle cx="15" cy="-74" r="5" fill="${on?'#6fae6a':'#8f989e'}" ${PDI}/><path d="M-12 -54H-2V-48H-12Z" fill="#3c4247" ${PDI}/>${jug?`<g transform="translate(15 -8) scale(.24)">${jugPd}</g>`:''}`,
 /* its milk jug: 100 high */
 jugPd=`<path d="M26 -78Q58 -84 54 -48Q50 -22 28 -24" fill="none" stroke="#3a2417" stroke-width="12"/><path d="M26 -78Q58 -84 54 -48Q50 -22 28 -24" fill="none" stroke="#b9c0c4" stroke-width="6"/><path d="M-44 -96L-26 -100H28L26 -60Q40 -40 36 -8Q34 0 24 0H-26Q-36 0 -38 -8Q-42 -40 -28 -62Z" fill="#c9ced2" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/><path d="M-18 -84V-62Q-28 -40 -24 -14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
 MACHAT=[723,476],machIn=(x=MACHAT[0],y=MACHAT[1],on=0,jug=1)=>`<g transform="translate(${x} ${y}) scale(${tallAt('kit','coffee_mach',x,y)/88})">${machPd(on,jug)}</g>`,
 /* what goes over the painting of my kitchen. The screen is lit on a weekday in the flat */
 kitPd=(n='')=>S&&S.who&&treat('coffee')?`<g${n?' style="filter:brightness(.62) saturate(.8)"':''}>${machIn(...MACHAT,S.yr||noCoffee()?0:1)}</g>`:'',
 homeKit=()=>treat('coffee')?`<svg aria-hidden="true" width="${px(1200)}" height="${px(800)}" viewBox="0 0 1200 800" style="position:absolute;left:${px(2533)};top:0;pointer-events:none">${kitPd()}</svg>`:'',
 /* what goes over the painting of my living room */
 flatPd=(n='')=>{if(!S||!S.who)return'';const d=n?' style="filter:brightness(.62) saturate(.8)"':'';return(sold('tv')?noTvPd(n?'_n':''):'')+(sold('con')?'':`<g transform="translate(985 506)"${d}>${conPd}</g>`)+(treat('guit')?`<g transform="translate(524 292)"${d}>${guitPd}</g>`:'')+(d?`<g${d}>${nicePd()}</g>`:nicePd())},
 /* the same in the flat that I walk about in */
 homePd=()=>`<svg aria-hidden="true" width="${px(1200)}" height="${px(800)}" viewBox="0 0 1200 800" style="position:absolute;left:${px(1333)};top:0;pointer-events:none">${sold('tv')?noTvPd('')+noTvPd('_n',`class="nite" style="opacity:${NO}"`):''}${sold('con')?'':`<g transform="translate(985 506)">${conPd}</g>`}${treat('guit')?`<g transform="translate(524 292)">${guitPd}</g>`:''}${nicePd()}</svg>`,
 /* a puppet show when there's no television: my phone stands on the cabinet */
 phoneTvPd=()=>`<circle class="glow" cx="880" cy="462" r="74" fill="#ffcf7a" opacity=".3"/>${thingAt('living','phone',880,505)}`;

/* this year's model of each car, in blue, and a phone in a gold case. They are made from the paintings there are, a colour at a time, until Painter has painted them */
async function newPaint(k,o,f){const i=new Image();i.src=IMG[k];await i.decode();const c=document.createElement('canvas'),w=c.width=i.naturalWidth,h=c.height=i.naturalHeight,x=c.getContext('2d');x.drawImage(i,0,0);const m=x.getImageData(0,0,w,h),d=m.data;
 for(let p=0;p<d.length;p+=4)if(d[p+3])f(d,p);x.putImageData(m,0,0);const b=await new Promise(r=>c.toBlob(r,'image/png'));META[o]=META[k];IMG[o]=URL.createObjectURL(b)}
const PHONE0=IMG.phone;let newPd=null;
function makeNew(){return newPd=newPd||Promise.all([...['m','w'].flatMap(w=>['s','f','b'].map(v=>newPaint(`car_${w}_${v}`,`car_${w}_${v}_new`,(d,p)=>{const r=d[p],g=d[p+1],b=d[p+2];if(r>Math.max(g,b)*1.12&&r-Math.min(g,b)>14){d[p]=Math.min(g,b)*.9;d[p+1]=g*.62+r*.3;d[p+2]=Math.min(255,r*.86+12)}}))),
 newPaint('phone0','phone_new',(d,p)=>{const l=(d[p]+d[p+1]+d[p+2])/3;if(l>40&&l<178){d[p]=Math.min(255,l*.9+88);d[p+1]=Math.min(255,l*.8+52);d[p+2]=l*.62+8}})]).catch(e=>console.warn('payday',e))}
IMG.phone0=PHONE0;META.phone0=META.phone;
Object.defineProperty(IMG,'phone',{get:()=>treat('phone')&&IMG.phone_new||PHONE0,configurable:true,enumerable:true});
if(['m','w'].some(w=>['dawn_','dawn_p_'].some(p=>/car|phone/.test(localStorage.getItem(p+'treat_'+w)||''))))makeNew();
/* the phone that I hold has its case too */
new MutationObserver(()=>document.documentElement.classList.toggle('nph',!!treat('phone'))).observe($('#panel'),{childList:true});
document.head.insertAdjacentHTML('beforeend','<style>.nph .dev{border-color:#d9ab4c;background:#d9ab4c;box-shadow:0 0 0 2px #7a5a1c,0 18px 50px #000a}</style>');

YEAR.pay1={n:'Payday',s:'My salary, and three envelopes',b:'Peninei Halacha',src:'Likutim B 6',c:'#4b7a5a',own:1,p:[],go:a=>payday(a)};
YEAR.pay1b={...YEAR.pay1,n:'Payday, after Purim',s:'The envelopes, as I left them'};
YEAR.pay1c={...YEAR.pay1b,n:'Payday, after Shavuot'};
YEAR.pay1d={...YEAR.pay1b,n:'Payday, before Rosh Hashanah'};
YEAR.pay2={...YEAR.pay1,n:'Our first payday together',s:'Two salaries, and what we give'};
YEAR.pay3={...YEAR.pay1,n:'Another payday',s:'What we owe, and what we give'};
MARRIED.pay2=MARRIED.pay3=1;
/* a pin for giving more than a tenth: an envelope with nothing on it. badges.js has the board; until it's there, nothing is shown */
if(typeof PINS==='object')PINS.more={n:'More than a tenth',c:'g',t:'I gave more than a tenth of what I was paid.',s:'Peninei Halacha, Likutim B 6:7',
 a:'<path d="M20 20H180V180H20z" fill="#dfe8cf"/><g stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M42 66H158V140H42z" fill="#fff6e2"/><path d="M42 140L86 100M158 140L114 100" fill="none"/><path d="M42 66L100 112L158 66z" fill="#f3e2bd"/></g>'};

/* ----- money, envelopes and paper, seen from above my table ----- */
const PW=900,PH1=1180,rand=n=>'R'+String(n).replace(/(\d)(?=(\d{3})+$)/g,'$1 '),
 /* grain under a picture, down to the foot of a tall phone */
 grainPd=(c,y0=1040)=>`<g fill="none" stroke="${c}" stroke-width="3" opacity=".5">${[0,1,2,3,4,5].map(i=>`<path d="M${i%2?40:330} ${y0+i*85}q160 -26 300 4t240 -6"/>`).join('')}</g>`,
 woodPd=`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#c69560"/>${[-420,-180,70,330,590,850,1110,1370,1640].map((y,i)=>`<path d="M-3000 ${y}H4000" stroke="#9a6a3c" stroke-width="3" opacity=".55"/><path d="M${i*90-200} ${y+90}q160 -26 330 4t420 -6" fill="none" stroke="#a97443" stroke-width="3" opacity=".4"/>`).join('')}`,
 /* a pile of notes with a paper band round it. Half a pile is half as wide */
 pilePd=(x,y,v,t,z=1)=>{const w=v===1?140:84,h=92;return`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-${w/2-5} ${h/2+7}h${w-2}v-6h-${w-2}z" fill="#3a2010" opacity=".3"/>${[9,6,3,0].map(i=>`<rect x="${-w/2+i*.5}" y="${-h/2+i}" width="${w}" height="${h}" rx="5" fill="#c9a37a" stroke="#3a2417" stroke-width="2"/>`).join('')}<svg x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" viewBox="0 0 ${v===1?300:180} 168" preserveAspectRatio="none">${pic('nt_20',0,0,300,168)}</svg><path d="M-${w/2} -17h${w}v34h-${w}z" fill="#fffaf0" stroke="#3a2417" stroke-width="2"/><text y="9" text-anchor="middle" font-size="${v===1?28:20}" font-weight="700" fill="#2a1c22">${t}</text></g>`},
 /* an open envelope, 250 by 190, its middle at x,y. n: how many half piles stand in it */
 envPd=(x,y,t,n,shut)=>`<g transform="translate(${x} ${y})"><path d="M-120 90h250v10h-246z" fill="#3a2010" opacity=".25"/>${shut?'':`<path d="M-125 -60L0 -128L125 -60Z" fill="#b98a4c" ${INK7s}/><path d="M-118 -60H118Q125 -60 125 -53V90H-125V-53Q-125 -60 -118 -60Z" fill="#a87a40" ${INK7s}/>`}${shut?'':Array.from({length:n},(_,i)=>`<g transform="translate(${(i-(n-1)/2)*48} ${-80+(i%2)*9}) rotate(${(i-(n-1)/2)*5})"><rect x="-32" y="-34" width="64" height="86" rx="4" fill="#e2bf93" stroke="#3a2417" stroke-width="2"/><path d="M-32 -14h64v14h-64z" fill="#fffaf0" stroke="#3a2417" stroke-width="1.500"/></g>`).join('')}<svg x="-125" y="-61" width="250" height="152" viewBox="0 0 560 340">${shut?'':'<defs><clipPath id="pdenv"><path d="M0 22L262 207Q280 217 298 207L560 22V340H0Z"/></clipPath></defs>'}<g ${shut?'':'clip-path="url(#pdenv)"'}>${pic('nt_env',0,0,560,340)}</g></svg>${shut?'':'<path d="M-125 -50L-8 31Q0 36 8 31L125 -50" fill="none" stroke="#6b4a24" stroke-width="2"/>'}${t?`<rect x="-110" y="${shut?34:14}" width="220" height="48" rx="6" fill="#fffdf6"/><text y="${shut?69:49}" text-anchor="middle" font-size="${t.length>12?29:33}" font-weight="700" fill="#2a1c22">${t}</text>`:''}</g>`,
 slipPd=(x,y,w,h,a,b,on)=>`<g transform="translate(${x} ${y})"><path d="M6 ${h-2}h${w}v9H6z" fill="#3a2010" opacity=".25"/><path d="M0 0H${w}V${h-16}L${w-18} ${h}H0Z" fill="${on?'#e5efd9':'#fffdf6'}" ${INK7s}/><text x="22" y="62" font-size="33" font-weight="700" fill="#2a1c22">${a}</text><text x="22" y="104" font-size="31" fill="#5a4636">${b}</text></g>`,
 ENVN={food:'Food fund',school:'Torah school',eruv:'Eruv',norm:'Uncle Norman',later:'For later'},lowP=k=>ENVN[k].replace(/^[FE]/,c=>c.toLowerCase()),
 shareT=t=>({.5:'half a tenth',1:'a tenth',1.5:'a tenth and a half',2:'a fifth'})[t],
 cupPd=()=>`<ellipse rx="44" ry="8" fill="#3a2010" opacity=".28"/><path d="M-36 -104L-26 0H26L36 -104Z" fill="#fff6e2" ${INK7s}/><path d="M-33 -74L-28 -26H28L33 -74Z" fill="#a9683a" ${INK7s}/><path d="M-42 -104H42V-116H-42ZM-34 -116L-30 -128H30L34 -116Z" fill="#4a3a30" ${INK7s}/>`,
 trolPd='<path d="M-150 -150H-110L-76 20H120L160 -110H-100" fill="none" stroke="#3a2417" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M-98 -106H156L120 12H-76Z" fill="#dfe5e6" stroke="#3a2417" stroke-width="6"/><path d="M-60 -106Q-50 -170 0 -160Q20 -176 40 -106Z" fill="#c98a4b" stroke="#3a2417" stroke-width="6"/><path d="M50 -106V-176H100V-106Z" fill="#7da24a" stroke="#3a2417" stroke-width="6"/><circle cx="-50" cy="56" r="17" fill="#3a2417"/><circle cx="96" cy="56" r="17" fill="#3a2417"/>',
 tablePd='<g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M-88 -46H88V-30H-88Z" fill="#c98a4b"/><path d="M-76 -30H-62V34H-76ZM62 -30H76V34H62Z" fill="#a9683a"/><path d="M-140 -70H-128V34H-140ZM-140 -14H-96V34H-106V0H-128" fill="#b98957"/><path d="M140 -70H128V34H140ZM140 -14H96V34H106V0H128" fill="#b98957"/></g>';

/* ----- the machine in the morning. My cup goes under it, I press, and it pours. Black before davening, as from the kettle (breakfasts.js). Without coffee it's switched off ----- */
async function machine(){const f=F();if(busy)return;if(noCoffee())return cap('It’s switched off. No coffee this month.','There’s cold water.');if(f.cof===1||f.cof===2)return atTable(['coffee']);if(f.cof===3)return cap('I’ve had my coffee.');
 if(!f.modeh)return nudge('I’d like to say '+MA()+' first.');if(!clean())return needWash('have some coffee');
 if(!f.mach){f.mach=1;A.clink();objects();hots();save();return cap('My cup’s under it. Now I press the button.')}
 busy=true;cap('');pourNoise();await wait(1700);f.cof=1;objects();hots();save();busy=false}
function pourNoise(){A.click();A.noise(160,1.5,.05,.05,.8,'lowpass',300);for(let i=0;i<5;i++)A.noise(900+i*120,.3,.05,.3+i*.26,.8,'lowpass',1400)}
/* the cup that stands under it in the flat */
const machCup=()=>{const f=F(),w=27,h=w*271/226,x=2533+MACHAT[0]-6,y=MACHAT[1]-7;return f.mach&&(f.cof||0)<3?im('tea_cup'+(f.cof?f.cof+2:0),x-w/2,y-h*.91,w,h)+(f.cof?steam(x,y-h*.62):''):''};
HS.push({id:'mach',x:3228,y:386,w:44,h:92,sx:3190,n:'The coffee machine',get q(){return F().cof?0:1},if:()=>up()&&treat('coffee'),go:machine});

/* ----- it arrives. Kashrut 31:10 (https://ph.yhb.org.il/17-31-10/): "בכלי חשמל עדינים, כדוגמת כלים שיש בהם צג אלקטרוני, יש חשש סביר שיתקלקלו בעקבות הטבילה … הרוצה להקל על סמך דעות אלו
   רשאי … כאשר אפשר נכון לחשוש לדעתם ולטבול את הכלים בלא ברכה", and of a part that touches food, is metal and comes off: "יש להטבילו לבדו בברכה". He says that of a blender's blades and a mixer's
   beaters. That a milk jug is the same is our own step, and it's on the list for Sam ----- */
async function machineComes(buy,gone,next,me9,K){let st=0,q;const KB=deepBox([440,250,440,530],800),CRT=(x,y,o)=>`<ellipse cx="${x}" cy="${y-2}" rx="76" ry="8" fill="#2a1408" opacity=".3"/>${o===1?`<g transform="translate(${x} ${y-44}) scale(${tallAt('kit','coffee_mach',x,y,1)/88})">${machPd(0)}</g>`:''}<path d="M${x-66} ${y-104}H${x+66}L${x+62} ${y}H${x-62}Z" fill="#c99a68" ${INK7s}/>${o?`<path d="M${x-66} ${y-104}l-34 26l8 12l28 -20M${x+66} ${y-104}l34 26l-8 12l-28 -20" fill="#d9ae7c" ${INK7s}/>`:`<path d="M${x-72} ${y-112}H${x+72}V${y-90}H${x-72}Z" fill="#d9ae7c" ${INK7s}/><path d="M${x} ${y-112}V${y}" stroke="#b98957" stroke-width="12" opacity=".7"/>`}`;
 S.t=1020;await next();if(gone())return;
 await byHand({W:1200,H:800,bg:'#e4d8c6',box:KB,say:'I’m home with the coffee machine.',back:()=>roomPic('kit','')+me9('kit',500)+(st===2?machIn():'')+(st?CRT(700,770,st):''),
  things:()=>st===2?[]:st?[{k:'mach',x:640,y:560,w:120,h:130,name:'The coffee machine'}]:[{k:'box',x:624,y:652,w:152,h:124,name:'The box',art:CRT(700,770,0),tap:ui=>{st=1;A.cloth();ui.say('It goes on the counter, next to the kettle.');ui.draw()}}],
  places:()=>({counter:[680,380,86,100,'On the counter']}),drop:(k,p,ui)=>{st=2;A.clink();ui.busy=1;ui.say('There.');ui.wait(1100).then(()=>ui.done());return true}});if(gone())return;buy();
 /* which of it goes to the mikveh? First the book, and then I do it */
 const big=(x,y,z,jug)=>`<g transform="translate(${x} ${y}) scale(${z})">${machPd(0,jug)}</g>`,tab=(x='')=>`<rect x="-3000" y="-3000" width="7000" height="3560" fill="#efe2cc"/><path d="M-3000 560H4000V5000H-3000Z" fill="#c69560"/><path d="M-3000 560H4000" stroke="#7a4a26" stroke-width="6"/>${[700,860,1020,1180,1340,1500].map(y=>`<path d="M-3000 ${y}H4000" stroke="#9a6a3c" stroke-width="3" opacity=".55"/>`).join('')}${grainPd('#9a6a3c')}${x}`,jugAt=(x,y,z=1.6)=>`<ellipse cx="${x}" cy="${y-2}" rx="${44*z}" ry="${6*z}" fill="#3a2010" opacity=".28"/><g transform="translate(${x} ${y}) scale(${z})">${jugPd}</g>`,BX=[20,120,860,900];
 await byHand({W:900,H:1100,bg:'#c69560',box:BX,say:'It has a screen, and a metal milk jug that comes off.',sub:'Does a new machine go to the mikveh? I look it up.',back:()=>tab(big(300,700,4.6,0)+jugAt(600,740)),things:()=>[{k:'book',x:300,y:800,w:300,h:180,name:'The book about dishes',art:`<path d="M312 830H588V960H312Z" fill="#4b7c86" ${INK7s}/><path d="M312 830V960M330 830V960" stroke="#33565e" stroke-width="5"/><path d="M360 860H560V908H360Z" fill="#fff6e2" ${INK7s}/><text x="460" y="894" text-anchor="middle" font-size="28" font-weight="700" fill="#2a1c22">New dishes</text>`,tap:ui=>{A.page();ui.done()}}]});if(gone())return;
 await pages7('#4b7c86',[{b:'Peninei Halacha, Kashrut 31:10',h:'Something electric',t:'<p>Water from the mikveh may well spoil an electric thing that has a <b>screen</b>.</p><p>There are opinions that electric things don’t need the mikveh, and whoever relies on them may. Others say they do, and where it can be done it’s right to do it, without a bracha.</p><p>A <b>metal part that touches the food and comes off</b> goes in by itself, with a bracha.</p>'}],'Close the book');if(gone())return;
 {const at={};await byHand({W:900,H:1100,bg:'#c69560',box:BX,say:'What goes to the mikveh, and what stays dry?',back:()=>tab(`<path d="M40 800H430V1000H40Z" fill="#e2b3a0" ${INK7s}/><text x="235" y="985" text-anchor="middle" font-size="31" font-weight="700" fill="#2a1c22">Stays dry</text>`+(at.mach?big(235,945,2.6,0):'')),
   things:()=>[at.mach?0:{k:'mach',x:180,y:290,w:240,h:420,name:'The machine',dot:0,art:big(300,700,4.6,0)},at.jug?0:{k:'jug',x:520,y:570,w:190,h:180,name:'The milk jug',dot:0,art:jugAt(600,740)}],front:()=>`<g pointer-events="none">${toteBag(665,1010,at.jug?'':'')}</g>`,
   places:()=>({dry:[40,760,390,240,'It stays dry',1],bag:[510,790,310,230,'My bag, for the mikveh',1]}),
   drop:(k,p,ui)=>{if(k==='mach'&&p==='bag'){helped(K);ui.say('It has a screen, and the water would probably spoil it. There are opinions that it doesn’t need the mikveh, and I may rely on them.','Peninei Halacha, Kashrut 31:10',1);return false}if(k==='jug'&&p==='dry'){helped(K);ui.say('The jug is metal, it holds the milk, and it comes off. It goes in by itself.','Peninei Halacha, Kashrut 31:10',1);return false}
    at[k]=1;A.cloth();if(at.mach&&at.jug){ui.busy=1;ui.say('The machine stays dry, and the jug comes with me.');ui.wait(1700).then(()=>ui.done())}else ui.say(k==='jug'?'The jug goes in by itself, with a bracha.':'The machine stays dry.','Peninei Halacha, Kashrut 31:10');return true}});if(gone())return}
 /* the kelim mikveh, for one small thing */
 await kelimDip({pd:jugPd,n:'The milk jug',k:'jug',cm:'milk_jug'},gone,next);if(gone())return;
 /* and in the morning. In a month without coffee it waits */
 if(noCoffee())return;
 {let c9=0;S.t=400;await next();if(gone())return;const cup=()=>c9?`<g transform="translate(0 0)">${thingAt('kit',c9>2?'tea_cup3':'tea_cup0',MACHAT[0]-7,MACHAT[1]-6)}</g>`:'';
  await byHand({W:1200,H:800,bg:'#e4d8c6',box:[600,330,230,200],say:'In the morning, before shul.',back:()=>roomPic('kit','')+machIn(...MACHAT,1)+(c9?cup():''),
   things:()=>c9>1?[]:c9?[{k:'press',x:712,y:386,w:46,h:40,name:'The button',tap:ui=>{c9=2;ui.busy=1;pourNoise();ui.say('');ui.draw();ui.wait(1700).then(()=>{c9=3;ui.draw();ui.say('Coffee, black.');ui.wait(1200).then(()=>ui.done())})}}]:[{k:'cup',x:624,y:426,w:50,h:54,name:'My cup',art:thingAt('kit','tea_cup0',649,476)}],
   places:()=>({under:[690,420,50,58,'Under the machine']}),drop:(k,p,ui)=>{c9=1;A.clink();ui.say('Now I press the button.');return true}});if(gone())return;
  await sayIt('shehakol');if(gone())return;sipIt();easel(1200,800,600,roomPic('kit','')+me9('kit',500));Z=[640,500,480];shulFit();await okay('I may drink coffee before davening.','Peninei Halacha, Tefillah 12:7');if(gone())return}}

/* ----- what may leave home. z: where it is in the painting of my living room. ph: how close my phone is when I photograph it. say: what I tell the buyer */
const SELL={con:{n:'The games console',it:'the console',z:[948,430,70,86],ph:[890,402,190,140],say:'One of the controllers sticks.',pal:'All right. We hardly switch it on.'},
 tv:{n:'The television',it:'the television',z:[790,390,156,100],ph:[755,345,260,191],say:'The back of the remote is missing.',pal:'All right. Then it’s books in the evening.'},
 guit:{n:'The guitar',it:'the guitar',z:[490,290,68,160],ph:[406,270,240,200],say:'There’s a scratch on the back.',pal:'All right. It’s been on its hook for months.'},
 coffee:{n:'The coffee machine',it:'the coffee machine',z:[696,384,54,96],ph:[640,372,166,122],say:'It drips a little after it pours.',pal:'All right. We have a kettle.'},
 bike:{n:'My bicycle',it:'the bicycle',ph:[632,660,300,210],say:'The back brake squeaks.'}},
 STRP=()=>`<path d="M-2000 890H3200V2600H-2000Z" fill="#98928e"/><image href="${IMG.street}" width="1190" height="898"/>`;

function payday(a){const my=++run,gone=()=>my!==run;(async()=>{const K=S.yr,N=PAYN[K],W=S.who==='w',us=K==='pay2'||K==='pay3',short=N>1&&!us,pal=us?(W?'Daniel':'Rachel'):'',P=us?4000:2000,H=P/2,I=us?'We':'I',i1=us?'we':'I',
  next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:500);if(gone())return;$('#panel').innerHTML='';cap('');fn&&fn();$('#fade').style.opacity=0;await wait(rewinding()?0:220)},
  me=(x,y=744)=>whoAt('living',S.who+'_stand',x,y),palAt=(x,y=744)=>whoAt('living',(W?'m':'w')+'_stand',x,y),
  /* who brings the eruv's envelope, and who buys what I sell */
  noa=['Noa','noa1',['N','#8a4f6d','noa']],ez=['Ezra','ez1',['E','#7a4a2c','ezra']],FR=W?ez:noa,BUY=us||W?noa:ez,
  room=(x='')=>'<path d="M0 799H1200V1500H0Z" fill="#b99874"/>'+roomPic('living','')+x,LIV=deepBox([380,250,660,530],800),
  table=o=>byHand({W:PW,H:PH1,bg:'#c69560',box:[20,20,860,930],...o,back:()=>woodPd+(o.back?o.back():'')}),
  street=o=>byHand({W:1190,H:898,bg:'#98928e',box:deepBox([330,440,600,410],898,o.bar),...o,back:()=>STRP()+(o.back?o.back():'')});
 a=await pickUp(K,us?'We were in the middle of our payday.':'I was in the middle of payday.',a);if(gone())return;
 /* this payday begins again, so what it did before is taken back first */
 for(const l of['sold_','treat_']){const o={...LS.get(l+S.who,{})};Object.keys(o).forEach(k=>o[k]===N&&delete o[k]);LS.set(l+S.who,o)}{const o={...gaveAll()};delete o[N];LS.set('gave_'+S.who,o)}
 S.paid=null;S.t=1050;S.L=S.Ls=1;NO=0;const did=[],E={food:0,school:0,eruv:0,later:0,norm:0},last=gaveAll()[Object.keys(gaveAll()).map(Number).filter(p=>p<N).sort((a,b)=>b-a)[0]],was=savedTo(N);let q;

 /* ================= 1. where the envelopes come from. Each of them asks once, here and nowhere else ================= */
 if(short){await next();if(gone())return}else if(!us){const got={},env=(k,x,y)=>got[k]?`<g transform="translate(${x} ${y}) scale(.2)">${envPd(0,0,'',0,1)}</g>`:'';
  await next();if(gone())return;
  for(let c='My salary has come in.',s='There are messages on my phone, and someone’s at the door.';;){
   q=await byHand({W:1200,H:800,bg:'#b99874',box:deepBox([got.school&&got.eruv?376:545,250,600,530],800),say:c,sub:s,back:()=>room(me(840)+env('food',500,490)+env('school',560,498)+env('eruv',690,490)),
    things:()=>[got.school?0:{k:'phone',x:590,y:440,w:84,h:70,name:'My phone',art:thingAt('living','phone',632,504),tap:ui=>ui.done('phone')},got.eruv?0:{k:'door',x:1020,y:250,w:120,h:330,name:'The front door',tap:ui=>ui.done('door')},
     got.school&&got.eruv?{k:'book',x:382,y:200,w:106,h:230,name:'The bookshelf',tap:ui=>ui.done('book')}:0]});if(gone())return;
   A.tick();
   if(q==='phone'){
    await chatWith('Food fund',['F','#8a6a2f','levin'],'It’s Mrs Levin. The food fund buys groceries for eleven families every month, and some people give to it on payday. Shall I send you an envelope?',[{th:'What shall I say?',o:[['Yes please, send me one','It’s in your letterbox. Bring it to me in shul, and nobody else needs to know what’s in it.'],['How much do the groceries cost?','About R1 500 a family. Any amount helps to fill a trolley. I’ve put an envelope in your letterbox.']]}],'Fetch the envelope');if(gone())return;got.food=1;
    await chatWith('Torah school',['T','#3f6f8a','school'],'Good afternoon from the Torah school. We have sixty children. Some of their parents can’t pay the fees, and no child is sent home for that. May we send you our envelope?',[{th:'What shall I say?',o:[['Yes, I’d like one','Thank you. It’s in your letterbox.'],['What do they learn?','Alef-bet, Chumash and Mishnah, and maths and English too. Our envelope is in your letterbox.']]}],'Fetch the envelope');if(gone())return;got.school=1;A.cloth();
   }else if(q==='door'){A.door();await next(()=>{easel(1190,898,600,STRP()+whoAt('street',FR[1],620,842)+`<g transform="translate(676 752) scale(.26)">${envPd(0,0,'Eruv',0,1)}</g>`);Z=[620,735,430];shulFit()});if(gone())return;
    q=await pickOne(`${FR[0]}: “We’re collecting for an eruv. It needs poles and a lot of wire.”`,'',[['what','“What does an eruv do?”'],['give','“I’ll take an envelope”']]);if(gone())return;
    if(q==='what'){await okay(`${FR[0]}: “When there’s one round our streets, we can carry in them on Shabbat. A mother can push a pram to shul.”`,'','“I’ll take an envelope”');if(gone())return}
    got.eruv=1;A.cloth();await next();if(gone())return;
   }else break;
   s='';if(got.school&&got.eruv){c='Three envelopes. How much do I give, and who comes first?';s='There’s a book about it on my shelf.'}else c=got.eruv?'There are messages on my phone.':'Someone’s at the door.'}
  A.page();await pages7('#4b7a5a',[
   {b:'Peninei Halacha, Likutim B 6:7 and 6:10',h:'How much',t:'<p><b>A fifth</b> of what I earn is the finest way to give.</p><p><b>A tenth</b> is the middle measure.</p><p><b>Less than a tenth</b> is tzedakah too. It’s called giving with a grudging eye.</p><p>Someone who is really short of money gives a small gift to somebody poorer.</p><p>I count what I’m actually paid, after tax.</p>'},
   {b:'Peninei Halacha, Likutim B 6:5 and 6:11',h:'Who comes first',t:'<p>Food comes before clothes, and clothes before furniture. The poor of my own city come before the poor of another.</p><p>A tenth goes first to people in need, or to people who learn Torah. The custom is that it may also go to other mitzvot, such as building a shul.</p>'}],'Close the book');if(gone())return;
 }else{await next();if(gone())return;const X=[430,800];
  await byHand({W:1200,H:800,bg:'#b99874',box:LIV,say:'It’s payday for both of us.',back:()=>room(me(X[0])),things:()=>[{k:'pal',x:X[1]-62,y:330,w:124,h:410,name:pal,art:palAt(X[1]),tap:ui=>{A.tick();ui.done()}}]});if(gone())return;
  easel(1200,800,600,room(me(X[0])+palAt(X[1])));Z=[615,520,540];shulFit();
  await okay(K==='pay2'?`${pal}: “Mine’s in as well. Shall we put them together?”`:`${pal}: “Uncle Norman lent us ${rand(H)} when the car broke down.”`,'',K==='pay2'?'“Yes, and then the envelopes”':'“Then he’s paid first”');if(gone())return}

 /* ================= 2. ten piles, and the envelopes ================= */
const pay=paysFor(N),GIV=['food','school','eruv'],ENV=[...GIV,'later',...(K==='pay3'?['norm']:[])],EX={food:[160,172],school:[450,172],eruv:[740,172],later:[170,810],norm:[740,810]},
  PX=i=>[138+(i%5)*156,400+(i/5|0)*136],in1=()=>E.food+E.school+E.eruv,BY={con:'The money for the console',guit:'The money for the guitar',bike:'The money for the bicycle',tv:'The money for the television',coffee:'The money for the coffee machine',car:'What the little green car saves'}[pay],
  /* shares: what the month leaves for later, and what's in that envelope from this month */
  lh=()=>Math.max(0,3-Math.round(in1()*2)),lc=()=>Math.round(E.later*2),
  told=()=>in1()?`${I} give ${rand(in1()*P)}. That’s ${shareT(in1())}.`:'Nothing is in the three envelopes.',
  more=()=>in1()===2?pay?`${BY} pays for the rest.`:`It’s ${rand(H)} more than ${i1} budgeted for, so something has to go.`:in1()===1.5?'Nothing is left over for later, and nothing has to go.':`${rand(lh()*H)} is left over for later.`,
  /* the envelope that stays in my drawer */
  keptT=()=>{const n=lc(),all=was+n;return n?`${rand(n*H)} for later.${was?` With what was in it, that’s ${rand(all*H)}.`:''}`:was?`There’s ${rand(was*H)} in it from before.`:'Nothing is left over for it this month.'};
 /* the envelopes as I left them. One tap, or I open them */
 let same=0;if(last){for(const k of GIV)E[k]=last[k]||0;
  q=await table({say:us?'The envelopes, as we left them last month.':'It’s payday. The envelopes, as I left them.',back:()=>GIV.map(k=>`<text x="${EX[k][0]}" y="330" text-anchor="middle" font-size="34" font-weight="700" fill="#2a1c22">${E[k]?rand(E[k]*P):'Empty'}</text>`).join('')+`<text x="450" y="640" text-anchor="middle" font-size="34" font-weight="700" fill="#2a1c22">${was?rand(was*H):'Empty'}</text>`,
   things:()=>[...GIV.map(k=>({k,x:EX[k][0]-125,y:EX[k][1]-64,w:250,h:160,name:`The envelope for the ${lowP(k)}. Open it`,dot:0,art:envPd(...EX[k],ENVN[k],0,1),tap:ui=>{A.page();ui.done('open')}})),{k:'later',x:325,y:416,w:250,h:160,name:'The envelope for later',dot:0,art:envPd(450,480,ENVN.later,0,1),tap:ui=>{A.tick();ui.say(was?`There’s ${rand(was*H)} in it from before.`:'There’s nothing in it.')}}],
   bar:()=>['The same as last month',ui=>ui.done('same')]});if(gone())return;if(q==='same'){same=1;E.later=lh()/2}}
 /* when we owe money, that goes in before the envelopes are closed, so they're opened all the same */
 let warned=0,asked=0,began=last?1:0;const TC=K==='pay3'?450:590,TW=K==='pay3'?152:250,T2=K==='pay3'?72:122;
 if(!same||K==='pay3')for(;;){/* what is already in is worked out again from where it went */
  const In=Object.fromEntries(ENV.map(k=>[k,[...Array(Math.floor(E[k])).fill(1),...(E[k]%1?[.5]:[])]])),sum=in1()+E.norm+E.later,free=new Set([...Array(10-Math.ceil(sum)).keys()]),H9=sum%1?[1]:[],
   back1=()=>free.add([...Array(10).keys()].find(i=>!free.has(i))),tidy=()=>{while(H9.length>2){H9.pop();H9.pop();back1()}},
   /* into For later goes what the month doesn't need; and if I give more, it comes out of there */
   fill=()=>{while(lc()<lh()){const v=lh()-lc()>1&&free.size?1:.5;if(v===.5&&H9.length)H9.pop();else{free.delete(Math.max(...free));if(v===.5)H9.push(1)}In.later.push(v);E.later+=v}},
   shave=()=>{while(lc()>lh()){const v=In.later.pop();E.later-=.5;if(v===1)In.later.push(.5);H9.push(1)}tidy()};
  q=await table({say:began?told():us?`${rand(10*P)} together, after tax, in ten piles.`:`${rand(10*P)} after tax, in ten piles.`,sub:began?more():'One pile is a tenth. I can count a pile into two halves.',
   back:()=>`<g transform="translate(${TC} 800)"><path d="M${-TW} -84H${TW}V84H${-TW}Z" fill="#8a5a34" ${INK7s}/><path d="M${16-TW} -68H${TW-16}V68H${16-TW}Z" fill="#a8703f"/>${H9.length?'<path d="M0 -68V68" stroke="#8a5a34" stroke-width="5"/>':TW<200?'<text text-anchor="middle" font-size="33" font-weight="700" fill="#fff6e2"><tspan x="0" y="-8">Count into</tspan><tspan x="0" y="34">halves</tspan></text>':'<text y="12" text-anchor="middle" font-size="33" font-weight="700" fill="#fff6e2">Count into halves</text>'}</g>`,
   things:()=>[...ENV.map(k=>{const n=Math.round(E[k]*2)+(k==='later'?was:0);return{k,x:EX[k][0]-125,y:EX[k][1]-(n?120:80),w:250,h:n?212:172,name:k==='later'?'The envelope for later':`The envelope for ${k==='norm'?'Uncle Norman':'the '+lowP(k)}`,dot:0,still:1,art:envPd(...EX[k],ENVN[k],Math.min(4,n)),
      /* an empty hand takes the last of it out again. What's over goes into For later with one tap */
      tap:ui=>{const L=In[k];A.tick();if(k==='later'){if(lc()<lh()){fill();A.cloth();ui.draw()}return ui.say(keptT())}
       if(!L.length)return ui.say({food:'Groceries, for families near us.',school:'Fees, for children whose parents can’t pay them.',eruv:'Poles and wire.',norm:`We owe Uncle Norman ${rand(H)}.`}[k]);const v=L.pop();E[k]-=v;if(v===1)back1();else H9.push(1);tidy();A.cloth();k==='norm'?ui.say(`We owe Uncle Norman ${rand(H)}.`):ui.say(told(),more());ui.draw()}}}),
    ...[...free].map(i=>({k:'p'+i,x:PX(i)[0]-74,y:PX(i)[1]-68,w:152,h:136,name:`A pile of ${rand(P)}`,dot:0,art:pilePd(...PX(i),1,rand(P))})),
    ...H9.map((_,i)=>{const x=TC+(i?T2:-T2);return{k:'h'+i,x:x-T2+4,y:738,w:T2*2-8,h:136,name:`Half a pile, ${rand(H)}`,dot:0,art:pilePd(x,796,.5,rand(H),1.15)}})],
   places:k=>/^[ph]\d/.test(k)?{...Object.fromEntries(ENV.map(e=>[e,[EX[e][0]-125,EX[e][1]-120,250,212,`Into the envelope for ${ENVN[e].replace('For later','later')}`,1]])),...(k[0]==='p'&&!H9.length?{half:[TC-TW,716,TW*2,168,'Count it into two halves',1]}:{})}:{},
   drop:(k,p,ui)=>{const v=k[0]==='p'?1:.5,take=()=>v===1?free.delete(+k.slice(1)):H9.pop();
    if(p==='half'){take();H9.push(1,1);A.cloth();ui.say(`Two halves, ${rand(H)} each.`);return true}
    if(p==='later'){if(lc()>=lh()){ui.say('The rest is for the month.');return false}fill();A.cloth();ui.say(keptT());return true}
    if(p==='norm'){if(E.norm+v>.5){ui.say(`We borrowed ${rand(H)}, and that’s what goes back. It’s half a pile.`,'',1);return false}take();E.norm+=v;In.norm.push(v);A.cloth();ui.say('Uncle Norman has his money back.');return true}
    if(in1()+v>2){ui.say(`That would be more than a fifth. A fifth is as far as ${i1} go.`);return false}
    take();E[p]+=v;In[p].push(v);shave();A.cloth();A.tone(620+E[p]*90,.12,.05);ui.say(told(),more());return true},
   bar:()=>['Close the envelopes',ui=>{
    if(K==='pay3'&&!E.norm){helped(K);return ui.say('We borrowed that money. It goes back first, and then we give.','Peninei Halacha, Likutim B 6:12',1)}
    if(E.eruv&&!E.food&&!E.school&&!warned){warned=1;helped(K);return ui.say('People who need groceries, and children who learn Torah, come before poles and wire.',`${I} can move a pile. Peninei Halacha, Likutim B 6:11`,1)}
    if(lc()<lh())return ui.say(`The month doesn’t need ${rand((lh()-lc())*H)} of this. That goes into the envelope for later.`);
    ui.done(ENV.map(k=>E[k]).join())}]});if(gone())return;
  String(q).split(',').forEach((v,i)=>E[ENV[i]]=+v);began=1;
  if(!us||same||asked)break;asked=1;
  /* the two of us decide */
  const gap=GIV.find(k=>!E[k]);
  if(gap&&in1()<1.5){q=await pickOne(`${pal}: “And half a pile for the ${lowP(gap)}?”`,'',[['yes','“Yes, let’s”'],['no','“Not this month”'],['move','“Let’s look again”']]);if(gone())return;
   if(q==='yes'){E[gap]+=.5;E.later=Math.min(E.later,lh()/2);A.cloth();A.good(2)}if(q==='move')continue;break}
  await okay(`${pal}: “That’s what I had in mind too.”`,'','“Then we close them”');if(gone())return;break}
 const T=in1(),keep=x=>LS.set('gave_'+S.who,{...gaveAll(),[N]:{...(gaveAll()[N]||{}),food:E.food,school:E.school,eruv:E.eruv,...x}});keep();
 for(const k of GIV)if(E[k])did.push(`The ${lowP(k)} got ${rand(E[k]*P)}.`);if(E.norm)did.push('Uncle Norman has his money back.');if(E.later)did.push(`${rand(E.later*P)} is in the envelope for later.`);

 /* closed, and into my bag for shul */
 {const L=ENV.filter(k=>E[k]&&k!=='later'),inb=new Set();
  if(short&&same&&L.length){A.cloth();await table({say:'They go in my bag for shul, and everything else is paid for.',back:()=>L.map((k,i)=>envPd(450+(i-(L.length-1)/2)*150,440+(i%2)*14,ENVN[k],0,1)).join('')+nearAt(15,'o_bag',450,850),things:()=>[],bar:()=>['Go on',ui=>ui.done()]});if(gone())return}
  else if(L.length){await table({say:'The envelopes go in my bag, for shul.',back:()=>nearAt(15,'o_bag',450,850),
   things:()=>L.filter(k=>!inb.has(k)).map(k=>{const x=(k==='norm'?[450,360]:EX[k]);return{k,x:x[0]-125,y:x[1]-66,w:250,h:160,name:ENVN[k],dot:0,art:envPd(...x,ENVN[k],0,1)}}),
   places:()=>({bag:[230,500,440,360,'My bag']}),
   drop:(k,p,ui)=>{inb.add(k);A.cloth();if(inb.size===L.length){ui.busy=1;ui.say('Nobody else needs to know what’s in them.');ui.wait(1500).then(()=>ui.done())}return true}});if(gone())return}}

 /* our first payday together: two families, and one envelope */
 if(K==='pay2'&&E.food){await next(()=>{easel(1200,800,600,room(whoAt('living','fw3',800,744)+me(430)));Z=[615,520,540];shulFit()});if(gone())return;
  await okay('Mrs Levin: “Two families asked me this week. One has nothing in the fridge, and one has no table to eat at. I can help one of them today.”','','“Let me see”');if(gone())return;
  await table({say:'Where does our envelope go first?',back:()=>slipPd(55,110,380,330,'No food','Groceries')+slipPd(465,110,380,330,'No table','A table and chairs')+`<g transform="translate(245 372) scale(.42)">${trolPd}</g><g transform="translate(655 372)">${tablePd}</g>`,
   things:()=>[{k:'env',x:325,y:600,w:250,h:160,name:'Our envelope',dot:0,art:envPd(450,670,'Food fund',0,1)}],places:()=>({groc:[55,110,380,330,'The family with no food',1],tab:[465,110,380,330,'The family with no table',1]}),
   drop:(k,p,ui)=>{if(p==='tab'){helped(K);ui.say('Food comes before furniture. A family without food can’t wait until next week.','Peninei Halacha, Likutim B 6:5',1);return false}A.good(3);ui.busy=1;ui.say('Mrs Levin: “I’ll be at the shop before it closes. The table is next.”');ui.wait(1900).then(()=>ui.done());return true}});if(gone())return}

 /* ================= 3. the rest of the month ================= */
 if(!short){const extra=pay&&T===2?.5:0,BILLS=[['rent','Rent',4],['food','Food',2],['car','Car and petrol',K==='pay3'?.5:1],['light','Lights and water',1],['else','Everything else',.5]],
  left0=10-T-E.norm-E.later+extra,paid=new Set(),cost=()=>BILLS.filter(b=>paid.has(b[0])).reduce((n,b)=>n+b[2],0),billAt=i=>[45+(i%2)*415,40+(i/2|0)*166];
 await table({say:'The rest is for the month.',sub:extra?`${BY} is with it.`:'',
  back:()=>{const r=left0-cost();return Array.from({length:Math.ceil(r)},(_,i)=>pilePd(108+(i%6)*138,640+(i/6|0)*122,r-i>=1?1:.5,rand(r-i>=1?P:H),.94)).join('')},
  things:()=>BILLS.map(([k,n,c],i)=>{const[x,y]=billAt(i);return{k,x,y,w:395,h:146,name:`${n}, ${rand(c*P)}`,dot:0,art:slipPd(x,y,395,146,n,rand(c*P),paid.has(k))+(paid.has(k)?tick7(x+355,y+34):''),tap:ui=>{
   if(paid.has(k))return;const r=left0-cost();
   if(k==='else'&&paid.size<BILLS.length-1)return ui.say('The bills and the food first, and then everything else.');
   if(c>r){A.tick();ui.busy=1;ui.say(`This needs ${rand(c*P)}, and there’s ${r?rand(r*P):'nothing'} left.`);return ui.wait(2000).then(()=>ui.done('short'))}
   paid.add(k);A.cloth();A.tone(520+paid.size*70,.12,.05);ui.draw();const o=left0-cost();if(paid.size===BILLS.length){ui.busy=1;ui.say('Everything is paid for.');ui.wait(1900).then(()=>ui.done('ok'))}else ui.say(`${rand(o*P)} left.`)}}})});if(gone())return}

 /* ================= 4. a fifth: something has to go, unless what went before still pays for it ================= */
 if(T===2&&!pay){const give=k=>{LS.set('sold_'+S.who,{...LS.get('sold_'+S.who,{}),[k]:N});S.paid=N},has=k=>k==='bike'?!W&&!sold('bike'):k==='guit'||k==='coffee'?treat(k):!sold(k),none=noCoffee(),
   card=(k,x,y,a,b,art)=>({k,x,y,w:390,h:330,name:`${a}: ${b}`,dot:0,art:`<path d="M${x+8} ${y+330}h390v9h-390z" fill="#3a2010" opacity=".25"/><rect x="${x}" y="${y}" width="390" height="330" rx="14" fill="#fffdf6" ${INK7s}/>${art(x+195,y+205)}<text x="${x+195}" y="${y+258}" text-anchor="middle" font-size="31" font-weight="700" fill="#2a1c22">${a}</text><text x="${x+195}" y="${y+300}" text-anchor="middle" font-size="28" fill="#5a4636">${b}</text>`});
  const mine9=treat('car')&&IMG[`car_${S.who}_s_new`]?`car_${S.who}_s_new`:`car_${S.who}_s`,edge=(n,x,l)=>thingAt('street',n,x+(l?-1:1)*tallAt('street',n,x,853)*META[n][0]/META[n][1]/2,853);let gave1='';
  while(!gave1){await next();if(gone())return;
   q=await table({say:`${rand(H)} more than ${i1} budgeted for. What goes?`,sub:'',
    things:()=>[card('cup',45,40,none?'Coffee again':'My coffee','pays for one month',(x,y)=>`<g transform="translate(${x} ${y}) scale(1.2)">${cupPd()}</g>`),card('sell',465,40,'Something from home','one month, or two',(x,y)=>`<g data-near="1">${pic('phone',x-115,y-170,230,170)}</g>`),
     treat('coffee')?card('mach',465,410,'The coffee machine','pays for two months',(x,y)=>`<g transform="translate(${x} ${y+4}) scale(1.9)">${machPd(0)}</g>`):0,card('car',treat('coffee')?45:255,410,'My car','pays for every month',(x,y)=>`<g data-near="1">${pic('car2_s',x-165,y-172,330,173)}</g>`)].filter(c=>c&&(c.k!=='car'||has('car'))).map(c=>({...c,tap:ui=>{A.tick();ui.done(c.k)}}))});if(gone())return;

   /* ----- coffee. There's only cold water until a month at a tenth ----- */
   if(q==='cup'){gave1='cup';keep({cof:1});S.paid=N;S.t=395;did.push(`${none?'Another':'A'} month without coffee.`);await next();if(gone())return;let st=0;const fill=()=>st?'gl1':'gl0';
    await byHand({W:1200,H:800,bg:'#e4d8c6',box:deepBox([440,250,440,520],800),say:'In the morning, before shul. There’s no coffee this month.',back:()=>roomPic('kit','')+me9('kit',500),
     things:()=>[{k:'glass',x:626,y:394,w:84,h:92,name:st?'A glass of cold water':'A glass',art:st?thingAt('kit','gl1',668,476):`<g style="filter:saturate(.6)">${thingAt('kit','gl0',668,476)}</g>`,tap:ui=>{if(st)return ui.done();st=1;A.water();ui.busy=1;ui.draw();ui.say('Cold water from the tap.');ui.wait(1100).then(()=>ui.busy=0)}}]});if(gone())return;
    await sayIt('shehakol');if(gone())return;for(let i=0;i<3;i++)A.noise(420,.12,.12,i*.22,.7,'lowpass',700);
    easel(1200,800,600,roomPic('kit','')+me9('kit',500)+thingAt('kit','gl0',668,476));Z=[650,500,520];shulFit();await okay('I may drink water before davening.','Peninei Halacha, Tefillah 12:7');if(gone())return;break}

   /* ----- my car for the little green one. It costs less every month, so it pays for every month ----- */
   if(q==='car'){A.door();S.t=1080;let st=0;await next();if(gone())return;
    q=await byHand({W:1190,H:898,bg:'#98928e',box:deepBox([50,440,1080,410],898,1),say:`${BUY[0]}: “My little green one for yours? It costs half as much to run.”`,sub:us?`${pal}: “It starts, and it gets us there.”`:'',
     back:()=>STRP()+edge(st?'car0_s':mine9,496,1)+edge(st?mine9:'car0_s',684)+me9('street',546,842)+whoAt('street',BUY[1],638,842),
     things:()=>st?[{k:'green',x:100,y:650,w:390,h:190,name:'The little green car',tap:ui=>{A.tone(620,.12,.07,0,'square');A.tone(620,.12,.07,.18,'square');ui.busy=1;ui.say('The hooter squeaks.');ui.wait(1500).then(()=>ui.done('yes'))}}]:[{k:'keys',x:466,y:660,w:130,h:150,name:'My car keys',art:`<g data-near="1">${pic('o_keys',560,742,40,42)}</g>`}],
     places:()=>({pal:[597,600,110,245,BUY[0],1]}),drop:(k,p,ui)=>{st=1;A.clink();A.good(2);ui.say(`${BUY[0]}: “And here are mine.”`);return true},
     bar:()=>st?0:['“Let me think about it”',ui=>ui.done('no')]});if(gone())return;if(q!=='yes')continue;
    gave1='car';give('car');did.push(`${I} drive the little green car now.`);break}

   /* ----- one thing from home. I walk round with my phone and photograph it ----- */
   let o='',c=`What can ${i1} do without?`,first=q;A.tick();await next();if(gone())return;
   while(!o){
    if(first==='mach')q='coffee';else q=await byHand({W:1200,H:800,bg:'#b99874',box:deepBox([466,270,690,500],800,1),say:c,sub:'',back:()=>room(thingAt('living','sh_candles0',514,500)+thingAt('living','o_siddur',692,508)+(us?thingAt('living','sh_kcup',608,510):!W?thingAt('living','o_tefillin',608,512):'')),
     things:()=>{const no=(k,x,y,w,h,name,why)=>({k,x,y,w,h,name,tap:ui=>{helped(K);ui.say(why,'',1)}});return[
      no('cand',480,416,68,88,'The Shabbat candlesticks',W?'They were my grandmother’s, and I light them every Friday.':us?'They were Rachel’s grandmother’s. They aren’t mine to sell.':'I light them every Friday. I don’t give up one mitzvah for another.'),
      no('sid',656,446,70,66,'My siddur','I daven from it every day.'),us?no('kcup',574,450,68,64,'The Kiddush cup','It was a wedding present, and we use it every Shabbat.'):!W?no('tef',574,450,68,64,'My tefillin','I put them on every weekday. I don’t give up one mitzvah for another.'):0,
      ...['con','tv','guit'].filter(has).map(k=>{const[x,y,w,h]=SELL[k].z;return{k,x,y,w,h,name:SELL[k].n,tap:ui=>{A.tick();ui.done(k)}}}),
      {k:'door',x:1034,y:270,w:110,h:330,name:has('bike')?'The front door. My bicycle stands outside':'The front door',tap:ui=>has('bike')?ui.done('out'):ui.say('There’s nothing outside that I can sell.')}]},
     bar:()=>['Put the phone away',ui=>ui.done('back')]});if(gone())return;
    if(q==='back')break;let k=q;
    if(q==='out'){A.door();await next();if(gone())return;q=await street({say:'My bicycle stands outside.',things:()=>[{k:'bike',x:672,y:696,w:220,h:140,name:'My bicycle',art:thingAt('street','bike',782,834),tap:ui=>{A.tick();ui.done('bike')}}],bar:()=>['Back inside',ui=>ui.done('in')]});if(gone())return;if(q==='in'){A.door();await next();if(gone())return;continue}k=q}
    /* the photo */
    const v=SELL[k],bk=k==='bike',kt=k==='coffee',[x,y,w,h]=v.ph,f=Math.min(w,h)*.16,sw=w/46,cy=y+h+w*.13;
    q=await byHand({W:bk?1190:1200,H:bk?898:800,bg:'#17181f',box:[x-w*.05,y-w*.05,w*1.1,h+w*.34],say:us?`${pal}: “${v.pal}”`:`${v.n}, for a photo.`,sub:`It pays for ${MONTHS_[PAYS[k]]} of giving more.`,back:()=>bk?STRP()+thingAt('street','bike',782,834):kt?roomPic('kit',''):room(),
     front:()=>`<g pointer-events="none"><path fill-rule="evenodd" d="M-3000 -3000H5000V5000H-3000ZM${x} ${y}V${y+h}H${x+w}V${y}Z" fill="#17181f"/><path d="M${x} ${y+f}V${y}H${x+f}M${x+w-f} ${y}H${x+w}V${y+f}M${x+w} ${y+h-f}V${y+h}H${x+w-f}M${x+f} ${y+h}H${x}V${y+h-f}" fill="none" stroke="#fff" stroke-width="${sw}"/><circle cx="${x+w/2}" cy="${cy}" r="${w*.085}" fill="#fff"/><circle cx="${x+w/2}" cy="${cy}" r="${w*.07}" fill="none" stroke="#17181f" stroke-width="${sw*.5}"/><rect id="flPd" x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" opacity="0"/></g>`,
     things:()=>[{k:'shut',x:x+w/2-w*.12,y:cy-w*.12,w:w*.24,h:w*.24,name:'Take the photo',dot:0,tap:ui=>{ui.busy=1;A.click();const e=$('#flPd');if(e&&e.animate)e.animate([{opacity:1},{opacity:0}],450);ui.wait(900).then(()=>ui.done('yes'))}}],bar:()=>['Leave it here',ui=>ui.done('no')]});if(gone())return;
    if(q==='yes')o=k;else if(kt)break;else if(bk){A.door();await next();if(gone())return}}
   if(!o)continue;
   const v=SELL[o],bk=o==='bike',kt=o==='coffee',bx=bk?[560,842]:[kt?590:o==='guit'?600:750,750];
   cap('');await chatWith(BUY[0],BUY[2],`I saw your photo. Is ${v.it} still for sale?`,[{th:v.say+' What shall I say?',o:[['Yes, and there’s nothing wrong with it',0,v.say+' I say so before anything is decided.'],[`Yes, it is. ${v.say}`,'That’s all right, I can live with that. I’ll fetch it at six.']]}],'See you at six');if(gone())return;
   /* fetched, and its place is empty from now on */
   S.t=1080;await next();if(gone())return;let took=0;
   const held=()=>kt?`<g transform="translate(${bx[0]} ${bx[1]-130}) scale(1.35)">${machPd(0)}</g>`:o==='con'?`<g transform="translate(${bx[0]} ${bx[1]-165}) scale(1.6)">${conPd}</g>`:o==='guit'?`<g transform="translate(${bx[0]-52} ${bx[1]-330}) scale(1.95)">${guitPd}</g>`:o==='tv'?`<path d="M${bx[0]-150} ${bx[1]-325}h300v176h-300z" fill="#2c2a28" ${INK7s}/><path d="M${bx[0]-141} ${bx[1]-316}h282v158h-282z" fill="#3f3b37"/><path d="M${bx[0]-141} ${bx[1]-316}h150l-100 158h-50z" fill="#fff" opacity=".09"/>`:'';
   await byHand({W:bk?1190:1200,H:bk?898:800,bg:bk?'#98928e':'#b99874',box:bk?deepBox([380,430,560,420],898):deepBox(kt?[430,250,440,530]:o==='guit'?[440,250,420,530]:[540,250,520,530],800),say:`${BUY[0]} is here for ${v.it}.`,back:()=>bk?STRP():kt?roomPic('kit',''):room(),
    things:()=>took?[]:[{k:o,x:bk?672:v.z[0],y:bk?690:v.z[1],w:bk?220:v.z[2],h:bk?150:v.z[3],name:v.n,art:bk?thingAt('street','bike',782,834):''}],places:()=>({buyer:[bx[0]-70,bx[1]-(bk?250:410),140,bk?250:410,BUY[0],1]}),
    front:()=>`<g pointer-events="none">${whoAt(bk?'street':kt?'kit':'living',BUY[1],...bx)}${took?bk?thingAt('street','bike',bx[0]+95,bx[1]+2):held():''}</g>`,
    drop:(k,p,ui)=>{took=1;give(o);A.cloth();A.good(2);ui.busy=1;ui.say(`${BUY[0]}: “Thank you. Here’s the money.”`);ui.wait(2300).then(()=>ui.done());return true}});if(gone())return;
   give(o);gave1=o;did.push(`${BUY[0]} bought ${v.it}.`);A.door();await next();if(gone())return;
   if(bk){easel(1190,898,600,STRP()+edge(mine9,300));Z=[620,690,600];shulFit()}else if(kt){easel(1200,800,600,roomPic('kit','')+me9('kit',500));Z=[640,500,480];shulFit()}else{easel(1200,800,800,room(me(o==='guit'?690:1010)));Z=[o==='guit'?600:860,520,540];shulFit()}
   await okay(`It pays for ${MONTHS_[PAYS[o]]}, and the month adds up.`);if(gone())return}}
 /* ================= 5. something nice, whenever there's enough for it, whatever I gave ================= */
 {const have=was+lc(),ALL=[['car','This year’s model'],['phone','A new phone'],['guit','A guitar'],['coffee','A coffee machine'],['chair','An armchair'],['bbq','A braai'],['away','A weekend away'],W?['coat','A new coat']:['bike2','A better bicycle']].filter(([k])=>!(k==='bike2'&&sold('bike'))&&!(LS.get('treat_'+S.who,{})[k])&&!(k==='car'&&LS.get('sold_'+S.who,{}).car)),note=(x,y,n,w=9)=>Array.from({length:n},(_,i)=>pilePd(x+(i%w)*40,y+(i/w|0)*46,.5,'',.4)).join('');
 if(ALL.some(([k])=>PRICE[k]<=have)){let pg=0,C=ALL.slice(0,4);await Promise.all([makeNew(),makeBike()]);if(gone())return;const pc={car:(x,y)=>pic(`car_${S.who}_s_new`,x-150,y-78,300,157),phone:(x,y)=>`<g data-near="1">${pic('phone_new',x-100,y-74,200,148)}</g>`,guit:(x,y)=>`<g transform="translate(${x-118} ${y-8}) rotate(-90) scale(1.5)">${guitPd}</g>`,coffee:(x,y)=>`<g transform="translate(${x} ${y+92}) scale(2.3)">${machPd(1)}</g>`,chair:(x,y)=>`<g transform="translate(${x} ${y+92})">${chairPd()}</g>`,bbq:(x,y)=>`<g transform="translate(${x} ${y+92}) scale(.98)">${bbqPd()}</g>`,away:(x,y)=>picPd(x-120,y-80,240,150),bike2:(x,y)=>`<g data-near="1">${pic('bike_new',x-125,y-72,250,157.500)}</g>`,coat:(x,y)=>`<g transform="translate(${x} ${y-122}) scale(.84)">${coatPd}</g>`},at=i=>[i%2?646:242,i<2?202:568];await next();if(gone())return;
   q=await table({say:`There’s ${rand(have*H)} in the envelope for later, and there’s a catalogue.`,sub:'I can put it on a picture, or I can wait.',
    back:()=>`<path d="M52 32H862V782H52Z" fill="#3a2010" opacity=".25"/><path d="M40 20H848V770H40Z" fill="#fffdf6" ${INK7s}/><path d="M444 20V770" stroke="#d8ccb2" stroke-width="5"/>`+C.map(([k,n],i)=>{const[x,y]=at(i);return`<rect x="${x-184}" y="${y-165}" width="368" height="355" rx="14" fill="${['#e6eef4','#f4ead6','#e9f0e0','#f3e3dc'][i]}"/>${pc[k](x,y-20)}<text x="${x}" y="${y+118}" text-anchor="middle" font-size="34" font-weight="700" fill="#2a1c22">${n}</text>${note(x-(PRICE[k]-1)*20,y+156,PRICE[k])}`}).join('')+note(430,have>12?818:850,Math.min(have,18),6),
    things:()=>[ALL.length>4?{k:'turn',x:690,y:786,w:170,h:124,name:'The next page',dot:0,art:`<path d="M700 800H850V896H700Z" fill="#fffdf6" ${INK7s}/><path d="M735 848H806M782 824L808 848L782 872" fill="none" stroke="#3a2417" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,tap:ui=>{pg=1-pg;C=ALL.slice(pg*4,pg*4+4);A.page();ui.draw()}}:0,{k:'cash',x:100,y:790,w:280,h:150,name:`The envelope for later, with ${rand(have*H)}`,dot:0,art:`<g transform="translate(240 868) scale(.9)">${envPd(0,0,ENVN.later,0,1)}</g>`}],
    places:k=>k!=='cash'?{}:Object.fromEntries(C.map(([k,n],i)=>[k,[at(i)[0]-184,at(i)[1]-165,368,355,n]])),drop:(k,p,ui)=>{if(PRICE[p]>have){ui.say(`That’s ${PRICE[p]} of these, and there ${have===1?'is 1':`are ${have}`} in the envelope. It can wait.`);return false}A.good(2);ui.done(p);return true},bar:()=>['I’ll wait',ui=>ui.done('none')]});if(gone())return;
   /* what fits on a counter is bought there, as in the Judaica shop (shop-counter.js): into my bag, or back on the shelf */
   if(q==='phone'||q==='coffee'){const ph=q==='phone';await next();if(gone())return;
    const r=await onCounter({name:ph?'The new phone':'The coffee machine',say:'At the shop.',sub:'It goes in my bag, or back on the shelf.',wall:'<rect x="-2400" y="-2400" width="5600" height="2700" fill="#dfe6e4"/><path d="M-2400 262H3200V3200H-2400Z" fill="#c9a06c"/><path d="M-2400 600H3200M-2400 860H3200M-2400 1010H3200" stroke="#8f6a3c" stroke-width="4"/>'+grainPd('#8f6a3c',900),
     art:ph?`<g data-near="1">${pic('phone_new',290,452,220,163)}</g>`:`<g transform="translate(400 604) scale(3)">${machPd(0)}</g>`,ring:ph?['“It comes with a charger, and a year’s guarantee.”']:['“The milk jug comes off, and it’s metal.”']});if(gone())return;if(r==='n')q='none'}
   if(q!=='none'){const buy=()=>{LS.set('treat_'+S.who,{...LS.get('treat_'+S.who,{}),[q]:N});keep({buy:q});S.paid=N},own=ARRIVES[q];if(q!=='coffee'&&!own)buy();
    did.push({car:`${I} drive a newer car.`,phone:'I have a new phone.',guit:'There’s a guitar on the wall.',coffee:`There’s a coffee machine in ${us?'our':'my'} kitchen, and its jug went to the mikveh.`}[q]||ARRIVED[q](us));await next();if(gone())return;
    if(own)await own({buy,gone,next,me9,me,room,street,us,pal,palAt,W,K,i1,I});else if(q==='coffee')await machineComes(buy,gone,next,me9,K);else if(q==='car'){S.t=620;await street({box:deepBox([150,390,700,460],898),say:'It’s delivered in the morning.',back:()=>whoAt('street',S.who+'_stand',265,842)+(us?whoAt('street',(W?'m':'w')+'_stand',195,842):''),things:()=>[{k:'car',x:345,y:640,w:430,h:210,name:'The new car',art:thingAt('street',`car_${S.who}_s_new`,560,853),tap:ui=>{A.tone(440,.18,.07,0,'square');A.tone(554,.18,.07,0,'square');ui.busy=1;ui.say('The hooter works.');ui.wait(1400).then(()=>ui.done())}}]})}
    else if(q==='phone')await table({say:'I switch it on.',things:()=>[{k:'phone',x:225,y:240,w:450,h:350,name:'My new phone',art:prop7('phone',450,570,450),tap:ui=>{A.tone(1175,.16,.07);A.tone(1568,.2,.06,.12);ui.busy=1;ui.say('My messages are on it already.');ui.wait(1400).then(()=>ui.done())}}]});
    else await byHand({W:1200,H:800,bg:'#b99874',box:deepBox([400,250,400,510],800),say:'It has a hook of its own.',back:()=>room(me(690)),things:()=>[{k:'guit',x:480,y:285,w:90,h:170,name:'The guitar',tap:ui=>{[196,247,294,392].forEach((f,i)=>A.tone(f,.9,.06,i*.09,'triangle'));ui.busy=1;ui.say('It needs tuning.');ui.wait(1700).then(()=>ui.done())}}]});
    if(gone())return;
    /* something new has its bracha: my own phone or guitar, and what belongs to both of us. What comes from payday-things.js says it there */
    if(!own){await newBracha(us&&q!=='phone'&&q!=='guit',gone);if(gone())return}}}}

 if(T>1)typeof badge==='function'&&badge('more');
 await next();if(gone())return;S.paid=N;
 homeScene();yearEnd(YEAR[K].n,did,'Have this payday again',()=>payday(1));
 function me9(r,x,y=744){return whoAt(r,S.who+'_stand',x,y)}})()}
