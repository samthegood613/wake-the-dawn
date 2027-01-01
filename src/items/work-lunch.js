/* Sam, on Peninei Halacha, Kashrut 38:10 (avoid going into a restaurant that isn't kosher; abroad, at a meeting with non-Jews, one may be lenient when there is a need): "He's writing in Israel, we're all abroad. Make it that you suggest a kosher place but they are not available."
   a team lunch at a restaurant that isn't kosher. It comes after the work meeting.
   Sam, later: "there is more than one viable option". Three answers are good, and none is ranked above another: go with a sealed
   kosher meal sent in; go for a cold drink only; or not go (and there are opinions that allow going under certain conditions).
   I may ask my Rabbi first. He would go with the meal, and says there are other legitimate opinions. Then I still choose.
   At the table the restaurant's grilled fish and its salad are not good.
   Peninei Halacha, Kashrut, in Hebrew:
   38:10 on going into a restaurant that isn't kosher: mar'it ayin is one of the reasons to stay out, and outside Israel, meeting
         people who aren't Jewish, one may be lenient. A question for Sam.
   38:7  a sealed package stays kosher while it's closed and sealed as it left.
   33:11 non-kosher utensils aren't used for hot food; in a pressing need, clean ones may be used for cold food and drink, "cups for a cold drink".
   23:10 leaf vegetables are washed well and looked over before they're eaten.
   The sealed meal is chicken, potatoes and vegetables, with no bread, so there is no washing. Berakhot 9:8: Ha'adamah comes before Shehakol. 8:12: potatoes are
   Ha'adamah. 8:3 and 10:4: one Shehakol is for the chicken and the drink. 10:4 and 10:10: Borei Nefashot afterwards, for food, and for a drink drunk without stopping. */
const lunchMessage=['Megan · Team lunch','Team lunch today, one o’clock, at the restaurant round the corner. Will you join us?',[['Could we go to the kosher place instead?','I tried them first. They’re full today, so it has to be the one round the corner. I hope you can still come.'],['Is the kosher place free today?','I asked them first, and they’re full today. It has to be the one round the corner. I hope you can still come.']]];
/* it comes once the meeting has been lived, today or on an earlier day */
const lunchOn=()=>S.day===2&&!!(F().work||LS.get('worked_'+S.who,0)||(F().chat||{}).lunch!=null);
MISS.lunch=['A team lunch','At a restaurant, at one o’clock'];TAKES.lunch=60;
/* the review says what I chose. F().lunchHow is 'meal', 'drink' or 'stay' */
Object.defineProperty(STEPN,'lunch',{enumerable:true,get:()=>({meal:'having a sealed kosher meal at the team lunch',drink:'having a cold drink at the team lunch',stay:'not going to the team lunch'})[F().lunchHow]||'keeping kosher at a team lunch'});

/* ----- what shall I do? I decide at home, before I set out ----- */
const LU_WHY={
 meal:['A sealed meal','Send for it and go',['The seals show me, and everyone watching, that this food is kosher even here. This is marit ayin, how something looks.','Peninei Halacha, Kashrut 38:10, says to avoid going into a restaurant that isn’t kosher. Outside Israel, at a meeting with people who aren’t Jewish, it allows it when there’s a need. This lunch is part of my work.']],
 drink:['Just a cold drink','Go to lunch',['A cold drink in a clean glass takes nothing from the kitchen’s pots. Peninei Halacha, Kashrut 33:11, allows clean glasses that aren’t kosher for a cold drink in a pressing need.','I’m there for the people.']],
 stay:['Not going','Tell Megan',['Some hold that it’s right to stay out of a restaurant that isn’t kosher altogether.','There are also opinions that allow going under certain conditions.']]};
