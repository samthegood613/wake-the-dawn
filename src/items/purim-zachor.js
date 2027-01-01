/* ===== BEFORE PURIM: Zachor on the Shabbat before, and the half shekel on the Fast of Esther =====
   team/designs/not-taught-yet.md, item 24. Played with my hands (by-hand.js), at the beginning of the Purim chapter (purim.js).
   From Rabbi Melamed, Peninei Halacha, Zemanim, read on ph.yhb.org.il on 1 January 2027:
   14:9  once a year, on the Shabbat before Purim, because Haman came from Amalek. I hear it from the reader and that is enough. I have in mind to do the mitzvah, and the gabbai says so before it.
   14:10 women aren't obliged, by most opinions, and it's good for them to hear it. Many do.
   14:13 a remembrance of the half shekel, best just before Mincha on the Fast of Esther. Some give half of the local coin, and some three halves, because "terumah" is said three times.
         All the customs are good, and whoever adds is blessed. Men, women and children. We give three halves, the Rema's custom.
   Shabbat 23:3 to 23:5: money is muktzeh, so nobody gives it on Shabbat.
   Devarim 25:17 to 25:19, from Sefaria. The dots show where a verse is shortened. The translation is ours */
const ZACHOR9=[['זָכוֹר אֵת אֲשֶׁר עָשָׂה לְךָ עֲמָלֵק','Remember what Amalek did to you,','zachor et asher asah lecha Amalek'],
 ['בַּדֶּרֶךְ בְּצֵאתְכֶם מִמִּצְרָיִם','on the way, when you came out of Egypt.','baderech betzetchem miMitzrayim'],
 ['וְאַתָּה עָיֵף וְיָגֵעַ …','You were tired and worn out, and he attacked the ones who had fallen behind.','ve’atah ayef veyage’a'],
 ['תִּמְחֶה אֶת זֵכֶר עֲמָלֵק … לֹא תִּשְׁכָּח','You will wipe out the memory of Amalek. Do not forget.','timcheh et zecher Amalek … lo tishkach']];
async function zachorDay(gone){const L=TW_INK,W=S.who==='w',
  no=(ui,c,s='')=>{helped('purim');ui.say(c,s,1);return false},
  back=x=>`<g>${pic('shul_sh',-112,-620,1024,1536)}</g><rect x="-900" y="-900" width="2600" height="3000" fill="#2b1a10" opacity=".3"/><path d="M-900 640h2600v1200h-2600z" fill="#8a5c34" ${L}/><path d="M-900 640h2600v26h-2600z" fill="#b98957" ${L}/>${tw_front(880)}${x||''}`,
  /* a closed book lying on the ledge in front of me, its foot at y */
  book=(x,y,c,he,en)=>`${tw_shade(x+6,y-2,104)}<g ${L}><path d="M${x-92} ${y-238}h186v236h-186z" fill="#f3e6c4"/><path d="M${x-100} ${y-248}h186v238h-186z" fill="${c}"/></g><path d="M${x-84} ${y-232}h154v206h-154z" fill="none" stroke="#e5c677" stroke-width="3"/>${el_he(x-7,y-136,he,44,'#fdf3d4')}${tw_words(x-7,y-88,en,28,'#fdf3d4')}`;
 await tw_scene(gone,600,{W:800,H:900,box:[20,250,760,640],bg:'#7a5533',say:'Shabbat morning, the Shabbat before Purim. The gabbai says: “Next is Zachor. Listen, and have in mind that you’re doing the mitzvah.”',sub:W?'Many women come to hear it.':'',
  back:()=>back(el_box(672,870)),
  things:()=>[{k:'sid',x:40,y:590,w:220,h:280,name:'My siddur',dot:0,art:book(150,860,'#2c4a7c','סידור','Siddur'),tap:ui=>no(ui,'It’s read from the Torah, so I follow in a Chumash.')},
   {k:'chum',x:290,y:590,w:220,h:280,name:'A Chumash',art:book(400,860,'#7a2f3e','חומש','Chumash'),tap:ui=>{A.page();ui.done(1)}},
   {k:'box',x:600,y:720,w:150,h:156,name:'The tzedakah box',dot:0,tap:ui=>no(ui,'On Shabbat I don’t handle money. It’s muktzeh. The half shekel waits for the Fast of Esther.','Peninei Halacha, Shabbat 23:5')}]});if(gone())return;
 /* the reader goes line by line, and I keep my finger on the line. Each word is shown as he says it */
 {let i=0,lit=-1,bz=0;const V=ZACHOR9,Y=k=>304+k*88,w=V.map(v=>v[0].split(' ')),
   line=k=>`<text id="zl${k}" x="578" y="${Y(k)}" text-anchor="middle" font-size="${[27,31,31,24][k]}" direction="rtl" font-family="Frank Ruhl Libre,serif" pointer-events="none">${w[k].map((q,j)=>`<tspan fill="${k<i||k===i&&j<=lit?'#8a2f1f':'#6a5a4c'}">${q}</tspan>`).join(' ')}</text>`;
  await byHand({W:800,H:860,box:[20,210,760,640],bg:'#7a5533',say:'The whole shul is quiet. He reads from the Torah, and I follow with my finger.',
   back:()=>back(tw_siddur(200)+V.map((v,k)=>line(k)).join('')+(i||bz?`<foreignObject x="66" y="250" width="308" height="350"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:31px;line-height:1.25;color:#4a3a2c;text-align:center;font-weight:500"><i>${V[bz?i:i-1][2]}</i><br>${V[bz?i:i-1][1]}<br><span style="font-size:25px;opacity:.75">Devarim 25:17 to 25:19</span></div></foreignObject>`:'')),
   things:()=>bz?[]:i<V.length?V.map((v,k)=>({k:'z'+k,x:420,y:Y(k)-54,w:320,h:84,name:v[2],dot:k===i?1:0,tap:ui=>{if(k<i)return ui.say('');if(k>i)return no(ui,'He isn’t there yet. I don’t want to miss a word.');bz=1;lit=-1;ui.say('');ui.draw();
      (async()=>{for(let j=0;j<w[i].length;j++){await ui.wait(j?430:250);if(gone())return;lit=j;A.tone([196,220,247,220][j%4],.45,.06,0,'triangle');ui.draw()}await ui.wait(450);if(gone())return;i++;bz=0;lit=-1;if(i===V.length)ui.say('Haman came from Amalek. So we read this just before Purim.','Peninei Halacha, Zemanim 14:9');ui.draw()})()}}))
    :[{k:'shut',x:60,y:220,w:680,h:420,dot:0,name:'The Chumash. I close it',tap:ui=>{A.page();ui.done(1)}}],
   bar:()=>i===V.length?['Close the Chumash',ui=>{A.page();ui.done(1)}]:null})}}

