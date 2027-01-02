/* ===== ASK THE RABBI: a milk spoon in the meat pot. From Sam's book, 6.13 =====
   Sam, 31 December: "We must work through the actual checklist of questions… Based on my answers, the Rabbi will tell me if it's kosher
   or not. Remember the lesson is not just ask your rabbi, it's understand Kashrut."
   f.stir means both are put aside. The message to the Rabbi is ASKS.rabbi (phone-dilemmas.js); its steps are rabbiSteps() below.
   Every question and every ruling is from Peninei Halacha, Kashrut 2: team/sources/kashrut-mistake-checklist.md gives the place for each.
   Sam, the same night: "If there's actual meat in the pot and the spoon has not been used recently, then the spoon needs kashering but not the
   pot and the food is fine. If the spoon has been used recently, then the food and pot depends on volume."
   "By all means come up with more permutations and iterations and appropriate answers for each."
   So the facts change, and the ruling follows from them. The case is kept in f.sc, and playing again brings the next one. My Rabbi stops asking
   once he knows enough. Every ruling is in team/sources/kashrut-mistake-checklist.md, under "The cases in the game" */
const CASES={
 big:{d:1},                       /* wood, in hot milk last night, far more than sixty times as much soup */
 small:{d:1,sm:1},                /* the same, and one bowl of soup */
 week:{},                         /* wood, and not in hot milk for a week */
 metal:{mt:1},                    /* a clean steel spoon */
 veg:{mt:1,vg:1},                 /* a clean steel spoon, in vegetable soup in the meat pot */
 yog:{yo:1},                      /* wood, not used for a week, with a little yoghurt on it */
 cold:{cd:1}};                    /* chicken soup straight from the fridge */
const SOUPS=()=>S.who==='m'?['big','small','metal','veg','yog','week','cold']:['week','small','veg','metal','cold','big','yog'],soupCase=()=>F().sc||SOUPS()[0],SC=()=>CASES[soupCase()];
function soupPick(){const f=F();if(f.sc)return;const k='turn_soup'+S.who,n=LS.get(k,0),a=SOUPS();f.sc=a[n%a.length];LS.set(k,n+1);save()}
/* what is left to do tomorrow: nothing, when the spoon needs no kashering */
const soupTodo=()=>SC().sm?'Kasher the pot and the milk spoon':SC().vg||SC().cd?'':'Kasher the milk spoon',SPOON=()=>IMG[SC().mt?'k_spoon_m':SC().yo?'k_spoon_y':'k_spoon_b'];
const soup=()=>F().stir?[sent('rabbi').length?'Answer my Rabbi’s questions':'Write to my Rabbi','About the pot and the spoon']:['Make chicken soup for supper','In my kitchen'];
const aside=()=>F().stir?im(SC().mt?'k_spoon_m':'k_spoon_b',2533+327,444,40,45,'','transform:rotate(38deg)')+(SC().sm?im('k_pot_r',2533+895,443,72,49):im('k_pot_r',2533+892,440,78,52)):'';
const ASIDE=()=>cap(answered('rabbi')?SC().sm?'The soup wasn’t kosher. The pot and the spoon wait here until tomorrow, and then I’ll kasher them.':SC().cd?'The soup is kosher, and it’s for supper. I’ve washed the spoon well.':SC().vg?'The soup is kosher, and it’s for supper. The spoon can go back in the milk drawer.':'The soup is kosher, and it’s for supper. The spoon waits here until tomorrow, and then I’ll kasher it.':sent('rabbi').length?'I’ve put these aside. My Rabbi is asking me about them.':'I’ve put these aside. I still need to write to my Rabbi.');
function stir(){if(F().stir)return phone('rabbi');fast=true;walk(3240,()=>{fast=false;soupPot()})}
/* by hand (Sam, 1 January 2027: do, don't show). I stir, and see the blue tape. Then the spoon and the pot go to the sink, in the bin, or to one side on the counter.
   The pot is the painted one. With its lid off, the soup inside it is drawn. The gas ring, the cupboard and the bin are drawn until they are painted */
