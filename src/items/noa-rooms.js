/* ===== NOA'S BEDROOM AND KITCHEN: two more mezuzot, straight after the front door and under the same bracha =====
   Rabbi Melamed, Peninei Halacha, Mezuzah 6:3: several put up one after the other need one bracha */
async function moreMez(gone){const X=696,Y=500,at=q=>`<g transform="translate(${X} ${Y}) rotate(-22)">${pic('mez',-9.5,-52,19,104)}</g>`;
 for(const[k,n]of[['nr_bed','bedroom'],['nr_kit','kitchen']]){
  view(k,450,`<g id="mz"></g><g id="tp">${TP('l',95,420,130,160,'The left doorpost, higher')+TP('r',X-65,420,130,160,'The right doorpost, higher')+TP('w',X-65,700,130,160,'The right doorpost, lower')}</g><g id="hm"></g>`);lookAt(450,560,980);
  await until('mez',k==='nr_bed'?'I’m going into the bedroom. Where does this one go?':'And the kitchen, coming in from the hall?',S.day===1?'The same as the front door. Tap the place.':'',[],'r',{l:'That’s on the left as I walk in. It goes on the right.',w:'That’s too low. It belongs at the bottom of the top third.'});if(gone())return;
  put('tp','');put('mz',at());lookAt(X,Y+30,420);await wait(500);if(gone())return;
  /* I hammer these in myself too: once at the top, once at the bottom */
  const ham=(i,a)=>put('hm',`<g class="ham${a?' hit':''}" style="transform-origin:${X+150}px ${Y+330}px">${pic('h_ham',X-20,Y-(i?-30:70),250,250*META.h_ham[1]/META.h_ham[0])}</g>`);
  for(let i=0;i<2;i++){ham(i,0);put('tp',TP('ok',X-75,Y+(i?-25:-125),150,130,'Tap here with the hammer'));await pickOne(i?'And the bottom.':'First the top.','',[]);if(gone())return;put('tp','');ham(i,1);await wait(170);A.noise(900,.07,.5,0,1.2);A.tone(190,.09,.18,0,'triangle');await wait(260);if(gone())return}
  put('hm','');A.good(4);await okay(`The ${n} has its mezuzah, with the top leaning into the room.`,'',k==='nr_bed'?'Now the kitchen':'Show Noa');if(gone())return}}
/* ===== THE OPENING BETWEEN THE HALL AND THE LOUNGE: the Rabbi comes, and we go through what makes a doorway =====
   Peninei Halacha, the laws of mezuzah (ph.yhb.org.il/21-06-SS and 21-07-SS):
   7:11 a doorway is made for going into a house or a room, and has two doorposts and a lintel. With no lintel, where the ceiling runs level through both rooms,
        it is exempt, even with two posts and a door. A doorway ten handbreadths high and four wide is obligated.
   7:7  a room smaller than four amot by four (1.82 metres each way) is exempt.
   7:9  most of the Rishonim obligate a doorway without a door. In practice the mezuzah goes up without a bracha, because some (the Rambam) exempt it.
   6:7  inner rooms are like the front door: on the right of whoever comes in. Where people plainly reach one room first and go from it into the next,
        it is on the right going from the first into the second.
   The Rabbi and Noa stand in the opening, so that I see how high it is */
