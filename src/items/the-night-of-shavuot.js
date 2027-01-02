/* ===== THE NIGHT OF SHAVUOT: a night with hours in it. I can’t do everything, and I get tired =====
   From Sam’s book 5.13 and Peninei Halacha, Moadim 3:2 and 13:8 to 13:12, and Prayer 10:7. Staying up is a custom, so going to bed is never a mistake.
   The Hebrew is from Sefaria: Vayikra 23:22, Shemot 20:8 and Pirkei Avot 1:1. The paintings are Painter's (tools/prep_painter_jan2.py) */
YEAR.shav={n:'The night of Shavuot',s:'Learning in shul',b:'Shulchan Aruch',src:'Orach Chaim 494',c:'#2c4a7c',p:[
 {h:'The day we received the Torah',qt:[['ביום חמשים לספירת העומר הוא חג שבועות','“The fiftieth day of the counting of the Omer is the festival of Shavuot.”','Orach Chaim 494:1']],t:['Shavuot comes at the end of the forty-nine days of the Omer.','It’s the day Hashem gave us the Torah at Sinai.']},
 {h:'A night of learning',t:['Many people stay up on the first night and learn Torah. It’s a custom, and nobody has to stay all night.','I can learn whatever I like. The Sages say we learn best what our heart wants to learn.']},
 {h:'Flowers and cheesecake',qt:[['ונוהגין לשטוח עשבים בשבועות בבית הכנסת והבתים זכר לשמחת מתן תורה','“The custom is to spread greenery in shul and at home on Shavuot, in memory of the joy of the giving of the Torah.”','The Rema, Orach Chaim 494:3'],['ונוהגין בכל מקום לאכול מאכלי חלב ביום ראשון של שבועות','“And the custom everywhere is to eat dairy foods on the first day of Shavuot.”','The Rema, Orach Chaim 494:3']],t:['We decorate the shul with flowers and branches, and many people eat dairy foods on the first day.']}],go:shavuot};
const leaf=(src,h,he,en,b)=>kept(()=>new Promise(f=>{cap('');panel(`<div class="page" style="--c:#2c4a7c"><small>${src}</small><h3>${h}</h3><p class="he">${he}</p><p class="tr">${en}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>${b}</button></div>`,0);document.body.className='pan sh';on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f('ok')})}));

/* ---- the field. Ruth gleaned in Boaz's field, and here is why there was something to glean. First I am the farmer, and then I fill Ruth's basket with what was left.
   Vayikra 23:22 (read on Shavuot) and 19:9 for the corner and what falls, Devarim 24:19 for the sheaf that is forgotten, and Mishnah Peah 6:5: two ears that fall are left, and three are not.
   Nobody is shown ---- */
const ru9=(n,x,y,w,o=1)=>{const h=w*META[n][1]/META[n][0];return(o?`<ellipse cx="${x}" cy="${y-2}" rx="${w*.44}" ry="${Math.max(5,w*.05)}" fill="#5a3a10" opacity=".3"/>`:'')+pic(n,x-w/2,y-h,w,h)},
 clump9=(x,y)=>ru9('ru_stand',x,y,124),
 sheaf9=(x,y,s=1)=>ru9('ru_sheaf',x,y,98*s),
 ears9=(x,y)=>ru9('ru_ear',x,y,100,0),
 /* the sheaves stand in the cart, behind its near side, which is laid over them again */
 cart9=(x,y,n)=>{const w=250,h=w*META.ru_cart0[1]/META.ru_cart0[0];return ru9('ru_cart0',x,y,w)+(n?[[-56,-62],[6,-66]].slice(0,n).map(([a,b])=>ru9('ru_sheaf',x+a,y+b,84,0)).join('')+`<clipPath id="crt9"><path d="M${x-w/2} ${y-h*.66}L${x+w*.2} ${y-h*.57}H${x+w/2}V${y}H${x-w/2}Z"/></clipPath><g clip-path="url(#crt9)">${pic('ru_cart0',x-w/2,y-h,w,h)}</g>`:'')},
 basket9=(x,y,n,s=1)=>ru9('ru_bas'+(n>3?2:n?1:0),x,y,168*s),
 /* the field goes on upwards, folded, so that the tree has its crown */
 field9=t=>`<rect x="-1800" y="-1800" width="4200" height="2000" fill="#a9c9e6"/><rect x="-1800" y="205" width="4200" height="2600" fill="#c99a5e"/><g transform="translate(0 -60) scale(1 -1)">${pic('ruth',0,-2,600,900)}</g>${pic('ruth',0,-60,600,900)}${t?'<rect x="-1800" y="-1800" width="4200" height="4600" fill="#f0a04a" opacity=".2"/>':''}`;
