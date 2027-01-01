/* ===== TU BISHVAT: no Tachanun, the new year for trees, fruit at Noa's and a tree in the shul garden =====
   Sam: "at shul, they announced that we're skipping Tachanun today, and you can have some of the customs involved. See what Rabbi Melamed says
   about planting a tree." His rule: do, then show, then tell, and what I choose is seen again later.
   Sam, 1 January 2027: do, don't show. The stall, the tray, the fig tree, the spade and the can are handled (by-hand.js).
   The fruit that is painted is cut by tools/prep_tu_fruit.py. The peach, plum, mango and watermelon, the stall and the garden tools are drawings until they're painted.
   Halachah, all from team/sources/tisha-bav-tu-bishvat.md: it is the new year for trees, which decides the year a fruit belongs to for tithes and
   orlah (Yamim Nora'im 3:3 note; Kashrut 2:4); no Tachanun on the day or at Mincha the day before (Prayer 21:7); planting fruit trees is part of
   settling the Land (Kashrut 13:1). Fruit, the seven kinds and planting on the day are not there, so they are shown as what people do, never as rules.
   The fruit at Noa's table, read in the Hebrew (ph.yhb.org.il/10-CC-SS), Berakhot: 9:10 a fruit of the seven kinds comes first, and among them olives, dates,
   grapes, figs, pomegranates; one Ha'etz covers the other fruit. 17:14 and 17:15 Shehecheyanu the first time I eat a fruit in its season, if it isn't in the
   shops all year; Sam: Ha'etz, then Shehecheyanu. 9:8 Ha'etz before Shehakol. 10:2 and 10:3 after a fruit of the seven kinds, Al Ha'etz, and it covers
   the other tree fruit. Sam, 1 January 2027: Noa's new fruit is "Fresh figs", and "Leave the sweets out". Figs are fourth of the five: after olives, dates and grapes, before
   pomegranates (Devarim 8:8). They ripen in the Cape from late January, and 17:15, note 13 has them among the summer fruit that gets Shehecheyanu. Kashrut 23:13:
   dates are among the fruit to open and look inside before eating, and fresh figs sometimes have insects in them that look like the inside of the fig, so I open each one and look well before I eat it. The Hebrew is Siddur Ashkenaz (Sefaria).
   Sam, 1 January 2027: "Take out naartjies and pomegranates. Look it up and more suggestions." Naartjies are picked in winter, and the Western Cape's pomegranates from the end
   of February. In their place are fruit of late January and early February: peaches, plums and watermelon (earthshine.co.za, seasonal fruit for the Western Cape, January and February),
   mangoes (picked from December to the end of March, freshplaza.com) and bananas. Berakhot 8:2: Ha'etz is for fruit of a plant whose trunk lasts from year to year; a banana's stem
   doesn't, and what is sown every year isn't a tree, so both are Ha'adamah. 9:8 and 9:10: Ha'etz first, if I like them equally. 10:3: Al Ha'etz covers all the tree fruit, and
   the fruit of the ground has its own Borei Nefashot. There is no Shehecheyanu on the peach, plum or mango: they've been in the shops for weeks by now (17:15) */
/* FOR SAM: the source file doesn't say what fixes a fruit's year. The sorting goes by when the fruit began to grow. Please check it */
YEAR.tub={n:'Tu Bishvat',s:'No Tachanun, fruit and planting a tree',b:'Peninei Halacha',src:'Prayer 21:7',c:'#3f6b3a',own:1,p:[],go:tuBishvat};
/* what there is to bring: what it's called, its picture (in a box 60 wide), whether it grows on a tree, whether it's one of the seven kinds, and if it isn't from a tree, why */
/* under a close picture of a table: the near end of it has a woven cloth, and a pavement has its stones, so that a tall phone isn't filled with plain colour */
const cloth8=(y,c='#efe3cd',d='#b4705a')=>`<path d="M-2000 ${y}H3000V${y+2400}H-2000z" fill="${c}" stroke="#3a2417" stroke-width="5"/><path d="M-2000 ${y+22}H3000M-2000 ${y+34}H3000" stroke="${d}" stroke-width="4"/>${[...Array(72)].map((_,i)=>{const a=-60+(i%8)*132+(i>>3)%2*66,b=y+84+(i>>3)*74;return`<path d="M${a} ${b}l17 12l-17 12l-17 -12z" fill="${i%2?d:'#7d9162'}"/>`}).join('')}`,
 stones8=(y,c='#9c988c',d='#6f6b60')=>[...Array(30)].map((_,i)=>{const a=-40+(i%5)*225+(i/5|0)%2*110,b=y+(i/5|0)*78;return`<path d="M${a-84} ${b}q70 -28 150 -8q34 26 -22 40q-104 12 -128 -32z" fill="${c}" stroke="${d}" stroke-width="3"/>`}).join('');
/* a painted one, fitted into the same box of 60, standing on its lower edge */
const fruitPic=(n,W=60)=>{const[w,h]=META[n],z=Math.min(W*1.12/w,W/h);return pic(n,W/2-w*z/2,W-h*z,w*z,h*z)};
const FRUIT6={
 grapes:['Grapes',()=>fruitPic('fu_grapes'),1,1],
 dates:['Dates',()=>fruitPic('fu_dates'),1,1],
 olives:['Olives',()=>fruitPic('fu_olives'),1,1],
 apple:['Apples',()=>fruitPic('fu_apple'),1,0],
 peach:['Peach','<path d="M31 13q6 -10 18 -8q-4 11 -18 8z" fill="#6f9a3f" stroke="#2c4215" stroke-width="2"/><path d="M30 14q-8 -5 -15 0q-10 8 -8 22q3 17 23 20q20 -3 23 -20q2 -14 -8 -22q-7 -5 -15 0z" fill="#f6b46a" stroke="#8a4a22" stroke-width="3"/><path d="M32 16q8 -3 13 2q7 7 5 18q-3 12 -14 16q8 -18 -4 -36z" fill="#e8705a" opacity=".75"/><path d="M30 14q-9 20 1 40" fill="none" stroke="#b8603a" stroke-width="2.5" stroke-linecap="round"/>',1,0],
 plum:['Plum','<path d="M31 12q1 -7 7 -10" fill="none" stroke="#5a3a1c" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="30" cy="35" rx="18" ry="23" fill="#8f1d3f" stroke="#3d0a1b" stroke-width="3"/><path d="M31 12q-9 22 -1 45" fill="none" stroke="#5c0f28" stroke-width="2.5"/><path d="M39 22q5 8 3 18" fill="none" stroke="#dd8fa4" stroke-width="4" stroke-linecap="round"/>',1,0],
 mango:['Mango','<path d="M44 12l6 -7" stroke="#5a3a1c" stroke-width="3.5" stroke-linecap="round"/><path d="M46 12q13 9 8 25q-7 19 -27 18q-20 -2 -22 -15q0 -10 13 -14q10 -4 14 -10q6 -7 14 -4z" fill="#f2b632" stroke="#7a4d10" stroke-width="3" stroke-linejoin="round"/><path d="M46 13q11 9 7 23q-3 8 -9 12q2 -18 -11 -28q6 -9 13 -7z" fill="#d9512f" opacity=".8"/><path d="M9 38q3 -7 12 -10q0 14 -5 21q-8 -4 -7 -11z" fill="#7fa04a" opacity=".75"/>',1,0],
 melon:['Watermelon','<path d="M3 20Q30 72 57 20L30 13z" fill="#2f7a3c" stroke="#17401d" stroke-width="3" stroke-linejoin="round"/><path d="M8 20Q30 62 52 20L30 15z" fill="#eaf2d0"/><path d="M11 20Q30 56 49 20L30 15z" fill="#e5484d"/><g fill="#23130c"><ellipse cx="22" cy="25" rx="1.8" ry="3"/><ellipse cx="30" cy="31" rx="1.8" ry="3"/><ellipse cx="38" cy="25" rx="1.8" ry="3"/><ellipse cx="30" cy="21" rx="1.8" ry="3"/></g>',0,0,'Watermelon is sown again every year.'],
 banana:['Banana',()=>fruitPic('fu_banana'),0,0,'A banana plant’s stem dies back after each season.']};
