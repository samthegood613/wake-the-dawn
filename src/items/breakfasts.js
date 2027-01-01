/* ===== BREAKFAST: which bracha, and what comes first when there are two foods. From Sam's book, 6.2 and 6.3 =====
   I take the food to my table, say its bracha, then eat. On Monday the character says why; on Tuesday the player chooses.
   b before, a after, no: the other choices and why they are wrong. A food without its pictures doesn't appear */
const FOOD={
 apple:{b:'haetz',n:'an apple',m:'my apple',g:'I’ve finished my apple',f:'fruit',p:'ap',hz:2600,why:'An apple grows on a tree, so its bracha is Borei Pri Ha’etz.',no:[['shehakol','Shehakol is for foods without a bracha of their own.'],['hamotzi','Hamotzi is for bread.']]},
 yoghurt:{b:'shehakol',n:'yoghurt',m:'my yoghurt',g:'I’ve finished my yoghurt',f:'yoghurt',p:'yo',hz:700,why:'Yoghurt is made from milk, and its bracha is Shehakol.',no:[['haetz','That one is for fruit that grows on trees.'],['hamotzi','Hamotzi is for bread.']]},
 banana:{b:'haadamah',n:'a banana',m:'my banana',g:'I’ve finished my banana',f:'banana',p:'ba',hz:900,why:'A banana doesn’t grow on a tree. It grows from the ground, so its bracha is Borei Pri Ha’adamah.',no:[['haetz','The plant looks like a tree. For a banana I say Ha’adamah.'],['shehakol','A banana has a bracha of its own.']]},
 rusk:{b:'mezonot',a:'hamichyah',n:'a rusk',m:'my rusk',g:'I’ve finished my rusk',f:'rusks',p:'ru',hz:1900,why:'A rusk is made from grain, but it isn’t bread. Its bracha is Borei Minei Mezonot.',no:[['hamotzi','Hamotzi is for bread. A rusk is more like a biscuit.'],['haadamah','Grain grows from the ground, but food made from it has its own bracha.']]},
 juice:{b:'shehakol',n:'orange juice',m:'my orange juice',g:'I’ve finished my orange juice',f:'juice',p:'oj',hz:420,drink:1,why:'An orange is Ha’etz, but its juice is a drink. Its bracha is Shehakol.',no:[['haetz','An orange is Ha’etz. Its juice is Shehakol.'],['haadamah','I’m drinking the juice. For that I say Shehakol.']]}};
const had=k=>(F().eaten||{})[k],have=k=>!!IMG[(FOOD[k].pics||[FOOD[k].p+'0'])[0]],/* Sam, 31 December: all the food is there from the start, as it used to be */twoOk=()=>S.day===2&&!had('apple')&&!had('yoghurt');
/* ===== the fridge, the table and the cup. Sam, 31 December: "during the week we'll open the fridge too, that's how we'll get the yoghurt etc.",
   "I choose by tapping the thing, not a text button", "don't ask me in text ... what I eat" =====
   What is in the fridge on a weekday, and which food each shelf's thing is. The salad and the pot are Shabbat's. The milk is for coffee */
const FR_IN=['juice','milk','yog','cheese','apples'],FR_IS={juice:'juice',yog:'yoghurt',cheese:'chee',apples:'apple'},
 /* on my table (ml_home): how wide each picture is painted, and how far down the picture the thing's foot is */
 TABW={apple:[190,.97],yoghurt:[200,.93],banana:[215,.94],rusk:[205,.98],juice:[190,.99],chee:[150,1],crack:[100,1],sweet:[92,1],gjuice:[62,1],dnut:[122,1],coffee:[122,.91]},
 COFFEE=()=>({b:'shehakol',a:'x',m:'my coffee',drink:1,hz:420,pics:[0,0,1].map(i=>i?'tea_cup0':'tea_cup'+(F().cof===2?4:3))}),
 onTable=k=>k==='coffee'?COFFEE():FOOD[k],Cap1=t=>t[0].toUpperCase()+t.slice(1);