async function fieldRuth(C,gone){
 await leaf('Vayikra 23:22 · read on Shavuot','When I harvest my field','לֹא תְכַלֶּה פְּאַת שָׂדְךָ בְּקֻצְרֶךָ, וְלֶקֶט קְצִירְךָ לֹא תְלַקֵּט, לֶעָנִי וְלַגֵּר תַּעֲזֹב אֹתָם','“Don’t finish the corner of your field, and don’t gather what falls as you harvest. Leave them for the poor and the stranger.”','Into the field');if(gone())return;
 const CL={a:[120,470],b:[290,392],c:[340,548],d:[505,420]},cut=[],cartd=[];let fell=0,left=0;
 /* first I'm the farmer */
 await byHand({W:600,H:700,box:[0,196,600,520],bg:'#c99a5e',say:`${C}: “Say it’s your field. Cut the barley, and load the cart.”`,
  back:()=>field9()+(left?'':cart9(160,346,cartd.length)),
  things:()=>[...Object.entries(CL).filter(([k])=>!cut.includes(k)).map(([k,[x,y]])=>({k:'cut_'+k,x:x-52,y:y-122,w:104,h:128,name:'Barley. Cut it',art:clump9(x,y),still:1,tap:ui=>{cut.push(k);A.noise(2400,.16,.16,0,.9);if(cut.length===2){fell=1;ui.say('Two ears fell as I cut.')}else ui.say('');ui.draw()}})),
   ...cut.filter(k=>!cartd.includes(k)).map(k=>{const[x,y]=CL[k],b=left;return{k:'sheaf_'+k,...(b?{still:1,tap:ui=>ui.say('Once I’ve forgotten a sheaf in the field, I don’t go back for it.','Devarim 24:19',1)}:{}),x:x-46,y:y-104,w:92,h:112,name:'A sheaf',dot:0,art:sheaf9(x,y)}}),
   ...(fell?[{k:'ears',x:190,y:412,w:104,h:84,name:'The two ears that fell',dot:0,art:ears9(242,482)}]:[]),
   {k:'corner',x:22,y:546,w:150,h:128,name:'The corner of the field',dot:0,still:1,art:clump9(66,660)+clump9(134,674),tap:ui=>ui.say('The corner isn’t mine to cut. It stays for whoever needs it.','Vayikra 23:22',1)},
   ...(left?[{k:'home',x:20,y:236,w:150,h:104,name:'The road home',still:1,tap:ui=>ui.done('home')}]:[])],
  places:()=>left?{}:{cart:[34,216,252,136,'The cart']},
  drop:(k,p,ui)=>{if(k==='ears'){ui.say('What falls from my hand isn’t mine to pick up. One ear or two, it stays for the poor.','Mishnah Peah 6:5',1);return false}
   cartd.push(k.slice(6));A.cloth();ui.say('');if(cartd.length===3){left=1;ui.busy=1;ui.wait(900).then(()=>{if(gone())return;ui.busy=0;const r=Object.keys(CL).find(z=>!cartd.includes(z));if(!cut.includes(r))cut.push(r);A.creak&&A.creak();ui.say('The cart has gone home, and I forgot one sheaf.','Then I walk home too.');ui.draw()})}return true}});if(gone())return;
 /* then Ruth comes. I pick up what was left and put it in her basket */
 let n=0,extra=0;const got=[],rest=Object.keys(CL).find(z=>!cartd.includes(z))||'d',E9={corner:[22,546,150,128,'The corner of the field'],ears:[190,412,104,84,'The two ears that fell'],sheaf:[CL[rest][0]-46,CL[rest][1]-104,92,112,'The forgotten sheaf'],more:[420,590,110,66,'What Boaz’s workers dropped']};
 await byHand({W:600,H:700,box:[0,196,600,520],bg:'#c99a5e',say:'Then Ruth comes. She and Naomi have nothing to eat, so she goes out to gather what was left.',sub:'Ruth 2:2',
  back:()=>field9(got.length>2),
  things:()=>[...Object.entries(E9).filter(([k])=>!got.includes(k)&&(k!=='more'||extra)).map(([k,[x,y,w,h,t]])=>({k,x,y,w,h,name:t,art:k==='corner'?clump9(66,660)+clump9(134,674):k==='ears'?ears9(242,482):k==='sheaf'?sheaf9(...CL[rest]):ru9('ru_ears',475,656,118,0)})),
   {k:'basket',x:212,y:560,w:176,h:130,name:'Ruth’s basket',still:1,dot:got.length>3?1:0,art:basket9(300,688,got.length),tap:ui=>got.length>3?ui.done('full'):ui.say('There’s still barley on the ground.')}],
  places:k=>k==='basket'?{}:{into:[200,540,200,150,'Into the basket']},
  drop:(k,p,ui)=>{got.push(k);A.cloth();const N={corner:'The corner was left for her.',ears:'So were the ears that fell.',sheaf:'So was the sheaf that was forgotten.',more:''};
   if(got.length===3&&!extra){extra=1;ui.say('Boaz owns the field. He tells his workers to pull out more, leave it for her, and not shame her.','Ruth 2:15 and 2:16')}
   else if(got.length>3)ui.say('By evening it’s about an ephah of barley. She carries it home to Naomi.','Ruth 2:17 and 2:18');else ui.say(N[k]);return true}});if(gone())return;
 A.good(3);const q=await pickOne(`${C}: “Why do you think we read Ruth on Shavuot?”`,'',[['t','She chose the Torah'],['k','It’s about kindness'],['d','King David came from her']]);if(gone())return;
 await okay({t:'“Yes. At Sinai our people accepted the Torah too, so her story belongs to this day.”',k:'“Yes. The Sages say it was written to teach us how great the reward for kindness is.”',d:'“Yes, he was her great-grandson. Some say that he died on Shavuot.”'}[q],'Peninei Halacha, Moadim 13:12')}

/* ---- from Sinai to this table: I carry the scroll to whoever received it next. Pirkei Avot 1:1. Each one is a thing I know them by: nobody is drawn ---- */
const fit9=(n,x,y,w,h)=>{const[a,b]=META[n],k=Math.min(w/a,h/b);return pic(n,x-a*k/2,y-b*k,a*k,b*k)},
 scroll9=(x,y,s=1)=>`<ellipse cx="${x}" cy="${y+38*s}" rx="${40*s}" ry="7" fill="#3a2010" opacity=".28"/>${fit9('so_tor',x,y+40*s,90*s,104*s)}`,
 CHAIN=[['moshe','Moshe',[120,215]],['yeho','Yehoshua',[470,395]],['elders','The elders',[120,395]],['proph','The prophets',[470,215]],['assem','The Great Assembly',[300,560]],['us','Our table',[300,712]]],
 emblem9={moshe:'so_sin',yeho:'so_tent',elders:'so_gate',proph:'so_sho',assem:'so_hall'};

