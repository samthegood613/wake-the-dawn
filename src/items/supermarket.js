/* the supermarket. Sam's book, 6.12. ChatGPT's design, aisle and products. Every name and mark here is made up, except the UOS's.
   Sam, 31 December: "I asked the UOS and they said I can use their mark for this game." It is redrawn from the one in his own kashrut guide (art/uos.webp).
   Nobody else has given permission, so the other marks are made up */
const shopMessage=['Noa · Shopping','I’m having friends for supper. Could you pick up crackers, grape juice, cheese and sweets? Please check that they’re kosher.',[['I’ll go this morning','Thank you! That’s a big help.'],['Can it wait a bit?','Of course. Any time before supper.']]];
BOOKS.find(b=>b.id==='sa').l.push({id:'shop',t:'Buying kosher food',src:'Yoreh De’ah',p:[
 {h:'Looking for a hechsher',t:['Reading the ingredients isn’t enough. Flavourings, gelatine and colourings can come from non-kosher sources, and the equipment matters too.','I look for the Beth Din’s stamp, or a certification it approves. A plain K isn’t reliable.']},
 {h:'What always needs supervision',t:['Wine and grape juice, bread and cheese always need supervision.','I can look up a mark in the Beth Din’s kosher guide.']}]});
OPENS.shop={w:'I’m not sure how to tell which food is kosher.',go:'Go to the shops',f:()=>mission(going('shop')?'shop':'mine'),if:()=>F().davened&&(going('shop')||going('mine'))};
const MARK={kite:['A blue kite','<path d="M20 3L33 17L20 37L7 17z" fill="#2f6fa8"/><path d="M20 3V37M7 17H33" stroke="#fff" stroke-width="2"/>'],sun:['An orange sun','<g stroke="#d9782a" stroke-width="3.4" stroke-linecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M32 8l-3.5 3.5M8 32l3.5 -3.5"/></g><circle cx="20" cy="20" r="8" fill="#d9782a"/>'],K:['A plain K','<path d="M12 6V34M29 6L13 21M18 17L30 34" stroke="#4a3a55" stroke-width="5" stroke-linecap="round" fill="none"/>'],leaf:['A green leaf','<path d="M6 34Q4 8 34 6Q36 34 12 32" fill="#4f8b4a"/><path d="M6 36Q14 20 27 13" stroke="#fff" stroke-width="2.4" fill="none"/>'],'':['No mark','']},
 mark=(m,s)=>m?`<svg viewBox="0 0 40 40" width="${s||24}" height="${s||24}" role="img" aria-label="${MARK[m][0]}">${MARK[m][1]}</svg>`:'';
/* product: picture, where its blank label is (left, top, width, height in %), and three packets: name, ingredients, mark, and why not */
const SHOP=[
 {n:'crackers',g:'p_crack',l:[7,21.3,77.6,66.7],p:[['Bay Mill','Flour, sunflower oil, salt.','kite'],['Hillside','Flour, sunflower oil, salt.','','The ingredients look fine, but they don’t tell me about the equipment. I need a hechsher.'],['Crispwell','Flour, sunflower oil, salt.','K','A plain K isn’t reliable.']]},
 {n:'grape juice',g:'p_juice',l:[12.2,42.8,69.1,41.8],p:[['Vineyard','Pure grape juice.','kite'],['Old Barrel','Pure grape juice. Nothing added.','','It’s only grapes, but grape juice always needs supervision.'],['Sunny','Pure grape juice.','leaf','I can’t find a leaf in the guide. Grape juice always needs supervision.']]},
 {n:'cheese',g:'p_chee',l:[16.6,32.5,65.9,46.3],p:[['Meadow','Milk, salt, rennet.','sun'],['Farmhouse','Milk, salt, vegetarian rennet.','','Even with vegetarian rennet, cheese always needs supervision.'],['Creamery','Milk, salt, rennet.','K','A plain K isn’t reliable, and cheese always needs supervision.']]},
 {n:'sweets',g:'p_sweet',l:[14.6,31.3,70.8,40.8],p:[['Rainbow','Sugar, glucose, fish gelatine, colouring.','kite'],['Fizz','Sugar, glucose, gelatine, colouring.','','Gelatine and colourings can come from non-kosher sources. I need a hechsher.'],['Jolly','Sugar, glucose, colouring, flavouring.','leaf','I can’t find a leaf in the guide, so I don’t know who checked these.']]}];