function soupPot(){soupPick();const my=++run,c=SC(),st={n:0},WHY=['Rinsing the spoon doesn’t answer the question. First I need to stop.','I don’t throw anything away before I’ve asked my Rabbi.'],
  z=c.sm?.66:1,K=.822*z,PX=250,PY=786,SP=c.mt?'k_spoon_m':c.yo?'k_spoon_y':'k_spoon_b',hot=!c.cd,
  /* the pot, with the middle of its foot at x,y. open: the soup shows */
  pot=(x,y,open)=>`<ellipse cx="${x}" cy="${y-4}" rx="${104*K}" ry="${12*K}" fill="#2a1408" opacity=".3"/><g data-near transform="translate(${x-112*K} ${y-238*K}) scale(${K})">${open?`<defs><clipPath id="cpP"><path d="M0 84A111 41 0 0 1 222 84V0H360V241H0Z"/></clipPath></defs><g clip-path="url(#cpP)">${pic('k_pot_r',0,0,360,241)}</g><ellipse cx="112" cy="80" rx="98" ry="32" fill="#7c8087" stroke="#3a2417" stroke-width="2.5"/><path d="M19 90A98 32 0 0 0 205 90A95 24 0 0 0 19 90Z" fill="${c.vg?'#d98a3a':'#e6c069'}" stroke="#a5762a" stroke-width="2"/>${[[62,94],[112,84],[158,97],[104,104]].map(([a,b],i)=>`<ellipse cx="${a}" cy="${b}" rx="10" ry="5" fill="${i%2&&c.vg?'#f3dfa4':'#ef7f22'}"/>`).join('')}`:pic('k_pot_r',0,0,360,241)}</g>`,
  lid=(x,y)=>`<ellipse cx="${x}" cy="${y-2}" rx="${104*K}" ry="${18*K}" fill="#2a1408" opacity=".25"/><g data-near transform="translate(${x-112*K} ${y-121*K}) scale(${K})"><defs><clipPath id="cpL"><path d="M2 82A110 40 0 0 0 221 82L168 20H56Z"/></clipPath></defs><g clip-path="url(#cpL)">${pic('k_pot_r',0,0,360,241)}</g></g>`,
  /* in the soup: the bowl of the spoon is under, and the handle leans on the rim */
  dip=dx=>{const x=PX+dx*z,y=PY-148*K;return`<defs><clipPath id="cpS"><path d="M-3000 -3000H4000V${y}H${PX+92*K}A${92*K} ${22*K} 0 0 1 ${PX-92*K} ${y}H-3000Z"/></clipPath></defs><g clip-path="url(#cpS)"><g data-near transform="translate(${x-34} ${y-64}) rotate(112) scale(.6) translate(-162 -180)">${pic(c.mt?'k_spoon_m':'k_spoon_b',0,0,324,360)}</g></g>`},
  flat=(x,y)=>`<g data-near transform="translate(${x} ${y}) rotate(-24) scale(.6) translate(-162 -180)"><g transform="translate(10 14)" opacity=".22"><path d="M28 330L230 90L262 120L60 350Z" fill="#2a1408"/></g>${pic(SP,0,0,324,360)}</g>`,
  ring=`<ellipse cx="${PX}" cy="850" rx="200" ry="13" fill="#2a1408" opacity=".3"/><path d="M${PX-170} 790H${PX+170}L${PX+182} 848H${PX-182}Z" fill="#4c505b" ${INK7}/><path d="M${PX-130} 790V776H${PX+130}V790M${PX-70} 776V790M${PX+70} 776V790" fill="none" stroke="#23252c" stroke-width="10" stroke-linecap="round"/><g transform="translate(${PX} 820) rotate(${hot?90:0})"><circle r="21" fill="#e8e2d6" ${INK7}/><path d="M0 -15V3" stroke="#b3262e" stroke-width="8" stroke-linecap="round"/></g>${hot?[-84,-50,-17,17,50,84].map((x,j)=>`<path class="st7" style="animation-delay:-${j*.3}s" d="M${PX+x*z} 788q-13 -14 0 -32q13 18 0 32z" fill="#4d9fe6" stroke="#2c6fb5" stroke-width="2"/>`).join(''):''}`,
  counter=`<path d="M-3000 606H4000V4000H-3000Z" fill="#c9975f" ${INK7}/>${[40,104,190,290].map(d=>`<path d="M-3000 ${606+d}H4000" stroke="#8a5a30" stroke-width="3" opacity=".28"/>`).join('')}<path d="M-3000 980H4000V1010H-3000Z" fill="#a06f3f" ${INK7}/><path d="M-3000 1010H4000V4000H-3000Z" fill="#b98550"/>${[-700,-280,140,980,1400].map(x=>`<rect x="${x-196}" y="1034" width="392" height="700" rx="8" fill="#c69359" ${INK7s}/><path d="M${x+150} 1090V1150" stroke="#5a3a22" stroke-width="11" stroke-linecap="round"/>`).join('')}
   <rect x="364" y="1034" width="392" height="290" fill="#5a3a22" ${INK7}/><path d="M364 1034L330 1060V1356L364 1324Z" fill="#c69359" ${INK7s}/><path d="M364 1300H756V1324H364Z" fill="#8a5a30" ${INK7s}/>`,
  bin=`<ellipse cx="560" cy="1304" rx="98" ry="9" fill="#2a1408" opacity=".5"/><path d="M468 1082H652L632 1304H488Z" fill="#8b93a0" ${INK7}/><path d="M474 1092L492 1298H520L508 1092Z" fill="#b3bac5"/><ellipse cx="560" cy="1082" rx="92" ry="17" fill="#3f4650" ${INK7}/>`,
  back=()=>`<rect x="-3000" y="-3000" width="7000" height="5000" fill="#f3e6cd"/><g transform="translate(-180 -217) scale(1.35)">${roomPic('kit','')}</g>${counter}${bin}${ring}${st.pot?'':lid(560,900)}${st.pot?pot(480,930):''}${st.spoon?flat(694,812):''}`,
  steam=()=>hot&&!st.pot?`<g pointer-events="none">${steam7(PX+10,PY-210*K)}</g>`:'';
 shut();(async()=>{await byHand({W:800,H:1330,box:[20,300,760,1030],bg:'#f3e6cd',back,front:steam,
  say:c.sm?'One bowl of chicken soup, for supper.':c.cd?'My chicken soup, cold from the fridge.':c.vg?'Vegetable soup, for supper.':'Chicken soup, for supper.',sub:'I stir it.',
  things:()=>[st.pot?0:{k:'pot',x:PX-112*K,y:PY-170*K,w:(st.n<2?224:300)*K,h:170*K,name:'The soup pot',dot:st.n<2||st.spoon?1:0,still:st.n<2?1:0,art:pot(PX,PY,1),...(st.n<2?{tap:stirs}:{})},
   st.spoon?0:{k:'spoon',x:PX-150,y:PY-148*K-170,w:170,h:170,name:`The ${c.mt?'steel':'wooden'} spoon`,dot:st.n<2?0:1,still:st.n<2?1:0,art:dip([0,46,-20][st.n]),...(st.n<2?{tap:stirs}:{})}],
  places:k=>({sink:[520,330,230,150,'The sink'],bin:[452,1050,216,270,'The bin'],side:k==='pot'?[390,690,180,250,'To one side']:[580,710,190,240,'To one side']}),
  drop:(k,p,ui)=>{if(p!=='side'){helped('rabbi');ui.say(WHY[k==='spoon'&&p==='sink'?0:1],'',1);return false}
   st[k]=1;A.cloth();if(!(st.pot&&st.spoon)){ui.say(k==='pot'?'And the spoon.':'And the pot.');return true}
   ui.busy=1;F().stir=1;save();ui.say(knows('rav')?'“Make yourself a Rabbi.” So now I’ll ask mine.':'Now I’ll ask my Rabbi.');ui.wait(1700).then(()=>ui.done(1));return true}});
  if(my!==run)return;run++;mode='play';document.body.className='';shut();cap('');$('#shul').style.display='none';$('#stage').style.visibility='';build();place(true);objects();hots();phone('rabbi')})();
 function stirs(ui){st.n++;A.noise(420,.5,.12,0,.6);if(st.n>1)ui.say('The spoon has blue tape. Blue is for milk, and this is my meat pot.','What do I do first?');ui.draw()}}

