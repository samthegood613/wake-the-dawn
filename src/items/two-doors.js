/* ===== TWO DOORS: the story, and every chapter =====
   Sam, 30 December: "on the one hand I want it to be a cohesive journey step by step and on the other to give the player automony to choose
   and replay whichever levels they like". Carry on is the story, in order. Choose a chapter is practice: open from the first day, with its own
   save (LS.pr in game.js), so it never changes the story. Daniel and Rachel each have a story of their own. */
const TALE=[
 {k:'d1',t:'Monday, with help',go:k=>start(k,1)},
 {k:'d2',t:'Tuesday, on my own',go:k=>start(k,2)},
 {k:'pay1',t:'Payday',s:'My salary has come in.',go:k=>openYear(k,'pay1',1)},
 {k:'shab',t:'Friday, and Shabbat comes in',s:'Getting ready, candles and Kiddush',go:k=>openYear(k,'shab',1)},
 {k:'shday',t:'Shabbat day, and Havdalah',s:'Shul, Kiddush, lunch, the afternoon and Havdalah',go:k=>openYear(k,'shday',1)},
 {k:'bank',t:'An afternoon at the food bank',s:'Mrs Levin is packing boxes for Shabbat.',go:k=>openYear(k,'bank',1)},
 {k:'purim',t:'Purim',s:'It’s the week of Purim.',go:k=>openYear(k,'purim',1)},
 {k:'pay1b',t:'Payday, after Purim',s:'The envelopes, as I left them.',go:k=>openYear(k,'pay1b',1)},
 {k:'prep',t:'The week before Pesach',s:'Pesach is a week away, and my home isn’t ready.',go:k=>openYear(k,'prep',1)},
 {k:'cham',t:'The night before Pesach',s:'Tonight I search my home for chametz.',go:k=>openYear(k,'cham',1)},
 {k:'seder',t:'A seder with friends',s:'The fifteen steps of the seder',go:k=>openYear(k,'seder',1)},
 {k:'seder2',t:'The second seder',s:'With Noa, at her aunt and uncle’s table',go:k=>openYear(k,'seder2',1)},
 {k:'omer',t:'The Omer',s:'From the second night of Pesach, I count.',go:k=>openYear(k,'omer',1)},
 {k:'shav',t:'The night of Shavuot',s:'Shul is open all night, and I’d like to learn.',go:k=>openYear(k,'shav',1)},
 {k:'yomtov',t:'Yom Tov in my kitchen',s:'Shavuot is two days, and then it’s Shabbat.',go:k=>openYear(k,'yomtov',1)},
 {k:'pay1c',t:'Payday, after Shavuot',s:'The envelopes, as I left them.',go:k=>openYear(k,'pay1c',1)},
 {k:'friend',t:'A friend’s big day',s:k=>k==='m'?'Josh has something to tell me.':'Leah has something to tell me.',go:k=>openYear(k,'friend',1)},
 {k:'weeks',t:'The Three Weeks',s:'From 17 Tammuz to Tisha B’Av',go:k=>openYear(k,'weeks',1)},
 {k:'av',t:'Tisha B’Av',s:'The day we remember the Temple is coming.',go:k=>openYear(k,'av',1)},
 {k:'elul',t:'Elul',s:'The month before Rosh Hashanah.',go:k=>openYear(k,'elul',1)},
 {k:'pay1d',t:'Payday, before Rosh Hashanah',s:'The envelopes, as I left them.',go:k=>openYear(k,'pay1d',1)},
 {k:'rosh',t:'Rosh Hashanah',s:'The new year begins this evening.',go:k=>openYear(k,'rosh',1)},
 {k:'ten',t:'The Ten Days',s:'From Rosh Hashanah to Yom Kippur',go:k=>openYear(k,'ten',1)},
 {k:'kip',t:'Yom Kippur',s:'Ten days after Rosh Hashanah.',go:k=>openYear(k,'kip',1)},
 {k:'suk',t:'Sukkot',s:'Five days after Yom Kippur, and there’s a sukkah to build.',go:k=>openYear(k,'suk',1)},
 {k:'chm',t:'Chol Hamoed',s:'The middle days of Sukkot.',go:k=>openYear(k,'chm',1)},
 {k:'simt',t:'Simchat Torah',s:'The last days of Sukkot.',go:k=>openYear(k,'simt',1)},
 {k:'chan',t:'Chanukah',s:'Lighting in my window',go:k=>openYear(k,'chan',1)},
 {k:'rc',t:'Rosh Chodesh',s:'The new month, and the blessing on the moon',go:k=>openYear(k,'rc',1)},
 {k:'tub',t:'Tu Bishvat',s:'It’s the new year for trees.',go:k=>openYear(k,'tub',1)},
 {k:'wed',t:'The wedding',s:'From the proposal to the dancing',go:k=>openYear(k,'wed',1)},
 {k:'mar',t:'The morning after the wedding',s:'We wake up in our own home.',go:k=>openYear(k,'mar',1)},
 {k:'tovel',t:'The wedding presents',s:'Some of them go to the mikveh first.',go:k=>openYear(k,'tovel',1)},
 {k:'pay2',t:'Our first payday together',s:'Both our salaries have come in.',go:k=>openYear(k,'pay2',1)},
 {k:'fshab',t:'Our first Shabbat',s:'The first Shabbat that we’re married.',go:k=>openYear(k,'fshab',1)},
 {k:'honey',t:'A few days by the sea',s:'We pack for the coast, and the kitchen comes too.',go:k=>openYear(k,'honey',1)},
 {k:'pay3',t:'Another payday',s:'What we owe, and what we give.',go:k=>openYear(k,'pay3',1)},
 {k:'twins',t:'The twins',s:'A boy and a girl were born this morning.',go:k=>openYear(k,'twins',1)},
 {k:'eruv',t:'The eruv',s:'We draw a map, and put up a wire.',go:k=>openYear(k,'eruv',1)},
 {k:'school',t:'The Torah school',s:'The school has written to me.',go:k=>openYear(k,'school',1)}];
