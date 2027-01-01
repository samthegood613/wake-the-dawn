/* ===== ELUL: the shofar, saying sorry, Selichot, the sea and the Ten Days =====
   Played with the hand: each step is a thing I touch or carry (by-hand.js), and the words I choose are only the ones I say to somebody.
   The bedside clock and lamp, the open book and the bedroom are drawn in three-weeks.js (tw_...). Small things drawn here wait for a painter.
   Halachah: Peninei Halacha, Yamim Nora'im (book 15), each section read on ph.yhb.org.il/en/15-CC-SS and noted beside its rule as C:S.
   The verses are from Sefaria: Psalms 27:1, 24:1, 145:1, 84:5 and 65:3, Daniel 9:7, Micah 7:19. The translations are ours.
   The night of Selichot: the middle of the night in Cape Town in September is about a quarter to one, by the sun. That time is worked out, and not from the book.
   Sam, 31 December: kapparot is a chicken or money, as I choose. At Tashlich Rachel chooses. Left out: going back again and again to a Torah teacher (5:5) */
YEAR.elul={n:'Elul',s:'The shofar, asking forgiveness, Selichot and Tashlich',b:'Peninei Halacha',src:'Days of Awe 2, 3 and 5',c:'#5a4a7c',own:1,p:[],go:elulMonth};
MONTHS.push(['Elul','',['elul']]);
THUMB.elul=()=>`<img src="${IMG.shul3}" alt="" style="object-position:50% 58%;filter:brightness(.55) sepia(.3)"><svg viewBox="-60 -70 120 120"><circle r="52" fill="#fdf7e8cc"/><image href="${IMG.o_shofar}" x="-46" y="-25" width="92" height="50"/></svg>`;

