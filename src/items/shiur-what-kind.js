/* ===== A SECOND SHIUR: what kind of mitzvah is it? =====
   Sam's book 2.3, "How do we group the 613 mitzvot?": five ways to group them. Devarim 6:20, and Makkot 23b.
   One table. All five cards lie on it, and the five ways are a list above them that stays in view. Each way has a colour and a place
   on every card, and each answer has a sign as well, so nobody has to tell the colours apart. The marks stay, so a card ends with five.
   Tefillin and pork stand in all five where his page puts them, and the Rabbi marks those two. The other three are his "your turn",
   and I mark them. Where a card has no answer in WAY5 (c), its place stays empty: that's a question for Sam, never a guess.
   TEACH: change the picture and the name to give the shiur to another teacher */
const TEACH={pic:'rabbi6',n:'The Rabbi'};
/* more bookcase above the painting, for a tall phone: the top of it, turned over and back again. Only the part above the Rabbi's head, so that he is never seen upside down */
const aboveHim=()=>`<clipPath id="abv"><rect x="-10" y="0" width="920" height="200"/></clipPath>${['scale(1 -1)','translate(0 -397)','translate(0 -397) scale(1 -1)'].map(t=>`<g transform="${t}"><g clip-path="url(#abv)">${pic(TEACH.pic,0,-1,900,1350)}</g></g>`).join('')}`;
BOOKS.find(b=>b.id==='chumash').l.push({id:'kinds',t:'What kind of mitzvah is it?',src:'Devarim 6:20',p:[
 {he:'מָה הָעֵדֹת וְהַחֻקִּים וְהַמִּשְׁפָּטִים אֲשֶׁר צִוָּה ה׳ אֱלֹהֵינוּ אֶתְכֶם',en:'What are the testimonies, the decrees and the laws that Hashem our God has commanded you?'},
 {h:'Five ways to group the mitzvot',t:[],q:[['What does it ask?','do, or don’t'],['Towards whom?','Hashem, or people'],['When?','at set times, or always'],['Where?','in the Land, or everywhere'],['Why was it given?','three kinds']]},
 {h:'Three kinds of why',t:[],q:[['Eidut','testimonies'],['Chukim','decrees'],['Mishpatim','clear reasons']]}]});