/* the story is one Jewish year, from Monday morning to the wedding. A chapter opens for playing again once either of them has lived it,
   or all at once for somebody who says they've played before (Sam, 31 December) */
const openAll=()=>!!LS.get('all',false),begunAny=()=>['m','w'].some(k=>begun(k)),livedAny=q=>['m','w'].some(k=>lived(k,q)),
 shut1=q=>q==='cards'?shut1('friend'):!openAll()&&TALE.some(t=>t.k===q)&&!livedAny(q);
function askAll(back){$('#whoq').textContent='Open every chapter?';$('#who').className='who one';
 $('#who').innerHTML='<p class="far">The story is made to be played from the beginning, one chapter after another. If you’ve played before, you can open them all now.</p><button class="btn" data-ya>Yes, open every chapter</button><button class="btn alt" data-na>No, keep to the story</button>';
 $('#who [data-ya]').onclick=()=>{A.on();A.good(2);LS.set('all',true);chapters()};$('#who [data-na]').onclick=()=>{A.on();A.tick();back()}}
const lived=(k,q)=>q==='d1'||q==='d2'?LS.get('done_'+k+q[1],false):LS.get('story_'+k,[]).includes(q),
 stopped=k=>{const s=LS.get('save5',null);return s&&s.who===k?s:LS.get('kept_'+k,null)},
 nextIn=k=>TALE.find(q=>(q.k[0]==='d'||YEAR[q.k])&&!lived(k,q.k)),/* a chapter that isn't made yet is stepped over */
 begun=k=>!!stopped(k)||lived(k,'d1'),
 lastWho=()=>{const s=LS.get('save5',null),l=s?s.who:LS.get('last',null);return l&&begun(l)?l:['w','m'].find(begun)},
 namedW=k=>k==='m'?'Daniel':'Rachel';