/* Noa's bowl: the fruit that is new this summer. To change it, change this line: its name, the same in a sentence, its bracha, its picture (60 wide),
   and open:1 if it has to be opened and looked at first. One of the seven kinds also stands in SEVEN5 */
const NEW6={k:'figs',n:'Figs',one:'The first figs of the summer',b:'haetz',open:1,get art(){return fruitPic('fu_fig')}},
 /* a fig that I've opened: both halves, and an insect in one of them if bad */
 FIGOPEN=(x,y,z,bad)=>`<g transform="translate(${x} ${y}) scale(${z})"><g transform="scale(-1 1)">${pic('fu_half',2,-52,88,99)}</g>${pic('fu_half',2,-52,88,99)}${bad?'<g transform="translate(38 8) rotate(35)" stroke="#120b07" stroke-width="1.6" stroke-linecap="round"><path d="M-3 -2l-5 -5M0 -2v-7M3 -2l5 -5M-3 2l-5 5M0 2v7M3 2l5 5"/><ellipse rx="7.5" ry="3.6" fill="#1c120b"/><ellipse cx="8.8" rx="3" ry="3" fill="#1c120b"/><path d="M11 -2l4 -3M11 2l4 3"/></g>':''}</g>`,
 SEVEN5=['olives','dates','grapes','figs','pom'];