/* ---- the drawings ---- */
const EL_GROUND={out:['#c9b28c','#bfa680','#d1bc98','#c4ad86','#ddcba8'],street:['#a39d97','#9a948f','#aca6a0','#a09a93','#c2bbb2']},
 el_he=(x,y,t,sz=40,c='#2a1c22')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" direction="rtl" font-family="Frank Ruhl Libre,serif" pointer-events="none">${t}</text>`,

 /* a painting whose ground is drawn on downwards from its last few lines, and on past its sides */
 el_land=(n,w,h)=>{const C=EL_GROUND[n],rows=[];let y=h+12;for(let r=0;y<h+1000;r++){const H=30+r*9,L=H*2.3,o=r%2?L*.5:0;for(let k=Math.floor((-w-o)/L);k*L+o<2*w;k++)rows.push(`<path d="M${(k*L+o).toFixed(1)} ${y}h${L.toFixed(1)}v${H}h${(-L).toFixed(1)}z" fill="${C[((k*7+r*5)%4+4)%4]}"/>`);y+=H}
  return tw_wide(pic(n,0,0,w,h),w)+`<g stroke="#3a241788" stroke-width="2" stroke-linejoin="round"><path d="M${-w} ${h-2}h${3*w}v14h${-3*w}z" fill="${C[4]}"/>${rows.join('')}</g>`},
 /* a note of money: plain, with only its number. x, y: its top corner */
 el_note=(n,x,y,w=150)=>`<g transform="translate(${x} ${y}) scale(${w/150})"><rect width="150" height="84" rx="9" fill="${{10:'#a9c79a',20:'#d9b08a',50:'#d99aa0',100:'#9ab6d9'}[n]}" ${TW_INK}/><circle cx="34" cy="42" r="19" fill="#ffffff66"/>${tw_words(94,56,'R'+n,40)}</g>`,
 /* my notebook, open on the table. rows: [name, what I did, how it stands] */
 el_book=rows=>`${tw_table(-320,2000,-600)}<ellipse cx="400" cy="676" rx="372" ry="18" fill="#3a2417" opacity=".3"/><g ${TW_INK}><path d="M24 78h752v590h-752z" fill="#3f6a7c"/><path d="M40 66h724v590h-724z" fill="#fbf4e2"/></g><path d="M96 66v590" stroke="#c9786a" stroke-width="4"/><text x="120" y="126" font-size="38" font-weight="700" fill="#33261a">Who have I hurt this year?</text>
  ${rows.map(([n,t,d],i)=>{const y=170+i*160;return`<path d="M104 ${y+140}h648" stroke="#a9b6c9" stroke-width="3"/><text x="120" y="${y+56}" font-size="44" font-weight="700" fill="#33261a">${n}</text><text x="120" y="${y+104}" font-size="28" fill="#4a3a2c">${t}</text>${d===1?`<path d="M676 ${y+38}l18 20l38 -46" stroke="#3f7a4a" stroke-width="11" fill="none" stroke-linecap="round"/>`:d?[0,1,2].map(j=>`<circle cx="${640+j*44}" cy="${y+38}" r="15" fill="${j<d/10?'#3f7a4a':'#fbf4e2'}" stroke="#3f7a4a" stroke-width="5"/>`).join(''):''}`}).join('')}`,
 /* my phone, drawn flat: people I can call. rows: [key, name, avatar] */
 el_phone=(rows,y=40)=>`<rect x="196" y="${y}" width="408" height="700" rx="48" fill="#1d1a24" ${TW_INK}/><rect x="212" y="${y+16}" width="376" height="668" rx="34" fill="#f7f3ea"/>${tw_words(400,y+84,'Contacts',36)}${rows.map(([k,n,a],i)=>`<path d="M232 ${y+120+i*150}h336" stroke="#1d214022" stroke-width="3"/>${a?`<clipPath id="elc${i}"><circle cx="288" cy="${y+193+i*150}" r="46"/></clipPath><image href="${IMG[a]}" x="240" y="${y+145+i*150}" width="96" height="96" clip-path="url(#elc${i})"/>`:`<circle cx="288" cy="${y+193+i*150}" r="46" fill="${k==='all'?'#7a8a4a':'#8c5a7a'}"/>${tw_words(288,y+207+i*150,n[0],42,'#fff')}`}<text x="358" y="${y+206+i*150}" font-size="36" font-weight="700" fill="#1d2140">${n}</text>`).join('')}`,
 /* a white hen in a crate with a soft floor. Its foot is at y */
 el_hen=(x,y,s=1,crate=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${crate?tw_shade(0,-2,112):''}${crate?`<path d="M-104 -36h208v34h-208z" fill="#c9a66b" ${TW_INK}/>`:''}<g ${TW_INK}><path d="M-70 -84q-34 -44 -22 -66q34 4 46 34q40 16 62 -14q2 -56 34 -56q30 2 28 40q0 50 -30 84q-24 22 -60 20q-44 -4 -58 -42z" fill="#fffdf6"/><path d="M36 -184q4 -18 14 -8q8 -14 16 0q12 -4 8 14z" fill="#c8453d"/><path d="M78 -152l22 8l-22 8z" fill="#e6a83a"/><path d="M66 -134q10 14 0 22q-10 -8 0 -22z" fill="#c8453d"/><path d="M-36 -82q30 26 62 -6" fill="none"/></g><circle cx="60" cy="-154" r="5" fill="#2a1c22"/>${crate?`<path d="M-104 -2v-60M104 -2v-60M-104 -36h208" ${TW_INK} fill="none"/>`:''}</g>`,
 /* a tzedakah box, its foot at y */
 el_box=(x,y)=>`${tw_shade(x,y-2,64)}<g ${TW_INK}><path d="M${x-58} ${y-112}h116v110h-116z" fill="#8fa6b8"/><path d="M${x-64} ${y-132}h128v22h-128z" fill="#a9bccb"/><path d="M${x-26} ${y-124}h52" stroke-width="7"/></g>${el_he(x,y-44,'צדקה',34)}`;

function elulMonth(){const my=++run,gone=()=>my!==run;(async()=>{const o={asked:{},visits:0,paid:0,peace:'',thandi:'',heard:1},W=S.who==='w',pal=W?'Noa':'Ezra',other=W?'Leah':'Ari',him=W?'her':'him',L=TW_INK,HE=(x,y,t,z,c)=>el_he(x,y,t,z,c);let q;
 const scene=(t,a)=>tw_scene(gone,t,a),
  pause=ms=>wait(rewinding()?0:ms),
  no=(ui,c,s='')=>{helped('elul');ui.say(c,s,1);return false},
  next=(t,fn)=>fastNext(gone,t,fn),
  ask=(c,sub,b,right,why)=>until('elul',c,sub,b,right,why),
  /* a thing: where its foot is, how wide and high my finger's place is, and its picture */
  thing=(k,x,foot,w,h,art,name,tap,more)=>({k,x:x-w/2,y:foot-h,w,h,art,name,tap,...more}),
  /* somebody in a room, as tall as the ruler says (sizes.js) */
  tallIn=(room,k,y)=>tallAt(room,k,0,y,1),
  man=(room,k,x,floor,flip,H=tallIn(room,k,floor))=>`<ellipse cx="${x}" cy="${floor}" rx="${H*.17}" ry="${H*.024}" fill="#0a0f2a55"/>${figW(k,x,floor,H,flip)}`,
  me=(room,x,floor,flip,k=S.who+'_stand')=>man(room,k,x,floor,flip),
  dim=(a,c='#0c1545')=>a?`<rect x="-3000" y="-3000" width="9000" height="9000" fill="${c}" opacity="${a}" pointer-events="none"/>`:'',
  /* in shul, with my siddur open in front of me. The book is 760 wide, from y 200 to 650 */
  inShul=(x='',d=.45,e=880)=>(d==='sea'?`<g transform="translate(-180 -330)">${tw_wide(pic('elul_shore',0,0,1024,1536),1024)}</g>`:d==='pond'?`<g transform="translate(-250 -60) scale(1.2)">${tw_deep('pond',1100,733,40)}</g>`:`<g opacity=".9">${pic('shul3',-112,-560,1024,1536)}</g><rect x="-900" y="-900" width="2600" height="3000" fill="#2b1a10" opacity="${d}"/><path d="M-900 640h2600v1200h-2600z" fill="#8a5c34" ${L}/>${tw_front(e)}`)+`${tw_siddur(200)}${x}`,
  BOOK={W:800,H:860,box:[20,210,760,640],bg:'#7a5533'},
  /* a verse on the right page. I read it a piece at a time, by touching it, and what it says comes up on the left page */
  verse=(t,a,V,src)=>{let i=0;const Y=k=>V.length>3?300+k*80:330+k*96;return(t===null?byHand:x=>scene(t,x))({...BOOK,...a,
   back:()=>inShul(V.map((v,k)=>HE(578,Y(k),v[0],V.length>3?38:42,k<i?'#2a1c22':'#8a7a68')).join('')+(i?`<foreignObject x="70" y="262" width="300" height="330"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:34px;line-height:1.25;color:#4a3a2c;text-align:center;font-weight:500"><i>${V[i-1][1]}</i><br>${V[i-1][2]}${i===V.length?`<br><span style="font-size:26px;opacity:.75">${src}</span>`:''}</div></foreignObject>`:''),a.dim),
   things:()=>i<V.length?[thing('v'+i,578,Y(i)+28,320,V.length>3?78:92,'',V[i][1],ui=>{A.tone([262,294,330,392][i],.45,.07,0,'triangle');i++;ui.say(a.say1||'');ui.draw()})]:[thing('turn',676,640,130,110,`<path d="M742 560q-26 50 -84 62q54 10 84 -2z" fill="#f3e2b8" ${L}/>`,a.turn||'Turn the page',ui=>{A.page();ui.done(1)})]})},
  /* the picture stays as it is behind my phone */
  hold=()=>{const e=$('#shul svg'),c=e.style.cssText;shulFit=()=>{e.style.cssText=c}},
  /* my phone rings on the table in my living room, and I pick it up */
  rings=async t=>{const a={W:ROOMS.living[1],H:800,box:[270,230,560,560],bg:'#3a2417',back:()=>tw_deep('living'+(t>1120?'_n':''),1200,800,60)+me('living',420,760),
    things:()=>[thing('phone',600,505,150,110,`<g transform="translate(600 462)">${tw_shade(2,26,40)}<g>${pic('phone',-27,-20,54,40)}<animateTransform attributeName="transform" type="rotate" values="-4;4;-4;4;0;0;0" dur="1.1s" repeatCount="indefinite"/></g><path d="M-62 -34q-16 22 -4 44M62 -40q18 22 8 48" fill="none" stroke="#ffc75e" stroke-width="6" stroke-linecap="round"/></g>`,'My phone, ringing',ui=>{A.tick();ui.done(1)})]};A.buzz();const v=await scene(t,a);hold();return v};

 /* ======== 1. The first morning of Elul (2:1): four blasts at the end of Shacharit, tekiah, shevarim, teruah, tekiah. A custom, and not an obligation; someone who
    didn't hear it needn't go looking. I listen to each, and touch in my siddur the one I heard ======== */
 S.L=S.Ls=1;NO=0;
 {const M={tek:[[0,150]],shev:[[0,42],[54,42],[108,42]],ter:[...Array(9)].map((_,i)=>[i*17,11])},NM={tek:'Tekiah',shev:'Shevarim',ter:'Teruah'},WHAT={tek:'That was one long sound.',shev:'That was three sounds, like sighs.',ter:'That was a run of short sounds.'},
   SEQ=['tek','shev','ter','tek'],Y={tek:330,shev:440,ter:550},bars=(k,x,y,c,z=1)=>M[k].map(([a,l])=>`<rect x="${x+a*z}" y="${y}" width="${l*z}" height="${22*z}" rx="${6*z}" fill="${c}"/>`).join('');
  let n=0,on1=0;
  const play=async ui=>{on1=1;ui.say('I stand still, and listen.');ui.draw();await pause(350);if(gone())return;if(!rewinding())sound1(SEQ[n]);await pause(endOf(SHO[SEQ[n]])*1000+500);if(gone()||!ui.ok)return;on1=2;ui.say('Which sound was that?');ui.draw()};
  q=await scene(450,{...BOOK,box:[20,210,760,820],say:'The first morning of Elul. At the end of Shacharit, somebody takes out a shofar.',sub:'We blow it on the weekday mornings of Elul. It’s a custom, and not an obligation.',start:ui=>ui.ok=1,
   back:()=>inShul(`${on1===1?[0,1,2].map(i=>`<circle cx="400" cy="130" r="20" fill="none" stroke="#ffc75e" stroke-width="7" opacity="0"><animate attributeName="r" values="20;200" dur="2.1s" begin="${i*.7}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="2.1s" begin="${i*.7}s" repeatCount="indefinite"/></circle>`).join(''):''}${Object.keys(M).map(k=>bars(k,500,Y[k]-34,'#3a2417')+tw_words(578,Y[k]+26,NM[k],28,'#6a5540',500)).join('')}
     ${HE(214,300,'לְדָוִד ה׳ אוֹרִי',34,'#8a7a68')}${SEQ.slice(0,n).map((k,i)=>bars(k,138,360+i*60,'#8a3f4a')).join('')}`,.45,1180),
   things:()=>n===4?[]:!on1?[thing('page',578,610,320,360,'','My siddur. I stay, and follow',ui=>{A.cloth();play(ui)}),thing('bag',290,1150,500,390,tw_shade(290,1142,230)+tw_foot('o_bag',290,1150,560),'My bag. I go to work',ui=>{o.heard=0;A.door();ui.done('go')})]
     :on1===2?Object.keys(M).map(k=>thing(k,578,Y[k]+44,320,104,'',NM[k],ui=>{if(k!==SEQ[n])return no(ui,WHAT[SEQ[n]]);A.tone(392,.2,.07,0,'triangle');n++;if(n<4)return play(ui);on1=3;A.good(3);ui.say('Four sounds, the Ashkenazi way. They’re there to wake us, and to turn us back.');ui.draw()})):[],
   bar:()=>n===4?['Turn the page',ui=>{A.page();ui.done(1)}]:null});if(gone())return}

 /* ======== 2. Psalm 27 (2:1): from Elul until Shemini Atzeret, after the shofar at the end of Shacharit, and at the end of Ma'ariv ======== */
 const siddurAt=o.heard?null:1170;
 {const P=[['תְּהִלָּה לְדָוִד','אֲרוֹמִמְךָ','Tehillah leDavid, aromimcha','That’s from Ashrei.'],['לְדָוִד מִזְמוֹר','לַה׳ הָאָרֶץ','LeDavid mizmor, Lashem ha’aretz','It begins “LeDavid” too, but it says the earth is Hashem’s.'],['לְדָוִד','ה׳ אוֹרִי','LeDavid, Hashem ori','']];let i=0;
  const a={...BOOK,say:`${o.heard?'':'I haven’t said Psalm 27 yet. '}From now until Shemini Atzeret we add it to Shacharit and Ma’ariv.`,sub:'It begins “LeDavid, Hashem ori”: Of David, Hashem is my light. I look for its page.',
   back:()=>inShul(HE(578,370,P[i][0],50)+HE(578,440,P[i][1],50)+[0,1,2].map(k=>`<path d="M446 ${490+k*36}h${264-k*30}M90 ${290+k*36}h250M90 ${420+k*36}h250" stroke="#6a5540" stroke-width="5" stroke-linecap="round" stroke-dasharray="${40-k*3} 12 ${28+k*4} 10" opacity=".45"/>`).join('')),
   things:()=>[thing('page',560,530,290,270,'',P[i][2],ui=>{if(i<2)return no(ui,P[i][3],'I look for “ori”, my light.');A.good(2);ui.done(1)}),thing('turn',140,640,160,90,`<path d="M58 560q26 50 84 62q-54 10 -84 -2z" fill="#f3e2b8" ${L}/>`,'Turn the page',ui=>{A.page();i=(i+1)%3;ui.say('');ui.draw()})]};
  await(siddurAt?scene(siddurAt,a):byHand(a));if(gone())return;
  await verse(null,{say:'I read its first verse, a piece at a time.',turn:'Close the siddur'},[['לְדָוִד ה׳ אוֹרִי וְיִשְׁעִי','LeDavid, Hashem ori veyish’i','Of David. Hashem is my light and my help.'],['מִמִּי אִירָא','mimi ira','Whom shall I fear?'],['ה׳ מָעוֹז־חַיַּי','Hashem ma’oz chayai','Hashem is the strength of my life.'],['מִמִּי אֶפְחָד','mimi efchad','Of whom shall I be afraid?']],'Tehillim 27:1');if(gone())return}

 /* ======== 3. Who have I hurt this year? (5:4 and 5:5) ======== */
 const PEOPLE=W?[['gran','Gran','fw0'],['sis','My sister','fw3'],['dad','Dad','fm0'],['cous','My cousin','fw2']]:[['chaz','The chazan','fm1'],['dad','Dad','fm0'],['josh','Josh','fm3'],['norm','Uncle Norman','fm2']],
  HEARD=W?['sis','cous']:['dad','josh'],nm=k=>PEOPLE.find(p=>p[0]===k)[1].replace('My','my'),
  WHO={mum:['My mom','I was short with her on the phone.'],pal:[pal,'I borrowed R200, and never paid it back.'],talk:[other,`I spoke badly of ${him} to ${nm(HEARD[0])} and ${nm(HEARD[1]).replace('my ','')}.`]},KEYS=['mum','pal','talk'],
  stands=k=>k==='pal'&&o.asked.pal&&o.peace!=='yes'?o.visits*10||1e-9:o.asked[k]?1:0,
  waiting=()=>KEYS.filter(k=>stands(k)!==1);

 /* ---- my mom: I go myself, or phone her (5:5: it is best to ask oneself), and I name what I did ---- */
 const MUM=[['any','“Mom, I’m sorry for anything I’ve done.”',0,'That doesn’t say what I did. I name it.'],['name','“I’m sorry I was short with you. Please forgive me.”'],['but','“Sorry, but you did phone at a bad time.”',0,'That’s about what she did. I’m asking about what I did.']],HERS='Of course I forgive you.';
 const goMum=async night=>{
  if(night){await ask('What do I say to my mom?','',shuffle(MUM).map(m=>[m[0],m[1]]),'name',{any:MUM[0][3],but:MUM[2][3]});if(gone())return;await okay(`Mom: “${HERS}”`,'','Good night, Mom')}
  else{const R=[['sis','My sister'],['mom','Mom','av_mom'],['all','Everyone']];
   await scene(1185,{W:800,H:800,box:[140,30,520,740],bg:'#b98552',say:'My mom lives across town.',back:()=>tw_table(-320,2000,-600)+`<ellipse cx="400" cy="742" rx="220" ry="14" fill="#3a2417" opacity=".35"/>`+el_phone(R),
    things:()=>R.map(([k,n],i)=>thing(k,400,302+i*150,370,140,'',n,ui=>{if(k==='sis')return no(ui,'It’s best to ask myself. Someone can go for me if I’m too ashamed, or if my mom would take it better from them.');if(k==='all')return no(ui,'Texting everyone “Sorry!” means little. I go to the people I hurt.');A.tick();ui.done(1)}))});if(gone())return;
   hold();cap('');await chatWith('Mom',['M','#b8674b','mom'],'Hello, my love. How are you?',[{th:'What do I write?',o:shuffle(MUM).map(m=>m[2]===0?[m[1].slice(1,-1),0,m[3]]:[m[1].slice(1,-1),HERS])}],'Put my phone down')}
  if(gone())return;o.asked.mum=1;A.good(3)};

 /* ---- where I meet the friend: at the door by day, or outside shul after Selichot. w: who has come with me ---- */
 const AT=(mood,w=[],night)=>{const P=w.map(k=>PEOPLE.find(p=>p[0]===k)[2]),out=()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="${night||!W?'#dbe6e4':'#efe3cb'}"/>`;
  const up=(room,x,px,f,pf,pk)=>[x,px,f,pf,tallIn(room,S.who+'_stand',f),tallIn(room,pk,pf)],pk=(W?'noa':'ez')+mood;
  if(night)return{W:1200,H:800,box:P.length?[180,190,620,600]:[430,370,370,420],bg:'#dbe6e4',at:up('out',540,690,775,775,pk),back:()=>out()+el_land('out',1200,800)+dim(.34)+P.map((k,i)=>man('out',k,240+i*95,750)).join('')+me('out',540,775)+man('out',pk,690,775)};
  if(W)return{W:900,H:1600,box:P.length?[10,480,880,970]:[130,480,700,960],bg:'#efe3cb',at:up('noadoor',330,620,1400,1300,pk),back:()=>out()+tw_deep('noadoor',900,1600,60)+man('noadoor',pk,620,1300)+P.map((k,i)=>man('noadoor',k,[70,850,205][i],[1385,1400,1350][i],i===1)).join('')+me('noadoor',330,1400)};
  return{W:1190,H:898,box:P.length?[200,350,580,550]:[440,490,350,410],bg:'#cfdfe7',at:up('street',540,690,880,880,pk),back:()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#cfdfe7"/>`+el_land('street',1190,898)+P.map((k,i)=>man('street',k,250+i*88,[850,838,862][i])).join('')+me('street',540,880)+man('street',pk,690,880)}},
  palAt=(a,tap,name)=>{const[,x,,f,,h]=a.at;return thing('pal',x,f,h*.42,h,'',name||pal,tap)};

 /* ---- the friend: the money first (5:4), then the words (5:5) ---- */
 const NOTES=[['a',100],['b',50],['c',50],['d',20],['e',20],['f',10],['g',100],['h',50]];
 const goPal=async night=>{
  if(!o.paid){const put=new Set(),sum=()=>NOTES.reduce((s,[k,n])=>s+(put.has(k)?n:0),0);
   await scene(night?null:1000,{W:800,H:800,box:[30,50,740,600],bg:'#b98552',say:`${night?'':'The next day. '}I owe ${pal} R200, and I put it in an envelope.`,sub:'What I owe is paid back before I ask to be forgiven.',back:()=>tw_table(-320,2000,-600)+`<ellipse cx="400" cy="644" rx="290" ry="14" fill="#3a2417" opacity=".3"/><path d="M120 376h560v262h-560z" fill="#f4ead2" ${L}/><path d="M120 376l280 -56l280 56" fill="#e6d8b8" ${L}/>`,
    front:()=>`<path d="M120 530l240 -54h80l240 54v108h-560z" fill="#f4ead2" ${L}/>${tw_words(400,600,'For '+pal,44,'#4a3a2c')}`,
    things:()=>NOTES.map(([k,n],i)=>{const g=put.has(k),j=[...put].indexOf(k),d=Math.min(130,430/put.size),x=g?134+j*d:56+i%4*176,y=g?392:60+(i/4|0)*112;return{k,x,y,w:g?Math.max(d,80):156,h:g?100:112,art:el_note(n,x,y+(g?4:14),150),name:`R${n}${g?', in the envelope':''}`,dot:0,tap:ui=>{g?put.delete(k):put.add(k);A.cloth();ui.say('');ui.draw()}}}),
    bar:()=>put.size?['Close the envelope',ui=>{const s=sum();if(s!==200)return no(ui,s<200?`That’s R${s}, and I owe R200.`:`That’s R${s}. I only owe R200.`);A.cloth();A.good(2);ui.done(1)}]:null});if(gone())return}
  let a=AT(night?2:1,[],night),env=1;const[mx,px,f,pf,h,ph]=a.at,ey=f-h*.47,es=h/400,E=(x,y)=>`<g transform="translate(${x} ${y}) scale(${es})"><path d="M-38 -24h76v48h-76z" fill="#f4ead2" ${L}/><path d="M-38 -24l38 26l38 -26" fill="none" ${L}/></g>`;
  if(!night)A.latch();
  await scene(night?null:1020,{...a,say:night?`${pal} is outside shul too.`:`${pal} opens the door. “Oh! Hello.”`,
   things:()=>env?[palAt(a,ui=>no(ui,'Money I owe is paid back first. Then I ask to be forgiven.'),`${pal}. I say sorry`),{...thing('env',mx+h*.17,ey+h*.09,h*.3,h*.18,E(mx+h*.17,ey),'The envelope with R200'),tap:0}]:[],
   places:k=>k==='env'?{hand:[px-ph*.2,pf-ph,ph*.4,ph,`Into ${pal}’s hand`]}:{},front:()=>env?'':E(px-ph*.14,pf-ph*.5),
   drop:(k,p,ui)=>{env=0;o.paid=1;A.cloth();ui.say('');ui.wait(900).then(()=>ui.done(1));return true}});if(gone())return;
  await ask(`R200, in ${pal}’s hand. Now what do I say?`,'',shuffle([['gen','“Sorry for anything I did.”'],['name','“I’m sorry I kept you waiting for your money, and never spoke about it.”']]),'name',{gen:`That doesn’t tell ${pal} what I’m sorry for. I name it.`});if(gone())return;
  await ask(`${pal}: “Thank you for the money. I’m not ready to say it’s all right. You kept telling me next week.”`,'',shuffle([['argue','“But I’ve paid you!”'],['again','“I understand. I’ll come again.”']]),'again',{argue:`The money is paid, but ${pal} is still hurt.`});if(gone())return;
  o.asked.pal=1;await comeBack(night)};

 /* ---- and if not yet: I come back with three people, up to three times. After the third I have done my part (5:5) ---- */
 const comeBack=async night=>{
  const set=new Set(o.with||[]),second=o.visits>0;
  await scene(1040,{W:1200,H:800,box:[150,110,830,685],bg:'#dbe6e4',say:second?'The next week. I ask three people to come with me again.':`A few days later. I go back to ${pal} with three people, and ask in front of them.`,sub:second?'':'Who comes with me?',
   back:()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#dbe6e4"/>`+el_land('out',1200,800)+me('out',205,770),
   things:()=>PEOPLE.map(([k,n,f],i)=>{const g=[...set].indexOf(k),x=g<0?620+i*100:300+g*96,y=g<0?770:755;return thing(k,x,y,g<0?100:96,290,man('out',f,x,y,g<0),n+(g<0?'':', with me'),ui=>{g<0?set.add(k):set.delete(k);A.step();ui.say('');ui.draw()})}),
   bar:()=>set.size?['We go together',ui=>{if(set.size!==3)return no(ui,set.size<3?'I ask three people to come with me.':'Three people come with me. One can stay.');A.step();ui.done(1)}]:null});if(gone())return;
  o.with=[...set];o.visits++;const yes=o.visits>1,a=AT(2,o.with),b=AT(yes?3:2,o.with);let said=0;A.latch();
  await scene(1070,{...a,back:()=>(said?b:a).back(),say:second?'The four of us are at the door again.':`The four of us are at ${pal}’s door.`,
   things:()=>said?[]:[palAt(a,ui=>{said=1;if(yes){o.peace='yes';A.good(5);ui.say(`I ask once more. ${pal}: “You came back. All right. I forgive you.”`)}else ui.say(`“I’m sorry I kept you waiting, and said nothing. Please forgive me.” ${pal}: “I’m still not there.”`,'I come like this up to three times. After that I’ve done my part, and I don’t have to do anything more.');ui.draw()},`${pal}. I ask again`)],
   bar:()=>said?[yes?'“Thank you.”':'“I’ll come again.”',ui=>ui.done(1)]:null});if(gone())return;
  if(!yes)o.peace='open'};

 /* ---- what I said about someone: I ask without saying what would hurt (5:5), and speak well of them to those who heard (5:4 and 5:5) ---- */
 const goTalk=async night=>{const oth=W?'leah_sh':'ari_sh';
  await scene(night?null:540,night?{W:1200,H:800,box:[430,370,370,420],bg:'#dbe6e4',say:`${other} doesn’t know what I said.`,back:()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#dbe6e4"/>`+el_land('out',1200,800)+dim(.34)+me('out',540,775)+man('out',oth,690,775),things:()=>[thing('other',690,775,130,285,'',other,ui=>{A.step();ui.done(1)})]}
   :{W:1024,H:1700,box:[310,1060,440,490],bg:'#6b452a',say:`${other} is in shul. ${W?'She':'He'} doesn’t know what I said.`,back:()=>pic('shul3',0,0,1024,1536)+shulFloor('shul3')+`${[0,1,2,3].map(i=>`<g transform="translate(0 ${1701+i*168+(i%2?0:168)}) scale(1 ${i%2?1:-1})">${pic('fl_shul3',0,0,1024,170)}</g>`).join('')}`+me('shul3',430,1518)+man('shul3',oth,630,1518),things:()=>[thing('other',630,1518,180,440,'',other,ui=>{A.step();ui.done(1)})]});if(gone())return;
  await ask(`What do I say to ${other}?`,'',shuffle([['all','I tell '+him+' exactly what I said, word for word'],['some','“I spoke about you in a way I shouldn’t have. Please forgive me.”'],['none','“Hello! How are you?”']]),'some',{all:`Hearing it would only hurt ${him}. When the details would cause pain, it’s better to leave them out.`,none:`Not knowing doesn’t undo it. I still ask ${him} to forgive me.`});if(gone())return;
  await okay(`${other}: “I don’t know what it was. Thank you for coming to me. I forgive you.”`,'','“Thank you.”');if(gone())return;
  const told=new Set();
  await scene(780,{W:1200,H:800,box:[60,90,980,710],bg:'#c98a5c',say:`At lunch. I go to the people who heard me speak badly of ${other}.`,sub:`I told ${nm(HEARD[0])} and ${nm(HEARD[1])}.`,back:()=>tw_deep('home2',1200,800,40)+me('home2',150,775),
   things:()=>PEOPLE.map(([k,n,f],i)=>thing(k,400+i*178,772,170,520,man('home2',f,400+i*178,772,1),n,ui=>{if(!HEARD.includes(k))return no(ui,`${n} didn’t hear it. I go to the people who did.`);if(told.has(k))return ui.say('');told.add(k);A.glug();ui.say(told.size===1?`I tell ${nm(k)} that I was wrong.`:`And I tell ${nm(k)} too, and say what’s good about ${other}.`);ui.draw()},{dot:told.has(k)?0:1})),
   bar:()=>told.size===2?['Sit down to lunch',ui=>ui.done(1)]:null});if(gone())return;
  A.good(3);o.asked.talk=1};

 for(let first=1;waiting().length;first=0){
  q=await scene(1180,{W:800,H:720,box:[10,50,780,640],bg:'#b98552',say:first?'That evening I sit down with a notebook. Who do I go to first?':'Back to my notebook. Who’s next?',sub:first?'Yom Kippur doesn’t make up for what I’ve done to a person, until I’ve made it right with them.':'',
   back:()=>el_book(KEYS.map(k=>[...WHO[k],stands(k)])),
   things:()=>waiting().map(k=>thing(k,400,170+KEYS.indexOf(k)*160+146,690,142,'',k==='pal'&&o.visits?`${pal}. I go back again`:WHO[k].join('. '),ui=>{A.page();ui.done(k)})),
   bar:()=>first?null:['Close the notebook',ui=>ui.done('shut')]});if(gone())return;
  if(q==='shut')break;
  if(q==='pal'&&o.asked.pal)await comeBack(0);else await{mum:goMum,pal:goPal,talk:goTalk}[q](0);if(gone())return}

 /* ======== 4. Someone asks me (5:5): not cruel; asking a few times to teach is allowed; no anger kept in my heart ======== */
 await rings(1200);if(gone())return;cap('');
 q=await chatWith('Thandi',['T','#4b6f8c','thandi'],'I was rude to you in front of everyone on Monday. Will you forgive me?',[{th:'What do I answer?',o:[['Of course. I forgive you.','Thank you.'],['Ask me again in a few days.','I will. I want you to see I mean it.'],['No. It’s too late for that.',0,'I shouldn’t be cruel and refuse. When we let go of what was done to us, Heaven lets go for us too.']]}],'Put my phone down');if(gone())return;
 o.thandi=String(q).startsWith('Of')?'yes':'later';
 if(o.thandi!=='yes'){await okay('I may ask her to come again, to help her take care. But I let go of the anger now, in my heart.','','Put the lamp out');if(gone())return}

 /* ======== 5. Selichot: which night (2:5), what time (2:6), standing (2:7), what is said (2:4) ======== */
 {const D=['Su','Mo','Tu','We','Th','Fr','Sa'],X=c=>26+c*107,Y=r=>146+r*330,moon=(x,y)=>`<path d="M${x+8} ${y-24}a24 24 0 1 0 14 38a20 20 0 0 1 -14 -38z" fill="#f6dc8c" stroke="#3a2417" stroke-width="2.500"/>`;
  await scene(1170,{W:800,H:820,box:[16,20,768,900],bg:'#8c7a9c',say:'Ashkenazim begin Selichot on a Saturday night, with at least four days of them before Rosh Hashanah.',sub:'Which night do we begin?',
   back:()=>`<path d="M-900 860h2600v1300h-2600z" fill="#a9743f" ${L}/><path d="M-900 860h2600v40h-2600z" fill="#c99a63" ${L}/>${tw_front(900,1)}<rect x="20" y="24" width="760" height="782" rx="10" fill="#fbf4e2" ${L}/><path d="M20 34q0 -10 10 -10h740q10 0 10 10v44h-760z" fill="#4a3f6b" ${L}/>${tw_words(400,64,'The end of Elul',36,'#fff6e2')}${D.map((d,c)=>tw_words(X(c)+53,124,d,30,'#6a5540')).join('')}${[0,1].map(r=>D.map((d,c)=>{const rh=r&&(c===4||c===5);return`<rect x="${X(c)+1}" y="${Y(r)}" width="105" height="324" rx="8" fill="${rh?'#e2b04a':c===6?'#cfc6e6':'#4a5580'}" stroke="#3a241788" stroke-width="2"/>${rh?tw_words(X(c)+53,Y(r)+176,'Rosh',27)+tw_words(X(c)+53,Y(r)+208,'Hash.',27):`<g transform="translate(${X(c)+44} ${Y(r)+200}) scale(1.7)">${moon(0,0)}</g>`}${tw_words(X(c)+53,Y(r)+46,r?c<4?26+c:c-3:19+c,34,rh||c===6?'#3a2f5a':'#dfe4f6')}`}).join('')).join('')}`,
   things:()=>[0,1].flatMap(r=>D.map((d,c)=>({k:`d${r}${c}`,x:X(c),y:Y(r),w:107,h:328,name:`${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][c]} night, ${r?'the week of Rosh Hashanah':'the week before'}`,dot:0,tap:ui=>{if(!r&&c===6)return ui.done(1);no(ui,!r?'Ashkenazim begin on a Saturday night.':c<4?'That leaves fewer than four days of Selichot before Rosh Hashanah.':'By then Rosh Hashanah has come.')}})))});if(gone())return;
  A.good(4)}
 /* the alarm. Any time after the middle of the night; the last part of the night is best; many say them before Shacharit, and after midnight is better when I can */
 const CLOCK=[400,690,128],LEAF=`<g transform="rotate(-1 590 250)"><rect x="452" y="118" width="276" height="250" rx="6" fill="#fbf4e2" ${L}/><path d="M452 118h276v58h-276z" fill="#4a3f6b" ${L}/>${tw_words(590,159,'Tonight',36,'#fff6e2')}${tw_words(590,234,'Selichot',40)}${tw_words(590,290,'Rosh Hashanah',29)}${tw_words(590,326,'is on Thursday',29)}</g>`,
  bedside=()=>`<g id="tw_bedside"/>${TW_GLOW}<rect x="-900" y="-900" width="2600" height="1500" fill="#e9dcc2"/>${tw_window(90,110,250,300)}${LEAF}${tw_table(520,1100,-150)}`,dark=l=>`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#101848" opacity="${l?.3:.58}" pointer-events="none"/>`;
 {const T=[1320,1380,0,60,120,180,240,300,360];let i=1;
  q=await scene(1320,{W:800,H:800,bg:'#e9dcc2',say:'Saturday night, and the first Selichot. I set my alarm.',sub:'We say them after midnight. The last part of the night is the best time, but I mustn’t be too tired for my day.',
   back:()=>bedside()+dark(1)+tw_lamp(655,640,1)+tw_clock(...CLOCK,T[i])+tw_words(400,758,tw_hour(T[i]),44,'#fff6e2'),
   things:()=>[thing('early',345,690,106,240,`<path d="M296 592q-34 -16 -28 24" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round"/><path d="M252 604l16 26l22 -18z" fill="#ffc75e"/>`,'The alarm clock, an hour earlier',ui=>{if(i){i--;A.tick();ui.say('');ui.draw()}}),
    thing('late',455,690,106,240,`<path d="M504 592q34 -16 28 24" fill="none" stroke="#ffc75e" stroke-width="9" stroke-linecap="round"/><path d="M548 604l-16 26l-22 -18z" fill="#ffc75e"/>`,'The alarm clock, an hour later',ui=>{if(i<8){i++;A.tick();ui.say('');ui.draw()}}),
    thing('lamp',655,610,130,210,'','My lamp. I switch it off and go to sleep',ui=>i<2?no(ui,'We don’t say Selichot before midnight.'):i===2?no(ui,'The middle of the night here is about a quarter to one. I set it later.'):ui.done(String(T[i])))]});if(gone())return;
  o.when=+q;A.tick()}
 /* I wake, and dress in the dark */
 const wake=o.when-(o.when===360?20:25);let bz=0;
 {const st={off:0,lamp:0};await scene(wake,{W:800,H:800,bg:'#e9dcc2',start:()=>{A.buzz();bz=setInterval(()=>{if(gone()||st.off)return clearInterval(bz);A.buzz()},1600)},
   back:()=>bedside()+dark(st.lamp)+tw_lamp(655,640,st.lamp)+(st.off?tw_clock(...CLOCK,wake):'')+tw_words(400,758,tw_hour(wake),44,'#fff6e2'),
   things:()=>!st.off?[thing('clock',400,690,220,320,tw_clock(...CLOCK,wake,1),'The alarm clock, ringing',ui=>{st.off=1;clearInterval(bz);A.tick();ui.say(o.when===360?'Many people say Selichot early, before Shacharit. After midnight is better, when I can manage it.':o.when<180?'After midnight is a good time for Selichot.':'The last part of the night, before dawn. The best time for Selichot.');ui.draw()})]:st.lamp?[]:[thing('lamp',655,610,130,210,'','My lamp. I switch it on',ui=>{st.lamp=1;A.tick();ui.draw();ui.wait(1500).then(()=>ui.done(1))})]});if(gone())return;
  const on1={c:0,s:0};await scene(null,{W:800,H:800,box:[60,190,740,610],bg:'#3a3f63',say:'I get dressed.',back:()=>tw_bed('_n')+me('bed',560,785,0,on1.c?undefined:S.who+'_pstand'),
   things:()=>[!on1.c&&thing('clothes',300,560,200,170,W?`<g transform="translate(300 480) scale(.8)"><path d="M-34 -96q34 22 68 0l30 24-18 46-14 -8 v40l56 104h-176l56 -104v-40l-14 8-18 -46z" fill="#2f5a8a" ${L}/></g>`:tw_shirt(300,476,.78,'#f4f0e6',0),'My clothes'),
     !on1.s&&thing('shoes',250,760,170,120,tw_shade(250,754,64)+tw_foot(W?'o_flats':'o_shoes',250,760,W?84:96),'My shoes')].filter(Boolean),
   places:()=>({me:[440,210,240,580,'Put it on']}),drop:(k,p,ui)=>{if(k==='shoes'&&!on1.c)return no(ui,'My clothes first.');on1[k[0]]=1;k==='shoes'?A.step():A.cloth();ui.say('');return true},
   bar:()=>on1.c&&on1.s?['Out into the street',ui=>{A.door();ui.done(1)}]:null});if(gone())return}
 /* the walk, a few steps at a time */
 const morning=o.when===360;
 {let n=0;const X=i=>300+i*130,foot=(x,y)=>`<g fill="#fff6d8" opacity=".85"><ellipse cx="${x-22}" cy="${y}" rx="17" ry="7"/><ellipse cx="${x+18}" cy="${y-14}" rx="17" ry="7"/></g>`;
  await scene(o.when,{W:1190,H:898,box:[220,300,560,600],bg:'#1a2450',back:()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#cfdfe7"/>${el_land('street',1190,898)}${morning?dim(.16,'#c8641e'):dim(.52)}${morning?'':[...Array(18)].map((_,i)=>`<circle cx="${(i*173)%1150+20}" cy="${(i*61)%250+20}" r="${2+i%2}" fill="#fff" opacity=".85"/>`).join('')}${me('street',X(n),862,0,S.who+(n===0||n===3?'_stand':n===1?'_a1':'_a4'))}`,
   things:()=>n<3?[thing('on',X(n+1),890,130,200,foot(X(n+1),862),'Walk on',ui=>{n++;A.step();ui.draw();if(n===3)ui.wait(700).then(()=>{A.door();ui.done(1)})})]:[]});if(gone())return}

 /* in shul. Ashrei, verses, the Thirteen Attributes with a minyan, and the confession (2:4, 2:7) */
 const sd=morning?.4:.6;
 await verse(S.t+10,{say:'We begin with Ashrei.',sub:'Ashkenazim stand for all of Selichot. Someone who finds it hard may sit.',dim:sd},[['אַשְׁרֵי יוֹשְׁבֵי','ashrei yoshvei','Happy are those who sit'],['בֵיתֶךָ','veitecha','in Your house.']],'Tehillim 84:5');if(gone())return;
 await verse(null,{say:'Then come verses like this one.',dim:sd},[['שֹׁמֵעַ תְּפִלָּה','shome’a tefillah','You who hear prayer,'],['עָדֶיךָ כָּל־בָּשָׂר','adecha kol basar','to You all people'],['יָבֹאוּ','yavo’u','come.']],'Tehillim 65:3');if(gone())return;
 await verse(null,{say:'And this one.',dim:sd},[['לְךָ ה׳ הַצְּדָקָה','lecha Hashem hatzedakah','What is right is Yours, Hashem,'],['וְלָנוּ','velanu','and ours'],['בֹּשֶׁת הַפָּנִים','boshet hapanim','is the shame on our faces.']],'Daniel 9:7');if(gone())return;
 await byHand({...BOOK,say:'With a minyan we say the Thirteen Attributes of Mercy, and then we confess.',sub:'With a person I’ve hurt I make peace first, and then I tell Hashem.',back:()=>inShul([0,1,2,3].map(k=>`<path d="M446 ${310+k*64}h${264-k*24}M90 ${310+k*64}h250" stroke="#6a5540" stroke-width="5" stroke-linecap="round" stroke-dasharray="${40-k*3} 12 ${28+k*4} 10" opacity=".5"/>`).join(''),sd),things:()=>[],bar:()=>['Daven',ui=>ui.done(1)]});if(gone())return;
 A.good(3);

 /* whoever I didn't get to is outside afterwards */
 {const F={mum:'fw1',pal:W?'noa2':'ez2',talk:W?'leah_sh':'ari_sh'};
  const seen=new Set();for(let first=1;;first=0){const L1=waiting().filter(k=>!seen.has(k));if(!L1.length)break;
   q=await scene(first?S.t+50:null,{W:1200,H:800,box:[250,190,620,600],bg:'#dbe6e4',say:first?'After Selichot, outside.':'',sub:first?L1.map(k=>k==='pal'&&o.asked.pal?`${pal}: I asked once with three people.`:`${WHO[k][0]}: ${WHO[k][1]}`).join(' '):'',
    back:()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#dbe6e4"/>`+el_land('out',1200,800)+dim(morning?.1:.34)+me('out',330,775),
    things:()=>L1.map((k,i)=>thing(k,490+i*140,770,140,290,man('out',F[k],490+i*140,770,k==='mum'),WHO[k][0],ui=>{A.step();ui.done(k)})),bar:()=>['Walk home',ui=>ui.done('home')]});if(gone())return;
   if(q==='home')break;seen.add(q);
   if(q==='pal'&&o.asked.pal)await comeBack(0);else await{mum:goMum,pal:goPal,talk:goTalk}[q](1);if(gone())return}}

 /* ======== 6. Tashlich, the first afternoon of Rosh Hashanah (3:15): a custom, at the sea, a river or another natural water, with Michah 7:19. Without one, at a well or a cistern.
    Most women didn't say it; those who wish to may. Sam: Rachel chooses ======== */
 q=await scene(990,{W:900,H:1600,box:[0,210,900,1330],bg:'#e9dcc2',say:'The first afternoon of Rosh Hashanah. Many people go to water, and say Tashlich.',sub:W?'Most women didn’t say it in the past. Those who wish to may.':'',back:()=>pic('map',0,0,900,1600)+`<rect x="-3" y="-3" width="906" height="1606" fill="none" ${L}/>`,
  things:()=>[['sea',150,420,290,230,'The sea'],['pond',400,630,230,160,'The pond in the park'],['tap',684,1440,270,210,'My house, with its tap']].map(([k,x,f,w,h,n])=>thing(k,x,f,w,h,'',n,ui=>{if(k==='tap')return no(ui,'That’s my house. The custom is to go to water outside, like a sea or a river.');A.step();ui.done(k)}))});if(gone())return;
 o.water=q;
 {const sea=q==='sea',P={W:1100,H:733,box:[345,140,560,590],f:715,r:'pond',x:620,ps:[[430,640],[830,640]]},bk=shabMe()+'_back';P.h=tallIn(P.r,bk,P.f);const who=W?['bw1','bw2']:['bm0','bm2'];let shook=0,read=0;
  const base=()=>`<rect x="-900" y="-900" width="3000" height="1300" fill="#f3d9a8"/>${tw_deep('pond',1100,733,40)}`+P.ps.map(([x,y],i)=>man(P.r,who[i],x,y)).join(''),
   pondside=()=>({W:P.W,H:P.H,box:P.box,bg:'#c98a5c',back:base,
    say:read?'Some people shake out their clothes, to show what they’re shaking off.':'I stand by the water.',
    things:()=>[!read&&!o.watched&&thing('book',P.x+P.h*.22,P.f-P.h*.36,P.h*.34,P.h*.26,'','My machzor. I say Tashlich',ui=>{A.page();ui.done('book')}),
      read&&thing('hem',P.x,P.f-P.h*.1,P.h*.6,P.h*.5,'','My pockets and my hem. I shake them out',ui=>{shook++;A.cloth();ui.say(shook===1?'':'');ui.draw();$$('#shul .dr animate').forEach(e=>e.beginElement&&e.beginElement())},{dot:shook>2?0:1})].filter(Boolean),
    front:()=>me(P.r,P.x,P.f,0,bk)+(read?'':tw_foot('o_siddur',P.x+P.h*.175,P.f-P.h*.4,P.h*.126))+(shook?`<g class="dr" pointer-events="none">${[...Array(16)].map((_,i)=>`<circle cx="${P.x-50+(i*37)%100}" cy="${P.f-P.h*.45+(i*29)%60}" r="${4+i%3}" fill="#6b5a7a" opacity="0"><animate attributeName="cy" to="${P.f-P.h*.9-(i*13)%60}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="cx" to="${P.x-170+(i*89)%340}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.8s" fill="freeze" begin="indefinite"/></circle>`).join('')}</g>`:''),
    bar:()=>['Walk home',ui=>{A.step();ui.done('home')}]}),
   /* the sea: I'm in the painting already, with my machzor open. Daniel is the man at the front, and Rachel the woman in green. The others are there to greet, or not */
   ME=W?{book:[567,868],hem:[493,1030]}:{book:[914,900],hem:[835,1030]},OTH=W?[['man',230,1160,'An older man','“Shanah tovah.” “Shanah tovah. Good to see you here.”'],['near',842,1060,'The man beside me','“Shanah tovah.” “A good year to you.”']]:[['near',493,1060,'The woman beside me','“Shanah tovah.” “A good year to you.”'],['far',350,900,'A woman further along','“Shanah tovah.” “Shanah tovah. Good to see you here.”']],
   seaside=()=>({W:1024,H:1536,box:[W?143:324,500,700,560],bg:'#8a6a58',back:()=>tw_wide(pic('elul_shore',0,0,1024,1536),1024),
    say:read?'Some people shake out their clothes, to show what they’re shaking off.':'I stand by the water.',
    things:()=>[!read&&!o.watched&&thing('book',ME.book[0],ME.book[1]+60,130,120,'','My machzor. I say Tashlich',ui=>{A.page();ui.done('book')}),
      read&&thing('hem',ME.hem[0],ME.hem[1]+70,190,140,'','My pockets and my hem. I shake them out',ui=>{shook++;A.cloth();ui.say('');ui.draw();$$('#shul .dr animate').forEach(e=>e.beginElement&&e.beginElement())},{dot:shook>2?0:1}),
      ...OTH.map(([k,x,f,n,t])=>thing(k,x,f,130,320,'',n,ui=>{A.tick();ui.say(t)},{dot:0}))].filter(Boolean),
    front:()=>shook?`<g class="dr" pointer-events="none">${[...Array(18)].map((_,i)=>`<circle cx="${ME.hem[0]-60+(i*37)%120}" cy="${ME.hem[1]+(i*29)%70}" r="${5+i%3}" fill="#f3e6cc" stroke="#3a2417" stroke-width="1.500" opacity="0"><animate attributeName="cy" to="${ME.hem[1]-150-(i*23)%120}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="cx" to="${ME.hem[0]+40+(i*53)%260}" dur="1.8s" fill="freeze" begin="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.8s" fill="freeze" begin="indefinite"/></circle>`).join('')}</g>`:'',
    bar:()=>['Walk home',ui=>{A.step();ui.done('home')}]}),shore=sea?seaside:pondside;
  q=await scene(1000,shore());if(gone())return;
  if(q==='book'){await(async()=>{const V=[['יָשׁוּב יְרַחֲמֵנוּ','yashuv yerachamenu','He will have compassion on us again,'],['יִכְבֹּשׁ עֲוֺנֹתֵינוּ','yichbosh avonoteinu','and tread down our wrongs.'],['וְתַשְׁלִיךְ בִּמְצֻלוֹת יָם','vetashlich bimtzulot yam','You will throw into the depths of the sea'],['כָּל־חַטֹּאותָם','kol chatotam','all their sins.']];await verse(null,{say:'I read it slowly.',turn:'Close the machzor',dim:o.water},V,'Michah 7:19')})();if(gone())return;read=1;o.say=1;
   await byHand(shore());if(gone())return;o.shook=shook}}

 /* ======== 7. The Ten Days: the Amidah's words (5:2). Ashkenazim do not repeat for the other changes ======== */
 {const TL={mel:['הַמֶּלֶךְ','HaMelech'],kel:['הָאֵל','HaEl']},tile=(k,x,y)=>`<rect x="${x-120}" y="${y-100}" width="240" height="96" rx="8" fill="#ffeeb0" ${L}/>${HE(x,y-50,TL[k][0],44)}${tw_words(x,y-18,TL[k][1],24,'#6a5540',500)}`,
   line=(gap,c='')=>HE(578,310,'בָּרוּךְ אַתָּה ה׳',40)+(gap?`<rect x="458" y="342" width="240" height="96" rx="8" fill="#fff8e0" stroke="#8a7a68" stroke-width="4" stroke-dasharray="12 9"/>`:'')+HE(578,500,'הַקָּדוֹשׁ',44)+tw_words(214,330,'The third bracha',28,'#6a5540')+tw_words(214,372,'of the Amidah',28,'#6a5540')+c;let put1=0;
  await scene(450,{...BOOK,say:'In the Ten Days of Repentance we call Hashem the holy King.',sub:'I put the word into the third bracha.',back:()=>inShul(line(!put1)+(put1?tile('mel',578,438):'')),
   things:()=>put1?[]:['kel','mel'].map((k,i)=>thing(k,230+i*340,810,250,130,tw_shade(230+i*340,806,110)+tile(k,230+i*340,806),TL[k][1])),places:()=>({gap:[440,330,280,120,'The third bracha']}),
   drop:(k,p,ui)=>{if(k==='kel')return no(ui,'“HaEl HaKadosh” is for the rest of the year. These days we say “HaMelech HaKadosh”, the holy King.');put1=1;A.page();A.good(3);ui.say('');return true},bar:()=>put1?['Daven',ui=>ui.done(1)]:null});if(gone())return;
  /* at once: about as long as a short greeting. Here I am given a little longer to read and tap. Too late, and the first three brachot go together: I go back to the beginning */
  let fin=0;
  q=await scene(470,{...BOOK,say:'A few days later I’m davening quickly, and the old words come out: “HaEl HaKadosh”.',sub:'If I put it right at once, I carry on.',back:()=>inShul(line(0,tile('kel',578,438))+`<rect x="100" y="452" width="230" height="20" rx="10" fill="#3a241733"/><rect x="100" y="452" height="20" rx="10" fill="#c8553d" width="230"><animate attributeName="width" from="230" to="0" dur="7s" begin="0s" fill="freeze"/></rect>`),
   start:ui=>{const sv=$('#shul svg');try{sv.setCurrentTime(0)}catch(e){}if(rewinding())return;setTimeout(()=>{if(fin||gone())return;fin=1;ui.done('late')},7200)},
   things:()=>[thing('mel',400,810,280,140,tw_shade(400,806,120)+tile('mel',400,806),'HaMelech',ui=>{if(fin)return;fin=1;ui.done('quick')})]});if(gone())return;
  const AM=[['av','אָבוֹת','Avot'],['gev','גְּבוּרוֹת','Gevurot'],['ked','קְדֻשַּׁת ה׳','Kedushat Hashem']],amidah=()=>AM.map((r,i)=>HE(578,308+i*106,r[1],44)+tw_words(578,342+i*106,r[2],25,'#6a5540',500)).join(''),am3=f=>AM.map((r,i)=>thing(r[0],578,356+i*106,320,104,'',r[2],ui=>f(r[0],ui)));
  if(q==='quick'){A.good(3);o.caught=1;await byHand({...BOOK,say:'“HaMelech HaKadosh.” I put it right straight away, and carry on.',back:()=>inShul(line(0,tile('mel',578,438))),things:()=>[],bar:()=>['Finish the Amidah',ui=>ui.done(1)]})}
  else{helped('elul');await byHand({...BOOK,start:ui=>ui.say('Too long has gone by. I go back.','Where do I begin again? The first three brachot go together.',1),back:()=>inShul(amidah()),things:()=>am3((k,ui)=>{if(k!=='av')return no(ui,'The first three brachot go together, so a mistake in one of them takes me back to the first.');A.page();ui.done(1)})})}if(gone())return;
  await scene(470,{...BOOK,box:[20,210,760,820],say:'Another day I finish, and I can’t remember which words I said.',sub:'Habit is strong. If I’m not sure, I take it that I said the old ones.',back:()=>inShul(amidah(),.45,1180),
   things:()=>[...am3((k,ui)=>{if(k!=='av')return no(ui,'I go back to the beginning of the Amidah.');A.page();ui.done(1)}),thing('bag',290,1150,500,390,tw_shade(290,1142,230)+tw_foot('o_bag',290,1150,560),'My bag. I go to work',ui=>no(ui,'I don’t go yet. If I’m not sure, I daven the Amidah again.'))]});if(gone())return;
  A.good(2)}
 if(o.thandi==='later'){await rings(1080);if(gone())return;cap('');
  await chatWith('Thandi',['T','#4b6f8c','thandi'],'I’ve thought about how I spoke to you. Will you forgive me?',[{th:'What do I answer?',o:[['Yes. I forgive you.','Thank you.']]}],'Put my phone down');if(gone())return}

 /* ======== 8. kapparot (Yamim Noraim 5:8). Sam's ruling is that I choose a chicken or money. With money, some pass it over the head, and others, who leave the
    custom, just give it to tzedakah: "each person may choose". So it may go over my head, or straight into the box ======== */
 {const st={},BX=[650,380,140,170,'The tzedakah box'];const TAB=`<ellipse cx="560" cy="792" rx="270" ry="14" fill="#3a2417" opacity=".25"/><g ${L}><path d="M350 560h26v226h-26zM744 560h26v226h-26z" fill="#8a5c34"/><path d="M320 530h480v34h-480z" fill="#a9743f"/></g>`,
   cash=(x,y)=>[100,50].map((n,i)=>el_note(n,x-52+i*8,y-66-i*14,104)).join('');
  await scene(400,{W:800,H:800,box:[20,190,780,610],bg:'#e9dcc2',say:'Early on the morning before Yom Kippur. Kapparot is done with a chicken, or today by many with money.',sub:'Its words are “Let this be my exchange, let this be my substitute, let this be my atonement.”',
   back:()=>`<g transform="translate(-250 0)">${tw_deep('living',1200,800,60)}</g>`+TAB+me('living',190,785),
   things:()=>st.v?st.v==='money'&&!st.given?[thing('money',190,262,130,120,cash(190,262),'The money, for tzedakah')]:[]:[thing('chick',450,532,210,190,el_hen(450,532,.7),'A chicken'),thing('money',610,532,120,130,cash(610,530),'Money, the price of a chicken')],
   places:k=>st.v?{box:BX}:{head:[90,200,200,420,'Over my head'],...(k==='money'?{box:BX}:{})},
   front:()=>el_box(720,532)+(st.v==='chick'?el_hen(190,W?300:262,.62,0):''),
   drop:(k,p,ui)=>{if(p==='box'){o.kap=st.v='money';st.given=1;A.tone(1175,.16,.07);A.good(3);ui.say('I give it to people who need a proper meal before the fast and after it.');return true}
    st.v=o.kap=k;A.cloth();k==='chick'?ui.say('“Let this be my exchange, let this be my substitute, let this be my atonement.”','Then it is slaughtered, and its meat goes to people who need a proper meal before the fast and after it.'):ui.say('“Let this be my exchange, let this be my substitute, let this be my atonement.”','I give it to tzedakah.');return true},
   bar:()=>st.v==='chick'||st.given?['Towards Yom Kippur',ui=>ui.done(1)]:null});if(gone())return}

 /* ======== what happened ======== */
 const got=['mum','talk'].filter(k=>o.asked[k]).map(k=>k==='mum'?'my mom':WHO[k][0]),miss=['mum','talk'].filter(k=>!o.asked[k]).map(k=>WHO[k][0]);
 yearEnd('After Elul',[
  !o.paid?`I still owe ${pal} R200.`:o.peace==='yes'?`I paid ${pal} back, and we’re at peace.`:`I paid ${pal}. I have more visits to make.`,
  got.length===2?`I asked ${got.join(' and ')} to forgive me.`:got.length?`I asked ${got[0]}. ${miss[0]} is still waiting.`:`${miss.join(' and ')} haven’t heard from me.`,
  'I said Selichot. Next comes Yom Kippur.'],'Live this month again',()=>openYear(S.who,'elul'))})()}