/* what happens next, in a few words */
function whatNext(k){const s=stopped(k),n=nextIn(k);return s?`${s.day===1?'Monday':'Tuesday'}, where I stopped`:n?(begun(k)?n.t:'Begin with the dawn'):'The whole story'}
/* the other person's morning is put away safely before this one opens */
function switchTo(k){LS.pr=false;const s=LS.get('save5',null);if(s&&s.who!==k){LS.set('kept_'+s.who,s);LS.set('save5',null)}LS.set('last',k)}
function carryOn(k){const s=stopped(k),n=nextIn(k);switchTo(k);
 if(s){LS.set('kept_'+k,null);LS.set('save5',s);return resume(s)}
 if(n&&(n.k==='d1'||n.k==='d2'))return n.go(k);
 $('#title').classList.add('on');document.body.className='titl';$('#whoq').textContent=n?(n.s.call?n.s(k):n.s):'The story has come this far.';$('#who').className='who one';
 $('#who').innerHTML=pickWho.fig(k)+(n?`<button class="btn" data-nx1>${n.t}</button>`:'<p class="far">That’s the whole story so far. Every chapter is open to play again.</p>')+(lived(k,'d2')&&!lived(k,'tea')?'<button class="btn alt" data-tea>Noa has asked me for tea</button>':lived(k,'d2')&&!lived(k,'shiur')?'<button class="btn alt" data-shi>The Rabbi’s shiur this evening</button>':lived(k,'d2')&&!lived(k,'kinds')?'<button class="btn alt" data-kin>The Rabbi’s next shiur</button>':lived(k,'d2')&&!lived(k,'sides')?'<button class="btn alt" data-sid>Two sides of my kitchen</button>':lived(k,'d2')&&!lived(k,'careful')?'<button class="btn alt" data-crf>A shiur on lashon hara</button>':'')+`<button class="btn alt" data-an>Another day at home</button><button class="btn alt" data-bk>Back</button>`;
 if(n)$('#who [data-nx1]').onclick=()=>{A.on();A.tick();n.go(k)};{const t=$('#who [data-tea]');if(t)t.onclick=()=>{A.on();A.tick();teaAt(k,1)};const r=$('#who [data-shi]');if(r)r.onclick=()=>{A.on();A.tick();shiurAt(k,1)};const i=$('#who [data-kin]');if(i)i.onclick=()=>{A.on();A.tick();kindsAt(k,1)};const d=$('#who [data-sid]');if(d)d.onclick=()=>{A.on();A.tick();openYear(k,'sides',1)};const c=$('#who [data-crf]');if(c)c.onclick=()=>{A.on();A.tick();carefulAt(k,1)}}$('#who [data-an]').onclick=()=>{A.on();A.tick();start(k,2)};$('#who [data-bk]').onclick=pickWho}
/* a chapter of the story ends here */
function livedIt(q){if(!LS.pr)LS.set('story_'+S.who,[...new Set([...LS.get('story_'+S.who,[]),q])])}

/* a chapter that has been played to its end, by each of them. It's only a note for the chapter page: nothing is counted (Sam, 31 December).
   The same note is kept in the story and in practice. A free afternoon leaves none */
const PLAYS={mez:'mez',kel:'kel',dvar:'dvar',shop:'shop',mine:'mine',work:'work',lunch:'lunch',gossip:'gossip',supper:'supper',fund:'fund',desk:'desk',rabbi:'stir'};
function played(q,w=S.who){if(!q||(S&&S.f&&S.f.wan)||LS.un)return;const a=LS.get('played_'+w,[]);if(!a.includes(q))LS.set('played_'+w,[...a,q])}
/* a unit is ticked when it was played to its review, or, in an older save, when every part of it was played on its own */
const wasPlayed=(w,q)=>{const U=unitOf(q);return LS.get('played_'+w,[]).includes(q)||(U&&U[5]?U[5].filter(p=>p!=='hen').every(p=>wasPlayed(w,p)):q==='mon'||q==='tue'?lived(w,q==='mon'?'d1':'d2'):lived(w,q))};
function markRows(w){$$('#who .yr button').forEach(b=>{const q=b.dataset.u||b.dataset.c1||b.dataset.y||(b.hasAttribute('data-late')?'late':''),i=b.querySelector('i');if(q&&i&&!i.querySelector('.pld')&&wasPlayed(w,q))i.insertAdjacentHTML('beforeend','<u class="pld" role="img" aria-label="Played"></u>')})}
/* ----- every chapter ----- */
/* Sam, 31 December: "A lot of these chapters are too granular... chapters should be more substantial. Work on what else can and should be grouped
   together as a unit", and "Yes to the gropuings." "Yes, like this" to twelve rows (2 January 2027). The everyday page is twelve rows (UNITS). A unit plays its parts one after another as one chapter,
   with one review at the end. DAILY is the list of parts: what each is called, its picture and how its scene starts.
   index.html#parts shows the parts on the page as well, each on its own as it used to be. That is for us and for the tests, not for players. */
