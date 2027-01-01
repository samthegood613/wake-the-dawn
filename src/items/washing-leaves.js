/* ===== AN OMELETTE AND A SALAD: looking at eggs and leaves, and feeding Pretzel first =====
   Sam, 31 December 2026: eggs and vegetables are checked as part of cooking something, and "feeding the pet": I feed my animals before I eat.
   Sam's book: "We break each egg into a glass and check it for blood spots", and "We check leafy vegetables, and some fruit, for insects."
   Peninei Halacha, Kashrut. 24:2 the custom is to throw the whole egg out when blood is found in it; a brown spot isn't blood (note 2).
   24:3 each egg is opened into a separate dish, so that one with blood in it is thrown out and not all of them. Eggs that were never fertilised needn't strictly be checked.
   23:8 the middle way with leaves: take them apart, soak them about four minutes in water with something that loosens the insects, and rinse them under running water.
   23:10 by the basic law a good wash and an ordinary look are enough. Looking at each leaf against the light is Sam's way, and more than 23:10 asks.
   15:4 and Berakhot 40a: a person feeds his animals before he eats, from Devarim 11:15, where the grass for the cattle comes before "you will eat". A dog that could find
   food outside is fed first as a good practice; one that depends on me is fed first by rule.
   Nobody in the game keeps an animal. Pretzel, the old dog of the painting for the park, is a neighbour's, and he is with me for the night.
   This file's name comes after two-doors.js, because its row goes into that file's list. The counter's things are drawn; the kitchen, the dog and the dishes are painted */