DV.kinds={q:'How do we group the 613 mitzvot?',me:'I thought of the mitzvot as one long list.',say:'We group the 613 mitzvot in five ways: by what they ask, towards whom, when, where and why. Every mitzvah has a place in all five.',take:['I’d like to choose one mitzvah and place it in all five.','I’d like to learn about one that I don’t understand yet.'],noa:'Try my mezuzot! Do, towards Hashem, always, everywhere. What’s the why?'};
const CARD5={tef:'Put on tefillin',pork:'Don’t eat pork',steal:'Don’t steal',matz:'Eat matzah on Pesach',shm:'Rest the land in the Shmitta year'},
 /* the signs: drawn, so that they look the same on every phone */
 SIGN5=(p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`])))({
  do:'<path d="M8 3v10M3 8h10"/>',not:'<path d="M3 8h10"/>',hash:'<path d="M8 13.5V3M3.8 7L8 2.8 12.2 7"/>',ppl:'<path d="M2 8h12M5 5L2 8l3 3M11 5l3 3-3 3"/>',
  set:'<circle cx="8" cy="8" r="6" stroke-width="2"/><path d="M8 4.6V8l2.3 1.7" stroke-width="2"/>',all:'<path d="M8 8C6.4 5.4 2 5.2 2 8s4.4 2.6 6 0 6-2.6 6 0-4.4 2.6-6 0z" stroke-width="2"/>',
  land:'<path d="M8 14.5S3.5 10 3.5 6.6a4.5 4.5 0 0 1 9 0C12.5 10 8 14.5 8 14.5z" fill="currentColor" stroke="none"/>',every:'<circle cx="8" cy="8" r="6" stroke-width="1.8"/><path d="M2 8h12M8 2c-3.3 3.4-3.3 8.6 0 12M8 2c3.3 3.4 3.3 8.6 0 12" stroke-width="1.5"/>',
  ...Object.fromEntries([['eid','E'],['chok','C'],['mish','M']].map(([k,l])=>[k,`<text x="8" y="12.6" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor" stroke="none">${l}</text>`]))}),
 /* each way: its short name, its question, its two colours, and its answers (id, on the list, the Hebrew or a gloss, in a sentence).
    c: where each card goes. mine: the cards I mark, in order. no: the reason when I get one wrong.
    tell, eg and end are the Rabbi's words: what the way is, his two examples, and why it matters. Each is [words, source] */
 WAY5=[
 {k:'what',n:'What?',q:'What does it ask of me?',d:'#1d4e9e',l:'#c3dbf7',at:[['do','Do','Aseh','a do'],['not','Don’t','Lo ta’aseh','a don’t']],
  c:{tef:'do',pork:'not',steal:'not',matz:'do',shm:'do'},mine:['steal','matz','shm'],ask:'Is it a do, or a don’t?',
  no:{steal:'This one asks me not to do something.',matz:'This one asks me to do something.',shm:'This one asks me to do something.'},
  tell:[['“The first way: is it something I do, or something I don’t do? Aseh means do. Lo ta’aseh means don’t.”','']],
  eg:'“Tefillin: I put them on, so it’s a do. Pork: I don’t eat it, so it’s a don’t.”',
  end:['“The Sages counted 248 that say do, and 365 that say don’t. That makes 613.”','Makkot 23b']},
 {k:'whom',n:'Whom?',q:'Towards whom?',d:'#a8400c',l:'#f9cfa9',at:[['hash','Hashem','Bein adam laMakom','between me and Hashem'],['ppl','People','Bein adam lechavero','between me and other people']],
  c:{tef:'hash',pork:'hash',steal:'ppl',matz:'hash'},mine:['steal','matz'],ask:'Is it between me and Hashem, or between me and other people?',
  no:{steal:'Stealing hurts another person.',matz:'It’s between me and Hashem.'},
  tell:[['“The second way: who is it towards? Some mitzvot are between me and Hashem. Some are between me and other people.”','']],
  eg:'“Tefillin are between me and Hashem. So is not eating pork.”',
  end:['“This matters on Yom Kippur. It atones for wrongs against Hashem. Wrongs against people need their forgiveness first.”','Mishnah, Yoma 8:9']},
 {k:'when',n:'When?',q:'When does it apply?',d:'#6a3aa2',l:'#dfcdf4',at:[['set','Set times','Time-bound','at set times'],['all','Any time','Not time-bound','at any time']],
  c:{tef:'set',pork:'all',steal:'all',matz:'set',shm:'set'},mine:['matz','steal','shm'],ask:'Does it apply at set times, or at any time?',
  no:{matz:'This mitzvah comes on Pesach.',steal:'There’s no day when this one stops.',shm:'The Shmitta year is every seventh year.'},
  tell:[['“The third way: when does it apply? Some mitzvot apply only at set times. We call them time-bound. The others apply at any time.”','']],
  eg:'“I put on tefillin every weekday, so they’re time-bound. Pork is forbidden at any time.”',
  end:['“This one changes who has to do a mitzvah. Women are exempt from most positive time-bound mitzvot, and bound by the negative ones.”','Mishnah, Kiddushin 1:7']},
 {k:'where',n:'Where?',q:'Where does it apply?',d:'#0b6a60',l:'#b3e4da',at:[['land','The Land','Hat’luyot ba’aretz','only in the Land of Israel'],['every','Everywhere','She’einan t’luyot ba’aretz','everywhere']],
  c:{tef:'every',pork:'every',steal:'every',matz:'every',shm:'land'},mine:['shm','matz','steal'],ask:'Does it apply only in the Land of Israel, or everywhere?',
  no:{shm:'The Shmitta year is for the Land of Israel.',matz:'We eat matzah in Cape Town too.',steal:'Stealing is forbidden in Cape Town too.'},
  tell:[['“The fourth way: where does it apply? Many mitzvot apply only in the Land of Israel. The others apply everywhere.”','']],
  eg:'“I put on tefillin in Cape Town, and I don’t eat pork in Cape Town. Both apply everywhere.”',
  end:['“Shmitta is the Sabbatical year. Truma and ma’aser, the tithes and agricultural gifts, apply only in the Land too.”','']},
 {k:'why',n:'Why?',q:'Why was it given?',d:'#765600',l:'#f3da7c',at:[['eid','Eidut','testimonies','eidut (to remember)'],['chok','Chukim','decrees','a chok (a decree)'],['mish','Mishpatim','clear reasons','a mishpat (with a clear reason)']],
  c:{tef:'eid',pork:'chok',steal:'mish',matz:'eid',shm:'eid'},mine:['steal','matz','shm'],ask:'Which is it: eidut, chukim or mishpatim?',
  no:{steal:'Everyone can see why we need this one.',matz:'We eat matzah to remember leaving Egypt.',shm:'The land rests in the seventh year, as we rest on the seventh day.'},
  tell:[['“The fifth way is from a verse. ‘When your child asks you tomorrow: What are the testimonies, the decrees and the laws?’”','Devarim 6:20'],
   ['“Eidut are testimonies: they help us to remember. Chukim are decrees: the reason is hidden. Mishpatim are laws with a clear reason.”',''],
   ['“Shabbat is eidut. Every seventh day we remember that Hashem made the world.”','Shemot 31:17']],
  eg:'“The Torah calls tefillin a sign and a reminder, so they’re eidut. It gives no reason for pork, so that’s a chok.”',
  end:['“A chok is from the Torah just as a mishpat is. We keep them both.”','Yoma 67b']}];
function kindsAt(who,tale){run++;S=fresh(who,2);S.yr='kinds';S.tale=tale;S.pose='up';S.t=1185;F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';kinds()}
function kinds(){const my=++run,gone=()=>my!==run;(async()=>{let q,nw=-1,cur='',fresh5=[];const d=fit6().d,M={},IDS=Object.keys(CARD5),NTH=['second','third','fourth','fifth'],
 room=()=>easel(900,1350,450,`<g transform="translate(0 ${d})">${aboveHim()}${pic(TEACH.pic,0,0,900,1350)}${listeners7(830)}</g>`),
 mark=(w,a,x='')=>{const i=a?w.at.findIndex(t=>t[0]===a):-1;return `<i class="k5m${i<0?'':' a'+i}${x}" data-w="${w.k}"${a?` data-a="${a}"`:''} style="--d:${w.d};--l:${w.l}">${a?SIGN5[a]:''}</i>`},
 /* a card in words: all that has been marked on it so far, and what hasn't been placed */
 words=c=>{const got=WAY5.filter(w=>M[c][w.k]).map(w=>w.at.find(t=>t[0]===M[c][w.k])[3]),gap=nw>4?WAY5.filter(w=>!M[c][w.k]).map(w=>w.q.replace('?','').toLowerCase()):[];
  return CARD5[c]+(got.length?': '+(got.length>2?got.slice(0,-1).join(', ')+' and '+got.at(-1):got.join(' and '))+'.':'.')+(gap.length?` It isn’t placed yet for “${gap.join('” or “')}”.`:'')},
 /* the table sits between the words and the button, wherever those end. It never lies under either */
 fitT=()=>{const t=$('#shul .k5t');if(!t)return;const c=$('#cap').getBoundingClientRect(),P=$('#panel'),p=P.innerHTML?P.getBoundingClientRect():null,top=(c.height?c.bottom:62)+8,bot=p&&p.height?p.top-8:vh-88;
  t.style.top=top+'px';t.style.height=Math.max(110,bot-top)+'px';const g=t.querySelector('.k5g'),k=t.querySelector('.k5c.cur');if(k){const a=k.offsetTop-g.offsetTop;if(a<g.scrollTop)g.scrollTop=a-4;else if(a+k.offsetHeight>g.scrollTop+g.clientHeight)g.scrollTop=a+k.offsetHeight-g.clientHeight+6}},
 wood=()=>{easel(900,1350,450,`<image href="${IMG[TEACH.pic]}" x="-640" y="-1950" width="2200" height="3300"/><g transform="translate(0 2698) scale(1 -1)"><image href="${IMG[TEACH.pic]}" x="-640" y="-1950" width="2200" height="3300"/></g><rect x="-2000" width="4900" height="2700" fill="#4a2208" opacity=".28"/>`);
  const base=shulFit;shulFit=()=>{base();fitT()};$('#shul').insertAdjacentHTML('beforeend','<div class="k5t"></div>')},
 /* marking: the answers of the lit row are the buttons. Otherwise a row that has been taught shows which cards share an answer, and a card reads itself out */
 draw=marking=>{const t=$('#shul .k5t'),sc=t.querySelector('.k5g')?.scrollTop||0;t.className='k5t';
  t.innerHTML=`<div class="k5l" role="group" aria-label="Five ways to group the mitzvot">${WAY5.map((w,i)=>`<div class="k5r ${i===nw&&marking?'on':IDS.some(c=>M[c][w.k])?'done':i===nw?'now':'todo'}" style="--d:${w.d};--l:${w.l}"><b><u>${w.n}</u><i>${w.q}</i></b><div class="k5s">${w.at.map(([id,t1,t2])=>`<button class="k5h${i===nw&&marking?' tp':''}" data-g="${id}" data-w="${w.k}"${i>nw?' disabled':''}${i===nw&&marking?'':' aria-pressed="false"'}>${mark(w,id)}<span>${t1}<small>${t2}</small></span></button>`).join('')}</div></div>`).join('')}</div>`
   +`<div class="k5g">${IDS.map(c=>`<button class="k5c${c===cur?' cur':''}" data-c="${c}" aria-label="${words(c)}"><span class="k5n">${CARD5[c]}</span><span class="k5k">${WAY5.map((w,i)=>mark(w,M[c][w.k],(fresh5.includes(c+w.k)?' new':'')+(marking&&i===nw&&c===cur?' want':''))).join('')}</span></button>`).join('')}</div>`;
  t.querySelectorAll('.k5m.new').forEach((e,i)=>e.style.animationDelay=i*.7+'s');fresh5=[];t.querySelector('.k5g').scrollTop=marking?sc:0;
  t.querySelectorAll('.k5r.done .k5h').forEach(b=>b.onclick=()=>{const was=b.getAttribute('aria-pressed')==='true';A.tick();t.querySelectorAll('.k5h[aria-pressed]').forEach(e=>e.setAttribute('aria-pressed','false'));t.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));t.classList.toggle('lit',!was);if(was)return;
   b.setAttribute('aria-pressed','true');t.querySelectorAll(`.k5c .k5m[data-w="${b.dataset.w}"][data-a="${b.dataset.g}"]`).forEach(e=>{e.classList.add('hit');e.closest('.k5c').classList.add('hit')})});
  if(!marking&&nw>=0)t.querySelectorAll('.k5c').forEach(b=>b.onclick=()=>{A.tick();t.querySelectorAll('.k5c.cur').forEach(e=>e.classList.remove('cur'));b.classList.add('cur');cur=b.dataset.c;cap(words(cur));fitT()})},
 /* the words and the button change, and then the table takes the room that's left */
 show=(c,sub,btn,marking)=>{draw(marking);const p=btn?okay(c,sub,btn):pickOne(c,sub,[]);fitT();setTimeout(()=>gone()||fitT(),340);return p};
 IDS.forEach(c=>M[c]={});
 room();await okay(`${TEACH.n}: “There are 613 mitzvot. That’s a lot to remember, so we group them.”`,'','Go on');if(gone())return;
 wood();await show('“I’ve put five mitzvot on the table. There are five ways to group them, and each way has its own colour.”','','The first way');if(gone())return;
 for(const w of WAY5){nw++;cur='';
  for(const[c,s]of w.tell){await show(c,s,'Go on');if(gone())return}
  /* the Rabbi's two examples, one after the other */
  for(const c of['tef','pork']){M[c][w.k]=w.c[c];fresh5.push(c+w.k)}A.cloth();await show(w.eg,`${TEACH.n} marks tefillin and pork.`,'My turn');if(gone())return;
  for(const c of w.mine){cur=c;let s='I tap the answer in the row that’s lit.';for(;;){q=await show(`${CARD5[c]}. ${w.ask}`,s,'',1);if(gone())return;if(q===w.c[c])break;A.no();helped('kinds');s='No. '+w.no[c]}
   M[c][w.k]=q;fresh5.push(c+w.k);A.cloth();A.tone(140,.12,.12)}
  cur='';A.good(3);const gap=IDS.filter(c=>!w.c[c]).map(c=>c==='shm'?'The Shmitta year':CARD5[c]);
  await show(w.end[0],[w.end[1],gap.length?gap.join(' and ')+' isn’t placed here yet.':''].filter(Boolean).join('. '),nw<4?`The ${NTH[nw]} way`:'The whole table');if(gone())return}
 nw=5;cur='';await show('“So every mitzvah is in five groups, all at once.”','I tap a card to read its five. I tap a colour in the list to see which cards share it.','I’ve looked');if(gone())return;
 room();const w=await pickOne('“Which one would you like to think about this week?”','',[['eid','One that helps me remember'],['chok','One that I don’t understand'],['mish','One that looks simple']]);if(gone())return;
 await okay({eid:'“That’s eidut. Tefillin, matzah and the Shmitta year are in that group.”',chok:'“That’s a chok. Not eating pork is in that group.”',mish:'“That’s a mishpat. Not stealing is in that group.”'}[w],'','Thank you');if(gone())return;
 if(!knows('kinds'))LS.set('learnt_'+S.who,[...learnt(),'kinds']);
 yearEnd('What kind of mitzvah is it?',['I learnt the five ways to group the mitzvot: what, towards whom, when, where and why.',{eid:'This week I’ll think about a mitzvah that helps me remember.',chok:'This week I’ll think about a mitzvah that I don’t understand.',mish:'This week I’ll think about a mitzvah that looks simple.'}[w],'The page is on my bookshelf now, in the Chumash.'],'Sit down again',()=>kindsAt(S.who))})()}