/* a morning that has already been lived, so that I can go straight to one thing in it */
function atHome(who,day,f,x,go){run++;S={...fresh(who,day),x:x||2200,pose:'up',L:1,t:480};S.f={modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,ph:1,...f,chat:{shul:1,mom:0,pal:0,friend:0,...(f.chat||{})}};S.Ls=1;busy=false;tx=null;begin();$('#lids').className='open';cap('');wait(450).then(go)}
const asks=(k,d=2)=>w=>atHome(w,d,{},0,()=>phone(k)),out=(k,d,f={})=>w=>atHome(w,d,f,0,()=>mission(k));
const DAILY=[
 ['At home',[['mon','Monday morning','From waking up to going out, with help','bed','40% 60%',w=>start(w,1)],['tue','Tuesday morning','The same morning, on my own','bath','50% 40%',w=>start(w,2)],['eve','The end of the day','Maariv, Shema in bed, and my lamp','star0','hk',w=>atHome(w,2,{},0,()=>evening(()=>partOver('I davened Ma’ariv, and said Shema in bed.')))],['late','Short on time','What to daven when I’m late','o_clock','hk',w=>{run++;mode='play';shut();cap('');document.body.className='titl';$('#shul').style.display='none';$('#stage').style.visibility='';shortMorning(w)}],
  ['food','Two foods together','Which bracha comes first','yo0','hk',w=>atHome(w,2,{},3370,()=>twoFoods())],['plates','Pizza, a cone and a cake','Which bracha, and do I wash?','yt_cake','hk',w=>openYear(w,'plates')],['hen','The Bracha Chicken','A game on my television','living','78% 62%',w=>atHome(w,2,{},2130,()=>{F().tv=1;hen=null;henTv()})],['stir','A milk spoon in the soup','What I do, and what I ask my Rabbi','k_pot','hk',out('stir',2)],['sides','Two sides of my kitchen','Two ovens, three boards, an onion and a pizza','bp_oven1','50% 42%',w=>openYear(w,'sides')],['psoup','Soup with Pieter','Who lights the flame, and bread that is left over','ml_soup','hk',w=>openYear(w,'psoup')],['check','An omelette and a salad','Looking at eggs and leaves, and who eats first','ml_salad','hk',w=>openYear(w,'check')]]],
 ['With friends',[['mez','Noa’s mezuzot','Putting them up in her new home','noadoor','50% 60%',out('mez',1)],['dvar','A dvar Torah for Noa','Sharing something I’ve learnt','noa1','50% 12%',out('dvar',2,{mz:1})],['tea','Tea with Noa','Challah, and tea in her kitchen','nr_kit','50% 42%;transform:scale(2.1);transform-origin:52% 44%',w=>teaAt(w)],['gossip','A message about Leah','Lashon hara on my phone','phone','hk',asks('gossip')],['careful','A shiur on lashon hara','What I may say, and what I may not','rabbi6','50% 22%',w=>carefulAt(w)],['supper','Supper at Kim’s','Asking about the food','living','50% 70%;transform:scale(2);transform-origin:47% 66%',asks('supper')],['fund','The food fund','Giving tzedakah','phone','hk',asks('fund',1)],['bank','An afternoon at the food bank','Packing boxes, and eight ways to give','bf_sack','hk',w=>openYear(w,'bank')]]],
 ['Out and about',[['davened','Shacharit in shul','When to stand, sit and bow','shul3','50% 86%',w=>{S=fresh(w);S.t=420;shul()}],['koh','In shul on Yom Tov','Called up, the Kohanim, and hagbah','jug','hk',w=>shulParts(w)],['rain','Asking for rain','Tal umatar, by the date of the day','jug','hk',w=>rainPart(w)],['shiur','A shiur with the Rabbi','How a verse reaches my kettle','rabbi6','50% 22%',w=>shiurAt(w)],['kinds','What kind of mitzvah is it?','Five ways to group the mitzvot','rabbi','50% 42%',w=>kindsAt(w)],['kel','New dishes','Taking them to the kelim mikveh','mikveh','50% 60%',out('kel',2)],['shop','Shopping','For Noa, and for me. Which food is kosher?','aisle','50% 78%',out('shop',2,{chat:{shop:0}})],['mine','My own shopping','What do I feel like?','p_sweet','hk',out('mine',2,{shop:1})],['work','A meeting at work',w=>w==='m'?'Megan wants to meet during Shacharit':'What I say about the painter','work','50% 50%',w=>atHome(w,2,{davened:0},0,()=>{S.t=388;phone('work')})],['lunch','A work lunch','A restaurant that isn’t kosher','work','50% 55%;transform:scale(2.2);transform-origin:28% 58%',out('lunch',2,{chat:{lunch:0}})],['pay1','Payday','My salary, and three envelopes','phone','hk',w=>openYear(w,'pay1')],['pay1b','Payday, after Purim','The envelopes, as I left them','phone','hk',w=>openYear(w,'pay1b')],['pay1c','Payday, after Shavuot','The envelopes, as I left them','phone','hk',w=>openYear(w,'pay1c')],['pay1d','Payday, before Rosh Hashanah','The envelopes, as I left them','phone','hk',w=>openYear(w,'pay1d')]]],
 ['A life together',[['suit','Wool and linen',w=>w==='m'?'Choosing my suit for the wedding':'Choosing a new coat','gm0','hk',w=>openYear(w,'suit')],['wed','The wedding','From the proposal to the dancing','chup','50% 62%',w=>openYear(w,'wed')],['mar','The morning after the wedding','A tallit in shul, and a covered head','o_tallit','hk',w=>openYear(w,'mar')],['tovel','The wedding presents','Sixteen of them, and the kelim mikveh','k_bowl','hk',w=>openYear(w,'tovel')],['pay2','Our first payday together','Two salaries, and what we give','phone','hk',w=>openYear(w,'pay2')],['fshab','Our first Shabbat','Candles, a prayer, and a big table','sh_candles1','hk',w=>openYear(w,'fshab')],['honey','A few days by the sea','Packing, the road, and a kitchen to kasher','car_m_s','hk',w=>openYear(w,'honey')],['pay3','Another payday','What we owe, and what we give','phone','hk',w=>openYear(w,'pay3')],['twins','The twins, and a bigger car','Good news and its bracha, two names and a brit','car_w_s','hk',w=>openYear(w,'twins')],
  ['eruv','The eruv','A map I draw, five places, and the pram','car_w_s','hk',w=>openYear(w,'eruv')],
  ['school','The Torah school','I teach a class something I’ve learnt','shcase','50% 30%',w=>openYear(w,'school')],
  ['friend','A friend who converts',w=>w==='m'?'Josh has something to tell me':'Leah has something to tell me','bd_room','50% 62%',w=>openYear(w,'friend')]]]];