const luAsk=()=>chatWith(ASKS.rabbi.n,ASKS.rabbi.av,'',[{th:'What do I ask?',o:[['My team lunch is at a restaurant that isn’t kosher, and the kosher place is full. What should I do?','I’d go, and have a meal with a hechsher, a kashrut certification, sent in. There are other legitimate opinions: not going, or going only for a drink, are both fine too.']]}],'Put my phone down');
/* gives back true if I'm going. If I'm not, I tell Megan here, and that is the lunch done */
async function luChoose(){let asked=0;
 for(;;){cap('');const q=await new Promise(f=>{panel(`<h2>The team lunch</h2><p>${asked?'My Rabbi would go, and have a meal sent in. He says a drink only, or not going, are fine too. What shall I do?':'The kosher place is full, so lunch is at a restaurant that isn’t kosher. What shall I do?'}</p><div class="list"><button class="btn alt" data-lu="meal">Go, with a sealed meal sent in</button><button class="btn alt" data-lu="drink">Go, and have only a cold drink</button><button class="btn alt" data-lu="stay">Not go</button>${asked?'':'<button class="btn alt" data-lu="ask">Ask my Rabbi</button>'}</div>`,null,1);
   $('#panel [data-cl]').onclick=()=>f('');on('[data-lu]',b=>{A.tick();f(b.dataset.lu)})});
  if(!q){shut();return false}
  if(q==='ask'){shut();await luAsk();shut();asked=1;continue}
  const[h,go,p]=LU_WHY[q],yes=await new Promise(f=>{panel(`<h2>${h}</h2>${p.map(t=>`<p>${t}</p>`).join('')}<div class="list"><button class="btn" data-yes>${go}</button><button class="btn alt" data-again>Think again</button></div>`);on('[data-yes]',()=>{A.tick();f(1)});on('[data-again]',()=>{A.tick();f(0)})});
  shut();if(!yes)continue;
  F().lunchHow=q;if(q!=='stay'){save();return true}
  await chatWith('Megan · Team lunch',['M','#4b6f8c','megan'],'',[{th:'What do I write?',o:[['I’ll miss lunch today. Coffee at work tomorrow?','Of course, I understand. Coffee tomorrow, then. I’ll look forward to it.'],['I’ll miss lunch. May I bring in something kosher tomorrow?','Of course, I understand. We’d all love that. Thank you!']]}],'Put my phone down');shut();
  F().lunch=1;did('lunch');S.t-=TAKES.lunch-1;A.good(3);save();cap('Megan understands, and we have a plan with the team for tomorrow.');return false}}

/* ----- the drawing ----- */
/* Sipho and Leila, cut from the painting of the meeting, so they are the same people. The points are round each of them, in the painting's own pixels */
const LU_CUT={sipho:'257,684 259,676 264,669 269,664 275,661 281,658 288,654 299,651 309,651 317,653 325,656 332,661 335,668 334,671 337,677 342,687 343,699 348,707 350,715 351,726 353,736 363,740 381,745 401,750 408,759 414,783 419,791 425,808 434,854 435,866 432,884 429,890 213,896 203,872 201,825 210,802 215,788 218,774 225,758 232,754 255,745 279,736 285,732 283,729 276,726 272,720 266,715 260,704 257,696',
 leila:'723,699 730,693 733,690 743,684 755,678 775,676 789,679 789,673 796,668 803,665 815,664 825,665 833,670 845,678 852,691 855,707 851,712 852,723 847,729 845,736 839,740 841,746 835,749 829,745 824,754 823,761 815,765 809,770 803,772 813,784 835,797 851,807 858,815 864,831 866,851 867,871 868,905 679,905 682,884 693,865 701,851 708,836 712,823 715,811 718,803 725,796 735,792 746,789 743,786 720,787 713,783 712,775 714,773 710,770 709,762 712,758 711,755 706,751 705,746 710,739 717,733 716,722 720,711'};
