/* ===== ELUL: the shofar, saying sorry, Selichot, the sea and the Ten Days =====
   Sam's rule: "when you can do, do. When you can't, show. When you can't, tell", with choices that have consequences later.
   Built in wireframe: the rooms, the shul, the street and the people we have stand in, and the small things are drawn here.
   Halachah: Peninei Halacha, Yamim Nora'im (book 15), each section read on ph.yhb.org.il/en and noted beside its rule.
   The verses are from Sefaria: Psalms 27:1, 24:1, 145:1 and 65:3, Daniel 9:7, Micah 7:19. The translations are ours.
   Left open for Sam: whether women say Tashlich (3:15). Left out: going back again and again to a Torah teacher (5:5) */
YEAR.elul={n:'Elul',s:'The shofar, saying sorry and the sea',b:'Peninei Halacha',src:'Days of Awe 2, 3 and 5',c:'#5a4a7c',own:1,p:[],go:elulMonth};
MONTHS.push(['Elul','',['elul']]);
THUMB.elul=()=>`<img src="${IMG.shul3}" alt="" style="object-position:50% 58%;filter:brightness(.55) sepia(.3)"><svg viewBox="-60 -70 120 120"><circle r="52" fill="#fdf7e8cc"/><image href="${IMG.o_shofar}" x="-46" y="-25" width="92" height="50"/></svg>`;