const PARTS=Object.fromEntries(DAILY.flatMap(q=>q[1]).map(r=>[r[0],r]));
/* the twelve rows: key, title, what is in it, picture, and its parts in order. Monday and Tuesday are one part each, with the review they always had */
const UNITS=[['mon'],['tue'],
 ['u_dav','Davening','Shacharit in shul, when I’m late, the end of the day, being called up and the Kohanim, and asking for rain','shul3','50% 86%',['davened','late','eve','koh','rain']],
 ['u_food','Brachot on food','Two foods together, pizza, a cone and a cake, and the Bracha Chicken on my television','yo0','hk',['food','plates','hen']],
 ['u_kosher','Keeping kosher','A milk spoon in the soup, two sides of my kitchen, soup with Pieter, new dishes, eggs and lettuce, supper at Kim’s, and shopping','k_pot','hk',['stir','sides','psoup','kel','check','supper','shop']],
 ['u_work','A day at work','The meeting, and lunch at a restaurant that isn’t kosher','work','50% 50%',['work','lunch']],
 ['u_noa','Noa’s new home',w=>'Her mezuzot, challah and tea, and a dvar Torah'+(w==='m'?' for Ezra':''),'noadoor','50% 60%',['mez','tea','dvar']],
 ['u_words','Careful words','A message about Leah, and a shiur on lashon hara','phone','hk',['gossip','careful']],
 ['u_learn','Learning with the Rabbi','His shiur, and five ways to group the mitzvot','rabbi6','50% 22%',['shiur','kinds']],
 ['u_give','Giving','Payday, the food fund, the food bank, and the Torah school','bf_sack','hk',['pay1','fund','bank','school']],
 ['u_life','A life together','Wool and linen, the wedding, the morning after, the presents, two paydays, our first Shabbat, a few days by the sea, the twins, and the eruv','chup','50% 62%',['suit','wed','mar','tovel','pay2','fshab','honey','pay3','twins','eruv']],['friend']];
