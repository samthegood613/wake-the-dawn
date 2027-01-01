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
 meal:['A sealed meal','A meal sent in, with the Beth Din’s seals. They show everyone, and me, that this food is kosher even here.','Outside Israel, at a meeting with people who aren’t Jewish, I may go in when there’s a need. Peninei Halacha, Kashrut 38:10'],
 drink:['Just a cold drink','I take my keys and go, and have only a cold drink. In a clean glass, it takes nothing from the kitchen’s pots.','In a pressing need, a clean glass that isn’t kosher may be used for a cold drink. Peninei Halacha, Kashrut 33:11'],
 stay:['Not going','I tell Megan I’m not coming. Some hold that it’s right to stay out of a restaurant that isn’t kosher altogether.','There are also opinions that allow going under certain conditions.']};
const luAsk=()=>chatWith(ASKS.rabbi.n,ASKS.rabbi.av,'',[{th:'What do I ask?',o:[['My team lunch is at a restaurant that isn’t kosher, and the kosher place is full. What should I do?','I’d go, and have a meal with a hechsher, a kashrut certification, sent in. There are other legitimate opinions: not going, or going only for a drink, are both fine too.']]}],'Put my phone down');
/* I decide at my own table: the caterer's card, my keys, and my phone with Megan and my Rabbi on it. I tap one to see what it would mean, as often as I like.
   Gives back true if I'm going. If I'm not, I tell Megan here, and that is the lunch done */
const luHome=()=>{mode='play';Z=null;document.body.className='';shut();cap('');$('#shul').style.display='none';$('#stage').style.visibility='';busy=false};
function luDesk(asked){let on1='';const ring=(x,y,w,h)=>`<rect x="${x-8}" y="${y-8}" width="${w+16}" height="${h+16}" rx="26" fill="none" stroke="#ffc75e" stroke-width="12"/>`,
  row=(k,y,t,s,face)=>`${on1===k?ring(72,y,246,130):''}<rect x="72" y="${y}" width="246" height="130" rx="18" fill="#fff"/><ellipse cx="124" cy="${y+65}" rx="38" ry="38" fill="url(#lu_f${k})" ${LU_INK}/><text x="176" y="${y+58}" font-size="27" font-weight="700" fill="#2a1c22">${t}</text><text x="176" y="${y+92}" font-size="23" fill="#5a4a52">${s}</text>`,
  sets={meal:'Order it, and go',drink:'Go to lunch',stay:'Write to Megan'},
  pick=k=>ui=>{if(on1===k&&k!=='stay'&&k!=='meal')return ui.done(k);if(k==='meal'&&on1==='meal'){on1='';A.tick();ui.say(c0,'');ui.draw();return}on1=k;k==='drink'?A.tone(1900,.06,.05,0,'triangle',2400):A.tick();ui.say(LU_WHY[k][1],LU_WHY[k][2]);ui.draw()},
  c0=asked?'My Rabbi would go, and have a meal sent in. He says a drink only, or not going, are fine too. What shall I do?':'The kosher place is full, so lunch is at a restaurant that isn’t kosher. What shall I do?';
 return byHand({W:800,H:800,box:[30,76,740,452],bg:'#c8935a',say:c0,
  back:()=>`<defs><pattern id="lu_fstay" patternUnits="userSpaceOnUse" x="86" y="177" width="76" height="76"><image href="${IMG.work}" x="${38-152*.62}" y="${38-728*.62}" width="558" height="837"/></pattern><pattern id="lu_frab" patternUnits="userSpaceOnUse" x="86" y="327" width="76" height="76"><image href="${IMG.av_rabbi}" width="76" height="76"/></pattern></defs>${[110,300,560,760].map(y=>`<path d="M-2000 ${y}H3000" stroke="#a9744a" stroke-width="4"/>`).join('')}
   <rect x="54" y="98" width="290" height="424" rx="38" fill="#3a2417" opacity=".25"/><rect x="48" y="88" width="294" height="424" rx="38" fill="#23202b" ${LU_INK}/><rect x="60" y="106" width="270" height="388" rx="24" fill="#e9e4f2"/><text x="195" y="146" text-anchor="middle" font-size="26" font-weight="700" fill="#2a1c22">Messages</text><ellipse cx="195" cy="464" rx="14" ry="14" fill="none" stroke="#8a8398" stroke-width="3"/>`,
  things:()=>[{k:'meal',x:390,y:104,w:360,h:196,still:1,name:'The kosher caterer’s card',art:`${on1==='meal'?ring(392,106,354,190):''}<rect x="398" y="114" width="354" height="190" rx="12" fill="#3a2417" opacity=".25"/><rect x="392" y="106" width="354" height="190" rx="12" fill="#fffaf0" ${LU_INK}/>${luSeal(478,201,62)}<g fill="#2a1c22"><text x="560" y="168" font-size="31" font-weight="700">Kosher</text><text x="560" y="202" font-size="31" font-weight="700">meals</text><text x="560" y="240" font-size="25">Sealed, sent</text><text x="560" y="270" font-size="25">to you</text></g>`},
    {k:'drink',x:430,y:322,w:290,h:190,still:1,name:'My keys',art:`${on1==='drink'?ring(430,326,290,182):''}<ellipse cx="575" cy="500" rx="92" ry="12" fill="#3a2417" opacity=".25"/>${pic('o_keys',575-86*META.o_keys[0]/META.o_keys[1],332,172*META.o_keys[0]/META.o_keys[1],172)}`},
    {k:'stay',x:72,y:150,w:246,h:130,still:1,name:'Megan’s message',art:row('stay',150,'Megan','Team lunch')},
    ...(asked?[]:[{k:'ask',x:72,y:300,w:246,h:130,still:1,name:'My Rabbi',art:row('rab',300,'My Rabbi','Ask him'),tap:ui=>{A.tick();ui.done('ask')}}])].map(t=>({...t,dot:0,tap:t.tap||pick(t.k)})),
  bar:()=>on1?[sets[on1],ui=>ui.done(on1)]:['Put it off for now',ui=>ui.done('no')]})}
