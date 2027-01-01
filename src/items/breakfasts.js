/* ===== BREAKFAST: which bracha, and what comes first when there are two foods. From Sam's book, 6.2 and 6.3 =====
   I take the food to my table, say its bracha, then eat. On Monday the character says why; on Tuesday the player chooses.
   b before, a after, no: the other choices and why they are wrong. A food without its pictures doesn't appear */
const FOOD={
 apple:{b:'haetz',n:'an apple',m:'my apple',g:'I’ve finished my apple',f:'fruit',p:'ap',hz:2600,why:'An apple grows on a tree, so its bracha is Borei Pri Ha’etz.',no:[['shehakol','Shehakol is for foods without a bracha of their own.'],['hamotzi','Hamotzi is for bread.']]},
 yoghurt:{b:'shehakol',n:'yoghurt',m:'my yoghurt',g:'I’ve finished my yoghurt',f:'yoghurt',p:'yo',hz:700,why:'Yoghurt is made from milk, and its bracha is Shehakol.',no:[['haetz','That one is for fruit that grows on trees.'],['hamotzi','Hamotzi is for bread.']]},
 banana:{b:'haadamah',n:'a banana',m:'my banana',g:'I’ve finished my banana',f:'banana',p:'ba',hz:900,why:'A banana doesn’t grow on a tree. It grows from the ground, so its bracha is Borei Pri Ha’adamah.',no:[['haetz','The plant looks like a tree. For a banana I say Ha’adamah.'],['shehakol','A banana has a bracha of its own.']]},
 rusk:{b:'mezonot',a:'hamichyah',n:'a rusk',m:'my rusk',g:'I’ve finished my rusk',f:'rusks',p:'ru',hz:1900,why:'A rusk is made from grain, but it isn’t bread. Its bracha is Borei Minei Mezonot.',no:[['hamotzi','Hamotzi is for bread. A rusk is more like a biscuit.'],['haadamah','Grain grows from the ground, but food made from it has its own bracha.']]},
 juice:{b:'shehakol',n:'orange juice',m:'my orange juice',g:'I’ve finished my orange juice',f:'juice',p:'oj',hz:420,drink:1,why:'An orange is Ha’etz, but its juice is a drink. Its bracha is Shehakol.',no:[['haetz','An orange is Ha’etz. Its juice is Shehakol.'],['haadamah','I’m drinking the juice. For that I say Shehakol.']]}};
/* Cereal, from the cupboard over the counter. Sam, 1 January 2027: "Yes", "Give options". Three whose brachot differ, before or after. Peninei Halacha, Berakhot:
   6:13 granola: "ברכתם 'מזונות' ו'על המחיה'", and note 13: a little milk with it is covered by the bracha.
   8:12 cornflakes: "כיוון שהתירס רוסק ומראהו השתנה מאוד, מברכים 'שהכל'". 10:4 afterwards Borei Nefashot.
   8:13 cooked rice: Mezonot, because it feeds as grain does, and afterwards only Borei Nefashot, because it isn't one of the seven kinds.
   6:1, 10:4 and 11:9 there is a bracha afterwards when I eat as much as half an egg, within seven minutes. A bowl is more than that.
   No cereal is Ha'adamah here: 8:13 gives two opinions on popped maize, and 6:13 two on what is said after toasted whole grains.
   They are kept apart from FOOD, so that the Bracha Chicken doesn't ask about them. made: what the box says, aft: why this bracha comes afterwards */