const unitOf=k=>UNITS.find(u=>u[0]===k&&u[5]),partT=(p,w)=>p==='dvar'&&w==='m'?'A dvar Torah for Ezra':PARTS[p][1],unitPart=()=>LS.un?unitOf(LS.un.k)[5][LS.un.i]:'';
/* a part that ends at home is over when this says so. The others end in a scene of their own, and say so themselves (yearEnd, the shul, the short morning) */
const UDONE={food:()=>F().two,hen:()=>F().tv,stir:()=>answered('rabbi'),kel:()=>F().kel,shop:()=>F().shop,supper:()=>closed('supper'),fund:()=>closed('fund'),work:()=>F().work,lunch:()=>F().lunch,mez:()=>F().mz,dvar:()=>F().dv,gossip:()=>closed('gossip')&&closed('desk')},
 unitDue=()=>{const p=unitPart();try{return!!p&&!S.yr&&!!UDONE[p]&&!!UDONE[p]()}catch(e){return false}};
/* what I did in a part, for the one review. Every line is one the part already says */
const UDID={food:()=>['Ha’etz comes first, and then Shehakol.'],hen:()=>hen&&hen.done?[`${hen.score} points. ${hen.first} of ${HENN} at the first try.`]:[],stir:()=>[ASKS.rabbi.end],kel:()=>['The new dishes are ready to use.'],shop:()=>['Noa has everything for her supper.'],supper:()=>[ASKS.supper.end],fund:()=>[ASKS.fund.end],
 work:()=>['I said what happened to me, and only what they needed to know.','The plan for the week is done.'],lunch:()=>[{meal:'I went, with a sealed meal sent in.',drink:'I went, and had only a cold drink.',stay:'Megan understands, and we have a plan with the team for tomorrow.'}[F().lunchHow]],
 mez:()=>['Noa’s home has its first mezuzot.'],dvar:()=>{const k=mem().dv,t=k&&TOPIC(k);return[t?'My dvar Torah: '+t.t+'.':'']},gossip:()=>[ASKS.gossip.end,closed('leah')?ASKS.leah.end:'',ASKS.desk.end]};
/* one part begins. Practice always starts clean, and the phone has the messages of this part only (LS.ch).
   on: a later part of a unit keeps what the earlier parts did, so that Noa’s mezuzot are still up when I come for tea */
function partGo(p,w,on){LS.pr=true;LS.ch=p;(on?['save5']:['save5','msgs_'+w,'fund_'+w,'mz_'+w,'lost']).forEach(k=>LS.set(k,null));PARTS[p][5](w)}
function unitOpen(k,w,i=0,l=[]){LS.un={k,i,l,w};LS.set('p_unit_'+w,{k,i,l});partGo(unitOf(k)[5][i],w,i>0)}
/* a part is over: keep what I did, and the next part begins. where: 'scene' if I'm not at home, 'late' after the short morning */
function unitNext(lines,where){const u=LS.un;if(!u)return;const P=unitOf(u.k)[5],p=P[u.i],w=u.w;let l=lines;if(!l)try{l=UDID[p]?UDID[p]():[]}catch(e){l=[]}
 u.l=[...u.l,[partT(p,w),l.filter(Boolean).map(q=>String(q).replace(/<i>.*<\/i>/,''))]];u.i++;if(u.i>=P.length)return unitEnd(where);LS.set('p_unit_'+w,{k:u.k,i:u.i,l:u.l});partGo(P[u.i],w,1)}
/* the one review of a unit: what happened in each part. Nothing here is a mark */
function unitEnd(where){const u=LS.un,U=unitOf(u.k),w=u.w;LS.un=null;LS.ch=null;LS.set('p_unit_'+w,null);played(u.k,w);A.good(5);
 const html=`<h2>${U[1]}</h2><div class="urev">${u.l.filter(q=>q[1].length).map(([t,l])=>`<p style="margin:0 0 8px"><b>${t}</b><br>${l.join(' ')}</p>`).join('')}${pinsNow()}</div><div class="list"><button class="btn" data-ch>Another chapter</button><button class="btn alt" data-b>Back to the start</button></div>`,
  show=()=>{where==='scene'?(cap(''),panel(html,0),document.body.className='pan sh'):panel(html);on('[data-ch]',toChapters);on('[data-b]',title)};
 where==='late'?atHome(w,2,{},0,show):show()}