async function luChoose(){let asked=0;const my=run;
 for(;;){const q=await luDesk(asked);if(my!==run)return false;
  if(q==='no'){luHome();return false}
  if(q==='ask'){cap('');await luAsk();if(my!==run)return false;asked=1;continue}
  F().lunchHow=q;if(q!=='stay'){luHome();save();return true}
  cap('');await chatWith('Megan · Team lunch',['M','#4b6f8c','megan'],'',[{th:'What do I write?',o:[['I’ll miss lunch today. Coffee at work tomorrow?','Of course, I understand. Coffee tomorrow, then. I’ll look forward to it.'],['I’ll miss lunch. May I bring in something kosher tomorrow?','Of course, I understand. We’d all love that. Thank you!']]}],'Put my phone down');if(my!==run)return false;luHome();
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
const luSeal=(x,y,r=34)=>`<g transform="translate(${x} ${y})"><ellipse rx="${r}" ry="${r}" fill="#f4cf6b" ${LU_INK}/><ellipse rx="${r-6}" ry="${r-6}" fill="none" stroke="#7a5212" stroke-width="2" stroke-dasharray="3 3"/><g font-family="Inter,sans-serif" font-weight="700" font-size="${r*.34}" text-anchor="middle" fill="#3a2417"><text y="${-r*.07}">BETH DIN</text><text y="${r*.35}">KOSHER</text></g></g>`;
/* the meal: 1 the outer bag, 2 the inner wrapping, 3 open and ready to eat. left: what I haven't eaten yet */
function luMeal(n,left=['spud','chick','veg']){if(!n)return'';const tray=`<ellipse cy="52" rx="140" ry="20" fill="#3a241733"/><path d="M-130 -30H130L112 50H-112Z" fill="#c9ced6" ${LU_INK}/><path d="M-118 -22H118L104 38H-104Z" fill="#8f97a3"/>`,
 food=(left.includes('spud')?`<g fill="#d9a04a" ${LU_INK}><ellipse cx="-84" cy="-2" rx="17" ry="13"/><ellipse cx="-56" cy="2" rx="16" ry="12"/><ellipse cx="-72" cy="20" rx="17" ry="12"/></g>`:'')+(left.includes('chick')?`<path d="M-30 -12q30 -18 58 -2q12 24 -10 40q-30 12 -48 -6q-14 -18 0 -32z" fill="#bf7b3c" ${LU_INK}/><path d="M-18 -4l30 26M-4 -12l28 24" stroke="#7d4a1f" stroke-width="4" stroke-linecap="round"/>`:'')+(left.includes('veg')?`<g fill="#5e8a3e" ${LU_INK}><ellipse cx="58" cy="-2" rx="14" ry="14"/><ellipse cx="82" cy="10" rx="14" ry="14"/></g><g fill="#e98a2e" ${LU_INK}><ellipse cx="56" cy="24" rx="10" ry="10"/><ellipse cx="92" cy="-12" rx="9" ry="9"/></g>`:'');
 if(n===3)return tray+food+`<g transform="translate(164 10)" fill="#fff" ${LU_INK}><path d="M-7 -58v34q0 8 7 8t7 -8v-34l-4 24h-1l-2 -24l-2 24h-1zM-3 -16h6l2 68h-10z"/><path d="M22 -58q14 8 10 46l-4 4l2 60h-9z"/></g>`;
 const inner=tray+`<path d="M-124 -34Q0 -52 124 -34L108 44Q0 60 -108 44Z" fill="#e8ebf0" ${LU_INK}/><path d="M-100 -28l46 30M-40 -34l24 66M50 -34l-26 40M96 -20L44 34" stroke="#aab1bd" stroke-width="3" fill="none"/><path d="M-22 -44h44l-6 98h-32z" fill="#3f6f9f" ${LU_INK}/>${luSeal(0,4,38)}`;
 return n===2?inner:`<g class="lu_in" style="display:none">${inner}</g><g class="lu_out"><ellipse cy="56" rx="160" ry="20" fill="#3a241733"/><path d="M-150 -52Q-160 4 -140 56Q0 72 140 56Q160 4 150 -52Q0 -70 -150 -52Z" fill="#e3c796" ${LU_INK}/><path d="M-150 -52L-118 -28M150 -52L118 -28M-140 56L-112 32M140 56L112 32" stroke="#9c7b48" stroke-width="3" fill="none"/><path d="M-26 -62h52v128h-52z" fill="#3f6f9f" ${LU_INK}/>${luSeal(0,0,44)}</g>`}
/* the room, the three of us, and the table. I stand in the painting; the table hides me from the middle down, so I'm sitting */
function luInner(){const k=S.who+'_stand',o=k+(F().out||''),me=IMG[o]?o:k,[w,h]=META[me],H=880;
 const lamp=x=>`<path d="M${x} -600V150" stroke="#3a2417" stroke-width="4"/><path d="M${x-70} 215q6 -68 70 -68t70 68z" fill="#c2673f" ${LU_INK}/><ellipse cx="${x}" cy="222" rx="54" ry="12" fill="#ffe7a8"/>`;
 return`<rect x="-700" y="-700" width="2300" height="1600" fill="#e9d3ae"/><rect x="-700" y="560" width="2300" height="340" fill="#a9b79a"/><path d="M-700 560H1600" ${LU_INK}/>
  <g ${LU_INK}><rect x="40" y="170" width="300" height="300" rx="10" fill="#cfe4ea"/><path d="M44 400L100 330H190L245 395L285 360L336 400V466H44Z" fill="#8f9cb8"/><path d="M44 440q70 -30 140 0t152 -6v32H44z" fill="#8aa563"/><path d="M190 170V470M40 320H340" stroke-width="8" stroke="#8a5a30"/><rect x="40" y="170" width="300" height="300" rx="10" fill="none" stroke="#8a5a30" stroke-width="14"/></g>
  <g ${LU_INK}><path d="M590 300H900M590 440H900" stroke="#8a5a30" stroke-width="16"/><g fill="#f7efdc"><ellipse cx="650" cy="284" rx="34" ry="8"/><ellipse cx="650" cy="274" rx="34" ry="8"/><ellipse cx="650" cy="264" rx="34" ry="8"/></g><path d="M726 292v-50h44v50z" fill="#c2673f"/><path d="M748 242q-30 -40 -8 -62q14 24 8 62q6 -50 34 -50q2 34 -34 50" fill="#7c9a5c"/><path d="M822 292v-62l8 -14v-22h18v22l8 14v62z" fill="#7fa27c"/><path d="M630 432v-60h56v60zM706 432v-44h44v44z" fill="#e0b45a"/><path d="M790 432q-22 -54 20 -62q42 8 20 62z" fill="#cfdbe2"/></g>
  ${lamp(250)}${lamp(650)}
  ${luMate('sipho',322,190)}${luMate('leila',780,725)}
  <clipPath id="lu_me"><rect x="0" y="0" width="900" height="722"/></clipPath><g clip-path="url(#lu_me)">${pic(me,450-H*w/h/2,330,H*w/h,H)}</g>
  <path d="M-700 718H1600V905H-700Z" fill="#f6efe0"/><path d="M-700 718H1600" ${LU_INK}/><path d="M-700 905H1600V1900H-700Z" fill="#eadfc6"/><path d="M-700 905H1600" ${LU_INK}/><path d="M60 910q-16 130 6 290M330 910q14 140 -4 300M590 910q-14 130 8 290M850 910q12 140 -6 300" stroke="#b9a583" stroke-width="3" fill="none"/>
  ${luPlate(165,780)}${luPlate(775,775)}${luGlass(285,790,'#bfe0ea',.7)}${luGlass(855,815,'#bfe0ea',.6)}`}
function luRoom(){easel(900,1200,450,luInner()+`<g id="lu_off"></g><g id="lu_meal" transform="translate(450 815)"></g><g id="lu_drink" style="transition:transform .5s"></g><g id="lu_tp"></g>`);
 /* wide enough for all three of us on a narrow phone, or close in on my place */
 const base=shulFit;shulFit=()=>{{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null;const fit=((p&&p.height?p.top-6:vh-90)-(c.height?c.bottom+6:62))/vw;Z=luWide?[450,640,fit*860]:[450,800,Math.max(270,fit*490)]}base()};luFar()}
const luTap=(v,x,y,w,h,n)=>put('lu_tp',v?TP(v,x,y,w,h,n):'');
const luNear=()=>{luWide=0;shulFit&&shulFit()},luFar=()=>{luWide=1;shulFit&&shulFit()};
let luWide=1;

/* ----- the counter: I see what the kitchen does, and I take what I'm having on my tray ----- */
const luTray=(x='')=>`<rect x="176" y="792" width="560" height="150" rx="34" fill="#3a2417" opacity=".25"/><rect x="170" y="780" width="560" height="150" rx="34" fill="#a5683a" ${LU_INK}/><rect x="192" y="796" width="516" height="112" rx="22" fill="#c68a55" stroke="#3a2417" stroke-width="2"/>${x}`;
async function luCounter(){const eat=F().lunchHow!=='drink',on1=new Set();let seen=0;
 const wall=()=>`<rect x="-900" y="-900" width="2700" height="1600" fill="#f1e3c8"/>${[...Array(9)].map((_,i)=>`<path d="M-900 ${-60+i*80}H1800" stroke="#d9c6a2" stroke-width="3"/>`).join('')}<path d="M-900 645H1800V760H-900z" fill="#d8d2c6" ${LU_INK}/><path d="M-900 664H1800" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M-900 760H1800V2000H-900z" fill="#9a6a44" ${LU_INK}/>
   <path d="M330 372H590" stroke="#8a5a30" stroke-width="16" stroke-linecap="round"/><text x="460" y="414" text-anchor="middle" font-size="25" font-weight="700" fill="#5a3a24">Sent in</text>
   <g ${LU_INK}><rect x="640" y="130" width="230" height="515" rx="12" fill="#b9c4cc"/><rect x="658" y="150" width="194" height="470" rx="6" fill="#e3f1f5"/><path d="M658 300H852M658 462H852" stroke-width="6" stroke="#8d9aa5"/>${[0,1,2,3].map(i=>`<path d="M${676+i*44} 297v-62q0 -14 8 -22v-24h14v24q8 8 8 22v62z" fill="#cfe6ea"/>`).join('')}${[0,1,2].map(i=>`<path d="M${682+i*56} 619v-80q0 -14 9 -24v-22h16v22q9 10 9 24v80z" fill="#8fbf7a"/>`).join('')}</g>
   <g ${LU_INK}><rect x="44" y="560" width="262" height="85" rx="10" fill="#4b4b55"/><path d="M52 560q123 -18 246 0" fill="#2f2f38"/><path d="M70 604h60M70 622h60" stroke="#8a8a96"/><ellipse cx="270" cy="612" rx="12" ry="12" fill="#c2673f"/></g><path d="M90 520q-10 -24 4 -44M170 512q-12 -26 4 -48M250 520q-10 -24 4 -44" stroke="#8a7a5c" stroke-width="6" opacity=".35" fill="none" stroke-linecap="round"/>
   <g ${LU_INK}><path d="M206 556q4 -26 42 -24q36 2 34 24q-36 14 -76 0z" fill="#8c3f2a"/><path d="M222 540l16 14M246 536l16 18" stroke="#4a1e12"/></g>`,
  cert=`<g ${LU_INK}><rect x="62" y="150" width="210" height="160" fill="#fffaf0" stroke="#8a5a30" stroke-width="10"/><path d="M84 176h166M84 232h110M84 254h90" stroke="#8a7a66"/><ellipse cx="222" cy="262" rx="22" ry="22" fill="#7fb0c8"/></g><text x="167" y="212" text-anchor="middle" font-size="25" font-weight="700" fill="#2a1c22">Clean kitchen</text>`,
  fish=(x=128,y=540)=>`<g transform="translate(${x} ${y})" ${LU_INK}><path d="M-62 2q44 -40 88 -6l30 -20v46l-30 -18q-46 34 -88 -2z" fill="#c99a62"/><path d="M-34 -10l16 24M-10 -16l16 30M14 -14l12 22" stroke="#6b4022" stroke-width="5"/><circle cx="-44" cy="0" r="3" fill="#2a1c16"/></g>`,
  salad=`<ellipse cx="462" cy="648" rx="120" ry="14" fill="#3a2417" opacity=".25"/><g ${LU_INK}><path d="M372 560q-6 -40 30 -36q10 -30 42 -16q30 -22 52 6q40 -6 40 46z" fill="#7fae4f"/><ellipse cx="426" cy="542" rx="15" ry="15" fill="#d9443b"/><ellipse cx="494" cy="538" rx="15" ry="15" fill="#d9443b"/><path d="M360 556h192q-8 88 -96 88t-96 -88z" fill="#e7eef0"/></g><path d="M566 640l44 -74" ${LU_INK} stroke-width="5"/><path d="M574 634l40 -70q12 26 -24 78z" fill="#cfd5df" ${LU_INK}/>`,
  bag=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})">${luMeal(1)}</g>`,
  cola=(x,y)=>luGlass(x,y,'#5a2a14',1);
 return byHand({W:900,H:960,box:[20,110,860,840],bg:'#9a6a44',say:eat?'My sealed meal is on the shelf. What goes on my tray?':'What goes on my tray?',sub:'The waiter: “Help yourself to anything you like.”',back:()=>wall()+luTray(),
  things:()=>[{k:'cert',x:56,y:144,w:222,h:172,still:1,name:'The certificate on the wall',art:cert,tap:ui=>{A.tick();ui.say('It says the kitchen is clean. It doesn’t say that the food is kosher.')}},
   {k:'fish',x:56,y:486,w:146,h:110,name:'The grilled fish',art:fish()},{k:'salad',x:350,y:495,w:210,h:150,name:'The salad',art:salad},
   ...(eat?[on1.has('meal')?{k:'meal',x:220,y:790,w:260,h:130,name:'My sealed meal',art:bag(350,850,.8),dot:0}:{k:'meal',x:334,y:254,w:252,h:118,name:'My sealed meal',art:bag(460,318,.74)}]:[]),
   on1.has('cola')?{k:'cola',x:540,y:786,w:150,h:140,name:'My cola',art:cola(615,902),dot:0}:{k:'cola',x:664,y:308,w:182,h:154,name:'Cola',art:[0,1,2].map(i=>`<path d="M${682+i*56} 459v-78q0 -14 9 -24v-22h16v22q9 10 9 24v78z" fill="#5a2a14" ${LU_INK}/><path d="M${682+i*56} 395h34v30h-34z" fill="#d9443b" ${LU_INK}/>`).join('')}],
  places:k=>on1.has(k)?{back1:[20,110,860,620,'Put it back']}:{tray:[170,780,560,150,'My tray']},
  drop:(k,to,ui)=>{if(to==='back1'){on1.delete(k);ui.say('');return true}
   if(k==='fish'||k==='salad'){helped('lunch');ui.say(k==='fish'?'Not the fish. It’s cooked on the restaurant’s grill, which is used for food that isn’t kosher.':'Not the salad. Nobody here has checked the leaves for insects, and the knives are the kitchen’s.','',1);return false}
   on1.add(k);if(k==='cola'){A.glug();ui.say('A cola, in a clean glass.','It takes nothing from the kitchen’s pots.')}else{A.cloth();ui.say('The Beth Din’s seal is whole.','It was sealed in a kosher kitchen, and nobody has opened it. Peninei Halacha, Kashrut 38:7')}return true},
  bar:()=>on1.has(eat?'meal':'cola')?['Take my tray to the table',ui=>ui.done([...on1].join(','))]:null})}