/* ---- the drawings ---- */
/* a note of money: plain, with only its number */
const noteS=(n,w=66)=>`<svg viewBox="0 0 66 36" width="${w}" aria-hidden="true" style="display:block;margin:0 auto"><rect x="1" y="1" width="64" height="34" rx="5" fill="${{10:'#a9c79a',20:'#d9b08a',50:'#d99aa0',100:'#9ab6d9'}[n]}" stroke="#3a2417" stroke-width="2"/><circle cx="14" cy="18" r="8" fill="#ffffff66"/><text x="42" y="24" font-size="17" font-weight="700" text-anchor="middle" fill="#2a1c22">R${n}</text></svg>`;
/* my notebook on the table. rows: [name, has been asked] */
const notebookS=rows=>`<rect x="-300" y="300" width="1800" height="900" fill="#8a5c38"/><path d="M-200 380h1600M-200 720q500 30 900 0t700 10" stroke="#6b452a" stroke-width="5" fill="none"/><g stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M400 420h400v290H400z" fill="#fbf4e2"/><path d="M428 420v290" stroke="#c9786a" stroke-width="3"/></g><text x="452" y="468" font-size="30" font-weight="700" fill="#33261a">This year</text>${rows.map(([n,d],i)=>`<path d="M446 ${540+i*62}h330" stroke="#a9b6c9" stroke-width="3"/><text x="452" y="${530+i*62}" font-size="36" fill="#33261a">${n}</text>${d?`<path d="M720 ${522+i*62}l14 14l30 -34" stroke="#3f7a4a" stroke-width="8" fill="none" stroke-linecap="round"/>`:''}`).join('')}<path d="M818 450l26 14l-92 200l-30 20l4 -36z" fill="#2f4a78" stroke="#241a20" stroke-width="4" stroke-linejoin="round"/>`;
/* the water. A sea with the mountain behind it, or a stream in the park */
const waveS=(y,a,c,d)=>`<path d="M-420 ${y}${' q45 -16 90 0 t90 0'.repeat(10)}V1500H-420z" fill="${c}"><animateTransform attributeName="transform" type="translate" from="0 0" to="${a*180} 0" dur="${d}s" repeatCount="indefinite"/></path>`;
const seaS=()=>`<rect x="-600" y="-600" width="2100" height="2600" fill="#bfe0ee"/><circle cx="720" cy="190" r="60" fill="#fff0b8"/><path d="M-300 520L60 420L150 300H560L640 410L760 370L1200 520z" fill="#7d8aa0"/>${waveS(520,1,'#4d93b5',7)}${waveS(640,-1,'#3f7fa6',5)}${waveS(770,1,'#33709a',4)}<path d="M-600 920q300 -50 620 0t880 -20V2000H-600z" fill="#e8d2a0"/><path d="M40 930q40 -46 100 0zM720 946q60 -60 150 0z" fill="#8d8478" stroke="#4a3a2c" stroke-width="3"/>`,
 streamS=()=>`<rect x="-600" y="-600" width="2100" height="2600" fill="#cfe6ee"/><path d="M-600 460q500 -90 900 0t1200 -30V2000H-600z" fill="#8fb26a"/>${[[90,440],[250,400],[700,410],[850,460]].map(([x,y])=>`<path d="M${x} ${y+80}V${y}" stroke="#6b452a" stroke-width="18"/><circle cx="${x}" cy="${y-30}" r="72" fill="#5f8a4a" stroke="#34522c" stroke-width="4"/>`).join('')}<path d="M-600 660q500 -80 900 10t1200 -40V860q-600 80 -1000 20t-1100 30z" fill="#4d93b5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${-60+i*135} ${720+i%3*45}q30 -12 60 0" stroke="#d8f0fa" stroke-width="7" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;60 4;0 0" dur="${3+i%3}s" repeatCount="indefinite"/></path>`).join('')}<path d="M110 650q40 -30 90 0zM640 890q50 -46 110 0z" fill="#8d8478" stroke="#4a3a2c" stroke-width="3"/>`;

function elulMonth(){const my=++run,gone=()=>my!==run;(async()=>{const o={asked:{},paid:0,peace:'',thandi:'',heard:1},W=S.who==='w',pal=W?'Noa':'Ezra',other=W?'Leah':'Ari',he=W?'she':'he',him=W?'her':'him';let q;
 const clk=()=>$('#clk').textContent=clock(),
  next=async(t,fn)=>{$('#panel').innerHTML='';cap('');$('#fade').style.opacity=1;await wait(600);if(gone())return;S.t=t;fn();clk();$('#fade').style.opacity=0;await wait(250)},
  /* a picture that keeps a part of itself (w by h, around cx,cy) between the words and the buttons */
  scene1=(Wd,Hd,cx,cy,w,h,inner)=>{easel(Wd,Hd,cx,inner);const base=shulFit;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*w/vw)];base()};Z=[cx,cy,h];shulFit()},
  room=(n,x,cx=600,cy=520,w=640,h=520)=>scene1(ROOMS.living[1],800,cx,cy,w,h,roomPic('living',n)+(x||'')),
  /* a painting, with its sky and ground carried on so that no bare edge shows on a tall phone */
  art=(k,x='',cx,cy,w,h)=>{const[Wd,Hd]=META[k],g={street:['#cfdfe7','#8a8683'],out:['#dbe6e4','#b9a584']}[k];scene1(Wd,Hd,cx,cy,w,h,(g?`<rect x="-900" y="-900" width="${Wd+1800}" height="${900+Hd/2}" fill="${g[0]}"/><rect x="-900" y="${Hd-4}" width="${Wd+1800}" height="1200" fill="${g[1]}"/>`:'')+`<image href="${IMG[k]}" width="${Wd}" height="${Hd}"/>`+x)},
  dim=(a,c='#0c1545')=>`<rect x="-3000" y="-3000" width="9000" height="9000" fill="${c}" opacity="${a}" pointer-events="none"/>`,
  man=(k,x,floor,H,flip)=>`<ellipse cx="${x}" cy="${floor}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${figW(k,x,floor,H,flip)}`,
  me=(x,floor,H,flip)=>man(S.who+'_stand',x,floor,H,flip),
  wrong=()=>{A.no();helped('elul')},
  ask=(c,sub,b,right,why)=>until('elul',c,sub,b,right,why),
  sheet=(h,c,sub='')=>{cap(c,sub);panel(h,0);document.body.className='pan sh';shulFit&&shulFit()},
  /* several things chosen at once. The words are above, so that the picture stays in sight */
  several=(c,sub,items,on1,label,cols,draw)=>kept(()=>new Promise(f=>{sheet(`<div class="list duo sm6"${cols?` style="grid-template-columns:repeat(${cols},1fr);gap:6px"`:''}>${items.map(([k,t])=>`<button class="btn alt"${cols?' style="grid-column:auto;justify-content:center;padding:6px 2px"':''} data-it="${k}" aria-pressed="${on1.has(k)}">${t}</button>`).join('')}</div><button class="btn" data-go style="margin-top:8px">${label}</button>`,c,sub);
   on('[data-it]',b=>{const k=b.dataset.it;on1.has(k)?on1.delete(k):on1.add(k);b.setAttribute('aria-pressed',on1.has(k));A.tick();draw&&draw()});on('[data-go]',()=>{A.tick();f([...on1].join(',')||'none')})})),
  two=(b,s)=>`<b>${b}</b><span>${s}</span>`;

 /* ======== 1. The first morning of Elul: the shofar (2:1) and Psalm 27 (2:1, note 1) ======== */
 S.L=S.Ls=1;NO=0;
 const rings='<g id="rings"></g>';
 await next(450,()=>{shulView();$('#shul svg').insertAdjacentHTML('beforeend',rings)});if(gone())return;
 await okay('It’s the first morning of Elul, the month before Rosh Hashanah.','Shacharit is nearly over, and somebody is taking out a shofar.','Go on');if(gone())return;
 /* a custom, not an obligation, and someone who didn't hear it needn't go looking (2:1) */
 q=await pickOne('What do I do while it’s blown?','Blowing it in Elul is a custom, and not an obligation.',[['stay','Stand still and listen'],['pack','Listen while I pack my bag'],['go','Slip out and go to work']]);if(gone())return;
 if(q==='go'){o.heard=0;A.door();await okay('I slip out. I don’t have to go looking for somebody to blow it for me.','Behind me it begins, and the door closes on the sound.','Walk on');if(gone())return}
 else{if(q==='stay')standUp();A.cloth();
  put('rings',[0,1,2].map(i=>`<circle cx="512" cy="930" r="20" fill="none" stroke="#ffc75e" stroke-width="7" opacity="0"><animate attributeName="r" values="20;230" dur="2.1s" begin="${i*.7}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="2.1s" begin="${i*.7}s" repeatCount="indefinite"/></circle>`).join(''));
  cap(q==='stay'?'I stand still.':'I listen, with one hand in my bag.','Four blasts, the Ashkenazi way.');
  for(const k of['tek','shev','ter','tek'])if(!await blow(k,gone,1))return;
  put('rings','');await okay(q==='stay'?'The last sound goes all the way down the shul, and stops.':'By the time my bag is zipped, it’s over.','It’s there to wake us, and to turn us back.','Go on');if(gone())return}

 await next(455,()=>{if(o.heard)shulView();else art('street',me(520,860,330),560,700,620,420)});if(gone())return;
 const psalm=(he,tr)=>two(`<span class="he" style="font-size:21px">${he}</span>`,tr);
 {let c='From now until Shemini Atzeret, we add Psalm 27. Which page is it?',sub='It begins: “Of David. Hashem is my light.”';
  const pages=shuffle([['p27',psalm('לְדָוִד ה׳ אוֹרִי וְיִשְׁעִי','LeDavid, Hashem ori veyish’i')],['p24',psalm('לְדָוִד מִזְמוֹר לַה׳ הָאָרֶץ','LeDavid mizmor, Lashem ha’aretz')],['p145',psalm('תְּהִלָּה לְדָוִד אֲרוֹמִמְךָ','Tehillah leDavid, aromimcha')]]);
  await ask(c,sub,pages,'p27',{p24:'That one begins “LeDavid” too, but it says the earth is Hashem’s. I look for “ori”, my light.',p145:'That’s from Ashrei. I look for “ori”, my light.'})}if(gone())return;
 A.page();
 await kept(()=>new Promise(f=>{const V=[['לְדָוִד ה׳ אוֹרִי וְיִשְׁעִי','LeDavid, Hashem ori veyish’i','Of David. Hashem is my light and my help.'],['מִמִּי אִירָא','mimi ira','Whom shall I fear?'],['ה׳ מָעוֹז־חַיַּי','Hashem ma’oz chayai','Hashem is the strength of my life.'],['מִמִּי אֶפְחָד','mimi efchad','Of whom shall I be afraid?']];let i=0;
  sheet(`<div class="page mz5" style="--c:#5a4a7c"><p class="he">${V.map((v,j)=>`<span id="vw${j}" style="opacity:.3">${v[0]}</span>`).join(' ')}</p><p class="tr" id="vt" style="min-height:3.4em" role="status">Its first verse. I read it a piece at a time.</p></div><button class="btn" data-n style="margin-top:10px">Read</button>`,'');
  on('[data-n]',b=>{if(i<4){$('#vw'+i).style.opacity=1;$('#vt').innerHTML=`${V[i][1]}<br>${V[i][2]}`;A.tone([262,294,330,392][i],.45,.07,0,'triangle');if(++i===4)b.textContent='Close the siddur'}else{$('#panel').innerHTML='';A.page();f(1)}})}));if(gone())return;

 /* ======== 2. Who have I hurt this year? (5:4 and 5:5) ======== */
 const WHO={mum:['Imma','I was short with my mum on the phone.'],pal:[pal,`I borrowed R200, and never gave it back.`],talk:[other,`I said something about ${him} behind ${him==='her'?'her':'his'} back.`]},KEYS=['mum','pal','talk'];
 const book1=()=>room('',notebookS(KEYS.map(k=>[WHO[k][0],o.asked[k]])),600,540,440,330);

 /* ---- Imma: I go myself (5:5), and I name it (5:5) ---- */
 const MUM=[['any','“Imma, I’m sorry for anything I’ve done.”',0,'That doesn’t say what I did. I name it.'],['name','“I’m sorry I was short with you. Please forgive me.”'],['but','“Sorry, but you did phone at a bad time.”',0,'That’s about what she did. I’m asking about what I did.']],
  HERS='Oh, my love. I did wonder what was wrong. Of course I forgive you.';
 const goMum=async night=>{
  if(night){const L=shuffle(MUM);await ask('I find Imma on the way out. What do I say?','',L.map(m=>[m[0],m[1]]),'name',{any:MUM[0][3],but:MUM[2][3]});if(gone())return;
   await okay(`Imma: “${HERS}”`,'','Kiss her goodnight')}
  else{await ask('Imma lives across town. How will she hear it?','',shuffle([['me','From me'],['sis','I’ll ask someone else to tell her']]),'me',{sis:'It’s best to ask myself. Someone can go for me if I’m too ashamed, or if she’d take it better from them.'});if(gone())return;
   A.tone(880,.12,.08);cap('');await chatWith('Mom',['M','#b8674b','mom'],'Hello, my love. How are you?',[{th:'What do I write?',o:shuffle(MUM).map(m=>m[2]===0?[m[1].slice(1,-1),0,m[3]]:[m[1].slice(1,-1),HERS])}],'Put my phone down')}
  if(gone())return;o.asked.mum=1;A.good(3)};

 /* ---- the friend: the money first (5:4), then the words (5:5), and if not yet, three more times with three people (5:5) ---- */
 /* where we are: the door, or outside shul after Selichot. with: who has come with me */
 const PEOPLE=W?[['gran','Gran','fw0'],['sis','My sister','fw3'],['abr','Mrs Abrahams','fw1'],['cous','My cousin','fw2']]:[['rab','The Rabbi','fm1'],['dad','Dad','fm0'],['josh','Josh','fm3'],['norm','Uncle Norman','fm2']];
 const atDoor=(mood,w=[],x='',night)=>{const come=w.map((k,i)=>[PEOPLE.find(p=>p[0]===k)[2],i]),shade=night?dim(.34):'';
  if(night)art('out',come.map(([s,i])=>man(s,190+i*105,735,300)).join('')+me(520,775,330)+man((W?'noa':'ez')+mood,730,775,330)+x+shade,560,600,620,380);
  else if(W)art('noadoor',man('noa'+mood,600,1300,640)+come.map(([s,i])=>man(s,[95,800,215][i],[1370,1390,1340][i],[520,520,500][i],i===1)).join('')+me(390,1400,620)+x,450,920,720,860);
  else art('street',come.map(([s,i])=>man(s,230+i*85,[850,830,865][i],280)).join('')+me(520,880,320)+man('ez'+mood,700,880,320)+x,520,690,640,430)};
 const NOTES=[['a',100],['b',50],['c',50],['d',20],['e',20],['f',10],['g',100],['h',50]];
 const goPal=async night=>{
  if(night){await next(S.t,()=>atDoor(2,[],'',1));if(gone())return}else{await next(1020,()=>atDoor(1));if(gone())return;A.latch()}
  await ask(night?`I catch ${pal} outside shul.`:`${pal} opens the door. “Oh! Hello.”`,'What comes first?',shuffle([['pay','Give back the R200'],['sorry','Say sorry, and pay another time']]),'pay',{sorry:'Money I owe is paid back first. Then I ask to be forgiven.'});if(gone())return;
  let gave=[];{const hand=new Set();let c='I take the money out. Which notes do I give?';
   for(;;){q=await several(c,'',NOTES.map(([k,n])=>[k,noteS(n,54)+`<span class="sr">R${n}</span>`]),hand,'Hand it over',4);if(gone())return;const sum=NOTES.reduce((s,[k,n])=>s+(hand.has(k)?n:0),0);
    gave=NOTES.filter(([k])=>hand.has(k)).map(([,n])=>n).sort((a,b)=>b-a);if(sum===200)break;wrong();c=sum<200?`That’s R${sum}, and I owe R200.`:`That’s R${sum}. I only owe R200.`}}
  o.paid=1;atDoor(night?2:1,[],`<g data-gave="${gave.join()}">${gave.map((n,i)=>`<g transform="translate(${W&&!night?495:520} ${(W&&!night?1010:night?610:700)+(i-gave.length+1)*(W&&!night?52:34)}) scale(${W&&!night?2:1.3})"><g><animateTransform attributeName="transform" type="translate" from="0 0" to="${W&&!night?60:100} 0" dur="1s" begin="indefinite" fill="freeze"/><g transform="translate(-33 -18)">${noteS(n,66).replace('style="display:block;margin:0 auto"','height="36"')}</g></g></g>`).join('')}</g>`,night);$$('#shul animateTransform').forEach(a=>a.beginElement&&a.beginElement());A.cloth();
  await ask(`R200, into ${pal}’s hand. Now what do I say?`,'',shuffle([['gen','“Sorry for anything I did.”'],['name','“I’m sorry I kept you waiting for your money, and never spoke about it.”']]),'name',{gen:`That doesn’t tell ${pal} what I’m sorry for. I name it.`});if(gone())return;
  atDoor(2,[],'',night);
  await okay(`${pal}: “Thank you for the money. I’m not ready to say it’s all right. You kept telling me next week.”`,'','Go on');if(gone())return;
  await ask(`${pal} isn’t ready. What do I do?`,'',shuffle([['stop','I’ve said sorry. That’s the end of it'],['three','Come back another day, with three people'],['argue','“But I’ve paid you!”']]),'three',{stop:'It isn’t the end yet. I come again with three people, and ask in front of them.',argue:`The money is paid, but ${pal} is still hurt. I come again with three people.`});if(gone())return;
  o.peace='wait';o.asked.pal=1;await backAgain(night)};

 /* the first time back with three people; the second if I choose it */
 const backAgain=async night=>{
  await next(1050,()=>room('',stand3()));if(gone())return;
  const set=new Set();let c='A few days later. Which three people come with me?';
  for(;;){q=await several(c,'I choose three.',PEOPLE.map(p=>[p[0],p[1]]),set,'These are my three',0,null);if(gone())return;if(set.size===3)break;wrong();c=set.size<3?'I ask three people to come with me.':'Three people come with me.'}
  const w=[...set];o.with=w;await next(1070,()=>atDoor(2,w));if(gone())return;A.latch();
  await okay(`In front of all three I say it again. “I’m sorry I kept you waiting, and said nothing. Please forgive me.”`,'','Wait');if(gone())return;
  await okay(`${pal} looks at the ground for a long while. “I’m still not there.”`,'','Nod');if(gone())return;
  await ask('If the answer stays no, how many times do I come back like this?','',[['one','This once'],['three','Three times'],['ever','Until the answer is yes']],'three',{one:'There’s more than once. Three times, with three people, and this was the first.',ever:'It does end. After the third time I’ve done my part, and I don’t have to do anything more.'});if(gone())return;
  q=await pickOne('That was the first time. There are two more, if I need them.','',[['go','I’ll come again next week'],['later','I’ll leave it for now']]);if(gone())return;
  if(q==='later'){o.peace='open';await okay('I walk home. I haven’t finished my part yet.','','Go on');return}
  await next(1080,()=>atDoor(2,w));if(gone())return;
  await okay(`The next week the four of us are at the door again. I ask once more.`,'','Wait');if(gone())return;
  atDoor(3,w);A.good(5);o.peace='yes';await okay(`${pal}: “You came back.” A long breath. “All right. I forgive you.”`,'','Thank you')};
 const stand3=()=>me(600,752,430);

 /* ---- what I said about someone: ask without saying what would hurt (5:5), and speak well of them to those who heard (5:4 and 5:5) ---- */
 const goTalk=async night=>{
  const two1=x=>{if(night)art('out',me(500,775,330)+man(W?'fw2':'fm2',720,775,330,1)+dim(.34),600,600,520,380);else art('shul3',me(390,1420,620)+man(W?'fw2':'fm2',650,1420,620,1)+x,520,1140,620,720)};
  await next(night?S.t:540,()=>two1(''));if(gone())return;
  await ask(`${other} doesn’t know what I said. What do I tell ${him}?`,'',shuffle([['all','Exactly what I said, word for word'],['some','“I spoke about you in a way I shouldn’t have. Please forgive me.”'],['none',`Nothing. If ${he} doesn’t know, there’s no harm`]]),'some',{all:`Hearing it would only hurt ${him}. When the details would cause pain, it’s better to leave them out.`,none:`Not knowing doesn’t undo it. I still go to ${him} and ask.`});if(gone())return;
  await okay(`${other} is quiet for a moment. “I don’t know what it was. Thank you for coming to me. I forgive you.”`,'','Go on');if(gone())return;
  await ask('Other people heard what I said. What about them?','',shuffle([['well',`Speak well of ${him} to the same people`],['quiet',`Just never mention ${him} again`]]),'well',{quiet:`That leaves my words where they are. I speak well of ${him} to the people who heard me.`});if(gone())return;
  A.glug();o.asked.talk=1;await okay(`At lunch, with the same people round the table, I say what I got wrong, and what is good about ${him}.`,'','Go on')};

 await next(1180,book1);if(gone())return;
 await okay('That evening I sit down with a notebook.','Yom Kippur doesn’t make up for what I’ve done to a person, until I’ve made it right with them.','Open it');if(gone())return;
 {let c='Who have I hurt this year?',sub='I choose who to go to first.';
  for(;;){const left=KEYS.filter(k=>!o.asked[k]);if(!left.length)break;const some=left.length<3;
   const asked=pickOne(c,sub,[...left.map(k=>[k,two(...WHO[k])]),['all','Text everyone “Sorry!”'],...(some?[['done','Close the notebook']]:[])]);$('#panel .list')?.classList.add('sm6');shulFit();q=await asked;if(gone())return;
   if(q==='done')break;
   if(q==='all'){wrong();c='Asking everyone means little. I go to the people I hurt.';sub='';continue}
   await({mum:()=>goMum(0),pal:()=>goPal(0),talk:()=>goTalk(0)}[q])();if(gone())return;
   await next(1180,book1);if(gone())return;c='Back to my notebook. Anyone else?';sub=''}}

 /* ======== 4. Someone asks me (5:5): not cruel; asking a few times to teach is allowed; no anger kept in my heart ======== */
 await next(1200,()=>room('_n',me(600,752,430)));if(gone())return;
 A.tone(880,.12,.08);await okay('My phone buzzes. It’s Thandi from work.','','Read it');if(gone())return;
 q=await chatWith('Thandi',['T','#4b6f8c','thandi'],'I was rude to you in front of everyone on Monday. Will you forgive me?',[{th:'What do I answer?',o:[['Of course. I forgive you.','Thank you. I’ve been dreading this all week.'],['Ask me again in a few days.','I will. I want you to see I mean it.'],['No. It’s too late for that.',0,'I shouldn’t be cruel and refuse. When we let go of what was done to us, Heaven lets go for us too.']]}],'Put my phone down');if(gone())return;
 o.thandi=String(q).startsWith('Of')?'yes':'later';
 await okay(o.thandi==='yes'?'It’s done. I find I’m lighter as well.':'I may ask her to come again, to help her take care. But I let go of the anger now, in my heart.','','Go on');if(gone())return;

 /* ======== 5. Selichot: which night (2:5), what time (2:6), standing (2:7), what is said (2:4) ======== */
 await next(1170,()=>room('_n',''));if(gone())return;
 await kept(()=>new Promise(f=>{const D=['Su','Mo','Tu','We','Th','Fr','Sa'];
  /* two weeks. Rosh Hashanah is the second Thursday, so the night wanted is the first Saturday night */
  sheet(`<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">${D.map(d=>`<small class="soft">${d}</small>`).join('')}${[0,1].map(r=>D.map((d,i)=>{const rh=r&&i===4;return`<button class="btn alt" data-d="${r}${i}" aria-label="${d}, week ${r+1}${rh?', Rosh Hashanah':''}" style="min-height:44px;padding:0;border-radius:10px;font-size:13px${rh?';background:var(--gold);color:var(--goldink)':''}">${rh?'RH':i===6?'☾':'·'}</button>`}).join('')).join('')}</div><p class="soft why1" id="why5" role="status">RH is Rosh Hashanah. ☾ is Saturday night.</p>`,'This year Rosh Hashanah is on a Thursday. Which night do we begin Selichot?','I tap a night.');
  on('[data-d]',b=>{const d=b.dataset.d,i=+d[1];if(d==='06'){A.good(4);$('#panel').innerHTML='';return f(1)}wrong();shake(b);$('#why5').textContent=d[0]==='0'?'Ashkenazim begin on a Saturday night.':i<4?'Too late. We begin on a Saturday night, with at least four days of Selichot before Rosh Hashanah.':'By then Rosh Hashanah has come.'})}));if(gone())return;
 await okay('That Saturday night. It leaves at least four days of Selichot.','When Rosh Hashanah is on a Monday or Tuesday, we begin a week earlier.','Go on');if(gone())return;
 {let c='When shall I go?';for(;;){q=await pickOne(c,'',[['ten','At ten, before bed'],['mid','After midnight'],['dawn','Just before dawn'],['shach','Early, before Shacharit']]);if(gone())return;if(q!=='ten')break;wrong();c='We don’t say Selichot before midnight. When shall I go?'}}
 o.when=q;A.good(3);await okay({mid:'After midnight is a good time. I set my alarm, and try to sleep first.',dawn:'The last part of the night is the best time. I set my alarm, and go to bed early.',shach:'Many people do that. After midnight is better, when I can manage it.'}[q],'I mustn’t leave myself too tired for the day’s work.',q==='shach'?'Set the alarm':'Sleep a little');if(gone())return;

 /* the walk. I take it a few steps at a time */
 const morning=o.when==='shach';
 await next({mid:30,dawn:300,shach:390}[o.when],()=>art('street',`${morning?dim(.14,'#c8641e'):dim(.5)}${morning?'':[...Array(18)].map((_,i)=>`<circle cx="${(i*173)%1150+20}" cy="${(i*61)%250+20}" r="${2+i%2}" fill="#fff" opacity=".85"/>`).join('')}<g id="walker" style="transition:transform .7s">${me(300,860,310)}</g>`,595,640,900,520));if(gone())return;
 await kept(()=>new Promise(f=>{let n=0;const L=[morning?'The sky is just getting light.':'The street is dark and quiet.','A window is lit across the road.','I can see the light from the shul.'];
  sheet('<button class="btn" data-w>Walk on</button>',L[0]);on('[data-w]',()=>{A.step();n++;const w=$('#walker');if(w)w.style.transform=`translateX(${n*190}px)`;if(n<3)return cap(L[n]);$('#panel').innerHTML='';A.door();f(1)})}));if(gone())return;

 /* in shul */
 await next(S.t+15,()=>{shulView();$('#shul svg').insertAdjacentHTML('beforeend',dim(morning?.1:.3))});if(gone())return;
 const skipped=KEYS.filter(k=>!o.asked[k]||k==='pal'&&o.peace==='open'),names=skipped.map(k=>WHO[k][0]);
 await okay(o.when==='mid'?'The shul is full of people in coats, rubbing their eyes. I’m one of them.':morning?'The shul is busy before the day begins.':'It’s still dark outside, and every light in the shul is on.',names.length?`Across the shul I see ${names.length>2?names[0]+', '+names[1]+' and '+names[2]:names.join(' and ')}.`:'','Find my place');if(gone())return;
 q=await pickOne('Ashkenazim stand for Selichot. Those who find it hard may sit.','',[['stand','Stand all the way through'],['some','Sit when I need to, and stand for the confession']]);if(gone())return;
 if(q==='stand')standUp();A.cloth();
 const page=(he,en,src)=>`<div class="page mz5" style="--c:#5a4a7c"><p class="he">${he}</p><p class="tr">${en}</p><p class="tr" style="opacity:.7;font-size:.86em">${src}</p></div>`;
 const read=(c,h,b)=>kept(()=>new Promise(f=>{sheet(h+`<button class="btn" data-n style="margin-top:10px">${b}</button>`,c);on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f(1)})}));
 await read('We begin with Ashrei. Then come verses like this one.',page('שֹׁמֵעַ תְּפִלָּה עָדֶיךָ כָּל־בָּשָׂר יָבֹאוּ','You who hear prayer, all people come to You.','Tehillim 65:3'),'Turn the page');if(gone())return;
 await read('And this one.',page('לְךָ ה׳ הַצְּדָקָה וְלָנוּ בֹּשֶׁת הַפָּנִים','What is right is Yours, Hashem, and the shame on our faces is ours.','Daniel 9:7'),'Carry on');if(gone())return;
 await okay('With a minyan we say the Thirteen Attributes of Mercy, and then we confess.',KEYS.some(k=>o.asked[k])?'I went to the person first. Now I can tell Hashem.':'With a person I’ve hurt, I make peace first, and then I tell Hashem.','Go on');if(gone())return;

 /* whoever I didn't get to is still there */
 for(const k of skipped){const again=k==='pal'&&o.peace==='open';
  q=await pickOne(again?`${pal} is here. I still have two visits I could make.`:`${WHO[k][0]} is here. ${k==='pal'?'I still owe that R200.':WHO[k][1]}`,'',[['go',again?'Ask again, with three people':`Go to ${k==='mum'?'her':k==='pal'?pal:other} afterwards`],['not','Not tonight']]);if(gone())return;
  if(q!=='go')continue;
  if(again)await backAgain(1);else await({mum:()=>goMum(1),pal:()=>goPal(1),talk:()=>goTalk(1)}[k])();if(gone())return}

 /* ======== 6. Tashlich, the first afternoon of Rosh Hashanah (3:15): a custom, beside water, with Michah 7:19. No bread ======== */
 await next(990,()=>room('',me(600,752,430)));if(gone())return;
 await okay('The first afternoon of Rosh Hashanah.','There’s a custom to go to water and say Tashlich. It isn’t an obligation.','Put my shoes on');if(gone())return;
 {let c='Where shall I go?';for(;;){q=await pickOne(c,'',[['sea','The sea, down the road'],['stream','The stream in the park'],['tap','My kitchen tap']]);if(gone())return;if(q!=='tap')break;wrong();c='The custom is to go to water like a sea or a stream. A tap isn’t that. Where?'}}
 o.water=q;
 /* women: historically most did not, and those who wish to may (3:15). Both ways are left open */
 const shore=()=>scene1(900,1350,450,860,620,640,`${o.water==='sea'?seaS():streamS()}${(W?[['fw0',180],['fw2',720]]:[['fm0',170],['fm2',730]]).map(([k,x])=>man(k,x,1020,250,x>450)).join('')}<g id="me">${me(450,1140,400)}</g><g id="drops"/>`);
 await next(1000,shore);if(gone())return;
 await okay(o.water==='sea'?'The sea is loud, and the wind smells of salt.':'The stream is small and clear, and I can hear it over the stones.',W?'Most women didn’t say Tashlich in the past. Those who wish to may.':'Others from shul are here already.','Stand by the water');if(gone())return;
 o.say=1;if(W){q=await pickOne('What would I like to do?','',[['say','Say it'],['watch','Stand here and watch']]);if(gone())return;o.say=q==='say'?1:0}
 if(o.say){await read('I read the verse slowly.',page('יָשׁוּב יְרַחֲמֵנוּ יִכְבֹּשׁ עֲוֺנֹתֵינוּ וְתַשְׁלִיךְ בִּמְצֻלוֹת יָם כָּל־חַטֹּאותָם','He will have compassion on us again, and tread down our wrongs. You will throw all their sins into the depths of the sea.','Michah 7:19'),'Look at the water');if(gone())return;
  q=await pickOne('Some people shake out their clothes, to show what they’re shaking off.','',[['shake','Shake out my pockets and hem'],['still','Just watch the water']]);if(gone())return;
  if(q==='shake'){o.shook=1;A.cloth();put('drops',[...Array(16)].map((_,i)=>`<circle cx="${400+(i*37)%100}" cy="${950+(i*29)%90}" r="${4+i%3}" fill="#6b5a7a" opacity="0"><animate attributeName="cy" to="${700+(i*13)%80}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="cx" to="${250+(i*89)%400}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.8s" fill="freeze" begin="indefinite"/></circle>`).join(''));$$('#drops animate').forEach(a=>a.beginElement&&a.beginElement());A.noise(900,.2,.12,0,.6);await wait(900);if(gone())return}}
 await okay(o.say?'I watch the water for a while. I don’t have to hurry.':'I watch the others, and the water moving.','','Walk home');if(gone())return;

 /* ======== 7. The Ten Days: the Amidah's words (5:2). Ashkenazim do not repeat for the other changes ======== */
 await next(450,()=>room('',me(600,752,430)));if(gone())return;
 await ask('The next morning. In these ten days, how does the third bracha of the Amidah end?','',shuffle([['mel','<span class="he" style="font-size:21px">הַמֶּלֶךְ הַקָּדוֹשׁ</span><br>HaMelech HaKadosh'],['kel','<span class="he" style="font-size:21px">הָאֵל הַקָּדוֹשׁ</span><br>HaKel HaKadosh']]),'mel',{kel:'That’s for the rest of the year. These days we say “HaMelech HaKadosh”, the holy King.'});if(gone())return;
 await okay('A few days later, I’m davening quickly.','“…HaKel HaKadosh.” The old words come out. If I put it right at once, I can carry on.','Go back to that moment');if(gone())return;
 /* at once: about as long as a short greeting. Here I am given a little longer to read and tap */
 q=await kept(()=>new Promise(f=>{sheet(`<div style="height:14px;border-radius:8px;background:#ffffff22;overflow:hidden;margin-bottom:10px" aria-hidden="true"><i id="bar7" style="display:block;height:100%;width:100%;background:var(--gold);transition:width 6s linear"></i></div><button class="btn" data-fix>“HaMelech HaKadosh”</button>`,'“…HaKel HaKadosh.” Quickly!');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$('#bar7');if(b)b.style.width='0'}));let fin=0;const end=v=>{if(fin||gone())return;fin=1;$('#panel').innerHTML='';f(v)};on('[data-fix]',()=>end('quick'));setTimeout(()=>end('late'),6200)}));if(gone())return;
 if(q==='quick'){A.good(3);o.caught=1;await okay('I put it right straight away, and carry on.','','Finish the Amidah');if(gone())return}
 else{wrong();await kept(()=>new Promise(f=>{const D=['Avot','Gevurot','Kedushat Hashem'];let i=3;sheet(`<div class="list" style="margin:0 0 8px">${D.map((d,j)=>`<p class="btn alt" id="br${j}" style="margin:0;min-height:0;padding:6px;text-align:center">${j+1}. ${d}</p>`).join('')}</div><button class="btn" data-bk>Go back to the start</button>`,'Too long has gone by. I begin the Amidah again.','The first three brachot go together.');on('[data-bk]',()=>{A.page();$('#panel').innerHTML='';f(1)})}));if(gone())return;
  await okay('I start again from the first bracha, and this time I say “HaMelech HaKadosh.”','','Finish the Amidah');if(gone())return}
 await ask('Another day I finish, and I can’t remember which words I said.','',shuffle([['again','Say the Amidah again'],['fine','It was probably right']]),'again',{fine:'Habit is strong. If I’m not sure, I take it that I said the old words.'});if(gone())return;
 await okay('I daven it again, and think “HaMelech” before I get there.','If I remember thinking that just before the bracha, I needn’t repeat it.','Go on');if(gone())return;
 if(o.thandi==='later'){await okay('My phone buzzes. It’s Thandi again, as I asked.','','Read it');if(gone())return;A.tone(880,.12,.08);
  await chatWith('Thandi',['T','#4b6f8c','thandi'],'I’ve thought about how I spoke to you. Will you forgive me?',[{th:'What do I answer?',o:[['Yes. I forgive you.','Thank you for waiting for me to mean it.']]}],'Put my phone down');if(gone())return}

 /* ======== kapparot: Sam's ruling is that I choose a chicken or money. How each is done is from Yamim Nora'im 5:8 ======== */
 q=await pickOne('In the days before Yom Kippur comes kapparot.','Some use a chicken, and many today use money. I choose.',[['chick','A chicken'],['money','Money']]);if(gone())return;o.kap=q;
 await okay(q==='chick'?'Early in the morning the chicken is passed over my head. “Let this be my exchange, let this be my substitute, let this be my atonement.”':'I pass the money over my head: the price of a chicken. “Let this be my exchange, let this be my substitute, let this be my atonement.”',q==='chick'?'Then it is slaughtered, and its meat goes to people who need a proper meal before the fast and after it.':'Then I give it to people who need a proper meal before the fast and after it.','Go on');if(gone())return;

 /* ======== what happened ======== */
 const got=['mum','talk'].filter(k=>o.asked[k]).map(k=>WHO[k][0]),miss=['mum','talk'].filter(k=>!o.asked[k]).map(k=>WHO[k][0]);
 yearEnd('After Elul',[
  !o.paid?`I still owe ${pal} R200.`:o.peace==='yes'?`I paid ${pal} back, and we’re at peace.`:`I paid ${pal}. I have more visits to make.`,
  got.length===2?`I asked ${got.join(' and ')} to forgive me.`:got.length?`I asked ${got[0]}. ${miss[0]} is still waiting.`:`${miss.join(' and ')} haven’t heard from me.`,
  'I said Selichot. Next comes Yom Kippur.'],'Live this month again',()=>openYear(S.who,'elul'))})()}
