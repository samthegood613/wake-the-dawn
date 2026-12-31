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
const aside=()=>F().stir?im(SC().mt?'k_spoon_m':'k_spoon_b',2533+322,436,50,56,'','transform:rotate(38deg)')+(SC().sm?im('k_pot_r',2533+905,457,52,35):im('k_pot_r',2533+892,440,78,52)):'';
const ASIDE=()=>cap(answered('rabbi')?SC().sm?'The soup wasn’t kosher. The pot and the spoon wait here until tomorrow, and then I’ll kasher them.':SC().cd?'The soup is kosher, and it’s for supper. I’ve washed the spoon well.':SC().vg?'The soup is kosher, and it’s for supper. The spoon can go back in the milk drawer.':'The soup is kosher, and it’s for supper. The spoon waits here until tomorrow, and then I’ll kasher it.':sent('rabbi').length?'I’ve put these aside. My Rabbi is asking me about them.':'I’ve put these aside. I still need to write to my Rabbi.');
function stir(){if(F().stir)return phone('rabbi');fast=true;walk(3240,()=>{fast=false;soupPot()})}
function soupPot(){soupPick();const WHY=['Rinsing the spoon doesn’t answer the question. First I need to stop.','I don’t throw anything away before I’ve asked my Rabbi.'],moved=new Set();
 panel(`<h2>${SC().vg?'Vegetable soup':'Chicken soup'}</h2><div class="big soup"><svg viewBox="0 0 360 190" role="img" aria-label="A ${SC().cd?'':'steaming '}pot with a red mark, and a ${SC().mt?'steel':'wooden'} spoon with a blue mark"><defs><clipPath id="cS"><rect width="360" height="190" rx="18"/></clipPath></defs><g clip-path="url(#cS)"><image href="${IMG.view}" x="250" y="-70" width="190" height="190" preserveAspectRatio="xMidYMid slice"/><image href="${IMG.kit}" x="-610" y="-697" width="2160" height="1440"/><g data-m="pot">${POT()}</g><g data-m="spoon"><image href="${SPOON()}" x="66" y="66" width="104" height="116" transform="rotate(14 118 124)"/></g></g></svg></div><p id="wt">${SC().sm?'I’ve just stirred a bowl of hot soup':SC().cd?'I’ve stirred my cold soup':SC().vg?'I’ve just stirred my soup':'I’ve just stirred my hot soup'}, and now I see the spoon. Blue is for milk. This is my meat pot. What do I do first?</p><div class="list" id="sq">${shuffle([['Rinse the spoon and carry on',0],['Throw everything away',1],['Stop, and put both aside',2]]).map(q=>`<button class="btn alt" data-q="${q[1]}">${q[0]}</button>`).join('')}</div>`,null,1);
 on('[data-q]',b=>{const q=+b.dataset.q;if(q<2){A.no();helped('rabbi');shake(b);b.disabled=true;b.style.opacity=.45;$('#wt').textContent=WHY[q];return}
  A.tick();$('#sq').remove();$('#wt').textContent='I’ll put each one aside.';$('#panel .soup').classList.add('mv');
  on('[data-m]',async g=>{const m=g.dataset.m;if(moved.has(m))return;moved.add(m);A.cloth();g.style.transform=`translate(${m==='pot'?84:-62}px,0)`;if(moved.size<2)return;
   F().stir=1;save();$('#wt').textContent=knows('rav')?'“Make yourself a Rabbi.” So now I’ll ask mine.':'Now I’ll ask my Rabbi.';$('#panel .cl')?.remove();await wait(1100);shut();objects();hots();phone('rabbi')})})}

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
   metal:['Clean metal gives no taste to the food. So I don’t need to ask when you last used it, or how much soup there is.','The soup is kosher, and the pot needs nothing.',spoon],
   veg:['There was no meat in the soup, and no milk. The pot and the spoon are both clean metal, so neither gave it any taste.','So the soup is kosher, and the spoon doesn’t need kashering.','Next time use a meat spoon or a parev one. We don’t do this on purpose.'],
   yog:['The yoghurt is milk itself, and it went into a meat soup. But there’s far more than sixty times as much soup, so its taste is lost. The taste in the wood was a week old, and stale.','So the soup is kosher, and the pot needs nothing.',spoon],
   cold:['Then I don’t need to ask anything else. When everything is cold, no taste moves between the spoon and the soup.','The soup is kosher, and the pot needs nothing.','The spoon doesn’t need kashering. Wash it well in cold water, and put it back with your milk things.']}[k],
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
   c.cd?['No, it was cold from the fridge',RULE,done]:['No, it was cold',0,'I look again. The soup was bubbling when I stirred it.']]},
  ...(c.cd?[]:[{see:[soupSee('spoon',c.mt?'My milk spoon, made of steel':'My milk spoon, made of wood'),c.mt?'My milk spoon is made of steel.':'My milk spoon is made of wood.'],o:[c.mt?['It’s metal',c.vg?q('Were the pot and the spoon both clean?','If there was meat or milk on them, then it went into the soup.'):CLEAN]:['It’s metal',0,'I look again. My milk spoon is wooden.'],
   c.mt?['It’s wooden',0,'I look again. My milk spoon is steel.']:['It’s wooden',q('When did the spoon last stir something hot and milchik, with milk in it?','For 24 hours the taste in the wood is good. After that it’s stale, and a stale taste doesn’t forbid food.')]]}]),
  ...(c.cd||c.mt?[]:[{see:c.d?[soupSee('mug','My milk spoon, beside my mug'),'Last night I stirred hot milk with it, for my cocoa.']:[soupSee('spoon','My milk spoon'),c.yo?'It hasn’t been in anything hot since last week. Today I took some cold yoghurt with it.':'It’s been in the drawer since last week.'],
   o:[['Last night, in hot milk',...(c.d?[CLEAN]:[0,c.yo?'I look again. Only cold yoghurt since last week.':'I look again. It’s been in the drawer since last week.'])],
    ['Not for a week',...(c.d?[0,'I look again. I stirred hot milk with it last night.']:[CLEAN])]]}]),
  ...(c.cd?[]:[{see:[soupSee(c.vg?'both':'spoon',c.yo?'My milk spoon, with a little yoghurt in it':c.vg?'My pot and my milk spoon, both clean':'My milk spoon, clean and dry'),c.yo?'There was a little yoghurt on it.':c.vg?'The pot was clean before I cooked, and so was the spoon.':c.d?'I washed it last night. It was clean and dry.':c.mt?'I washed it with soap. It was clean and dry.':'It was clean and dry in the drawer.'],
   o:[c.yo?['Yes, it was clean',0,'I look again. There was yoghurt on it.']:weekEnds||c.mt?[c.vg?'Yes, both were clean':'Yes, it was clean and dry',RULE,done]:['Yes, it was clean and dry',MUCH],
    c.yo?['No, it had yoghurt on it',q('Then milk went into the soup. How much soup is there, next to the yoghurt?','A taste is lost in sixty times as much food.')]:['No, there was milk on it',0,c.vg?'I look again. They were both clean.':'I look again. The spoon was clean and dry.']]}]),
  ...(c.cd||c.mt||weekEnds?[]:[c.sm?{see:[soupSee('both','My small pot of soup and my milk spoon'),'One bowl of soup, about twenty tablespoons. The part of the spoon that went in is the size of one tablespoon.'],o:[['About twenty times as much',RULE],
    ['Much more than sixty times',0,'I look again. One bowl is only about twenty tablespoons.']]}
   :{see:[soupSee('both','My pot of soup and my milk spoon'),c.yo?'About two litres of soup. The yoghurt was less than a teaspoon.':'About two litres of soup. The part of the spoon that went in is the size of a tablespoon.'],o:[['About ten times as much',0,c.yo?'I look again. Two litres is hundreds of teaspoons.':'I look again. Two litres is more than a hundred tablespoons.'],
    ['Much more than sixty times',RULE]]}])]}
const rabbiEnd=()=>{const c=SC();return c.sm?'I’ll make something else for supper. The pot and the spoon wait until this time tomorrow, and then I’ll kasher them.':c.cd?'I wash the spoon, and the soup goes on the hob for supper.':c.vg?'The soup goes back on the hob for supper, and I take out a parev spoon.':'The soup goes back on the hob for supper. The spoon waits until this time tomorrow, and then I’ll kasher it.'};