const CER={gran:{b:'mezonot',a:'hamichyah',n:'granola',m:'my granola',p:'ce_gran',hz:1700,box:'Granola',c:'#c98a3c',made:'Oats, honey and almonds.',why:'Granola is made from oats, one of the five grains, so its bracha is Borei Minei Mezonot.',sub:'It covers the little milk too. Peninei Halacha, Berakhot 6:13',aft:'I’ve eaten grain, and more of it than half an egg. Afterwards I say Al Hamichyah.',as:'Peninei Halacha, Berakhot 6:13 and 11:9',no:[['haadamah','Oats grow from the ground, but food made from grain has its own bracha.'],['shehakol','Shehakol is for foods without a bracha of their own.']]},
 corn:{b:'shehakol',n:'cornflakes',m:'my cornflakes',p:'ce_corn',hz:2100,box:'Cornflakes',c:'#4f8a6a',made:'Maize, crushed and rolled into flakes.',why:'The maize is crushed until it doesn’t look like maize any more, so the bracha is Shehakol.',sub:'Peninei Halacha, Berakhot 8:12',aft:'After cornflakes I say Borei Nefashot.',as:'Peninei Halacha, Berakhot 10:4',no:[['haadamah','Maize on the cob is Ha’adamah. Crushed into flakes, it’s Shehakol.'],['mezonot','Maize isn’t one of the five grains.']]},
 rice:{b:'mezonot',n:'rice porridge',m:'my rice porridge',p:'ce_rice',hz:500,box:'Rice',c:'#5b86b5',made:'I cook it in milk.',why:'Rice isn’t one of the five grains, but it feeds me as they do. Cooked rice is Borei Minei Mezonot.',sub:'Peninei Halacha, Berakhot 8:13',aft:'Afterwards it’s Borei Nefashot, because rice isn’t one of the seven kinds.',as:'Peninei Halacha, Berakhot 8:13',no:[['haadamah','Cooked rice feeds me as grain does, so its bracha is Mezonot.'],['hamotzi','Hamotzi is for bread.']]}};
/* the bowl, drawn: st 0 full, 1 half eaten, 2 empty but for some milk. Nothing in it: kind is '' */
function CEBOWL(kind,st,milk=1){let b='';const N={0:34,1:15,2:0}[st],ry=25-st*4,rx=104-st*16,cy=66+st*7;
 if(kind)for(let i=0;i<N;i++){const t=i*2.4,q=Math.sqrt((i+.5)/N),x=150+rx*.88*q*Math.cos(t),y=cy+ry*.8*q*Math.sin(t)-(st?0:5*(1-q)),a=(i*47)%180;
  b+=kind==='gran'?(i%5===2?`<ellipse cx="${x}" cy="${y}" rx="10" ry="5" transform="rotate(${a} ${x} ${y})" fill="#f0d3a2" stroke="#8a5a2c" stroke-width="2"/>`:`<path d="M-9 2Q-11 -7 -2 -7Q8 -9 10 -1Q9 7 0 7Q-7 8 -9 2Z" transform="translate(${x} ${y}) rotate(${a%40})" fill="${i%2?'#c08a48':'#a86f34'}" stroke="#6b4222" stroke-width="2"/>`)
   :kind==='corn'?`<path d="M-13 3Q-12 -8 0 -8Q13 -7 13 2Q5 -3 0 4Q-7 9 -13 3Z" transform="translate(${x} ${y}) rotate(${a%70-35})" fill="${i%2?'#f2bd4a':'#e5a32f'}" stroke="#a86f1c" stroke-width="2"/>`
   :`<ellipse cx="${x}" cy="${y}" rx="8" ry="3.500" transform="rotate(${a} ${x} ${y})" fill="#fffdf4" stroke="#cbb98e" stroke-width="1.600"/>`}
 const wet=kind&&(milk||st)?`<ellipse cx="150" cy="${cy}" rx="${rx}" ry="${ry}" fill="${kind==='rice'&&st<2?'#f3e7c8':'#fffef8'}" stroke="#d8cdb4" stroke-width="2"/>`:'';
 return`<path d="M18 62Q28 168 104 184H196Q272 168 282 62Z" fill="#f6f1e6" stroke="#3a5a86" stroke-width="6" stroke-linejoin="round"/><path d="M34 112Q150 150 266 112" fill="none" stroke="#7fa0c8" stroke-width="7"/><ellipse cx="150" cy="62" rx="133" ry="39" fill="#fffdf6" stroke="#3a5a86" stroke-width="6"/><ellipse cx="150" cy="65" rx="118" ry="31" fill="#e6ddca"/>${wet}${b}`}
