/* ===== THE HOURS BEFORE PURIM =====
   Sam: "it shouldn't be that you start purim with the TV on, it should be that you start purim in your flat and you have options about how to get ready… And you go to shul when you choose."
   It's still the Fast of Esther, so nothing is eaten here (Peninei Halacha, Zemanim 15:6: no meal before the Megillah at night).
   Each thing I do comes back later: in shul, at Noa's door or in the food box */
/* a box of pasta makes a good noise, and is food for somebody afterwards */
const PASTA='<svg viewBox="0 0 100 100"><path d="M24 10h52l4 6v72q0 4 -4 4H24q-4 0 -4 -4V16z" fill="#2f6f8f" stroke="#4a2c14" stroke-width="4" stroke-linejoin="round"/><rect x="28" y="24" width="44" height="26" rx="6" fill="#f6e7c4" stroke="#4a2c14" stroke-width="2.5"/><g fill="none" stroke="#e0a63c" stroke-width="7" stroke-linecap="round"><path d="M34 64q8 -8 14 0"/><path d="M54 62q8 8 14 0"/><path d="M38 80q8 -8 14 0"/><path d="M58 78q6 6 10 0"/></g><path d="M36 37h28" stroke="#b8683a" stroke-width="5" stroke-linecap="round"/></svg>';
function shakeIt(pasta){for(let q=0;q<11;q++)if(pasta){A.noise(3400,.07,.2,q*.09,1.4);A.noise(2300,.05,.16,q*.09+.04,2)}else A.noise(1700,.05,.28,q*.085,3)}
/* small things, drawn: each stands on its own lower edge, at (x, y), w wide. INK is the game's outline */
const PINK='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',
 shade=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.13}" fill="#3a2417" opacity=".28"/>`,
 svgAt=(s,x,y,w,h)=>s.replace('<svg ',`<svg x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" `).replace(/<circle ([^>]*)r="([\d.]+)"/g,'<ellipse $1rx="$2" ry="$2"'),
 crownAt=(x,y,z=1)=>`<g transform="translate(${x} ${y-13*z}) scale(${z})">${CROWN.replace(/<circle ([^>]*)r="([\d.]+)"/g,'<ellipse $1rx="$2" ry="$2"')}</g>`,
 megBook=(x,y,w=84)=>`<g transform="translate(${x-w/2} ${y-w*1.25}) scale(${w/84})"><path d="M6 4H76q5 0 5 5V96q0 5 -5 5H6z" fill="#f6e7c4" ${PINK}/><path d="M4 2H70q5 0 5 5V90q0 5 -5 5H4z" fill="#7a2f4a" ${PINK}/><path d="M14 2V95" stroke="#4c1c2e" stroke-width="3"/><rect x="21" y="14" width="46" height="66" rx="4" fill="none" stroke="#e9bf55" stroke-width="2.5"/><text x="44" y="42" text-anchor="middle" font-size="19" font-weight="700" fill="#f4d98a" font-family="Frank Ruhl Libre,serif">מגילת</text><text x="44" y="64" text-anchor="middle" font-size="19" font-weight="700" fill="#f4d98a" font-family="Frank Ruhl Libre,serif">אסתר</text></g>`,
 toteBag=(x,y,inn='')=>shade(x,y-3,92)+`<path d="M${x-46} ${y-120}q-4 -66 46 -66t46 66" fill="none" stroke="#3a2417" stroke-width="15"/><path d="M${x-46} ${y-120}q-4 -66 46 -66t46 66" fill="none" stroke="#5b86b5" stroke-width="8"/><path d="M${x-84} ${y-126}H${x+84}V${y-96}H${x-84}z" fill="#39557a" ${PINK}/>${inn}<path d="M${x-88} ${y-112}H${x+88}L${x+80} ${y}H${x-80}z" fill="#5b86b5" ${PINK}/><path d="M${x-74} ${y-98}H${x+74}" stroke="#39557a" stroke-width="3" stroke-dasharray="9 7"/>`,
 NEAR8=6,/* pixels to a centimetre on the near table: a basket of 45 is 270 tall */
 /* my room, and the near edge of the table I stand behind */
 puRoom=(P,inn='')=>{const n=S.who+'_stand',H=tallAt('living',n,660,660,1);return roomPic('living','')+whoAt('living',n+(F().out||''),660,660)+(P.crown?`<g transform="rotate(3 662 ${690-H})">${crownAt(662,690-H,.74)}</g>`:'')
  +`<path d="M-2000 642H3200V2600H-2000z" fill="#b98552" ${PINK}/><path d="M-2000 700H3200M-2000 780H3200M-2000 875H3200" stroke="#9a6a3c" stroke-width="3"/><path d="M-2000 952H3200V986H-2000z" fill="#8a5a30" ${PINK}/><path d="M-2000 988H3200V2600H-2000z" fill="#5a3a22"/>${[[440,1130],[880,1130]].map(([x,y])=>`<path d="M${x-26} 988H${x+26}L${x+18} 1500H${x-18}z" fill="#7a5230" ${PINK}/>`).join('')}`+inn};