/* steam, drawn: the soup is hot. It sits behind the pot and rises from the lid */
const STEAM='<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8" style="filter:blur(2.2px)"><path d="M166 74c-9-12 9-20 0-34"/><path d="M190 68c-9-13 9-22 0-38"/><path d="M214 74c-9-12 9-20 0-34"/></g>';
/* the pot with its steam, big or small, standing on the same worktop */
const POT=()=>`<g${SC().sm?' transform="translate(196 174) scale(.62) translate(-196 -174)"':''}>${SC().cd?'':STEAM}<image href="${IMG.k_pot_r}" x="112" y="62" width="168" height="112"/></g>`;
/* what I can see, beside each question: the same pot, spoon and worktop as the first picture, close up */
const soupSee=(what,alt)=>{const pot=POT(),spoon=`<image href="${SPOON()}" x="66" y="66" width="104" height="116" transform="rotate(14 118 124)"/>`,
  [box,inner]={pot:['118 22 160 160',pot],spoon:['56 62 124 124',spoon],mug:['56 62 124 124',`<image href="${IMG.k_mug}" x="118" y="118" width="58" height="52"/>`+spoon],both:['62 14 216 216',`<g transform="translate(28 0)">${pot}</g>`+spoon]}[what];
 return `<svg viewBox="${box}" role="img" aria-label="${alt}" preserveAspectRatio="xMidYMid slice"><image href="${IMG.kit}" x="-610" y="-697" width="2160" height="1440"/>${inner}</svg>`};
