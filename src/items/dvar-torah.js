/* ===== MY DVAR TORAH: choose from what I've learnt, and share it. Asked for by Sam =====
   Noa asks on Tuesday. q: open with a question, me: open with something from my own life, say: what it says,
   take: what I'll do with it (both are good), noa: what she answers. No marks and no praise */
const DV={
 mez:{q:'Why do we put a mezuzah at the door?',me:'I used to walk past a mezuzah without thinking about it.',say:'The Torah says, “Write them on the doorposts of your house and on your gates.” The scroll inside has Shema written on it.',take:['When I go out, I’d like to remember what’s inside it.','When I come home, I’d like to stop at the door for a moment.'],noa:'I rushed past mine this morning. What do you think about when you touch yours?'},
 kel:{q:'Why do new dishes go to the mikveh?',me:'I bought a new bowl, and I couldn’t use it straight away.',say:'Before I use new glass or metal dishes, I take them to the mikveh and say a bracha.',take:['I’d like to look at my kitchen as a place for mitzvot.','I’d like to say that bracha slowly, and not rush it.'],noa:'I have a box of new pots here. Will you come with me when I take them?'},
 order:{q:'What do I say when there are two foods in front of me?',me:'I had an apple and a yoghurt this week, and I didn’t know where to start.',say:'Each food has its own bracha. With an apple and yoghurt, Ha’etz comes first, and then Shehakol.',take:['I’d like to stop and look at my food before I eat it.','I’d like to learn the bracha for one new food each week.'],noa:'I usually eat standing up. Shall we sit down for this one?'},
 rav:{q:'How should I look at other people?',me:'Someone told me a story about a friend, and I nearly believed it.',say:'Pirkei Avot says, “Make yourself a Rabbi, find yourself a friend, and judge every person favourably.”',take:['When I hear something about a person, I’ll remember that I may not know the whole story.','When I’m not sure what to do, I’ll ask.'],noa:'It’s hard when someone has hurt you. How do you do it then?'},
 say:{q:'What do I do when a job is too big?',me:'I’ve got too much to do today. Where do I start?',say:'Rabbi Tarfon says, “You don’t have to finish the work, but you aren’t free to walk away from it.”',take:['I’ll do one part today, and leave the rest for tomorrow.','I’ll ask someone to share the work with me.'],noa:'I still have eleven boxes to unpack. I’ll do one today.'},
 bless:{q:'Why do we say thank you after we’ve eaten?',me:'I remember to be thankful when I’m hungry. I forget when I’m full.',say:'The Torah says, “You shall eat and be satisfied, and bless Hashem your God.”',take:['I’d like to stay at the table for a minute after I eat.','I’d like to say one line of Birkat Hamazon and think about what it means.'],noa:'I like that it comes after the food. Did you learn it as a song?'},
 thanks:{q:'What are the first words of my day?',me:'I used to pick up my phone before I was properly awake.',say:'Rabbi Sacks writes that “we begin each day by giving thanks.” It’s in our very first words.',get take(){return['I’d like to say '+MA()+' slowly, and think of one thing I’m thankful for.','I’d like to thank one person today, and tell them what for.']},noa:'Then I’ll start now. Thank you for coming.'}};
