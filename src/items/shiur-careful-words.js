/* ===== A THIRD SHIUR: careful words. What is lashon hara, and when may I speak? =====
   Sam, 31 December: "Lashon hara halachot moved to a regular learning slot, self study or a shiur with the rabbi sometime."
   It joins the unit "Careful words", after the message about Leah. The same table and the same painting as the other two shiurim.
   One table. Ten cases lie on it as cards, and four places stay in view above them. Each place has a colour and a sign.
   The Rabbi places four cards, one for each place, and says what each name means. The other six are mine, in any order:
   I tap a card, and then the place where it goes. A wrong place gets the reason and another go.

   Peninei Halacha has no chapter of its own on lashon hara. It has three halachot, in Likutim II, chapter 1 (ph.yhb.org.il/08-01-11 to 13):
   1:11 "איסור לשון הרע מתחלק לשלושה חלקים: רכילות, לשון הרע והוצאת שם רע (רמב"ם הלכות דעות פרק ז). רכיל הוא ההולך כרוכל מאדם לאדם, ואומר: כך אמר עליך פלוני,
        וכך דיבר עליך אלמוני, אע"פ שדבריו אמת, ואין בכוונתו להזיק לחבירו ולגנותו, מכל מקום דיבורים כאלה עלולים לגרום לסכסוכים ולהחריב את העולם. עוון חמור יותר הוא לשון הרע.
        וזה המספר דברי אמת בגנותו של חבירו, כלומר אין האיסור בזה שהוא משקר, אלא האיסור בכך שהוא מפרסם את קלונו של חבירו. הוצאת שם רע, זה האומר שקרים בגנותו של חבירו."
        and of people who make a habit of it: "אין לדור בשכנות עם אדם שהוא בעל לשון הרע, וכל שכן שאין לשבת עמו ולשמוע את דבריו" (Rambam, De'ot 7:6).
        "בית שני ... חרב בעוון שנאת חינם ולשון הרע (יומא ט, ב)".
   1:13 "כדי להציל חבר מליפול בפח, מותר להזהירו על כך ... אם ישאל אותו ראובן על שמעון, עליו לומר לו את האמת, ובלבד שייזהר מאוד שלא להגזים בדבריו. ואם מסתבר לו ששמעון
        עומד לרמות את ראובן, גם אם ראובן לא בא לשאול בעצתו, צריך לוי לבוא אצל ראובן ולהזהירו. וזאת בתנאי שכוונתו תהיה טהורה, כדי להציל את ראובן מליפול בפח, וייזהר מאוד שלא להגזים בדבריו".
   What Peninei Halacha doesn't say comes from the Rambam it cites and from the Chafetz Chaim's own sections, named as such, and each is a question for Sam:
   listening (Chafetz Chaim, Lashon Hara 6:2 "אף על שמיעת לשון הרע לבד גם כן יש איסור מן התורה"; Rambam, De'ot 7:3),
   a joke (Chafetz Chaim, Lashon Hara 3:3 "רק אמרו דרך שחוק ודרך קלות ראש, אף על פי כן כיון שעל פי אמת דברי גנאי הוא, אסור מן התורה"; Rambam, De'ot 7:4),
   and a true story with something false added (Chafetz Chaim, Lashon Hara 1:1 "דאם יש בהסיפור שלו תערובות של שקר ועבור זה נתגנה חבירו יותר הוא בכלל מוציא שם רע").
   All the Hebrew here was fetched from ph.yhb.org.il and from Sefaria, 1 January 2027. */
