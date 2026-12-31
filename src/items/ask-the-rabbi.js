/* ===== ASK THE RABBI: a milk spoon in the meat pot. From Sam's book, 6.13 =====
   Sam, 31 December: "We must work through the actual checklist of questions… Based on my answers, the Rabbi will tell me if it's kosher
   or not. Remember the lesson is not just ask your rabbi, it's understand Kashrut."
   f.stir means both are put aside. The message to the Rabbi is ASKS.rabbi (phone-dilemmas.js); its steps are rabbiSteps() below.
   Every question and every ruling is from Peninei Halacha, Kashrut 2: team/sources/kashrut-mistake-checklist.md gives the place for each.
   Both people have a wooden milk spoon, a full pot on the hob and far more than sixty. Daniel used the spoon in hot milk last night;
   Rachel's has been in the drawer for a week. Nothing else is ruled on here: the other branches are questions for Sam */
const soup=()=>F().stir?[sent('rabbi').length?'Answer my Rabbi’s questions':'Write to my Rabbi','About the pot and the spoon']:['Make chicken soup for supper','In my kitchen'];
const aside=()=>F().stir?im('k_spoon_b',2533+322,436,50,56,'','transform:rotate(38deg)')+im('k_pot_r',2533+892,440,78,52):'';
const ASIDE=()=>cap(answered('rabbi')?'The soup is kosher, and it’s for supper. The spoon waits here until tomorrow, and then I’ll kasher it.':sent('rabbi').length?'I’ve put these aside. My Rabbi is asking me about them.':'I’ve put these aside. I still need to write to my Rabbi.');
function stir(){if(F().stir)return phone('rabbi');fast=true;walk(3240,()=>{fast=false;soupPot()})}
function soupPot(){const WHY=['Rinsing the spoon doesn’t answer the question. First I need to stop.','I don’t throw anything away before I’ve asked my Rabbi.'],moved=new Set();
 panel(`<h2>Chicken soup</h2><div class="big soup"><svg viewBox="0 0 360 190" role="img" aria-label="A steaming pot with a red mark, and a wooden spoon with a blue mark"><defs><clipPath id="cS"><rect width="360" height="190" rx="18"/></clipPath></defs><g clip-path="url(#cS)"><image href="${IMG.view}" x="250" y="-70" width="190" height="190" preserveAspectRatio="xMidYMid slice"/><image href="${IMG.kit}" x="-610" y="-697" width="2160" height="1440"/><g data-m="pot">${STEAM}<image href="${IMG.k_pot_r}" x="112" y="62" width="168" height="112"/></g><g data-m="spoon"><image href="${IMG.k_spoon_b}" x="66" y="66" width="104" height="116" transform="rotate(14 118 124)"/></g></g></svg></div><p id="wt">I’ve just stirred my hot soup, and now I see the spoon. Blue is for milk. This is my meat pot. What do I do first?</p><div class="list" id="sq">${shuffle([['Rinse the spoon and carry on',0],['Throw everything away',1],['Stop, and put both aside',2]]).map(q=>`<button class="btn alt" data-q="${q[1]}">${q[0]}</button>`).join('')}</div>`,null,1);
 on('[data-q]',b=>{const q=+b.dataset.q;if(q<2){A.no();helped('rabbi');shake(b);b.disabled=true;b.style.opacity=.45;$('#wt').textContent=WHY[q];return}
  A.tick();$('#sq').remove();$('#wt').textContent='I’ll put each one aside.';$('#panel .soup').classList.add('mv');
  on('[data-m]',async g=>{const m=g.dataset.m;if(moved.has(m))return;moved.add(m);A.cloth();g.style.transform=`translate(${m==='pot'?84:-62}px,0)`;if(moved.size<2)return;
   F().stir=1;save();$('#wt').textContent=knows('rav')?'“Make yourself a Rabbi.” So now I’ll ask mine.':'Now I’ll ask my Rabbi.';$('#panel .cl')?.remove();await wait(1100);shut();objects();hots();phone('rabbi')})})}

/* steam, drawn: the soup is hot. It sits behind the pot and rises from the lid */
const STEAM='<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8" style="filter:blur(2.2px)"><path d="M166 74c-9-12 9-20 0-34"/><path d="M190 68c-9-13 9-22 0-38"/><path d="M214 74c-9-12 9-20 0-34"/></g>';
/* what I can see, beside each question: the same pot, spoon and worktop as the first picture, close up */
const soupSee=(what,alt)=>{const pot=`${STEAM}<image href="${IMG.k_pot_r}" x="112" y="62" width="168" height="112"/>`,spoon=`<image href="${IMG.k_spoon_b}" x="66" y="66" width="104" height="116" transform="rotate(14 118 124)"/>`,
  [box,inner]={pot:['118 22 160 160',pot],spoon:['56 62 124 124',spoon],mug:['56 62 124 124',`<image href="${IMG.k_mug}" x="118" y="118" width="58" height="52"/>`+spoon],both:['62 14 216 216',`<g transform="translate(28 0)">${pot}</g>`+spoon]}[what];
 return `<svg viewBox="${box}" role="img" aria-label="${alt}" preserveAspectRatio="xMidYMid slice"><image href="${IMG.kit}" x="-610" y="-697" width="2160" height="1440"/>${inner}</svg>`};
