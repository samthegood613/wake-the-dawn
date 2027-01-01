/* ===== BREAKFAST: which bracha, and what comes first when there are two foods. From Sam's book, 6.2 and 6.3 =====
   Choose the bracha, say it, then eat. On Monday the character says why; on Tuesday the player chooses.
   b before, a after, no: the other choices and why they are wrong. A food without its pictures doesn't appear */
const FOOD={
 apple:{b:'haetz',n:'an apple',m:'my apple',g:'I’ve finished my apple',f:'fruit',p:'ap',hz:2600,why:'An apple grows on a tree, so its bracha is Borei Pri Ha’etz.',no:[['shehakol','Shehakol is for foods without a bracha of their own.'],['hamotzi','Hamotzi is for bread.']]},
 yoghurt:{b:'shehakol',n:'yoghurt',m:'my yoghurt',g:'I’ve finished my yoghurt',f:'yoghurt',p:'yo',hz:700,why:'Yoghurt is made from milk, and its bracha is Shehakol.',no:[['haetz','That one is for fruit that grows on trees.'],['hamotzi','Hamotzi is for bread.']]},
 banana:{b:'haadamah',n:'a banana',m:'my banana',g:'I’ve finished my banana',f:'banana',p:'ba',hz:900,why:'A banana doesn’t grow on a tree. It grows from the ground, so its bracha is Borei Pri Ha’adamah.',no:[['haetz','The plant looks like a tree. For a banana I say Ha’adamah.'],['shehakol','A banana has a bracha of its own.']]},
 rusk:{b:'mezonot',a:'hamichyah',n:'a rusk',m:'my rusk',g:'I’ve finished my rusk',f:'rusks',p:'ru',hz:1900,why:'A rusk is made from grain, but it isn’t bread. Its bracha is Borei Minei Mezonot.',no:[['hamotzi','Hamotzi is for bread. A rusk is more like a biscuit.'],['haadamah','Grain grows from the ground, but food made from it has its own bracha.']]},
 juice:{b:'shehakol',n:'orange juice',m:'my orange juice',g:'I’ve finished my orange juice',f:'juice',p:'oj',hz:420,drink:1,why:'An orange is Ha’etz, but its juice is a drink. Its bracha is Shehakol.',no:[['haetz','An orange is Ha’etz. Its juice is Shehakol.'],['haadamah','I’m drinking the juice. For that I say Shehakol.']]}};
const had=k=>(F().eaten||{})[k],have=k=>!!IMG[FOOD[k].p+'0'],/* Sam, 31 December: all the food is there from the start, as it used to be */twoOk=()=>S.day===2&&!had('apple')&&!had('yoghurt');
/* the bowl and the fridge can each hold two things */
function choose(...ks){ks=ks.filter(k=>have(k)&&!had(k));if(ks.length<2)return eat(ks[0]||arguments[0]);if(!clean())return needWash('eat');
 panel(`<h2>What shall I have?</h2><div class="two2">${ks.map(k=>`<button data-k="${k}"><img src="${IMG[FOOD[k].p+0]}" alt="">${FOOD[k].n[0].toUpperCase()+FOOD[k].n.slice(1)}</button>`).join('')}</div>`,null,1);on('[data-k]',b=>{shut();eat(b.dataset.k)})}