YEAR.check={n:'An omelette and a salad',s:'Looking at eggs and leaves before I cook',b:'Peninei Halacha',src:'Kashrut 23 and 24',c:'#5f8a4a',own:1,p:[],go:()=>checkSupper()};
DAILY[0][1].push(['check','An omelette and a salad','Looking at eggs and leaves, and who eats first','ml_salad','hk',w=>openYear(w,'check')]);
const LEAF8=(w=1)=>`<path d="M0 0Q-26 -60 -96 -96Q-150 -150 -128 -214Q-150 -270 -96 -318Q-60 -372 0 -366Q62 -374 98 -318Q150 -268 126 -212Q152 -148 94 -94Q26 -60 0 0Z" fill="#9fcf63" ${w?INK7:INK7s}/><path d="M-96 -96q-22 -34 4 -60t-10 -60M94 -94q24 -36 -4 -64t12 -58M-96 -318q34 8 48 -18M98 -318q-34 10 -50 -16" fill="none" stroke="#6ea03c" stroke-width="5" stroke-linecap="round"/><path d="M0 4L0 -330" stroke="#e4f3c4" stroke-width="15" stroke-linecap="round"/><path d="M0 -70Q-40 -96 -74 -150M0 -70Q40 -96 74 -150M0 -150Q-40 -180 -76 -236M0 -150Q40 -180 74 -236M0 -230Q-30 -256 -50 -304M0 -230Q30 -256 52 -304" fill="none" stroke="#d3ea9f" stroke-width="6" stroke-linecap="round"/>`,
 EGG8=(x,y,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="27" ry="35" transform="rotate(${r} ${x} ${y})" fill="#e3b98f" ${INK7s}/><ellipse cx="${x-9}" cy="${y-13}" rx="7" ry="10" fill="#fff" opacity=".45"/>`,
 PAN8=(x,y,full)=>`<g transform="translate(${x} ${y})"><path d="M118 -34L292 -74L298 -52L126 -12Z" fill="#33363f" ${INK7}/><path d="M-140 -44Q-132 20 -84 24H84Q132 20 140 -44Z" fill="#4a4e59" ${INK7}/><ellipse cy="-44" rx="140" ry="42" fill="#5c616e" ${INK7}/><ellipse cy="-40" rx="116" ry="31" fill="#3c404a"/>${full?'<path d="M-98 -42Q-88 -70 -30 -66Q20 -76 70 -62Q108 -52 94 -32Q60 -12 0 -16Q-76 -14 -98 -42Z" fill="#f6cf58" stroke="#b9822f" stroke-width="4"/><path d="M-60 -46q30 -10 52 2M10 -36q30 -8 54 2" fill="none" stroke="#d99f3a" stroke-width="5" stroke-linecap="round"/>':''}</g>`,
 VIN8='<path d="M-15 -150H15V-122Q38 -106 38 -78V-8Q38 0 30 0H-30Q-38 0 -38 -8V-78Q-38 -106 -15 -122Z" fill="#dfeee2" stroke="#3a2417" stroke-width="3"/><path d="M-34 -70H34V-8Q34 -4 30 -4H-30Q-34 -4 -34 -8Z" fill="#e9dca0" opacity=".9"/><path d="M-17 -168H17V-146H-17Z" fill="#8f5a34" stroke="#3a2417" stroke-width="3"/><path d="M-37 -66H37V-28H-37Z" fill="#fff6e2" stroke="#3a2417" stroke-width="2"/><text y="-40" text-anchor="middle" font-size="17" font-weight="700" fill="#2a1c22">Vinegar</text>',
 OM8=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150" width="660" height="300"><ellipse cx="165" cy="92" rx="160" ry="54" fill="#f7f3e8" stroke="#3a2417" stroke-width="4"/><ellipse cx="165" cy="86" rx="112" ry="34" fill="none" stroke="#b9ad98" stroke-width="3"/><path d="M62 88Q60 40 130 34Q210 20 262 62Q282 88 244 102Q160 122 92 108Q64 104 62 88Z" fill="#f6cf58" stroke="#8f6020" stroke-width="4"/><path d="M70 92Q140 74 262 76" fill="none" stroke="#c98f35" stroke-width="5" stroke-linecap="round"/><path d="M110 58q28 -12 58 -8M190 54q22 2 36 12" fill="none" stroke="#dba53f" stroke-width="6" stroke-linecap="round"/><g fill="#5f8a3c"><circle cx="128" cy="64" r="4"/><circle cx="176" cy="62" r="4"/><circle cx="214" cy="70" r="4"/><circle cx="152" cy="96" r="4"/></g></svg>`;
IMG.om8='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(OM8);META.om8=[330,150];MFOOD.omel=['om8',200,'The omelette','shehakol'];

function checkSupper(){const my=++run,gone=()=>my!==run;(async()=>{const W=S.who==='w',K='check',oops=()=>{A.no();helped(K);wrongCap()};let q,c,s;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  /* our counter, with the painted tap and window behind it */
  back=x=>box7(800,920,`<rect x="-900" y="-900" width="2600" height="1400" fill="#d9c3a0"/><image href="${IMG.view}" x="189" y="-242" width="770" height="513" preserveAspectRatio="none"/><image href="${IMG.kit}" x="-100" y="-480" width="1620" height="1080"/>`+wood7(300)+`<path d="M-2000 300H2800" ${INK7}/>`+x,[0,30,800,890]),
  tapT=()=>thing7('tap','The tap',650,56,146,150,dot7(723,178)),
  bin=`<ellipse cx="682" cy="604" rx="86" ry="12" fill="#3a2010" opacity=".3"/><path d="M606 430H758L744 604H620Z" fill="#7d8a80" ${INK7}/><path d="M648 462V580M682 462V580M716 462V580" stroke="#5b665e" stroke-width="5"/><path d="M596 430Q682 396 768 430Q682 462 596 430Z" fill="#3c453f" ${INK7}/>${tag7(682,532,'Peelings',24)}`,
  book=`<ellipse cx="670" cy="862" rx="92" ry="10" fill="#3a2010" opacity=".3"/><g transform="translate(670 782) rotate(-4)"><path d="M-82 -72H74V72H-82Z" fill="#3f6b4c" ${INK7}/><path d="M74 -72L86 -62V80L74 72ZM-82 72L-70 82H86L74 72Z" fill="#f3ead2" ${INK7s}/><path d="M-70 -60H62V60H-70Z" fill="none" stroke="#d9b35a" stroke-width="3"/><text y="-6" x="-4" text-anchor="middle" font-size="27" font-weight="700" fill="#f3e3b3">Kashrut</text><path d="M-40 14H32" stroke="#d9b35a" stroke-width="3"/></g>`;

 /* ================= 1. the eggs, one at a time, in a glass ================= */
 const EGGS=[0,1,0];/* 1: this one has a spot of blood */
 let n=0,held=0,inG=0,dirty=0,bowl=0,read=0;
 const glass=()=>{const k=1.9,x=400-186*k,y=600-219*k;/* the painted glass stands on the counter at 400,600 */
   return`<ellipse cx="400" cy="596" rx="112" ry="13" fill="#3a2010" opacity=".28"/><g pointer-events="none">${pic('gl0',x,y,420*k,256*k)}</g>${inG?`<g><path d="M302 500Q400 470 498 500L488 560Q400 596 312 560Z" fill="#fdf6dc" opacity=".82"/><ellipse cx="400" cy="523" rx="62" ry="32" fill="#f4b43a" stroke="#c67f1e" stroke-width="4"/><ellipse cx="378" cy="512" rx="17" ry="8" fill="#ffe29a" opacity=".9"/>${EGGS[n]?'<ellipse cx="424" cy="527" rx="15" ry="11" fill="#b3201f" stroke="#7d1010" stroke-width="3"/>':''}</g>`:dirty?'<path d="M316 556Q400 578 484 556" fill="none" stroke="#fdf6dc" stroke-width="10" opacity=".8"/><ellipse cx="420" cy="562" rx="10" ry="6" fill="#b3201f"/>':''}`},
  eggs=()=>back(tapT()+thing7('bowl','The bowl',16,392,252,216,prop7('k_bowl',142,600,238)+(bowl?`<path d="M72 536Q142 508 212 536Q204 578 142 582Q80 578 72 536Z" fill="#f9e7b4" opacity=".92"/>${[[116,548],[168,546]].slice(0,bowl).map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="28" ry="15" fill="#f4b43a" stroke="#c67f1e" stroke-width="3"/>`).join('')}`:''))
   +thing7('glass','The glass',284,232,232,372,glass())+thing7('bin','The bin',594,392,178,216,bin)
   +(n+inG+held<3?thing7('egg','The eggs',40,700,330,170,`<ellipse cx="205" cy="862" rx="160" ry="12" fill="#3a2010" opacity=".3"/><path d="M52 790H358L342 862H68Z" fill="#b9b2a4" ${INK7}/>${[0,1,2].map(i=>i>=n+inG+held?EGG8(110+i*95,782,i*4-4):`<ellipse cx="${110+i*95}" cy="792" rx="30" ry="10" fill="#7f786b"/>`).join('')}<path d="M52 792H358L354 820H56Z" fill="#cbc4b5" ${INK7s}/>`):'')
   +(held?EGG8(400,196,62):'')
   +thing7('book','My book on kashrut',580,700,200,180,book)),
  learn=async()=>{A.page();await pages7('#5f8a4a',[{b:'Peninei Halacha, Kashrut 24:2 and 24:3',h:'Eggs',t:'<p>We don’t eat blood. When there’s blood in an egg, the custom is to throw the whole egg away.</p><p>So I break each egg into a glass and look at it, before it joins the others.</p><p>Blood is red. A brown spot isn’t blood.</p>'},
    {b:'Peninei Halacha, Kashrut 23:8',h:'Leaves',t:'<p>Insects aren’t kosher, and they sit deep between the leaves of a lettuce.</p><p><b>1.</b> I take the leaves apart.</p><p><b>2.</b> I soak them for about four minutes, in water with vinegar.</p><p><b>3.</b> I rinse them under the tap.</p><p><b>4.</b> I look at them against the light.</p>'}],'Start cooking')};
 S.t=1035;S.L=S.Ls=1;NO=0;
 await next(eggs);if(gone())return;
 await tap7(K,'Supper is an omelette and a salad.','My book says what to look for.',['book'],{x:'First I read what to look for.'});if(gone())return;await learn();if(gone())return;
 c='I need an egg.';s='';
 while(n<3){eggs();q=await pickOne(c,s,[]);if(gone())return;s='';
  if(q==='book'){await learn();if(gone())return;continue}
  if(dirty){if(q==='tap'){A.water();dirty=0;A.good(1);c='The glass is clean. The next egg.'}else{oops();c='There’s still blood in the glass. First I rinse it under the tap.'}continue}
  if(!inG){if(!held){if(q==='egg'){A.tick();held=1;c='Where do I break it?'}else{oops();c='First I need an egg.'}continue}
   if(q==='glass'){A.click();held=0;inG=1;c='I look for blood.';s='Then it goes in the bowl, or in the bin.'}
   else if(q!=='egg'){oops();c=q==='bowl'?'Into the glass first. If there’s blood in it, I throw away one egg and not all of them.':'First into the glass, where I can look at it.'}continue}
  if(q==='bowl'){if(EGGS[n]){oops();c='There’s a spot of blood in this egg. It doesn’t go in with the others.';continue}A.water();inG=0;n++;bowl++;A.good(1);c=n<3?'No blood. The next egg.':'';}
  else if(q==='bin'){if(!EGGS[n]){oops();c='There’s no blood in this one. I can eat it.';continue}A.water();inG=0;n++;dirty=1;A.good(1);c='The whole egg goes in the bin.';s='The glass needs rinsing.'}
  else{oops();c=q==='egg'?'One at a time. This one is still in the glass.':'The egg is still in the glass. Is there blood in it?'}}
 eggs();await okay('Two good eggs, and no blood.','','Now the salad');if(gone())return;

 /* ================= 2. the leaves: apart, soaked, rinsed ================= */
 let L=0;/* 0 whole, 1 apart, 2 vinegar in, 3 soaking, 4 rinsed */
 const head=`<ellipse cx="160" cy="600" rx="120" ry="14" fill="#3a2010" opacity=".28"/><g transform="translate(160 604) scale(.84 .95)">${[[-58,-44,.48],[58,44,.48],[-30,-20,.54],[30,20,.54],[0,0,.56]].map(([x,r,k])=>`<g transform="translate(${x*.5} 0) rotate(${r}) scale(${k})">${LEAF8(1)}</g>`).join('')}</g>`,
  apart=`<ellipse cx="160" cy="602" rx="130" ry="14" fill="#3a2010" opacity=".28"/>${[[112,566,-58],[226,572,52],[150,596,-16],[190,604,26],[126,606,-44]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(.36)">${LEAF8(1)}</g>`).join('')}`,
  tub=`<ellipse cx="420" cy="860" rx="170" ry="16" fill="#3a2010" opacity=".3"/><path d="M250 690Q262 850 330 858H510Q578 850 590 690Z" fill="#cfd9e0" ${INK7}/><ellipse cx="420" cy="692" rx="170" ry="44" fill="#e9eff2" ${INK7}/><ellipse cx="420" cy="700" rx="148" ry="33" fill="#9fcbe0"/>`,
  leaves=()=>back(tapT()+(L<3?thing7('head',L?'The leaves':'The lettuce',20,370,280,246,L?apart:head):'')
   +thing7('tub','The basin of water',240,636,360,236,tub+(L===3?`<clipPath id="tb8"><path d="M276 400H564V700Q420 760 276 700Z"/></clipPath><g clip-path="url(#tb8)">${[[350,720,-50],[420,736,0],[492,720,48]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(.3)">${LEAF8(1)}</g>`).join('')}</g>`:'')+(L>1&&L<4?'<path d="M320 706q20 -10 40 0t40 0M440 714q20 -10 40 0" fill="none" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/>':''))
   +(L<4?thing7('vin','The vinegar',630,440,136,180,`<ellipse cx="698" cy="612" rx="44" ry="8" fill="#3a2010" opacity=".3"/><g transform="translate(698 612)">${VIN8}</g>`):'')
   +thing7('dish','The salad bowl',330,420,230,170,`<ellipse cx="445" cy="574" rx="92" ry="12" fill="#3a2010" opacity=".28"/><path d="M344 480Q356 574 404 578H486Q534 574 546 480Z" fill="#efe3cd" ${INK7}/><ellipse cx="445" cy="482" rx="101" ry="26" fill="#d9c7a6" ${INK7}/>`));
 await next(leaves);if(gone())return;
 await tap7(K,'A lettuce.','What do I do first?',['head'],{tub:'First I take the leaves apart, so that the water reaches every fold.',tap:'First I take the leaves apart, so that the water reaches every fold.',vin:'First I take the leaves apart, so that the water reaches every fold.',dish:'Not yet. First I take the leaves apart.'});if(gone())return;A.cloth();L=1;leaves();
 await tap7(K,'The leaves are apart, and there’s water in the basin.','What goes in the water?',['vin'],{head:'The vinegar first. It loosens what is holding on to the leaves.',tap:'There’s enough water. It needs something to loosen the insects.',dish:'They haven’t been washed.',tub:'It needs something to loosen the insects.'});if(gone())return;A.water();L=2;leaves();
 await tap7(K,'Vinegar loosens what is holding on.','Now the leaves.',['head'],{x:'Now I put the leaves in the water.'});if(gone())return;A.water();L=3;leaves();
 S.t+=4;$('#clk').textContent=clock();
 await tap7(K,'Four minutes in the water.','What next?',['tap'],{dish:'First I rinse them, so that the water carries the insects away.',vin:'There’s enough vinegar. Now I rinse them.',tub:'The four minutes are over. Now I rinse them.'});if(gone())return;A.water();
 $('#shul [data-g=tap]').insertAdjacentHTML('beforeend','<path class="mawt" d="M723 176V300" stroke="#a9d3e6" stroke-width="16" stroke-linecap="round" pointer-events="none"/>');cap('I rinse every leaf under running water.');await wait(rewinding()?0:1500);if(gone())return;

 /* ================= 3. each leaf against the light ================= */
 const BUG=[0,1,0];let i=0,off=0;
 const light=()=>box7(800,920,`<rect x="-2000" y="-2000" width="4800" height="5000" fill="#ecdcc0"/><path d="M110 -20H690V600H110Z" fill="#dff0f6" ${INK7}/><clipPath id="wn8"><path d="M130 0H670V580H130Z"/></clipPath><g clip-path="url(#wn8)"><image href="${IMG.view}" x="-20" y="0" width="870" height="580" preserveAspectRatio="none"/><rect x="130" y="0" width="540" height="580" fill="#fffbe6" opacity=".45"/></g><path d="M400 0V580M130 290H670" stroke="#b98957" stroke-width="18"/><path d="M110 -20H690V600H110Z" fill="none" stroke="#b98957" stroke-width="26"/><path d="M84 600H716V632H84Z" fill="#c99a68" ${INK7}/>`+wood7(700)
   +`<g transform="translate(400 604) scale(1.42)"><circle cy="-190" r="210" fill="#fffbe0" opacity=".3"/><g opacity=".95">${LEAF8(1)}</g></g>`
   +(BUG[i]&&!off?thing7('bug','Something on the leaf',398,290,120,120,`<g transform="translate(458 350) rotate(24)"><path d="M-12 -11l-9 -11M0 -13v-13M12 -11l9 -11M-12 11l-9 11M0 13v13M12 11l9 11" stroke="#2a1a10" stroke-width="4" stroke-linecap="round"/><ellipse rx="22" ry="13" fill="#4a2f1c" stroke="#1d110a" stroke-width="3"/><ellipse cx="23" rx="8" ry="8" fill="#2a1a10"/></g>`):'')
   +thing7('dish','The salad bowl',30,690,330,190,i?prop7('ml_salad',195,872,250):`<ellipse cx="195" cy="866" rx="110" ry="12" fill="#3a2010" opacity=".28"/><path d="M84 756Q98 862 150 868H240Q292 862 306 756Z" fill="#efe3cd" ${INK7}/><ellipse cx="195" cy="758" rx="111" ry="28" fill="#d9c7a6" ${INK7}/>`)
   +thing7('rinse','Water to rinse it',440,690,330,190,`<ellipse cx="605" cy="868" rx="130" ry="13" fill="#3a2010" opacity=".3"/><path d="M476 756Q486 860 540 868H670Q724 860 734 756Z" fill="#cfd9e0" ${INK7}/><ellipse cx="605" cy="758" rx="129" ry="31" fill="#e9eff2" ${INK7}/><ellipse cx="605" cy="763" rx="112" ry="23" fill="#9fcbe0"/>${tag7(605,838,'Rinse',28)}`),[0,20,800,880]);
 await next(light);if(gone())return;c='I hold each leaf against the light.';s='Is there anything on it?';
 while(i<3){light();q=await pickOne(c,s,[]);if(gone())return;s='';
  if(BUG[i]&&!off){if(q==='dish'){oops();c='There’s an insect on this leaf.'}else{A.water();off=1;A.good(1);c='The insect is off. I look again.'}continue}
  if(q==='rinse'){oops();c='There’s nothing on this leaf. It can go in the bowl.';continue}
  A.cloth();i++;off=0;A.good(1);c=i<3?'Clean. The next leaf.':''}

 /* ================= 4. the omelette ================= */
 let hot=0;S.t+=12;
 const hob=()=>back(`<path d="M200 560H620V640H200Z" fill="#3c404a" ${INK7}/><path d="M180 540H640V566H180Z" fill="#565b67" ${INK7}/>${[-50,-18,18,50].map((x,j)=>`<path class="st7" style="animation-delay:-${j*.4}s" d="M${410+x} 540q-13 -16 0 -32q13 16 0 32z" fill="#4d8fd6"/>`).join('')}`+PAN8(410,500,hot)+(hot?steam7(410,420):'')
   +(hot?'':thing7('bowl','The eggs',40,680,260,200,prop7('k_bowl',170,872,230)+'<path d="M104 806Q170 780 236 806Q228 850 170 854Q112 850 104 806Z" fill="#f4cf62" opacity=".95"/>'))
   +thing7('dish','The salad',500,690,260,190,prop7('ml_salad',630,872,250)));
 await next(hob);if(gone())return;
 await tap7(K,'The eggs are beaten, and the pan is hot.','',['bowl'],{dish:'The salad stays cold. The eggs go in the pan.'});if(gone())return;
 A.noise(3600,1.4,.06,0,.5);hot=1;hob();await okay('The omelette is cooked.','','Dish up');if(gone())return;

 /* ================= 5. Pretzel eats before I do ================= */
 let fed=0;S.t+=6;
 const feed=()=>{const d=META.pretzel,H=190,w=H*d[0]/d[1],x=fed?726:690;box7(1200,800,'<rect x="-1500" y="-1500" width="4200" height="1510" fill="#f3eadb"/><rect x="-1500" y="790" width="4200" height="1500" fill="#dcb98c"/>'+roomPic('kit','')
   +thing7('plate','My supper',300,404,200,112,prop7('om8',352,492,104)+prop7('ml_salad',448,490,92)+dot7(400,436))
   +stand7(S.who+'_stand',556,752,370)+`<ellipse cx="${x}" cy="758" rx="74" ry="10" fill="#2a1408" opacity=".28"/>`+pic('pretzel',x-w/2,764-H,w,H)
   +thing7('food','Pretzel’s bowl',768,672,140,116,`<g transform="translate(20 0)">`+`<ellipse cx="818" cy="776" rx="56" ry="8" fill="#2a1408" opacity=".3"/><path d="M768 738H868L880 776H756Z" fill="#b5473f" ${INK7s}/><ellipse cx="818" cy="738" rx="50" ry="13" fill="#7a2a24" ${INK7s}/>${fed?'<path d="M774 738Q786 712 818 712T862 738Q818 756 774 738Z" fill="#8a5a33" stroke="#3a2417" stroke-width="2.500"/><g fill="#6b4222"><ellipse cx="800" cy="730" rx="6" ry="6"/><ellipse cx="820" cy="724" rx="6" ry="6"/><ellipse cx="838" cy="732" rx="6" ry="6"/></g>':dot7(818,722)}</g>`),[290,330,630,460],1)};
 await next(feed);if(gone())return;
 await tap7(K,'Supper is ready. Pretzel eats before I do.','He’s my neighbour’s old dog, and he’s staying with me tonight.',['food'],{plate:'Pretzel can’t fetch his own supper. I feed him, and then I eat.'});if(gone())return;
 A.click();fed=1;feed();await okay('I feed my animals before I eat.','“I will give grass in your field for your cattle”, and then “you will eat”. Devarim 11:15; Berakhot 40a; Peninei Halacha, Kashrut 15:4','Sit down to supper');if(gone())return;

 /* ================= 6. supper ================= */
 let r;await next(()=>{r=meal({at:'home',food:['salad','omel'],teach:1,k:K})});if(gone())return;r=await r;if(gone()||(r&&r.left))return;
 yearEnd('An omelette and a salad',['I broke three eggs into a glass. One had blood in it, and I threw it away.','I found one insect on the lettuce.','Pretzel ate first.'],'Cook supper again',()=>openYear(S.who,'check'))})()}