/* My Rabbi's questions, one at a time, each with why it matters. A wrong answer about what I can see is not sent: I look again.
   The first choice (index 1 of step 0) is the message itself, as it always was, so an older save carries on from his first question */
function rabbiSteps(){const k=soupCase(),c=SC(),q=(t,why)=>`${t}<span class="wy">${why}</span>`,done=1,
  into='Then put the whole spoon into a clean pot of boiling water for about three seconds, and rinse it in cold water.',
  spoon='The spoon has been in hot milk and in hot meat, so it needs kashering. Wait 24 hours and wash it. '+into,
  RULE={
   week:['Then I don’t need to ask how much soup there is. Your spoon hadn’t been in hot milk for a week, so the taste in it was stale, and a stale taste doesn’t forbid food.','So the soup is kosher, and the pot needs nothing.',spoon],
   big:['Your spoon was in hot milk last night, so the taste in it was still good, and some went into the soup. But the soup is far more than sixty times the spoon, so that taste is lost.','So the soup is kosher. The pot needs nothing, because the taste from the spoon was lost in the soup.',spoon],
   small:['Your spoon was in hot milk last night, so the taste in it was still good, and some went into the soup. In a big pot it would have been lost. One bowl isn’t enough.','So the soup isn’t kosher, and you can’t eat it. It was hot in the pot, so the pot needs kashering as well as the spoon.','Wait 24 hours, and wash them both. Then put each one into a big, clean pot of boiling water for about three seconds, and rinse it in cold water.'],
   metal:['Clean metal gives no taste to the food. There’s also far more than sixty times as much soup as spoon.','So the soup is kosher, and the pot needs nothing.',spoon],
   veg:['There was no meat in the soup, and no milk. The pot and the spoon are both clean metal, so neither gave it any taste.','So the soup is kosher, and the spoon doesn’t need kashering.','Next time use a meat spoon or a parev one. We don’t do this on purpose.'],
   yog:['The yoghurt is milk itself, and it went into a meat soup. But there’s far more than sixty times as much soup, so its taste is lost. The taste in the wood was a week old, and stale.','So the soup is kosher, and the pot needs nothing.',spoon],
   cold:['Then I don’t need to ask anything else. When everything is cold and clean, no taste moves between the spoon and the soup.','The soup is kosher, and the pot needs nothing.','The spoon doesn’t need kashering. Wash it well in cold water, and put it back with your milk things.']}[k],
  /* a day saved before there were cases has no f.sc, and its week-old spoon was asked a seventh question */
  weekEnds=k==='week'&&!!F().sc,kind=c.vg?'vegetable':'chicken',
  HOT=q('Is the spoon wood or metal?','Wood soaks up taste and gives it out again. Clean metal gives none out.'),WAS=c.vg?'Was it hot when you stirred it?':'Then the soup is meat. Was it hot when you stirred it?',
  hotWhy='Taste moves between a spoon and food when they’re hot. Hot means too hot to keep a hand in.',CLEAN=q('Was the spoon clean when it went into the soup?','If there was milk on it, then milk itself went into the soup.'),
  MUCH=q('Last question. How much soup is there, next to the part of the spoon that went in?','A taste is lost in sixty times as much food.');
 return[
  {o:[['Is my kitchen still kosher?',0,'My Rabbi can’t tell from this. I’ll say what happened.'],
   [`I stirred ${c.cd?'cold':'hot'} ${kind} soup${c.vg?' in my meat pot':''} with my milk spoon. I’ve put the pot and the spoon aside. What should I do?`,['Thank you for stopping, and for asking. Most mistakes like this can be put right. I have a few questions for you.',q('Is there meat or chicken in the soup itself? Or is it only the pot that’s fleishik, used for meat?','Chicken counts as meat. A pot only carries the taste of what was cooked in it.')]],
   ['I used the wrong spoon. Sorry!',0,'I don’t need to say sorry. My Rabbi needs to know which spoon, and what was in the pot.']]},
  {see:[soupSee('pot','My pot of soup'),`In the pot: ${c.vg?'carrots, celery and potatoes':'chicken, carrots and celery'}, in water.`],o:[['It’s only vegetables, in my meat pot',c.vg?q(WAS,hotWhy):0,'I look again. There’s chicken in my soup.'],
   ['There’s chicken in the soup',c.vg?0:q(WAS,hotWhy),'I look again. There are only vegetables in my soup.']].map(o=>o[1]?o.slice(0,2):o)},
  {see:[soupSee('pot','My pot of soup'),c.cd?'The soup came straight from the fridge. Nothing here was hot.':'The soup was bubbling on the hob when I stirred it.'],o:[c.cd?['Yes, it was bubbling on the hob',0,'I look again. The soup came from the fridge.']:['Yes, it was bubbling on the hob',HOT],
   c.cd?['No, it was cold from the fridge',CLEAN]:['No, it was cold',0,'I look again. The soup was bubbling when I stirred it.']]},
  ...(c.cd?[]:[{see:[soupSee('spoon',c.mt?'My milk spoon, made of steel':'My milk spoon, made of wood'),c.mt?'My milk spoon is made of steel.':'My milk spoon is made of wood.'],o:[c.mt?['It’s metal',c.vg?q('Were the pot and the spoon both clean?','If there was meat or milk on them, then it went into the soup.'):CLEAN]:['It’s metal',0,'I look again. My milk spoon is wooden.'],
   c.mt?['It’s wooden',0,'I look again. My milk spoon is steel.']:['It’s wooden',q('When did the spoon last stir something hot and milchik, with milk in it?','For 24 hours the taste in the wood is good. After that it’s stale, and a stale taste doesn’t forbid food.')]]}]),
  ...(c.cd||c.mt?[]:[{see:c.d?[soupSee('mug','My milk spoon, beside my mug'),'Last night I stirred hot milk with it, for my cocoa.']:[soupSee('spoon','My milk spoon'),c.yo?'It hasn’t been in anything hot since last week. Today I took some cold yoghurt with it.':'It’s been in the drawer since last week.'],
   o:[['Last night, in hot milk',...(c.d?[CLEAN]:[0,c.yo?'I look again. Only cold yoghurt since last week.':'I look again. It’s been in the drawer since last week.'])],
    ['Not for a week',...(c.d?[0,'I look again. I stirred hot milk with it last night.']:[CLEAN])]]}]),
  ...([{see:[soupSee(c.vg?'both':'spoon',c.yo?'My milk spoon, with a little yoghurt in it':c.vg?'My pot and my milk spoon, both clean':'My milk spoon, clean and dry'),c.yo?'There was a little yoghurt on it.':c.vg?'The pot was clean before I cooked, and so was the spoon.':c.d?'I washed it last night. It was clean and dry.':c.mt?'I washed it with soap. It was clean and dry.':'It was clean and dry in the drawer.'],
   o:[c.yo?['Yes, it was clean',0,'I look again. There was yoghurt on it.']:weekEnds||c.vg||c.cd?[c.vg?'Yes, both were clean':'Yes, it was clean and dry',RULE,done]:['Yes, it was clean and dry',MUCH],
    c.yo?['No, it had yoghurt on it',q('Then milk went into the soup. How much soup is there, next to the yoghurt?','A taste is lost in sixty times as much food.')]:['No, there was milk on it',0,c.vg?'I look again. They were both clean.':'I look again. The spoon was clean and dry.']]}]),
  ...(c.cd||c.vg||weekEnds?[]:[c.sm?{see:[soupSee('both','My small pot of soup and my milk spoon'),'One bowl of soup, about twenty tablespoons. The part of the spoon that went in is the size of one tablespoon.'],o:[['About twenty times as much',RULE],
    ['Much more than sixty times',0,'I look again. One bowl is only about twenty tablespoons.']]}
   :{see:[soupSee('both','My pot of soup and my milk spoon'),c.yo?'About two litres of soup. The yoghurt was less than a teaspoon.':'About two litres of soup. The part of the spoon that went in is the size of a tablespoon.'],o:[['About ten times as much',0,c.yo?'I look again. Two litres is hundreds of teaspoons.':'I look again. Two litres is more than a hundred tablespoons.'],
    ['Much more than sixty times',RULE]]}])]}
const rabbiEnd=()=>{const c=SC();return c.sm?'I’ll make something else for supper. The pot and the spoon wait until this time tomorrow, and then I’ll kasher them.':c.cd?'I wash the spoon, and the soup goes on the hob for supper.':c.vg?'The soup goes back on the hob for supper, and I take out a parev spoon.':'The soup goes back on the hob for supper. The spoon waits until this time tomorrow, and then I’ll kasher it.'};
