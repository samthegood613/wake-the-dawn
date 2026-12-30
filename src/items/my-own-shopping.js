/* shopping for myself: a tester's idea. I buy what I like, check what comes in a packet, and find it all in my own kitchen */
const MINE={
 apple:['Apples','ap0'],banana:['Bananas','ba0'],bagel:['Bagels','bagel'],dnut:['Doughnuts','dnut'],crack:['Crackers','p_crack',0],chee:['Cheese','p_chee',2],juice:['Grape juice','p_juice',1],sweet:['Sweets','p_sweet',3]};
const bought=()=>LS.get('bought_'+S.who,[]);
/* on the counter at home: x, height and where it stands in the kitchen painting */
const PLACE={crack:[668,60,468],juice:[704,58,470],sweet:[734,44,472],chee:[795,26,480],banana:[848,22,482],bagel:[894,21,482],dnut:[938,22,482]};
const unpacked=()=>bought().filter(k=>PLACE[k]).map(k=>{const[x,h,y]=PLACE[k],g=MINE[k][1],w=h*META[g][0]/META[g][1];return im(g,2533+x-w/2,y-h,w,h)}).join('');
async function myShop(gone){
 const IN=[],choose=packets(gone),pos=[[372,968],[540,955],[452,985],[392,1008],[520,1002]],TH={crack:190,juice:190,chee:104,sweet:130,apple:96,banana:96,bagel:84,dnut:84},
  scene1=()=>view('aisle',450,`<g>${IN.map((k,i)=>{const[w,h]=META[MINE[k][1]],H=TH[k],W=H*w/h;return pic(MINE[k][1],pos[i][0]-W/2,pos[i][1]-H,W,H)}).join('')}${IN.length?pic('trol',250,790,...META.trol):''}</g>`);
 const pick=()=>new Promise(f=>{panel(`<h2>What do I feel like?</h2><div class="mys">${Object.keys(MINE).map(k=>`<button data-k="${k}" ${IN.includes(k)?'disabled class="in"':''}><img src="${IMG[MINE[k][1]]}" alt="">${MINE[k][0]}</button>`).join('')}</div>${IN.length?'<button class="btn" data-pay>Pay and go home</button>':''}`,0);document.body.className='pan sh';on('[data-k]',b=>{A.tick();f(b.dataset.k)});on('[data-pay]',()=>f(''))});
 scene1();
 while(IN.length<5){cap(IN.length?`${IN.length} in my trolley.`:'Today I’m shopping for myself.');lookAt(450,820,1000);const k=await pick();if(gone())return;if(!k)break;
  const n=MINE[k][2];if(n!=null){cap('Which one is kosher?');await choose(SHOP[n]);if(gone())return}else A.good(2);
  IN.push(k);scene1()}
 if(IN.length===5){lookAt(450,820,1000);await okay('My trolley is full.','','Pay and go home');if(gone())return}
 A.tone(988,.1,.08);A.tone(1319,.2,.07,.12);LS.set('bought_'+S.who,IN)}