/* ---- from Sinai to this table: I carry the scroll to whoever received it next. Pirkei Avot 1:1. Each one is a thing I know them by: nobody is drawn ---- */
async function chainAvot(C,gone){
 await leaf('Pirkei Avot 1:1','From Sinai to us','מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ, וִיהוֹשֻׁעַ לִזְקֵנִים, וּזְקֵנִים לִנְבִיאִים, וּנְבִיאִים מְסָרוּהָ לְאַנְשֵׁי כְנֶסֶת הַגְּדוֹלָה','“Moshe received the Torah from Sinai, and passed it on to Yehoshua, and Yehoshua to the elders, and the elders to the prophets, and the prophets passed it on to the people of the Great Assembly.”','Now without looking');if(gone())return;
 let i=0;const F={yeho:['Yehoshua never left Moshe’s tent.','Shemot 33:11'],elders:['The elders led the people after Yehoshua.','Shoftim 2:7'],proph:['Shmuel, Yeshayahu and all the prophets.',''],assem:['The Great Assembly gave us the words of our prayers.','Berachot 33a'],us:['And teachers have passed it on ever since, as far as our table.','']};
 await byHand({W:600,H:740,box:[10,120,580,664],bg:'#efe2c8',say:'Moshe has the Torah from Sinai. Who received it from him?',
  back:()=>`<g data-near="1">${pic('ruth',-300,-560,1200,1800)}<rect x="-3000" y="-3000" width="7000" height="7000" fill="#f7e6bd" opacity=".42"/></g><path d="M${CHAIN.slice(0,i+1).map(c=>c[2].join(' ')).join('L')}" fill="none" stroke="#8a4318" stroke-width="13" stroke-dasharray="4 22" stroke-linecap="round"/>${CHAIN.map(([k,t,[x,y]])=>`<g transform="translate(${x} ${y-16})"><ellipse cy="32" rx="74" ry="9" fill="#3a2010" opacity=".22"/>${emblem9[k]?fit9(emblem9[k],0,36,160,116):''}${k==='us'?`<path d="M-128 -4H128L146 26H-146Z" fill="#b98957" ${INK9}/><path d="M-146 26H146V40H-146Z" fill="#9a6c3c" ${INK9}/>`+pageArt(-52,-42,104,50,'',0):''}<text y="${k==='us'?64:58}" text-anchor="middle" font-size="25" font-weight="700" fill="#2a1c22">${t}</text></g>`).join('')}`,
  things:()=>{const[x,y]=CHAIN[i][2];return[{k:'scroll',x:x-48,y:y-88,w:96,h:96,name:`The Torah scroll, with ${CHAIN[i][1].replace('The','the')}`,dot:0,art:scroll9(x,y-40,.92)}]},
  places:()=>Object.fromEntries(CHAIN.filter((c,j)=>j!==i).map(([k,t,[x,y]])=>[k,[x-82,y-88,164,130,t]])),
  drop:(k,p,ui)=>{const j=CHAIN.findIndex(c=>c[0]===p);if(j<i){ui.say('They’ve passed it on already.','',1);return false}
   if(j!==i+1){ui.say(`Not yet. Who received it from ${CHAIN[i][1].replace('The','the')}?`,'',1);return false}
   i=j;A.cloth();A.good(1);ui.say(...F[p]);if(i===5){ui.busy=1;ui.draw();ui.wait(2600).then(()=>ui.done('us'))}return true}});if(gone())return;
 const q=await pickOne(`${C}: “Yehoshua stayed close to Moshe. Whom did you stay close to, to learn?”`,'',[['t','A teacher of mine'],['f','Someone in my family'],['l','I’m still looking']]);if(gone())return;
 await okay(q==='l'?'“Pirkei Avot has something to say about that. It’s on the next page.”':'“Tell me about them on the way home.”','')}
/* the same mishnah again: my chavruta reads it, and I tap the word I'd ask about. Nobody is marked right */
const ASKED={sinai:'why Pirkei Avot begins at Sinai',yeho:'why it was Yehoshua'};
async function askAvot(C,done,gone){
 const k=await kept(()=>new Promise(f=>{const W=(k,t)=>done.includes(k)?t:`<button class="wd" data-w="${k}">${t}</button>`;
  cap(`${C} reads the mishnah again.`,'I tap the word I’d ask about.');
  panel(`<div class="page" style="--c:#7a4a2c"><small>Pirkei Avot 1:1</small><h3>From Sinai to us</h3><p class="he">מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ</p><p class="tr">“Moshe received the Torah <span class="nw">${W('sinai','from Sinai')},</span> and passed it on to <span class="nw">${W('yeho','Yehoshua')}.”</span></p></div>`,0);document.body.className='pan sh';
  on('[data-w]',b=>{A.page();$('#panel').innerHTML='';f(b.dataset.w)})}));if(gone())return;done.push(k);
 if(k==='yeho')return okay(`${C}: “The Torah says that Yehoshua never left Moshe’s tent. He was the one who stayed.”`,'Shemot 33:11');
 await okay(`${C}: “The Bartenura asks that too. This book is about how to behave. It opens at Sinai to tell us that this is Torah as well.”`,'Rabbi Ovadiah of Bartenura, on this mishnah');if(gone())return;
 const q=await pickOne(`${C}: “Did you think of it that way?”`,'',[['y','Yes, I did'],['n','No. I thought Torah was the rules'],['m','I’m not sure yet']]);if(gone())return;
 await okay({y:'“Then you’re ahead of me. I only learnt it last year.”',n:'“So did I, until last year.”',m:'“Good. Ask me again tomorrow.”'}[q],'')}