/* a table by the door of the shul, a plate on it, and my coins */
async function halfShekel(gone){const L=TW_INK,inP=[],no=(ui,c,s='')=>{helped('purim');ui.say(c,s,1);return false},
  C={h1:[50,110],h2:[50,222],h3:[50,334],h4:[50,446],r1:[1,570],r5:[5,694]},
  coin=(k,x,y,f=1)=>{const n=C[k][0],r=(n===50?40:n===1?43:49)*f;return`<g><ellipse cx="${x+3}" cy="${y+7}" rx="${r}" ry="${r*.72}" fill="#3a2417" opacity=".3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.74}" fill="${n===50?'#c98a4e':n===1?'#cfd3d6':'#d8b04a'}" ${L}/><ellipse cx="${x}" cy="${y}" rx="${r*.78}" ry="${r*.56}" fill="none" stroke="#3a241766" stroke-width="2.500"/>${tw_words(x,y+10*f,n===50?'50c':'R'+n,26*f)}</g>`},
  PL=[[330,430],[420,452],[490,424],[400,402],[300,462],[500,466]];
 await tw_scene(gone,985,{W:800,H:900,box:[30,190,740,640],bg:'#8d6a48',say:'The Fast of Esther, just before Mincha. By the door of the shul there’s a plate for the half shekel.',sub:'In Adar everyone used to give half a shekel for the Temple. We give tzedakah to remember it: three halves of a coin.',
  back:()=>`${pic('shul3',-112,-900,1024,1536)}<rect x="-900" y="-900" width="2600" height="3000" fill="#2b1a10" opacity=".3"/>${tw_table(250,2000,-600)}<ellipse cx="400" cy="452" rx="250" ry="92" fill="#3a2417" opacity=".28"/><g ${L}><ellipse cx="400" cy="436" rx="246" ry="92" fill="#cfd6dc"/><ellipse cx="400" cy="432" rx="186" ry="62" fill="#e9edf0"/></g>${inP.map((k,i)=>coin(k,...PL[i],.9)).join('')}
   <g ${L}><path d="M560 208h190v118h-190z" fill="#fff8e6"/></g>${tw_words(655,250,'Half shekel',29)}${tw_words(655,286,'three coins',25,'#6a5540',500)}${tw_words(655,314,'of 50c',25,'#6a5540',500)}`,
  things:()=>Object.keys(C).filter(k=>!inP.includes(k)).map(k=>({k,x:C[k][1]-58,y:650,w:116,h:110,dot:0,name:C[k][0]===50?'A 50c coin':'A R'+C[k][0]+' coin',art:coin(k,C[k][1],704)})),
  places:()=>({plate:[154,344,492,186,'The plate']}),
  drop:(k,p,ui)=>{const h=inP.filter(q=>q[0]==='h').length;if(k[0]==='r'&&h<3)return no(ui,`Half of a rand is 50c. First I give ${h?'the rest of the':'three'} halves.`);inP.push(k);A.tone(1175,.16,.07);A.tone(1568,.12,.05,.07);const m=inP.filter(q=>q[0]==='h').length;
   ui.say(inP.length<3?'':inP.length===3?'Three halves, because the Torah says “terumah”, a gift, three times.':'I may add as much as I like.',inP.length===3?'Peninei Halacha, Zemanim 14:13':'');return true},
  bar:()=>inP.length>=3?['In to Mincha',ui=>{A.good(4);ui.done(inP.length)}]:null})}
