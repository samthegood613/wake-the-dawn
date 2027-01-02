/* ===== A FRIEND WHO CONVERTS: Leah when I play as Rachel, Josh when I play as Daniel =====
   Sam, 1 January 2027: "I think it's actually nice to have josh or Leah be discovered to be converting, that they're well accepted"; "to me it could be Leah or Josh
   equally"; "Afterwards: mazal tov, and we'll schedule the bris and Mikveh for josh"; "On Shabbat they sponsor the kiddush to thank people for their support";
   "Leave out the day of bris and Mikveh, just mention that it happened"; "give them the choice - to play as Josh/Leah, or to be there and supportive";
   "Don't you think it should be more questions? Let it linger, live with it."
   One chapter for both of them: NM9 has what differs. The cards are in the-friend-cards.js, and can be played on their own (YEAR.cards).
   What is kept to: my friend tells me, and nobody else does. I don't ask why, or for how long. The questions are our own, and the game says so. Every conversation is
   different, and the game says that too. It never says what a Beth Din asks, decides by or needs, or how long anything takes. Nothing is shown or described of the
   bris or the mikveh. Nobody in the game speaks about the player. After this chapter it is never mentioned again.
   Peninei Halacha, on converts (book 19). 1:1 the mitzvah to love them, Devarim 10:19 and Vayikra 19:34, in words and in deeds. 1:2 not to hurt them with words: Shemot 22:20 and
   Vayikra 19:33, and the example from Bava Metzia 58b, "אם היה גר ובא ללמוד תורה, אל יאמר לו…". Thirty-six times in the Torah: Bava Metzia 59b.
   The name: "פלוני בן אברהם אבינו", Shulchan Aruch, Even HaEzer 129:20. The leftovers back in the fridge: Shabbat 22:16, "וכן מותר להחזיר את המאכלים שנותרו מהסעודה למקרר".
   The pictures are cut by tools/prep_friend.py. The three dayanim have no names, and are nobody we know */
const NM9=()=>M()?{n:'Josh',he:'he',He:'He',him:'him',his:'his',f:'josh_f',b:'josh_b',sb:'josh_sb',sh:'josh_f',due:'the bris and the mikveh',full:'Yehoshua ben Avraham Avinu'}
  :{n:'Leah',he:'she',He:'She',him:'her',his:'her',f:'leah_f',b:'leah_b',sb:'leah_sb',sh:'leah_sh',due:'the mikveh',full:'Leah bat Avraham Avinu'};
