/* shopping for myself: a tester's idea. I buy what I like, check what comes in a packet, and find it all in my own kitchen */
const MINE={
 apple:['Apples','ap0'],banana:['Bananas','ba0'],bagel:['Bagels','bagel'],dnut:['Doughnuts','dnut'],crack:['Crackers','p_crack',0],chee:['Cheese','p_chee',2],juice:['Grape juice','p_juice',1],sweet:['Sweets','p_sweet',3]};
const bought=()=>LS.get('bought_'+S.who,[]);
/* on the counter at home: x, height and where it stands in the kitchen painting */
const PLACE={apple:[628,32,472],crack:[668,60,468],juice:[704,58,470],sweet:[734,44,472],chee:[795,26,480],banana:[848,22,482],bagel:[894,21,482],dnut:[938,22,482]};
/* what I bought, I can eat. Every bracha is from Rabbi Melamed's Peninei Halacha, Berakhot. Sam has ruled on the bagel and the sweets */
const one=g=>[g,g,g];/* one painting, which gets smaller with each bite */
Object.assign(FOOD,{
 /* 6:10, a doughnut fried in deep oil is a cooked food: Mezonot and Al Hamichyah, even as a meal */
 dnut:{b:'mezonot',a:'hamichyah',n:'a doughnut',m:'my doughnut',g:'I’ve finished my doughnut',f:'doughnuts',p:'dnut',pics:one('dnut'),hz:900,why:'A doughnut is made from grain and fried in deep oil. Its bracha is Borei Minei Mezonot.',no:[['hamotzi','Hamotzi is for bread. A doughnut is fried in oil, so it isn’t bread.'],['haadamah','Grain grows from the ground, but food made from it has its own bracha.']]},
 /* 6:2, crackers are pat haba'ah bekisnin: Mezonot and Al Hamichyah when I don't make a meal of them */
 crack:{b:'mezonot',a:'hamichyah',n:'some crackers',m:'my crackers',g:'I’ve finished my crackers',f:'crackers',p:'p_crack',pics:one('p_crack'),hz:2600,why:'Crackers are made from grain, and I’m having them as a snack. Their bracha is Borei Minei Mezonot.',no:[['hamotzi','Hamotzi is for bread. I’m only having a few crackers as a snack.'],['haadamah','Grain grows from the ground, but food made from it has its own bracha.']]},
 /* 8:3, cheese is Shehakol. 10:4, Borei Nefashot afterwards */
 chee:{b:'shehakol',n:'some cheese',m:'my cheese',g:'I’ve finished my cheese',f:'cheese',p:'p_chee',pics:one('p_chee'),hz:600,why:'Cheese is made from milk, and its bracha is Shehakol.',no:[['haetz','That one is for fruit that grows on trees.'],['hamotzi','Hamotzi is for bread.']]},
 /* 7:6, grape juice is Hagafen, like wine. 7:3 and 10:2, Al Hagefen afterwards */
 /* 8:11, sugar and sweets are Shehakol. Sam, 31 December: nothing is said after a few sweets */
 sweet:{b:'shehakol',a:'x',n:'a few sweets',m:'my sweets',g:'I’ve finished my sweets',f:'sweets',p:'p_sweet',pics:one('p_sweet'),hz:2000,why:'Sweets are made from sugar, and their bracha is Shehakol.',no:[['haetz','That one is for fruit that grows on trees.'],['hamotzi','Hamotzi is for bread.']]},
 gjuice:{b:'hagafen',a:'algefen',n:'grape juice',m:'my grape juice',g:'I’ve finished my grape juice',f:'grape juice',p:'p_juice',pics:one('p_juice'),hz:420,drink:1,why:'Grape juice comes from the vine, like wine. Its bracha is Borei Pri Hagafen.',no:[['shehakol','Most juice is Shehakol. Grape juice is like wine, and has its own bracha.'],['haetz','Grapes are Ha’etz. Their juice has the same bracha as wine.']]}});
/* 6:1, a bagel is baked dough, so it is bread: washing, Hamotzi and Birkat Hamazon */
const BAGEL={k:'bagel',t:'A bagel',my:'My bagel',pics:one('bagel'),g:'I’ve finished my bagel',no:'I’ve had enough bagel for now.'};
/* which food each thing is, and what it's called before davening */
const EATS={apple:['apple','An apple'],banana:['banana','A banana'],bagel:['bagel','A bagel'],dnut:['dnut','A doughnut'],crack:['crack','Crackers'],chee:['chee','Cheese'],juice:['gjuice','Grape juice'],sweet:['sweet','Sweets']};
const here=k=>bought().includes(k)&&!(EATS[k]&&(F().eaten||{})[EATS[k][0]]);
const size=k=>{const[x,h,y]=PLACE[k],g=MINE[k][1];return[2533+x,y,h*META[g][0]/META[g][1],h,g]};
const unpacked=()=>Object.keys(PLACE).filter(here).map(k=>{const[x,y,w,h,g]=size(k);return im(g,x-w/2,y-h,w,h)}).join('');
/* each one can be tapped where it stands */
Object.keys(EATS).forEach(k=>HS.push({id:'my_'+k,get x(){return size(k)[0]-24},get y(){return PLACE[k][2]-Math.max(PLACE[k][1],18)},w:44,get h(){return Math.max(PLACE[k][1],44)},get sx(){return size(k)[0]},n:'My '+MINE[k][0].toLowerCase(),if:()=>here(k),go:()=>F().davened?(k==='bagel'?bread(BAGEL):eat(EATS[k][0])):notYet(EATS[k][1])}));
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