/* the UOS's own mark, once its picture is here */
const UOS=IMG.uos?{n:'The UOS mark',i:`<svg x="0" y="0" width="40" height="40" viewBox="0 0 ${META.uos.join(' ')}"><image href="${IMG.uos}" width="${META.uos[0]}" height="${META.uos[1]}"/></svg>`}:null;
if(UOS)MARK.kite=[UOS.n,UOS.i];
const pack=(d,q,h,most)=>{const[w,H]=META[d.g];h=Math.min(h,most*H/w);return `<span class="pk" style="width:${h*w/H}px;height:${h}px"><img src="${IMG[d.g]}" alt=""><span style="left:${d.l[0]}%;top:${d.l[1]}%;width:${d.l[2]}%;height:${d.l[3]}%"><b style="font-size:${Math.min(h*w/H*d.l[2]/100/(q[0].length*.62),h*.1).toFixed(1)}px">${q[0]}</b>${mark(q[2],h*(q[2]==='kite'?.25:.17))}</span></span>`};
/* the problem comes before the book: two packets with the same ingredients */
function twoPackets(){const d=SHOP[0],P=shuffle([d.p[0],d.p[1]]),SEE={kite:'There’s a small mark on this one. What does it mean?','':'Nothing in here sounds wrong. Is that enough?'};
 panel(`<h2>A photo from Noa</h2><p>“I saw these at the shops yesterday. Which one should we buy?”</p><div class="two2 duo">${P.map((q,i)=>`<button data-k="${i}" aria-label="${q[0]}. ${MARK[q[2]][0]}">${pack(d,q,innerHeight<620?92:160,120)}<small>${q[1]}</small></button>`).join('')}</div><p class="soft" id="wt" role="status">They have the same ingredients.</p><button class="btn" data-a>I’m not sure. I’ll look it up</button>`,null,1);
 on('[data-k]',b=>{A.tick();document.querySelectorAll('#panel [data-k]').forEach(q=>q.setAttribute('aria-pressed',q===b));$('#wt').textContent=SEE[P[+b.dataset.k][2]];$('#panel [data-a]').textContent='I’d guess this one. I’ll look it up'});on('[data-a]',()=>{shut();walk(1740,()=>openBook('shop'))})}
/* turn a packet round, read it, and look in the guide. Both shopping trips use this */
function packets(gone){
 const small=()=>innerHeight<620;
 const guide=()=>new Promise(f=>{panel(`<h2>The Beth Din’s kosher guide</h2><div class="gd"><p>${mark('kite',44)}<span><b>${UOS?UOS.n:'Blue kite'}</b><br>The Beth Din’s own stamp</span></p><p>${mark('sun',44)}<span><b>Orange sun</b><br>A certification the Beth Din approves</span></p></div><p class="soft">${UOS?'The UOS gave permission for its mark. The other marks are made up for the game.':'These marks are made up for the game.'} In a real shop, I use my own Beth Din’s guide.</p><button class="btn" data-ok>Close the guide</button>`,0);document.body.className='pan sh';on('[data-ok]',f)});
 const choose=d=>new Promise(f=>{const P=shuffle(d.p),ps=h=>P.map((q,i)=>`<button data-k="${i}" aria-label="${q[0]}. ${MARK[q[2]][0]}">${pack(d,q,h,(Math.min(innerWidth,560)-84)/3)}</button>`).join('');
  const shelf=()=>{panel(`<h2>${d.n[0].toUpperCase()+d.n.slice(1)}</h2><p class="soft">Which packet shall I look at?</p><div class="shf">${ps(small()?104:132)}</div>`,0);document.body.className='pan sh';on('[data-k]',b=>{A.tick();look(P[+b.dataset.k])})};
  const look=(q,why)=>{panel(`<div class="lk1">${pack(d,q,small()?128:176,Math.min(innerWidth,560)*.4)}<div><h2>${q[0]}</h2><p><b>Ingredients</b><br>${q[1]}</p><p class="mk"><b>Mark</b><br>${q[2]?mark(q[2],30):''} ${MARK[q[2]][0]}</p></div></div><p class="soft why1" role="status">${why||''}</p><div class="list"><button class="btn" data-b>Put it in the trolley</button><div class="two"><button class="btn alt" data-s>Put it back</button><button class="btn alt" data-g>Open the guide</button></div></div>`,0);document.body.className='pan sh';
   on('[data-s]',()=>{A.tick();shelf()});on('[data-g]',async()=>{A.page?A.page():A.tick();await guide();if(!gone())look(q)});on('[data-b]',()=>{if(q[3]){A.no();helped('shop');return look(q,q[3])}A.good(3);f(q)})};shelf()});
 return choose}
async function atShop(gone){
 const IN=[],trolley=()=>IN.map((d,i)=>{const[w,h]=META[d.g],H=[190,190,104,130][SHOP.indexOf(d)],W=H*w/h;return pic(d.g,[378,548,398,488][i]-W/2,[968,955,1008,1000][i]-H,W,H)}).join('')+(IN.length?pic('trol',250,790,...META.trol):''),
  scene1=()=>view('aisle',450,`<g>${trolley()}</g>`);
 const choose=packets(gone);
 scene1();await okay('Noa needs crackers, grape juice, cheese and sweets.','','Take a trolley');if(gone())return;
 for(const d of SHOP){cap(IN.length?`${IN.length} of 4 in the trolley.`:'');const q=await choose(d);if(gone())return;IN.push(d);scene1();lookAt(450,820,1000);
  await okay(q[2]==='sun'?'The orange sun is in the guide. The Beth Din approves it.':`I found the Beth Din’s stamp on the ${d.n}.`,`${IN.length} of 4 in the trolley.`,IN.length<4?`Find the ${SHOP[IN.length].n}`:'Pay and go');if(gone())return}
 A.tone(988,.1,.08);A.tone(1319,.2,.07,.12);
 view('noadoor',450,`<g id="noa">${noaPic(1)}</g>`);lookAt(450,860,1000);await okay('Noa: “You found everything! Thank you. Now I can start cooking.”',S.who==='m'?'Leah and Josh are here already. Leah: “We’ll help her unpack.”':'','You’re welcome');
}