/* what I take with me. The value is what I have, and what I do next: "crown,pasta,book,snack|go" */
async function beforePurim(gone){const P=S.pu={book:'shul'};let c='It’s five o’clock on the Fast of Esther.',s='Purim starts tonight. What do I take to shul?',seen=0;S.t=1020;
 const inBag=()=>(P.book==='mine'?megBook(615,805,62):'')+(P.pasta?svgAt(PASTA,668,812,74,86):'')+`<g data-cm="${NEAR8}">${(P.grag?nearAt(NEAR8,'o_gragger',668,832):'')+(P.snack?nearAt(NEAR8,'ap0',712,838):'')}</g>`;
 for(;;){const v=await byHand({W:1200,H:1100,box:[352,240,620,710],bg:'#5a3a22',back:()=>puRoom(P),say:c,sub:s,
   things:()=>[seen?0:{k:'tv',x:796,y:390,w:172,h:106,name:sold('tv')?'My phone, with the puppet show':'The television',art:sold('tv')?phoneTvPd():'',tap:ui=>ui.done(pack('tv'))},
     P.crown?0:{k:'crown',x:366,y:652,w:110,h:106,dot:0,name:'My crown',art:shade(421,750,48)+crownAt(421,752,1.1)},
     P.book==='mine'?0:{k:'book',x:478,y:652,w:100,h:112,dot:0,name:'My Megillah',art:shade(528,756,44)+megBook(528,758,78)},
     P.grag?0:{k:'grag',x:588,y:652,w:114,h:112,dot:0,name:'My gragger',art:`<g data-cm="${NEAR8}">${nearAt(NEAR8,'o_gragger',645,758)}</g>`},
     P.pasta?0:{k:'pasta',x:710,y:652,w:100,h:112,dot:0,name:'A box of pasta, to give away tomorrow',art:shade(760,756,42)+svgAt(PASTA,760,758,96,104)},
     P.snack?0:{k:'snack',x:822,y:652,w:140,h:112,dot:0,name:'An apple and some biscuits',art:`<g data-cm="${NEAR8}">${nearAt(NEAR8,'ru0',894,762)+nearAt(NEAR8,'ap0',852,772)}</g>`},
     {k:'bag',x:0,y:0,w:0,h:0,still:1,dot:0,name:'My bag',art:toteBag(660,934,inBag()),tap:()=>{}}].filter(Boolean),
   places:k=>k==='crown'?{me:[570,270,180,370,'Me']}:k==='snack'?{bag:[560,764,200,176,'My bag'],me:[570,270,180,370,'Me, to eat it now']}:{bag:[560,764,200,176,'My bag']},
   drop:(k,to,ui)=>{if(k==='crown'){P.crown=1;A.good(3);ui.say('');return true}
    if(k==='snack'&&to==='me'){helped('purim');ui.say('The fast ends when it’s dark, and the Megillah comes before supper.','',1);return false}
    if(k==='snack'){P.snack=1;ui.say('They’re in my bag, for after the Megillah.');return true}
    if(k==='book'){P.book='mine';ui.say('There are copies in shul too. I like to follow in my own.');return true}
    P.pasta=k==='pasta'?1:0;P.grag=k==='grag'?1:0;shakeIt(P.pasta);ui.say(P.pasta?'That’s loud enough.':'It still works.','For when I hear Haman’s name.');return true},
   bar:()=>['Go to shul',ui=>ui.done(pack('go'))]});if(gone())return P;
  const[l,to]=v.split('|'),has=k=>l.split(',').includes(k)?1:0;P.crown=has('crown');P.snack=has('snack');P.pasta=has('pasta');P.grag=has('grag');P.book=has('book')?'mine':'shul';
  if(to==='go')return P;seen=1;S.t+=20;
  await onTelevision('There’s a puppet show for Purim.',estherShow,'Not now',gone,'');if(gone())return P;c=S.tv?'Now I know how the story starts.':'Maybe another time.';s=''}
 function pack(to){return['crown','snack','pasta','grag'].filter(k=>P[k]).concat(P.book==='mine'?['book']:[]).join(',')+'|'+to}}