/* k in the canvas is one pixel of the painting; (ax,888) in the painting, where they meet the table, lands at (x,720) */
const luMate=(n,ax,x)=>`<g transform="translate(${x} 720) scale(1.6) translate(${-ax} -888)"><clipPath id="lu_${n}"><polygon points="${LU_CUT[n]}"/></clipPath><image href="${IMG.work}" width="900" height="1350" clip-path="url(#lu_${n})"/></g>`;
const LU_INK='stroke="#3a2417" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const luGlass=(x,y,c,level=1)=>`<g transform="translate(${x} ${y})"><ellipse cy="2" rx="30" ry="7" fill="#3a241733"/><path d="M-27 -82L-21 0Q0 8 21 0L27 -82" fill="#eef6f855" ${LU_INK}/><path d="M${-22-level*3.5} ${-level*66}L-19 -3Q0 4 19 -3L${22+level*3.5} ${-level*66}Z" fill="${c}"/><ellipse cy="${-level*66}" rx="${22+level*3.5}" ry="5" fill="${c}" stroke="#fff8" stroke-width="2"/><ellipse cy="-82" rx="27" ry="6" fill="none" ${LU_INK}/><path d="M-17 -70L-13 -14" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/></g>`;
const luPlate=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="5" rx="92" ry="30" fill="#3a241722"/><ellipse rx="90" ry="29" fill="#fbf7ee" ${LU_INK}/><ellipse rx="62" ry="19" fill="none" stroke="#b9a98a" stroke-width="2"/><path d="M-40 -2q18 -24 42 -8q28 -12 36 8q-36 20 -78 0z" fill="#c8894a" ${LU_INK}/><path d="M-6 4q10 -14 22 -4M12 8q14 -12 28 -6" fill="none" stroke="#5e8a3e" stroke-width="6" stroke-linecap="round"/></g>`;
const luSeal=(x,y,r=34)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f4cf6b" ${LU_INK}/><circle r="${r-6}" fill="none" stroke="#7a5212" stroke-width="2" stroke-dasharray="3 3"/><g font-family="Inter,sans-serif" font-weight="700" font-size="${r*.34}" text-anchor="middle" fill="#3a2417"><text y="${-r*.07}">BETH DIN</text><text y="${r*.35}">KOSHER</text></g></g>`;
/* the meal: 1 the outer bag, 2 the inner wrapping, 3 open and ready to eat. left: what I haven't eaten yet */
function luMeal(n,left=['spud','chick','veg']){if(!n)return'';const tray=`<ellipse cy="52" rx="140" ry="20" fill="#3a241733"/><path d="M-130 -30H130L112 50H-112Z" fill="#c9ced6" ${LU_INK}/><path d="M-118 -22H118L104 38H-104Z" fill="#8f97a3"/>`,
 food=(left.includes('spud')?`<g fill="#d9a04a" ${LU_INK}><ellipse cx="-84" cy="-2" rx="17" ry="13"/><ellipse cx="-56" cy="2" rx="16" ry="12"/><ellipse cx="-72" cy="20" rx="17" ry="12"/></g>`:'')+(left.includes('chick')?`<path d="M-30 -12q30 -18 58 -2q12 24 -10 40q-30 12 -48 -6q-14 -18 0 -32z" fill="#bf7b3c" ${LU_INK}/><path d="M-18 -4l30 26M-4 -12l28 24" stroke="#7d4a1f" stroke-width="4" stroke-linecap="round"/>`:'')+(left.includes('veg')?`<g fill="#5e8a3e" ${LU_INK}><circle cx="58" cy="-2" r="14"/><circle cx="82" cy="10" r="14"/></g><g fill="#e98a2e" ${LU_INK}><circle cx="56" cy="24" r="10"/><circle cx="92" cy="-12" r="9"/></g>`:'');
 if(n===3)return tray+food+`<g transform="translate(164 10)" fill="#fff" ${LU_INK}><path d="M-7 -58v34q0 8 7 8t7 -8v-34l-4 24h-1l-2 -24l-2 24h-1zM-3 -16h6l2 68h-10z"/><path d="M22 -58q14 8 10 46l-4 4l2 60h-9z"/></g>`;
 const inner=tray+`<path d="M-124 -34Q0 -52 124 -34L108 44Q0 60 -108 44Z" fill="#e8ebf0" ${LU_INK}/><path d="M-100 -28l46 30M-40 -34l24 66M50 -34l-26 40M96 -20L44 34" stroke="#aab1bd" stroke-width="3" fill="none"/><path d="M-22 -44h44l-6 98h-32z" fill="#3f6f9f" ${LU_INK}/>${luSeal(0,4,38)}`;
 return n===2?inner:`<g class="lu_in" style="display:none">${inner}</g><g class="lu_out"><ellipse cy="56" rx="160" ry="20" fill="#3a241733"/><path d="M-150 -52Q-160 4 -140 56Q0 72 140 56Q160 4 150 -52Q0 -70 -150 -52Z" fill="#e3c796" ${LU_INK}/><path d="M-150 -52L-118 -28M150 -52L118 -28M-140 56L-112 32M140 56L112 32" stroke="#9c7b48" stroke-width="3" fill="none"/><path d="M-26 -62h52v128h-52z" fill="#3f6f9f" ${LU_INK}/>${luSeal(0,0,44)}</g>`}
