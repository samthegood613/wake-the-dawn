/* ===== MY MEZUZOT ARE CHECKED: in Elul (elul.js) =====
   team/designs/not-taught-yet.md, item 22. Everything is done with my hands (by-hand.js): I take the case down, open it, unroll the scroll, look at every part of it, and put it back.
   From Rabbi Melamed, Peninei Halacha, Mezuzah, read on ph.yhb.org.il on 1 January 2027:
   6:10 every mezuzah is checked twice in seven years. I can do it myself: every letter is whole, and the ink hasn't cracked, faded or come off, above all at the folds. In doubt, I ask.
        Note 14: some check tefillin and mezuzot every Elul.
   6:3  taken down to be checked and put back at once: no bracha. If it isn't kosher and another goes up: a bracha.
   6:5  firmly fixed, at the top and at the bottom; slanted, with its top towards the inside. 6:6 at the bottom of the top third.
   Likutim I 11:17: what is worn out goes into the genizah.
   The three phrases on the scroll are from Devarim 6:4, 6:7 and 6:9, spelled as they are written in a mezuzah. None of them has Hashem's name in it.
   The doorway, the scroll, the magnifying glass and the sofer's table are drawn here until they are painted. Nobody draws the sofer */
SAY.likboah={...SAY.likboa,n:'Likboa Mezuzah',he:'לקבוע מזוזה',ph:[...SAY.likboa.ph.slice(0,-1),['לִקְבּוֹעַ מְזוּזָה','likboa mezuzah','to put up a mezuzah.']]};
async function mezuzahCheck(gone){const L=TW_INK,S3='Peninei Halacha, Mezuzah 6:3',S10='Peninei Halacha, Mezuzah 6:10',
  no=(ui,c,s='')=>{helped('elul');ui.say(c,s,1);return false},
  /* the doorway, 5.2 to a centimetre. I stand outside the room and look in. The mezuzah's middle is at PX, PY */
  PX=634,PY=372,CM9=5.2,
  doorway=(room,x='')=>`<g id="mz_door"/><rect x="-3000" y="-3000" width="7000" height="7000" fill="${room==='bed'?'#ecdcc0':'#e3d3bd'}"/>
   <svg x="206" y="74" width="388" height="1000" viewBox="0 0 388 1000" overflow="hidden">${room==='bed'?pic('bed',-420,-60,1040,1040):pic('living',-560,-60,1560,1040)}<rect width="388" height="1000" fill="#3a2417" opacity=".08"/></svg>
   <g ${L}><path d="M150 1100V20H668V1100H594V74H206V1100Z" fill="#c9a070"/><path d="M206 74h388M150 20l56 54M668 20l-74 54" fill="none" stroke-width="3"/></g>${x}`,
  mezAt=(r=0,x=PX,y=PY)=>`<g transform="translate(${x} ${y}) rotate(${r})">${pic('mez',-7.5*CM9*66/360,-7.5*CM9,15*CM9*66/360,15*CM9)}</g>`,
  shelf=`<path d="M-900 640H1700V2400H-900Z" fill="#a9743f" ${L}/><path d="M-900 640H1700V664H-900Z" fill="#c99a63" ${L}/>${tw_front(664,1)}`,
  driver=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-16)"><ellipse cx="4" cy="22" rx="84" ry="7" fill="#3a2417" opacity=".25"/><g ${L}><path d="M-84 -14h66q12 0 12 14t-12 14h-66q-14 -14 0 -28z" fill="#c8453d"/><path d="M-6 -5h74l12 5l-12 5h-74z" fill="#c3cad1"/></g></g>`,
  DOORBOX=[130,214,560,570];
 /* ---- a mezuzah comes down: a screw at the top, and one at the bottom ---- */
 const takeDown=(room,say,sub)=>{const out=[];return tw_scene(gone,980,{W:800,H:900,box:DOORBOX,say,sub,
   back:()=>doorway(room,mezAt(-20)+[['top',-1],['low',1]].filter(([k])=>!out.includes(k)).map(([,d])=>`<circle cx="${PX+d*12}" cy="${PY+d*33}" r="4" fill="#8b93a0" stroke="#3a2417" stroke-width="1.500"/>`).join('')+shelf),
   things:()=>out.length<2?[{k:'driver',x:250,y:560,w:190,h:90,name:'A screwdriver',art:driver(345,606)}]:[{k:'mez',x:PX-54,y:PY-62,w:108,h:124,name:'The mezuzah. I take it down',tap:ui=>{A.cloth();ui.done(1)}}],
   places:()=>Object.fromEntries([['top',-1,'The top screw'],['low',1,'The bottom screw']].filter(([k])=>!out.includes(k)).map(([k,d,n])=>[k,[PX-60,d<0?PY-112:PY+6,120,104,n]])),
   drop:(k,p,ui)=>{out.push(p);[0,1,2].forEach(i=>A.noise(2100,.07,.16,i*.13,2));ui.say('');return true}})};
 /* ---- on the table: I open the case, unroll the scroll, and look at it part by part ---- */
 const WORDS=['שמע ישראל','בשבתך בביתך','ביתך ובשעריך'],SX=[196,400,604],
  roll=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${tw_shade(0,40,92)}<g ${L}><path d="M-90 -28h180v66h-180z" fill="#fdf3d8"/><path d="M-90 -6h180M-90 16h180" stroke-width="2"/><ellipse cx="90" cy="5" rx="13" ry="33" fill="#ecd9a8"/><path d="M90 -8q-7 14 0 24q7 -9 1 -16" fill="none" stroke-width="2.500"/></g></g>`,
  /* the ink has come away along the fold, through one letter */
  crackL=`<path d="M6 -62l-9 22l12 15l-10 22l9 17l-7 34" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linejoin="round"/><path d="M6 -62l-9 22l12 15l-10 22l9 17l-7 34" fill="none" stroke="#b08a52" stroke-width="3" stroke-linejoin="round"/>`,
  open9=()=>`${tw_shade(400,452,318)}<g ${L}><path d="M88 190H712V448H88Z" fill="#fdf3d8"/><path d="M76 180q-16 138 0 278q20 8 26 0q-14 -138 0 -278q-8 -8 -26 0zM724 180q16 138 0 278q-20 8 -26 0q14 -138 0 -278q8 -8 26 0z" fill="#ecd9a8"/></g><path d="M298 192V446M502 192V446" stroke="#c9b27c" stroke-width="5"/>
   ${WORDS.map((w,i)=>el_he([604,400,196][i],246,w,31)).join('')}${[0,1,2,3].map(r=>SX.map((x,i)=>`<path d="M${x+84} ${286+r*40}h-168" stroke="#4a3a2c" stroke-width="7" stroke-dasharray="${26+r*3+i*4} 9 ${14+i*3} 8 ${36-r*4} 10"/>`).join('')).join('')}`,
  lens=(i,bad)=>{const x=[604,400,196][i];return`<g pointer-events="none"><path d="M${x+70} 330L${x+150} 424" stroke="#3a2417" stroke-width="28" stroke-linecap="round"/><path d="M${x+70} 330L${x+150} 424" stroke="#7a4a2a" stroke-width="18" stroke-linecap="round"/><clipPath id="mzl"><circle cx="${x}" cy="262" r="104"/></clipPath><circle cx="${x}" cy="262" r="104" fill="#fffaf0"/><g clip-path="url(#mzl)">${i?`<path d="M${x+(bad?-24:98)} 150V380" stroke="#dcc795" stroke-width="12"/>`:''}${bad?el_he(x,296,WORDS[i].split(' ')[0],104)+`<g transform="translate(${x-22} 262)">${crackL}</g>`:el_he(x,256,WORDS[i].split(' ')[0],64)+el_he(x,326,WORDS[i].split(' ')[1],64)}</g><circle cx="${x}" cy="262" r="104" fill="none" stroke="#3a2417" stroke-width="20"/><circle cx="${x}" cy="262" r="104" fill="none" stroke="#d8b04a" stroke-width="12"/></g>`},
  envS=(x,y)=>`${tw_shade(x,y+66,116)}<g ${L}><path d="M${x-112} ${y-62}h224v128h-224z" fill="#f4ead2"/><path d="M${x-112} ${y-62}l112 74l112 -74" fill="none"/></g>${tw_words(x,y+50,'For the sofer',27,'#4a3a2c')}`,
  /* on a white cloth, so that it stands out from the wood of the table */
  caseS=(x,y)=>`<path d="M${x-142} ${y-46}l284 -6l6 98l-296 4z" fill="#f6f1e4" ${L}/>${tw_shade(x,y+26,120)}<g transform="translate(${x} ${y}) rotate(90)">${pic('mez',-22,-120,44,240)}</g>`;
 const look=(bad,say,sub)=>{let s=0,at=-1;const seen=new Set();return tw_scene(gone,null,{W:800,H:900,bg:'#b98552',box:[50,140,700,700],say,sub,
   back:()=>tw_table(-320,2000,-600)+(s?open9():''),
   things:()=>[{k:'case',x:60,y:640,w:270,h:120,name:s?'The case':'The case. I open it',dot:s?0:1,still:1,art:caseS(195,700),...(s?{}:{tap:ui=>{s=1;A.cloth();ui.say('The scroll is the mezuzah. I unroll it, and look at every part.','Above all at the folds, where ink can crack.');ui.draw()}})},
     ...(s?[{k:'env',x:470,y:600,w:260,h:170,name:'An envelope for the sofer',dot:0,still:1,art:envS(600,690),tap:ui=>no(ui,seen.size<3?'First I look at it myself.':'It’s the scroll that goes in.')}]:[]),
     ...(s&&seen.size<3?WORDS.map((w,i)=>({k:'part'+i,x:[604,400,196][i]-100,y:190,w:200,h:258,name:['The first part of the scroll','The middle of the scroll','The last part of the scroll'][i],dot:seen.has(i)?0:1,tap:ui=>{at=i;seen.add(i);A.page();const b=bad&&i===2;ui.say(b?'Here, where it was folded, a crack runs through the letter tav.':['These letters are whole.','These too. The ink is dark and clear.','Every letter here is whole.'][i],b?S10:'');ui.draw()}})):[]),
     ...(s&&seen.size===3?[{k:'scroll',x:88,y:180,w:624,h:276,name:'The scroll',art:''}]:[])],
   places:()=>s?{case:[60,640,270,120,'Back into the case',1],env:[470,600,260,170,'Into the envelope, for the sofer',1]}:{},
   front:()=>at>=0?lens(at,bad&&at===2):'',
   drop:(k,p,ui)=>{if(k!=='scroll')return false;if(bad&&p==='case')return no(ui,'I can’t tell if it’s still kosher. The sofer can.');if(!bad&&p==='env')return no(ui,'Every letter is whole, so it doesn’t need the sofer.','It goes back where it was.');at=-1;s=2;A.page();ui.busy=1;ui.wait(300).then(()=>ui.done(1));return true}})};
 /* ---- and up again. fresh: this is another scroll, so there is a bracha ---- */
 const putUp=async(room,fresh,t,say,sub)=>{let said=0,on1=0,r=0;const box=DOORBOX,
   step=(o)=>({W:800,H:900,box,back:()=>doorway(room,(on1?mezAt(r):'')+shelf),...o}),
   things=()=>[{k:'mez',x:150,y:560,w:190,h:90,name:'The mezuzah in its case',art:tw_shade(245,636,60)+`<g transform="translate(245 624) rotate(90)">${pic('mez',-7.5*CM9*66/360,-7.5*CM9,15*CM9*66/360,15*CM9)}</g>`},
     {k:'sid',x:430,y:536,w:120,h:112,name:'My siddur, for the bracha',dot:fresh?1:0,art:tw_foot('o_siddur',490,642,100),still:1,tap:ui=>{if(!fresh)return no(ui,'It came down only to be checked, and it goes straight back. So there’s no bracha.',S3);ui.done('bracha')}}];
  const places=()=>({left:[118,PY-70,110,140,'The left doorpost, high up'],low:[PX-54,500,110,110,'The right doorpost, lower down'],right:[PX-54,PY-70,110,140,'The right doorpost, at the bottom of the top third']});
  const drop=(k,p,ui)=>{if(p==='left')return no(ui,'It goes on the right as I walk in.');if(p==='low')return no(ui,'Higher. It goes at the bottom of the top third.','Peninei Halacha, Mezuzah 6:6');if(fresh&&!said)return no(ui,'First the bracha. The old one wasn’t kosher, so I’m putting up another one.',S3);on1=1;A.cloth();ui.busy=1;ui.wait(250).then(()=>ui.done('on'));return true};
  let q=await tw_scene(gone,t,step({say,sub,things,places,drop}));if(gone())return;
  if(q==='bracha'){cap('');{const e=$('#shul svg'),c=e.style.cssText;shulFit=()=>{e.style.cssText=c}}await sayIt('likboah');if(gone())return;said=1;
   q=await byHand(step({say:'Now I put it up, straight away.',things:()=>things().slice(0,1),places,drop}));if(gone())return}
  on1=1;/* each tap leans it another way */
  await byHand(step({say:'I hold it there, and slant it.',sub:'',things:()=>[{k:'mez',x:PX-60,y:PY-70,w:120,h:140,name:'The mezuzah. Tap it to lean it',dot:0,tap:ui=>{r=r===0?20:r>0?-20:0;A.tick();ui.say('');ui.draw()}}],
   bar:()=>['Screw it in',ui=>{if(!r)return no(ui,'Some say it should stand upright, and some say it should lie down. We slant it, so that it’s right for both.','Peninei Halacha, Mezuzah 6:5');if(r>0)return no(ui,'The top leans in, towards the room.','Peninei Halacha, Mezuzah 6:5');[0,1,2,4,5,6].forEach(i=>A.noise(2100,.07,.16,i*.13,2));A.good(3);ui.busy=1;ui.wait(900).then(()=>ui.done(1))}]}))};

 await takeDown('living','Elul. I check my mezuzot, beginning with my front door.','Each one is checked twice in seven years. Some people do it every Elul.');if(gone())return;
 await look(0,'The mezuzah from my front door.','');if(gone())return;
 await putUp('living',0,1000,'Back to my front door.','');if(gone())return;
 await look(1,'Next, the one from my bedroom.','');if(gone())return;
 /* ---- the sofer's table, the next day ---- */
 {let ol=0,nw=0;const S8=(x,y)=>`<g ${L}><path d="M${x-118} ${y-176}h236v176h-236z" fill="#c99b62"/><path d="M${x-130} ${y-200}h260v28h-260z" fill="#a8713c"/><path d="M${x-60} ${y-188}h120v8h-120z" fill="#3a2417"/><path d="M${x-96} ${y-144}h192v100h-192z" fill="#fff8e6"/></g>${el_he(x,y-98,'גניזה',38)}${tw_words(x,y-60,'Genizah',28)}`,
   desk=`<g ${L}><path d="M470 196h250v200h-250z" fill="#fdf3d8"/></g>${[0,1,2,3].map(i=>`<path d="M700 ${232+i*38}h-${i===3?90:206}" stroke="#2a1c22" stroke-width="8" stroke-dasharray="${30-i*3} 9 18 8"/>`).join('')}${tw_shade(330,318,44)}<g ${L}><path d="M290 316q-6 -60 14 -66h52q20 6 14 66z" fill="#8fb6cc"/><ellipse cx="330" cy="250" rx="26" ry="8" fill="#1d1a24"/><path d="M336 250L452 96q34 -34 44 -18q0 50 -60 88z" fill="#fffdf6"/><path d="M340 244L470 104" fill="none" stroke-width="2.500"/></g>`;
  await tw_scene(gone,570,{W:800,H:900,bg:'#8a5c34',box:[40,80,720,800],say:'The next morning I take the scroll to the sofer. “The crack goes right through this letter. It isn’t kosher any more.”',sub:'He has another one for me, written and checked.',
   back:()=>tw_table(-340,2000,-600)+desk,
   things:()=>[{k:'gen',x:60,y:640,w:270,h:220,name:'The genizah box',dot:0,still:1,art:S8(195,850),tap:ui=>ui.say('What’s worn out is holy too. It goes into the genizah, and is buried.')},
     {k:'case',x:440,y:740,w:280,h:110,name:'My case',dot:0,still:1,art:caseS(580,800),tap:ui=>ui.say('')},
     ...(ol?[]:[{k:'old',x:100,y:430,w:230,h:120,name:'The scroll with the crack',art:roll(210,490)+`<path d="M196 462l8 12l-7 9l9 16" fill="none" stroke="#b08a52" stroke-width="4"/>`}]),
     ...(nw?[]:[{k:'new',x:470,y:430,w:230,h:120,name:'The new scroll',art:roll(580,490)+`<path d="M530 462v66M630 462v66" stroke="#3f6a7c" stroke-width="5"/>`}])],
   places:()=>({gen:[60,640,270,220,'The genizah box',1],case:[440,740,280,110,'My case',1]}),
   drop:(k,p,ui)=>{if(k==='old'&&p==='case')return no(ui,'That one isn’t kosher, so it doesn’t go back on my door.');if(k==='new'&&p==='gen')return no(ui,'This is the new one. Every letter in it is whole.');if(k==='old')ol=1;else nw=1;A.page();ui.say('');if(ol&&nw){ui.busy=1;ui.wait(700).then(()=>ui.done(1))}return true}});if(gone())return}
 await putUp('bed',1,1020,'My bedroom, with the new scroll in its case.','');if(gone())return}
