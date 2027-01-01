/* a work meeting on Tuesday. Sam, after playing it: the conflict is the morning itself, davening at shul and moving the meeting, or davening at home and being there early.
   Nothing sends me to learn about lashon hara on the way to work, and nobody gossips there. The painter stays: Sam's book 6.16, and Peninei Halacha, Likutim B 1:11 to 13.
   The minyan, Peninei Halacha, Tefillah 2:4: "מצווה מדברי חכמים להתפלל במניין". "הנצרך לטפל בדחיפות בשמירת עסקיו או רכושו, ואם לא יעשה כן, יפסיד ממון, רשאי להתפלל ביחיד כדי למנוע מעצמו הפסד.
   אבל סוחרים ובעלי מלאכה, צריכים להפסיק ממלאכתם כדי להתפלל במניין, למרות שבזמן הליכתם לתפילה במניין לא יוכלו להמשיך לעבוד ולהרוויח. ורק במקרה מיוחד שאם ילך למניין ייגרם לו הפסד משמעותי או אבדן רווח גדול במיוחד, רשאי להתפלל ביחיד".
   So Daniel asks Megan to move the meeting, which costs nothing. His other reply gets a reason and another try. Whether a meeting that could not move would count as a loss is a question for Sam, and it isn't played.
   For Rachel there is no clash. Sam: "I don't think this needs to be an issue for Rachel". Megan asks her for 8:30, and she says yes.
   f.chat.work: 0, the meeting at 8:30. 1, Daniel answered late, after davening at home. f.wlate: I answered only after davening, so my reply says what I did */
/* Rachel used to have two replies here. A save from then may still hold the second, so both places say the same */
const workChat=()=>{const l=F().wlate,yes=['Yes, 8:30 is fine.','Great. See you then.'];return M()?['Work · Megan','Morning! Can we meet at 7:30 today to plan the week?',[[l?'I’ve just come from shul. Can we meet at 8:30?':'I’ll be at shul until 8:00. Can we meet at 8:30?','8:30 is fine. See you then.'],[l?'I’ve davened at home. I’m coming now.':'I’ll be there at 7:30.',l?'Thanks. See you soon.':'Thanks. See you at 7:30.']]]:['Work · Megan','Morning! Can we meet at 8:30 today to plan the week?',[yes,yes]]};
const WORK_SRC='<i>Peninei Halacha, Tefillah 2:4</i>',
 workNote=()=>M()?'Praying with a minyan is a mitzvah from the Sages. I may pray alone when going to shul would cause me a real loss.'+WORK_SRC:'';