function luWaiter(){return`<g transform="translate(628 250)" ${LU_INK}><path d="M-62 470V175q4 -55 62 -57q58 2 62 57v295z" fill="#f7f4ec"/><path d="M-40 215h80l14 255h-108z" fill="#3b3b47"/><path d="M-14 122l14 22l14 -22l8 22l-22 4l-22 -4z" fill="#3b3b47"/><rect x="-14" y="84" width="28" height="38" fill="#a8704c"/><ellipse cy="55" rx="40" ry="46" fill="#b97f58"/><path d="M-41 52q-8 -52 40 -52q52 -2 42 54q-8 -22 -20 -28q-22 16 -56 10z" fill="#2b1b12"/><g fill="#2b1b12" stroke="none"><circle cx="-14" cy="56" r="4"/><circle cx="14" cy="56" r="4"/></g><path d="M-14 76q14 11 28 0" fill="none"/></g>`}
/* the room, the three of us, and the table. I stand in the painting; the table hides me from the middle down, so I'm sitting */
function luRoom(){const k=S.who+'_stand',o=k+(F().out||''),me=IMG[o]?o:k,[w,h]=META[me],H=880;
 const lamp=x=>`<path d="M${x} -600V150" stroke="#3a2417" stroke-width="4"/><path d="M${x-70} 215q6 -68 70 -68t70 68z" fill="#c2673f" ${LU_INK}/><ellipse cx="${x}" cy="222" rx="54" ry="12" fill="#ffe7a8"/>`;
 easel(900,1200,450,`<rect x="-700" y="-700" width="2300" height="1600" fill="#e9d3ae"/><rect x="-700" y="560" width="2300" height="340" fill="#a9b79a"/><path d="M-700 560H1600" ${LU_INK}/>
  <g ${LU_INK}><rect x="40" y="170" width="300" height="300" rx="10" fill="#cfe4ea"/><path d="M44 400L100 330H190L245 395L285 360L336 400V466H44Z" fill="#8f9cb8"/><path d="M44 440q70 -30 140 0t152 -6v32H44z" fill="#8aa563"/><path d="M190 170V470M40 320H340" stroke-width="8" stroke="#8a5a30"/><rect x="40" y="170" width="300" height="300" rx="10" fill="none" stroke="#8a5a30" stroke-width="14"/></g>
  <g ${LU_INK}><rect x="740" y="240" width="130" height="170" fill="#f7efdc" stroke-width="8" stroke="#8a5a30"/><circle cx="805" cy="300" r="30" fill="#e0a04a"/><path d="M748 385q30 -50 60 -20t54 -14v51h-114z" fill="#7c9a5c"/></g>
  ${lamp(250)}${lamp(650)}${luWaiter()}
  ${luMate('sipho',322,190)}${luMate('leila',780,725)}
  <clipPath id="lu_me"><rect x="0" y="0" width="900" height="722"/></clipPath><g clip-path="url(#lu_me)">${pic(me,450-H*w/h/2,330,H*w/h,H)}</g>
  <path d="M-700 718H1600V905H-700Z" fill="#f6efe0"/><path d="M-700 718H1600" ${LU_INK}/><path d="M-700 905H1600V1900H-700Z" fill="#eadfc6"/><path d="M-700 905H1600" ${LU_INK}/><path d="M60 910q-16 130 6 290M330 910q14 140 -4 300M590 910q-14 130 8 290M850 910q12 140 -6 300" stroke="#b9a583" stroke-width="3" fill="none"/>
  ${luPlate(165,780)}${luPlate(775,775)}${luGlass(285,790,'#bfe0ea',.7)}${luGlass(855,815,'#bfe0ea',.6)}
  <g id="lu_meal" transform="translate(450 815)"></g><g id="lu_drink" style="transition:transform .5s"></g><g id="lu_tp"></g>`);
 /* wide enough for all three of us on a narrow phone, or close in on my place */
 const base=shulFit;shulFit=()=>{{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null;const fit=((p&&p.height?p.top-6:vh-90)-(c.height?c.bottom+6:62))/vw;Z=luWide?[450,640,fit*860]:[450,800,Math.max(270,fit*490)]}base()};luFar()}