/* the page for my bookshelf. It goes into the Chafetz Chaim, which work-meeting.js puts on the shelf */
const CW_PAGE={id:'careful',t:'Careful words',src:'Vayikra 19:16',p:[
 {he:'לֹא תֵלֵךְ רָכִיל בְּעַמֶּיךָ',en:'Do not go about carrying tales among your people.'},
 {h:'Three names',t:[],q:[['Lashon hara','true, and it shames'],['Hotza’at shem ra','false'],['Rechilut','“This is what he said about you”']],
  qt:[['וְהוּא הַמְסַפֵּר בִּגְנוּת חֲבֵרוֹ אַף עַל פִּי שֶׁאוֹמֵר אֱמֶת','“He speaks in shame of another person, even though what he says is true.”','Rambam, Hilchot De’ot 7:2, on lashon hara']]},
 {h:'Listening, and joking',t:[],
  qt:[['אַף עַל שְׁמִיעַת לָשׁוֹן הָרָע לְבַד גַּם כֵּן יֵשׁ אִסוּר מִן הַתּוֹרָה','“Even listening to lashon hara, and no more, is forbidden by the Torah.”','Chafetz Chaim, Lashon Hara 6:2'],
   ['רַק אֲמָרוֹ דֶּרֶךְ שְׂחוֹק וְדֶרֶךְ קַלּוּת רֹאשׁ … אָסוּר מִן הַתּוֹרָה','“He only said it as a joke, light-heartedly … it is forbidden by the Torah.”','Chafetz Chaim, Lashon Hara 3:3']]},
 {h:'A warning',qt:[['כדי להציל חבר מליפול בפח, מותר להזהירו על כך','“To save a friend from falling into a trap, I may warn him of it.”','Peninei Halacha, Likutim II 1:13']],
  t:['When it’s likely that he’ll be cheated, I go and warn him, even if he hasn’t asked.','I mean only to save him, and I take great care not to exaggerate.']}]};