/* Megan's message is there before davening. Once I've davened without answering, the only reply is the one that says what I did */
function workThread({show,wire,av,bub,typing}){const f=F(),said=f.chat,d=said.work,after=M()&&!!f.davened&&d==null,[n,t,a]=workChat(),late=[['I’ve just come from shul. Can we meet at 8:30?'],['I’ve davened at home. I’m coming now.']],op=after?[f.home?1:0]:M()?a.map((q,i)=>i):[0];
 const foot=d==null?`<div class="rs"><small id="why" role="status">${after||!M()?'Choose a reply':'Shacharit at shul is at 7:00, and it ends at about 8:00.'}</small>${op.map(i=>`<button data-r="${i}">${(after?late:a)[i][0]}</button>`).join('')}</div>`:`<div class="rs"><small id="why" class="end">${f.wlate?'':workNote()}</small>${f.davened&&going('work')?'<button data-ms2="work">Go to work now</button>':LS.pr&&!f.davened&&!f.work?'<button data-wk>Go on to the meeting</button>':''}</div>`;
 show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>${av('work')}<b>${n}</b></div><div class="ms1"><small class="dy">Today</small>${bub(t)}${d!=null?bub(a[d][0],1)+`<div id="rp">${bub(a[d][1])}</div>`:''}</div>${foot}</div>`,1);wire();const m=$('#panel .ms1');m.scrollTop=9999;
 on('[data-ms2]',()=>{shut();mission('work')});
 /* a practice chapter goes from the reply to the meeting: the davening I chose is taken as done */
 on('[data-wk]',()=>{f.davened=1;if(d)f.home=1;S.t=Math.max(S.t,d?445:505);save();shut();mission('work')});
 on('[data-r]',b=>{const i=+b.dataset.r;if(M()&&i&&!after){A.no();helped('work');shake(b);b.disabled=true;const w=$('#why');w.innerHTML='I haven’t asked Megan yet. Praying with a minyan is a mitzvah from the Sages, and I stop my work to go. I may pray alone when going would cause me a real loss.'+WORK_SRC;w.classList.add('no');$('.rs').scrollTop=0;m.scrollTop=9999;return}
  said.work=i;if(after)f.wlate=1;S.t+=1;save();A.tone(880,.12,.08);workThread({show,wire,av,bub,typing});const r=$('#panel .rs');r.style.visibility='hidden';typing($('#rp'),workChat()[2][i][1],()=>{r.style.visibility=''})})}
BOOKS.splice(BOOKS.findIndex(b=>b.id==='mb')+1,0,{id:'cc',n:'Chafetz Chaim',he:'חפץ חיים',c:'#8a5a2b',l:[
 {id:'work',t:'Speaking about other people',src:'Vayikra 19:16',p:[
  {he:'לֹא תֵלֵךְ רָכִיל בְּעַמֶּיךָ, לֹא תַעֲמֹד עַל דַּם רֵעֶךָ',en:'Do not go about carrying tales among your people. Do not stand by your neighbour’s blood.'},
  {h:'Lashon hara',qt:[['אָסוּר לְסַפֵּר בִּגְנוּת חֲבֵרוֹ אֲפִלּוּ עַל אֱמֶת גָּמוּר','“It is forbidden to speak in shame of another person, even when it is completely true.”','Chafetz Chaim, Lashon Hara 1:1']],t:['Lashon hara is saying something true that makes people think less of someone, without a good reason.','I don’t listen to it either, and believing it is worse.']},
  {h:'When I may speak',qt:[['שֶׁלֹּא יַגְדִּיל הָעַוְלָה יוֹתֵר מִמַּה שֶּׁהִיא','“He must not make the wrong greater than it is.”','Chafetz Chaim, Lashon Hara 10:2']],t:['I may speak to protect someone from harm. I say only what’s true and what I saw myself. I don’t exaggerate, and I don’t say more than they need.','Before I speak about someone who isn’t there, I ask what the words are for.']}]},CW_PAGE]});
/* ----- the board: two weeks, and everyone's cards. I pin up the days I'm away, and the team and I find room for the rest.
   Sam, 1 January 2027: do, don't show. The halachah: on Friday I stop work two and a half hours before sunset (Shabbat 2:8, "זמן האיסור הוא משעת מנחה קטנה, כלומר בשעתיים וחצי
   (הזמניות) שלפני שקיעת החמה", and it names work at a computer); on Erev Pesach from midday (Pesach 13:1, "אסור לעשות מלאכה חשובה מחצות יום י״ד"); on Yom Tov I don't work (Moadim 3:1).
   The second week is the week of Pesach as it falls in 2027: Erev Pesach on a Wednesday, Yom Tov on the Thursday and the Friday ----- */
/* the cards are taller on a tall phone */
let WBh=82;
const WB_D=['Monday','Tuesday','Wednesday','Thursday','Friday'],WB_I='stroke="#3a2417" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',
 /* a place on the board: the week, the day, and a for the morning or p for the afternoon */
 wbAt=s=>[64+s[1]*131,(s[0]==='1'?0:68+2*(WBh+8))+(s[2]==='p'?60+WBh:52)],
 WB_FACE={megan:[152,735],sipho:[320,700],adam:[522,695],leila:[752,728]},
 WB={shab:['Shabbat','','<path d="M-15 10h10v-20h-10zM5 10h10v-20h-10z" fill="#fffaf0"/><path d="M-10 -12q-6 -8 0 -15q6 7 0 15zM10 -12q-6 -8 0 -15q6 7 0 15z" fill="#f2b33d"/><path d="M-21 12h42" stroke-width="4"/>'],
  erev:['Erev Pesach','','<path d="M14 -22L-2 -2" stroke="#8a5a2c" stroke-width="5"/><path d="M-8 -6L6 6L-8 16Q-18 14 -20 2z" fill="#e0b45a"/>'],
  yt1:['Yom Tov','','<rect x="-18" y="-18" width="36" height="32" rx="3" fill="#e9c98c"/><path d="M-10 -10v.1M0 -10v.1M10 -10v.1M-10 -2v.1M0 -2v.1M10 -2v.1M-10 6v.1M0 6v.1M10 6v.1" stroke-width="4"/>'],
  clients:['Clients','sipho','<rect x="-19" y="-18" width="38" height="25" rx="3" fill="#fff"/><path d="M-12 1l8 -9l7 6l9 -11M0 7v8M-9 16h18" fill="none"/>'],
  move:['Office move','megan','<path d="M-18 -8h36v24h-36z" fill="#cf9a5c"/><path d="M-18 -8l6 -9h24l6 9M0 -17v20" fill="none"/>'],
  stock:['Stocktake','leila','<rect x="-14" y="-18" width="28" height="34" rx="3" fill="#fff"/><path d="M-8 -8h16M-8 0h16M-8 8h9M-5 -19h10" fill="none"/>'],
  lunch:['Team lunch','','<ellipse rx="12" ry="12" cy="-1" fill="#fff"/><path d="M-20 -16v30M20 -16v30M-24 -16v10h8v-10" fill="none"/>'],
  away:['Leila off','leila','<ellipse rx="9" ry="9" cy="-2" fill="#f7c948"/><path d="M0 -20v4M0 12v4M-18 -2h4M14 -2h4M-13 -15l3 3M10 9l3 3M13 -15l-3 3M-10 9l-3 3" fill="none"/>'],
  paint:['Ask him first','leila','<path d="M-4 -18h8v16h-8z" fill="#a9744a"/><path d="M-11 -2h22v8h-22z" fill="#b9bec8"/><path d="M-10 6h20v11q-10 -5 -20 0z" fill="#6f9fc4"/>']};
WB.yt2=WB.yt1;
/* one card, 122 by WBh. A whole day of Yom Tov is a tall one. f: whose card it is, by their face from the painting */
/* the face is a pattern and not a clip, so that the card is no bigger to the finger than it looks */
function wbCard(k,x,y,tall){const[n,who,ic]=WB[k],mine=!who&&k!=='lunch',h=tall?2*WBh+8:WBh,e=(WBh-82)/2,f=WB_FACE[who];return`<g transform="translate(${x} ${y})"><rect x="3" y="5" width="122" height="${h}" rx="7" fill="#3a2417" opacity=".22"/><rect width="122" height="${h}" rx="7" fill="${mine?'#bcd6ef':k==='lunch'?'#f3e2a9':{megan:'#bfe0da',sipho:'#e3d3c4',leila:'#d3e0b4'}[who]}" ${WB_I}/>
 <g transform="translate(${f?40:61} ${tall?WBh-8:32+e}) scale(${WBh>90&&!f?1.3:1})" ${WB_I}>${ic}</g>${f?`<pattern id="wf_${k}" patternUnits="userSpaceOnUse" x="71" y="${11+e}" width="42" height="42"><image href="${IMG.work}" x="${21-f[0]*.36}" y="${22-f[1]*.36}" width="324" height="486"/></pattern><ellipse cx="92" cy="${32+e}" rx="21" ry="21" fill="url(#wf_${k})" ${WB_I}/>`:''}
 <text x="61" y="${tall?WBh+46:WBh-10}" text-anchor="middle" font-size="${n.length>9?19:22}" font-weight="700" fill="#2a1c16">${n}</text><ellipse cx="61" cy="3" rx="6" ry="6" fill="#c8402f" ${WB_I}/></g>`}
/* the board itself: 720 wide, with the cards that are on it */
function wbBoard(on1={}){const Y2=68+2*(WBh+8),BH=Y2+242+2*(WBh-82),wk=(y,t)=>`<text x="10" y="${y+23}" font-size="23" font-weight="700" fill="#3a2417">${t}</text>${WB_D.map((d,i)=>`<text x="${125+i*131}" y="${y+46}" text-anchor="middle" font-size="22" font-weight="700" fill="#5a3a24">${d.slice(0,3)}</text>`).join('')}${['am','pm'].map((d,i)=>`<text x="32" y="${y+59+WBh/2+i*(WBh+8)}" text-anchor="middle" font-size="21" font-weight="700" fill="#5a3a24">${d}</text>`).join('')}${[0,1].map(r=>WB_D.map((_,i)=>`<rect x="${62+i*131}" y="${y+50+r*(WBh+8)}" width="126" height="${WBh+4}" rx="6" fill="#fbf3df" opacity=".75"/>`).join('')).join('')}`;
 return`<rect x="-14" y="-14" width="748" height="${BH+28}" rx="12" fill="#8a5a30" stroke="#3a2417" stroke-width="5"/><rect width="720" height="${BH}" rx="4" fill="#e3c08c" stroke="#3a2417" stroke-width="3"/>${wk(0,'This week')}${wk(Y2,'The week of Pesach')}
 <path d="M70 60L180 ${44+WBh}M180 60L70 ${44+WBh}M70 ${68+WBh}L180 ${52+2*WBh}M180 ${68+WBh}L70 ${52+2*WBh}" stroke="#b9a07a" stroke-width="5" stroke-linecap="round"/>${Object.entries(on1).map(([s,k])=>wbCard(k,...wbAt(s),/^yt/.test(k))).join('')}`}
async function wbPlan(st,gone){WBh=vh/vw>1.85?118:82;const E=4*(WBh-82),D=E+WBh-82,mine=['shab','erev','yt1','yt2'],team=['clients','move','stock'],find=k=>Object.keys(st).find(s=>st[s]===k),hand=()=>[...mine,...team].filter(k=>!find(k));
 const back=()=>`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#efdcc0"/>`+wbBoard(Object.fromEntries(Object.entries(st).filter(([,k])=>k==='lunch'||k==='away')))
   +`<path d="M-2000 ${520+E}H3000V3000H-2000z" fill="#c8935a" stroke="#3a2417" stroke-width="4"/><path d="M-2000 ${536+E}H3000" stroke="#dcae78" stroke-width="6"/>`,
  tray=(k,i,n)=>[150+i*Math.min(131,(566-122)/Math.max(1,n-1)),556+E],
  say1=(ui,k)=>ui.say({clients:'Sipho: “The clients can come another day.”',move:'Megan: “Then we’ll move the office another day.”',stock:'Leila: “I can count the stock another time.”'}[k],'We find room for the card on the board.');
 await byHand({W:720,H:660+D,box:[-10,-12,740,668+D],bg:'#efdcc0',back,say:'Megan: “Which days are you away?”',sub:'They’re in my diary. I pin my blue cards on the board.',
  things:()=>{const h=hand(),on1=k=>{const s=find(k);return s&&wbAt(s)};
   return[{k:'diary',x:14,y:550+E,w:118,h:98,still:1,name:'My diary',art:`<g transform="translate(20 ${556+E})"><path d="M4 8h106v82H4z" fill="#3a2417" opacity=".25"/><path d="M0 2q28 -8 53 4q25 -12 53 -4v78q-28 -8 -53 4q-25 -12 -53 -4z" fill="#fffaf0" ${WB_I}/><path d="M53 6v78M10 20h32M10 34h32M10 48h24M64 20h32M64 34h32M64 48h24" stroke="#8aa0c0" stroke-width="3"/><path d="M80 0v34l7 -8l7 8V0z" fill="#3f6fa5" ${WB_I}/></g>`,tap:ui=>{A.page();ui.say('Friday: Shabbat. I stop work two and a half hours before sunset.','Week of Pesach: Wednesday is Erev Pesach, and I stop at midday. Thursday and Friday are Yom Tov.')}},
    ...[...mine,...team].map(k=>{const at=on1(k),t=/^yt/.test(k)&&at,i=h.indexOf(k),[x,y]=at||tray(k,i,h.length);return{k,x,y,w:122,h:t?2*WBh+8:WBh,art:wbCard(k,x,y,t),name:WB[k][0]+(at?', '+wbName(find(k)):''),dot:0,still:mine.includes(k)&&at?1:0,tap:mine.includes(k)&&at?ui=>ui.say(WB_WHY[k][0],WB_WHY[k][1]):0}})]},
  over:(k,up)=>{const s=find(k);return s&&(/^yt/.test(up)?s.slice(0,2)+'a':s)},
  places:k=>Object.fromEntries(['1','2'].flatMap(w=>[0,1,2,3,4].flatMap(d=>(/^yt/.test(k)?['a']:['a','p']).map(h=>{const s=w+d+h,[x,y]=wbAt(s);return[s,[x,y,122,/^yt/.test(k)?2*WBh+8:WBh,wbName(s)]]})))),
  drop:(k,s,ui)=>{const no=(c,x='')=>{helped('work');ui.say(c,x,1);return false},there=st[s],off=q=>{const z=find(q);if(z)delete st[z]};
   if(s[0]==='1'&&s[1]==='0')return no('Today is Tuesday. Monday has gone.');
   if(mine.includes(k)){if(k==='shab'?s!=='14p':k==='erev'?s!=='22p':!/^2[34]/.test(s)||mine.includes(there))return no(...WB_WHY[k]);
    const out=[...new Set((/^yt/.test(k)?[s,s.slice(0,2)+'p']:[s]).map(z=>st[z]).filter(Boolean))];out.forEach(off);st[s]=k;A.cloth();
    if(out.length)say1(ui,out[0]);else if(/^yt/.test(k))ui.say('Adam: “Those are my days too.”','');else ui.say('');return true}
   const yt=Object.entries(st).find(([z,q])=>/^yt/.test(q)&&z.slice(0,2)===s.slice(0,2)),block=yt?yt[1]:there;
   if(block&&mine.includes(block))return no(...WB_WHY[block]);
   if(there==='away')return no('Leila: “I fetch my daughter from school on Wednesday afternoon.”');
   if(there&&there!==k)return no('There’s a card here already.');
   if(s==='24a'||s==='23a'||s==='23p'||s==='24p'||s==='14p'||s==='22p')if(hand().some(q=>mine.includes(q)))return no('I check my diary. I’m away then.');
   off(k);st[s]=k;A.tick();ui.say({clients:'Sipho: “I’ll ring the clients.”',move:'Megan: “The movers can come then.”',stock:'Leila: “That works for me.”'}[k]);return true},
  bar:()=>hand().length?null:['That’s the plan',ui=>ui.done('ok')]})}
