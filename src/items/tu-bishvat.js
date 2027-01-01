/* ===== TU BISHVAT: no Tachanun, the new year for trees, fruit at Noa's and a tree in the shul garden =====
   Sam: "at shul, they announced that we're skipping Tachanun today, and you can have some of the customs involved. See what Rabbi Melamed says
   about planting a tree." His rule: do, then show, then tell, and what I choose is seen again later.
   Built in wireframe: the shul, rooms and Noa we have, and small drawings, stand in until the pictures are painted.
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
const FRUIT6={
 grapes:['Grapes','<path d="M30 14q2 -9 10 -10" fill="none" stroke="#5a3a1c" stroke-width="3"/><path d="M31 12q-14 -12 -22 -1q10 10 22 1z" fill="#6f9a3f" stroke="#33451c" stroke-width="2"/><g fill="#7a4a8c" stroke="#35183f" stroke-width="2">'+[[20,22],[32,21],[43,23],[26,32],[38,32],[20,33],[31,43],[42,40],[33,53]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')+'</g>',1,1],
 dates:['Dates','<g fill="#8a4f22" stroke="#3d200c" stroke-width="3"><ellipse cx="19" cy="34" rx="10" ry="20" transform="rotate(-24 19 34)"/><ellipse cx="41" cy="33" rx="10" ry="20" transform="rotate(20 41 33)"/><ellipse cx="30" cy="40" rx="10" ry="19"/></g><path d="M27 29v18" stroke="#c08447" stroke-width="3" stroke-linecap="round"/>',1,1],
 olives:['Olives','<path d="M10 18q20 -12 40 -2" fill="none" stroke="#4f3b1c" stroke-width="3"/><path d="M28 12q8 -12 20 -8q-6 12 -20 8z" fill="#7d9460" stroke="#39482a" stroke-width="2"/><g fill="#6d7a2c" stroke="#2f3610" stroke-width="3"><ellipse cx="19" cy="37" rx="11" ry="15"/><ellipse cx="42" cy="40" rx="11" ry="15"/></g>',1,1],
 apple:['Apple',()=>`<image href="${IMG.ap0}" x="-6" y="2" width="72" height="56"/>`,1,0],
 peach:['Peach','<path d="M31 13q6 -10 18 -8q-4 11 -18 8z" fill="#6f9a3f" stroke="#2c4215" stroke-width="2"/><path d="M30 14q-8 -5 -15 0q-10 8 -8 22q3 17 23 20q20 -3 23 -20q2 -14 -8 -22q-7 -5 -15 0z" fill="#f6b46a" stroke="#8a4a22" stroke-width="3"/><path d="M32 16q8 -3 13 2q7 7 5 18q-3 12 -14 16q8 -18 -4 -36z" fill="#e8705a" opacity=".75"/><path d="M30 14q-9 20 1 40" fill="none" stroke="#b8603a" stroke-width="2.5" stroke-linecap="round"/>',1,0],
 plum:['Plum','<path d="M31 12q1 -7 7 -10" fill="none" stroke="#5a3a1c" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="30" cy="35" rx="18" ry="23" fill="#8f1d3f" stroke="#3d0a1b" stroke-width="3"/><path d="M31 12q-9 22 -1 45" fill="none" stroke="#5c0f28" stroke-width="2.5"/><path d="M39 22q5 8 3 18" fill="none" stroke="#dd8fa4" stroke-width="4" stroke-linecap="round"/>',1,0],
 mango:['Mango','<path d="M44 12l6 -7" stroke="#5a3a1c" stroke-width="3.5" stroke-linecap="round"/><path d="M46 12q13 9 8 25q-7 19 -27 18q-20 -2 -22 -15q0 -10 13 -14q10 -4 14 -10q6 -7 14 -4z" fill="#f2b632" stroke="#7a4d10" stroke-width="3" stroke-linejoin="round"/><path d="M46 13q11 9 7 23q-3 8 -9 12q2 -18 -11 -28q6 -9 13 -7z" fill="#d9512f" opacity=".8"/><path d="M9 38q3 -7 12 -10q0 14 -5 21q-8 -4 -7 -11z" fill="#7fa04a" opacity=".75"/>',1,0],
 melon:['Watermelon','<path d="M3 20Q30 72 57 20L30 13z" fill="#2f7a3c" stroke="#17401d" stroke-width="3" stroke-linejoin="round"/><path d="M8 20Q30 62 52 20L30 15z" fill="#eaf2d0"/><path d="M11 20Q30 56 49 20L30 15z" fill="#e5484d"/><g fill="#23130c"><ellipse cx="22" cy="25" rx="1.8" ry="3"/><ellipse cx="30" cy="31" rx="1.8" ry="3"/><ellipse cx="38" cy="25" rx="1.8" ry="3"/><ellipse cx="30" cy="21" rx="1.8" ry="3"/></g>',0,0,'Watermelon is sown again every year.'],
 banana:['Banana','<path d="M14 6q-4 24 8 36q12 11 32 9l2 -6q-20 -2 -28 -14q-7 -11 -7 -26z" fill="#f6d23c" stroke="#6b4f0c" stroke-width="3" stroke-linejoin="round"/><path d="M18 9q-1 21 9 30q9 9 26 9" fill="none" stroke="#c99a1e" stroke-width="2.5"/><path d="M13 7l1 -5h6l1 5z" fill="#5a4210"/><path d="M53 45l4 1l-1 6l-4 -1z" fill="#3d2c08"/>',0,0,'A banana plant’s stem dies back after each season.']};
/* Noa's bowl: the fruit that is new this summer. To change it, change this line: its name, the same in a sentence, its bracha, its picture (60 wide),
   and open:1 if it has to be opened and looked at first. One of the seven kinds also stands in SEVEN5 */