const dvarOpen=()=>S.day===2&&!F().dv&&(F().mz||F().mz0&&(F().chat||{}).friend===0);
/* nothing learnt yet: the shelf is open */
function needTorah(){cap('I’d like to learn something first.',`Then I’ll have something to share with ${S.who==='m'?'Ezra':'Noa'}.`);walk(1740,()=>shelf())}
/* Daniel shares it with Ezra, just the two of us, at my own table: Ezra's own words where Noa's only fit her */
const DVEZ={kel:'I’ve got a new pot I haven’t used yet. Will you come with me when I take it?',say:'I’ve got a whole cupboard to sort out. I’ll do one shelf today.',thanks:'Then I’ll start now. Thank you for the tea.'};
/* my table, with Ezra on the other side of it. mugs: 0 empty, 1 poured, for his and mine. n: which painting of Ezra */
const dv_mug=(x,y,full,k=.8)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".28"/>${pic('k_mug',0,0,150,135)}${full?'<ellipse cx="55" cy="20" rx="44" ry="8" fill="#a8431f" opacity=".85"/>':''}</g>`,
 dv_ezra=(n,his,mine)=>{const[w,h]=META['ez'+n],H=500;return '<rect x="-3000" y="-3000" width="8000" height="3178" fill="#e8ddcc"/>'+`<g data-near="1"><g transform="translate(600 560) scale(1.35) translate(-600 -560)">${roomPic('kit','')}</g>${pic('ez'+n,600-H*w/h/2,210,H*w/h,H)}</g>`+`<path d="M-2000 560H3200V3000H-2000z" fill="#a5764a" stroke="#3a2417" stroke-width="6"/><path d="M-2000 580H3200" stroke="#c99a68" stroke-width="9"/>${[700,840,980,1120,1260].map(y=>`<path d="M-2000 ${y}H3200" stroke="#8a5c38" stroke-width="3" opacity=".5"/>`).join('')}`+'<g data-near="1">'+(his<0?'':dv_mug(318,520,his))+(mine<0?'':dv_mug(752,520,mine))+'</g>'};
/* a small drawing that stands in for a painting that isn't made yet, so that the shared meal can stand it on its table. Should move into meal.js */
const standIn=(k,w,h,svg)=>{if(!IMG[k]){IMG[k]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${svg}</svg>`);META[k]=[w,h]}return k};
/* I choose by tapping the thing. Anything that isn't in ok gets its reason, with the red outline. Should move into meal.js, beside its own tap */
async function tapFor(k,c,sub,ok,why={}){let q;for(;;){q=await pickOne(c,sub,[]);if(ok.includes(q))break;A.no();helped(k);wrongCap();c=why[q]||why.x||c;sub=''}A.tick();return q}
const sipIt=()=>{for(let i=0;i<2;i++)A.noise(420,.12,.1,i*.24,.7,'lowpass',700)};
/* Food and drink away from a laid table: on a step, on the floor, at a restaurant. Should move into meal.js.
   o.things: [id, its bracha, 1 if it is drunk]. o.draw(left) paints the place, with a .tp for each thing that is still there.
   o.c: what stands over the picture at the start. o.k: the step a mistake is counted under. o.after: the brachot afterwards, if they aren't the usual ones.
   Peninei Halacha, Berakhot: 9:8 the order (Mezonot, Hagafen, Ha'etz, Ha'adamah, Shehakol); 9:5 one bracha covers the rest of its kind that is in front of me;
   10:2 and 10:4 afterwards Al Hamichyah for grain and Borei Nefashot for the rest; 10:10 a drink has a bracha after it when a revi'it is drunk without stopping */
async function nosh(gone,o){const left=o.things.map(t=>t[0]),B=Object.fromEntries(o.things.map(t=>[t[0],t[1]])),wet=Object.fromEntries(o.things.map(t=>[t[0],t[2]])),said=[];let q,c=o.c||'';
 const ate=id=>{wet[id]?sipIt():[0,1,2].forEach(i=>A.noise(1500,.12,.14,i*.2,.8));left.splice(left.indexOf(id),1);o.draw(left)};
 for(const b of['mezonot','hagafen','haetz','haadamah','shehakol']){const has=left.filter(id=>B[id]===b);if(!has.length)continue;
  o.draw(left);q=await tapFor(o.k,c,'',has,Object.fromEntries(left.map(id=>[id,`${SAY[b].n} comes before ${SAY[B[id]].n}.`])));if(gone())return;c='';
  cap('');await sayIt(b);if(gone())return;said.push(b);
  for(;;){ate(q);const l=left.filter(id=>B[id]===b);if(!l.length)break;q=await tapFor(o.k,`${SAY[b].n} covers this too.`,'',l,{x:`${SAY[b].n} covers what is left of its kind. That comes first.`});if(gone())return}}
 cap('');for(const a of o.after||[...said.includes('mezonot')?['hamichyah']:[],...said.some(b=>b!=='mezonot')?['nefashot']:[]]){await sayIt(a);if(gone())return}
 return said}
/* Sam: not at her front door. We sit in her kitchen with tea. At mine, I pour for Ezra.
   Sam, 1 January 2027: do, don't show. The books I've learnt from are on the table. I pick one up, say how I start, show what it says with the thing in front of us, and say what I take from it */