const wbName=s=>WB_D[s[1]]+(s[2]==='a'?' morning':' afternoon')+(s[0]==='1'?', this week':', the week of Pesach'),
 WB_WHY={shab:['On Friday I stop work two and a half hours before sunset, to get ready for Shabbat.','Peninei Halacha, Shabbat 2:8'],
  erev:['Erev Pesach is the Wednesday. I stop work at midday.','Peninei Halacha, Pesach 13:1'],
  yt1:['Yom Tov is on the Thursday and the Friday. I don’t go to work.','Peninei Halacha, Moadim 3:1']};
WB_WHY.yt2=WB_WHY.yt1;
/* the room, with our board on the wall where the picture hangs in the painting */
const wbRoom=(st,x='')=>`<image href="${IMG.work}" width="900" height="1350"/><g transform="translate(468 508) scale(.292)">${wbBoard(st)}</g>${x}`;
async function atWork(gone){const f=F(),d=f.chat.work;S.t=Math.max(S.t,d?450:510);WBh=82;
 const st={'11p':'lunch','12p':'away','14p':'clients','23a':'move','22p':'stock'};
 const room=x=>{easel(900,1350,450,wbRoom(st,x));lookAt(450,800,1000)};
 /* the meeting is round the board: I walk up to it */
 room(TP('board',462,500,222,160,'The board on the wall'));
 await pickOne('Megan, Sipho, Adam and Leila are here. We’re planning two weeks on the board.',!M()?'':(f.home?'I davened at home':'I davened at shul')+(d?'.':', and Megan moved the meeting to 8:30.'),[]);if(gone())return;
 await wbPlan(st,gone);WBh=82;if(gone())return;S.t+=25;A.good(3);
 /* the painter's card lies on the table. I pin it up, or I speak first */
 const note=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-62 -34L66 -40L74 36L-56 44Z" fill="#3a2417" opacity=".22"/><path d="M-66 -40L62 -46L70 30L-60 38Z" fill="#fff4c9" ${WB_I}/><g transform="translate(-36 -6) scale(1.05) rotate(-3)" ${WB_I}>${WB.paint[2]}</g><g font-weight="700" text-anchor="middle" fill="#2a1c16" transform="rotate(-3)"><text x="26" y="-10" font-size="22">Painter</text><text x="26" y="17" font-size="21">R2 000</text></g></g>`,
  men=[['megan',40,640,170,260,'Megan'],['sipho',215,620,200,270,'Sipho'],['adam',455,620,190,270,'Adam'],['leila',690,655,180,250,'Leila']];
 await byHand({W:900,H:1350,bg:'#f3e2cc',box:[20,480,860,560],back:()=>wbRoom(st),say:'Adam: “I’ve found a painter for the office. I’m paying his deposit now.”',sub:'I know this painter. Last year I paid him a deposit. He didn’t come, and I haven’t had my money back.',
  things:()=>[...men.map(([k,x,y,w,h,n])=>({k,x,y,w,h,name:'Speak to '+n,still:1,dot:0,art:k==='adam'?'<circle cx="546" cy="815" r="10" fill="#fff" stroke="#ffffff66" stroke-width="9"/>':'',tap:ui=>{A.tick();ui.done('tell')}})),{k:'card',x:470,y:925,w:150,h:100,art:note(545,975),name:'The painter’s card',dot:0}],
  places:()=>({board:[462,500,222,160,'The board on the wall']}),
  drop:(k,to,ui)=>{helped('work');ui.say('They could lose their money. I may speak about someone to protect another person from harm.','Adam is the one with the card in front of him.',1);return false}});if(gone())return;
 room(note(545,975));
 await until('work','What do I say to them?','I may speak about someone to protect another person from harm.',shuffle([['fact','“I paid him a deposit last year. He didn’t come, and he hasn’t paid it back.”'],['all','“He cheats everybody!”'],['more','“He never came. And you should see his house!”']]),'fact',{all:'I only know what happened to me. I don’t exaggerate.',more:'His house has nothing to do with it. I say only what they need to know.'});if(gone())return;
 /* Leila takes it on, and her card goes up where there is room */
 room(`<g class="tp" data-g="card" tabindex="0" role="button" aria-label="The painter’s card">${note(545,975)}<rect x="465" y="920" width="165" height="105" fill="#0000"/><circle cx="548" cy="1014" r="9" fill="#fff" stroke="#ffffff66" stroke-width="8"/></g>`);
 await pickOne('Leila: “Thank you for telling us. I’ll speak to him before we pay anything.”','I said what happened to me, and only what they needed to know.',[]);if(gone())return;
 const s=['12a','13a','13p','14a','11a','20a','20p','21a','21p','22a'].find(s=>!st[s]);if(s)st[s]='paint';A.cloth();A.good(4);room('');
 await okay('Leila’s name is on the painter’s card now, and the plan is done.','','Go home')}