/* from a close picture, back onto my feet in the kitchen */
function kitchenAgain(){run++;mode='play';document.body.className='';shut();$('#shul').style.display='none';$('#stage').style.visibility='';busy=false;objects.s='';build();place(true);save();S.day===1?hint(true):cap('')}
/* the kitchen's loose things, drawn again behind the open fridge */
const kitLoose=()=>pic('o_natla',425,424,56,49)+(have('rusk')?pic('rjar',957,424,36,50):'');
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
  draw=(tap=[])=>{let s='';ks.forEach((k,i)=>{if(st[k]==null)return;const q=onTable(k),n=pics(k)[st[k]],z=one1(k)?1-st[k]*.25:1,w=TABW[k][0]*z,h=w*META[n][1]/META[n][0],[x,y]=P[i],ok=tap.includes(k),W=Math.max(w,112),Hh=Math.max(h,112);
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
 else{draw(ks);await pickOne(S.day===1&&!cof?onTable(ks[0]).why:'','',[]);if(gone())return;await eatOne(ks[0]);if(gone())return}
 /* what I say afterwards. On Monday I say it; on Tuesday I remember it. Nothing after coffee that is sipped, as Sam ruled for tea (31 December) */
 if(!cof){const right=ks.length>1?'nefashot':onTable(ks[0]).a||'nefashot',what=ks.length>1?'my apple and yoghurt':onTable(ks[0]).m;
  if(S.day===2){await until('eat',`I’ve finished ${what}. What do I say now?`,'',shuffle([['nefashot','Borei Nefashot'],['bentch','Birkat Hamazon'],right==='nefashot'||right==='x'?['x','Nothing, for this food']:[right,SAY[right].n]]),right,{bentch:'Birkat Hamazon is for a meal with bread.',nefashot:right==='x'?'After a few sweets there’s no bracha.':right==='algefen'?'Grape juice comes from the vine, so it has its own bracha afterwards.':'This is made from grain, so it has its own bracha afterwards.',x:'There’s a short bracha to say afterwards.'});if(gone())return}
  if(right!=='x'){cap('');await sayIt(right);if(gone())return}
  F().ate=1;did('eat');if(ks.length>1){played('food');F().two=1}}
 else{F().cof=3;S.t+=5}
 kitchenAgain();if(cof&&!F().davened)cap('I may drink coffee before davening.','Peninei Halacha, Tefillah 12:7')}
function eat(k){const q=FOOD[k];if(had(k))return cap('I’ve had enough '+q.f+' for now.');if(!clean())return needWash('eat');atTable([k])}
/* two foods at once, straight to the table: the chapter and the book both come here. Sam: Ha'etz comes before Shehakol */
function twoFoods(){if(!knows('order'))return learnFirst('order');if(!clean())return needWash('eat');atTable(['apple','yoghurt'])}
/* coffee: the kettle, then a mug from the shelf. Milk is in the fridge.
   Before davening it is allowed, and black. Peninei Halacha, Tefillah 12:7: "הרגיל לשתות תה או קפה בבוקר... מותר לו לשתותם לפני התפילה... אבל לא יוסיף חלב בקפה. ומי שבלא חלב אינו יכול לשתות... מותר לו" */
async function boil(){const f=F();if(f.boil||busy)return;if(!f.modeh)return nudge('I’d like to say '+MA()+' first.');if(!clean())return needWash('have some coffee');busy=true;A.water();await wait(1000);f.boil=1;for(let i=0;i<4;i++)A.noise(2600+i*500,.6,.03+i*.012,i*.4,.6);objects();hots();save();await wait(700);busy=false}
function pour(){const f=F();if(f.cof)return;f.cof=1;A.water();objects();hots();save()}
/* steam, over the kettle or the cup, in the room */
const STEAMK=()=>`<g fill="none" stroke-linecap="round">${[['M12 46c-6-9 6-15 0-26',0],['M22 44c-6-10 6-17 0-30',-1.1],['M31 46c-6-9 6-15 0-26',-2.2]].map(([d,t])=>`<g class="stk" style="animation-delay:${t}s"><path d="${d}" stroke="#8c7a66" stroke-width="5" opacity=".45"/><path d="${d}" stroke="#fff" stroke-width="3"/></g>`).join('')}</g>`,
 steam=(x,y)=>`<svg class="stw" viewBox="0 0 40 50" style="left:${px(x-20)};top:${px(y-50)};width:${px(40)};height:${px(50)}">${STEAMK()}</svg>`,
 brew=()=>{const f=F(),c=f.cof===1||f.cof===2,w=32,h=w*271/226;return(f.boil&&!f.cof?steam(2533+772,420):'')+(c?im('tea_cup'+(f.cof+2),2533+800-w/2,485-h*.91,w,h)+steam(2533+798,485-h*.62):'')+(have('banana')&&!had('banana')&&!here('banana')?im('ba0',2533+848-17,458,34,34*298/420):'')};
document.head.insertAdjacentHTML('beforeend','<style>#objs .stw{position:absolute;overflow:visible}.stk{animation:stm 3.4s ease-in-out infinite;filter:blur(.6px)}</style>');