async function dvarAt(gone){const M=S.who==='m',pal=M?'Ezra':'Noa',him=M?'him':'her',told=[];let n=M?1:0,sip=0;
 /* where the small things stand on this table, and how much of the picture stays in sight */
 const G=M?{W:1200,H:800,box:[284,205,632,790],X:310,Y:668,z:.97,bg:'#a5764a'}:{W:900,H:1350,box:[120,405,720,735],X:138,Y:800,z:1.03,bg:'#b9824c'},
  back=()=>M?dv_ezra(n,1,1):pic('ntab',0,0,900,1350)+dv_mug(560,672,1,.5)+dv_mug(716,760,1,.66),
  still=near=>box7(G.W,G.H,`<rect x="-3000" y="-3000" width="8000" height="8000" fill="${G.bg}"/>`+back(),near?[G.box[0],G.box[1]-(M?0:130),G.box[2],M?440:520]:G.box);
 /* the tea is poured, and I say Shehakol with the mug in my hand (Peninei Halacha, Berakhot 8:3). Tea that is sipped slowly has no bracha after it (10:10; Sam, 31 December) */
 if(M){const cup=[0,0];await handsOn({...G,box:[284,205,632,620],say:'Ezra has come for tea. I pour.',back:()=>dv_ezra(1,-1,-1),
   things:()=>[...[0,1].map(i=>({k:'mug'+i,x:i?735:305,y:505,w:150,h:130,dot:0,name:i?'My mug':'Ezra’s mug',art:dv_mug(i?752:318,520,cup[i]),tap:ui=>{if(!cup[i])pour(i,ui)}})),{k:'kettle',x:500,y:640,w:210,h:180,name:'The kettle',art:bd_kettleS(600,808,1.12)}],
   places:()=>Object.fromEntries([0,1].filter(i=>!cup[i]).map(i=>['in'+i,[i?735:305,500,150,140,i?'My mug':'Ezra’s mug']])),drop:(k,p,ui)=>{pour(+p[2],ui);return true}});
  function pour(i,ui){cup[i]=1;A.pour();ui.say('');ui.draw();if(cup[0]&&cup[1]){ui.busy=1;setTimeout(()=>ui.done(),1100)}}}
 else{noaTable(0);await okay('Noa: “I’ve made tea.”','','Sit down');if(gone())return;noaTable(0,'',1);A.pour();cap('');$('#panel').innerHTML='';await wait(1500)}
 if(gone())return;n=2;still();$('#shul svg').insertAdjacentHTML('beforeend',M?TP('cup',735,505,150,130,'My mug'):TP('cup',706,750,120,110,'My mug'));
 await tapFor('dvar','','',['cup']);if(gone())return;cap('');await sayIt('shehakol');if(gone())return;sipIt();
 let c=pal+': “Will you tell me something you’ve learnt?”',say='';
 for(;;){const ks=learnt().filter(q=>DV[q]&&!told.includes(q)),bs=[...new Set(ks.map(k=>TOPIC(k).b))],w=Math.min(118,590/Math.max(1,bs.length));let k;
  if(!ks.length)break;
  k=await handsOn({...G,say:c,sub:told.length?'I pick up another book, or finish my tea.':'',back,
   things:()=>[...bs.map((b,i)=>{const x=300+(i-(bs.length-1)/2)*w,X=G.X+(x-w/2+3)*G.z,Y=G.Y+60*G.z;return{k:'bk_'+b.id,x:X,y:Y,w:(w-6)*G.z,h:170*G.z,dot:0,name:b.n,art:`<g transform="translate(${G.X} ${G.Y}) scale(${G.z})">${bd_book(b,x,222,w-10,158)}</g>`,tap:ui=>{A.page();ui.done(b.id)}}}),...(told.length?[{k:'cup',x:M?735:706,y:M?505:750,w:M?150:120,h:M?130:110,name:'My mug, to finish my tea',tap:ui=>{sipIt();ui.done('cup')}}]:[])]});if(gone())return;
  if(k==='cup')break;
  {const b=bs.find(q=>q.id===k),l=ks.filter(q=>TOPIC(q).b===b);k=l[0];
   if(l.length>1){k=await handsOn({...G,say:'Which page?',back:()=>back()+`<g transform="translate(${G.X} ${G.Y}) scale(${G.z})">${bd_sh(300,306,290)}<g ${BDL}><path d="M4 -10h592v312h-592z" fill="${b.c}"/><path d="M14 0h572v292h-572z" fill="#fffaf0"/></g></g>`,
     things:()=>l.slice(-4).map((t,i,a)=>{const h=Math.min(92,284/a.length),y=4+i*h;return{k:'pg_'+t,x:G.X+20*G.z,y:G.Y+y*G.z,w:560*G.z,h:h*G.z,dot:0,name:TOPIC(t).t,art:`<g transform="translate(${G.X} ${G.Y}) scale(${G.z})"><path d="M36 ${y+h-5}H564" stroke="#b9a88a" stroke-width="3" stroke-dasharray="3 8"/><circle cx="52" cy="${y+h/2}" r="9" fill="#c98a1c"/><text x="78" y="${y+h/2+10}" font-size="29" font-weight="600" font-family="Lexend,sans-serif" fill="#33261a">${TOPIC(t).t}</text></g>`,tap:ui=>{A.page();ui.done(t)}}})});if(gone())return}}
  const d=DV[k],T=TOPIC(k);still(1);
  const o=await pickOne('How shall I start?','',[['q',d.q],...d.me?[['me',d.me]]:[]]);if(gone())return;
  await boardAt((BD[k]?()=>BD[k](1):BD_TURN(T))(),{...G,back,k:'dvar',c:d.say,sub:T.b.n+', '+T.src});if(gone())return;
  still(1);await pickOne('What do I take from it?','',d.take.map((q,i)=>[i,q]));if(gone())return;
  if(!told.length)remember('dv',k);told.push(k);A.good(3);n=n===3?2:3;c=pal+': “'+(M&&DVEZ[k]||d.noa)+'”'}
 if(M)n=1;still(1);if(told.length&&!/Will you tell/.test(c)&&!learnt().some(q=>DV[q]&&!told.includes(q))){await okOn(c,'','My mug of tea',M?[735,505,150,130]:[706,750,120,110]);if(gone())return;sipIt()}
 await okay(M?'Ezra: “Thank you for the tea.”':'Noa: “Thank you for coming.”','',M?'See him out':'Go home')}