Object.assign(SAY,{
 tubSheh:{n:'Shehecheyanu',he:'שהחיינו',en:'For a fruit that is new this season',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']]},
 alhaetz:{n:'Al Ha’etz',he:'על העץ',en:'After grapes, figs, pomegranates, olives and dates',ph:[[BA,BAt,'Blessed are You, Hashem our God, King of the universe,'],['עַל הָעֵץ וְעַל פְּרִי הָעֵץ …','al ha’etz ve’al pri ha’etz …','for the tree and for the fruit of the tree …']]}});
const fruitArt=k=>{const d=k===NEW6.k?NEW6.art:FRUIT6[k][1];return typeof d==='function'?d():d},
 fruitAt=(k,x,y,w)=>`<g transform="translate(${x-w/2} ${y-w/2}) scale(${w/60})">${fruitArt(k)}</g>`,
 /* a plate, with what's on it in two rows */
 plate6=(cx,cy,rx,on1)=>{const w=rx*.42;return`<ellipse cx="${cx}" cy="${cy+rx*.07}" rx="${rx*1.02}" ry="${rx*.44}" fill="#3a2417" opacity=".3"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.42}" fill="#f4efe4" stroke="#4a5a7a" stroke-width="${rx*.025}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.8}" ry="${rx*.31}" fill="none" stroke="#7d93b8" stroke-width="${rx*.012}"/>${on1.map((k,i)=>{const c=on1.length>8?5:4,n=Math.min(c,on1.length-(i<c?0:c)),j=i%c;return fruitAt(k,cx+(j-(n-1)/2)*rx*(c>4?.36:.43),cy+(on1.length>4?(i<c?-rx*.16:rx*.1):-rx*.05),c>4?w*.86:w)}).join('')}`},
 sapling=(x,y,lean=0,H=260,roots=1)=>`<g transform="translate(${x} ${y}) rotate(${lean}) scale(${H/260})">${roots?'<path d="M-34 -6Q0 -18 34 -6L24 40Q0 52 -24 40z" fill="#5c3b22" stroke="#2a180a" stroke-width="4"/>':''}<path d="M0 0Q-5 -90 2 -190" fill="none" stroke="#6b4a26" stroke-width="12" stroke-linecap="round"/><path d="M0 -90l-30 -34M1 -125l34 -36M2 -160l-24 -38" fill="none" stroke="#6b4a26" stroke-width="7" stroke-linecap="round"/><g fill="#6f9a3f" stroke="#2f4a1c" stroke-width="3">${[[-36,-132,-40],[40,-168,35],[-28,-206,-25],[6,-214,20],[-12,-140,-70],[18,-118,60]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="17" ry="28" transform="rotate(${r} ${a} ${b})"/>`).join('')}</g></g>`;

function tuBishvat(){const my=++run,gone=()=>my!==run;(async()=>{const o={},W=S.who==='w',nb=W?'Leah':'Ezra';let q;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  me=(sel)=>$$('#you .bk').forEach(e=>e.setAttribute('class','bk '+sel));

 /* ---- 1. the morning in shul. By habit, my head goes on to my arm ---- */
 S.t=445;S.L=S.Ls=1;NO=0;
 /* close enough to see my own head go down on to my arm */
 const pew=(on1,l=[])=>{shulView(0,'wd');me(on1);const e=$('#you'),m=e.ownerSVGElement.getScreenCTM().inverse().multiply(e.getScreenCTM()),b=e.getBBox(),P=(x,y)=>new DOMPoint(x,y).matrixTransform(m),p=P(b.x,b.y),q2=P(b.x+b.width,b.y+b.height),x=Math.min(p.x,q2.x),w=Math.abs(q2.x-p.x),y=Math.min(p.y,q2.y),h=Math.abs(q2.y-p.y),cx=x+w/2,sid=[cx+(cx>512?-1:1)*80,y+68]/* on the rail in front of me */;
   $('#shul svg').insertAdjacentHTML('beforeend',(l.includes('sid')?`<ellipse cx="${sid[0]}" cy="${sid[1]+27}" rx="30" ry="6" fill="#3a2417" opacity=".35"/>${pic('o_siddur',sid[0]-20,sid[1]-18,40,40*META.o_siddur[1]/META.o_siddur[0])}`:'')+(l.includes('me')?TP('me',cx-34,y,68,Math.min(h,110),on1.includes('cover')?'My head, on my arm':'My arm, in front of me'):'')+(l.includes('sid')?TP('sid',sid[0]-38,sid[1]-44,76,88,'My siddur, at Tachanun'):'')+(l.includes('nb')?TP('nb',cx+(cx>512?-1:1)*52-34,y-112,72,76,nb+', in front of me'):''));
   Z=[cx,y+h*.2,430];shulFit=()=>closer(1024,1536,$('#shul svg'));shulFit()};
 await next(()=>pew('po-sit',['me']));if(gone())return;
 await pickOne('We’ve just finished the Amidah, and I sit down.','On most weekdays, Tachanun comes next. I put my head down on my arm.',[]);if(gone())return;
 A.cloth();let why=0,c='From the front, the gabbai calls out: “No Tachanun today!”',s='My head is still down.';
 for(;;){pew('po-sit po-cover',['me','sid',...(why?[]:['nb'])]);q=await pickOne(c,s,[]);if(gone())return;s='';
  if(q==='me')break;
  if(q==='nb'){why=1;A.tick();c=`${nb} whispers: “It’s Tu Bishvat, the new year for trees. On Tu Bishvat we don’t say Tachanun.”`}
  else{A.no();helped('tub');wrongCap();c='Tachanun isn’t said today. I leave it out, along with everyone else.'}}
 pew('po-sit');A.good(2);
 await okay(why?`${nb}: “We didn’t say it at Mincha yesterday afternoon either.”`:`${nb} whispers: “It’s Tu Bishvat, the new year for trees. On Tu Bishvat we don’t say Tachanun.”`,why?'No Tachanun on Tu Bishvat, or at Mincha the day before.':'“We didn’t say it at Mincha yesterday afternoon either.”','Carry on davening');if(gone())return;

 /* ---- 2. a new year for trees: three figs from one tree, and which year each belongs to ---- */
 const FIG={a:['a month','before',190,290,'old','It began before Tu Bishvat, so it belongs to the year that’s ending.'],b:['two weeks','after',710,290,'new','It began after Tu Bishvat, so it belongs to the new year.'],c:['a week before,','picked in summer',450,165,'old','The day it’s picked doesn’t move it. It began before Tu Bishvat.']},got={};
 const ink='stroke="#3a2417" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',
  basket=(x,t)=>`<ellipse cx="${x}" cy="905" rx="190" ry="20" fill="#3a2417" opacity=".25"/><path d="M${x-170} 770H${x+170}L${x+138} 890Q${x} 912 ${x-138} 890Z" fill="#c99358" ${ink}/><path d="M${x-160} 808H${x+160}M${x-150} 848H${x+150}M${x-100} 774l14 124M${x-35} 774l6 130M${x+35} 774l-6 130M${x+100} 774l-14 124" stroke="#8a5a30" stroke-width="4" fill="none"/><rect x="${x-112}" y="816" width="224" height="56" rx="12" fill="#fdf7e8" ${ink}/><text x="${x}" y="856" text-anchor="middle" font-size="38" font-weight="700" fill="#33261a">${t}</text>`,
  blob=(l,f)=>`<g fill="${f}">${l.map(([a,b,k])=>`<ellipse cx="${a}" cy="${b}" rx="${k*1.1}" ry="${k}"/>`).join('')}</g>`,
  leaf=(x,y,a,z=1,f='#7fa94b')=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})"><path d="M0 34Q-4 20 -16 22Q-34 20 -26 4Q-44 -8 -26 -18Q-26 -40 -8 -28Q0 -52 8 -28Q26 -40 26 -18Q44 -8 26 4Q34 20 16 22Q4 20 0 34z" fill="${f}" stroke="#2f4a1c" stroke-width="3" stroke-linejoin="round"/><path d="M0 34V-30M0 10L-22 0M0 10L22 0" stroke="#2f4a1c" stroke-width="2" fill="none"/></g>`,
  CAN=[[200,230,130],[700,230,130],[450,150,160],[330,330,120],[570,330,120],[450,300,140]],
  treeBack=()=>`<rect x="-2000" y="-2000" width="5000" height="2640" fill="#cfe4ee"/><path d="M-2000 560Q-200 470 450 545T3000 520V3000H-2000z" fill="#b9a26a" ${ink}/><path d="M-2000 520Q-900 420 -300 520T450 490T1400 500T3000 470V560H-2000z" fill="#9db27a" opacity=".8"/>
   <path d="M395 700Q430 560 405 450L270 330L420 420L450 260L480 420L640 330L495 455Q470 570 510 700Q455 715 395 700z" fill="#9a7350" ${ink}/><path d="M430 690q20 -110 8 -210M470 690q-14 -100 4 -200" stroke="#6b4a2c" stroke-width="4" fill="none"/>
   <g stroke="#2f4a1c" stroke-width="10">${blob(CAN,'#6f9a3f')}</g>${blob(CAN,'#6f9a3f')}${blob([[190,190,80],[690,190,80],[440,100,100]],'#86b04f')}${[[90,200,-30],[150,130,10],[300,90,-15],[390,40,5],[520,45,20],[610,95,-10],[760,130,25],[810,230,40],[130,330,-50],[340,250,15],[560,240,-20],[770,330,45],[330,420,-30],[560,420,25],[450,300,0],[250,170,30],[650,170,-25]].map(([x,y,a],i)=>leaf(x,y,a,1,i%3?'#7fa94b':'#93bd5c')).join('')}
   ${[[60,960],[250,1010],[470,975],[700,1020],[860,965],[120,1090],[380,1110],[600,1130],[820,1100],[220,1180],[500,1210],[740,1190]].map(([x,y])=>`<path d="M${x} ${y}q-4 -18 -14 -24M${x} ${y}q0 -20 2 -30M${x} ${y}q6 -16 16 -20" fill="none" stroke="#7c6a34" stroke-width="5" stroke-linecap="round"/>`).join('')}${basket(225,'Old year')}${basket(675,'New year')}<path d="M450 740V905" stroke="#b4303c" stroke-width="12" stroke-linecap="round"/><rect x="345" y="700" width="210" height="58" rx="12" fill="#b4303c" ${ink}/><text x="450" y="741" text-anchor="middle" font-size="35" font-weight="700" fill="#fff">Tu Bishvat</text>`,
  tag=(x,y,a,b)=>`<path d="M${x} ${y-14}v12" stroke="#3a2417" stroke-width="3"/><rect x="${x-148}" y="${y}" width="296" height="82" rx="12" fill="#fdf7e8" stroke="#3a2417" stroke-width="3"/><text text-anchor="middle" font-size="32" font-weight="700" fill="#33261a"><tspan x="${x}" y="${y+34}">${a}</tspan><tspan x="${x}" y="${y+69}">${b}</tspan></text>`,
  figAt=(x,y,h)=>pic('fu_fig',x-h*.318,y,h*.635,h);
 $('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=480;setTimeout(()=>$('#fade').style.opacity=0,120);
 await byHand({W:900,H:940,box:[12,8,876,920],bg:'#cfe4ee',back:treeBack,say:'What does a new year for trees mean? I think of a fig tree in the Land of Israel.',sub:'Each label says when that fig began to grow. Which year is it from?',
  things:()=>Object.entries(FIG).map(([k,[a,b,x,y]],i)=>got[k]?{k,x:0,y:0,w:0,h:0,still:1,dot:0,name:'A fig in the basket',tap:()=>{},art:figAt(({old:225,new:675})[got[k]]+(k==='c'?55:k==='a'?-55:0),676,112)}:{k,x:x-148,y:y,w:296,h:205,dot:0,name:`A fig that began to grow ${a} ${b} Tu Bishvat`.replace('before, picked in summer Tu Bishvat','before Tu Bishvat, and is picked in summer'),art:figAt(x,y,120)+tag(x,y+122,a,b)}).sort((a,b)=>a.w-b.w),
  places:()=>({old:[50,700,350,210,'The old year'],new:[500,700,350,210,'The new year']}),
  drop:(k,to,ui)=>{if(to!==FIG[k][4]){helped('tub');ui.say(FIG[k][5],'',1);return false}got[k]=to;A.good(1+Object.keys(got).length);ui.say(Object.keys(got).length<3?FIG[k][5]:'One tree, one spring, and two different years.',Object.keys(got).length<3?'':'The year matters for tithes, and for orlah, the rules for a young tree’s fruit.');return true},
  bar:()=>Object.keys(got).length===3?['Fold up my siddur',ui=>ui.done('ok')]:null});if(gone())return;

 /* ---- 3. Noa, and fruit. What people do, not a rule ---- */
 await next(()=>{S.t=690;easel(1200,800,330,roomPic('living',''))});if(gone())return;A.buzz();
 await chatWith('Noa',AV.friend,W?'It’s Tu Bishvat! My family always has fruit today. Will you come this afternoon, and bring a plate?':'It’s Tu Bishvat! My family always has fruit today. Leah and Josh are coming this afternoon. Will you come too, and bring a plate?',[{th:'',o:[['I’d love to','Bring whatever looks good to you.'],['What sort of fruit?','Many people like fruit of the Land. Bring whatever looks good to you.']]}],'Go to the kitchen');if(gone())return;
 const on1=[],ALL6=Object.keys(FRUIT6),cr=i=>[20+(i%3)*292,196+Math.floor(i/3)*196];
 const stall=()=>`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#dcebe6"/><path d="M-2000 800H3000V3000H-2000z" fill="#c9b591"/><rect x="0" y="100" width="900" height="700" fill="#f2e2c2" ${ink}/><path d="M14 100V960M886 100V960" stroke="#8a5a30" stroke-width="20"/>${[...Array(10)].map((_,i)=>`<path d="M${i*92-10} 30H${i*92+82}V126q-46 40 -92 0z" fill="${i%2?'#fffaf0':'#5e8a4a'}" ${ink}/>`).join('')}<path d="M-10 30H910" ${ink}/>
   ${ALL6.map((k,i)=>{const[x,y]=cr(i);return`<path d="M${x} ${y+92}H${x+276}V${y+166}H${x}z" fill="#c08a52" ${ink}/><path d="M${x+6} ${y+128}H${x+270}" stroke="#8a5a30" stroke-width="4"/><path d="M${x} ${y+92}l14 -44H${x+262}l14 44z" fill="#8a5f38" ${ink}/>`}).join('')}
   <rect x="-2000" y="800" width="5000" height="14" fill="#8a5a30"/>${stones8(1110,"#bda780","#8d7850")}`,
  tr6=()=>{const n=on1.length,c=Math.max(5,Math.ceil(n/2));return on1.map((k,i)=>{const m=n>5?(i<c?c:n-c):n,j=n>5&&i>=c?i-c:i,w=n>5?106:124;return[k,450+(j-(m-1)/2)*(n>5?136:150),n>5?(i<c?896:992):960,w]})};
 const crate=(k,i)=>{const[x,y]=cr(i);return[[60,78],[138,92],[216,78]].sort((a,b)=>a[1]-b[1]).map(([a,b])=>fruitAt(k,x+a,y+b-26,100)).join('')+`<path d="M${x} ${y+98}H${x+276}V${y+166}H${x}z" fill="#c08a52" ${ink}/><path d="M${x+6} ${y+132}H${x+270}" stroke="#8a5a30" stroke-width="4"/><rect x="${x+138-FRUIT6[k][0].length*12-16}" y="${y+108}" width="${FRUIT6[k][0].length*24+32}" height="46" rx="10" fill="#fdf7e8" stroke="#3a2417" stroke-width="3"/><text x="${x+138}" y="${y+143}" text-anchor="middle" font-size="36" font-weight="700" fill="#33261a">${FRUIT6[k][0]}</text>`};
 $('#panel').innerHTML='';$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=870;setTimeout(()=>$('#fade').style.opacity=0,120);
 q=await byHand({W:900,H:1100,box:[4,20,892,1060],bg:'#dcebe6',back:()=>stall()+`<rect x="44" y="852" width="824" height="222" rx="46" fill="#3a2417" opacity=".25"/><rect x="38" y="838" width="824" height="222" rx="46" fill="#b0743f" ${ink}/><rect x="62" y="858" width="776" height="176" rx="32" fill="#d09a62" stroke="#3a2417" stroke-width="3"/>`,say:'The fruit stall is on the way to Noa. What shall I bring?',
  things:()=>[...ALL6.filter(k=>!on1.includes(k)).map(k=>{const i=ALL6.indexOf(k),[x,y]=cr(i);return{k,x,y,w:276,h:166,dot:0,name:FRUIT6[k][0],art:crate(k,i)}}),...tr6().map(([k,x,y,w])=>({k,x:x-w/2,y:y-w/2,w,h:w,dot:0,name:FRUIT6[k][0]+', on my tray',art:fruitAt(k,x,y,w)}))],
  places:k=>on1.includes(k)?{crates:[4,180,892,620,'Back on the stall']}:{tray:[38,838,824,222,'My tray']},
  drop:(k,to,ui)=>{const i=on1.indexOf(k);if(to==='tray')on1.push(k);else on1.splice(i,1);A.cloth();return true},
  bar:()=>on1.length?['Take it to Noa',ui=>ui.done(on1.join(','))]:null});if(gone())return;
 on1.splice(0,on1.length,...q.split(','));o.brought=[...on1];
 const seven=on1.filter(k=>FRUIT6[k][3]),shown=[...on1],
  named=l=>{const n=l.map(k=>({peach:'a ',plum:'a ',mango:'a ',banana:'a '}[k]||'')+(k===NEW6.k?NEW6.n:FRUIT6[k][0]).toLowerCase());return n.length<2?n[0]:n.slice(0,-1).join(', ')+' and '+n[n.length-1]};
 const noas=(n=1,tp='')=>{S.t=960;const[w,h]=META['noa'+n],H=651;/* sizes.js: 165cm, where she stands */view('nr_kit',450,pic('noa'+n,450-H*w/h/2,1060-H,H*w/h,H)+`<path d="M-900 960H1800V1222H-900z" fill="#8a6440" stroke="#3a2417" stroke-width="6"/><path d="M-900 978H1800" stroke="#b98e5c" stroke-width="9"/><path d="M-900 1222H1800V3000H-900z" fill="#7f9488" stroke="#3a2417" stroke-width="6"/>${[-340,20,460,820].map(x=>`<path d="M${x} 1262h420v700h-420z" fill="#8fa498" stroke="#3a2417" stroke-width="5"/><path d="M${x+40} 1302h340v620h-340z" fill="none" stroke="#5f7468" stroke-width="5"/><ellipse cx="${x===20||x===-340?x+392:x+28}" cy="1400" rx="12" ry="12" fill="#d9b45a" stroke="#3a2417" stroke-width="4"/>`).join('')}<g id="pl6n" data-cm="13">${plate6(450,1070,230,shown)}</g>${tp}`);lookAt(450,670,960)};
 await next(()=>noas(1,TP('plate',220,970,460,200,'My plate of fruit')));if(gone())return;
 await pickOne(seven.length?`Noa: “Come in! Oh, look. ${named(seven).replace(/^./,x=>x.toUpperCase())}.”`:'Noa: “Come in! That looks lovely.”','I hold out the plate to her.',[]);A.good(2);if(gone())return;
 /* at her table: the painting of tea at Noa's, with the plate on the tray and her bowl of fresh figs beside it. Each fruit is there to tap */
 const lit=[1],spot=(i,n)=>{const c=n>8?5:4,m=Math.min(c,n-(i<c?0:c)),j=i%c,d=c>4?55:n>4?63:70;return[371+(j-(m-1)/2)*d,962+(n>4?(i<c?-26:25):-8)]},
  tabl=tap=>{S.t=960;const z=shown.length>8?62:66;view(tnTab(),450,`<g>${plate6(371,962,142,[])}${shown.map((k,i)=>{const[x,y]=spot(i,shown.length);return`<g ${tap?`class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${FRUIT6[k][0]}"`:''}>${fruitAt(k,x,y,z)}<rect x="${x-35}" y="${y-34}" width="70" height="68" fill="transparent"/></g>`}).join('')}</g><ellipse cx="571" cy="984" rx="56" ry="21" fill="#3a2417" opacity=".3"/><ellipse cx="571" cy="976" rx="52" ry="22" fill="#dfe9ee" stroke="#4a5a7a" stroke-width="4"/>${lit[0]?`<g ${tap?'class="tp" data-g="'+NEW6.k+'" tabindex="0" role="button" aria-label="'+NEW6.n+'"':''}>${[[552,955],[590,955],[571,962]].map(([x,y])=>`<g transform="translate(${x-21} ${y-20}) scale(.7)">${NEW6.art}</g>`).join('')}<rect x="530" y="914" width="82" height="76" fill="transparent"/></g>`:''}`);lookAt(452,930,490)};
 await next(()=>tabl(1));if(gone())return;
 /* the first fruit: Ha'etz on the one that comes first, which may be Noa's figs */
 const NK=NEW6.k,PL=k=>k===NK?NEW6.n:k==='pom'?'Pomegranates':FRUIT6[k][0],there=[...shown,NK],first=SEVEN5.find(k=>there.includes(k)),
  eat=k=>{for(let i=0;i<2;i++)A.noise(1500,.1,.12,i*.18,.8);if(k===NK)lit[0]=0;else shown.splice(shown.indexOf(k),1);o.ate.push(k);tabl(1)},
  /* dates are opened too, before the bracha (Kashrut 23:13) */
  DATE=(x,a,pip)=>`<g transform="translate(${x} 205) rotate(${a})"><ellipse rx="52" ry="118" fill="#8a4f22" stroke="#3d200c" stroke-width="7"/><ellipse rx="36" ry="98" fill="#d99a55"/>${pip?'<ellipse rx="15" ry="60" fill="#a8825a" stroke="#4d3014" stroke-width="5"/><path d="M0 -46V46" stroke="#4d3014" stroke-width="4"/>':'<ellipse rx="15" ry="58" fill="#b87436"/>'}</g>`,
  dates=async()=>{const at=cut=>{easel(800,640,400,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b98552"/><rect x="200" y="30" width="400" height="350" rx="26" fill="#e2c091" stroke="#3a2417" stroke-width="5"/>${cut?DATE(330,-6,1)+DATE(470,6,0):'<g transform="translate(400 205)"><ellipse rx="56" ry="122" fill="#8a4f22" stroke="#3d200c" stroke-width="7"/><path d="M-18 -70q-14 60 0 130M16 -84q14 70 2 150" fill="none" stroke="#c08447" stroke-width="7" stroke-linecap="round"/></g>'+TP('date',280,70,240,270,'A date')}`);$$('#shul .tp circle').forEach(e=>e.remove());
     shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=p&&p.height?p.top-8:vh-90,z=Math.min((vw-8)/520,(b-t)/400,1.6);$('#shul svg').style.cssText=`width:${800*z}px;height:${640*z}px;left:${(vw-800*z)/2}px;top:${(t+b)/2-205*z}px;overflow:visible`};Z=[0];shulFit()};
   at(0);await pickOne('I open the dates before I eat them, and look inside.','Peninei Halacha, Kashrut 23:13',[]);if(gone())return;A.noise(1800,.1,.12,0,.8);at(1);$('#shul svg').insertAdjacentHTML('beforeend',TP('eat',230,60,340,290,'The open date'));$$('#shul .tp circle').forEach(e=>e.remove());await pickOne('Only the stone. This one is fine to eat.','',[]);if(gone())return;tabl()},
  /* watermelon and banana. Noa shows me how to know, and I put the fruit with the plant it's like. The second of them is covered by the first */
  ground=async k=>{const n=FRUIT6[k][0].toLowerCase();
   if(!o.ad){const card=(x,t,a)=>`<rect x="${x+7}" y="278" width="350" height="390" rx="22" fill="#3a2417" opacity=".25"/><rect x="${x}" y="268" width="350" height="390" rx="22" fill="#fdf7e8" ${ink}/><path d="M${x+20} 545H${x+330}V576H${x+20}z" fill="#8a5f38"/><path d="M${x+20} 545H${x+330}" ${ink}/>${a}<text x="${x+175}" y="630" text-anchor="middle" font-size="42" font-weight="700" fill="#33261a">${t}</text>`,
     tree=x=>`<path d="M${x-20} 545Q${x-6} 480 ${x-16} 420L${x-60} 372M${x+20} 545Q${x+6} 480 ${x+16} 420L${x+60} 372" fill="#8a6038" ${ink}/><path d="M${x-20} 545Q${x-6} 480 ${x-16} 420H${x+16}Q${x+6} 480 ${x+20} 545z" fill="#8a6038" ${ink}/><g stroke="#2f4a1c" stroke-width="10">${blob([[x-55,370,48],[x+55,370,48],[x,335,52]],'#6f9a3f')}</g>${blob([[x-55,370,48],[x+55,370,48],[x,335,52]],'#6f9a3f')}`,
     plant=x=>`<path d="M${x} 545q-2 -50 -40 -84M${x} 545q2 -66 30 -104M${x} 545q-4 -30 60 -48" fill="none" stroke="#8fa35a" stroke-width="9" stroke-linecap="round"/><path d="M${x-40} 461q-46 -22 -62 14q36 20 62 -14zM${x+30} 441q-8 -50 32 -58q16 40 -32 58zM${x+60} 497q40 -26 62 6q-30 28 -62 -6z" fill="#b9bd62" ${ink}/><path d="M${x-78} 540q30 -20 66 2" fill="none" stroke="#a5814a" stroke-width="8" stroke-linecap="round"/>`;
    await byHand({W:800,H:700,box:[14,20,772,660],bg:'#b98552',back:()=>cloth8(700)+card(32,'Ha’etz',tree(207))+card(418,'Ha’adamah',plant(593)),say:`Noa: “A tree’s trunk lives on from year to year. If the plant dies back, or is sown every year, the bracha is Ha’adamah.” ${FRUIT6[k][4]}`,sub:'Peninei Halacha, Berakhot 8:2. Which one is it?',
     things:()=>[{k:'it',x:310,y:40,w:180,h:180,name:FRUIT6[k][0],dot:0,art:`<ellipse cx="400" cy="216" rx="84" ry="12" fill="#3a2417" opacity=".25"/>${fruitAt(k,400,130,170)}`}],
     places:()=>({etz:[32,268,350,390,'Ha’etz: fruit of a tree'],ad:[418,268,350,390,'Ha’adamah: fruit of the ground']}),
     drop:(_,to,ui)=>{if(to==='etz'){helped('tub');ui.say(`The Ha’etz I said covers fruit from trees. ${FRUIT6[k][4]}`,'',1);return false}A.good(3);ui.done('ad');return true}});if(gone())return;
    tabl();cap('');await sayIt('haadamah');if(gone())return;o.ad=1;o.adn=n}
   else o.adn='watermelon and banana';
   eat(k)},
  /* two figs, opened one at a time. I look, and then I tap where each one goes */
  look=async()=>{for(const bad of[1,0]){let cut=0,to=0;
    const at=()=>{easel(800,640,400,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b98552"/>${cloth8(655)}<rect x="200" y="30" width="400" height="330" rx="26" fill="#e2c091" stroke="#3a2417" stroke-width="5"/><ellipse cx="400" cy="${cut?300:290}" rx="${to?0:cut?170:80}" ry="16" fill="#3a2417" opacity=".22"/>${to?'':cut?FIGOPEN(400,210,1.95,bad):`${pic('fu_fig',323,65,140,221)}`+TP('fig',280,70,240,240,'A fig')}${cut?[['me','My plate',215],['bin','Not for eating',585]].map(([k,n,x])=>`<ellipse cx="${x}" cy="508" rx="150" ry="54" fill="#3a2417" opacity=".25"/><ellipse cx="${x}" cy="498" rx="150" ry="54" fill="${k==='me'?'#f4efe4':'#cfd5df'}" stroke="#4a5a7a" stroke-width="5"/><text x="${x}" y="600" text-anchor="middle" font-size="34" font-weight="700" fill="#2a1c22" pointer-events="none">${n}</text>`+(k==='bin'&&(!bad||to)?FIGOPEN(x,490,.8,1):'')+(k==='me'&&to&&!bad?FIGOPEN(x,490,.8,0):'')+TP(k,x-150,430,300,140,n)).join(''):''}`);
      $$('#shul .tp circle').forEach(e=>e.remove());
      shulFit=()=>{const c=$('#cap').getBoundingClientRect(),t=$('#cap').innerText&&c.height?c.bottom+6:62,b=vh-90,z=Math.min((vw-8)/760,(b-t)/610,1.6);$('#shul svg').style.cssText=`width:${800*z}px;height:${640*z}px;left:${(vw-800*z)/2}px;top:${(t+b)/2-325*z}px;overflow:visible`};Z=[0];shulFit()};
    at();await pickOne(bad?'I open each fig before I eat it, because there may be an insect inside.':'And the other fig.',bad?'Peninei Halacha, Kashrut 23:13':'',[]);if(gone())return;A.noise(1800,.1,.12,0,.8);cut=1;at();
    await tapFor('tub',bad?'An insect can look very like the seeds. Where does this one go?':'Only seeds. Where does this one go?','',[bad?'bin':'me'],bad?{me:'There’s an insect among the seeds, on the right. I don’t eat this one.'}:{bin:'I’ve looked well, and there’s nothing in this one.'});if(gone())return;to=1;cap('');at();await wait(rewinding()?0:800);if(gone())return}
   tabl()},
  /* the new fruit: I open it, and then Shehecheyanu, if this is my first this year. Sam: Ha'etz, and then Shehecheyanu */
  fresh=async begin=>{q=await pickOne(`Noa: “${NEW6.one}. Have you had any yet this year?”`,'',[['n','“Not yet”'],['y','“Yes, last week”']]);if(gone())return;const nw=q==='n';
   if(NEW6.open){await look();if(gone())return}
   if(begin||NEW6.b!=='haetz'){cap('');await sayIt(NEW6.b);if(gone())return}
   if(nw){await okay('Shehecheyanu is for a fruit the first time I eat it in its season.',begin?'I’ve said Ha’etz, and now I say this.':NEW6.b==='haetz'?'Ha’etz is said already, and covers the figs.':'','Say it');if(gone())return;cap('');await sayIt('tubSheh');if(gone())return;o.sheh=1}
   eat(NK);if(!nw)await okay('There’s no Shehecheyanu on the figs. It’s only for the first time in the season.','','Go on')};o.ate=[];
 tabl(1);await tapFor('tub','Noa: “The Torah praises the Land for seven kinds, so they come first.”','“Of the fruit: olives, then dates, grapes, figs and pomegranates.” Peninei Halacha, Berakhot 9:10',[first],Object.fromEntries([...new Set([...SEVEN5,...Object.keys(FRUIT6),NK])].map(k=>[k,SEVEN5.includes(k)?`${PL(first)} come before ${PL(k).toLowerCase()}.`:FRUIT6[k][2]?'A fruit of the seven kinds comes first.':'I like them all the same, so Ha’etz comes before Ha’adamah.'])));if(gone())return;
 if(first===NK){await fresh(1);if(gone())return}else{if(first==='dates'){await dates();if(gone())return}cap('');await sayIt('haetz');if(gone())return;eat(first)}
 /* then whatever I like, in any order */
 for(let c='Ha’etz covers the other fruit from trees too.',nx='';shown.length||lit[0];c=nx,nx=''){q=await pickOne(c,'',[['x','“That’s enough for me”',1]]);if(gone())return;if(q==='x')break;
  if(q===NK){await fresh();if(gone())return;continue}
  if(q==='dates'){await dates();if(gone())return}
  if(!FRUIT6[q][2]){await ground(q);if(gone())return;if(o.adn.includes(' and '))nx='Ha’adamah covers this one too.';continue}
  eat(q)}
 tabl();const more=o.ate.some(k=>k!==first&&(k===NK||FRUIT6[k][2]));
 await okay(`I ate ${named([first])}, one of the seven kinds. Afterwards I say Al Ha’etz.`,more?'It covers the other fruit from trees too.':'','Say it');if(gone())return;cap('');await sayIt('alhaetz');if(gone())return;
 if(o.ad){tabl();await okay(`The ${o.adn} ${o.adn.includes(' and ')?'have':'has'} a bracha of ${o.adn.includes(' and ')?'their':'its'} own afterwards: Borei Nefashot.`,'Peninei Halacha, Berakhot 10:3','Say it');if(gone())return;cap('');await sayIt('nefashot');if(gone())return}
 if(shown.length){tabl();$('#shul svg').insertAdjacentHTML('beforeend',TP('left',230,890,282,150,'The plate'));await pickOne('Noa: “Take the rest with you. The children are planting at shul.”','',[]);if(gone())return;A.cloth()}

 /* ---- 4. a tree in the shul garden. The children are planting, and I help ---- */
 const left=shown.slice(0,4),hx=450,hy=900;let deep=0,fill=0,wet=0,lean=24,stage='dig',tied=0;
 const hole=()=>{const d=Math.min(deep,6),rx=90+d*13,ry=20+d*9;return`<ellipse cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}" fill="#3b2313" stroke="#221208" stroke-width="5"/><path d="M${hx-rx} ${hy}Q${hx} ${hy+ry*2.6} ${hx+rx} ${hy}Q${hx} ${hy+ry} ${hx-rx} ${hy}z" fill="#2a180a"/>`+(fill?`<ellipse cx="${hx}" cy="${hy+4}" rx="${rx*[0,.55,.8,1.04][fill]}" ry="${ry*[0,.55,.8,1][fill]}" fill="#6b4526" stroke="#2a180a" stroke-width="4"/>`:'')+(wet?`<ellipse cx="${hx}" cy="${hy+6}" rx="${130+wet*40}" ry="${34+wet*10}" fill="#1d1008" opacity="${(wet*.5).toFixed(2)}"/>`:'')},
  pile=()=>{const d=Math.min(deep,6)*(1-fill/3);return d>.3?`<ellipse cx="735" cy="985" rx="125" ry="16" fill="#3a2417" opacity=".25"/><path d="M612 985q${50} ${-d*26} 122 ${-d*24}t124 ${d*24}q-120 22 -246 0z" fill="#6b4526" stroke="#2a180a" stroke-width="5"/><path d="M670 ${985-d*9}l10 6M740 ${985-d*14}l12 5M780 ${985-d*7}l10 6" stroke="#a07a52" stroke-width="5" stroke-linecap="round"/>`:''},
  spade=()=>`<g transform="translate(${hx+92+deep*6} ${hy+6}) rotate(${deep%2?30:14})"><path d="M0 -210V-30" stroke="#3a2417" stroke-width="22" stroke-linecap="round"/><path d="M0 -210V-30" stroke="#a8743c" stroke-width="14" stroke-linecap="round"/><path d="M-26 -214h52" stroke="#3a2417" stroke-width="22" stroke-linecap="round"/><path d="M-26 -214h52" stroke="#a8743c" stroke-width="14" stroke-linecap="round"/><path d="M-34 -34h68l-8 58q-26 26 -52 0z" fill="#a9adb6" stroke="#44474f" stroke-width="5"/></g>`,
  /* the painting stands so that its eye line, 185cm up, is at 419: then the Rabbi is 178 where he stands (sizes.js) */
  /* the garden, the Rabbi, my plate on the grass, and the hole with what is in it */
  gard=()=>{const[w,h]=META.rb_show,H=430;return`<rect x="-900" y="-900" width="2700" height="2400" fill="#cfe4ee"/><image href="${IMG.out}" x="-250" y="-137" width="1400" height="933"/><path d="M-900 700Q450 670 1800 700V2600H-900z" fill="#7f9a4e" stroke="#3f5222" stroke-width="6"/>${[[90,800],[300,1060],[620,1080],[850,830],[40,1000],[560,780],[200,1180],[480,1230],[760,1170],[330,1330],[650,1360],[860,1300]].map(([x,y])=>`<path d="M${x} ${y}q-4 -18 -14 -24M${x} ${y}q0 -20 2 -30M${x} ${y}q6 -16 16 -20" fill="none" stroke="#4f6a2c" stroke-width="5" stroke-linecap="round"/>`).join('')}
   <ellipse cx="792" cy="862" rx="70" ry="12" fill="#3a2417" opacity=".25"/>${pic('rb_show',792-H*w/h/2,866-H,H*w/h,H)}${hole()}${left.length?plate6(130,1085,72,left):''}`},
  yard=()=>(stage==='in'?sapling(hx,hy+(fill<3?14:2),lean,290,fill<3):'')+(tied?'<path d="M488 945V700" stroke="#3a2417" stroke-width="19" stroke-linecap="round"/><path d="M488 945V700" stroke="#a5764a" stroke-width="12" stroke-linecap="round"/><path d="M446 790Q470 808 490 790" fill="none" stroke="#e8d9b0" stroke-width="9"/>':''),
  BOX=[40,560,830,540],
  garden6=(x='')=>{S.t=1000;easel(900,1200,450,gard()+`<g id="yd6">${yard()}</g>`+x);shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90,z=Math.min(vw/BOX[2],(b-t)/BOX[3],2);$('#shul svg').style.cssText=`width:${900*z}px;height:${1200*z}px;left:${vw/2-(BOX[0]+BOX[2]/2)*z}px;top:${(t+b)/2-(BOX[1]+BOX[3]/2)*z}px;overflow:visible`};Z=[0];shulFit()},
  draw=()=>put('yd6',yard());
 $('#panel').innerHTML='';$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;S.t=1000;setTimeout(()=>$('#fade').style.opacity=0,120);
 /* dig: as many spadefuls as I like. When I think it's deep enough, I lift the tree in */
 await byHand({W:900,H:1200,box:BOX,bg:'#7f9a4e',back:()=>gard()+(stage==='shallow'?sapling(hx,hy-26,0,290):''),say:'The children of the shul are planting a young fig tree. Lots of shuls and families plant something around Tu Bishvat.',sub:'I dig a hole for the roots, and then lift the tree in.',
  things:()=>[...(stage==='dig'?[{k:'tree',x:110,y:640,w:190,h:310,name:'The young fig tree',art:`<ellipse cx="205" cy="944" rx="66" ry="12" fill="#3a2417" opacity=".3"/>`+sapling(205,896,0,255),dot:0}]:[]),
    {k:'dig',x:390,y:690,w:210,h:270,still:1,name:'The spade',dot:0,art:spade()+(deep<7?`<circle cx="${hx}" cy="${hy}" r="11" fill="#fff" stroke="#ffffff66" stroke-width="10"/>`:''),tap:ui=>{if(stage!=='dig')return;if(deep>=7)return ui.say('That’s a good deep hole.');deep++;A.noise(500,.18,.22,0,.6);ui.say(['','One spadeful.','Two.','Three.','Four.','Five.','Six.','Seven.'][deep]);ui.draw()}}].concat(deep?[{k:'heap',x:0,y:0,w:0,h:0,still:1,dot:0,name:'The heap of soil',art:pile(),tap:()=>{}}]:[]),
  places:()=>({hole:[300,800,300,200,'The hole']}),
  drop:(_,to,ui)=>{if(deep>=4){ui.done('ok'+deep);return true}A.no();helped('tub');stage='shallow';ui.busy=1;ui.say(deep?'Its roots stick up out of the ground. It needs a deeper hole.':'There’s no hole yet.','',1);wait(rewinding()?0:1900).then(()=>{stage='dig';ui.busy=0;ui.draw()});return true}});if(gone())return;
 stage='in';cap('');A.cloth();
 /* set it straight: I hold the trunk and bring it up. Each arrow key, or a tap, moves it a little */
 garden6(TP('lean',330,600,330,330,'The tree, leaning over'));
 q=await kept(()=>new Promise(f=>{const e=$('#shul .tp[data-g=lean]'),sv=$('#shul svg'),at=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());return Math.atan2(p.x-hx,Math.max(60,hy+14-p.y))*180/Math.PI};let a0=null,l0=0,mv=0;
  e.querySelector('circle').remove();const dot6=()=>{let c=$('#shul #ln6');if(!c){sv.insertAdjacentHTML('beforeend','<circle id="ln6" r="12" fill="#fff" stroke="#ffffff66" stroke-width="10" pointer-events="none"/>');c=$('#shul #ln6')}const t=lean*Math.PI/180;c.setAttribute('cx',hx+150*Math.sin(t));c.setAttribute('cy',hy+14-150*Math.cos(t))};dot6();
  const set=v=>{lean=Math.max(-32,Math.min(32,v));draw();dot6()},end=()=>{if(Math.abs(lean)>9){A.no();helped('tub');wrongCap();cap('It’s still leaning right over.','I bring it up until it stands straight.');shulFit();return}A.good(3);f('l'+Math.round(lean))};
  cap('I hold the trunk while the soil goes in. It’s all to one side.','I bring it up until it stands straight.');shulFit();e.style.touchAction='none';
  e.onpointerdown=v=>{a0=at(v);l0=lean;mv=0;e.setPointerCapture(v.pointerId)};e.onpointermove=v=>{if(a0==null)return;const d=at(v)-a0;if(Math.abs(d)>1.5)mv=1;if(mv)set(l0+d)};
  e.onpointerup=()=>{if(a0==null)return;a0=null;if(mv)end()};e.onpointercancel=()=>{a0=null};
  const nudge=()=>{set(lean-Math.sign(lean)*Math.min(8,Math.abs(lean)));A.cloth();if(Math.abs(lean)<1)end()};e.onclick=()=>{if(!mv)nudge();mv=0};
  e.onkeydown=v=>{if(v.key==='ArrowLeft')set(lean-4);if(v.key==='ArrowRight')set(lean+4);if(v.key==='Enter'||v.key===' ')end()}}));if(gone())return;
 lean=+q.slice(1);deep=Math.max(deep,4);
 /* fill: the heap goes back, a spadeful at a time */
 await byHand({W:900,H:1200,box:BOX,bg:'#7f9a4e',back:()=>gard()+yard(),say:'The soil goes back, round the roots.',
  things:()=>[{k:'soil',x:610,y:840,w:250,h:165,name:'The heap of soil',art:pile()}],places:()=>({hole:[300,800,300,200,'Round the roots']}),
  drop:(_,to,ui)=>{fill++;A.noise(400,.2,.2,0,.6);if(fill>=3){ui.done('full');return true}ui.say(['','Once more.','And the last of it.'][fill]);return true}});if(gone())return;
 fill=3;
 /* water: I hold the can until the soil is dark, and let go */
 const can=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})" ${ink}><path d="M46 -66q70 -6 46 74l-14 2" fill="none" stroke-width="15"/><path d="M46 -66q70 -6 46 74l-14 2" fill="none" stroke="#7fa0b0" stroke-width="7"/><path d="M-50 20L-126 -52L-112 -68L-46 -24z" fill="#8fb0c0"/><path d="M-142 -42l26 -42l14 9l-26 42z" fill="#7fa0b0"/><path d="M-56 -60H56L64 56Q0 72 -64 56z" fill="#9fc0cf"/><path d="M-40 -40q-6 40 -8 78" fill="none" stroke="#fff" opacity=".6"/><ellipse cy="-60" rx="56" ry="12" fill="#5d7c8a"/></g>`,
  drops=()=>[0,1,2,3,4].map(i=>`<path d="M${hx-20+i*17} ${hy-112+(i%2)*14}q4 46 2 92" fill="none" stroke="#7fb4d8" stroke-width="6" stroke-linecap="round" stroke-dasharray="16 14"><animate attributeName="stroke-dashoffset" from="0" to="-60" dur=".4s" repeatCount="indefinite"/></path>`).join('');
 garden6(`<g id="cn6">${can(735,925,0)}</g>`+TP('can',600,830,260,170,'The watering can'));
 await kept(()=>new Promise(f=>{let dn=0,tm=0;const m=run,e=$('#shul .tp[data-g=can]'),soak=()=>{const d=$('#shul #wt6');if(d)d.setAttribute('opacity',(wet*.55).toFixed(2))};
  $('#shul #yd6').insertAdjacentHTML('beforebegin',`<ellipse id="wt6" cx="${hx}" cy="${hy+6}" rx="172" ry="60" fill="#1d1008" opacity="0"/>`);e.style.touchAction='none';
  cap('The last thing is water.','I hold the can until the soil is dark all round, then let go.');shulFit();
  const stop=()=>{if(!dn)return;dn=0;clearInterval(tm);put('cn6',can(735,925,0));if(wet>=.96){A.good(4);f('wet')}else{A.no();helped('tub');wrongCap();cap('Only the top is wet.','I hold the can a little longer.');shulFit()}},
   go=v=>{v.preventDefault();if(dn)return;dn=1;e.querySelector('circle').style.display='none';if(v.pointerId)e.setPointerCapture(v.pointerId);A.pour();put('cn6',can(hx+155,hy-170,-28)+drops());tm=setInterval(()=>{if(m!==run||!e.isConnected)return clearInterval(tm);const w0=wet;wet=Math.min(1,wet+.022);soak();if(w0<1&&wet>=1){cap('The soil is dark all round.','I let go.');shulFit()}},40)};
  e.onpointerdown=go;e.onpointerup=e.onpointercancel=stop;e.onkeydown=v=>{if((v.key==='Enter'||v.key===' ')&&!v.repeat)go(v)};e.onkeyup=stop}));if(gone())return;
 wet=1;garden6();
 await okay('Rabbi: “Planting fruit trees is part of settling the Land of Israel.”','“This one is in Cape Town. When the children look at it, I hope they think of the Land.”','Look at our tree');if(gone())return;
 /* ---- what I chose, seen again ---- */
 const crooked=Math.abs(lean)>2;
 if(crooked){garden6(`<ellipse cx="262" cy="962" rx="130" ry="10" fill="#3a2417" opacity=".25"/><path d="M140 952L384 944" stroke="#3a2417" stroke-width="19" stroke-linecap="round"/><path d="M140 952L384 944" stroke="#a5764a" stroke-width="12" stroke-linecap="round"/>`+TP('stick',130,900,262,90,'A stick'));
  await pickOne('It still leans a little, the way I left it.','One of the girls has found a stick to tie it to.',[]);if(gone())return;lean=0;tied=1;A.cloth()}
 garden6();
 await okay(crooked?'Now it has a stick to hold it up.':'It stands quite straight, the way I set it.',left.length?`The children have found my plate. ${named([left[0]]).replace(/^./,x=>x.toUpperCase())} ${/s$/.test(FRUIT6[left[0]][0])?'go':'goes'} first.`:'','Go home');if(gone())return;
 yearEnd('Tu Bishvat',['No Tachanun: it’s the new year for trees.',`I took Noa ${o.brought.length>2?'a full plate of fruit':named(o.brought)}, and said the bracha.`,`I planted a fig tree. ${crooked?'It needed a stick to stand straight.':'It stands straight.'}`,],'Live Tu Bishvat again',()=>openYear(S.who,'tub'))})()}