YEAR.friend={n:'A friend’s big day',s:w=>w==='m'?'Josh has something to tell me':'Leah has something to tell me',b:'Peninei Halacha',src:'Converts 1; Shabbat',c:'#8a4f6d',own:1,p:[],go:()=>friend9()};
YEAR.cards={n:'Practising with a friend',s:'Questions on cards',b:'Peninei Halacha',src:'Shabbat; Kashrut; Berakhot',c:'#8a4f6d',own:1,p:[],go:()=>friend9(1)};
THUMB.friend=()=>`<img src="${IMG.ml_home}" alt="" style="object-position:50% 80%"><svg viewBox="-60 -60 120 120"><g transform="rotate(-9)"><rect x="-38" y="-30" width="50" height="66" rx="5" fill="#8a4f6d" stroke="#3a2417" stroke-width="4"/></g><g transform="rotate(7)"><rect x="-14" y="-32" width="50" height="66" rx="5" fill="#fff6e2" stroke="#3a2417" stroke-width="4"/><path d="M-4 -14h30M-4 0h30M-4 14h18" stroke="#8a4f6d" stroke-width="5" stroke-linecap="round"/></g></svg>`;
{const l=MONTHS.find(q=>q[2].includes('shav'))[2];l.splice(l.indexOf('shav')+1,0,'friend','cards')}
THUMB.cards=()=>`<img src="${IMG.ml_home}" alt="" style="object-position:50% 80%"><svg viewBox="-60 -60 120 120">${[[-22,-20,'#f6dfb2'],[18,-14,'#cfe3d0'],[-14,24,'#cddff0'],[26,26,'#f1cfd3']].map(([x,y,c],i)=>`<g transform="translate(${x} ${y}) rotate(${i*9-14})"><rect x="-19" y="-15" width="38" height="30" rx="4" fill="${c}" stroke="#3a2417" stroke-width="3"/><path d="M-10 -4h20M-10 5h13" stroke="#3a2417" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</svg>`;

/* the things on the cards: what each is called, its painting, and how wide it is beside the others */
const IT9={pot:['The pot for the plata','k_pot',1],candles:['The Shabbat candles','sh_candles1',.62],cup:['The Kiddush cup','sh_kcup',.7],challot:['The two challot','sh_challot',1],phone:['My phone','phone',.72],siddur:['A siddur','o_siddur',.72],
 salt:['The salt','sh_salt',.36],keys:['My keys','o_keys',.62],wine:['A bottle of wine','sh_wine',.25],natla:['The washing cup','o_natla',.72],towel:['A towel','towel',.42],cut:['A loaf that’s been cut','ml_cut',1],bagel:['A bagel','bagel',.7],rusk:['A rusk','ru0',.95],
 soup:['The soup','ml_soup',.8],chick:['The chicken','ml_chick',.9],salad:['The salad','ml_salad',.95],apple:['An apple','ap0',.95],water:['A glass of water','gl1',.95],urn:['The urn','sh_urn',.55],bag:['A tea bag','tea_bag',.72],
 cake:['Cake','',0],spices:['Cinnamon','hv_cinn',.8],plait:['A plaited candle','hv_candle1',.17],cand:['A thin candle','cand',.17],bowl:['A glass bowl','k_bowl',.9],mug:['A china mug','k_mug',.8],tissues:['A box of tissues','sh_tissues',.8],glass:['A glass','gl1',.95],
 pan:['The pan','k_pot_r',1],bread:['Bread','br0',.9],cheese:['Cheese','p_chee',.9],yog:['Yoghurt','yo0',.95],ban:['A banana','ba0',.95],shoe:['A leather shoe','bkL0',.4],scarf:['A cardigan','card',.7],hanuk:['My chanukiah','hanuk',1]},
 /* what is put on the table while my friend answers, when the card itself has nothing to show */
 SEE9={fridge:['salad','soup'],paper:['tissues'],when:['candles'],howmany:['candles'],eyes:['candles'],alone:['candles'],where:['candles','challot'],straight:['candles'],salad:['salad'],pocket:['tissues'],urn:['urn'],stack:['pot'],guestlight:['candles'],full:['cup','wine'],listen:['cup'],juice:['cup'],
  pour:['natla','towel'],washb:['natla','towel'],point:['towel'],both:['challot'],lower:['challot'],kugel:['pot'],back:['soup','pot'],edge:['pot'],bagfirst:['bag'],drip:['bag'],kettle:['urn'],coffee:['mug','urn'],topup:['urn'],cupsize:['cup'],cheek:['cup','wine'],manna:['challot'],kidplace:['cup','challot'],
  plates:['soup','glass'],mayim:['natla'],retzei:['siddur'],zimun:['siddur','bread'],hungry:['cup'],withcake:['cup','rusk'],meals:['challot','soup','salad'],third:['bread'],upper:['challot'],burnt:['candles'],hamavdil:['siddur'],nails:['plait'],besamim:['spices'],over:['cup'],malka:['bread','candles'],daykid:['cup'],dayb:['cup'],
  egg:['glass'],spoon:['pan'],coldspoon:['pan'],sign:['cheese'],wait:['chick'],milkfirst:['yog','bread'],gift:['wine'],dough:['bread'],kasher:['pot'],afterc:['rusk'],afterb:['bread'],onebite:['bread','soup','chick'],corn:['yog'],asher:['towel'],shema:['siddur'],feet:['siddur'],mincha:['siddur'],tongue:['siddur'],bed:['siddur'],modeh:['siddur'],newest:['hanuk'],kitni:['soup'],search:['bread'],lean:['cup']},
 GR9={fri:'Friday',nig:'At the table',day:'Shabbat day',out:'Havdalah',kit:'Kitchen',bra:'Brachot',tef:'Shul',yea:'The year',hom:'People'},
 GT9={fri:'Friday',nig:'Friday night',day:'Shabbat day',out:'Havdalah',kit:'the kitchen',bra:'brachot',tef:'shul',yea:'the year',hom:'people'},
 SB9=[['sha','Shabbat at the table',['fri','nig','day','out']],['kit','The kitchen, and brachot',['kit','bra']],['yea','Shul, the year and people',['tef','yea','hom']]],
 Q9=id=>FQ.find(q=>q[0]===id),fu9=c=>c[7]&&c[7].f?(Array.isArray(c[7].f[0])?c[7].f:[c[7].f]):[],for9=q=>!q[7]||!q[7].only||q[7].only===S.who,
 /* somebody who has lived that chapter has been taught it. Otherwise we read it first, from the book on the table */
 known9=c=>c!=='book'&&(c==='d1'||c==='d2'||openAll()||['m','w'].some(w=>lived(w,c)||LS.get('played_'+w,[]).includes(c)||LS.get('played_'+w,[]).some(u=>{const U=unitOf(u);return U&&U[5].includes(c)}))),
 mem9=()=>LS.get('friend_'+S.who,[]),keep9=id=>{const l=mem9().filter(q=>q!==id);l.push(id);LS.set('friend_'+S.who,l)},
 PH9=s=>'Peninei Halacha, '+s,
 two9=t=>{const w=t.split(' ');if(w.length<2||t.length<11)return[t];let b=1,m=99;for(let i=1;i<w.length;i++){const d=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(d<m){m=d;b=i}}return[w.slice(0,b).join(' '),w.slice(b).join(' ')]},
 word9=(t,x,y,w,h,z=32,c='#fff6e2')=>{const l=two9(t),k=Math.min(z,(w-16)/(Math.max(...l.map(q=>q.length))*.62));return`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="9" fill="${c}" ${INK7s}/>${l.map((q,i)=>`<text x="${x}" y="${y-h/2+k*.34+(i-(l.length-1)/2)*k*1.12}" text-anchor="middle" font-size="${k}" font-weight="700" fill="#2a1c22">${q}</text>`).join('')}`},
 /* a cup for tea, and a second one: the same cup, twice. A piece of cake is drawn */
 item9=(k,x,y,W)=>{if(k==='one cup'||k==='another cup')return prop7('tea_cup0',x,y,W*.56)+tag7(x,y+2,k==='one cup'?'One cup':'Another',W*.15);if(k==='towel')return`<ellipse cx="${x}" cy="${y}" rx="${W*.4}" ry="${W*.05}" fill="#0002"/>${[0,1,2].map(i=>`<rect x="${x-W*.36}" y="${y-W*(.17+i*.15)}" width="${W*.72}" height="${W*.16}" rx="${W*.07}" fill="${['#e9eef4','#f6f8fb','#fff'][i]}" ${INK7s}/>`).join('')}<path d="M${x+W*.16} ${y-W*.46}V${y-W*.02}M${x+W*.23} ${y-W*.46}V${y-W*.02}" stroke="#4d7fb5" stroke-width="${W*.03}"/>`;if(k==='cake')return`<ellipse cx="${x}" cy="${y-W*.1}" rx="${W*.42}" ry="${W*.13}" fill="#fff" ${INK7s}/><path d="M${x-W*.26} ${y-W*.14}V${y-W*.42}L${x+W*.24} ${y-W*.5}V${y-W*.2}Z" fill="#e9c98a" ${INK7s}/><path d="M${x-W*.26} ${y-W*.42}L${x+W*.24} ${y-W*.5}L${x+W*.1} ${y-W*.58}L${x-W*.22} ${y-W*.5}Z" fill="#fffaf0" ${INK7s}/>`;
  const q=IT9[k];if(!q)return word9(k,x,y,W*.98,W*.62,W*.19);const[iw,ih]=META[q[1]],w=Math.min(W*q[2],W*.86*iw/ih);return prop7(q[1],x,y,w)},
 name9=k=>IT9[k]?IT9[k][0]:k==='one cup'?'A cup':k==='another cup'?'Another cup':k,
 /* things in a row on a table. live: they can be tapped. done: already taken, in their order */
 row9=(l,xs,y,W,live,done=[])=>`<g data-near="1">${l.map((k,i)=>done.includes(k)?`<g opacity=".42">${item9(k,xs[i],y,W)}</g>`+tick7(xs[i],y-W*.5):live?thing7('i'+i,name9(k),xs[i]-W/2,y-W*.86,W,W*.98,item9(k,xs[i],y,W)):`<g pointer-events="none">${item9(k,xs[i],y,W)}</g>`).join('')}</g>`,
 mix9=(n,X0,X1)=>[...Array(n)].map((_,i)=>X0+(X1-X0)*(i+.5)/n);

/* one question, in whatever way its card is played. X says where we are:
   q(text,sub) and no(text) write the words, draw(things,live,done) shows the table, look() opens the book, K is the chapter for the hint */
async function ask9(Q,f,a,src,X,gone){let q,c=X.q(Q),s=X.sub||'';const small=vh<620,[k]=f,LK=['look',X.lk||'Look it up'];
 const bad=w=>{A.no();helped(X.K);wrongCap();c=X.no(w);s=''},
  read=async()=>{A.page();await pages7('#8a4f6d',[{b:PH9(src),h:two9(Q).length?Q:'',t:`<p>${a}</p>`}],'Close the book')};
 if(k==='book'){X.draw([],0);
  for(;;){q=await pickOne(c,s,[['look',X.lk||'I’d look it up',1],['guess','I’ll guess']]);if(gone())return;if(q==='look'||q==='book')break;bad('If I guess I may be wrong, and the answer is in the book.')}
  A.page();let cc='Which chapter is it in?';for(;;){q=await pickOne(cc,'',shuffle([['r',f[1]],...f[2].map((t,i)=>['w'+i,t])]));if(gone())return;if(q==='r')break;if(q[0]!=='w')continue;A.no();helped(X.K);wrongCap();cc=`This chapter is about ${f[2][+q[1]].toLowerCase()}. It isn’t in here.`}
  A.page();await pages7('#8a4f6d',[{b:PH9(src),h:f[1],t:f[3]}],'Close the book');return'look'}
 if(k==='tap'||k==='ord'){const l=await kept(async()=>shuffle(k==='ord'?f[1]:[f[1],...Object.keys(f[2])])),done=[];
  for(;;){X.draw(l,1,done);q=await pickOne(c,(s?s+'. ':'')+(k==='ord'?'Tap them in order.':'Tap it.'),X.btn?[LK]:[]);if(gone())return;if(q==='look'||q==='book'){await read();if(gone())return;X.draw(l,0,l);return'look'}
   const i=l[+String(q).slice(1)];if(!i)continue;
   if(k==='tap'){if(i===f[1]){A.good(2);X.draw([i],0);return}bad(f[2][i]);continue}
   if(i===f[1][done.length]){done.push(i);A.tick();c=X.q(Q);s='';if(done.length===l.length){A.good(3);X.draw(f[1],0);return}}else bad(f[2])}}
 const B=k==='yn'?[['1','Yes'],['0','No']]:k==='two'?[['r',f[3]],['a',f[1]],...(small?[]:[['b',f[2]]])]:[['r',f[1]],...f.slice(2,small?3:4).map((w,i)=>['w'+i,w[0]])],L=k==='yn'?B:shuffle(B);
 X.draw(X.see||[],0);
 for(;;){q=await pickOne(c,s,[...L,LK]);if(gone())return;if(q==='look'||q==='book'){await read();return'look'}
  if(q==='r'||(k==='yn'&&+q===f[1])){A.good(2);return}
  if(k==='yn'?q==='0'||q==='1':/^[abw]/.test(q))bad(k==='yn'?f[2]:k==='two'?'That’s one custom. There’s another as well.':f[2+ +q[1]][1])}}

function friend9(only){const my=++run,gone=()=>my!==run,W=S.who==='w',N=NM9(),n=N.n,pal=W?'Noa':'Ezra',K=only?'cards':'friend',o={way:'',subj:'',cards:[],hands:0,told:0};S.t=600;
 const next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#panel').innerHTML='';cap('');fn();$('#fade').style.opacity=0;await wait(rewinding()?0:250)},
  me=(x,y,h)=>stand7((W?'w_stand':'m_stand')+hairOn(),x,y,h),
  again=()=>openYear(S.who,K,S.tale);
 /* my friend's kitchen table: the painted counter, with my friend behind it. Its wall is another colour, because it isn't my kitchen */
 let tea9=0;const KB=(inner,box=[20,452,860,800])=>box7(900,1342,`<image href="${IMG.ml_home}" x="-900" width="900" height="1342" transform="translate(1 0) scale(-1 1) translate(900 0)"/><image href="${IMG.ml_home}" x="900" width="900" height="1342" transform="translate(1799 0) scale(-1 1) translate(-900 0)"/><image href="${IMG.ml_home}" width="900" height="1342"/><rect x="-900" y="-900" width="2700" height="900" fill="#f6ecd6"/><rect x="-900" y="-900" width="2700" height="1798" fill="#a9c9bf" opacity=".3"/><rect x="-3000" y="1340" width="6900" height="4000" fill="#7d5632"/>
   <clipPath id="tb9"><rect x="0" y="0" width="900" height="902"/></clipPath><g clip-path="url(#tb9)">${pic(N.f,450-1300*META[N.f][0]/META[N.f][1]/2,452,1300*META[N.f][0]/META[N.f][1],1300)}</g>${tea9?`<g pointer-events="none">${prop7('tea_cup1',250,1010,104)}${prop7('tea_cup1',610,1010,104)}</g>`:''}`+inner,box),
  bk9=(live=1)=>live?thing7('book','The book on the table',690,890,170,150,prop7('bk6_2',775,1030,128)):`<g pointer-events="none">${prop7('bk6_2',775,1030,128)}</g>`,
  talkBox=[200,440,680,620],
  X={K,see:[],q:t=>t,no:t=>t,draw:(l,live,done=[])=>{const m=l.length>4?l.length:Math.max(l.length,3),W1=Math.min(212,860/m-6);KB(row9(l,mix9(m,22,878).slice(0,l.length).map(x=>l.length<m?x+(m-l.length)*860/m/2:x),1200,W1,live,done)+bk9(live),l.length?undefined:talkBox)}};
 /* the cards lie on the table, each with its subject on it. I pick one up */
 const lay=l=>KB(l.map((id,i)=>{const x=122+i%4*218,y=1072+(i/4|0)*152;return thing7('c'+i,'A card about '+GT9[Q9(id)[1]],x-104,y-136,208,142,word9(GR9[Q9(id)[1]],x,y,196,126,38,{fri:'#f6dfb2',nig:'#f6dfb2',day:'#f6dfb2',out:'#d9cdea',kit:'#cfe3d0',bra:'#cfe3d0',tef:'#cddff0',yea:'#cddff0',hom:'#f1cfd3'}[Q9(id)[1]]))}).join(''),[10,430,880,812]);

 async function card(id,end){const c=Q9(id),[,g,Q,f,a,src,ch,m]=c;X.see=SEE9[id]||[];A.page();
  if(f[0]!=='book'&&await kept(async()=>!known9(ch)&&!mem9().includes(id)?1:0)){if(gone())return;KB(bk9(1),talkBox);await okay(`“${Q}”`,`${n}: “Let’s read that one first.”`,'Open the book');if(gone())return;A.page();await pages7('#8a4f6d',[{b:PH9(src),h:Q,t:`<p>${a}</p>${fu9(c).map(x=>`<p>${x[2]}</p>`).join('')}`}],'Close the book');if(gone())return}
  /* now and then my friend answers first, and I say whether that's it */
  const first=f[0]==='say'&&await kept(async()=>Math.random()<.34?1+(Math.random()<.5):0);if(gone())return;
  if(first){const t=first===1?f[1]:f[2][0];X.draw(X.see,0);let cc=Q,ss=`${n}: “${t}?”`,q;
   for(;;){q=await pickOne(cc,ss,[['y','That’s it'],['x','I don’t think so']]);if(gone())return;if(q==='book')continue;if((q==='y')===(first===1))break;A.no();helped(K);wrongCap();cc=first===1?`${n} has it right.`:f[2][1];ss=`${n}: “${t}?”`}
   A.good(2);if(first===2){await okay(f[2][1],'','Go on');if(gone())return}}
  else{await ask9(Q,f,a,src,X,gone);if(gone())return}
  if(['tap','ord'].includes(f[0])===false)KB(row9(X.see,mix9(3,22,878).slice(0,X.see.length).map(x=>x+(3-X.see.length)*143),1200,210)+bk9(0),X.see.length?undefined:talkBox);
  /* on a small phone a long answer leaves no room for the cards */const own=t=>end||vh<620&&t.length>56;let last=[`${n}: “${a}”`,PH9(src)];if(fu9(c)[0]||own(a))await okay(...last,fu9(c)[0]?'And then?':'Put the card down');if(gone())return;
  for(const[i,x]of fu9(c).entries()){await ask9(x[0],x[1],x[2],x[3],X,gone);if(gone())return;last=[`${n}: “${x[2]}”`,PH9(x[3])];if(fu9(c)[i+1]||own(x[2]))await okay(...last,fu9(c)[i+1]?'And then?':'Put the card down');if(gone())return}
  keep9(id);if(!o.cards.includes(id))o.cards.push(id);return own(last[0])?null:last}

 const KETTLE=[['“The first time I went to shul, I sat in somebody’s seat. She gave me her siddur.”','“The first time I went to shul, I sat in somebody’s seat. He gave me his siddur.”'],['“I make the same kugel each week. It’s the only thing I can cook.”'],['“My neighbour heard me singing Shalom Aleichem through the wall. Now he knows the tune.”'],['“I keep my candlesticks where my keys used to be. I had to find a new place for my keys.”'],
  ['“I used to walk past the shul every day, on the way to work.”'],['“On Friday afternoons I switch off my phone and put it in the drawer with the batteries.”'],['“Ruth is my favourite book. It’s four chapters long, and most of it is people being kind.”'],['“I bought a second pot last week, with a red mark. My kitchen has hardly any room left.”'],['“I’ve learnt Adon Olam to five tunes.”'],['“I said Modeh Ani this morning before I’d opened my eyes.”']];
 /* eight cards at a time, for as long as we like */
 async function practise(s,last){let sub=s,q;tea9=0;
  for(;;){const G=SB9.find(x=>x[0]===sub)[2],hand=await kept(async()=>{const seen=mem9(),all=FQ.filter(c=>G.includes(c[1])&&for9(c)),fresh=shuffle(all.filter(c=>!seen.includes(c[0]))),old=all.filter(c=>seen.includes(c[0])).sort((a,b)=>seen.indexOf(a[0])-seen.indexOf(b[0]));
     /* new cards first, then the ones from longest ago. Friday comes before the table, and so on */
     return[...fresh,...old].slice(0,8).sort((a,b)=>G.indexOf(a[1])-G.indexOf(b[1])).map(c=>c[0])});if(gone())return;const left=[...hand];let said=null;o.hands++;
   while(left.length){lay(left);q=await pickOne(...(said||[left.length===8?(o.hands===1?'Eight cards on the table. Which one first?':'Eight more cards.'):'Which card next?','']),left.length<5?[['stop','Stop here']]:[]);if(gone())return;
    if(q==='stop')break;const i=+String(q).slice(1);if(!left[i])continue;said=await card(left[i],left.length===1||vh<620&&left.length<6);if(gone())return;left.splice(i,1)}
   for(;;){KB(bk9(0),talkBox);q=await pickOne(`${n}: “More cards?”`,'',[['more','Eight more',1],['sub','Another subject'],...(tea9?[]:[['tea','Put the kettle on']]),['stop',last]]);if(gone())return;
    if(q==='tea'){A.pour();tea9=1;const k=await kept(async()=>Math.random()*KETTLE.length|0);if(gone())return;S.t+=10;KB(bk9(0),[150,440,730,620]);$('#clk').textContent=clock();await okOn(`${n} pours the tea.`,'','My cup of tea',[545,870,128,145]);if(gone())return;cap('');await sayIt('shehakol');if(gone())return;A.glug();await okay(`${n}: ${KETTLE[k][M()&&KETTLE[k][1]?1:0]}`);if(gone())return;continue}
    break}
   S.t+=25;
   if(q==='stop')return;
   if(q==='sub'){KB(bk9(0),talkBox);sub=await pickOne('What shall we talk about?','',SB9.map(x=>[x[0],x[1]]));if(gone())return;if(!SB9.some(x=>x[0]===sub))sub=s}}}

 /* ---------- three dayanim at a table, and the two of us across from them ---------- */
 const DY=[['dy0','The youngest dayan',185],['dy1','The dayan in the middle',398],['dy2','The dayan with the glasses',611]],BD={cups:0,t:0,who:-1,away:0,seat:0,q:0},
  say9=(x,y)=>`<g pointer-events="none"><path d="M${x-34} ${y-46}h68q12 0 12 12v24q0 12 -12 12h-26l-14 16l-2 -16h-26q-12 0 -12 -12v-24q0 -12 12 -12z" fill="#fff" ${INK7s}/>${[-18,0,18].map(i=>`<circle cx="${x+i}" cy="${y-22}" r="5" fill="#8a4f6d"/>`).join('')}</g>`,
  back9=(img,x,top,h)=>{const[w0,h0]=META[img],w=w0*h/h0;return`<g pointer-events="none">${pic(img,x-w/2,top,w,h)}</g>`},
  myBack=W?'w_shab_pl_back':'m_shab_back',
  h9=k=>204*META[k][0]/META[k][1],
  /* Painter's room: 0.85 of its size, with the far edge of the table at 482. Its edges are drawn out to both sides for a wide screen */
  rm9=`<rect x="-4000" y="1050" width="8800" height="3000" fill="#c68f58"/>${[[-4039,0],[831,1023]].map(([x,u])=>`<svg x="${x}" y="-314" width="4001" height="1374" viewBox="${u} 0 1 1616" preserveAspectRatio="none">${pic('bd_room',0,0,1024,1616)}</svg>`).join('')}${pic('bd_room',-39,-314,870.4,1373.6)}`,
  /* somebody in one of the two chairs, from behind: the back of the chair is in front of them */
  me9=(k,x,top,h)=>{const[w0,h0]=META[k],w=h*w0/h0,L=x<400;return`<g pointer-events="none"><clipPath id="sit${L?1:2}"><path d="M-400 0H1200V1040H-400Z"/></clipPath><g clip-path="url(#sit${L?1:2})">${pic(k,k.endsWith('s')?x-w*.37:x-w/2,top,w,h)}</g><clipPath id="chb${L?1:2}"><path d="${L?'M4 1274L20 1260L285 1270L305 1282L332 1535L318 1553H45L28 1535Z':'M1020 1274L1004 1260L739 1270L719 1282L692 1535L706 1553H979L996 1535Z'}"/></clipPath><g transform="translate(-39 -313.6) scale(.85)"><g clip-path="url(#chb${L?1:2})">${pic('bd_room',0,0,1024,1616)}</g></g></g>`},
  DIN=(items=[],live=0,done=[],extra='')=>{const t=BD.t,xs=mix9(Math.max(items.length,3),30,770).slice(0,items.length).map(x=>items.length<3?x+(3-items.length)*123:x);
   box7(800,1000,rm9+`<rect x="-4000" y="-4000" width="8800" height="8000" fill="#f2a04e" opacity="${t*.1}"/>
    ${BD.away?pic('dy2',664-h9('dy2')/2,236,h9('dy2'),204)+(BD.who===2?say9(548,300):''):''}<svg x="-39" y="482" width="870.4" height="200" viewBox="0 936 1024 235.3">${pic('bd_room',0,0,1024,1616)}</svg>
    ${/* their arms lie on the table: speaking, or listening. One of them smiles when it's our turn, a different one each time, and the one with the glasses looks in towards the others: their heads never turn together (Sam, 2 January 2027) */DY.map(([im,,x],i)=>{if(BD.away&&i===2)return'';const k=im+(BD.who===i?'s':(BD.who===3||BD.who<0)&&i===(BD.n||0)%3?'j':''),w=h9(k);return`<ellipse cx="${x}" cy="522" rx="${w*.46}" ry="6" fill="#2a1408" opacity=".35"/>${i===2?`<g transform="translate(${2*x} 0) scale(-1 1)">`:''}${pic(k,x-w/2,524-204*META[k][1]/330,w,204)}${i===2?'</g>':''}${BD.who===i?say9(x+(i===2?-86:94),306):''}`}).join('')}
    <clipPath id="jg9"><path d="M30 893L63 876H128L124 938H206V994H220V1014H30V988L48 965Z"/></clipPath><g transform="translate(-39 -313.6) scale(.85)" pointer-events="none"><g clip-path="url(#jg9)">${pic('bd_room',0,0,1024,1616)}</g></g>
    <g pointer-events="none">${[292,505].map(x=>prop7(BD.cups===2?'tea_cup1':'gl1',x,BD.cups===2?552:562,BD.cups===2?50:84)).slice(0,BD.cups?2:0).join('')}${items.length?'':prop7('bk6_2',610,632,92)}</g>
    ${row9(items,xs,656,live?160:140,live,done)}
    ${extra||me9(N.sb+(BD.who===3?'s':''),100,594,468)+me9(myBack,694,592,880)+(BD.who===3?say9(236,662):'')+(BD.seat===1?tag7(100,872,n,34):'')}${BD.q&&vh<620?`<g pointer-events="none">${tag7(104,BD.q>1?506:706,n,34)}</g>`:''}`,BD.q&&vh<620?[14,178,772,BD.q>1?345:530]:[14,150,772,850])},
  speak=i=>{BD.q=0;BD.who=i;DIN()};
 async function beth(way){BD.seat=way;BD.who=-1;BD.cups=0;BD.t=0;BD.away=0;S.t=600;const play=way===1,K1='friend';
  const say=async(i,t,b)=>{speak(i);await okay(t,DY[i][1],b||'Go on')},ans=async(t,l=[],s='')=>{BD.q=0;BD.who=3;BD.n=(BD.n||0)+1;DIN(l);await okay(`${n}: “${t}”`,s,'Go on')},
   XB=i=>({K:K1,btn:1,sub:DY[i][1],lk:'I’d look it up',q:t=>t,no:t=>t,draw:(l,live,done)=>{BD.q=live?1:2;BD.who=i;DIN(l,live,done)}}),
   /* as my friend I choose between two true answers. Neither of them is wrong */
   chat=async(i,t,A1,l=[])=>{let r=A1[0];if(play){speak(i);BD.q=2;DIN();const q=await pickOne(t,DY[i][1],A1.map((x,j)=>['a'+j,x]));if(gone())return;r=A1[+String(q)[1]]||r}else{await say(i,t);if(gone())return}await ans(r,l)},
   /* a card. how: 'back' goes back on an answer, 'who' is asked who says so */
   cardB=async(i,id,how)=>{const[,g,Q,f,a,src,,m]=Q9(id),l=f[0]==='tap'?[f[1]]:f[0]==='ord'?f[1]:SEE9[id]||[];
    if(play){const x={...XB(i),see:l};BD.who=i;const r=await ask9(Q,f,a,src,x,gone);if(gone())return;if(r==='look'&&f[0]!=='book'){await say(i,'“That’s what the book is for.”');if(gone())return}await ans(a,l);if(gone())return}
    else{await say(i,Q);if(gone())return;
     if(f[0]==='book'){await ans('I don’t know that one. I’d look it up.');if(gone())return;BD.away=0;await say(2,'“Here. Take your time.”','Open the book');if(gone())return;A.page();await pages7('#8a4f6d',[{b:PH9(src),h:f[1],t:f[3]}],'Close the book');if(gone())return}
     else if(how==='back'){await ans(f[0]==='yn'?(f[1]?'No. No, wait.':'Yes. No, wait.'):'I think… No, wait. Let me start again.',l);if(gone())return}
     await ans(a,l);if(gone())return}
    if(how==='who'){await say(2,'“And who says so?”');if(gone())return;await ans(`It’s in Peninei Halacha, in the book on ${src.replace(/ [\d:]+$/,'')}. I’d have to look up the page.`);if(gone())return;await say(2,`“${src.split(' ').at(-1)}. I looked it up this morning.”`);if(gone())return}
    for(const x of fu9(Q9(id))){if(play){await ask9(x[0],x[1],x[2],x[3],{...XB(i),see:l},gone);if(gone())return}else{await say(i,`“${x[0].replace(/[“”]/g,'')}”`);if(gone())return}await ans(x[2],l);if(gone())return}},
   step=async(t,mins)=>{BD.t=t;S.t+=mins};
  /* which cards come up: those we practised first, and otherwise only what this player has been taught, or a page in the book */
  const pick=await kept(async()=>{const seen=mem9(),P=(g,k,not=[])=>{const a=FQ.filter(c=>g.includes(c[1])&&for9(c)&&!not.includes(c[0])&&!['plan','lower','tammuz'].includes(c[0])&&(seen.includes(c[0])||known9(c[6])||c[3][0]==='book')),r=c=>(seen.includes(c[0])?0:1)+Math.random()*.9;return a.map(c=>[r(c),c[0]]).sort((x,y)=>x[0]-y[0]).slice(0,k).map(x=>x[1])};
   const bk=shuffle(FQ.filter(c=>c[1]==='nig'&&c[3][0]==='book')).sort((a,b)=>seen.includes(b[0])-seen.includes(a[0]))[0][0],fr=P(['fri'],2),ni=P(['nig'],3,[bk]);return{fr,bk,ni,da:P(['day'],1),ou:P(['out'],1),ki:P(['kit'],2),br:P(['bra'],2),te:P(['tef'],2),ye:P(['yea'],2)}});if(gone())return;
  A.door();await say(0,'“Come in, come in. Sit wherever you like.”','Sit down');if(gone())return;
  BD.cups=1;A.pour();await say(1,'“There’s water, and there’ll be tea. This chair squeaks. It’s the chair, and not you.”');if(gone())return;
  await say(2,`“Good morning, ${n}. No two conversations in this room are alike. This one is yours.”`);if(gone())return;
  await chat(0,'“How has your week been?”',['Full. I cooked for six people on Friday.','Good. I had guests, and I slept on Sunday.']);if(gone())return;
  await say(1,'“Six! What did you give them?”');if(gone())return;await ans('Soup, chicken and a kugel. They took the kugel home.',['soup','chick']);if(gone())return;
  await chat(2,'“And where are you, most weeks, on Shabbat?”',[`At ${pal}’s table, or at mine. I walk to shul.`,`In shul, and then wherever there’s lunch. Often at ${pal}’s.`]);if(gone())return;
  await chat(0,'“What do you like best in shul?”',['Lecha Dodi, when everybody turns round to the door.','The end, when the children sing Adon Olam.'],['siddur']);if(gone())return;
  await step(.15,8);
  await say(1,'“You have six people coming on Friday night. Talk us through it, from the afternoon.”');if(gone())return;
  await say(2,'“We’ll ask the way you’d ask yourself: what do I do?”');if(gone())return;
  await cardB(1,'plan');if(gone())return;
  await cardB(0,pick.fr[0],'who');if(gone())return;if(pick.fr[1]){await cardB(2,pick.fr[1]);if(gone())return}
  BD.cups=2;A.pour();await step(.3,8);await say(1,'He pours the tea. “Milk is in the small jug. Now, they’re all at your table.”');if(gone())return;
  await cardB(1,pick.ni[0]);if(gone())return;
  /* two of them differ, and both are right */
  /* Sam, 1 January 2027: "They should only argue about things that are a genuine machloket acharonim. My choice is whether you hold your fingers to the candle before the bracha because it's a Birkat nehenin or after because it's shevach".
     Before: Mishnah Berurah 296:31, "ורואה בצפרנים ומברך". After: Kitzur Shulchan Aruch 96:9, "שלאחר בורא מאורי האש מסתכלין בצפרנים".
     Rav Moshe: Igrot Moshe, Orach Chaim 5:9:9. Sam, the same day: "Rav Moshe also speaks about the two ways to do the candles with the fingers" */
  await say(0,'“At Havdalah, when do you hold your fingers to the flame? Before the bracha, or after it?”');if(gone())return;await ans('After it. I learnt it that way at the table.');if(gone())return;
  await say(0,'“We did it before, in my father’s house. First I see by its light, and then I make the bracha. That’s how the Mishnah Berurah has it.”');if(gone())return;
  await say(2,'“And we did it after. First the bracha, and then I use the light. That’s how the Kitzur has it.”');if(gone())return;
  await say(0,'“He and I have been doing Havdalah together for ten years, and we still don’t agree.”');if(gone())return;await say(1,'“Rav Moshe Feinstein writes about both ways. Keep to your table’s.”');if(gone())return;
  await cardB(0,pick.ni[1],'back');if(gone())return;
  await cardB(2,pick.bk);if(gone())return;
  await step(.45,9);if(pick.ni[2]){await cardB(1,pick.ni[2]);if(gone())return}
  await cardB(2,pick.da[0]);if(gone())return;await cardB(1,pick.ou[0]);if(gone())return;
  /* a question of my friend's own, and a real answer */
  await ans('May I ask something? After supper there’s soup left, and we won’t eat it until Sunday. May I put it back in the fridge?',['soup']);if(gone())return;
  BD.away=1;A.page();await say(2,'He gets up and looks along the shelf. “Shabbat, chapter twenty-two. Here.”');if(gone())return;
  await say(2,'“Yes. We don’t work on Shabbat to get ready for the week. But what you always do after a meal, with no trouble, you may do.”');if(gone())return;BD.away=0;
  await say(0,'“I run a little water over the plates too, so that nothing sticks.”');if(gone())return;
  await step(.6,9);await say(0,'“Now your kitchen. I like kitchens.”');if(gone())return;
  for(const id of pick.ki){await cardB(0,id);if(gone())return}
  await say(1,'He moves a plate to the middle of the table. “Have something. What do you say first?”');if(gone())return;
  for(const id of pick.br){await cardB(1,id);if(gone())return}
  await step(.75,9);for(const[i,id]of pick.te.entries()){await cardB(i?1:2,id,i?'':'back');if(gone())return}
  await say(2,'“And the year. Shavuot is behind us. What comes next?”');if(gone())return;
  await ans('The fast of 17 Tammuz. And then the Three Weeks, until Tisha B’Av.');if(gone())return;
  for(const[i,id]of pick.ye.entries()){await cardB(i?0:2,id);if(gone())return}
  await step(.9,8);await chat(1,'“One last thing, because I’m curious. Is there a mitzvah that you love?”',['Leaving the corner of the field for somebody who’s hungry. That’s how Ruth had bread.','Havdalah. I like to hold the candle.']);if(gone())return;
  await say(1,'“I planted a lemon tree when I was your age. The neighbours have picked from it for forty years.”');if(gone())return;
  await say(0,'He laughs. “He brings them to us as well. There’s a bag by the door, so take some.”');if(gone())return;
  await step(1,8);await say(1,`“Mazal tov, ${n}!”`,'Mazal tov!');if(gone())return;
  await say(2,`“We’ll schedule ${N.due}, and phone you with the date${W?'':'s'}.”`);if(gone())return;await ans('Thank you. Thank you, all three of you.');if(gone())return;o.way+=play?'1':'2'}
 /* who do I play? I tap the one I want */
 const choose=async c=>{BD.q=0;BD.seat=0;BD.who=-1;BD.cups=0;BD.t=0;
  const st=(g,im,x,l,nm)=>thing7(g,nm,x<400?14:520,600,266,395,(x<400?me9(im,x,594,468):me9(im,x,592,880))+tag7(x<400?150:650,940,l,31));
  DIN([],0,[],`<g>${st('as',N.sb,100,'Answer as '+n,'Answer as '+n)}${st('by',myBack,694,'Sit beside '+n,'Sit beside '+n)}</g>`);let q;while(!['as','by'].includes(q=await pickOne(c,'Tap one of us.',[])))if(gone())return;return q==='as'?1:2};

 (async()=>{let q;
  if(only){await pickUp(K,'We stopped with cards on the table.',0,2);if(gone())return;S.t=1170;await next(()=>KB(bk9(0),talkBox));if(gone())return;
   await okay(`${n}: “Sit, sit. I’ve written more cards.”`,'The questions are our own.','Pull up a chair');if(gone())return;
   KB(bk9(0),talkBox);q=await pickOne('What shall we talk about?','',SB9.map(x=>[x[0],x[1]]));if(gone())return;
   await practise(SB9.some(x=>x[0]===q)?q:'sha','That’s enough for tonight');if(gone())return;
   return yearEnd('Cards at '+n+'’s table',[o.cards.length?`We talked about ${[...new Set(Object.keys(GT9).filter(g=>o.cards.some(id=>Q9(id)[1]===g)).map(g=>GT9[g]))].join(', ').replace(/, ([^,]*)$/,' and $1')}.`:'We drank tea.',`There are more cards in the box.`],'More cards',again)}
  await pickUp(K,`I stopped in the middle, with ${n}.`,0,2);if(gone())return;
  /* ---- 1. on the way home from the shop ---- */
  S.t=600;const bagels=(x,y)=>`<g pointer-events="none"><path d="M${x-34} ${y}L${x-38} ${y-78}H${x+38}L${x+34} ${y}Z" fill="#d9b57c" ${INK7s}/><path d="M${x-38} ${y-78}l9 -9l10 9l10 -9l10 9l10 -9l10 9l9 -9l8 9" fill="#d9b57c" ${INK7s}/>${pic('bagel',x-18,y-56,36,29)}</g>`,
   street=()=>box7(1190,898,`<g pointer-events="none"><g transform="scale(-1 1)">${street7()}</g><g transform="translate(2380 0) scale(-1 1)">${street7()}</g></g>`+street7()+whoAt('street',N.f,520,852)+me(642,856,tallAt('street',W?'w_stand':'m_stand',642,856,1))+`<g transform="translate(582 860) scale(.62)">${bagels(0,0)}</g>`,[420,500,330,370]);
  await next(street);if(gone())return;
  await okay(`Sunday morning. ${n} and I are walking home with bagels.`,'','Walk on');if(gone())return;
  await okay(`${n}: “We read the book of Ruth last week. I’ve read it again since.”`,'','“I like it too.”');if(gone())return;
  await until(K,`${n}: “There’s something I’d like to tell you. I’m converting to Judaism.”`,'What do I say?',shuffle([['ty','“Thank you for telling me.”'],['why','“Why?”'],['who',`“Does ${pal} know?”`],['long','“How long will it take?”']].slice(0,vh<620?3:4)),'ty',{why:`I don’t ask why. If ${n} wants to tell me, ${N.he} will.`,who:`Who knows is for ${n} to decide. I don’t ask about it, and I don’t tell anybody.`,long:`It isn’t for me to ask. ${n} tells me what ${N.he} wants to.`});if(gone())return;
  await okay(`${n}: “I’m telling people myself, one at a time.”`,'','“They’ll hear it from you.”');if(gone())return;
  await okay(`${n}: “On Friday I’m having six people for Shabbat. My first time! And later I’ll be talking to the Beth Din.”`,'','“What can I do?”');if(gone())return;
  await okay(`${n}: “I’ve written some questions on cards. Would you practise with me? And would you come along?”`,'','“I’d like to. Both.”');if(gone())return;
  await okay(`${n}: “Then these are yours.”`,'Two of the bagels.','Walk home');if(gone())return;
  /* ---- 2. at home, what I look up first ---- */
  S.t=690;const mine=()=>box7(900,1342,`<image href="${IMG.ml_home}" x="900" width="900" height="1342" transform="translate(1799 0) scale(-1 1) translate(-900 0)"/><image href="${IMG.ml_home}" width="900" height="1342" transform="scale(-1 1)"/><image href="${IMG.ml_home}" width="900" height="1342"/><rect x="-900" y="-900" width="2700" height="902" fill="#fbf3df"/><rect x="-3000" y="1340" width="6900" height="4000" fill="#7d5632"/>`+thing7('phone','My phone',90,930,220,200,prop7('phone',200,1110,126))+thing7('book','My book',350,900,220,230,prop7('bk6_0',460,1110,150))+thing7('bagel','The bagels',610,930,220,200,prop7('bagel',720,1110,113)),[40,620,820,600]);
  await next(mine);if(gone())return;
  await tap7(K,'At home I look up how we treat somebody who has converted.','',['book'],{phone:'I don’t write to anybody about it. I look in my book.',bagel:'The bagel can wait a few minutes.'});if(gone())return;A.page();
  await pages7('#8a4f6d',[{b:'Peninei Halacha, on converts 1:1',h:'To love',t:'<p>“<b>You shall love the ger</b>, for you were gerim in the land of Egypt.” <small>Devarim 10:19</small></p><p>A ger is somebody who has converted. I love every Jew, and for a ger the Torah says it again.</p><p>I do it with words, and with what I do.</p>'},
   {b:'Peninei Halacha, on converts 1:2',h:'Not to hurt with words',t:'<p>“When a ger lives with you in your land, <b>do not hurt him</b>.” <small>Vayikra 19:33</small></p><p>I don’t remind him of what he used to do or eat. When he comes to learn Torah, I don’t say: “You?” <small>Bava Metzia 58b</small></p>'},
   {b:'What I take from it',h:'Around a table',t:`<p>I don’t ask somebody about it, and I don’t tell others.</p><p>If somebody else begins to ask, <b>I change the subject</b>.</p>`}],'Close my book');if(gone())return;
  /* ---- 3. the cards: an evening, and another if we like ---- */
  const evening=async(t,c,s,sub,last)=>{S.t=t;await next(()=>KB(bk9(0),talkBox));if(gone())return;await okay(c,s,'Pull up a chair');if(gone())return;await practise(sub,last)};
  await evening(1170,`Wednesday evening, at ${n}’s table. “The questions are our own. I don’t know what the Beth Din will ask.”`,'','sha','That’s enough for tonight');if(gone())return;
  KB(bk9(0),talkBox);q=await pickOne(`${n}: “Will you come again next week? We haven’t done the kitchen.”`,'',[['yes','“I’ll come.”',1],['no','“I think we’ve practised enough.”']]);if(gone())return;
  if(q!=='no'){await evening(1170,`The next week. “Six people came, and the kugel was hot.”`,`${n} has put out the cards about the kitchen.`,'kit','That’s enough for tonight');if(gone())return;
   KB(bk9(0),talkBox);q=await pickOne(`${n}: “One more evening? Shul, and the year.”`,'',[['yes','“I’ll come.”',1],['no','“I think we’ve practised enough.”']]);if(gone())return;
   if(q!=='no'){await evening(1170,`Our last evening with the cards. “I’ve put the year in order, on the floor.”`,`${n} has picked it all up again.`,'yea','That’s enough for tonight');if(gone())return}}
  /* ---- 4. the Beth Din ---- */
  S.t=590;await next(()=>{});if(gone())return;let way=await choose('The morning at the Beth Din. Three dayanim are at the table, and there are two chairs for us.');if(gone())return;
  for(;;){await beth(way);if(gone())return;if(o.way.length>1)break;BD.who=-1;BD.q=0;DIN();
   q=await pickOne('Shall I go through the morning once more, from the other chair?','',[['go',S.tale?'Go on with the story':'Go on',1],['other',way===1?`Sit beside ${n}`:`Answer as ${n}`]]);if(gone())return;if(q!=='other')break;way=3-way;await next(()=>DIN());if(gone())return}
  /* ---- 5. the date, and one line to say that it has happened ---- */
  S.t=1020;const DD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'],diary=on=>box7(800,920,`<rect x="-2000" y="-2000" width="4800" height="5000" fill="#c49a68"/>${[120,330,560,800].map(y=>`<path d="M-2000 ${y}H2800" stroke="#9c7443" stroke-width="3" opacity=".5"/>`).join('')}<path d="M52 196H748V738H52Z" fill="#8a4f6d" ${INK7}/><path d="M66 184H734V720H66Z" fill="#fffdf6" ${INK7}/>${[0,1,2].map(i=>`<ellipse cx="${200+i*200}" cy="184" rx="11" ry="20" fill="none" stroke="#55505a" stroke-width="7"/>`).join('')}`+DD.map((d,i)=>{const x=80+i%3*214,y=222+(i/3|0)*244,inn=`<path d="M${x} ${y}h206v232h-206z" fill="${on&&i===2?'#f2dfe9':'#fff'}" ${INK7s}/><text x="${x+103}" y="${y+46}" text-anchor="middle" font-size="31" font-weight="700" fill="#2a1c22">${d}</text>${on&&i===2?`<text x="${x+103}" y="${y+136}" text-anchor="middle" font-size="50" font-weight="700" fill="#8a4f6d">${n}</text><text x="${x+103}" y="${y+186}" text-anchor="middle" font-size="34" fill="#8a4f6d">9:00</text>`:''}`;return on?inn:thing7('d'+i,d,x,y,206,232,inn)}).join(''),[46,150,708,600]);
  await next(()=>diary());if(gone())return;
  await tap7(K,W?`${n} phones. “They’ve given me a date for the mikveh. Tuesday at nine.”`:`${n} phones. “They’ve given me dates for the bris and the mikveh. The first is Tuesday at nine.”`,'I write it in my diary.',['d2'],{x:`${n} said Tuesday.`});if(gone())return;A.page();diary(1);
  await okOn('It’s in my diary.','','My diary',[66,184,668,536]);if(gone())return;
  await okay(`${W?'The mikveh has happened':'The bris and the mikveh have happened'}. ${n}’s Hebrew name is ${N.full}.`,'','Mazal tov!');if(gone())return;
  /* ---- 6. Shabbat, and a Kiddush ---- */
  await kid9();if(gone())return;
  const lines=[`${n} told me ${N.him}self, and nobody heard it from me.`,o.cards.length?`We practised at ${N.his} table.`:'',o.way.includes('1')&&o.way.includes('2')?`At the Beth Din I sat beside ${n}, and I answered as ${n}.`:o.way==='1'?`At the Beth Din I answered as ${n}.`:`At the Beth Din I sat beside ${n}.`,`At the Kiddush I changed the subject.`].filter(Boolean);
  yearEnd(`Mazal tov, ${n}`,lines,o.way.length>1?'Play it again':`Again, ${o.way==='1'?'beside '+n:'as '+n}`,again)})();

 async function kid9(){const kd={cake:0,her:0,juice:0,talk:0,man:0,card:0,seen:{}},T=(g,x,y,w,h,l)=>TP(g,x,y,w,h,l);S.t=695;let q,c='',s='';
  const them=(k,x,y,H)=>{const[w,h]=META[k];return`<ellipse cx="${x}" cy="${y}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>`+pic(k,x-H*w/h/2,y-H,H*w/h,H)},
   hall=(x,rab='rb_cup')=>{easel(1300,1264,496,`<g transform="scale(1 -1)">${pic('kiddush',0,-2,1300,1264)}</g><svg data-near="1" x="0" y="1262" width="1300" height="600" viewBox="480 1100 400 160" preserveAspectRatio="none"><image href="${IMG.kiddush}" width="1300" height="1264"/></svg>`+pic('kiddush',0,0,1300,1264)+[['fm2',488,948],[rab,612,940],['fw1',742,944],[N.sh,548,1046],[shabMe(),690,1052],[W?'noa1':'ez2',812,1034]].map(([k,x,y])=>them(k,x,y,tallAt('kiddush',k,x,y,1))).join('')
     +`<g transform="translate(408 872)"><path d="M-66 0L-58 -74H58L66 0Z" fill="#fff" ${INK7s}/><text y="-44" text-anchor="middle" font-size="20" font-weight="700" fill="#8a4f6d">Thank you</text><text y="-18" text-anchor="middle" font-size="20" fill="#2a1c22">from ${n}</text></g>`+x);
    shulFit=()=>{sides();const sv=$('#shul svg'),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,b=p&&p.height?p.top-6:vh-90,cc=$('#cap').getBoundingClientRect(),t=cc.height&&$('#cap').innerText?cc.bottom:62,z=vw>vh?b/1264:Math.max(vw/712,(b-60)/1264);sv.style.cssText=`width:${1300*z}px;height:${1264*z}px;left:${1300*z<vw?(vw-1300*z)/2:Math.min(0,Math.max(vw-1300*z,vw/2-496*z))}px;top:${Math.max(b-1264*z,t+8-640*z)}px`};Z=[1];shulFit()},
   room=(r,all)=>hall(T('man',440,660,102,112,'A man in a grey suit')+T('rab',562,660,102,112,'The Rabbi')+T('wom',692,660,102,112,'A woman from shul')+T('fri',498,784,102,250,n)+T('pal',750,784,102,250,pal)+T('her',206,892,104,102,'The herring')+T('cake',250,786,102,102,'The almond cake')+T('juice',140,786,102,104,'My grape juice')+T('card',358,784,104,104,'The card on the table'),r);
  await next(()=>{});if(gone())return;
  /* Painter's table, and what the card on it says */
  await byHand({W:1024,H:1536,full:1,box:[0,0,1024,1536],say:`Shabbat, after davening. There’s a Kiddush today.`,back:()=>pic('kid_sp',0,0,1024,1536)+`<g transform="rotate(-2 512 1110)" pointer-events="none" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="600"><text x="520" y="1095" font-size="40" fill="#8a4f6d">Thank you</text><text x="520" y="1150" font-size="40" fill="#3a2417">from ${n}</text></g>`,things:()=>[{k:'card',x:332,y:1010,w:345,h:200,name:`A card on the table: Thank you, from ${n}`,tap:ui=>{A.page();ui.done(1)}}]});if(gone())return;hall('');
  await okay('The Rabbi: “Savri!”','Kiddush by day is a few verses, and the bracha on the wine.','Amen');if(gone())return;A.good(2);hall('','rb_show');
  await okay(`The Rabbi: “Today’s Kiddush is from ${n}.” Everybody: “Mazal tov!”`,'','Mazal tov!');if(gone())return;
  await okay(`${n}: “Thank you for every table that had a chair for me.”`,'','Shabbat shalom');if(gone())return;
  const PL={rab:['The Rabbi: “The Gemara counts it. Thirty-six times the Torah tells us how to treat a ger.”','The Rabbi: “Have you tasted the almond cake? I’m on my second piece.”'],wom:[`“In my first week here, ${n} showed me where the siddurim are.”`,'“My son sang Adon Olam today. He stood on a chair.”'],pal:[`${pal}: “I was one of the six. The kugel was hot, and we sang until eleven.”`,`${pal}: “I’ve asked ${n} for next Friday already.”`],fri:[`${n}: “I kept one of the cards. It’s the one about the plata.”`,`${n}: “I chose the almond cake. Have some.”`]};
  for(;;){room('rb_show');q=await pickOne(c,s,kd.cake?[['go','Walk home',1]]:[]);if(gone())return;c=s='';
   if(q==='card'){kd.card=1;A.page();c=`The card says: “Thank you, everybody, from ${n}.”`}
   else if(PL[q]){const i=kd.seen[q]||0;c=PL[q][i%2];kd.seen[q]=i+1;if(q==='rab'&&!i)s='Bava Metzia 59b';}
   else if(q==='man'){if(kd.man){c='“I’ve asked for the recipe.”';continue}await ask();if(gone())return}
   else if(q==='go'){if(!kd.man){await ask();if(gone())return;c=s='';room('rb_show')}cap('');await sayIt('hamichyah');if(gone())return;if(kd.her){await sayIt('nefashot');if(gone())return}break}
   else if(q==='cake'){if(kd.cake){c='I’ve had some already, and the bracha covers this too.';continue}cap('');await sayIt('mezonot');if(gone())return;kd.cake=1;A.good(2);c='A good piece of almond cake. Kiddush counts for me now.';s=PH9('Shabbat 6:10')}
   else if(!kd.cake){A.no();helped(K);wrongCap();c='Kiddush comes with something of a meal: first some cake.';s=PH9('Shabbat 6:10')}
   else if(q==='juice'){if(kd.juice){c='My cup is empty.';continue}await okay('I’ve talked since Kiddush, so my cup needs its own bracha.',PH9('Shabbat 6:7'),'Say Hagafen');if(gone())return;cap('');await sayIt('hagafen');if(gone())return;sipIt();kd.juice=1}
   else if(q==='her'){if(kd.her){c='One piece of herring is enough for me.';continue}cap('');await sayIt('shehakol');if(gone())return;kd.her=1;A.good(2)}}
  /* somebody begins on my friend's background */
  async function ask(){kd.man=1;let cc=`A man in a grey suit: “Mazal tov, ${n}! So what were you before? And what do your parents say?”`,ss='What do I do? I tap it.';
   for(;;){room('rb_show');const a=await pickOne(cc,ss,[]);if(gone())return;ss='';if(a==='cake'){A.good(3);break}
    A.no();helped(K);wrongCap();cc=a==='fri'?`I don’t wait for ${n} to answer. I change the subject.`:a==='man'?'I don’t put him to shame in front of everyone. I change the subject.':a==='rab'||a==='pal'||a==='wom'?'This one I can do myself. I change the subject.':a==='card'?'That brings us back to it. I talk about something else.':a==='her'||a==='juice'?'Something is nearer, and it’s what everybody is talking about.':'I change the subject.'}
   await okay(`I hold out a plate. “Have you tried the almond cake? ${n} chose it.”`,'','Pass him a fork');if(gone())return;
   await okay('“Almonds! I have an almond tree.” He tells us all about it.','“Do not hurt him.” Vayikra 19:33','Go on');if(gone())return}}
}
/* the bank as the test reads it: nothing in the game uses this */
function bank9(w){return{q:FQ.flatMap(c=>[[c[2],c[3],c[0]],...fu9(c).map(x=>[x[0],x[1],c[0]+'+'])]),names:Object.fromEntries(FQ.flatMap(c=>[c[3],...fu9(c).map(x=>x[1])]).flatMap(h=>h[0]==='tap'?[h[1],...Object.keys(h[2])]:h[0]==='ord'?h[1]:[]).map(k=>[name9(k),k])),ids:FQ.filter(c=>!c[7]||!c[7].only||c[7].only===w).map(c=>[c[0],c[1]])}}