/* ===== THE MORNING OF PURIM, AT MY TABLE =====
   Peninei Halacha, Zemanim 16:4 and 16:5: two different foods, ready to eat, each enough to put before a guest (so apples, and not one apple), and not clothes.
   Zemanim 16:2 and the chapter's own source, Orach Chaim 694:1: a gift to each of two people, on Purim itself */
const basketP=(x,y,z,inn='',bow)=>`<g transform="translate(${x} ${y}) scale(${z})">${shade(0,-4,160)}<path d="M-120 -120Q-120 -330 0 -330T120 -120" fill="none" stroke="#3a2417" stroke-width="24"/><path d="M-120 -120Q-120 -330 0 -330T120 -120" fill="none" stroke="#c99358" stroke-width="15"/><path d="M-148 -140H148L140 -100H-140z" fill="#8a5a30" ${PINK}/>${inn}<path d="M-152 -122H152L122 -6Q0 14 -122 -6z" fill="#c99358" ${PINK}/><path d="M-144 -86H144M-134 -46H134M-90 -120l14 120M-30 -120l5 126M30 -120l-5 126M90 -120l-14 120" stroke="#8a5a30" stroke-width="4" fill="none"/>${bow?'<path d="M0 -322q-60 -44 -66 0t66 0q60 -44 66 0t-66 0l-26 62M0 -322l26 62" fill="#b4303c" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"/>':''}</g>`,
 envP=(x,y,w,n=0,t='')=>{const h=w*.62;return`<g transform="translate(${x-w/2} ${y-h})">${[...Array(n)].map((_,i)=>`<g transform="translate(${w*.14+i*w*.05} ${-h*.3-i*7})">${noteP(w*.62)}</g>`).join('')}<rect width="${w}" height="${h}" rx="6" fill="#fdf7e8" ${PINK}/><path d="M2 3L${w/2} ${h*.5}L${w-2} 3" fill="none" ${PINK}/>${t?`<text x="${w/2}" y="${h*.86}" text-anchor="middle" font-size="${w*.125}" font-weight="700" fill="#33261a">${t}</text>`:''}</g>`},
 noteP=w=>`<rect width="${w}" height="${w*.48}" rx="5" fill="#8fb98a" stroke="#3a2417" stroke-width="3"/><rect x="${w*.06}" y="${w*.06}" width="${w*.88}" height="${w*.36}" rx="4" fill="none" stroke="#4f7a4c" stroke-width="2.5"/><ellipse cx="${w*.5}" cy="${w*.24}" rx="${w*.12}" ry="${w*.12}" fill="#dfeed8" stroke="#4f7a4c" stroke-width="2.5"/>`,
 FOOD8={ham:['Hamantaschen',(x,y,w)=>svgAt(HAMAN,x-w*.24,y-w*.06,w*.62,w*.56)+svgAt(HAMAN,x+w*.22,y,w*.62,w*.56)],apple:['Apples',(x,y,w)=>pic('fu_apple',x-w*.5,y-w*.8,w,w*.8)],yo:['Yoghurt',(x,y,w)=>pic('yo0',x-w*.55,y-w*.75,w*1.1,w*.75)],spud:['Raw potatoes',(x,y,w)=>svgAt(SPUD,x,y,w,w*.9)],toast:['Toast',(x,y,w)=>pic('o_toast',x-w*.45,y-w*.78,w*.9,w*.784)],scarf:['A scarf',(x,y,w)=>pic('o_scarf',x-w*.35,y-w,w*.7,w)]};
