/* ===== TWO SIDES OF MY KITCHEN: an evening of setting it up, and a milky supper =====
   Sam, 1 January 2027. Ovens and dishwasher: "Just make it separate ovens and labelled. The dishwasher will be milk or meat only, you choose, and wash the others by hand."
   An onion and a clean knife: "Strict for every knife".
   Peninei Halacha, Kashrut (book 17, Hebrew, ph.yhb.org.il/17-CC-SS):
   25:12 a sponge for each side is the custom. One dishwasher may take one and then the other, and never both together: "מותר להשתמש באותו מדיח ... לבשרי ולחלבי זה אחר זה תוך הקפדה שלא
         ידיחום יחד". Some keep the machine for one of the two, and that is how this kitchen is. Parev may be made on either side.
   25:14 many buy two ovens, or keep one for one side. One oven may serve both, heated for about half an hour at its highest in between: "חימום התנור למשך כחצי שעה על החום הגבוה ביותר".
   32:12 a sharp food, such as onion, garlic or hot pepper, is one that people don't eat by itself. The Sages said that what a meat knife cuts of it isn't eaten with milk. Food that isn't sharp takes
         no taste from a clean knife. He is lenient with clean metal and glass, even for an onion. Sam is strict, and the book on my counter says both.
   32:13 wood and plastic boards take in taste: one for meat, one for milk and one for parev. An onion from a meat board isn't used with milk.
   Berakhot (book 10): 6:9 pizza dough is bread dough, so even a little is Hamotzi and bentshing. 11:7 a cone that I like has Mezonot, and the ice cream Shehakol; the cone first if that's easy, and
   if not, the ice cream, and Mezonot when I reach the cone. Afterwards Borei Nefashot; Al Hamichyah only if I ate an olive's size of cone.
   What I choose is kept in mem_sides_<who>: the top oven, the dishwasher and the left side, e.g. "meat,milk,milk", and our kitchen looks like that afterwards (sidesHome, called from objects() in game.js).
   Painted: the ovens, the sink, the counter, the pots, bowls, spoons and the salad. Drawn until they are painted: the labels, dishwasher, basin, sponges, cloths, boards, knives, onion, cucumber, pizza, cone */