const luTap=(v,x,y,w,h,n)=>put('lu_tp',v?TP(v,x,y,w,h,n):'');
const luPeel=async sel=>{const e=$('#shul '+sel);A.cloth();if(e){e.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-200px)',opacity:0}],{duration:550,fill:'forwards'});await wait(520)}};
const luNear=()=>{luWide=0;shulFit&&shulFit()},luFar=()=>{luWide=1;shulFit&&shulFit()};
let luWide=1;

/* the sealed meal: I open it myself, one wrapping at a time */
async function luOpen(gone){const show=n=>put('lu_meal',luMeal(n));show(1);luNear();luTap('ok',490,750,180,130,'Open the outer wrapping');
 await okay('My meal arrives with the Beth Din’s seal on it.','The seal is whole. I open it.','Open the outer wrapping');if(gone())return;luTap('');
 const i=$('#shul .lu_in');if(i)i.style.display='';await luPeel('.lu_out');if(gone())return;show(2);luTap('ok',490,750,180,130,'Open the inner wrapping');
 await okay('Inside it’s wrapped again, with a second seal.','','Open the inner wrapping');if(gone())return;luTap('');await luPeel('#lu_meal');if(gone())return;show(3);const m=$('#shul #lu_meal');m.getAnimations().forEach(a=>a.cancel());A.good(4);
 await okay('The two seals show everyone, and me, that this food is kosher even here.','This is marit ayin, how something looks.','Go on');if(gone())return;luFar()}
/* with no meal in front of me, my glass stands in the middle of my place. It is put down full; I drink it after its bracha */
const luGlassX=()=>F().lunchHow==='drink'?520:668;
async function luDrink(gone){put('lu_drink',luGlass(luGlassX(),828,'#5a2a14',1));luNear();A.tone(1250,.12,.04);
 await okay('A cola, in a clean glass.','It takes nothing from the kitchen’s pots.','Thank you');if(gone())return;luFar()}
/* what is in front of me, each thing to tap: the potatoes, the chicken, the vegetables and the glass */
function luTable(left,meal,drink){const x=luGlassX(),T=[['spud',360,786,64,62,'The potatoes'],['chick',414,790,84,70,'The chicken'],['veg',498,786,64,64,'The vegetables'],['cola',x-40,740,80,100,'My glass']];
 if(meal)put('lu_meal',luMeal(3,left));if(drink)put('lu_drink',luGlass(x,828,'#5a2a14',left.includes('cola')?1:.1));put('lu_tp',T.filter(t=>left.includes(t[0])).map(t=>TP(...t)).join(''));luNear()}

async function atLunch(gone){S.t=Math.max(S.t,780);luRoom();const eat=F().lunchHow!=='drink';
 await okay('Sipho and Leila have saved me a seat.',eat?'My meal has been sent here.':'I’ve come to be with them.','Sit down');if(gone())return;
 let meal=0,drink=0,c='The waiter asks, “What can I get you?”',s=eat?'My meal is waiting at the front.':'';
 for(;;){const q=await pickOne(c,s,[...(!eat?[['cola','Cola']]:meal?[['cola','Cola'],['done','Nothing else']]:[['meal','Sealed meal']]),...(meal?[]:[['fish','Grilled fish'],['salad','Salad']])]);if(gone())return;
  if(q==='fish'||q==='salad'){A.no();helped('lunch');s='';c=q==='fish'?'Not the fish. It’s cooked on the restaurant’s pans and grill, used for food that isn’t kosher.':'Not the salad. Nobody here has checked the leaves for insects, and the knives are the kitchen’s.';continue}
  if(q==='done')break;
  if(q==='cola'){await luDrink(gone);drink=1}
  else{await luOpen(gone);meal=1;c='The waiter asks, “Anything to drink?”';s=''}
  if(gone())return;if(drink)break}
 if(eat){await okay('Leila: “I’ve never seen a lunch wrapped up like that! What’s the seal for?”','','Tell her');if(gone())return;
  await okay('“It shows the food is kosher, and that nobody has opened it on the way.” Leila: “Oh, that makes sense. Enjoy it!”');if(gone())return}
 else{await okay('Leila: “Only a drink? Aren’t you eating?”','','Tell her');if(gone())return;
  await okay('“I keep kosher, and a cold drink is fine. I wanted to be here.”');if(gone())return}
 /* the brachot, by tapping what is in front of me. Nothing is washed for, because there is no bread */
 await nosh(gone,{k:'lunch',things:[...(meal?[['spud','haadamah'],['veg','haadamah'],['chick','shehakol']]:[]),...(drink?[['cola','shehakol',1]]:[])],draw:l=>luTable(l,meal,drink)});if(gone())return;luTap('');luFar();
 A.good(4);await okay('','','Go home')}