/* what is in the basket shows over its edge */
const inBasket=l=>'<g data-cm="7.33">'+l.map((k,i)=>(k==='apple'?(x,y,w)=>[-.24,.24].map(d=>pic('fu_apple',x+w*d-w*.29,y-w*.05-w*.46+Math.abs(d-.24)*w*.1,w*.58,w*.463)).join(''):FOOD8[k][1])((i-(l.length-1)/2)*(l.length>3?56:84),-92-(i%2)*16,l.length>3?92:108)).join('')+'</g>';
async function packBasket(){const got=[],K=Object.keys(FOOD8),at=k=>{const i=K.indexOf(k);return[112+(i%2)*196,180+(i>>1)*212]};
 const v=await byHand({W:800,H:700,box:[8,20,784,640],bg:'#b98552',back:()=>wood7(-200)+cloth8(668),say:'A basket for Noa. What shall I put in it?',
  things:()=>[...K.filter(k=>!got.includes(k)).map(k=>{const[x,y]=at(k);return{k,x:x-96,y:y-160,w:192,h:204,dot:0,name:FOOD8[k][0],art:shade(x,y-3,72)+FOOD8[k][1](x,y,150)+tag7(x,y+30,FOOD8[k][0],28)}}),
   {k:'bsk',x:0,y:0,w:0,h:0,still:1,dot:0,name:'The basket',art:basketP(596,590,1.15,inBasket(got)),tap:()=>{}},
   ...got.map((k,i)=>({k,x:596+((i-(got.length-1)/2)*(got.length>3?56:84)-42)*1.15,y:375,w:97,h:112,dot:0,name:FOOD8[k][0]+', in the basket',art:''}))],
  places:k=>got.includes(k)?{out:[10,20,390,640,'Back on the table']}:{bsk:[412,200,370,400,'The basket']},
  drop:(k,to,ui)=>{if(to==='out'){got.splice(got.indexOf(k),1);ui.say('');return true}
   if(k==='spud'||k==='scarf'){helped('purim');ui.say(k==='spud'?'Noa would have to cook the potatoes. I send food that’s ready to eat.':'I could give Noa the scarf another time. Today I send food she can eat straight away.','',1);return false}
   got.push(k);ui.say('');return true},
  bar:()=>got.length?['Tie the ribbon',ui=>{if(got.length<2){helped('purim');return ui.say('I need at least two kinds of food.','',1)}A.good(3);ui.done(got.join(','))}]:null});
 return String(v).split(',')}