const NEW6={k:'figs',n:'Figs',one:'The first figs of the summer',b:'haetz',open:1,art:'<path d="M30 6q4 8 10 14q12 10 10 22q-3 15 -20 15t-20 -15q-2 -12 10 -22q6 -6 10 -14z" fill="#6b3a63" stroke="#2e1530" stroke-width="3"/><path d="M22 26q-8 12 -3 24M38 26q8 12 3 24" fill="none" stroke="#a26a95" stroke-width="2.5"/>'},
 /* a fig that I've opened: both halves, and an insect in one of them if bad */
 FIGOPEN=(x,y,z,bad)=>`<g transform="translate(${x} ${y}) scale(${z})">${[-46,46].map((a,n)=>`<g transform="translate(${a} 0)"><path d="M0 -52q5 14 20 26q22 18 20 42q-4 30 -40 30t-40 -30q-2 -24 20 -42q15 -12 20 -26z" fill="#6b3a63" stroke="#2e1530" stroke-width="4"/><path d="M0 -32q4 10 15 19q17 14 15 30q-3 21 -30 21t-30 -21q-2 -16 15 -30q11 -9 15 -19z" fill="#f3e3c4"/><path d="M0 -14q16 12 19 26q0 17 -19 17t-19 -17q3 -14 19 -26z" fill="#c9485a"/>${[...Array(15)].map((_,i)=>{const r=4+(i*7)%13,t=i*2.4;return`<ellipse cx="${(r*Math.cos(t)).toFixed(1)}" cy="${(10+r*.9*Math.sin(t)).toFixed(1)}" rx="2.2" ry="1.5" fill="#f2d08a"/>`}).join('')}${bad&&n?'<g transform="translate(7 2) rotate(35)" stroke="#1c130c" stroke-width="1.3" stroke-linecap="round"><path d="M-3 -2l-4 -4M0 -2v-6M3 -2l4 -4M-3 2l-4 4M0 2v6M3 2l4 4"/><ellipse rx="6.5" ry="3" fill="#2a1c10"/><circle cx="7.5" r="2.4" fill="#2a1c10"/></g>':''}</g>`).join('')}</g>`,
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
  /* words over my buttons, under the picture */
  words=(t,sub,h)=>{panel(`<p class="und" role="status">${t}<small>${sub||''}</small></p>${h}`,0);document.body.className='pan sh';cap('');shulFit&&shulFit()},
  say=(t,sub)=>{const e=$('#panel .und');if(e)e.innerHTML=`${t}<small>${sub||''}</small>`;shulFit&&shulFit()},
  asks=(t,sub,b)=>{const p=pickOne('','',b);if($('#panel .list')){$('#panel').insertAdjacentHTML('afterbegin',`<p class="und" role="status">${t}${sub?`<small>${sub}</small>`:''}</p>`);shulFit&&shulFit()}return p},
  me=(sel)=>$$('#you .bk').forEach(e=>e.setAttribute('class','bk '+sel));

 /* ---- 1. the morning in shul. By habit, my head goes on to my arm ---- */
 S.t=445;S.L=S.Ls=1;NO=0;
 /* a little higher than usual, so that I can see my own head go down on to my arm */
 await next(()=>{shulView(0,'wd');shulFit=()=>{shulNear();const sv=$('#shul svg'),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,b=p&&p.height?p.top-8:vh-90,k=parseFloat(sv.style.width)/1024;sv.style.top=Math.min(0,b-1420*k)+'px'};shulFit()});if(gone())return;
 await okay('It’s a weekday morning in the month of Shevat. We’ve just finished the Amidah, and I sit down.','On most weekdays, Tachanun comes next.','Lean on my arm');if(gone())return;
 me('po-sit po-cover');A.cloth();
 await okay('My head is on my arm. From the front, the gabbai calls out:','“No Tachanun today!”','Listen');if(gone())return;
 let why=0,c='My head is still down. What do I do now?';
 for(;;){q=await pickOne(c,'',[['up','Lift my head'],['quiet','Say it quietly anyway'],...(why?[]:[['why','Ask why']])]);if(gone())return;
  if(q==='up')break;
  if(q==='why'){why=1;c=`${nb} whispers: “It’s Tu Bishvat, the new year for trees. On Tu Bishvat we don’t say Tachanun.”`}
  else{A.no();helped('tub');c='Tachanun isn’t said today. I leave it out, along with everyone else.'}}
 me('po-sit');A.good(2);
 if(!why){await okay(`${nb} whispers: “It’s Tu Bishvat, the new year for trees. On Tu Bishvat we don’t say Tachanun.”`,'','I see');if(gone())return}
 await okay(`${nb}: “We didn’t say it at Mincha yesterday afternoon either.”`,'No Tachanun on Tu Bishvat, or at Mincha the day before.','Carry on davening');if(gone())return;

 /* ---- 2. a new year for trees: three figs from one tree, and which year each belongs to ---- */
 const FIG=[['This one began to grow a month before Tu Bishvat.',.2,'old','It began before Tu Bishvat, so it belongs to the year that’s ending.'],
   ['This one began to grow two weeks after Tu Bishvat.',.68,'new','It began after Tu Bishvat, so it belongs to the new year.'],
   ['This one began the week before Tu Bishvat. It will only be picked in the summer.',.4,'old','The day it’s picked doesn’t move it. It began before Tu Bishvat.']],at=[[300,380],[610,330],[455,220]],got=[];
 const tree=i=>{const f=FIG[i],x=80+740*(f?f[1]:.5);S.t=480;easel(900,1100,450,`<rect x="-900" y="-900" width="2700" height="2900" fill="#cfe4ee"/><path d="M-900 395Q450 345 1800 395V2000H-900z" fill="#b9a26a" stroke="#6d5a2e" stroke-width="5"/>
  <g transform="translate(450 400) scale(.62) translate(-450 -720)"><path d="M425 720Q445 560 420 440L360 360L440 420L455 300L475 420L560 350L490 455Q470 580 490 720z" fill="#8a6038" stroke="#3a2412" stroke-width="6" stroke-linejoin="round"/>
  <g fill="#6f9a3f" stroke="#2f4a1c" stroke-width="5">${[[290,340,135],[610,320,140],[450,215,160],[380,400,100],[540,410,105]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>
  ${at.map(([a,b],j)=>got[j]?`${fruitAt('figs',a,b,100)}<rect x="${a-70}" y="${b+44}" width="140" height="70" rx="14" fill="#fdf7e8"/><text x="${a}" y="${b+96}" text-anchor="middle" font-size="56" fill="#33261a">${got[j]}</text>`:j===i?`<circle class="gl7" cx="${a}" cy="${b}" r="90" fill="#ffe08a"/>${fruitAt('figs',a,b,150)}`:fruitAt('figs',a,b,90)).join('')}</g>
  <rect x="30" y="420" width="840" height="215" rx="26" fill="#fdf7e8" stroke="#6d5a2e" stroke-width="4"/>
  <path d="M80 535H820" stroke="#6d5a2e" stroke-width="10" stroke-linecap="round"/><path d="M450 450V580" stroke="#b4303c" stroke-width="10"/>
  <text x="450" y="622" text-anchor="middle" font-size="44" font-weight="700" fill="#8c1f2c">Tu Bishvat</text><text x="230" y="490" text-anchor="middle" font-size="44" fill="#33261a">old year</text><text x="670" y="490" text-anchor="middle" font-size="44" fill="#33261a">new year</text>
  ${f?fruitAt('figs',x,535,90):''}`);
  shulFit=()=>{const p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,b=p&&p.height?p.top-6:vh-90,t=62,k=Math.min(vw/900,(b-t)/650),sv=$('#shul svg');sv.style.cssText=`width:${900*k}px;height:${1100*k}px;left:${(vw-900*k)/2}px;top:${t+Math.max(0,b-t-650*k)/2}px;overflow:visible`};shulFit()};
 await next(()=>tree(-1));if(gone())return;
 await okay('“New year for trees.” What does that mean? Picture a fig tree in the Land of Israel.','Tu Bishvat is where one year ends for its fruit, and the next begins. The year matters for tithes and for orlah, the rules for a young tree’s fruit.','Look at the figs');if(gone())return;
 for(let i=0;i<3;i++){tree(i);let t=FIG[i][0],sub='Which year does it belong to?';
  for(;;){q=await asks(t,sub,[['old','Old year'],['new','New year']]);if(gone())return;if(q===FIG[i][2])break;A.no();helped('tub');sub=FIG[i][3]}
  got[i]=q;A.good(2+i)}
 tree(-1);await okay('One tree, one spring, and two different years.','The date it began to grow is what I looked at.','Fold up my siddur');if(gone())return;

 /* ---- 3. Noa, and fruit. What people do, not a rule ---- */
 await next(()=>{S.t=690;easel(1200,800,330,roomPic('living',''))});if(gone())return;A.buzz();
 await chatWith('Noa',AV.friend,W?'It’s Tu Bishvat! My family always has fruit today. Will you come this afternoon, and bring a plate?':'It’s Tu Bishvat! My family always has fruit today. Leah and Josh are coming this afternoon. Will you come too, and bring a plate?',[{th:'',o:[['I’d love to','Bring whatever looks good to you.'],['What sort of fruit?','Many people like fruit of the Land. Bring whatever looks good to you.']]}],'Go to the kitchen');if(gone())return;
 const on1=[];
 const counter=()=>{S.t=870;easel(1200,800,600,roomPic('kit','')+`<path d="M180 520H1020V900H180z" fill="#a5764a" stroke="#3a2417" stroke-width="6"/><path d="M188 540H1012" stroke="#c99a68" stroke-width="9"/><g id="pl6t">${plate6(600,640,250,on1)}</g>`);Z=[600,600,640];shulFit()};
 await next(counter);if(gone())return;
 q=await kept(()=>new Promise(f=>{words('What shall I put on the plate?','I tap a thing to put it on, and again to take it off.',`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px">${Object.entries(FRUIT6).map(([k,v])=>`<button class="btn alt" data-fr="${k}" aria-pressed="false" style="padding:4px 2px;min-height:0;font-size:12px;line-height:1.15;border-radius:12px"><svg viewBox="0 0 60 60" width="34" height="34" style="display:block;margin:0 auto" aria-hidden="true">${fruitArt(k)}</svg>${v[0]}</button>`).join('')}</div><button class="btn" data-go>Take the plate to Noa</button>`);
  on('[data-fr]',b=>{const k=b.dataset.fr,i=on1.indexOf(k);i<0?on1.push(k):on1.splice(i,1);b.setAttribute('aria-pressed',i<0);b.style.boxShadow=i<0?'0 0 0 3px var(--gold)':'';A.tick();put('pl6t',plate6(600,640,250,on1));say('What shall I put on the plate?','I tap a thing to put it on, and again to take it off.')});
  on('[data-go]',()=>{if(!on1.length){A.no();helped('tub');return say('The plate is still empty.','Noa asked me to bring fruit.')}f(on1.join(','))})}));if(gone())return;
 on1.splice(0,on1.length,...q.split(','));o.brought=[...on1];
 const seven=on1.filter(k=>FRUIT6[k][3]),shown=[...on1],
  named=l=>{const n=l.map(k=>({apple:'an ',peach:'a ',plum:'a ',mango:'a ',banana:'a '}[k]||'')+(k===NEW6.k?NEW6.n:FRUIT6[k][0]).toLowerCase());return n.length<2?n[0]:n.slice(0,-1).join(', ')+' and '+n[n.length-1]};
 const noas=(n=1,tp='')=>{S.t=960;const[w,h]=META['noa'+n],H=500;view('nr_kit',450,pic('noa'+n,450-H*w/h/2,560,H*w/h,H)+`<path d="M-10 960H910V1370H-10z" fill="#8a6440" stroke="#3a2417" stroke-width="6"/><path d="M-10 978H910" stroke="#b98e5c" stroke-width="9"/><g id="pl6n">${plate6(450,1070,230,shown)}</g>${tp}`);lookAt(450,920,720)};
 await next(()=>noas(1));if(gone())return;
 await okay(seven.length?`Noa: “Come in! Oh, look. ${named(seven).replace(/^./,x=>x.toUpperCase())}.”`:'Noa: “Come in! That looks lovely.”','','Go in');if(gone())return;
 /* at her table: the painting of tea at Noa's, with the plate on the tray and her bowl of fresh figs beside it. Each fruit is there to tap */
 const lit=[1],spot=(i,n)=>{const c=n>8?5:4,m=Math.min(c,n-(i<c?0:c)),j=i%c,d=c>4?55:n>4?63:70;return[371+(j-(m-1)/2)*d,962+(n>4?(i<c?-26:25):-8)]},
  tabl=tap=>{S.t=960;const z=shown.length>8?55:shown.length>4?63:66;view(tnTab(),450,`<g>${plate6(371,962,142,[])}${shown.map((k,i)=>{const[x,y]=spot(i,shown.length);return`<g ${tap?`class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${FRUIT6[k][0]}"`:''}>${fruitAt(k,x,y,z)}<rect x="${x-(z>55?35:z/2)}" y="${y-(z>55?34:z/2)}" width="${z>55?70:z}" height="${z>55?68:z}" fill="transparent"/></g>`}).join('')}</g><ellipse cx="571" cy="984" rx="56" ry="21" fill="#3a2417" opacity=".3"/><ellipse cx="571" cy="976" rx="52" ry="22" fill="#dfe9ee" stroke="#4a5a7a" stroke-width="4"/>${lit[0]?`<g ${tap?'class="tp" data-g="'+NEW6.k+'" tabindex="0" role="button" aria-label="'+NEW6.n+'"':''}>${[[552,955],[590,955],[571,962]].map(([x,y])=>`<g transform="translate(${x-21} ${y-20}) scale(.7)">${NEW6.art}</g>`).join('')}<rect x="530" y="914" width="82" height="76" fill="transparent"/></g>`:''}`);lookAt(424,880,612)};
 await next(()=>tabl());if(gone())return;
 await okay('Noa: “The Torah praises the Land for seven kinds.”','“Wheat, barley, grapes, figs, pomegranates, olives and dates.”','Sit down');if(gone())return;
 await okay('Noa: “So a fruit of the seven kinds comes first. Olives, then dates, grapes, figs and pomegranates.”','Peninei Halacha, Berakhot 9:10','Look at the plate');if(gone())return;
 /* the first fruit: Ha'etz on the one that comes first, which may be Noa's figs */
 const NK=NEW6.k,PL=k=>k===NK?NEW6.n:k==='pom'?'Pomegranates':FRUIT6[k][0],there=[...shown,NK],first=SEVEN5.find(k=>there.includes(k)),
  eat=k=>{for(let i=0;i<2;i++)A.noise(1500,.1,.12,i*.18,.8);if(k===NK)lit[0]=0;else shown.splice(shown.indexOf(k),1);o.ate.push(k);tabl(1)},
  /* dates are opened too, before the bracha (Kashrut 23:13) */
  DATE=(x,a,pip)=>`<g transform="translate(${x} 205) rotate(${a})"><ellipse rx="52" ry="118" fill="#8a4f22" stroke="#3d200c" stroke-width="7"/><ellipse rx="36" ry="98" fill="#d99a55"/>${pip?'<ellipse rx="15" ry="60" fill="#a8825a" stroke="#4d3014" stroke-width="5"/><path d="M0 -46V46" stroke="#4d3014" stroke-width="4"/>':'<ellipse rx="15" ry="58" fill="#b87436"/>'}</g>`,
  dates=async()=>{const at=cut=>{easel(800,640,400,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b98552"/><rect x="200" y="30" width="400" height="350" rx="26" fill="#e2c091" stroke="#3a2417" stroke-width="5"/>${cut?DATE(330,-6,1)+DATE(470,6,0):'<g transform="translate(400 205)"><ellipse rx="56" ry="122" fill="#8a4f22" stroke="#3d200c" stroke-width="7"/><path d="M-18 -70q-14 60 0 130M16 -84q14 70 2 150" fill="none" stroke="#c08447" stroke-width="7" stroke-linecap="round"/></g>'+TP('date',280,70,240,270,'A date')}`);$$('#shul .tp circle').forEach(e=>e.remove());
     shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=$('#cap').innerText&&c.height?c.bottom+6:62,b=p&&p.height?p.top-8:vh-90,z=Math.min((vw-8)/520,(b-t)/400,1.6);$('#shul svg').style.cssText=`width:${800*z}px;height:${640*z}px;left:${(vw-800*z)/2}px;top:${(t+b)/2-205*z}px;overflow:visible`};Z=[0];shulFit()};
   at(0);await pickOne('I open the dates before I eat them, and look inside.','Peninei Halacha, Kashrut 23:13',[]);if(gone())return;A.noise(1800,.1,.12,0,.8);at(1);await okay('Only the stone. These are fine to eat.','','Go on');if(gone())return;tabl()},
  /* watermelon and banana. Noa tells me how to know, and then I choose. The second of them is covered by the first */
  ground=async k=>{const n=FRUIT6[k][0].toLowerCase();
   if(!o.ad){await okay('Noa: “Ha’etz is for fruit of a tree, and a tree’s trunk lives on from year to year.”','“If the plant dies back, or is sown every year, the bracha is Ha’adamah.” Peninei Halacha, Berakhot 8:2','I see');if(gone())return;
    await until('tub',`${FRUIT6[k][4]} Which bracha do I say?`,'',shuffle([['etz','Ha’etz'],['ad','Ha’adamah'],['cov','None, I’ve said Ha’etz']]),'ad',{etz:`Ha’etz is for fruit of a tree. ${FRUIT6[k][4]}`,cov:`The Ha’etz I said covers fruit from trees. The ${n} doesn’t come from a tree.`});if(gone())return;
    cap('');await sayIt('haadamah');if(gone())return;o.ad=1;o.adn=n}
   else o.adn='watermelon and banana';
   eat(k)},
  /* two figs, opened one at a time. I look, and then I tap where each one goes */
  look=async()=>{for(const bad of[1,0]){let cut=0,to=0;
    const at=()=>{easel(800,640,400,`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b98552"/><rect x="200" y="30" width="400" height="330" rx="26" fill="#e2c091" stroke="#3a2417" stroke-width="5"/><ellipse cx="400" cy="${cut?300:290}" rx="${to?0:cut?170:80}" ry="16" fill="#3a2417" opacity=".22"/>${to?'':cut?FIGOPEN(400,205,1.9,bad):`<g transform="translate(295 85) scale(3.5)">${NEW6.art}</g>`+TP('fig',280,70,240,240,'A fig')}${cut?[['me','My plate',215],['bin','Not for eating',585]].map(([k,n,x])=>`<ellipse cx="${x}" cy="508" rx="150" ry="54" fill="#3a2417" opacity=".25"/><ellipse cx="${x}" cy="498" rx="150" ry="54" fill="${k==='me'?'#f4efe4':'#cfd5df'}" stroke="#4a5a7a" stroke-width="5"/><text x="${x}" y="600" text-anchor="middle" font-size="34" font-weight="700" fill="#2a1c22" pointer-events="none">${n}</text>`+(k==='bin'&&(!bad||to)?FIGOPEN(x,490,.8,1):'')+(k==='me'&&to&&!bad?FIGOPEN(x,490,.8,0):'')+TP(k,x-150,430,300,140,n)).join(''):''}`);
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
 tabl(1);await tapFor('tub','Noa passes me the plate, and her bowl of figs.','',[first],Object.fromEntries([...new Set([...SEVEN5,...Object.keys(FRUIT6),NK])].map(k=>[k,SEVEN5.includes(k)?`${PL(first)} come before ${PL(k).toLowerCase()}.`:FRUIT6[k][2]?'A fruit of the seven kinds comes first.':'I like them all the same, so Ha’etz comes before Ha’adamah.'])));if(gone())return;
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
 tabl();await okay(shown.length?'Noa wraps up what’s left on the plate.':'Noa clears the plate away.','',shown.length?'Take it to shul':'Go to shul');if(gone())return;

 /* ---- 4. a tree in the shul garden. The children are planting, and I help ---- */
 const left=shown.slice(0,4);let deep=0,fill=0,wet=0,lean=24,stage='dig';
 const yard=()=>{const hx=450,hy=900,d=Math.min(deep,6),rx=110+d*10,ry=26+d*7,[w,h]=META.rb_show,H=430,
   hole=`<ellipse cx="${hx}" cy="${hy}" rx="${rx}" ry="${ry}" fill="#3b2313" stroke="#221208" stroke-width="5"/><path d="M${hx-rx} ${hy}Q${hx} ${hy+ry*2.6} ${hx+rx} ${hy}Q${hx} ${hy+ry} ${hx-rx} ${hy}z" fill="#2a180a"/>`,
   pile=d&&fill<3?`<path d="M615 ${hy+40}q${45} ${-(d*22)*(1-fill/3.4)} 110 ${-(d*18)*(1-fill/3.4)}t110 ${(d*18)*(1-fill/3.4)}z" fill="#6b4526" stroke="#2a180a" stroke-width="5"/>`:'',
   tree=stage==='dig'?sapling(280,890,0,220):stage==='shallow'?sapling(hx,hy-12,0):sapling(hx,hy+(fill<3?14:2),lean,260,fill<3),
   soil=fill?`<ellipse cx="${hx}" cy="${hy+4}" rx="${rx*[0,.55,.8,1.04][fill]}" ry="${ry*[0,.55,.8,1][fill]}" fill="#6b4526" stroke="#2a180a" stroke-width="4"/>`:'',
   spade=stage==='dig'?`<g transform="translate(${hx+rx-10} ${hy-20}) rotate(${deep%2?38:18})"><path d="M0 -210V-30" stroke="#8a5a2c" stroke-width="16" stroke-linecap="round"/><path d="M-26 -214h52" stroke="#8a5a2c" stroke-width="16" stroke-linecap="round"/><path d="M-34 -34h68l-8 58q-26 26 -52 0z" fill="#a9adb6" stroke="#44474f" stroke-width="5"/></g>`:'';
  return pile+hole+(fill?soil:'')+(wet&&fill>=3?`<ellipse cx="${hx}" cy="${hy+6}" rx="${130+wet*40}" ry="${34+wet*10}" fill="#1d1008" opacity="${(wet*.45).toFixed(2)}"/>`:'')+tree+spade+pic('rb_show',590,hy-H+70,H*w/h,H,'transform=""')+`<g>${left.length?plate6(300,1050,110,left):''}</g>`};
 const garden6=()=>{S.t=1000;easel(900,1200,450,`<rect x="-600" y="-300" width="2100" height="1800" fill="#cfe4ee"/><image href="${IMG.out}" x="-250" y="60" width="1400" height="933"/><path d="M-600 730Q450 690 1500 730V1600H-600z" fill="#7f9a4e" stroke="#3f5222" stroke-width="6"/><g id="yd6">${yard()}</g>${stage==='dig'?TP('dig',340,820,220,170,'Dig'):''}`);Z=[450,840,620];shulFit()},draw=()=>put('yd6',yard());
 await next(garden6);if(gone())return;
 await okay('The children of the shul are planting a young fig tree today. Lots of shuls and families plant something around Tu Bishvat.',left.length?'I put the rest of the plate down on the grass, for afterwards.':'The Rabbi holds out a spade to me.','Take the spade');if(gone())return;
 /* dig: as many spadefuls as I like, until I say it's deep enough */
 garden6();
 q=await kept(()=>new Promise(f=>{words('I dig a hole for the roots.','I tap to dig, and say when it’s deep enough.','<div class="list duo"><button class="btn" data-dg>Dig</button><button class="btn alt" data-en>Deep enough</button></div>');
  const dg=()=>{if(deep>=7)return say('That’s a good deep hole.','');deep++;A.noise(500,.18,.22,0,.6);draw();say(['','One spadeful.','Two.','Three. The roots won’t fit yet, I think.','Four.','Five.','Six.','Seven.'][deep],'I tap to dig, and say when it’s deep enough.')};
  on('[data-dg]',dg);$$('#shul .tp').forEach(e=>{e.onclick=dg;e.onkeydown=k=>k.key==='Enter'&&dg()});
  on('[data-en]',()=>{if(deep<4){A.no();helped('tub');stage='shallow';$$('#shul .tp').forEach(e=>e.style.display='none');const d=$('#panel .list');d.style.display='none';draw();say('I stand the tree in, and its roots stick up out of the ground.','It needs a deeper hole.');d.insertAdjacentHTML('afterend','<button class="btn" data-bk6>Lift it out and dig on</button>');return on('[data-bk6]',b=>{b.remove();d.style.display='';stage='dig';$$('#shul .tp').forEach(e=>e.style.display='');draw();say('I dig a hole for the roots.','I tap to dig, and say when it’s deep enough.')})}f('ok'+deep)})}));if(gone())return;
 deep=+q.slice(2);stage='in';garden6();
 /* set it straight: I turn it with my finger until it stands up */
 q=await kept(()=>new Promise(f=>{words('A boy holds the little tree in the hole. It’s all to one side.','I slide until it stands straight.','<input type="range" min="-30" max="30" value="24" aria-label="How the tree leans" style="width:100%;height:44px;accent-color:#ffc75e;margin:0 0 6px"><button class="btn" data-st>Hold it there</button>');
  const r=$('#panel input');r.oninput=()=>{lean=+r.value;draw();say('A boy holds the little tree in the hole.','I slide until it stands straight.')};
  on('[data-st]',()=>{if(Math.abs(lean)>9){A.no();helped('tub');return say('It’s still leaning right over.','I slide it the other way, until it stands up.')}f('l'+lean)})}));if(gone())return;
 lean=+q.slice(1);A.good(3);garden6();
 /* fill: three pushes */
 q=await kept(()=>new Promise(f=>{words('Now the soil goes back, round the roots.','I push it in with the children.','<button class="btn" data-fl>Push soil in</button>');
  on('[data-fl]',()=>{fill++;A.noise(400,.2,.2,0,.6);draw();if(fill>=3)return f('full');say('Nearly there.','Once more.')})}));if(gone())return;
 fill=3;garden6();
 /* water: hold, and let go when the ground is soaked */
 q=await kept(()=>new Promise(f=>{let dn=0,tm=0;words('The last thing is water.','I hold the button until the soil is dark, then let go.','<button class="btn" data-wt>Pour the water</button>');
  const m=run,b=$('#panel [data-wt]'),stop=()=>{clearInterval(tm);tm=0;if(!dn)return;dn=0;if(wet>=.96){A.good(4);f('wet')}else{A.no();helped('tub');say('Only the top is wet.','I hold a little longer.')}},
   go=e=>{e.preventDefault();if(tm)return;dn=1;A.pour();tm=setInterval(()=>{if(m!==run||!b.isConnected)return clearInterval(tm);wet=Math.min(1,wet+.025);draw();if(wet>=1){say('The soil is dark all round.','I let go.');clearInterval(tm)}},40)};
  b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};b.onkeyup=stop}));if(gone())return;
 wet=1;garden6();
 await okay('Rabbi: “Planting fruit trees is part of settling the Land of Israel.”','“This one is in Cape Town. When the children look at it, I hope they think of the Land.”','Look at our tree');if(gone())return;
 /* ---- what I chose, seen again ---- */
 const crooked=Math.abs(lean)>2;
 if(crooked){await okay('It still leans a little, the way I left it.','A girl finds a stick and ties the tree to it.','Thank her');if(gone())return;lean=0;garden6();put('yd6',yard()+'<path d="M488 945V720" stroke="#a5764a" stroke-width="13" stroke-linecap="round"/><path d="M448 790Q470 806 488 790" fill="none" stroke="#e8d9b0" stroke-width="8"/>')}
 else{await okay('It stands quite straight, the way I set it.','','Stand back');if(gone())return}
 if(left.length){const k=left[0];await okay(`The children have found my plate. ${named([k]).replace(/^./,x=>x.toUpperCase())} ${/s$/.test(FRUIT6[k][0])?'go':'goes'} first.`,'','Go home');if(gone())return}
 else{await okay('','','Go home');if(gone())return}
 yearEnd('Tu Bishvat',['No Tachanun: it’s the new year for trees.',`I took Noa ${o.brought.length>2?'a full plate of fruit':named(o.brought)}, and said the bracha.`,`I planted a fig tree. ${crooked?'It needed a stick to stand straight.':'It stands straight.'}`,],'Live Tu Bishvat again',()=>openYear(S.who,'tub'))})()}