/* everything there is to eat, side by side */
const larder=small=>[...Object.keys(FOOD).filter(k=>have(k)&&!had(k)),...(small||had('bread')?[]:['bread'])],moreFood=()=>larder().length?'<button class="btn alt" data-mf>Have something else</button>':'';
function table(small){const ks=larder(small);if(!ks.length)return cap('I’ve had enough for now.');panel(`<h2>What shall I have?</h2><div class="two2">${ks.map(k=>`<button data-k="${k}"><img src="${IMG[k==='bread'?'br0':FOOD[k].p+0]}" alt="">${k==='bread'?'Bread':FOOD[k].n[0].toUpperCase()+FOOD[k].n.slice(1)}</button>`).join('')}</div>`,null,1);on('[data-k]',b=>{shut();b.dataset.k==='bread'?bread():eat(b.dataset.k)})}
/* say it, and eat it */
const eatIt=(k,done)=>{const q=FOOD[k];recite(q.b,async()=>{await bites(q.m[0].toUpperCase()+q.m.slice(1),q.pics||[0,1,2].map(i=>q.p+i),q.drink?'Tap to drink':'Tap to eat',()=>{for(let i=0;i<3;i++)A.noise(q.hz,.13,.16,i*.2,.8)});F().eaten={...F().eaten,[k]:1};objects();hots();done()})};
const fed=(g,more)=>{F().ate=1;did('eat');save();return()=>{if(unitDue())return unitNext();panel(`<h2>${g}</h2><p>I davened, I ate, and I’ve said thank you.</p><div class="list">${moreFood()}<button class="btn" data-a>What’s next?</button><button class="btn alt" data-b>Stay at home a little longer</button></div>`);on('[data-mf]',()=>{shut();table()});on('[data-a]',startDay);on('[data-b]',()=>{shut();go1('There’s no hurry.')})}};
/* which bracha? */
function askBracha(k,go,extra=''){const q=FOOD[k];panel(`<h2>I’ll have ${q.n}</h2><p class="soft" id="wt">Which bracha do I say?</p><div class="list">${shuffle([[q.b],...q.no]).map(([b])=>`<button class="btn alt" data-q="${b==='hamotzi'?'x':b}">${SAY[b].n}</button>`).join('')}${extra}</div>`,null,1);
 on('[data-q]',e=>{const b=e.dataset.q==='x'?'hamotzi':e.dataset.q;if(b===q.b){A.good(3);shut();go()}else{A.no();helped('eat');shake(e);e.style.opacity=.45;$('#wt').textContent=q.no.find(n=>n[0]===b)[1]}})}
function eat(k){const q=FOOD[k];if(had(k))return cap('I’ve had enough '+q.f+' for now.');if(!clean())return needWash('eat');
 const go=()=>eatIt(k,()=>{const end=fed(q.g);q.a==='x'&&S.day===1?end():after(q.m,end,q.a)});
 if(S.day===1){panel(`<h2>I’ll have ${q.n}</h2><p>${q.why}</p><button class="btn" data-x>Say the bracha</button>`,null,1);return on('.btn[data-x]',()=>{shut();go()})}
 const pair=(k==='apple'||k==='yoghurt')&&twoOk();
 askBracha(k,go,pair?`<button class="btn" data-two>Have ${k==='apple'?'yoghurt':'an apple'} with it</button>`:'');on('[data-two]',twoFoods)}
/* two foods at once. Sam: Ha'etz comes before Shehakol; if the player starts with the yoghurt, explain the usual order gently and carry on */
function twoFoods(){if(!knows('order'))return learnFirst('order');panel(`<h2>An apple and yoghurt</h2><p id="wt">They’re both in front of me. Which one do I say a bracha on first?</p><div class="two2">${shuffle(['apple','yoghurt']).map(k=>`<button data-k="${k}"><img src="${IMG[FOOD[k].p+0]}" alt="">${k==='apple'?'The apple':'The yoghurt'}</button>`).join('')}</div>`,null,1);
 const go=()=>askBracha('apple',()=>eatIt('apple',()=>askBracha('yoghurt',()=>eatIt('yoghurt',()=>{played('food');const end=fed('I’ve finished breakfast');after('my apple and yoghurt',()=>{F().two=1;end()})}))));
 on('[data-k]',b=>{const first=b.dataset.k==='apple';if(first)A.good(3);else{A.tick();helped('eat')}$('#wt').textContent=first?'Ha’etz comes first, and then Shehakol.':'The usual order is Ha’etz first, and then Shehakol. So I’ll start with the apple.';$('#panel .two2').outerHTML='<button class="btn" data-ok>Start with the apple</button>';on('[data-ok]',()=>{shut();go()})})}