/* ---- the two tablets, with gaps. I put back what is missing. The first five stand on the right, as they are written. Ramban, Shemot 20:13 ---- */
const COMM=['I am Hashem your God','Have no other gods','Don’t misuse Hashem’s name','Remember Shabbat','Honour father and mother','Don’t murder','Be faithful in marriage','Don’t steal','Don’t lie as a witness','Don’t envy others'];
async function tablets(C,gone){
 await leaf('Shemot 20:8','At Sinai','זָכוֹר אֶת יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ','“Remember the day of Shabbat, to make it holy.” This is one of the ten.','See if I know them');if(gone())return;
 const P={shab:['Remember Shabbat',3],par:['Honour father and mother',4],steal:['Don’t steal',7],envy:['Don’t envy others',9],mez:['Put up a mezuzah',-1],kash:['Keep kosher',-1]},K=['mez','steal','shab','kash','envy','par'],put9=[],
  gap=i=>[i<5?306:22,128+(i%5)*66,272,58],free=()=>[3,4,7,9].filter(i=>!put9.some(k=>P[k][1]===i));
 await byHand({W:600,H:760,box:[6,40,588,706],bg:'#e9dcc0',say:`${C} covers four of the Ten Commandments. I put them back.`,
  back:()=>`${pic('so_lu',-12,38,624,446,'preserveAspectRatio="none"')}${COMM.map((t,i)=>{const[x,y,w,h]=gap(i);return free().includes(i)?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#8f887b" opacity=".55" stroke="#3a2417" stroke-width="2" stroke-dasharray="7 6"/>`:lines9(t,x+w/2,y+h/2,24,18,'#2a1c22')}).join('')}<path d="M-1800 484H2400V2600H-1800Z" fill="#b98957" ${INK9}/>`,
  things:()=>K.filter(k=>!put9.includes(k)).map(k=>{const i=K.indexOf(k),x=12+(i%2)*292,y=500+(i>>1)*80;return{k,x,y,w:284,h:70,name:P[k][0],dot:0,art:`<path d="M${x+4} ${y+6}H${x+280}V${y+70}H${x+4}Z" fill="#3a2010" opacity=".3"/><path d="M${x} ${y}H${x+276}V${y+64}H${x}Z" fill="#dcd5c8" ${INK9}/>${lines9(P[k][0],x+138,y+33,24,21,'#2a1c22')}`}}),
  places:()=>Object.fromEntries(free().map(i=>['g'+i,[...gap(i),`The gap at number ${i+1}`]])),
  drop:(k,p,ui)=>{const i=+p.slice(1);if(P[k][1]<0){ui.say('That’s a mitzvah too, but it isn’t one of the ten.','',1);return false}
   if(P[k][1]!==i){ui.say(i<5?'The first five come before it: Hashem, Shabbat and my parents.':'The last five are about how I treat other people.','',1);if((P[k][1]<5)===(i<5))ui.say('It’s on this tablet, in another place.','',1);return false}
   put9.push(k);A.click();ui.say('');if(!free().length){A.good(3);ui.busy=1;ui.say('The first five honour Hashem, and the second five are for the good of other people.','Ramban, Shemot 20:13');ui.draw();ui.wait(3200).then(()=>ui.done('ten'))}return true}});if(gone())return;
 await okay(`“They’ll be read from the Torah in the morning,” ${C} says.`,'Peninei Halacha, Moadim 13:11')}

/* ---- the Rabbi's shiur in the hall: why was Ruth written? Ruth Rabbah 2:14. What the story is made of lies on his table, and I ask about what I like ---- */
async function shiurRuth(O,gone,w){const seen=[],okey=w?'m_shab':`${isMarried('w')?'w_shabs':'w_shab'}_pl`,T={shoes:[`${O}, beside me: “She could have gone home. She walked on with Naomi instead.”`,'Ruth 1:16','Sandals'],basket:[`${O}: “She went out to glean, so that Naomi could eat.”`,'Ruth 2:2','A basket of barley'],sheaf:['The Rabbi: “Boaz told his workers to leave barley for her, and not to shame her.”','Ruth 2:15 and 2:16','A sheaf'],grain:['The Rabbi: “At the meal she ate, and put some by. That evening she gave it to Naomi.”','Ruth 2:14 and 2:18','A bowl of roasted grain']},man=(k,x,y)=>{const[a,b]=META[k],h=cmOf(k)*3.35;return`<g data-cm="3.35">${pic(k,x-h*a/b/2,y-h,h*a/b,h)}</g>`};
 await byHand({W:900,H:1100,box:[90,250,720,790],say:'The shiur is for men and women together. The Rabbi: “Ruth has no laws in it. So why was it written?”',sub:'',
  /* the painted hall next to the shul, at night */back:()=>`<g transform="translate(-900 -595)"><rect x="-2000" y="1600" width="6800" height="3000" fill="#a5623b"/><g transform="translate(0 2) scale(1 -1)">${pic('sv_room',0,0,2740,1690)}</g>${pic('sv_room',0,0,2740,1690)}<path d="M-2000 -2000H4800V786H-2000Z" fill="#0c1545" opacity=".62"/>${[['bw_gran',1262],['bm_bow',1372],['bm_chaz',1480],['bw_mumr',1000],['bm_dadr',1730]].map(([k,x])=>whoAt('sv_room',k,x,1110)).join('')}</g>${man('rb_show',235,905)}${man(okey,705,905)}<path d="M-2700 800H3600V828H-2700Z" fill="#fffaf0" ${INK9}/><path d="M-2700 828H3600V3300H-2700Z" fill="#f1e8d4" ${INK9}/>`,
  things:()=>[{k:'shoes',x:112,y:868,w:150,h:130,art:`<g ${INK9}><ellipse cx="187" cy="986" rx="74" ry="9" fill="#3a2010" opacity=".25" stroke="none"/>${[146,206].map(x=>`<path d="M${x-22} 980Q${x-30} 930 ${x-12} 900Q${x+8} 884 ${x+22} 902Q${x+34} 940 ${x+22} 980Q${x} 992 ${x-22} 980Z" fill="#b9793a"/><path d="M${x-20} 926Q${x} 906 ${x+26} 928M${x-24} 956Q${x} 940 ${x+27} 958" fill="none" stroke="#5a3415" stroke-width="8"/>`).join('')}</g>`},{k:'basket',x:278,y:868,w:160,h:130,art:`<g data-cm="6">${basket9(358,990,3,.92)}</g>`},{k:'sheaf',x:462,y:868,w:120,h:130,art:`<g data-cm="6">${sheaf9(522,988,1.08)}</g>`},{k:'grain',x:610,y:888,w:170,h:110,art:`<ellipse cx="695" cy="990" rx="76" ry="9" fill="#3a2010" opacity=".25"/><ellipse cx="695" cy="930" rx="76" ry="22" fill="#d9a04a" ${INK9}/>${[...Array(16)].map((_,i)=>`<ellipse cx="${640+(i*41)%112}" cy="${922+(i*7)%17}" rx="6" ry="4" fill="#b87a2a" stroke="#6b4214" stroke-width="1.500"/>`).join('')}<path d="M619 930Q622 988 672 990H718Q768 988 771 930Q695 966 619 930Z" fill="#9c5a3c" ${INK9}/>`}].map(q=>({...q,name:T[q.k][2],dot:seen.includes(q.k)?0:1,still:1,tap:ui=>{if(!seen.includes(q.k))seen.push(q.k);A.tick();ui.say(T[q.k][0],T[q.k][1]);ui.draw()}})),
  bar:()=>seen.length>1?['So why was it written?',ui=>ui.done('ok')]:null});if(gone())return;
 await okay('The Rabbi: “To teach how great the reward is for acts of kindness.”','Ruth Rabbah 2:14','Thank him')}

/* ---- tea and cheesecake. Peninei Halacha, Berakhot 8:3: both are Shehakol, and one bracha covers both. 10:10: tea that is sipped has no bracha after it, and the cheesecake has Borei Nefashot (Sam, 31 December) ---- */
const teaBk=()=>`<rect x="-1800" y="-2400" width="4200" height="2420" fill="#fbeeda"/><rect x="-1800" y="540" width="4200" height="2400" fill="#a9795a"/>`+pic('sh_counter',0,0,600,559.7)+`<g data-cm="6.9">${sdUrn(100,345,1,1)}</g>`;
async function teaShav(gone){let bag=0,wat=0,at=0,cake=0;const cupI=()=>wat?(bag?2:1):bag?5:0,X=()=>at?57:236;
 const scene=(ui9)=>({W:600,H:560,box:[0,60,600,500],say:'The urn has been on since before Yom Tov, and on Yom Tov I may make tea.',
  back:teaBk,
  things:()=>[{k:'urn',x:20,y:70,w:160,h:220,name:'The urn. Turn its tap',still:1,tap:ui=>{if(wat)return ui.say('My cup is full.','',1);if(!at)return ui.say('The water would run on to the counter. First my cup, under the tap.','',1);wat=1;A.pour();ui.busy=1;ui.say('');ui.draw();const e=$('#shul svg');e.insertAdjacentHTML('beforeend','<rect x="92" y="300" width="7" height="54" rx="3.5" fill="#cfe7ef"><animate attributeName="opacity" values="1;1;0" keyTimes="0;.85;1" dur="1.2s" fill="freeze"/></rect>');ui.wait(1250).then(()=>{ui.busy=0;if(!gone())ui.draw()})}},
   {k:'cup',x:X(),y:318,w:104,h:118,name:at?'My cup':'My cup. Put it under the tap',dot:wat&&bag?1:0,art:`<ellipse cx="${X()+42}" cy="434" rx="36" ry="5" fill="#3a2a1a" opacity=".2"/>`+`<g data-cm="6.9">${sdCup(X(),cupI())}</g>`,...(at?{still:1,tap:ui=>{if(!wat||!bag)return ui.say(!wat?'There’s no water in it yet.':'It still needs a tea bag.','',1);ui.done(cake?'both':'tea')}}:{})},
   ...(bag?[]:[{k:'bag',x:360,y:344,w:84,h:84,name:'A tea bag',dot:0,art:`<g data-cm="6.9">${pic('tea_bag',362,366,78,60)}</g>`}]),
   {k:'cake',x:446,y:322,w:146,h:112,name:'The cheesecake. Take a slice',dot:0,still:1,art:`<g data-cm="6.9">${pic('fy_ches',448,cake?328:332,128,95)}</g>`,tap:ui=>{cake=1-cake;A.click();ui.say(cake?'I’ll have a slice with it. Both are Shehakol, so one bracha covers them.':'Only tea, then.',cake?'Peninei Halacha, Berakhot 8:3':'');ui.draw()}}],
  places:k=>k==='cup'?{tap:[40,300,130,140,'Under the tap of the urn']}:k==='bag'?{in:[X(),310,110,130,'Into my cup']}:{},
  drop:(k,p,ui)=>{if(k==='cup'){at=1;A.cloth();return true}if(k==='bag'){bag=1;A.cloth();return true}return false}});
 const got=await byHand(scene());if(gone())return;
 const still=(i,c)=>{box7(600,560,teaBk()+'<ellipse cx="99" cy="434" rx="36" ry="5" fill="#3a2a1a" opacity=".2"/>'+sdCup(57,i)+(c?pic('yt_cake',452,330,132,94)+TP('cake',446,322,146,112,'The cheesecake'):''),[0,60,600,500]);$('#clk').textContent=clock()};
 still(2,0);cap('');await sayIt('shehakol');if(gone())return;sipIt();still(4,got==='both');
 if(got==='both'){await pickOne('','',[]);if(gone())return;for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8);still(4,0);await wait(rewinding()?0:700);if(gone())return;await sayIt('nefashot');if(gone())return}
 else{await wait(rewinding()?0:700);if(gone())return}return got}

/* ---- the shul at night, with its tables at one end, and at the other the door to the hall, the tea table and the way out. I drag it to look round.
   The tables are ChatGPT's painting. The wall with the two doors is drawn until it is painted. The windows lighten as the night goes ---- */
const PNTW=900,WALLW=1597,GLASS='<path d="M33 850V400Q34 318 54 302Q74 318 76 400V850ZM121 845V510Q122 446 133 440Q146 446 147 510V845ZM180 840V590Q181 546 187 542Q195 546 196 590V840ZM278 838V690Q280 632 307 630Q335 632 336 690V760Q320 740 300 760Q286 775 278 790ZM587 838V690Q589 632 612 630Q635 632 637 690V838L620 790Q600 760 587 770ZM703 840V590Q704 546 711 542Q719 546 720 590V840ZM753 845V510Q754 446 766 440Q779 446 780 510V845ZM824 850V400Q826 318 845 302Q866 318 868 400V850Z"/>';
function shavuot(){const my=++run,gone=()=>my!==run;(async()=>{const w=S.who==='w',C=w?'Leah':'Ezra',O=w?'Daniel':'Rachel',he=w?'she':'he',ohe=w?'he':'she',okey=w?'m_shab':`${isMarried('w')?'w_shabs':'w_shab'}_pl`,TX=w?WALLW:0,WX=w?0:PNTW,learnt9=[],words=[],did=[],LT=[];
 let bed=false,rested=0,shiur=0,tea=0,out=0,nap=0,place='table',hx=TX+(w?170:735),note=['',''];
 const at=t=>{S.t=t;$('#clk').textContent=clock()},mins=()=>S.t>=1200?S.t-1440:S.t,pass=m=>at((S.t+m)%1440),tired=()=>mins()>=150&&!rested,dawn=()=>mins()>=360,
  SP={table:w?[TX+6,880,300,320]:[TX+596,880,300,320],hall:[WX+40,640,260,470],tea:[WX+600,840,420,260],door:[WX+1340,660,230,440]},MID={table:TX+(w?170:735),hall:WX+170,tea:WX+800,door:WX+1455},
  N={table:`My table, with ${C}`,hall:'The hall. The Rabbi’s shiur',tea:'The tea table',door:'The door. Outside, and the way home'},
  on9=()=>!shiur&&mins()<75,sky=()=>mins()<300?0:mins()<360?.45:.95,
  /* Painter's wall, its floor on the same line as the floor of the pews. The Rabbi stands in the passage to the hall. Towards morning the light comes in at the windows */
  wall=()=>`<g transform="translate(${WX} 0)">${pic('sv_side',0,230,1597,1065)}
   ${on9()?(()=>{const[a,b]=META.rb_show,c=1.5,h=178*c;return`<clipPath id="ps9"><path d="M92 716H232V1030H92Z"/></clipPath><g data-cm="${c}" clip-path="url(#ps9)"><ellipse cx="160" cy="1012" rx="46" ry="6" fill="#2a1408" opacity=".3"/>${pic('rb_show',160-h*a/b/2,1014-h,h*a/b,h)}</g>`})():'<path d="M92 716H232V1026H92Z" fill="#241408" opacity=".55"/>'}
   <g transform="rotate(-2 352 980)"><path d="M320 940H392V1046H320Z" fill="#fffdf2" ${INK7s}/><text x="356" y="976" text-anchor="middle" font-size="28" font-weight="700" fill="#2a1c22">Ruth</text><text x="356" y="1008" text-anchor="middle" font-size="25" fill="#2a1c22">01:00</text><circle cx="356" cy="948" r="5" fill="#d8433b"/></g>
   <g data-cm="2.3">${nearAt(2.3,'sh_urn',640,1000)}<circle cx="666" cy="983" r="4" fill="#ff4a2e"/>${nearAt(2.3,'tea_cup0',742,1002)}${nearAt(2.3,'tea_cup0',786,1004)}${nearAt(2.3,'yt_cake',884,1006)}</g>
   ${S.t<1200&&mins()>=100&&!tea?`<g data-cm="${cmAt('shav',0,1164,1)}">${whoAt('shav',okey,1210,1164)}</g>`:''}
   <g fill="#8fc0ea" opacity="${sky()}" style="mix-blend-mode:screen">${[213,313,415,520,623,726,827].map(x=>{const k=1.4588,a=(x+1)*k,b=(x+57)*k,r=(b-a)/2;return`<path d="M${a} ${230+457*k}V${230+250*k}A${r} ${r} 0 0 1 ${b} ${230+250*k}V${230+457*k}Z"/>`}).join('')}</g></g>`,
  draw=()=>{easel(PNTW+WALLW,1350,hx,`<g transform="translate(${TX} 0)">${pic('shav',0,0,900,1350)}<g fill="#8fc0ea" opacity="${sky()}" style="mix-blend-mode:screen">${GLASS}</g></g>${wall()}<path d="M${w?WALLW-14:PNTW-14} 0h28V1350h-28z" fill="#a5764a" ${INK7}/><path d="M-300 1349H2200V1900H-300Z" fill="#c98c4f"/><g id="tp7"></g>`);$('#clk').textContent=clock()},
  ICON={table:`<img src="${IMG.shav}" alt="" style="object-position:${w?'0':'100'}% 82%;transform:scale(2);transform-origin:${w?'20':'80'}% 82%">`,hall:`<img src="${IMG.av_rabbi}" alt="">`,tea:`<img src="${IMG.sh_urn}" alt="" class="ct" style="background:#f3e3c2">`,door:'<svg viewBox="0 0 40 40"><path d="M9 3H31V38H9Z" fill="#a86a38" stroke="#3a2417" stroke-width="2"/><path d="M14 8H26V20H14Z" fill="#1d2654" stroke="#3a2417" stroke-width="1.500"/><circle cx="13" cy="24" r="1.800" fill="#e8c25a"/></svg>'},
  /* I look round the shul, and something gives back what I tapped */
  room=line=>kept(()=>new Promise(f=>{draw();put('tp7',Object.entries(SP).map(([k,z])=>TP(k,...z,N[k])).join(''));const sv=$('#shul svg'),TW=PNTW+WALLW,OFF=230;let s=1,l=0,x0=null,l0=0,mv=0,v0=0,tm=0,end=0;
   panel(`<p class="und" role="status">${line}</p><div class="pln">${Object.keys(N).map(k=>`<button data-rm="${k}" aria-label="${N[k]}"${k===place?' aria-current="true"':''}>${ICON[k]}</button>`).join('')}</div>`,0);document.body.className='pan sh';
   const done=k=>{if(end||gone())return;end=1;place=k;hx=MID[k];f(k)},lim=v=>Math.min(0,Math.max(vw-TW*s,v)),to=v=>{l=lim(v);sv.style.left=l+'px';hx=(vw/2-l)/s},
    near=()=>{const k=Object.keys(MID).sort((a,b)=>Math.abs(MID[a]-hx)-Math.abs(MID[b]-hx))[0];$$('#panel [data-rm]').forEach(b=>b.dataset.rm===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))},
    fit=()=>{const p=$('#panel').getBoundingClientRect().top;s=Math.max((p+14)/(1350-OFF),vw/1500);l=lim(vw/2-hx*s);sv.style.cssText=`width:${TW*s}px;height:${1350*s}px;left:${l}px;top:${-OFF*s}px;touch-action:none;overflow:visible`};
   shulFit=fit;fit();if(note[0]){if(note[2]){A.no();wrongCap()}cap(note[0],note[1]||'')}else cap('');note=['',''];
   $$('#panel [data-rm]').forEach(b=>b.onclick=()=>{A.tick();sv.style.transition='left .55s ease-in-out';to(vw/2-MID[b.dataset.rm]*s);near();setTimeout(()=>{if(sv.isConnected)sv.style.transition=''},600)});
   sv.onpointerdown=e=>{x0=e.clientX;l0=l;mv=0;v0=0;tm=e.timeStamp;sv.style.transition=''};
   sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(!mv)return;const was=l;to(l0+d);v0=(l-was)/Math.max(8,e.timeStamp-tm);tm=e.timeStamp;near()};
   sv.onpointerup=sv.onpointercancel=()=>{if(x0==null)return;x0=null;if(mv&&Math.abs(v0)>.25){sv.style.transition='left .4s ease-out';to(l+v0*170);near()}};
   sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true);
   sv.querySelectorAll('.tp').forEach(e=>{e.onclick=()=>done(e.dataset.g);e.onkeydown=z=>z.key==='Enter'&&done(e.dataset.g)})})),
  next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;$('#shul').style.filter='';$('#panel').innerHTML='';cap('');fn&&fn();$('#fade').style.opacity=0;await wait(rewinding()?0:200)},
  /* our table, close to: three books to choose from, and when it's late the open book to put my head down on */
  BK={ruth:['Ruth','#7a2f3e'],avot:['Pirkei Avot','#24386e'],ten:['Shemot','#2f5d50']},
  full=()=>learnt9.length===3&&words.length===2,
  desk=()=>{const t=tired();return byHand({W:600,H:620,box:[20,40,560,540],bg:'#b98957',say:t?'I’ve read the same line three times.':learnt9.length?`What shall we learn next?`:`Two people who learn together are called a chavruta. Mine is ${C}. What shall we learn?`,sub:'',
   back:()=>`<rect x="-1800" y="-1800" width="4200" height="4400" fill="#c08a52"/>${[...Array(14)].map((_,i)=>`<path d="M-1800 ${-60+i*62}Q300 ${-48+i*62} 2400 ${-62+i*62}" stroke="#8a5a30" stroke-width="2.500" fill="none" opacity=".45"/>`).join('')}`,
   things:()=>t?[{k:'nap',x:150,y:230,w:330,h:230,name:'The open book. Put my head down on it for a minute',still:1,art:pageArt(150,230,330,220,'',0),tap:ui=>ui.done('nap')}]
    :Object.entries(BK).map(([k,[n,c]],i)=>{const[x,y]=[[96,60],[330,96],[190,318]][i],on=learnt9.includes(k)&&!(k==='avot'&&words.length<2);return{k,x:x-4,y:y-4,w:174,h:224,name:n+(on?'. We’ve learnt from it tonight':''),dot:0,still:1,art:bookArt(x,y,164,212,c,n)+(learnt9.includes(k)?`<path d="M${x+120} ${y+206}v34l9 -9l9 9v-34z" fill="#d8b04a" ${INK9}/>`:''),tap:ui=>on?ui.say('We’ve learnt from that one tonight.'):ui.done(k)}}),
   bar:()=>['Look round the shul',ui=>ui.done('back')]})};
 at(1350);
 note=['It’s the first night of Shavuot. Shul is full of flowers, and people will learn here until it gets light.',`In Cape Town it’s winter, and the night is long. ${C} has kept me a seat.`];
 await next();if(gone())return;
 for(;;){
  if(mins()>=345&&!dawn()){at(375);note=['The windows are turning blue.','']}
  if(full()&&shiur&&!dawn()){at(375);note=['We go over it all once more, and the windows turn blue.','']}
  const line=dawn()?'It’s getting light. We’re all going outside to see it.':shiur||mins()>=75?(tired()?'It’s late, and I need some air, or some tea.':`It’s ${clock()}. There’s more to learn.`):`It’s ${clock()}. The Rabbi’s shiur on Ruth is at 01:00.`;
  const q=await room(line);if(gone())return;
  if(q==='door'){
   if(dawn())break;
   /* the steps outside. From here I can go back in, or walk home to bed. Going home is never a mistake: staying up is a custom */
   out=1;pass(10);const was=tired();rested=was?1:rested;
   await next(()=>{box7(1024,1536,`<rect x="-3000" y="-2000" width="7000" height="2010" fill="#060d33"/>`+pic('stp_n',0,0,1024,1536)+thing7('in','The door. Go back in',110,390,250,330,dot7(222,560))+thing7('home','The road home. Go to bed',560,640,420,330,dot7(770,800)),[40,330,920,1000],1);$('#clk').textContent=clock()});if(gone())return;
   const g=await pickOne('It’s cold on the steps, and the stars are out over the mountain.','I can go back in, or walk home to bed.',[]);if(gone())return;
   if(g==='home'){bed=true;break}hx=MID.door;await next();if(gone())return;continue}
  if(q==='hall'){
   if(mins()<-20){note=['The chairs are out, and the shiur begins at one.',''];continue}
   if(shiur||mins()>=75){note=[shiur?'The shiur is over, and the chairs are stacked.':`The chairs are stacked. ${O} was there: “It was about Ruth. I’ll tell you over tea.”`,''];shiur=shiur||2;continue}
   if(mins()<60)at(60);await next();if(gone())return;await shiurRuth(O,gone,w);if(gone())return;shiur=1;at(Math.max(110,mins()+50));did.push('I went to the Rabbi’s shiur on Ruth.');await next();if(gone())return;continue}
  if(q==='tea'){
   if(dawn()){note=['It’s light. From now until after davening I may drink water, but not tea.','Peninei Halacha, Moadim 13:10',1];continue}
   if(tea){note=['I’ve had my tea.',''];continue}
   await next();if(gone())return;await teaShav(gone);if(gone())return;const met=mins()>=100;tea=1;rested=mins()>=100?1:0;pass(25);
   if(met){await next(()=>{draw();hx=MID.tea+(w?40:40);shulFit=()=>{const s=Math.max((vh*.62)/760,vw/620);$('#shul svg').style.cssText=`width:${(PNTW+WALLW)*s}px;height:${1350*s}px;left:${vw/2-(WX+640)*s}px;top:${-680*s+vh*.235}px`};shulFit()});if(gone())return;const sv=$('#shul svg');sv.insertAdjacentHTML('beforeend',`<g transform="translate(${WX} 0)"><g data-cm="${cmAt('shav',0,1144,1)}">${whoAt('shav',okey,706,1144)}</g></g>`);
    const r=await pickOne(`${O} is at the tea table. “Naomi told Ruth to go home, and she stayed. Why do you think she stayed?”`,isMarried(S.who)?'':`I met ${O} at Ezra’s seder.`,[['k','She couldn’t leave Naomi alone'],['h','She had found her home'],['d','I don’t know yet']]);if(gone())return;
    await okay({k:'“That’s what I thought. The kindness came first.”',h:'“I like that. I hadn’t seen it that way.”',d:'“Boaz says it was her kindness to Naomi.”'}[r],`${C} is waving from our table.`,'Go back');if(gone())return;did.push(`I talked about Ruth with ${O} over tea.`)}
   hx=MID.tea;await next();if(gone())return;continue}
  /* our table */
  if(dawn()){note=['We close the books. It’s time to go out.',''];continue}
  if(tired()){const sv=$('#shul');sv.style.transition='filter 1.2s';sv.style.filter='blur(3px)';setTimeout(()=>sv.style.filter='',1500)}
  const k=await desk();if(gone())return;if(k==='back'){hx=MID.table;continue}
  if(k==='nap'){nap=1;rested=1;await next(()=>at(330));if(gone())return;note=['I open my eyes, and it’s half past five. My cheek is on the book.',`${C}: “You didn’t miss much. I slept too.”`];continue}
  await next();if(gone())return;
  if(k==='ruth'){await fieldRuth(C,gone);if(gone())return;learnt9.push(k);LT.push('Ruth’s field')}
  else if(k==='ten'){await tablets(C,gone);if(gone())return;learnt9.push(k);LT.push('the Ten Commandments')}
  else if(!learnt9.includes('avot')){await chainAvot(C,gone);if(gone())return;learnt9.push(k);LT.push('the chain from Sinai')}
  else{await askAvot(C,words,gone);if(gone())return;pass(-35)}
  pass(75);hx=MID.table;await next();if(gone())return}

 if(!bed){
  /* dawn. The night fades off the mountain */
  await next(()=>{at(385);S.L=S.Ls=.7;box7(1024,1536,`<rect x="-3000" y="-2000" width="7000" height="2010" fill="#4a62b8"/>`+pic('stp_d',0,0,1024,1536)+`<g id="ngt" style="transition:opacity 5s linear">${pic('stp_n',0,0,1024,1536)}</g>`+whoAt('stp_d',shabMe(),470,1040)+whoAt('stp_d',w?'leah_sh':'wt_e',690,1050)+thing7('in','The door. Go in to daven',110,390,250,330,dot7(222,560)),[40,330,920,1000],1)});if(gone())return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('#ngt');if(e)e.style.opacity=0}));cap('We stand on the steps.');shulFit();await pickOne('We stand on the steps.','',[]);if(gone())return;
  /* before davening: I've used the bathroom, and so I wash with a bracha, three times on each hand in turn. Moadim 13:10 */
  {let n=0;const H=x=>x==='R'?330:20;await next();if(gone())return;
   await byHand({W:600,H:640,box:[10,40,580,580],bg:'#dfe6e2',say:'I’ve used the bathroom. Before davening I wash my hands as I do every morning.',sub:'Right, left, three times each.',
    back:()=>`${bookRoom('bath',600,-420)}<path d="M-1800 420H2400V2400H-1800Z" fill="#cdbb9a" ${INK9}/>${pic('o_basin',130,330,340,META.o_basin[1]*340/META.o_basin[0])}${pic('hL',56,80,170,META.hL[1]*170/META.hL[0])}${pic('hR',374,80,170,META.hR[1]*170/META.hR[0])}${[0,1,2].map(i=>`<circle cx="${118+i*24}" cy="66" r="8" fill="${n>i*2+1?'#3f9be0':'#fff'}" stroke="#3a2417" stroke-width="2"/><circle cx="${436+i*24}" cy="66" r="8" fill="${n>i*2?'#3f9be0':'#fff'}" stroke="#3a2417" stroke-width="2"/>`).join('')}`,
    things:()=>[{k:'natla',x:226,y:200,w:148,h:134,name:'The washing cup',dot:0,art:`<ellipse cx="300" cy="330" rx="50" ry="6" fill="#3a2010" opacity=".25"/>`+pic('o_natla',230,206,140,123)}],
    places:()=>({R:[374,80,190,260,'Pour on my right hand'],L:[36,80,190,260,'Pour on my left hand']}),
    drop:(k,p,ui)=>{if(p!==(n%2?'L':'R')){ui.say(n?'In the morning I change hands each time: right, left, right, left.':'I start with the right hand.','',1);return false}n++;A.pour();ui.say('');if(n===6){ui.busy=1;ui.draw();ui.wait(700).then(()=>ui.done('ok'))}return false}});if(gone())return;
   await sayIt('netilat');if(gone())return;await sayIt('asher');if(gone())return}
  /* the brachot on Torah, from a friend who slept at home */
  {const fr=w?'noa1':'ari_sh',fn=w?'Noa':'Ari';hx=MID.table;S.L=S.Ls=1;await next(()=>{at(395);draw();const x=w?TX+345:TX+535;$('#shul svg').insertAdjacentHTML('beforeend',`${whoAt('shav',fr,x,1272)}${TP('fr',x-90,720,180,550,`${fn}, who slept at home`)}`);shulFit=()=>{const s=Math.max((vh-90)/1120,vw/900);$('#shul svg').style.cssText=`width:${(PNTW+WALLW)*s}px;height:${1350*s}px;left:${vw/2-(w?TX+300:TX+600)*s}px;top:${-230*s}px`};shulFit()});if(gone())return;
   await pickOne(`${fn} slept at home, and has come to daven.`,'I was awake all night, so I listen to the brachot on Torah from someone who slept.',[]);if(gone())return;
   await kept(()=>new Promise(f=>{cap('');const P=SAY.torah.ph;panel(`<div class="page" style="--c:#2c4a7c"><small>${fn} says the brachot on Torah</small><p class="he">${P.at(-4)[0]} ${P.at(-3)[0]} ${P.at(-2)[0]}. ${P.at(-1)[0]}</p><p class="tr">${P.at(-4)[2]} ${P.at(-3)[2]} ${P.at(-2)[2]} ${P.at(-1)[2]}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>“Amen.”</button></div>`,0);document.body.className='pan sh';on('[data-n]',()=>{A.good(2);$('#panel').innerHTML='';f('ok')})}));if(gone())return;
   await okay('We daven together as the sun comes up.','','Daven');if(gone())return}}
 const asked=words.map(k=>ASKED[k]);
 await calledUp(gone);if(gone())return;await yizkorDay('shav',w?'It’s the second day of Shavuot, and I’m back in shul.':'I’m back in my seat, and the Torah is put away.','This morning we read Megillat Ruth.',gone);if(gone())return;await birkatKohanim(gone);if(gone())return;
 yearEnd('The night of Shavuot',[...(LT.length?[`With ${C} I learnt about ${askLine(LT)}.${asked.length?` I asked ${asked.join(' and ')}.`:''}`]:[]),(did.length?did.join(' ')+' ':'')+(bed?'I went home to bed. ':shiur!==1?(nap?'I slept for a while, and missed the Rabbi’s shiur. ':'I missed the Rabbi’s shiur. '):nap?'I slept for a while. ':'I stayed until the morning. ')+(w?'Then I heard Megillat Ruth, and the Kohanim blessed us.':'Then I was called up to the Torah. I heard Megillat Ruth, and the Kohanim blessed us.')],'Learn again',shavuot)})()}
