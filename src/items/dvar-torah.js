/* ===== MY DVAR TORAH: choose from what I've learnt, and share it. Asked for by Sam =====
   Noa asks on Tuesday. q: open with a question, me: open with something from my own life, say: what it says,
   take: what I'll do with it (both are good), noa: what she answers. No marks and no praise */
const DV={
 mez:{q:'Why do we put a mezuzah at the door?',me:'I used to walk past a mezuzah without thinking about it.',say:'The Torah says, “Write them on the doorposts of your house and on your gates.” The scroll inside has Shema written on it.',take:['When I go out, I’d like to remember what’s inside it.','When I come home, I’d like to stop at the door for a moment.'],noa:'I rushed past mine this morning. What do you think about when you touch yours?'},
 kel:{q:'Why do new dishes go to the mikveh?',me:'I bought a new bowl, and I couldn’t use it straight away.',say:'Before I use new glass or metal dishes, I take them to the mikveh and say a bracha. Even a bowl can be part of a mitzvah.',take:['I’d like to look at my kitchen as a place for mitzvot.','I’d like to say that bracha slowly, and not rush it.'],noa:'I have a box of new pots here. Will you come with me when I take them?'},
 order:{q:'What do I say when there are two foods in front of me?',me:'I had an apple and a yoghurt this week, and I didn’t know where to start.',say:'Each food has its own bracha. With an apple and yoghurt, Ha’etz comes first, and then Shehakol.',take:['I’d like to stop and look at my food before I eat it.','I’d like to learn the bracha for one new food each week.'],noa:'I usually eat standing up. Shall we sit down for this one?'},
 rav:{q:'How should I look at other people?',me:'Someone told me a story about a friend, and I nearly believed it.',say:'Pirkei Avot says, “Make yourself a Rabbi, find yourself a friend, and judge every person favourably.”',take:['When I hear something about a person, I’ll remember that I may not know the whole story.','When I’m not sure what to do, I’ll ask.'],noa:'It’s hard when someone has hurt you. How do you do it then?'},
 say:{q:'What do I do when a job is too big?',me:'I’ve got too much to do today. Where do I start?',say:'Rabbi Tarfon says, “You don’t have to finish the work, but you aren’t free to walk away from it.”',take:['I’ll do one part today, and leave the rest for tomorrow.','I’ll ask someone to share the work with me.'],noa:'I still have eleven boxes to unpack. I’ll do one today.'},
 bless:{q:'Why do we say thank you after we’ve eaten?',me:'I remember to be thankful when I’m hungry. I forget when I’m full.',say:'The Torah says, “You shall eat and be satisfied, and bless Hashem your God.”',take:['I’d like to stay at the table for a minute after I eat.','I’d like to say one line of Birkat Hamazon and think about what it means.'],noa:'I like that it comes after the food. Did you learn it as a song?'},
 thanks:{q:'What are the first words of my day?',me:'I used to pick up my phone before I was properly awake.',say:'Rabbi Sacks writes that “we begin each day by giving thanks.” It’s in our very first words.',get take(){return['I’d like to say '+MA()+' slowly, and think of one thing I’m thankful for.','I’d like to thank one person today, and tell them what for.']},noa:'Then I’ll start now. Thank you for coming.'}};