async function fillEnvelopes(){const in2={a:[],b:[]},N=['n1','n2','n3'];
 return byHand({W:800,H:680,box:[10,42,780,590],bg:'#b98552',back:()=>wood7(-200)+cloth8(650)+`<path d="M30 56H230V316H30z" fill="#9a6a3c" ${PINK}/><path d="M50 76H210V296H50z" fill="#c39a63" ${PINK}/><ellipse cx="130" cy="175" rx="13" ry="13" fill="#e9bf55" ${PINK}/><rect x="54" y="216" width="152" height="58" rx="8" fill="#fdf7e8" ${PINK}/><text x="130" y="255" text-anchor="middle" font-size="28" font-weight="700" fill="#33261a">Next week</text>`,
  say:'Gifts for people who are poor. The shul takes them round for me today.',sub:'Each note is enough for a meal.',
  things:()=>[...['a','b'].map((e,i)=>({k:'env'+e,x:0,y:0,w:0,h:0,still:1,dot:0,name:'An envelope',tap:()=>{},art:shade(215+i*370,612,130)+envP(215+i*370,615,300,in2[e].length,i?'For a second':'For one person')})),
   ...N.map((k,i)=>{const e=['a','b'].find(e=>in2[e].includes(k));if(e){const j=in2[e].indexOf(k);return{k,x:215+(e==='b'?370:0)-110+j*15,y:342-j*7,w:200,h:92,dot:0,name:'A note, in the envelope',art:''}}return{k,x:400,y:54+i*96,w:230,h:94,dot:0,name:'A note',art:`<g transform="translate(425 ${58+i*96})">${noteP(182)}</g>`}})],
  places:k=>{const o={a:[60,345,310,275,'The envelope for one person'],b:[430,345,310,275,'The envelope for a second person'],later:[30,56,200,260,'My drawer, for next week']},e=['a','b'].find(e=>in2[e].includes(k));if(e)delete o[e];return o},
  drop:(k,to,ui)=>{if(to==='later'){helped('purim');ui.say('I give on Purim itself, so that they can celebrate today too.','',1);return false}for(const e in in2)in2[e]=in2[e].filter(q=>q!==k);in2[to].push(k);ui.say('');return true},
  bar:()=>in2.a.length+in2.b.length?['Close the envelopes',ui=>{if(!in2.a.length||!in2.b.length){helped('purim');return ui.say('Today I give to at least two people.','',1)}A.good(4);ui.done('two')}]:null})}
/* home after the first reading: what I used tonight, and where it goes. By day we read it all again */
async function putAway(P){const own=P.book==='mine',n=own?'My Megillah':P.pasta?'My box of pasta':'My gragger',it=(x,y)=>own?megBook(x,y,130):P.pasta?svgAt(PASTA,x,y,150,160):pic('o_gragger',x-80,y-150,160,150);
 return byHand({W:800,H:880,box:[20,30,760,830],bg:'#cdbb9c',back:()=>`<path d="M-2000 620H3000V3000H-2000z" fill="#b98552" ${PINK}/><path d="M-2000 690H3000M-2000 790H3000" stroke="#9a6a3c" stroke-width="3"/><path d="M-2000 850H3000V3000H-2000z" fill="#8a5a30" ${PINK}/><path d="M462 452H718V470H462z" fill="#8a5a30" ${PINK}/>`+`<path d="M60 60H390V470H60z" fill="#7a5230" ${PINK}/><path d="M78 78H372V246H78zM78 266H372V452H78z" fill="#4e331e" ${PINK}/>${[0,1,2,3,4].map(i=>`<rect x="${92+i*44}" y="${104+(i%2)*14}" width="38" height="${142-(i%2)*14}" fill="${['#5b86b5','#8a5a78','#6f9a3f','#c98a3c','#7a2f4a'][i]}" ${PINK}/>`).join('')}<rect x="92" y="470" width="266" height="58" rx="10" fill="#fdf7e8" ${PINK}/><text x="225" y="510" text-anchor="middle" font-size="31" font-weight="700" fill="#33261a">For next year</text>`+toteBag(590,455)+`<rect x="470" y="470" width="240" height="58" rx="10" fill="#fdf7e8" ${PINK}/><text x="590" y="510" text-anchor="middle" font-size="31" font-weight="700" fill="#33261a">For tomorrow</text><rect x="-2000" y="-2000" width="5000" height="5000" fill="#0c1545" opacity=".16" pointer-events="none"/>`,
  say:`I’m home. That was the whole story. Where does ${own?'my Megillah':P.pasta?'my box of pasta':'my gragger'} go now?`,
  things:()=>[{k:'it',x:300,y:600,w:200,h:220,dot:0,name:n,art:shade(400,796,78)+it(400,800)}],places:()=>({shelf:[60,60,330,470,'On the shelf, for next year'],bag:[470,250,240,280,'In my bag, for tomorrow']}),
  drop:(k,to,ui)=>{if(to==='shelf'){helped('purim');ui.say('Not yet. I hear it at night, and again by day.','',1);return false}A.good(3);ui.done('bag');return true}})}