/* the sealed meal: I take the wrappings off myself, and show Leila the seal */
const luWrap=n=>n>1?`<g transform="translate(236 868) scale(.5) rotate(-6)"><path d="M-150 -40Q-60 -70 10 -34L150 -50Q160 10 130 46Q0 62 -140 50Z" fill="#e3c796" ${LU_INK}/>${luSeal(0,0,60)}</g>`:'';
async function luOpen(gone,drink){let n=1;const glass=drink?luGlass(668,828,'#5a2a14',1):'';
 await byHand({W:900,H:1200,box:[120,470,660,450],bg:'#eadfc6',back:()=>luInner()+glass+(n===3?`<g transform="translate(450 815)">${luMeal(3)}</g>`:n===2?luWrap(2):''),say:'Sipho and Leila have saved me a seat.',sub:'I take the wrapping off my lunch.',
  things:()=>n<3?[{k:'wrap',x:300,y:750,w:300,h:125,name:n===1?'The outer wrapping':'The inner wrapping',art:`<g transform="translate(450 815)">${luMeal(n)}</g>`}]:[{k:'seal',x:155,y:826,w:160,h:84,name:'The seal',still:1,art:luWrap(2),tap:ui=>{A.tick();ui.done('ok')}}],
  places:()=>({side:[130,790,160,120,'Beside my plate']}),
  drop:(k,to,ui)=>{n++;A.cloth();if(n===2)ui.say('It’s wrapped again inside, with a second seal.');else{A.good(4);ui.say('Leila: “I’ve never seen a lunch wrapped up like that! What’s the seal for?”','I show it to her.')}return true}});if(gone())return;
 luRoom();put('lu_off',luWrap(2));put('lu_meal',luMeal(3));if(drink)put('lu_drink',glass);
 await okay('“It shows everyone, and me, that the food is kosher, and that nobody has opened it on the way.” Leila: “That makes sense. Enjoy it!”','This is marit ayin, how something looks.','Pick up my fork')}