/* My Rabbi's questions, one at a time, each with why it matters. A wrong answer about what I can see is not sent: I look again.
   The first choice (index 1 of step 0) is the message itself, as it always was, so an older save carries on from his first question */
function rabbiSteps(){const D=S.who==='m',q=(t,why)=>`${t}<span class="wy">${why}</span>`,
  used=D?'Your spoon was in hot milk last night, so the taste in it was still good, and some went into the soup. But the soup is far more than sixty times the spoon, so that taste is lost. With less than sixty, the soup would have been forbidden.':'Your spoon hadn’t been in hot milk for a week, so the taste in it was stale, and a stale taste doesn’t forbid the soup. The soup is also far more than sixty times the spoon.';
 return[
  {o:[['Is my kitchen still kosher?',0,'My Rabbi can’t tell from this. I’ll say what happened.'],
   ['I stirred hot chicken soup with my milk spoon. I’ve put the pot and the spoon aside. What should I do?',['Thank you for stopping, and for asking. Most mistakes like this can be put right. I have six questions for you.',q('Is there chicken in the soup itself? Or is it only the pot that’s fleishik, used for meat?','Chicken is meat itself. A pot only carries the taste of what was cooked in it.')]],
   ['I used the wrong spoon. Sorry!',0,'I don’t need to say sorry. My Rabbi needs to know which spoon, and what was in the pot.']]},
  {see:[soupSee('pot','My pot of soup, steaming'),'In the pot: chicken, carrots and celery, in water.'],o:[['It’s only vegetables, in my meat pot',0,'I look again. There’s chicken in my soup.'],
   ['There’s chicken in the soup',q('Then the soup is meat. Was it hot when you stirred it?','Taste moves between a spoon and food when they’re hot. Hot means too hot to keep a hand in.')]]},
  {see:[soupSee('pot','My pot of soup, steaming'),'The soup was bubbling on the hob when I stirred it.'],o:[['Yes, it was bubbling on the hob',q('Is the spoon wood or metal?','Wood soaks up taste and gives it out again. Clean metal gives none out.')],
   ['No, it had cooled down',0,'I look again. The soup was bubbling when I stirred it.']]},
  {see:[soupSee('spoon','My milk spoon, made of wood'),'My milk spoon is made of wood.'],o:[['It’s metal',0,'I look again. My milk spoon is wooden.'],
   ['It’s wooden',q('When did the spoon last stir something hot and milchik, with milk in it?','For 24 hours the taste in the wood is good. After that it’s stale, and a stale taste doesn’t forbid food.')]]},
  {see:D?[soupSee('mug','My milk spoon, beside my mug'),'Last night I stirred hot milk with it, for my cocoa.']:[soupSee('spoon','My milk spoon'),'It’s been in the drawer since last week.'],
   o:[['Last night, in hot milk',...(D?[q('Was the spoon clean when it went into the soup?','If there was milk on it, then milk itself went into the soup.')]:[0,'I look again. It’s been in the drawer since last week.'])],
    ['Not for a week',...(D?[0,'I look again. I stirred hot milk with it last night.']:[q('Was the spoon clean when it went into the soup?','If there was milk on it, then milk itself went into the soup.')])]]},
  {see:[soupSee('spoon','My milk spoon, clean and dry'),D?'I washed it last night. It was clean and dry.':'It was clean and dry in the drawer.'],o:[['Yes, it was clean and dry',q('Last question. How much soup is there, next to the part of the spoon that went in?','A taste is lost in sixty times as much food.')],
   ['No, there was milk on it',0,'I look again. The spoon was clean and dry.']]},
  {see:[soupSee('both','My pot of soup and my milk spoon'),'About two litres of soup. The part of the spoon that went in is the size of a tablespoon.'],o:[['About ten times as much',0,'I look again. Two litres is more than a hundred tablespoons.'],
   ['Much more than sixty times',[used,'So the soup is kosher. The pot needs nothing, because the taste from the spoon was lost in the soup.','The spoon has been in hot milk and in hot meat, so it needs kashering. Wait 24 hours and wash it. Then put the whole spoon into a clean pot of boiling water for about three seconds, and rinse it in cold water.']]]}]}
const rabbiEnd=()=>'The soup goes back on the hob for supper. The spoon waits until this time tomorrow, and then I’ll kasher it.';