const dvarOpen=()=>S.day===2&&!F().dv&&(F().mz||F().mz0&&(F().chat||{}).friend===0);
/* nothing learnt yet: the shelf is open */
function needTorah(){panel(`<h2>I’d like to learn something first</h2><p>Then I’ll have something to share with ${S.who==='m'?'Ezra':'Noa'}.</p><div class="list"><button class="btn" data-a>Go to my bookshelf</button><button class="btn alt" data-b>Not now</button></div>`,null,1);on('[data-a]',()=>{shut();walk(1740,shelf)});on('[data-b]',()=>{shut();cap('')})}
/* Daniel shares it with Ezra, just the two of us, at my own table: Ezra's own words where Noa's only fit her */
const DVEZ={kel:'I’ve got a new pot I haven’t used yet. Will you come with me when I take it?',say:'I’ve got a whole cupboard to sort out. I’ll do one shelf today.',thanks:'Then I’ll start now. Thank you for the tea.'};
/* my table, with Ezra and two mugs. full: the tea is poured. The white dot is on my own mug */
function ezraTable(full){const[w,h]=META.ez3,H=500,mug=(x,y)=>`<g transform="translate(${x} ${y}) scale(.8)"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".28"/>${pic('k_mug',0,0,150,135)}${full?'<ellipse cx="55" cy="20" rx="44" ry="8" fill="#a8431f" opacity=".85"/>':''}</g>`;
 easel(1200,800,600,roomPic('kit','')+pic('ez3',600-H*w/h/2,210,H*w/h,H)+`<path d="M180 560H1020V900H180z" fill="#a5764a" stroke="#3a2417" stroke-width="6"/><path d="M188 580H1012" stroke="#c99a68" stroke-width="9"/>`+mug(432,520)+mug(652,520)+TP('cup',408,476,136,124,'My mug'));Z=[600,480,640];shulFit()}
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
/* Sam: not at her front door. We sit in her kitchen with tea */
async function dvarAt(gone){const M=S.who==='m',pal=M?'Ezra':'Noa',mine=()=>$('#shul svg').insertAdjacentHTML('beforeend',TP('cup',339,822,156,160,'My mug'));
 /* the tea is poured in front of me, and I say Shehakol with the mug in my hand (Peninei Halacha, Berakhot 8:3). Tea that is sipped slowly has no bracha after it (10:10; Sam, 31 December) */
 if(M){ezraTable(0);await tapFor('dvar','Ezra has come for tea.','',['cup']);if(gone())return;A.pour();ezraTable(1)}
 else{noaTable(0);await okay('Noa: “I’ve made tea.”','','Sit down');if(gone())return;noaTable(0,'',1);A.pour();cap('');$('#panel').innerHTML='';await wait(1500);if(gone())return;noaTable(1);mine()}
 await tapFor('dvar','','',['cup']);if(gone())return;cap('');await sayIt('shehakol');if(gone())return;sipIt();M?ezraTable(1):noaTable(1);
 await okay(M?'Ezra: “Will you tell me something you’ve learnt?”':'Noa: “Will you tell me something you’ve learnt?”','','Yes, I’ll share something');if(gone())return;
 let k,o,t;for(;;){k=await pickOne('What shall I share?','',learnt().filter(q=>DV[q]).map(q=>[q,TOPIC(q).t]));if(gone())return;const d=DV[k];
  o=await pickOne('How shall I start?','',[['q',d.q],['me',d.me]]);if(gone())return;
  await under(d.say,TOPIC(k).b.n+', '+TOPIC(k).src,[['ok','What do I take from it?',1]]);if(gone())return;
  t=await pickOne('What do I take from it?','',d.take.map((q,i)=>[i,q]));if(gone())return;
  document.body.className='pan';$('#cap').innerHTML='';const x=await new Promise(f=>{panel(`<h2>My dvar Torah</h2><div class="page" style="--c:${TOPIC(k).b.c}"><p>${d[o]}</p><p>${d.say}</p><p>${d.take[t]}</p></div><div class="list duo"><button class="btn alt" data-b>Choose again</button><button class="btn" data-a>Share it</button></div>`);on('[data-a]',()=>f(1));on('[data-b]',()=>f(0))});if(gone())return;if(x)break}
 remember('dv',k);
 A.good(3);await okay(pal+': “'+(M&&DVEZ[k]||DV[k].noa)+'”','','Talk about it');if(gone())return;await okay(M?'Ezra: “Thank you for the tea.”':'Noa: “Thank you for coming.”','',M?'See him out':'Go home')}