/* with no meal in front of me, my glass stands in the middle of my place. It is put down full; I drink it after its bracha */
const luGlassX=()=>F().lunchHow==='drink'?520:668;
/* what is in front of me, each thing to tap: the potatoes, the chicken, the vegetables and the glass */
function luTable(left,meal,drink){const x=luGlassX(),T=[['spud',360,786,64,62,'The potatoes'],['chick',414,790,84,70,'The chicken'],['veg',498,786,64,64,'The vegetables'],['cola',x-40,740,80,100,'My glass']];
 if(meal)put('lu_meal',luMeal(3,left));if(drink)put('lu_drink',luGlass(x,828,'#5a2a14',left.includes('cola')?1:.1));put('lu_tp',T.filter(t=>left.includes(t[0])).map(t=>TP(...t)).join(''));luNear()}

async function atLunch(gone){S.t=Math.max(S.t,780);const eat=F().lunchHow!=='drink';let q;
 q=await luCounter();if(gone())return;const drink=q.includes('cola');A.good(2);
 if(eat){await luOpen(gone,drink);if(gone())return;luRoom();put('lu_off',luWrap(2))}
 else{luRoom();put('lu_drink',luGlass(luGlassX(),828,'#5a2a14',1));q=await pickOne('Sipho and Leila have saved me a seat. Leila: “Only a drink? Aren’t you eating?”','',[['k','“I keep kosher, and a cold drink is fine.”'],['h','“I came to be with you all.”']]);if(gone())return}
 /* the brachot, by tapping what is in front of me. Nothing is washed for, because there is no bread */
 await nosh(gone,{k:'lunch',c:eat?'':q==='k'?'Sipho: “I’m glad you came.”':'Leila: “Then move up, and tell us about your week.”',things:[...(eat?[['spud','haadamah'],['veg','haadamah'],['chick','shehakol']]:[]),...(drink?[['cola','shehakol',1]]:[])],draw:l=>luTable(l,eat,drink)});if(gone())return;luTap('');luFar();
 A.good(4);await okay('','','Go home')}