async function archVisit(gone){const X=740,Y=467,
  GLOW={l:'M120 222V1096',r:'M742 222V1096',t:'M112 196H786'},lit=new Set(),show=()=>put('gl',[...lit].map(k=>`<path d="${GLOW[k]}" stroke="#ffc75e" stroke-width="34" stroke-linecap="round" opacity=".6"/>`).join('')),
  posts=()=>TP('l',75,300,95,700,'The left doorpost')+TP('r',695,300,100,700,'The right doorpost');let q,c,s;
 $('#fade').style.opacity=1;await wait(500);if(gone())return;
 view('nr_open',450,`<g id="gl"></g><g id="sz"></g><g id="mz"></g><g id="ppl">${whoAt('nr_open','rb_show',245,1106)}${whoAt('nr_open','noa2',628,1112)}</g><g id="tp"></g><g id="hm"></g>`);lookAt(450,720,1250);$('#fade').style.opacity=0;A.latch();
 /* the words go under the picture while I tap the parts of the doorway, so that the lintel is clear of the box at the top */
 const low=(c,s,bad,B=[])=>kept(()=>new Promise(f=>{document.body.className='pan sh';cap('');if(bad){A.no();helped('mez');wrongCap()}panel(`<p class="und" role="status">${bad?'<b style="float:right;color:#ff9a9a;margin-left:8px">✕</b>':''}${c}${s?`<small>${s}</small>`:''}</p>${B.map((b,i)=>`<button class="btn${B.length>1?' alt':''}" data-v="${b[0]}">${b[1]}</button>`).join('')}`,0);if(shulFit)shulFit();on('[data-v]',b=>{A.tick();f(b.dataset.v)});
  $$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=q=>q.key==='Enter'&&f(e.dataset.g)})})),
  says=async(c,s,b)=>{await low(c,s,0,[['ok',b]])},asks=async(c,s,no)=>{for(let bad=0;;){const q=await low(c,s,bad,[['y','Yes'],['n','No']]);if(gone()||!no[q])return;c=no[q];s='';bad=1}};
 await says('The Rabbi has come. “A doorway needs a mezuzah. So I ask first: is this a doorway?”','','Look at it with him');if(gone())return;
 put('tp',posts()+TP('t',150,150,600,90,'The lintel, across the top'));
 c='The Rabbi: “A doorway has two doorposts. Show me.”';s='Tap each doorpost.';let bad=0;
 while(!(lit.has('l')&&lit.has('r'))){q=await low(c,s,bad);if(gone())return;s='';bad=0;if(q==='t'){c='That lies across the top. The doorposts stand at the two sides.';bad=1;continue}lit.add(q);show();A.tick();c='And the other one.'}
 c='The Rabbi: “And a lintel, across the top of them?”';s='Tap it.';
 for(;;){q=await low(c,s,bad);if(gone())return;s='';bad=0;if(q==='t')break;c='Those are the doorposts. The lintel lies across the top of them.';bad=1}lit.add('t');show();A.good(2);put('tp','');$('#panel').innerHTML='';$('#panel').classList.remove('no');
 await says('The Rabbi: “Where the ceiling runs level from one room into the next, with nothing across the top, there is no doorway and no mezuzah. This one has its lintel.”','','Go on');if(gone())return;
 lit.clear();show();lookAt(450,720,1250);put('sz','<rect x="372" y="745" width="142" height="355" fill="#ffc75e33" stroke="#ffc75e" stroke-width="7" stroke-dasharray="16 12"/><g pointer-events="none"><rect x="378" y="690" width="130" height="44" rx="22" fill="#fff6e2ee" stroke="#3a2417" stroke-width="2"/><text x="443" y="722" text-anchor="middle" font-size="30" font-weight="700" fill="#2a1c22">10 by 4</text></g>');
 await asks('The Rabbi: “Is it at least ten handbreadths high and four wide? And is the lounge at least four amot each way, which is 1.82 metres?”','Ten by four is the frame marked in the opening.',{n:'It is. The opening is far bigger than the frame, and the lounge is far bigger than 1.82 metres each way.'});if(gone())return;put('sz','');
 await asks('The Rabbi: “Is there a door?”','',{y:'There are no hinges here, and nothing to close.'});if(gone())return;
 await says('The Rabbi: “Does it need a mezuzah? Yes. Do we say the bracha? No. Most of the Rishonim hold that a doorway needs a mezuzah even with no door, and the Rambam holds that it doesn’t. So it goes up, without the bracha.”','Peninei Halacha, Mezuzah 7:9 and 7:11.','Which side?');if(gone())return;
 put('tp',TP('hall',250,1150,400,180,'The hall, where we are standing')+TP('lounge',290,800,260,110,'The lounge'));
 await until('mez','The Rabbi: “It goes on the right as we walk in. Which of these two rooms do we reach first, coming from the front door?”','Tap that room.',[],'hall',{lounge:'The front door opens into the hall. We reach the hall first, and walk from it into the lounge.'});if(gone())return;
 put('tp',posts());await until('mez','So we walk from the hall into the lounge. Which doorpost?','',[],'r',{l:'That’s on the left as I walk into the lounge. It goes on the right.'});if(gone())return;
 put('tp','');put('ppl','');put('mz',`<g transform="translate(${X} ${Y}) rotate(-22)">${pic('mez',-8.5,-46,17,92)}</g>`);lookAt(X-60,Y+40,520);await wait(500);if(gone())return;
 const ham=(i,a)=>put('hm',`<g class="ham${a?' hit':''}" style="transform-origin:${X+150}px ${Y+330}px">${pic('h_ham',X-20,Y-(i?-30:70),250,250*META.h_ham[1]/META.h_ham[0])}</g>`);
 for(let i=0;i<2;i++){ham(i,0);put('tp',TP('ok',X-75,Y+(i?-25:-125),150,130,'Tap here with the hammer'));await pickOne(i?'And the bottom.':'At the bottom of the top third, with no bracha. First the top.','',[]);if(gone())return;put('tp','');ham(i,1);await wait(170);A.noise(900,.07,.5,0,1.2);A.tone(190,.09,.18,0,'triangle');await wait(260);if(gone())return}
 put('hm','');put('ppl',whoAt('nr_open','rb_show',245,1106)+whoAt('nr_open','noa2',628,1112));lookAt(450,720,1250);A.good(5);
 await says('The Rabbi: “Now you know what to look for: two doorposts, a lintel, the size, and whether there’s a door.”','','Thank you, Rabbi')}