for(const k in CER)for(const i of[0,1,2]){IMG[CER[k].p+i]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="600" height="400">${CEBOWL(k,i)}</svg>`);META[CER[k].p+i]=[300,200]}
/* a box with its name on it, and nobody's brand. Its foot is at 0,0 */
const CEBOX=k=>{const q=CER[k];return`<ellipse cy="-2" rx="62" ry="7" fill="#3a2010" opacity=".28"/><path d="M52 -170L66 -180V-10L52 0Z" fill="${q.c}" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/><path d="M52 -170L66 -180V-10L52 0Z" fill="#000" opacity=".2"/><path d="M-52 -170H52L66 -180H-38Z" fill="${q.c}" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/><path d="M-52 -170H52V0H-52Z" fill="${q.c}" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/><path d="M-46 -152H46V-118H-46Z" fill="#fff6e2" stroke="#3a2417" stroke-width="2"/><text y="-129" text-anchor="middle" font-size="${q.box.length>8?16:20}" font-weight="700" fill="#2a1c22">${q.box}</text><svg x="-46" y="-96" width="92" height="61" viewBox="0 0 300 200">${CEBOWL(k,0)}</svg>`};
const had=k=>(F().eaten||{})[k],have=k=>!!IMG[(FOOD[k].pics||[FOOD[k].p+'0'])[0]],/* Sam, 31 December: all the food is there from the start, as it used to be */twoOk=()=>S.day===2&&!had('apple')&&!had('yoghurt');
/* ===== the fridge, the table and the cup. Sam, 31 December: "during the week we'll open the fridge too, that's how we'll get the yoghurt etc.",
   "I choose by tapping the thing, not a text button", "don't ask me in text ... what I eat" =====
   What is in the fridge on a weekday, and which food each shelf's thing is. The salad and the pot are Shabbat's. The milk is for coffee */
const FR_IN=['juice','milk','yog','cheese','apples'],FR_IS={juice:'juice',yog:'yoghurt',cheese:'chee',apples:'apple'},
 /* on my table (ml_home): how wide each picture is painted, and how far down the picture the thing's foot is */
 TABW={apple:[190,.97],yoghurt:[200,.93],banana:[215,.94],rusk:[205,.98],juice:[190,.99],chee:[150,1],crack:[100,1],sweet:[92,1],gran:[236,.95],corn:[236,.95],rice:[236,.95],gjuice:[62,1],dnut:[122,1],coffee:[122,.91]},
 COFFEE=()=>({b:'shehakol',a:'x',m:'my coffee',drink:1,hz:420,pics:[0,0,1].map(i=>i?'tea_cup0':'tea_cup'+(F().cof===2?4:3))}),
 onTable=k=>k==='coffee'?COFFEE():FOOD[k]||CER[k],Cap1=t=>t[0].toUpperCase()+t.slice(1);
/* from a close picture, back onto my feet in the kitchen */
function kitchenAgain(){run++;mode='play';document.body.className='';shut();$('#shul').style.display='none';$('#stage').style.visibility='';busy=false;objects.s='';build();place(true);save();S.day===1?hint(true):cap('')}
/* the kitchen's loose things, drawn again behind the open fridge */
const kitLoose=()=>pic('o_natla',425,424,56,49)+(have('rusk')?pic('rjar',960,433,30,41):'');
/* I open the fridge and take what I want. On Tuesday an apple and yoghurt can come out together */
async function atFridge(){if(!clean())return needWash('eat');const my=++run,gone=()=>my!==run,took=[];let milk=0;A.latch();
 for(;;){const can=Object.keys(FR_IS).filter(g=>{const k=FR_IS[g];return have(k)&&!had(k)&&!took.includes(k)&&(!took.length||k==='apple'||k==='yoghurt')});
  easel(1200,800,600,roomPic('kit','')+kitLoose()+fridgeOpen({lit:true,items:FR_IN.filter(g=>!took.includes(FR_IS[g])&&!(milk&&g==='milk'))})+(milk?'':(took.length?TP('shut',0,0,1200,800,'The table').replace(/<circle[^>]*>/,''):'')+fridgeSpots([...can,...(F().cof===1?['milk']:[])])+fridgeDoor()));fridgeNear();
  if(milk){await wait(700);if(gone())return;break}
  const g=await pickOne('','',[]);if(gone())return;if(g==='shut')break;A.tick();
  if(g==='f_milk'){milk=1;F().cof=2;A.water();continue}
  took.push(FR_IS[g.slice(2)]);if(!(twoOk()&&took.length===1&&(took[0]==='apple'||took[0]==='yoghurt')))break}
 A.latch();if(took.length>1&&!knows('order')){kitchenAgain();return learnFirst('order')}
 took.length?atTable(took):milk?atTable(['coffee']):kitchenAgain()}
/* my table. What I eat stands on it. I tap it for its bracha, and then to eat. With two, I tap the one I bless first */
async function atTable(ks){const my=++run,gone=()=>my!==run,T=MTAB.home,P=ks.length>1?[[322,1122],[586,1122]]:[T[1][0]],st={},cof=ks[0]==='coffee';ks.forEach(k=>st[k]=0);
 const pics=k=>onTable(k).pics||[0,1,2].map(i=>onTable(k).p+i),one1=k=>pics(k).every(n=>n===pics(k)[0]),
  draw=(tap=[])=>{let s='';ks.forEach((k,i)=>{if(st[k]==null)return;const q=onTable(k),n=pics(k)[st[k]],z=one1(k)?1-st[k]*.25:1,[x,y]=P[i],w=mWide('ml_home',n,x,y,TABW[k][0])*z,h=w*META[n][1]/META[n][0],ok=tap.includes(k),W=Math.max(w,112),Hh=Math.max(h,112);
    s+=`<g data-pic="${n}" ${ok?`class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${Cap1(q.m)}"`:`data-on="${k}"`}><ellipse cx="${x}" cy="${y-3}" rx="${w*.3}" ry="${Math.max(7,h*.06)}" fill="#3a2010" opacity=".26"/>${pic(n,x-w/2,y-h*TABW[k][1],w,h)}${cof&&st[k]<2?`<g transform="translate(${x-46} ${y-h*.68-76}) scale(1.7)">${STEAMK()}</g>`:''}${ok?`<rect x="${x-W/2}" y="${y-Hh}" width="${W}" height="${Hh}" fill="transparent"/>`:''}</g>`});
   easel(...META.ml_home,450,pic('ml_home',0,0,...META.ml_home)+s);Z=[...T[2]];shulFit()},
  /* the bracha, and then every tap is a bite */
  eatOne=async k=>{const q=onTable(k),ps=pics(k);
   if(!cof&&S.day===2){draw();await until('eat','Which bracha do I say?','',shuffle([[q.b],...q.no]).map(([b])=>[b,SAY[b].n]),q.b,Object.fromEntries(q.no));if(gone())return}
   cap('');await sayIt(q.b);if(gone())return;
   while(st[k]<ps.length-1){draw([k]);await pickOne('','',[]);if(gone())return;if(q.drink)for(let i=0;i<3;i++)A.noise(420,.12,.12,i*.22,.7,'lowpass',700);else for(let i=0;i<3;i++)A.noise(q.hz,.13,.16,i*.2,.8);st[k]++}
   if(one1(k))st[k]=null;draw();await wait(700);if(gone())return;if(!cof)F().eaten={...F().eaten,[k]:1}};
 if(ks.length>1){let c='',c2='';for(;;){draw(ks);const g=await pickOne(c,c2,[]);if(gone())return;if(g==='apple')break;A.no();helped('eat');c='The usual order is Ha’etz first, and then Shehakol.';c2='Mishnah Berurah 211:15'}
  await eatOne('apple');if(gone())return;draw(['yoghurt']);await pickOne('','',[]);if(gone())return;await eatOne('yoghurt');if(gone())return}
 else{draw(ks);await pickOne(S.day===1&&!cof?onTable(ks[0]).why:'',S.day===1?onTable(ks[0]).sub||'':'',[]);if(gone())return;await eatOne(ks[0]);if(gone())return}
 /* what I say afterwards. On Monday I say it; on Tuesday I remember it. Nothing after coffee that is sipped, as Sam ruled for tea (31 December) */
 if(!cof){const right=ks.length>1?'nefashot':onTable(ks[0]).a||'nefashot',what=ks.length>1?'my apple and yoghurt':onTable(ks[0]).m;
  if(S.day===2){await until('eat',`I’ve finished ${what}. What do I say now?`,'',shuffle([['nefashot','Borei Nefashot'],['bentch','Birkat Hamazon'],ks[0]==='rice'?['hamichyah',SAY.hamichyah.n]:right==='nefashot'||right==='x'?['x','Nothing, for this food']:[right,SAY[right].n]]),right,{bentch:'Birkat Hamazon is for a meal with bread.',nefashot:right==='x'?'After a few sweets there’s no bracha.':right==='algefen'?'Grape juice comes from the vine, so it has its own bracha afterwards.':'This is made from grain, so it has its own bracha afterwards.',x:'There’s a short bracha to say afterwards.',hamichyah:'Rice isn’t one of the five grains, so afterwards it’s Borei Nefashot.'});if(gone())return}
  if(S.day===1&&ks.length<2&&onTable(ks[0]).aft){const q=onTable(ks[0]);await okay(q.aft,q.as,'Say it');if(gone())return}
  if(right!=='x'){cap('');await sayIt(right);if(gone())return}
  F().ate=1;did('eat');if(ks.length>1){played('food');F().two=1}}
 else{F().cof=3;S.t+=5}
 kitchenAgain();if(cof&&!F().davened)cap('I may drink coffee before davening.','Peninei Halacha, Tefillah 12:7')}
function eat(k){const q=FOOD[k];if(had(k))return cap('I’ve had enough '+q.f+' for now.');if(!clean())return needWash('eat');atTable([k])}
/* cereal: the cupboard, the box, the bowl or the pot, and the milk from the fridge. Then my table. One bowl in a morning */
async function atCereal(){if(Object.keys(CER).some(had))return cap('I’ve had enough cereal for now.');if(!clean())return needWash('eat');const my=++run,gone=()=>my!==run;let q;A.latch();
 /* the doors over the counter on the left, open. The painted cupboard is at 300 to 458 across and 207 to 368 down */
 box7(1200,800,roomPic('kit','')+kitLoose()+`<path d="M300 207H458V368H300Z" fill="#7a5230" stroke="#3a2417" stroke-width="3"/><path d="M306 213H452V300H306Z" fill="#94683f"/><path d="M300 352H458V368H300Z" fill="#c99a68" stroke="#3a2417" stroke-width="2"/><path d="M300 207L262 196V378L300 368Z" fill="#c99a68" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/><path d="M458 207L496 196V378L458 368Z" fill="#c99a68" stroke="#3a2417" stroke-width="3" stroke-linejoin="round"/>`
  +Object.keys(CER).map((k,i)=>thing7(k,CER[k].box,304+i*51,262,48,94,`<g transform="translate(${326+i*51} 353) scale(.4 .5)">${CEBOX(k)}</g>`)).join(''),[262,196,234,184]);
 const k=await pickOne('Which one shall I have?','',[]);if(gone())return;A.tick();const Q=CER[k];
 const BACK=`<rect x="-900" y="-900" width="2600" height="1160" fill="#d9c3a0"/><image href="${IMG.view}" x="189" y="-282" width="770" height="513" preserveAspectRatio="none"/><image href="${IMG.kit}" x="-100" y="-520" width="1620" height="1080"/><g transform="translate(-100 -520) scale(1.35)">${fridgeArt()}</g>`+wood7(300)+'<path d="M-2000 300H2800" stroke="#3a2417" stroke-width="4"/>',
  /* the pot for the rice: n grains, with the milk (wet), cooked (on) */
  POT=(wet,on,n=18)=>`<path d="M270 352V486Q274 522 312 522H488Q526 522 530 486V352Z" fill="#b9c1cb" stroke="#3a2417" stroke-width="4"/><path d="M270 400H232V372H270M530 400H568V372H530" fill="none" stroke="#3a2417" stroke-width="12" stroke-linejoin="round"/><ellipse cx="400" cy="352" rx="130" ry="36" fill="#dfe4ea" stroke="#3a2417" stroke-width="4"/><ellipse cx="400" cy="358" rx="112" ry="26" fill="${on?'#f3e7c8':wet?'#fffef8':'#aab3bf'}"/>${[...Array(n)].map((_,i)=>{const t=i*2.4,q=Math.sqrt((i+.5)/18);return`<ellipse cx="${400+96*q*Math.cos(t)}" cy="${358+20*q*Math.sin(t)}" rx="8" ry="3.500" transform="rotate(${i*47%180} ${400+96*q*Math.cos(t)} ${358+20*q*Math.sin(t)})" fill="#fffdf4" stroke="#cbb98e" stroke-width="1.600"/>`}).join('')}`;
 /* the bowl on the counter, or for rice the pot. I tap the box, and it pours */
 const counter=(st,tap)=>box7(800,700,BACK+`<ellipse cx="520" cy="588" rx="150" ry="16" fill="#3a2010" opacity=".28"/>${k==='rice'?`<g transform="translate(130 70)">${POT(0,0,st?18:0)}</g>`:`<svg x="360" y="380" width="320" height="213" viewBox="0 0 300 200">${CEBOWL(st?k:'',0,0)}</svg>`}`+(tap?thing7('box',Q.box,80,240,250,360,`<g transform="translate(200 590) scale(1.9)">${CEBOX(k)}</g>${dot7(200,380)}`):`<g transform="translate(200 590) scale(1.9)">${CEBOX(k)}</g>`),[40,180,680,440]);
 counter(0,1);await pickOne(Q.box+'.',Q.made,[]);if(gone())return;for(let i=0;i<4;i++)A.noise(2600,.16,.1,i*.13,.7);counter(1);cap('');await wait(rewinding()?0:900);if(gone())return;
 /* the milk */
 A.latch();const fr=it=>{easel(1200,800,600,roomPic('kit','')+kitLoose()+fridgeOpen({lit:true,items:it})+(it.includes('milk')?fridgeSpots(['milk']):''));fridgeNear()};fr(FR_IN);
 await pickOne('Now the milk.','',[]);if(gone())return;A.water();fr(FR_IN.filter(g=>g!=='milk'));cap('');await wait(rewinding()?0:700);if(gone())return;
 if(k==='rice'){const hob=on=>box7(800,700,BACK+'<path d="M210 560H590V626H210Z" fill="#3c404a" stroke="#3a2417" stroke-width="4"/><path d="M190 540H610V566H190Z" fill="#565b67" stroke="#3a2417" stroke-width="4"/>'+(on?[-50,-18,18,50].map((x,j)=>`<path class="st7" style="animation-delay:-${j*.4}s" d="M${400+x} 540q-13 -16 0 -32q13 16 0 32z" fill="#4d8fd6"/>`).join(''):'')+thing7('pot','The pot',240,280,320,250,POT(1,on)+dot7(400,440))+(on?`<g transform="translate(360 220) scale(2.2)" pointer-events="none">${STEAMK()}</g>`:''),[170,200,460,440]);
  hob(0);await pickOne('The rice and the milk are in the pot.','I light the stove.',[]);if(gone())return;A.click();hob(1);S.t+=20;$('#clk').textContent=clock();await pickOne('It has cooked until the rice is soft.','',[]);if(gone())return;A.water()}
 atTable([k])}
/* two foods at once, straight to the table: the chapter and the book both come here. Sam: Ha'etz comes before Shehakol */
function twoFoods(){if(!knows('order'))return learnFirst('order');if(!clean())return needWash('eat');atTable(['apple','yoghurt'])}
/* coffee: the kettle, then a mug from the shelf. Milk is in the fridge.
   Before davening it is allowed, and black. Peninei Halacha, Tefillah 12:7: "הרגיל לשתות תה או קפה בבוקר... מותר לו לשתותם לפני התפילה... אבל לא יוסיף חלב בקפה. ומי שבלא חלב אינו יכול לשתות... מותר לו" */
async function boil(){const f=F();if(f.boil||busy)return;if(noCoffee())return cap('No coffee this month.','There’s cold water.');if(!f.modeh)return nudge('I’d like to say '+MA()+' first.');if(!clean())return needWash('have some coffee');busy=true;A.water();await wait(1000);f.boil=1;for(let i=0;i<4;i++)A.noise(2600+i*500,.6,.03+i*.012,i*.4,.6);objects();hots();save();await wait(700);busy=false}
function pour(){const f=F();if(f.cof)return;f.cof=1;A.water();objects();hots();save()}
/* steam, over the kettle or the cup, in the room */
const STEAMK=()=>`<g fill="none" stroke-linecap="round">${[['M12 46c-6-9 6-15 0-26',0],['M22 44c-6-10 6-17 0-30',-1.1],['M31 46c-6-9 6-15 0-26',-2.2]].map(([d,t])=>`<g class="stk" style="animation-delay:${t}s"><path d="${d}" stroke="#8c7a66" stroke-width="5" opacity=".45"/><path d="${d}" stroke="#fff" stroke-width="3"/></g>`).join('')}</g>`,
 steam=(x,y)=>`<svg class="stw" viewBox="0 0 40 50" style="left:${px(x-20)};top:${px(y-50)};width:${px(40)};height:${px(50)}">${STEAMK()}</svg>`,
 brew=()=>{const f=F(),c=f.cof===1||f.cof===2,w=32,h=w*271/226;return(f.boil&&!f.cof?steam(2533+772,420):'')+(f.mach?machCup():c?im('tea_cup'+(f.cof+2),2533+800-w/2,485-h*.91,w,h)+steam(2533+798,485-h*.62):'')+(have('banana')&&!had('banana')&&!here('banana')?im('ba0',2533+848-17,458,34,34*298/420):'')};
document.head.insertAdjacentHTML('beforeend','<style>#objs .stw{position:absolute;overflow:visible}.stk{animation:stm 3.4s ease-in-out infinite;filter:blur(.6px)}</style>');