/* a unit I left halfway: carry on at the part I reached, or start again */
function unitTap(k,w){const s=LS.get('p_unit_'+w,null),U=unitOf(k);if(!s||s.k!==k||!(s.i>0)||s.i>=U[5].length||!Array.isArray(s.l))return unitOpen(k,w);
 $('#whoq').textContent=U[1];$('#who').className='who one';$('#who').innerHTML=`<p class="far">I stopped before “${partT(U[5][s.i],w)}”.</p><button class="btn" data-on>Carry on from there</button><button class="btn alt" data-new>Start again</button><button class="btn alt" data-bk>Back</button>`;
 $('#who [data-on]').onclick=()=>{A.on();A.tick();unitOpen(k,w,s.i,s.l)};$('#who [data-new]').onclick=()=>{A.on();A.tick();unitOpen(k,w)};$('#who [data-bk]').onclick=()=>chapters()}
const row1=([k,n,s,p,at])=>`<button ${k==='late'?'data-late':`data-c1="${k}"`}><i><img src="${IMG[p]}" alt="" ${at==='hk'?'class="hk"':`style="object-position:${at}"`}></i><span><b>${n}</b><small>${s.call?s(LS.get('chw','w')):s}</small></span></button>`,
 rowU=(u,w)=>u[5]?`<button data-u="${u[0]}"><i><img src="${IMG[u[3]]}" alt="" ${u[4]==='hk'?'class="hk"':`style="object-position:${u[4]}"`}></i><span><b>${u[1]}</b><small>${u[2].call?u[2](w):u[2]}</small></span></button>`:row1(PARTS[u[0]]),
 partRow=(r,w)=>row1(w==='m'&&r[0]==='dvar'?['dvar','A dvar Torah for Ezra',r[2],'ez1','50% 12%']:r);
/* everything there is, for either of them, on one page with two parts */
function chapters(w=LS.get('chw','w'),tab=LS.get('cht','day')){if(!openAll()&&!begunAny())return askAll(pickWho);LS.pr=false;LS.un=null;LS.set('chw',w);LS.set('cht',tab);$('#who').className='who one yrs';$('#whoq').textContent='Choose a chapter';
 const seg=(a,v,l)=>`<div class="seg" role="group">${l.map(([k,t])=>`<button data-${a}="${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</div>`;
 $('#who').innerHTML=seg('pw',w,[['m','As Daniel'],['w','As Rachel']])+seg('tb',tab,[['day','Everyday life'],['year','The Jewish year']])+(tab==='day'?`<div class="yr days" tabindex="0" role="region" aria-label="Everyday life">${UNITS.map(u=>rowU(u,w)).join('')}${location.hash==='#parts'?'<p><b>Parts</b></p>'+Object.values(PARTS).filter(r=>!['mon','tue','mine','friend'].includes(r[0])).map(r=>partRow(r,w)).join(''):''}</div>`:yearList(w))+(openAll()?'':'<button class="btn alt" data-all>I’ve played before</button>')+'<button class="btn alt" data-bk>Back</button>';markRows(w);{const a=$('#who [data-all]');if(a)a.onclick=()=>{A.on();A.tick();askAll(()=>chapters(w,tab))}}
 $$('#who [data-pw]').forEach(b=>b.onclick=()=>{A.on();A.tick();chapters(b.dataset.pw,tab);$(`#who [data-pw=${b.dataset.pw}]`).focus()});$$('#who [data-tb]').forEach(b=>b.onclick=()=>{A.on();A.tick();chapters(w,b.dataset.tb);$(`#who [data-tb=${b.dataset.tb}]`).focus()});
 $$('#who [data-y]').forEach(b=>b.onclick=()=>{A.on();A.tick();if(b.dataset.y==='seder')return whichTable(w);LS.pr=true;LS.ch=null;openYear(w,b.dataset.y)});$('#who [data-bk]').onclick=pickWho;
 $$('#who [data-u]').forEach(b=>b.onclick=()=>{A.on();A.tick();unitTap(b.dataset.u,w)});
 $$('#who [data-c1]').forEach(b=>b.onclick=()=>{A.on();A.tick();partGo(b.dataset.c1,w)});
 const l=$('#who [data-late]');if(l)l.onclick=()=>{A.on();shortMorning(w)}}
/* out of a practice chapter, and back to the page it came from */
function toChapters(){title();chapters()}
/* a part with no review of its own is over: on to the next part of the unit, or back to the page */
const partOver=(...l)=>LS.un?unitNext(l,'scene'):toChapters();