/* Noa's home, from the front door to the Rabbi's visit. It is all here, and nowhere else */
async function atNoa(gone){const D=S.day===1,noa=n=>put('noa',n?pic('noa'+n,...{1:[385,640],2:[345,640],3:[420,640]}[n],...(w=>[600*w[0]/w[1],600])(META['noa'+n])):''),MZ=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${pic('mez',-9.5,-52,19,104)}</g>`,L=240,Rr=666,Y=630;
 view('noadoor',450,'<g id="noa"></g><g id="mz"></g><g id="tp"></g><g id="hm"></g>');lookAt(450,860,1000);A.latch();noa(1);await okay('Noa: “You’re here! Come and see my new home. This is the mezuzah.”',S.who==='m'?'Leah and Josh have come to help too.':'','Let me see it');noa(2);
 await mezCaseBy(D);if(gone())return;view('noadoor',450,'<g id="noa"></g><g id="mz"></g><g id="tp"></g><g id="hm"></g>');noa(0);lookAt(450,760,1150);
 put('tp',TP('l',L-70,430,140,560,'The left doorpost')+TP('r',Rr-60,430,140,560,'The right doorpost'));
 await until('mez','Which side of the door?',D?'It goes on the right as I walk in.':'Tap a doorpost.',[],'r',{l:'That’s on the left as I walk in. The mezuzah goes on the right as I walk in.'});
 lookAt(Rr-60,680,760);put('tp',[['a',470],['b',Y],['c',860]].map(q=>TP(q[0],Rr-60,q[1]-60,120,120,{a:'Near the top',b:'About shoulder height',c:'Halfway down'}[q[0]])).join(''));
 await until('mez','Where on this doorpost?',D?'At the bottom of the top third of the doorway, which is about shoulder height.':'',[],'b',{a:'That’s too high. It belongs at the bottom of the top third of the doorway.',c:'That’s too low. It belongs in the top third of the doorway.'});put('tp','');lookAt(Rr-30,Y,380);
 /* the slant shows on the door as you choose it */
 let r=0;const turn=()=>{put('mz',MZ(Rr,Y,r));put('hm',pic('h_ham',Rr+20,Y+95,250,250*META.h_ham[1]/META.h_ham[0]));put('tp',TP('turn',Rr-60,Y-80,120,160,'The mezuzah, to turn it')+TP('fix',Rr+15,Y+105,130,150,'The hammer, to fix it here'))};turn();
 for(;;){const q=await pickOne(atNoa.c||'I turn it until it leans the right way. Then I take the hammer.',D&&!atNoa.c?'Ashkenazim slant it, with the top towards the inside of the house.':'',[]);if(gone())return;if(q==='turn'){A.tick();r=r===0?22:r===22?-22:0;atNoa.c=['The top leans towards the house.','It’s straight up.','The top leans towards the street.'][(r+22)/22];turn();continue}if(q!=='fix')continue;if(r===-22)break;A.no();helped('mez');wrongCap();atNoa.c=r?'The top should lean the other way, towards the house.':'Many Sephardim put it up straight. Noa and I are Ashkenazi, so we slant it.'}put('tp','');put('hm','');atNoa.c='';A.good(3);
 lookAt(450,860,1000);noa(2);await okay('Noa: “Will you put it up for me?”',D?'I say the bracha first, and then I fix it straight away. For Noa’s home I say “al kevi’at mezuzah”. In my own home I’d say “likboa mezuzah”.':'','Say the bracha');noa(0);await sayIt('likboa');if(gone())return;lookAt(Rr,Y+40,440);
 const ham=a=>put('hm',`<g class="ham${a?' hit':''}" style="transform-origin:${Rr+150}px ${Y+330}px">${pic('h_ham',Rr-20,Y-(ham.n<2?70:-30),250,250*META.h_ham[1]/META.h_ham[0])}</g>`);ham.n=0;
 for(let i=0;i<4;i++){ham.n=i;ham(0);put('tp',TP('ok',Rr-75,Y+(i<2?-125:-25),150,130,'Tap here with the hammer'));await pickOne(i<2?'Now I fix the top.':'And now the bottom.','',[]);put('tp','');ham(1);await wait(170);A.noise(900,.07,.5,0,1.2);A.tone(190,.09,.18,0,'triangle');await wait(260);if(gone())return}
 put('hm','');A.good(5);await okay('It’s up, inside the doorway, with the top leaning into the house.','One bracha covers all the mezuzot I put up now. I go straight on, without chatting in between.','Next, the bedroom');if(gone())return;await moreMez(gone);if(gone())return;view('noadoor',450,`<g id="noa"></g><g id="mz">${MZ(Rr,Y,-22)}</g><g id="tp"></g><g id="hm"></g>`);lookAt(450,860,1000);noa(3);await okay('Noa: “They’re all up!”','She touches the mezuzah and kisses her fingers.'+(S.who==='m'?' Josh: “Mazal tov, Noa!”':''));if(gone())return;noa(1);
 /* one more look round. The bathroom is clear. The opening without a door is asked, and the Rabbi comes and rules on it */
 noa(1);await until('mez','Noa: “What about this one?” The bathroom.','',[['y','“It needs a mezuzah”'],['n','“It doesn’t need one”'],['q','“Let’s ask the Rabbi”']],'n',{y:'We don’t put a mezuzah on a bathroom.',q:'We could ask, but this one is clear. A bathroom doesn’t have one.'});if(gone())return;await okay('We don’t put a mezuzah on a bathroom.');if(gone())return;
 view('nr_open',450,'');lookAt(450,700,1150);const un='I’m not sure. It has two doorposts and a lintel, but no door. This is one to ask about.';
 await until('mez','Noa: “What about this one?” The opening between the hall and the lounge. It has no door.','',[['y','“It needs a mezuzah”'],['n','“It doesn’t need one”'],['q','“Let’s ask the Rabbi”']],'q',{y:un,n:un});if(gone())return;
 await askPhoto('There’s no door in this opening. Does it need a mezuzah?','nr_open','Thank you for the photo. I’m nearby, so I’ll come past now and we’ll look at it together.');if(gone())return;
 await archVisit(gone);if(gone())return;
 view('noadoor',450,`<g id="noa"></g><g id="mz">${MZ(Rr,Y,-22)}</g>`);lookAt(450,860,1000);noa(3);await okay('Noa: “Thank you! My front door, my bedroom, my kitchen and my lounge all have their mezuzot.”','','Go home')};
/* the book says what to look for in a doorway, where it said only to ask */
{const p=BOOKS.find(b=>b.id==='sa').l.find(l=>l.id==='mez').p.find(p=>p.h==='Which rooms');p.t[1]='A doorway has two doorposts and a lintel across the top. I look for those, and for a door.'}

/* Noa's hall table: the empty case, what the sofer wrote, and a printed sheet. The scroll has the lines of Shema as strokes, since holy words aren't drawn small */
async function mezCaseBy(D){let inn=0;const L='stroke="#3a2417" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',roll=(x,y)=>`<g transform="translate(${x} ${y})" ${L}><path d="M-70 -14H70V14H-70Z" fill="#efe0bd"/><ellipse cx="70" cy="0" rx="6" ry="14" fill="#d8c393"/><path d="M-30 -14V14" stroke="#8a5f34" stroke-width="3"/></g>`;
 return byHand({W:800,H:800,box:[20,60,760,690],bg:'#a8794c',say:'The case is empty. I put the mezuzah inside it.',sub:D?'The scroll is the mezuzah. The case only protects it.':'',
  back:()=>`<path d="M-2400 60H3200" stroke="#8a5f34" stroke-width="6"/><g transform="translate(400 620)"><ellipse cy="64" rx="230" ry="14" fill="#2a1408" opacity=".25"/><path d="M-220 -52H220Q240 -52 240 -30V34Q240 56 220 56H-220Q-240 56 -240 34V-30Q-240 -52 -220 -52Z" fill="#9fb3c4" ${L}/><path d="M-196 -30H196V34H-196Z" fill="#5d7183" ${L}/></g>${inn?roll(400,622):''}`,
  things:()=>inn?[]:[{k:'scroll',x:70,y:120,w:290,h:330,name:'A parchment, written by hand by a sofer',art:`<path d="M84 150Q215 132 346 150V426Q215 444 84 426Z" fill="#efe0bd" ${L}/>${[...Array(11)].map((_,i)=>{const y=180+i*22;return`<path d="M${i===10?210:110} ${y}H320" stroke="#2a1c22" stroke-width="9" stroke-dasharray="${13+i%3*3} 6 ${9+i%4*2} 5" opacity=".85"/>`}).join('')}<g transform="translate(330 170) rotate(28)"><path d="M0 0Q-26 -70 6 -130Q34 -70 0 0Z" fill="#fff6e2" ${L}/><path d="M2 -110V34" stroke="#3a2417" stroke-width="4"/></g>`},
   {k:'print',x:440,y:120,w:290,h:330,name:'A printed copy of the words',art:`<path d="M456 140H716V436H456Z" fill="#fff" ${L}/><text x="586" y="180" text-anchor="middle" font-size="21" font-weight="700" fill="#2a1c22">Printed copy</text>${[...Array(9)].map((_,i)=>`<path d="M484 ${212+i*22}H${i===8?590:688}" stroke="#77707c" stroke-width="5"/>`).join('')}`}],
  places:()=>({case:[150,556,500,130,'The case']}),
  drop:(k,to,ui)=>{if(k==='print')return ui.say('A printed copy isn’t a mezuzah. A sofer writes the words by hand, on parchment.','',1);inn=1;ui.busy=1;A.page();A.good(2);ui.say('I roll it up, and slide it into the case.','Both of its paragraphs are from Shema, and both speak about the mezuzah.');ui.wait(2400).then(()=>ui.done());return true}})}