const CW_SRC='Peninei Halacha, Likutim II 1:11',CW_SRC3='Peninei Halacha, Likutim II 1:13',
 /* the four places: its name, what it is in a few words, its two colours and its sign */
 CW_PILE=[{k:'lh',n:'Lashon hara',g:'true, and it shames',d:'#a8400c',l:'#f9cfa9',s:'L'},{k:'sr',n:'Hotza’at shem ra',g:'false',d:'#6a3aa2',l:'#dfcdf4',s:'S'},
  {k:'re',n:'Rechilut',g:'“he said this about you”',d:'#1d4e9e',l:'#c3dbf7',s:'R'},{k:'ok',n:'Allowed',g:'a warning, to save someone',d:'#0b6a60',l:'#b3e4da',s:''}],
 CW_SIGN=p=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p.s?`<text x="8" y="12.6" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor" stroke="none">${p.s}</text>`:'<path d="M3 8.6l3.2 3.2L13 4.6"/>'}</svg>`,
 /* the Rabbi's four. tell: what the name means, and its source. eg: his case and the reason. n: the words on the card */
 CW_HIS=[
  {c:'dan',a:'lh',n:'Why Dan lost his job',tell:['“Lashon hara means ‘evil speech’. I say something true about a person, and it shames him.”',CW_SRC],
   eg:'“Dan lost his job for coming late. It’s true, and I tell the table at kiddush. I haven’t lied. I’ve made his disgrace known, and that is what’s forbidden.”',read:'Dan lost his job for coming late. It’s true, and I tell the table at kiddush.'},
  {c:'till',a:'sr',n:'Dan and the till',tell:['“Hotza’at shem ra means ‘giving a bad name’. I say something false about a person, and it shames him.”',CW_SRC],
   eg:'“I say that Dan took money from the till, and he didn’t. Now he’s shamed for something he never did.”',read:'I say that Dan took money from the till, and he didn’t.'},
  {c:'cake',a:'re',n:'Miriam, on Tali’s cake',tell:['“Rechilut comes from rochel, a pedlar. I go from one person to another and say, ‘This is what he said about you.’”',CW_SRC],
   eg:'“Miriam told me that Tali’s cake was dry. I go and tell Tali. It’s true, and I mean no harm. It’s forbidden, because words like these start quarrels.”',read:'Miriam told me that Tali’s cake was dry. I go and tell Tali.'},
  {c:'plumb',a:'ok',n:'Noa’s plumber',tell:['“Those three are forbidden by the Torah. The fourth place is for what’s allowed. To save a friend from a trap, I may warn him.”',CW_SRC3],
   eg:'“Noa is about to pay a plumber. Last year he took my deposit and never came. I tell Noa what happened to me. I mean only to save her, and I take great care not to exaggerate.”',read:'Noa is about to pay a plumber. Last year he took my deposit and never came. I tell Noa what happened to me.'}],
 /* mine. q: the case. say: the Rabbi's words when it's placed, and the source. no: the reason for each wrong place */
 CW_MINE=[
  {c:'listen',a:'lh',n:'I only listen',q:'Josh says, “Have you heard why Leah left her job?” I say nothing about Leah. I listen to the story.',
   say:['“Lashon hara. I didn’t say a word, and I listened. Listening to lashon hara is forbidden by the Torah too.”','Chafetz Chaim, Lashon Hara 6:2. Rambam, Hilchot De’ot 7:3'],
   no:{ok:'Nobody is saved from anything when I hear why Leah left her job.',re:'I haven’t carried anything to Leah. I’m the one who is being told.',sr:'Josh’s story may be true. It shames Leah either way.'}},
  {c:'joke',a:'lh',n:'It’s only a joke',q:'I tell the table how Dan was dismissed, and I make it funny. Everyone laughs.',
   say:['“Lashon hara. I wasn’t angry with Dan, and I meant it as a joke. What I said still shames him.”','Chafetz Chaim, Lashon Hara 3:3. Rambam, Hilchot De’ot 7:4'],
   no:{ok:'Nobody needed to know it. They laughed, and they also heard why Dan was dismissed.',sr:'What I said about Dan is true.',re:'I haven’t carried anyone’s words to Dan. I told a true story that shames him.'}},
  {c:'ezra',a:'re',n:'I tell Ezra what Ari said',q:'Ari said that Ezra’s dvar Torah was too long. I tell Ezra what Ari said, so that he knows.',
   say:['“Rechilut. Ari did say it, and I meant well. Now Ezra knows what Ari said about him, and that’s how a quarrel starts.”',CW_SRC],
   no:{ok:'Ezra isn’t in any danger. He has only learnt what Ari said about him.',lh:'I carried Ari’s words to the person they were about. That has a name of its own.',sr:'Ari did say it.'}},
  {c:'all',a:'sr',n:'“He cheats everybody”',q:'Noa is about to pay the plumber. I tell her, “He cheats everybody.” I know only what he did to me.',
   say:['“Hotza’at shem ra. I know what he did to me. ‘Everybody’ is more than I know, so part of what I said is false.”','Chafetz Chaim, Lashon Hara 1:1. '+CW_SRC3],
   no:{ok:'A warning is allowed when I take great care not to exaggerate. “Everybody” is more than I know.',lh:'Lashon hara is true. I don’t know that he cheats everybody.',re:'I’m not carrying anyone’s words. I’ve said more than I know.'}},
  {c:'unasked',a:'ok',n:'Noa hasn’t asked me',q:'Noa is about to pay the plumber who took my deposit. She hasn’t asked me about him. I go and tell her what happened to me.',
   say:['“Allowed. And when it’s likely that she’ll be cheated, I must go and warn her, even though she hasn’t asked.”',CW_SRC3],
   no:{lh:'It’s true and it shames him, but Noa is about to lose her money, and I can save her from that.',sr:'What he did to me is true, and I say no more than that.',re:'I’m not carrying anyone’s words. Noa is about to lose her money, and I can save her from that.'}},
  {c:'done',a:'lh',n:'The work is finished',q:'The plumber finished Noa’s bathroom last month, and she has paid him. Now I tell her what he did to me last year.',
   say:['“Lashon hara. There’s nothing left to save Noa from. What remains is a true story that shames him.”',CW_SRC3],
   no:{ok:'A warning is there to save someone from a trap. Noa has paid, and the work is done.',sr:'What he did to me is true.',re:'I’m not carrying anyone’s words. I’m telling a true story that shames him.'}}];
function carefulAt(who,tale){run++;S=fresh(who,2);S.yr='careful';S.tale=tale;S.pose='up';S.t=1185;F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';careful()}
function careful(){const my=++run,gone=()=>my!==run;(async()=>{let q,cur='',taught=0,fresh7='';const slip=new Set();const d=fit6().d,M={},ALL=[...CW_HIS,...CW_MINE],P=k=>CW_PILE.find(p=>p.k===k),C=c=>ALL.find(x=>x.c===c),
 room=()=>easel(900,1350,450,`<g transform="translate(0 ${d})"><g transform="scale(1 -1)">${pic(TEACH.pic,0,-2,900,1350)}</g>${pic(TEACH.pic,0,0,900,1350)}</g>`),
 mark=(k,x='')=>{const p=k&&P(k);return `<i class="k5m${p?' a0':''}${x}"${p?` data-a="${k}" style="--d:${p.d};--l:${p.l}"`:''}>${p?CW_SIGN(p):''}</i>`},
 /* a card in words: the case, and where it lies */
 words=c=>{const x=C(c);return (x.read||x.q)+(M[c]?' '+P(M[c]).n+'.':'')},
 /* the table sits between the words and the button, wherever those end. It never lies under either */
 fitT=()=>{const t=$('#shul .k5t');if(!t)return;const c=$('#cap').getBoundingClientRect(),Q=$('#panel'),p=Q.innerHTML?Q.getBoundingClientRect():null,top=(c.height?c.bottom:62)+8,bot=p&&p.height?p.top-8:vh-88;
  t.style.top=top+'px';t.style.height=Math.max(110,bot-top)+'px';const g=t.querySelector('.k5g'),k=t.querySelector('.k5c.cur');if(k){const a=k.offsetTop-g.offsetTop;if(a<g.scrollTop)g.scrollTop=a-4;else if(a+k.offsetHeight>g.scrollTop+g.clientHeight)g.scrollTop=a+k.offsetHeight-g.clientHeight+6}},
 wood=()=>{easel(900,1350,450,`<image href="${IMG[TEACH.pic]}" x="-640" y="-1950" width="2200" height="3300"/><g transform="translate(0 2698) scale(1 -1)"><image href="${IMG[TEACH.pic]}" x="-640" y="-1950" width="2200" height="3300"/></g><rect x="-2000" width="4900" height="2700" fill="#4a2208" opacity=".28"/>`);
  const base=shulFit;shulFit=()=>{base();fitT()};$('#shul').insertAdjacentHTML('beforeend','<div class="k5t c7t"></div>')},
 /* how: '' the Rabbi is talking. 'mine': a card that isn't placed can be taken, and with one in my hand the places can be tapped. 'all': every place shows its cards, and a card reads itself out */
 draw=how=>{const t=$('#shul .k5t'),sc=t.querySelector('.k5g')?.scrollTop||0;t.className='k5t c7t';
  t.innerHTML=`<div class="k5l c7l" role="group" aria-label="Four places">${CW_PILE.map((p,i)=>`<button class="k5h c7h${i>=taught?' off':''}${how==='mine'&&cur?' tp':''}" data-p="${p.k}"${how==='mine'&&cur?` data-g="p:${p.k}"`:''}${i>=taught||(how==='mine'&&!cur)?' disabled':''}${how==='all'?' aria-pressed="false"':''} style="--d:${p.d};--l:${p.l}">${mark(i<taught?p.k:'')}<span>${p.n}<small>${p.g}</small></span></button>`).join('')}</div>`
   +`<div class="k5g">${ALL.map(x=>{const free=how==='mine'&&!M[x.c];return `<button class="k5c${x.c===cur?' cur':''}${free?' tp':''}${how==='mine'&&M[x.c]?' c7d':''}" data-c="${x.c}"${free?` data-g="c:${x.c}"`:''}${how===''||(how==='mine'&&M[x.c])?' disabled':''} aria-label="${words(x.c).replace(/"/g,'&quot;')}"><span class="k5n">${x.n}</span><span class="k5k">${mark(M[x.c],x.c===fresh7?' new':'')}</span></button>`}).join('')}</div>`;
  fresh7='';t.querySelector('.k5g').scrollTop=sc;
  if(how==='all'){t.querySelectorAll('.c7h').forEach(b=>b.onclick=()=>{const was=b.getAttribute('aria-pressed')==='true';A.tick();t.querySelectorAll('.c7h').forEach(e=>e.setAttribute('aria-pressed','false'));t.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));t.classList.toggle('lit',!was);if(was)return;
    b.setAttribute('aria-pressed','true');t.querySelectorAll(`.k5c .k5m[data-a="${b.dataset.p}"]`).forEach(e=>{e.classList.add('hit');e.closest('.k5c').classList.add('hit')})});
   t.querySelectorAll('.k5c').forEach(b=>b.onclick=()=>{A.tick();t.querySelectorAll('.k5c.cur').forEach(e=>e.classList.remove('cur'));b.classList.add('cur');cur=b.dataset.c;cap(words(cur));fitT()})}},
 /* the words and the button change, and then the table takes the room that's left */
 show=(c,sub,btn,how='')=>{draw(how);const p=btn?okay(c,sub,btn):pickOne(c,sub,[]);fitT();setTimeout(()=>gone()||fitT(),340);return p};
 room();q=await pickOne(`${TEACH.n}: “Come and sit. Here’s a question. Something is true. May I say it?”`,'A few others are sitting round the table.',[['y','Yes, if it’s true'],['n','No']]);if(gone())return;
 await okay(q==='y'?'“Not always. Most lashon hara is true.”':'“Not always. Sometimes I must say it.”','','Go on');if(gone())return;
 await okay('“The Torah says, ‘Do not go about carrying tales among your people.’ The Rambam divides this into three.”','Vayikra 19:16. '+CW_SRC,'Go on');if(gone())return;
 wood();await show('“I’ve put ten cases on the table. I’ll place the first four.”','','The first');if(gone())return;
 for(const x of CW_HIS){taught++;await show(x.tell[0],x.tell[1],'His case');if(gone())return;
  M[x.c]=x.a;fresh7=cur=x.c;A.cloth();A.tone(140,.12,.12);await show(x.eg,`${TEACH.n} places the card.`,taught<4?'The next one':'My turn');if(gone())return;cur=''}
 /* mine: any card, then its place */
 let c='“The other six are yours, in any order.”',s='I tap a card, and then the place where it goes.';
 while(CW_MINE.some(x=>!M[x.c])){q=await show(c,s,'','mine');if(gone())return;const[w,v]=q.split(':');
  if(w==='c'){cur=v;c=C(v).q;s='';A.tick();continue}
  const x=C(cur);if(v!==x.a){A.no();helped('careful');slip.add(cur);c='No. '+x.no[v];s=x.q;continue}
  M[cur]=v;fresh7=cur;A.cloth();A.good(3);const left=CW_MINE.filter(y=>!M[y.c]).length;await show(x.say[0],x.say[1],left?'Go on':'The whole table');if(gone())return;
  cur='';c=left>1?'“Take another.”':'“And the last one.”';s=''}
 cur='';await show('“That’s the table. Look at which cases lie together.”','I tap a place to see its cards. I tap a card to read it again.','I’ve looked','all');if(gone())return;
 room();q=await pickOne('“Now ask me something.”','',[['hear','What do I do when someone starts telling me?'],['why','Why is it so serious? They’re only words']]);if(gone())return;
 await okay(q==='hear'?'“Say that you’d rather not hear it, and talk about something else. The Rambam says not to sit with people who make a habit of lashon hara, or listen to them.”':'“The Sages say that the second Temple was destroyed because of baseless hatred and lashon hara.”',(q==='hear'?'Rambam, Hilchot De’ot 7:6':'Yoma 9b')+', in '+CW_SRC,'Thank you');if(gone())return;
 if(!knows('careful'))LS.set('learnt_'+S.who,[...learnt(),'careful']);
 yearEnd('A shiur on lashon hara',['I learnt three names: lashon hara, hotza’at shem ra and rechilut. I learnt when a warning is allowed.','I placed six cases.'+(slip.size?` ${slip.size===1?'One':slip.size} went to the wrong place first, and I heard the reason.`:''),'The page is on my bookshelf now, in the Chafetz Chaim.'],'Sit down again',()=>carefulAt(S.who))})()}