YEAR.sides={n:'Two sides of my kitchen',s:'Labels, three boards, an onion and a pizza',b:'Peninei Halacha',src:'Kashrut 25 and 32',c:'#8a5a3c',own:1,p:[],go:()=>twoSides()};
{const C={meat:'#b3262e',milk:'#2c5aa6',parev:'#3f7d3a'},N={meat:'Meat',milk:'Milk',parev:'Parev'},
 /* the three signs, so that colour is never the only difference: a drumstick, a bottle and a leaf. About 40 across */
 SIGN={meat:'<path d="M-4 6Q-20 -2 -10 -16Q4 -28 16 -14Q24 2 6 8L-6 16Q-4 24 -12 22Q-20 22 -17 15Q-22 9 -14 8Z" fill="#fff"/>',milk:'<path d="M-7 -22H7V-12Q14 -6 14 2V18Q14 22 10 22H-10Q-14 22 -14 18V2Q-14 -6 -7 -12Z" fill="#fff"/>',parev:'<path d="M-16 18Q-22 -16 18 -20Q20 18 -10 14M-16 20Q-6 2 8 -8" fill="#fff" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-12 14Q-4 0 9 -10" stroke="#3f7d3a" stroke-width="3" fill="none"/>'},
 lab=(k,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" pointer-events="none"><rect x="-104" y="-44" width="208" height="88" rx="16" fill="${C[k]}" ${INK7}/><rect x="-95" y="-35" width="190" height="70" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/><g transform="translate(-66 0) scale(1.15)">${SIGN[k]}</g><text x="24" y="17" text-anchor="middle" font-size="48" font-weight="700" fill="#fff">${N[k]}</text></g>`,
 mark=(k,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-30" y="-30" width="60" height="60" rx="10" fill="${C[k]}" stroke="#3a2417" stroke-width="3"/>${SIGN[k]}</g>`,
 sh=(x,y,w)=>`<ellipse cx="${x}" cy="${y-4}" rx="${w*.5}" ry="${Math.max(6,w*.07)}" fill="#3a2010" opacity=".27" pointer-events="none"/>`,
 other=k=>k==='meat'?'milk':'meat',WD='#e0b17a',
 /* ---- two ovens, one above the other: the painted oven twice. The top one is from y 205 to 742, the lower one from 742 to 1280 ---- */
 OV={top:[150,222,470,518],low:[150,759,470,518]},
 /* the painted floor under the ovens, again and again to both sides. Every second piece is turned round, so that they meet */
 floor=(y,h,x0=120,w=520)=>[-4,-3,-2,-1,0,1,2,3,4,5].map(i=>{const x=x0+i*w,t=`<svg x="${x}" y="${y}" width="${w+1}" height="${h}" viewBox="0 937 520 143" preserveAspectRatio="none">${pic('bp_oven1',0,0,520,1080)}</svg>`;return i%2?`<g transform="matrix(-1 0 0 1 ${2*x+w} 0)">${t}</g>`:t}).join(''),
 ovens=st=>{const at=y=>`<svg x="120" y="${y?742:0}" width="520" height="${y?732:742}" viewBox="0 ${y} 520 ${y?732:742}">${pic('bp_oven1',0,0,520,1080)}</svg>`;
  return`<rect x="-3000" y="-3000" width="7000" height="7000" fill="${WD}"/><path d="M-3000 1480H4000V5000H-3000Z" fill="#f0c48d"/>${floor(1474,760)}<path d="M-3000 1474H4000" ${INK7s}/>${[[-420,104],[656,1180]].map(([a,b])=>`<path d="M${a} -900V1480M${b} -900V1480" ${INK7s}/><rect x="${a+34}" y="-60" width="${b-a-68}" height="1490" fill="none" stroke="#8a5a30" stroke-width="5" opacity=".7"/>`).join('')}
   <svg x="120" y="-460" width="520" height="460" viewBox="0 0 520 195" preserveAspectRatio="none">${pic('bp_oven1',0,0,520,1080)}</svg>${at(0)}${at(205)}${['top','low'].map(k=>{const[x,y]=OV[k];return(st.hot===k?`<g pointer-events="none"><g transform="translate(${x+236} ${y+345}) scale(.62)">${pizza(0,0,st.done?2:1,.34)}</g><path d="M${x+52} ${y+196}L${x+402} ${y+170}V${y+462}H${x+40}Z" fill="#ff8a2a" opacity=".34"><animate attributeName="opacity" values=".34;.48;.34" dur="1.6s" repeatCount="indefinite"/></path></g>`:'')+(st[k]?lab(st[k],x+236,y+222,1.16):'')}).join('')}`},
 /* the sheet the labels are on. I hold it near me */
 sheet=(x,y,w,h)=>`<g transform="rotate(-1 ${x+w/2} ${y})"><rect x="${x+8}" y="${y+10}" width="${w}" height="${h}" rx="10" fill="#3a2010" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fffaf0" ${INK7s}/></g>`,
 /* ---- the sink, and the dishwasher beside it ---- */
 DW=[-300,1012,604,690],BAS=[372,548,690,330],
 tub=k=>`<g pointer-events="none"><path d="M446 566H978Q996 566 1000 584L1040 836Q1042 866 1012 866H414Q384 866 388 836L426 584Q430 566 446 566Z" fill="${C[k]}" ${INK7}/><path d="M474 594H950L984 812Q986 830 968 830H458Q440 830 442 812Z" fill="#fff" opacity=".24"/><path d="M462 690H964L984 812Q986 830 968 830H458Q440 830 442 812Z" fill="#a9d8ea" opacity=".92"/>${[[500,720,26],[548,704,18],[610,724,30],[680,706,20],[742,722,28],[812,704,18],[870,724,30],[930,712,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#8fc0d6" stroke-width="2" opacity=".93"/>`).join('')}${mark(k,720,842,.85)}</g>`,
 sponge=(k,x,y)=>`${sh(x,y,160)}<g pointer-events="none"><path d="M${x-80} ${y-62}Q${x-80} ${y-76} ${x-64} ${y-76}H${x+64}Q${x+80} ${y-76} ${x+80} ${y-62}V${y-8}Q${x+80} ${y} ${x+70} ${y}H${x-70}Q${x-80} ${y} ${x-80} ${y-8}Z" fill="#f4cf62" ${INK7}/><path d="M${x-80} ${y-62}Q${x-80} ${y-92} ${x-58} ${y-92}H${x+58}Q${x+80} ${y-92} ${x+80} ${y-62}V${y-50}H${x-80}Z" fill="${C[k]}" ${INK7}/>${[[-50,-24,7],[-14,-34,5],[14,-16,8],[48,-30,6]].map(([a,b,r])=>`<circle cx="${x+a}" cy="${y+b}" r="${r}" fill="#c99a2e" opacity=".6"/>`).join('')}</g>`,
 cloth=(k,x,y)=>`${sh(x,y,170)}<g pointer-events="none"><path d="M${x-84} ${y}V${y-74}Q${x} ${y-92} ${x+84} ${y-74}V${y}Q${x} ${y+10} ${x-84} ${y}Z" fill="#fffaf0" ${INK7}/><path d="M${x-84} ${y-30}Q${x} ${y-16} ${x+84} ${y-30}" fill="none" ${INK7s}/>${[-54,-22,22,54].map(d=>`<path d="M${x+d} ${y-84+Math.abs(d)*.12}V${y+4}" stroke="${C[k]}" stroke-width="13"/>`).join('')}</g>`,
 hung=(k,x,y)=>`<g pointer-events="none"><path d="M${x-80} ${y}H${x+80}L${x+74} ${y+230}Q${x} ${y+246} ${x-74} ${y+230}Z" fill="#fffaf0" ${INK7}/>${[-48,-16,16,48].map(d=>`<path d="M${x+d} ${y+4}V${y+232}" stroke="${C[k]}" stroke-width="13"/>`).join('')}</g>`,
 knob=(x,y)=>`<circle cx="${x}" cy="${y}" r="17" fill="#c08a3a" ${INK7s}/><circle cx="${x-5}" cy="${y-6}" r="5" fill="#f4dfae"/>`,
 /* st: dw (milk or meat), open, in (what is in it), hand (1: the basin is in the sink), sp and cl (where each sponge and cloth is) */
 sink=st=>{const[x,y,w,h]=DW,H=st.dw&&other(st.dw);
  return`<rect x="-3000" y="-3000" width="7000" height="3200" fill="#f0dcb8"/><rect x="-3000" y="180" width="7000" height="830" fill="#e9c795"/><path d="M-3000 1750H4000V5000H-3000Z" fill="#efc894"/>${floor(1750,900,-330,760)}
   ${[-5,-4,-3,-2,-1,4,5,6,7,8].map(i=>{/* the plain piece of counter and window beside the sink goes on to both sides */const x=i<0?i*330:1100+(i-4)*330,t=`<svg x="${x}" y="0" width="331" height="1143" viewBox="0 0 330 1143" preserveAspectRatio="none">${pic('bp_sink',0,0,1100,1143)}</svg>`;return i%2?`<g transform="matrix(-1 0 0 1 ${2*x+330} 0)">${t}</g>`:t}).join('')}${pic('bp_sink',0,0,1100,1143)}<path d="M-3000 -3000H4000V0H-3000Z" fill="#f0dcb8"/><path d="M-3000 -26H4000V4H-3000Z" fill="#c98f52" ${INK7s}/>
   <path d="M-3000 1004H4000V1750H-3000Z" fill="#dca265"/><path d="M-3000 1004H4000V1022H-3000Z" fill="#a86f3c"/><path d="M-3000 1716H4000V1754H-3000Z" fill="#9a6638" ${INK7s}/>
   ${[[336,360],[718,360],[1110,500],[-820,500]].map(([a,b],i)=>`<rect x="${a}" y="1040" width="${b}" height="656" fill="#e6b274" ${INK7s}/><rect x="${a+44}" y="1086" width="${b-88}" height="564" fill="#edbf85" stroke="#8a5a30" stroke-width="4"/>${knob(i%2?a+24:a+b-24,1150)}`).join('')}
   ${st.open?`<rect x="${x}" y="${y}" width="${w}" height="${h-20}" fill="#3e4650" ${INK7}/><rect x="${x+30}" y="${y+26}" width="${w-60}" height="${h-120}" fill="#6d7783" ${INK7s}/><path d="M${x+40} ${y+430}H${x+w-40}M${x+40} ${y+470}H${x+w-40}" stroke="#dfe6ec" stroke-width="9"/>${Array.from({length:12},(q,i)=>`<path d="M${x+60+i*44} ${y+430}v-70" stroke="#dfe6ec" stroke-width="6" stroke-linecap="round"/>`).join('')}${(st.in||[]).map((k,i)=>`<g transform="translate(${x+170+i*265} ${y+452})">${DISH[k](st,1)}</g>`).join('')}<path d="M${x-4} ${y+h-100}H${x+w+4}L${x+w+70} ${y+h+90}H${x-70}Z" fill="#c9ced2" ${INK7}/><path d="M${x+60} ${y+h+56}H${x+w-60}" stroke="#8b949c" stroke-width="18" stroke-linecap="round"/>${lab(st.dw,x+w/2,y+h-10,.9)}`
    :`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#c9ced2" ${INK7}/><rect x="${x+6}" y="${y+6}" width="${w*.3}" height="${h-12}" fill="#fff" opacity=".22"/><rect x="${x}" y="${y}" width="${w}" height="104" rx="8" fill="#aeb6bc" ${INK7}/>${[0,1,2].map(i=>`<circle cx="${x+w-60-i*52}" cy="${y+52}" r="15" fill="${st.on&&!i?'#7fd07a':'#eef2f4'}" ${INK7s}/>`).join('')}<path d="M${x+60} ${y+150}H${x+w-60}" stroke="#3a2417" stroke-width="30" stroke-linecap="round"/><path d="M${x+60} ${y+150}H${x+w-60}" stroke="#e8ecee" stroke-width="21" stroke-linecap="round"/>${st.dw?lab(st.dw,x+w/2+54,y+410,1.45):`<rect x="${x+w/2-106}" y="${y+340}" width="320" height="140" rx="20" fill="none" stroke="#5d666e" stroke-width="5" stroke-dasharray="16 12"/>`}${st.on?`<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8">${[0,1,2].map(i=>`<path d="M${x+190+i*112} ${y+600}q-26 -26 0 -52t0 -46"><animate attributeName="opacity" values="0;.9;0" dur="1.5s" begin="${i*.4}s" repeatCount="indefinite"/></path>`).join('')}</g>`:''}`}
   ${st.hand?tub(H):''}${(st.cl||[]).filter(k=>k===H||!st.open).map(k=>hung(k,k===H?900:x+96,k===H?1046:y+162)).join('')}${(st.sp||[]).map(k=>sponge(k,k===H?590:x+w/2,k===H?976:964)).join('')}`},
 /* ---- what I wash after supper: its foot is at 0 0. far: in the rack or the basin ---- */
 DISH={tray:()=>`<g pointer-events="none"><ellipse cy="-84" rx="104" ry="84" fill="#59616b" ${INK7}/><ellipse cy="-84" rx="82" ry="64" fill="#747d88"/><path d="M-50 -100q30 -24 60 -8M6 -60q24 8 44 -10" stroke="#c0622e" stroke-width="9" fill="none" stroke-linecap="round"/>${mark('milk',66,-34,.9)}</g>`,
  plate:()=>`<g pointer-events="none"><ellipse cy="-76" rx="88" ry="76" fill="#fffaf0" ${INK7}/><ellipse cy="-76" rx="58" ry="48" fill="none" stroke="#cdbfa6" stroke-width="4"/><path d="M-26 -86q20 -12 34 6" stroke="#d9a23a" stroke-width="9" fill="none" stroke-linecap="round"/>${mark('milk',54,-30,.9)}</g>`,
  board:()=>`<g pointer-events="none" transform="scale(.62)">${boardS('meat')}</g>`,
  knife:()=>`<g pointer-events="none" transform="translate(0 -40) rotate(-28)">${knifeS('meat',.84)}</g>`},
 DNAME={tray:'The pizza tray',plate:'My plate',board:'The meat board',knife:'The meat knife'},DSIDE={tray:'milk',plate:'milk',board:'meat',knife:'meat'},
 /* a plastic board, standing, 250 by 350 with its foot at 0 0 */
 boardS=k=>`<rect x="-125" y="-350" width="250" height="350" rx="26" fill="#fbfaf4" ${INK7}/><rect x="-113" y="-338" width="226" height="326" rx="18" fill="none" stroke="${C[k]}" stroke-width="15"/><rect x="-44" y="-318" width="88" height="30" rx="15" fill="#c9a77a" ${INK7s}/><path d="M-70 -190l50 60M-20 -200l60 70M30 -210l34 44" stroke="#d6d2c4" stroke-width="4" stroke-linecap="round"/>${mark(k,0,-66,1.5)}`,
 /* a knife lying, 270 long, its middle at 0 0 */
 knifeS=(k,s=1)=>`<g transform="scale(${s})"><path d="M-22 -24H92Q138 -20 140 6Q96 26 -22 22Z" fill="#dfe5ea" ${INK7}/><path d="M-18 12Q84 18 132 4" fill="none" stroke="#9aa5ae" stroke-width="4"/><rect x="-140" y="-24" width="120" height="44" rx="16" fill="${C[k]}" ${INK7}/><g transform="translate(-82 -2) scale(.84)">${SIGN[k]}</g></g>`,
 /* an onion and a cucumber. c: 0 whole, 1 in two halves, 2 one half chopped, 3 all chopped, 4 only the half that is left */
 half=x=>`<g transform="translate(${x} 0)"><path d="M-66 20Q-72 -62 0 -66Q72 -62 66 20Z" fill="#c98a3e" ${INK7}/><ellipse cy="20" rx="66" ry="26" fill="#fbf3e4" ${INK7}/><ellipse cy="20" rx="46" ry="17" fill="none" stroke="#d9b6c6" stroke-width="5"/><ellipse cy="20" rx="25" ry="9" fill="none" stroke="#d9b6c6" stroke-width="5"/></g>`,
 bits=(x,c='#ecd3e2',e='#7d3f63')=>`<g transform="translate(${x} 0)">${[[-46,20],[-14,26],[20,22],[48,14],[-30,2],[4,4],[34,-4],[-12,-16],[16,-20]].map(([a,b],i)=>`<path d="M${a-17} ${b+6}Q${a} ${b-20} ${a+17} ${b+6}Q${a} ${b-5} ${a-17} ${b+6}Z" fill="${c}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round" transform="rotate(${i*41%70-35} ${a} ${b})"/>`).join('')}</g>`,
 onion=c=>c===0?`<path d="M0 -78Q8 -104 -6 -122M0 -78Q-10 -100 -22 -110M2 -78Q18 -98 20 -114" fill="none" stroke="#8f6020" stroke-width="6" stroke-linecap="round"/><path d="M0 -82Q86 -62 82 0Q76 56 0 58Q-76 56 -82 0Q-86 -62 0 -82Z" fill="#d1913f" ${INK7}/><path d="M0 -80Q-46 -20 -4 56M0 -80Q46 -20 6 56M0 -80Q-84 -20 -40 46M0 -80Q84 -20 42 46" fill="none" stroke="#9a5f22" stroke-width="3.500" opacity=".75"/><path d="M-46 -34Q-58 -12 -52 10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`:c===1?half(-72)+half(72):c===2?half(-72)+bits(66):c===3?bits(-48)+bits(46):half(-72),
 cuc=c=>c===0?`<path d="M-122 10Q-124 -28 -84 -30H84Q126 -28 124 6Q120 36 84 36H-84Q-120 38 -122 10Z" fill="#4f8a3a" ${INK7}/><path d="M-90 -10H90M-96 14H94" stroke="#7fb45e" stroke-width="6" stroke-linecap="round" stroke-dasharray="40 16"/>`:[-88,-46,-4,38,80].map(x=>`<ellipse cx="${x}" cy="${x%3*6}" rx="35" ry="27" fill="#dff0b8" stroke="#3f7030" stroke-width="7"/><circle cx="${x-9}" cy="${x%3*6}" r="4" fill="#a8c97e"/><circle cx="${x+9}" cy="${x%3*6+4}" r="4" fill="#a8c97e"/>`).join('');
 /* my pizza on its tray, 380 across. b: 0 no onion yet, 1 with onion, 2 baked. f makes it flatter, as on a table. cut: how many slices are gone */
 function pizza(x,y,b,f=1,gone=0){const on=[[-74,-60],[10,-96],[78,-40],[-18,-14],[-96,26],[40,32],[-30,74],[84,62]],cl=gone?`<clipPath id="pz${gone}"><path d="${gone===1?'M0 0V-170H-170V170H170V0Z':gone===2?'M0 0V-170H-170V170H0Z':'M0 0V-170H-170V0Z'}"/></clipPath>`:'';
  return`<g transform="translate(${x} ${y}) scale(1 ${f})" pointer-events="none"><ellipse cy="${12/f}" rx="196" ry="190" fill="#3a2010" opacity=".25"/><circle r="190" fill="#59616b" ${INK7}/><circle r="176" fill="#747d88"/>${cl}<g ${gone?`clip-path="url(#pz${gone})"`:''}><circle r="160" fill="${b>1?'#c98238':'#ecd09a'}" ${INK7}/><circle r="134" fill="#c8432a"/><path d="M-120 -30Q-96 -116 -10 -122Q92 -124 120 -34Q130 52 66 104Q-20 142 -88 92Q-134 40 -120 -30Z" fill="${b>1?'#f0b93f':'#fbeeb4'}"/>${[[-54,-84],[60,-82],[-88,-18],[36,-22],[-40,34],[88,16],[16,84]].map(([a,c],i)=>`<circle cx="${a}" cy="${c}" r="${9+i%3*4}" fill="${b>1?'#b8662a':'#fff8dc'}" opacity=".85"/>`).join('')}${b?on.map(([a,c],i)=>`<path d="M${a-20} ${c+8}Q${a} ${c-24} ${a+20} ${c+8}" fill="none" stroke="#7d3f63" stroke-width="13" stroke-linecap="round" transform="rotate(${i*47} ${a} ${c})"/><path d="M${a-20} ${c+8}Q${a} ${c-24} ${a+20} ${c+8}" fill="none" stroke="${b>1?'#e7bd8d':'#fbf3f0'}" stroke-width="7" stroke-linecap="round" transform="rotate(${i*47} ${a} ${c})"/>`).join(''):''}${b>1?`<path d="M0 -160V160M-160 0H160" stroke="#8f4f20" stroke-width="5"/>`:''}</g></g>${f>.6?mark('milk',x+150,y+150*f,1):''}`}
 /* ---- the counter: the painting of our table and shelf, with more of it above and below ---- */
 const row3=()=>{const P=pic('ml_home',0,0,900,1342);return`<g transform="matrix(-1 0 0 1 1 0)">${P}</g><g transform="matrix(-1 0 0 1 1799 0)">${P}</g>`+P},cut3=(y,a,b)=>`<svg x="-900" y="${y}" width="2700" height="${b-a}" viewBox="-900 ${a} 2700 ${b-a}">${row3()}</svg>`,
 /* low: the shelf hangs two tiles lower (293), so that the shelf and the counter are both in sight on a small phone. The painting is turned over at its edges, so no plain strip is left */
 room3=low=>{const d=low?293:0;return`<rect x="-3000" y="-3000" width="7000" height="3900" fill="#f4e6cb"/><rect x="-3000" y="890" width="7000" height="306" fill="#dcae75"/><rect x="-3000" y="1196" width="7000" height="44" fill="#a06a3e"/><rect x="-3000" y="1240" width="7000" height="3000" fill="#8a5c34"/>${/* data-near: these are only repeats at the edges, so the ruler measures by the real counter */""}<g data-near="1" transform="matrix(1 0 0 -1 0 ${2*d+1})">${cut3(d,0,230)}</g><g data-near="1" transform="matrix(1 0 0 -1 0 2683)">${cut3(1241,1241,1342)}</g><g data-near="1" transform="translate(0 202)">${cut3(1241,1241,1342)}</g>${low?cut3(d,0,455)+cut3(747,748-1,1342):cut3(0,0,1342)}`},
 cm3=(s,x)=>`<g data-cm="${s}" pointer-events="none">${x}</g>`,
 paint=(n,x,y,s,over='')=>{const h=cmOf(n)*s*(cmOf(n)<16?1.3:1),w=h*META[n][0]/META[n][1],k=w/META[n][0];return sh(x,y,w*.8)+cm3(s,pic(n,x-w/2,y-h,w,h))+`<g transform="translate(${x-w/2} ${y-h}) scale(${k})" pointer-events="none">${over}</g>`},
 /* k: what it is and whose, e.g. pot_milk. s is how many pixels a centimetre is there */
 GOODS={pot:['k_pot_r',k=>k==='meat'?`<g transform="translate(158 166) scale(.62)">${SIGN.meat}</g>`:`<path d="M123 141L191 135L194 189L126 197Z" fill="${C[k]}" stroke="#3a2417" stroke-width="3"/><g transform="translate(158 166) scale(.9)">${SIGN[k]}</g>`,'pot'],
  spoon:['k_spoon_b',k=>k==='milk'?'':`<path d="M100 175L134 202L102 247L66 216Z" fill="${C[k]}" stroke="#3a2417" stroke-width="5" stroke-linejoin="round"/>`,'spoon'],
  bowl:['k_bowl',k=>mark(k,196,160,1.3),'glass bowl'],salad:['ml_salad',k=>mark(k,162,158,1.15),'salad bowl'],board:[0,0,'chopping board']},
 good=(id,x,y,s)=>{const[a,k]=id.split('_'),g=GOODS[a];return a==='board'?sh(x,y,24*s)+`<g transform="translate(${x} ${y}) scale(${s*.098})" pointer-events="none">${boardS(k)}</g>`:paint(g[0],x,y,s,g[1](k))},
 gname=id=>{const[a,k]=id.split('_');return`The ${N[k].toLowerCase()} ${GOODS[a][2]}`};

 /* our kitchen at home, after this evening: the dishwasher and the cupboards have their labels */
 globalThis.sidesHome=()=>{const v=LS.get('mem_sides_'+S.who,'');if(!v)return'';const[,dw,left]=v.split(','),t=(k,x,y,w)=>`<svg viewBox="-110 -50 220 100" aria-hidden="true" style="position:absolute;left:${px(2533+x)};top:${px(y)};width:${px(w)};height:${px(w*.4545)}">${lab(k,0,0)}</svg>`;
  return t(dw,426,548,62)+t(left,344,338,54)+t(other(left),800,338,54)+t('parev',946,376,50)};

 globalThis.twoSides=()=>{const my=++run,gone=()=>my!==run,K='sides',o={};(async()=>{let q;
  /* behind a page or a bracha the picture stays as it is */
  const still=()=>{shulFit=()=>{}},scene=(t,a)=>tw_scene(gone,t,a),no=(ui,t,s='')=>{helped(K);ui.say(t,s,1);return false},T=(k,name,x,y,w,h,art,m={})=>({k,name,x,y,w,h,art,...m});
  S.L=S.Ls=1;NO=0;S.t=1050;
  const a=await pickUp(K,'Carry on with my kitchen?',0,1);if(gone())return;

  /* ================= 1. two ovens, and a label on each (25:14). Which is which is mine to choose ================= */
  {const st={};
   o.top=await scene(1050,{W:760,H:1480,get box(){return st.top&&st.low?[90,196,580,1090]:[90,196,580,1310]},bg:WD,say:'This week I set up my kitchen as two sides, meat and milk.',sub:'Two ovens. I stick a label on each.',back:()=>ovens(st),
    things:()=>['meat','milk'].filter(k=>k!==st.top&&k!==st.low).map(k=>{const x=k==='meat'?246:514;return T(k,`The ${N[k].toLowerCase()} label`,x-122,1306,244,160,lab(k,x,1386,1.12,k==='meat'?-2:2))}),
    places:()=>({top:[...OV.top,'The top oven'],low:[...OV.low,'The lower oven']}),
    drop:(k,p,ui)=>{if(st[p])return no(ui,'This oven has its label already.');st[p]=k;A.noise(2400,.1,.14,0,.8);if(!(st.top&&st.low))ui.say(`The ${p==='top'?'top':'lower'} oven is for ${k}.`);else ui.say('Two ovens, and I can tell them apart.','Many homes have one oven for both, with half an hour at its highest heat in between. Kashrut 25:14 allows it.');return true},
    front:()=>'',bar:()=>st.top&&st.low?['Now the dishwasher',ui=>ui.done(st.top)]:null,
    ...{}});if(gone())return}
  o.ov={top:o.top,low:other(o.top)};

  /* ================= 2. one dishwasher, for one side only, and a basin for the other (25:12) ================= */
  const SB=()=>deepBox([-330,430,1450,1310],1790,1);
  {const st={sp:[],cl:[]};
   o.dw=await scene(1062,{W:1100,H:1750,box:SB(),bg:'#e9c795',say:'My dishwasher is for one side only.',sub:'I choose which, and the other side I wash by hand.',back:()=>sink(st)+sheet(-314,560,640,310),
    things:()=>['meat','milk'].map(k=>{const x=k==='meat'?-158:166;return T(k,`The ${N[k].toLowerCase()} label`,x-150,606,300,220,lab(k,x,716,1.3,k==='meat'?-2:2))}),
    places:()=>({dw:[...DW,'The dishwasher']}),drop:(k,p,ui)=>{st.dw=k;A.noise(2400,.1,.14,0,.8);ui.done(k);return true}});if(gone())return}
  const H=other(o.dw),base=()=>({dw:o.dw,hand:1,sp:['meat','milk'],cl:['meat','milk']});
  LS.set('mem_sides_'+S.who,[o.top,o.dw,o.dw].join());
  {const st={dw:o.dw,sp:[],cl:[]},left=()=>['sp_meat','sp_milk','cl_milk','cl_meat'].filter(k=>!st[k.slice(0,2)].includes(k.slice(3))),XY={sp_meat:[-210,720],sp_milk:[10,720],cl_milk:[-210,920],cl_meat:[10,920]};
   await byHand({W:1100,H:1750,box:SB(),bg:'#e9c795',say:`The dishwasher is for ${o.dw}. ${N[H]} I wash by hand.`,sub:'It has a basin of its own in the sink.',back:()=>sink(st),
    things:()=>!st.hand?[T('basin',`The basin for ${H}`,-300,590,600,330,`${sh(0,900,560)}<g transform="translate(-714 46)">${tub(H).replace(/<path d="M462 690[^>]*>/,'').replace(/<circle[^>]*stroke="#8fc0d6"[^>]*>/g,'')}</g>`)]
     :left().map(k=>{const[x,y]=XY[k],c=k.slice(3);return T(k,`The ${c} ${k[0]==='s'?'sponge':'cloth'}`,x-104,y-130,208,170,k[0]==='s'?sponge(c,x,y):cloth(c,x,y))}),
    places:k=>k==='basin'?{sink:[...BAS,'The sink']}:{dw:[DW[0],900,DW[2],420,'The dishwasher'],sink:[350,560,720,690,'The basin']},
    drop:(k,p,ui)=>{if(k==='basin'){st.hand=1;A.water();ui.say('Each side has its own sponge and its own cloth.','The basin and the dishwasher. Which goes where?');return true}
     const c=k.slice(3),want=c===H?'sink':'dw',n=k[0]==='s'?'sponge':'cloth';if(p!==want)return no(ui,`This ${n} is ${c==='meat'?'red, for meat':'blue, for milk'}, and ${p==='sink'?'the basin':'the dishwasher'} is for ${other(c)}.`);
     st[k.slice(0,2)].push(c);A.cloth();if(!left().length)ui.say('Meat and milk never go in one wash.','Many homes use one machine for both, one load after the other. Kashrut 25:12 allows it.');else ui.say('');return true},
    bar:()=>st.hand&&!left().length?['Now my counter',ui=>ui.done(1)]:null});if(gone())return}

  /* ================= 3. the counter: a side for meat, a side for milk, and a shelf for parev. Then a box of things, each to its side ================= */
  const SBX=()=>[8,344,884,1152],SB0=[8,344,884,900],BOX3=(x='')=>`<ellipse cx="450" cy="1482" rx="430" ry="20" fill="#3a2010" opacity=".3"/><path d="M44 1346H856V1430H44Z" fill="#8f6236" ${INK7}/>${x}`,BOXF='<path d="M30 1414H870L852 1484H48Z" fill="#c99a62" '+INK7+'/><path d="M30 1414H870L866 1432H34Z" fill="#dcb47c" '+INK7s+'/><path d="M400 1460h100" stroke="#3a2417" stroke-width="14" stroke-linecap="round" opacity=".6"/>',
   SPOT={board:[104,906,6],pot:[262,1040,6.3],spoon:[374,1046,6.3]},SP3={board_parev:[800,521,5.2],bowl_parev:[640,521,7],salad_parev:[440,521,7]},
   at3=id=>{const[a,k]=id.split('_');if(k==='parev')return SP3[id];const[x,y,s]=SPOT[a];return[k===o.left?x:900-x,y,s]},
   counter=(st,b='')=>room3(1)+(st.parev?lab('parev',598,556,.66):'')+(st.left?lab(st.left,276,800,.84)+lab(other(st.left),624,800,.84):'')+`<path d="M450 900V1196" stroke="#3a2417" stroke-width="5" stroke-dasharray="18 14" opacity="${st.left?.5:0}"/>`+b;
  {const st={};
   o.left=await scene(1075,{W:900,H:1480,get box(){return st.parev&&st.both?SB0:SBX()},bg:'#f4e6cb',say:'One half of the counter for meat, and the other for milk.',sub:'The shelf is for parev: no meat in it, and no milk.',back:()=>counter(st)+(st.parev&&st.both?'':sheet(60,1290,780,190)),
    things:()=>['meat','parev','milk'].filter(k=>k==='parev'?!st.parev:!(st.left===k||st.left&&other(st.left)===k&&st.both)).map(k=>{const x={meat:190,parev:450,milk:710}[k];return T(k,`The ${N[k].toLowerCase()} label`,x-124,1306,248,160,lab(k,x,1386,1.1))}),
    places:()=>({left:[10,800,430,440,'The left side'],right:[460,800,430,440,'The right side'],shelf:[330,350,560,270,'The shelf']}),
    drop:(k,p,ui)=>{if((k==='parev')!==(p==='shelf'))return no(ui,k==='parev'?'Parev goes on the shelf, away from both sides.':'The shelf stays parev, so that I can use what’s on it with meat or with milk.');
     A.noise(2400,.1,.14,0,.8);if(k==='parev')st.parev=1;else{/* the other half gets the other label: with two halves there is nothing left to choose */st.left=p==='left'?k:other(k);st.both=1}ui.say(st.parev&&st.both?'Everything has its place.':'');return true},
    bar:()=>st.parev&&st.both?['Unpack my things',ui=>ui.done(st.left)]:null});if(gone())return}
  LS.set('mem_sides_'+S.who,[o.top,o.dw,o.left].join());
  const st3={left:o.left,parev:1},ALL=[['board_milk','board_parev','board_meat'],['pot_milk','bowl_parev','pot_meat'],['spoon_meat','salad_parev','spoon_milk']],put3=l=>l.map(id=>good(id,...at3(id))).join('');
  {const done=[],now=()=>ALL.find(r=>r.some(k=>!done.includes(k)))||[],TELL={bowl_parev:'A glass bowl, parev. I can use it with either.'};
   await byHand({W:900,H:1480,get box(){return done.length===9?SB0:SBX()},bg:'#f4e6cb',say:'I carry each thing to its place.',sub:'Red is meat, blue is milk, and green is parev.',back:()=>counter(st3,put3(ALL.flat().filter(k=>done.includes(k))))+(done.length===9?'':BOX3()),
    things:()=>now().map((id,i)=>{if(done.includes(id))return null;const x=170+i*280,b=id[0]==='b'&&id[1]==='o'&&id[2]==='a';return T(id,gname(id),x-130,1134,260,300,good(id,x,1422,b?8.2:id[0]==='p'?7.6:8.2))}),
    places:()=>({left:[10,700,430,400,`The ${o.left} side`],right:[460,700,430,400,`The ${other(o.left)} side`],shelf:[330,350,560,270,'The parev shelf']}),
    drop:(id,p,ui)=>{const k=id.split('_')[1],s=p==='shelf'?'parev':p==='left'?o.left:other(o.left);
     if(k!==s)return no(ui,k==='parev'?'Green is parev. If it stays on the shelf, I can use it with meat or with milk.':s==='parev'?`This one is for ${k}. The shelf stays parev.`:`The mark is ${k==='meat'?'red. It’s for meat':'blue. It’s for milk'}.`);
     done.push(id);(id[0]==='p'||id[2]==='w'?A.tone(900,.12,.05):A.noise(700,.12,.16,0,.8));ui.say(TELL[id]||'');return true},
    front:()=>done.length===9?'':BOXF,bar:()=>done.length===9?['Now supper',ui=>ui.done(1)]:null});if(gone())return}

  /* ================= 4. an onion ================= */
  await tw_scene(gone,1100,{W:900,H:1480,box:SBX(),bg:'#f4e6cb',say:'Tomorrow’s supper is meat, and tonight’s is pizza with cheese. Both need onion.',sub:'First I look in my book.',back:()=>counter(st3,put3(ALL.flat())),
   things:()=>[T('book','My book on kashrut',300,1230,300,250,`${sh(450,1462,250)}<g transform="translate(450 1356) rotate(-3)"><path d="M-116 -98H108V98H-116Z" fill="#3f6b4c" ${INK7}/><path d="M108 -98L124 -84V112L108 98ZM-116 98L-100 112H124L108 98Z" fill="#f3ead2" ${INK7s}/><text x="-4" y="-4" text-anchor="middle" font-size="44" font-weight="700" fill="#f3e3b3">Kashrut</text><path d="M-60 26H50" stroke="#d9b35a" stroke-width="4"/></g>`,{still:1,tap:ui=>ui.done(1)})]});if(gone())return;
  A.page();still();await pages7('#8a5a3c',[{b:'Peninei Halacha, Kashrut 32:12',h:'An onion isn’t like a cucumber',t:'<p>A sharp food is one that people don’t eat by itself: an onion, garlic, a hot pepper.</p><p>The Sages said that when a meat knife cuts a sharp food, the taste of meat is pressed into it. So that onion isn’t eaten with milk.</p><p>A cucumber isn’t sharp. It takes no taste from a clean knife.</p>'},
   {b:'Kashrut 32:12 and 32:13',h:'The board, and the knife',t:'<p>Plastic and wooden boards take in taste. So I have one for meat, one for milk and one for parev.</p><p>About a knife of clean metal, or anything of clean glass, Rabbi Melamed is lenient: it gives no taste, even to an onion.</p><p>Many are strict with every knife, and so am I.</p>'}],'To the kitchen');if(gone())return;
  const wood4=`<rect x="-3000" y="-3000" width="7000" height="8000" fill="#dcae75"/><svg x="-900" y="-1100" width="2700" height="3600" viewBox="0 905 900 285" preserveAspectRatio="none">${pic('ml_home',0,0,900,1342)}</svg>`,
   flat=(k,x,y,s)=>`<g transform="translate(${x+6} ${y+10}) scale(${s})" opacity=".26"><rect x="-125" y="-350" width="250" height="350" rx="26" fill="#3a2010"/></g><g transform="translate(${x} ${y}) scale(${s})" pointer-events="none">${boardS(k)}</g>`,
   G=(x,y,s,i)=>`<g transform="translate(${x} ${y}) scale(${s})" pointer-events="none">${i}</g>`,
   pot4=(full)=>`${cm3(14.6,pic('yt_pot0',470,60,400,321))}<g pointer-events="none">${full?G(670,214,1.15,bits(-34)+bits(36)+`<g transform="translate(0 -46)">${bits(0)}</g>`):''}${mark('meat',670,350,1.05)}</g>`,
   box4=(lid,full)=>`${sh(190,1110,300)}<g pointer-events="none"><path d="M50 940H330L312 1106H68Z" fill="#eef4f6" ${INK7}/>${full?G(262,1040,.95,half(-72)):''}${lid?`<path d="M38 912H342V950H38Z" fill="${C.meat}" ${INK7}/>`:`<path d="M50 940H330" ${INK7}/>`}${mark('meat',190,1066,.95)}</g>`;
  {const st={c:0,pot:0};
   /* tomorrow's stew first, with the meat board and the meat knife. What is left of the onion is the question */
   await scene(1104,{W:900,H:1150,box:[10,10,880,1130],bg:'#dcae75',say:'Tomorrow’s meat first, on the meat board.',sub:'I cut the onion with the meat knife.',
    back:()=>wood4+flat('meat',250,640,1.66)+pot4(st.pot)+(st.pot?pizza(660,760,0)+box4(0,0):''),
    things:()=>[st.c<2?T('onion','The onion on the meat board',80,190,340,240,G(250,320,1,onion(st.c)),{still:1,dot:0,tap:ui=>ui.say('I cut it with the meat knife.')}):null,
     st.c<2?T('knife','The meat knife',90,690,330,130,G(250,750,1.15,`<ellipse cx="0" cy="22" rx="130" ry="9" fill="#3a2010" opacity=".25"/>`+knifeS('meat'))):null,
     st.c===2&&!st.pot?T('bits','The chopped onion',256,240,180,160,G(250,320,1,bits(66))):null,
     st.pot?T('half','Half an onion, cut with the meat knife',90,220,190,190,G(250,320,1,half(-72))):null],
    places:k=>k==='knife'?{on:[70,170,360,270,'The onion',1]}:k==='bits'?{pot:[470,60,400,320,'The pot for tomorrow']}:{pizza:[470,570,390,390,'The pizza for tonight'],box:[40,890,310,230,'The box for the meat shelf']},
    drop:(k,p,ui)=>{if(k==='knife'){for(let i=0;i<3;i++)A.noise(1100,.07,.2,i*.14,1);st.c++;ui.say(st.c===1?'':'Half is enough for the pot.');return true}
     if(k==='bits'){st.pot=1;A.noise(600,.3,.16,0,.7);ui.say('Half an onion is left over, and tonight’s pizza needs onion.','Where does this half go?');return true}
     if(p==='pizza')return no(ui,'This half was cut with the meat knife, on the meat board. An onion is sharp, so it doesn’t go with cheese.');
     A.tone(700,.1,.06);ui.done(1);return true},
    front:()=>(st.c===2&&!st.pot?G(250,320,1,half(-72)):'')});if(gone())return;
   await byHand({W:900,H:1150,box:[10,10,880,1130],bg:'#dcae75',say:'I keep it for a meat meal.',sub:'For the pizza I cut another one.',back:()=>wood4+flat('meat',250,640,1.66)+pot4(1)+pizza(660,760,0),
    things:()=>[T('lid','The lid of the box',30,890,320,230,box4(0,1),{still:1,tap:async ui=>{if(ui.busy)return;ui.busy=1;A.click();ui.done(1)}})]});if(gone())return}

  /* the second onion, and a cucumber for the salad: three boards and three knives. The parev ones or the milk ones are both right tonight */
  {const BX={meat:155,milk:450,parev:745},KX={milk:155,parev:450,meat:745},st={on:'',it:'',c:0,pz:0,sl:0,kn:''},used=new Set();
   o.cut=await scene(1112,{W:900,H:960,box:[6,20,888,932],bg:'#dcae75',say:'Another onion for the pizza, and a cucumber for the salad.',sub:'Three boards and three knives. I put the onion or the cucumber on a board.',
    back:()=>wood4+Object.entries(BX).map(([k,x])=>flat(k,x,396,1.04)).join('')+pizza(690,752,st.pz,.95)+`${sh(256,932,280)}${cm3(11,pic('ml_salad',130,768,262,162))}${st.sl?G(260,814,.66,cuc(1)):''}${mark('parev',260,900,.9)}`,
    things:()=>[st.it!=='onion'&&!st.pz?T('onion','The onion',20,556,190,196,`${sh(115,736,150)}`+G(115,676,.95,onion(0))):null,st.it!=='cuc'&&!st.sl?T('cuc','The cucumber',216,590,240,136,`${sh(336,710,190)}`+G(336,672,.84,cuc(0))):null,
     ...Object.entries(KX).map(([k,x])=>T('k_'+k,`The ${k} knife`,x-142,416,284,126,`<ellipse cx="${x}" cy="502" rx="120" ry="9" fill="#3a2010" opacity=".25"/>`+G(x,478,.98,knifeS(k)))),
     st.it&&st.c?T('bits',st.it==='onion'?'The chopped onion':'The cut cucumber',BX[st.on]-125,90,250,210,G(BX[st.on],206,st.it==='onion'?1:.9,st.it==='onion'?onion(3):cuc(1))):null],
    places:k=>k[1]==='_'?(st.it&&!st.c?{cut:[BX[st.on]-130,40,260,350,st.it==='onion'?'The onion':'The cucumber',1]}:{none:[BX.milk-130,40,260,350,'The boards',1]}):k==='bits'?{[st.it==='onion'?'pizza':'salad']:st.it==='onion'?[490,560,400,390,'The pizza']:[110,750,310,190,'The salad']}:Object.fromEntries(Object.entries(BX).map(([b,x])=>[b,[x-130,30,260,370,`The ${b} board`]])),
    drop:(k,p,ui)=>{
     if(k==='onion'||k==='cuc'){if(st.it){ui.say('First I finish what’s on the board.');return false}
      if(p==='meat')return no(ui,k==='onion'?'The onion would take the taste of meat from this board, and the pizza has cheese.':'Supper is milky, so the meat board stays out of it. A cucumber isn’t sharp, but each board is for its own side.');
      st.it=k;st.on=p;st.c=0;A.tick();ui.say('Now a knife.');return true}
     if(k[1]==='_'){const kn=k.slice(2);if(p==='none'||!st.it){ui.say('First I put something on a board.');return false}
      if(kn==='meat')return no(ui,st.it==='onion'?'This knife is for meat. I’m strict with every knife, clean or not, so an onion it cuts doesn’t go with cheese.':'This knife is for meat, and supper is milky.');
      if(kn!==st.on){ui.say(`On the ${st.on} board I use the ${st.on} knife.`);return false}
      for(let i=0;i<5;i++)A.noise(1100,.07,.2,i*.12,1);st.c=1;if(st.it==='onion')st.kn=st.on;ui.say(st.it==='onion'?(st.on==='parev'?'Cut with parev things, this onion can go with milk or with meat.':'Cut with milk things, this onion is only for a milky meal.'):'');return true}
     A.noise(600,.25,.14,0,.7);if(st.it==='onion')st.pz=1;else st.sl=1;st.it='';st.on='';st.c=0;ui.say(st.pz&&st.sl?'The pizza and the salad are ready.':'');return true},
    over:(k,held)=>k==='onion'||k==='cuc'?'cut':'',bar:()=>st.pz&&st.sl?['To the oven',ui=>ui.done(st.kn)]:null});if(gone())return}

  /* ================= 5. into the milk oven ================= */
  {const st={...o.ov};
   await scene(1125,{W:760,H:1480,box:[90,196,580,1310],bg:WD,say:'The pizza goes in the oven.',back:()=>ovens(st),
    things:()=>st.hot&&!st.done?[]:st.done?[T('out','The oven, with the pizza in it',...OV[st.hot],'',{still:1,tap:ui=>ui.done(1)})]:[T('pizza','The pizza, on its milk tray',200,1284,360,210,pizza(380,1390,1,.5))],
    places:()=>({top:[...OV.top,'The top oven'],low:[...OV.low,'The lower oven']}),
    drop:(k,p,ui)=>{if(st[p]==='meat')return no(ui,'This is my meat oven, and the pizza has cheese on it.');st.hot=p;ui.busy=1;ui.say('');A.noise(260,1.6,.16,0,.5);(async()=>{await ui.wait(1900);if(gone())return;S.t=1140;$('#clk').textContent=clock();st.done=1;ui.busy=0;A.tone(1319,.5,.1);A.tone(1568,.5,.08,.2);ui.say('It’s ready. I take it out.');ui.draw()})();return true}});if(gone())return}

  /* ================= 6. supper. Pizza is bread, so I wash first (Berakhot 6:9) ================= */
  const TB=()=>deepBox([90,780,720,480],1342),tab=x=>room3()+x,pz6=(n,x=450)=>pizza(x,1092,2,.5,n)+mark('milk',x+176,1146,.66),
   nat=T('natla','The washing cup',90,1010,170,190,sh(176,1190,120)+`<g pointer-events="none">${thingAt('ml_home','o_natla',176,1190)}</g>`),
   sal=(m={})=>T('salad','The salad',602,860,180,126,`<g pointer-events="none">${thingAt('ml_home','ml_salad',692,980)}</g>`,m);
  await scene(1142,{W:900,H:1342,box:TB(),bg:'#f4e6cb',say:'Pizza dough is bread dough. Even one slice is bread.',sub:'What do I do first? Berakhot 6:9',back:()=>tab(''),
   things:()=>[sal({still:1,tap:ui=>no(ui,'The bread comes first, and before it I wash my hands.')}),T('pizza','The pizza',260,992,380,200,pz6(0),{still:1,tap:ui=>no(ui,'It’s bread, so I wash my hands before Hamotzi.')}),{...nat,still:1,tap:ui=>ui.done(1)}]});if(gone())return;
  cap('');still();await mealWash(1,K);if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;
  await byHand({W:900,H:1342,box:TB(),bg:'#f4e6cb',say:'I hold the pizza, and say Hamotzi.',back:()=>tab(''),things:()=>[sal({still:1,tap:ui=>no(ui,'First Hamotzi, on the pizza.')}),T('pizza','The pizza',260,992,380,200,pz6(0),{still:1,tap:ui=>ui.done(1)})]});if(gone())return;
  cap('');still();await sayIt('hamotzi');if(gone())return;
  {let n=0,s=0;const bite=()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)};
   await byHand({W:900,H:1342,box:TB(),bg:'#f4e6cb',say:'Hamotzi covers the whole meal.',sub:'I eat as much as I like, and then bentsh.',back:()=>tab(''),
    things:()=>[s?null:sal({still:1,tap:ui=>{s=1;bite();ui.say('');ui.draw()}}),T('pizza','The pizza',260,992,380,200,pz6(n),{still:1,dot:n<3?1:0,tap:ui=>{if(n>2)return ui.say('I keep the last piece for tomorrow.');n++;bite();ui.say('');ui.draw()}})],
    bar:()=>n?['Bentsh',ui=>ui.done(1)]:null});if(gone())return}
  cap('');still();await mealBentsh([],{});if(gone())return;

  /* ================= 7. a cone, later in the evening (Berakhot 11:7). The cone or the ice cream first: both are right ================= */
  {let ice=3,cone=3;const first=[];
   const near7=`<svg x="-1350" y="-780" width="3600" height="2700" viewBox="0 560 900 675">${pic('ml_home',0,0,900,1342)}</svg>`,
    cream=n=>n?`<g ${INK7}>${n>2?'<path d="M-72 -452Q-70 -560 0 -566Q74 -560 74 -452Q0 -424 -72 -452Z" fill="#fff3d8"/>':''}${n>1?'<path d="M-106 -372Q-118 -470 -60 -470Q0 -500 62 -470Q116 -470 108 -372Q0 -330 -106 -372Z" fill="#f2b7c0"/>':''}<path d="M-118 -310Q-128 -388 -66 -392Q0 -404 68 -392Q128 -388 118 -310Q70 -276 40 -300Q0 -262 -40 -298Q-76 -276 -118 -310Z" fill="#fff3d8"/></g>`:'',
    wafer=n=>n?`<g ${INK7}><path d="${n>2?'M-112 -312Q0 -268 112 -312L22 0Q0 14 -22 0Z':n>1?'M-84 -214L-50 -230L-18 -206L22 -232L60 -210L66 -152L22 0Q0 14 -22 0Z':'M-58 -124L-22 -140L16 -116L46 -134L22 0Q0 14 -22 0Z'}" fill="#d99a4c"/></g><g stroke="#a86a28" stroke-width="5" opacity=".8">${n>2?'<path d="M-92 -250L44 -62M-50 -288L72 -140M20 -288L-52 -110M88 -250L-30 -40"/>':n>1?'<path d="M-62 -170L30 -30M44 -200L-36 -60"/>':'<path d="M-36 -90L20 -20M30 -90L-20 -20"/>'}</g>`:'',
    glass=`<g pointer-events="none"><path d="M376 590H524L508 846H392Z" fill="#dff0f6" opacity=".5" ${INK7}/><path d="M398 620L408 820" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/></g>`,
    /* what is left of the ice cream sits on what is left of the cone */
    dy=()=>[290,186,88,0][cone],look=(say,sub='')=>byHand({W:900,H:940,box:[150,40,600,850],bg:'#dcae75',say,sub,back:()=>near7+sh(450,852,230),
     things:()=>[cone?T('cone','The cone',310,490,280,330,G(450,790,1,wafer(cone)),{still:1,tap:ui=>ui.done('cone')}):null,ice?T('ice','The ice cream',310,(ice>1?210:350)+dy(),280,ice>1?280:140,G(450,790+dy(),1,cream(ice)),{still:1,tap:ui=>ui.done('ice')}):null],front:()=>glass});
   q=await scene(1275,{W:900,H:940,box:[150,40,600,850],bg:'#dcae75',say:'Later, an ice cream. I like the cone too, so it has a bracha of its own.',sub:'The cone first, with Mezonot. If the ice cream is in the way, Shehakol first. Berakhot 11:7',back:()=>near7+sh(450,852,230),
    things:()=>[T('cone','The cone',310,490,280,330,G(450,790,1,wafer(3)),{still:1,tap:ui=>ui.done('cone')}),T('ice','The ice cream',310,210,280,300,G(450,790,1,cream(3)),{still:1,tap:ui=>ui.done('ice')})],front:()=>glass});if(gone())return;
   o.ice=q;cap('');still();await sayIt(q==='cone'?'mezonot':'shehakol');if(gone())return;A.noise(1500,.12,.14,0,.8);
   if(q==='cone'){cone=2;q=await look('Now the ice cream.');if(gone())return;
    while(q!=='ice'){q=await look('Now the ice cream.');if(gone())return}
    cap('');still();await sayIt('shehakol');if(gone())return}
   ice=2;A.noise(700,.2,.1,0,.8);
   while(ice||cone){q=await look(o.ice==='ice'&&!o.mez?'When I reach the cone, I say Mezonot.':'');if(gone())return;
    if(q==='ice'){ice--;A.noise(700,.2,.1,0,.8)}
    else{if(o.ice==='ice'&&!o.mez){o.mez=1;cap('');still();await sayIt('mezonot');if(gone())return}cone--;for(let i=0;i<2;i++)A.noise(1700,.1,.15,i*.16,.8)}}
   cap('');still();await sayIt('nefashot');if(gone())return}

  /* ================= 8. the washing up, each side by itself ================= */
  {const st={...base(),open:1,in:[]},L=['plate','board','tray','knife'],XY={plate:[-214,706],board:[4,716],tray:[-206,924],knife:[40,900]},wet=[];let sd=0;const gone8=()=>[...st.in,...wet],all=()=>gone8().length===4,bs=[520,850];
   await scene(1290,{W:1100,H:1750,box:SB(),bg:'#e9c795',say:'Before bed, the washing up.',sub:`The dishwasher is for ${o.dw}, and the basin is for ${H}.`,
    back:()=>sink({...st,sp:[],cl:st.cl})+`<clipPath id="bs8"><path d="M330 380H1100V790H330Z"/></clipPath><g clip-path="url(#bs8)">${sd?'':wet.map((k,i)=>`<g transform="translate(${bs[i]} 800)">${DISH[k]()}</g>`).join('')}</g>`+(wet.length&&!sd?[460,540,640,720,800,900,960].map((x,i)=>`<circle cx="${x}" cy="${782+i%2*12}" r="${20+i%3*6}" fill="#fff" stroke="#8fc0d6" stroke-width="2" opacity=".93"/>`).join(''):'')
      +(sd?`<g transform="translate(-160 900)">${DISH[H==='meat'?'board':'plate']()}</g><g transform="translate(60 900)">${DISH[H==='meat'?'knife':'tray']()}</g>`:''),
    things:()=>[...L.filter(k=>!gone8().includes(k)).map(k=>{const[x,y]=XY[k];return T(k,DNAME[k],x-106,y-180,212,196,sh(x,y,170)+`<g transform="translate(${x} ${y})">${DISH[k]()}</g>`)}),
     all()&&st.open?T('dw','The dishwasher. I close it and start it',DW[0],DW[1],DW[2],DW[3]-20,'',{still:1,tap:ui=>{st.open=0;st.on=1;A.noise(300,.25,.3,0,.7);A.noise(420,2.4,.1,.3,.5,'lowpass',700);ui.say(sd?'Both sides are done.':'');ui.draw()}}):null,
     all()&&!sd?T('sponge',`The ${H} sponge`,480,826,220,200,sponge(H,590,976),{still:1,tap:ui=>{sd=1;A.water();ui.say(st.on?'Both sides are done.':'');ui.draw()}}):null],
    places:()=>({dw:[DW[0],DW[1],DW[2],DW[3]-20,'The dishwasher'],sink:[...BAS,'The basin']}),
    drop:(k,p,ui)=>{const s=p==='dw'?o.dw:H;if(DSIDE[k]!==s)return no(ui,`${DNAME[k]} is for ${DSIDE[k]}, and ${p==='dw'?'the dishwasher':'the basin'} is for ${s}.`);(p==='dw'?st.in:wet).push(k);p==='dw'?A.tone(1250,.12,.05):A.water();ui.say(all()?'Now I start the dishwasher, and wash the rest by hand.':'');return true},
    front:()=>sponge(o.dw,DW[0]+DW[2]/2+240,990)+(all()&&!sd?'':sponge(H,590,976)),bar:()=>sd&&st.on?['Good night',ui=>ui.done(1)]:null});if(gone())return}
  yearEnd('Two sides of my kitchen',[`The ${o.top==='meat'?'top oven is for meat, the lower one':'lower oven is for meat, the top one'} for milk. The dishwasher is for ${o.dw}.`,'The onion from the meat board waits for a meat meal.','I said Hamotzi on the pizza.'],'Set it up again',()=>openYear(S.who,'sides'))})()}}
