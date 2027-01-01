/* ===== ROSH HASHANAH: the sounds, the table of simanim, the shofar in a full shul, Musaf and Tashlich =====
   From Sam's book 5.15, checked against Peninei Halacha, Yamim Nora'im 4:2 to 4:12. The brachot are from the Metsudah Machzor, Ashkenaz, and the
   Rambam (Laws of Teshuvah 3:4) is in Rabbi Touger's translation, both on Sefaria.
   The night meal is the shared meal (meal.js), with what Rosh Hashanah adds. Peninei Halacha, Festivals 2:2: the candles are lit before sunset, the
   bracha comes before lighting, and Shehecheyanu is best said at Kiddush. Yamim Nora'im 3:12: many dip the challah of Hamotzi in honey, and salt may
   simply stand on the table; an apple is dipped in honey. 3:13: Kiddush, washing and the challah come first, then the fruit, which has its own Ha'etz
   because it isn't part of the meal; I eat a little before the Yehi Ratzon, so that nothing comes between the bracha and the eating. 3:13 also puts
   the date first: it's one of the seven kinds, and Ha'etz over it covers the other fruit. The vegetables are cooked, like the salads of a meal, so Hamotzi covers them. Kiddush is the Metsudah Machzor's, and the Yehi Ratzon is as in
   Kitzur Shulchan Arukh 129:9, both on Sefaria. Bentshing has Ya'aleh veYavo (Berakhot 4:7, as in meal.js).
   The simanim and their words: Shulchan Aruch, Orach Chaim 583:1 and 583:2 with the Rema (Sefaria has no vowels there: they are ours), and Peninei Halacha 3:12.
   4:9: the shofar isn't blown on Shabbat, in case somebody carries one to an expert, to learn. 3:10: Musaf has Malchuyot, Zichronot and Shofarot, in that order.
   3:15: Tashlich, on the first day, by water, with Michah 7:18 and 7:19. Nobody has to. Some shake the hems of their clothes. Most women don't go, and those
   who want to may. Sam, in the audit: Rachel chooses.
   A teruah is at least nine short sounds, and may be more if they don't stop (4:11). The tekiah is at least as long as what it surrounds (4:12) */
YEAR.rosh={n:'Rosh Hashanah',s:'The simanim, the shofar and Tashlich',b:'Shulchan Aruch',src:'Orach Chaim 585 to 592',c:'#2c4a7c',p:[
 {h:'A day of shofar',t:['Rosh Hashanah is the start of the year, and the day of judgment. We crown Hashem as our King.','The Torah’s mitzvah for the day is to hear the shofar.','It’s two days. If the first is Shabbat, the shofar is blown only on the second.']},
 {h:'Hearing it',qt:[['קודם שיתקע יברך לשמוע קול שופר','“Before he blows, he says the bracha ‘to hear the sound of the shofar’.”','Orach Chaim 585:2']],t:['The mitzvah is to hear. One person blows, and says the brachot, for everyone.','I hear each sound from beginning to end, and don’t talk.']},
 {h:'Three sounds',t:['Tekiah is one long, steady sound. Shevarim is three sighs. Teruah is a run of at least nine short sobs.','A tekiah always comes before and after.']}],go:rosh};
/* the sounds are a real shofar (audio/README.md). The bars follow the recording: [start, length] in seconds */
const SHO={tek:[[0,2.7]],tekl:[[0,4.9]],ged:[[0,9]],shev:[[0,.6],[.97,.6],[1.83,.65]],ter:Array.from({length:20},(_,i)=>[i*.112,.075])};
SHO.both=[...SHO.shev,...SHO.ter.map(([a,l])=>[a+2.65,l])];
const BLAST={tek:'Tekiah',tekl:'Tekiah',shev:'Shevarim',ter:'Teruah',both:'Shevarim and teruah',ged:'Tekiah gedolah'},endOf=p=>p.at(-1)[0]+p.at(-1)[1];
const barsOf=(p,T,live)=>`<div class="bars${live?' live':''}" aria-hidden="true">${p.map(([a,l])=>`<i style="left:${a/T*100}%;width:${l/T*100}%;--a:${a}s;--l:${l}s"></i>`).join('')}</div>`;
const sound1=k=>voice('shofar_'+k);
/* it is blown, and I listen. The bars fill as it sounds */
async function blow(k,gone,named){const p=SHO[k],T=endOf(p);
 $('#panel').innerHTML=`<div class="blast"><img src="${IMG.o_shofar}" alt=""><p role="status">${named?BLAST[k]:'I listen'}</p>${barsOf(p,T,1)}</div>`;document.body.className='pan sh';shulFit&&shulFit();$('#panel .blast').classList.add('on');sound1(k);await wait(T*1000+900);return!gone()}
/* the day before: I tap each sound to hear it, and then I hear one and tap which it was. The bars are the sound's own shape */
const barsS=(k,x,y,w,T,live)=>`<g fill="#e0b15a">${SHO[k].map(([a,l])=>`<rect x="${(x+a/T*w).toFixed(1)}" y="${y}" width="${Math.max(4,l/T*w-1).toFixed(1)}" height="26" rx="4" stroke="#3a2417" stroke-width="1.5">${live?`<animate attributeName="fill" values="#c8352b;#c8352b" begin="${a}s" dur="${l}s" fill="remove"/>`:''}</rect>`).join('')}</g>`,
 SND={tek:'one long, steady sound',shev:'three sighs',ter:'a run of short sobs'};
async function threeSounds(gone){const heard=new Set();let c='I learn the three sounds first, so that I know what I’m hearing.',s='I tap each one.',q;
 const board=(on,tap=1)=>{box7(600,620,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#ecdcc0"/>${['tek','shev','ter'].map((k,i)=>{const y=10+i*204;return`<rect x="10" y="${y}" width="580" height="188" rx="16" fill="${on===k?'#fff3c4':'#fffaf0'}" ${INK9}/>${pic('o_shofar',28,y+42,150,80)}<text x="206" y="${y+54}" font-size="34" font-weight="700" fill="#3a2417" font-family="Inter,sans-serif">${BLAST[k]}</text><text x="206" y="${y+88}" font-size="25" fill="#3a2417" font-family="Inter,sans-serif">${SND[k]}</text>${barsS(k,206,y+118,350,2.7,on===k)}${heard.has(k)?`<path d="M542 ${y+36}l9 10l18 -22" fill="none" stroke="#3c7a4a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`:''}${tap?TP(k,10,y,580,188,BLAST[k]):''}`}).join('')}<g id="hush"/>`,[0,0,600,620]);
   $('#panel').innerHTML='<p class="soft crd">Shofar blown by Tom A. Fürstenberg, 2011. Edited. <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></p>';document.body.className='pan sh';shulFit()},
  ask=()=>kept(()=>new Promise(f=>{board(0);cap(c,s);shulFit();$$('#shul .tp').forEach(e=>{e.onclick=()=>f(e.dataset.g);e.onkeydown=z=>z.key==='Enter'&&f(e.dataset.g)})}));
 while(heard.size<3){q=await ask();if(gone())return;board(q,0);cap('','');sound1(q);await wait(rewinding()?0:3000);if(gone())return;heard.add(q);c=s=''}
 for(const k of['ter','shev']){board(0,0);cap('I listen.','');await wait(rewinding()?0:600);if(gone())return;sound1(k);await wait(rewinding()?0:3000);if(gone())return;c='Which one was that?';s='';
  for(;;){q=await ask();if(gone())return;if(q===k)break;A.no();helped('rosh');wrongCap();c={tek:k==='ter'?'A tekiah is one sound that doesn’t break. That one was in many short pieces.':'A tekiah is one sound that doesn’t break. That one was in three.',shev:'Those were short and quick, like sobbing. That’s teruah.',ter:'Those were longer, and only three, like sighing. That’s shevarim.'}[q]}
  A.good(2);board(k,0);cap(`${BLAST[k]}, ${SND[k]}.`,'');await wait(rewinding()?0:1300);if(gone())return}}
/* the two days of Rosh Hashanah in two different years. A shofar hangs on every day it's blown: never on Shabbat (4:9) */
const twoDays=()=>{const D={a1:['Thursday','First day',40,130],a2:['Friday','Second day',330,130],b1:['Shabbat','First day',40,410],b2:['Sunday','Second day',330,410]},on=new Set();
 return byHand({W:620,H:800,bg:'#ecdcc0',box:[10,10,600,780],say:'Rosh Hashanah is two days. I hang a shofar on each day that it’s blown.',
  back:()=>`<path d="M-900 660H1500V2400H-900Z" fill="#b98957" ${INK9}/>`+[['One year',70],['Another year',350]].map(([t,y])=>`<rect x="16" y="${y}" width="588" height="262" rx="12" fill="#2c4a7c" ${INK9}/><text x="310" y="${y+40}" text-anchor="middle" font-size="28" font-weight="700" fill="#fff" font-family="Inter,sans-serif">${t}</text>`).join('')
   +Object.entries(D).map(([k,[d,n,x,y]])=>`<rect x="${x}" y="${y}" width="250" height="186" rx="8" fill="#fffaf0" ${INK7s}/><text x="${x+125}" y="${y+38}" text-anchor="middle" font-size="30" font-weight="700" fill="#3a2417" font-family="Inter,sans-serif">${d}</text><text x="${x+125}" y="${y+66}" text-anchor="middle" font-size="22" fill="#3a2417" font-family="Inter,sans-serif">${n}</text>${on.has(k)?pic('o_shofar',x+50,y+86,150,80):`<circle cx="${x+125}" cy="${y+92}" r="5" fill="#8a7d64"/>`}`).join(''),
  things:()=>on.size<3?[{k:'shofar',x:210,y:674,w:200,h:108,name:'A shofar',dot:0,art:`<ellipse cx="310" cy="774" rx="86" ry="8" fill="#3a2010" opacity=".3"/>${pic('o_shofar',220,682,180,96)}`}]:[],
  places:()=>Object.fromEntries(Object.entries(D).filter(([k])=>!on.has(k)).map(([k,[d,n,x,y]])=>[k,[x,y,250,186,`${d}, ${n.toLowerCase()}`]])),
  drop:(k,p,ui)=>{if(p==='b1'){helped('rosh');ui.say('The shofar isn’t blown on Shabbat, in case somebody carries one through the street to learn how. We hear it on the second day.','Peninei Halacha, Yamim Nora’im 4:9',1);return false}
   on.add(p);A.tick();if(on.size===3){ui.busy=1;ui.draw();A.good(2);ui.say('This year the first day is a weekday, so we blow on both.','');ui.wait(1900).then(()=>ui.done('ok'))}return true}})};
const SHB=[B1,K1,['לִשְׁמֹעַ קוֹל שׁוֹפָר','lishmo’a kol shofar','to hear the sound of the shofar.']],SHH=[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']];
const heardBracha=(h,ph)=>new Promise(f=>{cap(h,'');panel(`<div class="page" style="--c:#2c4a7c"><p class="he">${ph.map(q=>q[0]).join(' ')}</p><p class="tr">${ph.map(q=>q[2]).join(' ')}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>Amen</button></div>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.good(2);$('#panel').innerHTML='';f()})});
/* everybody stands. In a painted shul they all sit, so the drawn crowd takes its place (crowd.js) */
const standUp=()=>{const e=$('#shul #lvl');if(e){e.outerHTML=shulUp(S.who,F().out||'',e.dataset.was);shulFit&&shulFit()}$$('#shul .bk').forEach(e=>e.setAttribute('class','bk'))};
function rosh(){const my=++run,gone=()=>my!==run;let tash=0;(async()=>{
 const W=S.who==='w',next=async fn=>{$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;fn();$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(rewinding()?0:250)};let q,c,sb;
 S.t=1020;S.L=S.Ls=.8;await threeSounds(gone);if(gone())return;
 await next(()=>{});if(gone())return;await twoDays();if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;await roshNight(gone);if(gone())return;
 cap('');$('#panel').innerHTML='';await next(()=>{S.t=620;$('#clk').textContent=clock();shulView(0,'hh');$('#shul svg').insertAdjacentHTML('beforeend','<g id="hush"/>')});if(gone())return;
 await okay('It’s the morning of Rosh Hashanah, and the shul is full. We’ve read from the Torah.','Now it’s time for the shofar.','Stand up');if(gone())return;
 /* everybody stands. My machzor is in front of me, the one who blows is at the front, and somebody I know is beside me */
 const NB=W?[150,1190,110,190]:[800,1190,110,190],stand=(tp='')=>{shulStand('hh');const sv=$('#shul svg');sv.insertAdjacentHTML('afterbegin','<path d="M0 1534H1024V2300H0Z" fill="#b9793f"/>');sv.insertAdjacentHTML('beforeend','<g id="hush"/><g id="tp7"></g>');
  const fit=shulFit;
  shulFit=()=>{fit();const st=sv.style,k=parseFloat(st.width)/1024,l=-parseFloat(st.left)/k,t=-parseFloat(st.top)/k,low=t+(vh-96)/k,hw=vw/k,u=Math.min(1,vw/k/560),mx=W?l+112*u:l+hw-112*u;st.overflow='visible';
   put('tp7',(tp.includes('b')?`<g class="tp" data-g="sid" tabindex="0" role="button" aria-label="My machzor"><g transform="translate(${mx} ${low}) scale(${u})"><ellipse cy="-6" rx="100" ry="16" fill="#2a1408" opacity=".3"/><g data-near="1">${pic('o_siddur',-96,-190,192,185)}</g><circle cy="-96" r="13" fill="#fff" stroke="#3a2417" stroke-width="3"/></g></g>`:'')
    +(tp.includes('h')?TP('him',452,810,120,230,'The front, where one person will blow for all of us'):'')+(tp.includes('n')?TP('nb',...NB,(W?'The woman':'The man')+' beside me'):''))};shulFit()};
 stand('bh');A.cloth();
 await until('rosh','One person blows for all of us, and says the brachot first. I listen to him.','',[],'him',{sid:'He says them for all of us. I don’t read them with him. I listen to every word, and answer Amen.'});if(gone())return;
 stand();await heardBracha('The first bracha, on the mitzvah.',SHB);if(gone())return;await heardBracha('The second, for reaching this day.',SHH);if(gone())return;
 stand('bn');await until('rosh',`${W?'The woman':'The man'} beside me leans over. “Shanah tovah! How’s your new job?”`,'',[],'sid',{nb:'We’ve said the brachot, so I don’t talk until all the shofar blowing is over, after Musaf. I smile, and look back at my machzor.'});if(gone())return;
 /* the page of the machzor: three rows, each blown three times. I put my finger on the row */
 const ROW={both:['Tekiah','Shevarim teruah','Tekiah'],shev:['Tekiah','Shevarim','Tekiah'],ter:['Tekiah','Teruah','Tekiah']},
  page=(on,tap=1)=>{A.page();box7(640,660,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#a86a38"/><path d="M6 20Q160 -6 320 18Q480 -6 634 20V640Q480 616 320 640Q160 616 6 640Z" fill="#fffaf0" ${INK9}/>${['both','shev','ter'].map((k,i)=>{const y=52+i*192;return`<rect x="26" y="${y}" width="588" height="174" rx="12" fill="${on===k?'#ffe9a8':'#f6ecd6'}" ${INK7s}/><text x="320" y="${y+42}" text-anchor="middle" font-size="${k==='both'?26:30}" font-weight="700" fill="#3a2417" font-family="Inter,sans-serif">${ROW[k].join(' · ')}</text>${barsS('tek',44,y+66,120,2.7)}${barsS(k,188,y+66,264,k==='both'?5.1:2.7)}${barsS('tek',476,y+66,120,2.7)}<text x="320" y="${y+146}" text-anchor="middle" font-size="23" fill="#3a2417" font-family="Inter,sans-serif">three times</text>${tap?TP(k,26,y,588,174,'The row: '+ROW[k].join(', ')):''}`}).join('')}<g id="hush"/>`,[0,0,640,660])};
 page();await until('rosh','He begins with the top row.','I put my finger on it, and listen to each sound from beginning to end.',[],'both',{shev:'That’s the second row. He begins with the top one.',ter:'That’s the last row. He begins with the top one.'});if(gone())return;
 stand();cap('','');for(const k of['tekl','both','tekl'])if(!await blow(k,gone,1))return;
 for(const m of['shev','ter']){stand();cap('I listen for what’s in the middle.','');for(const k of['tek',m,'tek'])if(!await blow(k,gone))return;
  $('#panel').innerHTML='';page();await until('rosh','Which row was that?','I point, and don’t say it aloud.',[],m,{both:'There were only three parts to it: a tekiah, one sound in the middle, and a tekiah.',shev:'Those were short and quick, like sobbing. That’s teruah.',ter:'Those were longer, and only three, like sighing. That’s shevarim.'});if(gone())return;page(m,0);cap('','');await wait(rewinding()?0:700);if(gone())return}
 await okay('Three rows, and each row three times. That makes thirty sounds.','There are more during Musaf. Peninei Halacha, Yamim Nora’im 4:2','Musaf');if(gone())return;
 /* Musaf: its three parts, in order (3:10). What each is about is on its card */
 const PT={shof:['Shofarot','Hashem is heard','in the shofar'],mal:['Malchuyot','Hashem is King',''],zich:['Zichronot','Hashem remembers','us']},ORD=['mal','zich','shof'],
  icon=(k,x,y)=>k==='shof'?pic('o_shofar',x-60,y-64,120,64):k==='mal'?`<g transform="translate(${x} ${y})" ${INK7s}><path d="M-46 -8L-54 -58L-24 -34L0 -66L24 -34L54 -58L46 -8Z" fill="#e8c25a"/><path d="M-46 -10H46V4H-46Z" fill="#d8a93a"/><g fill="#c8352b"><circle cx="0" cy="-3" r="5"/><circle cx="-26" cy="-3" r="4"/><circle cx="26" cy="-3" r="4"/></g></g>`:`<g transform="translate(${x} ${y})" ${INK7s}><path d="M0 -54Q-30 -66 -58 -54V-4Q-30 -16 0 -4Q30 -16 58 -4V-54Q30 -66 0 -54Z" fill="#fffaf0"/><path d="M0 -54V-4M-46 -44H-12M-46 -32H-12M-46 -20H-20M12 -44H46M12 -32H46M12 -20H38" stroke-width="2.500"/></g>`,
  card=(k,x,y)=>`<g transform="translate(${x} ${y})"><rect width="188" height="216" rx="10" fill="#fffaf0" ${INK9}/>${icon(k,94,92)}<text x="94" y="132" text-anchor="middle" font-size="27" font-weight="700" fill="#3a2417" font-family="Inter,sans-serif">${PT[k][0]}</text><text x="94" y="164" text-anchor="middle" font-size="19" fill="#3a2417" font-family="Inter,sans-serif">${PT[k][1]}</text><text x="94" y="188" text-anchor="middle" font-size="20" fill="#3a2417" font-family="Inter,sans-serif">${PT[k][2]}</text></g>`,in9=[];
 S.t=665;await byHand({W:640,H:640,bg:'#a86a38',box:[10,20,620,600],say:'In the middle of Musaf there are three parts. First we crown Hashem as King, then we ask Him to remember us, and last comes the shofar.',sub:'I find them in my machzor, in order.',
  back:()=>`<rect x="10" y="30" width="620" height="262" rx="14" fill="#7a4a2c" ${INK9}/>${[0,1,2].map(i=>in9[i]?card(in9[i],22+i*204,54):`<rect x="${26+i*204}" y="58" width="180" height="208" rx="10" fill="#fff6e233" stroke="#fff6e2" stroke-width="3" stroke-dasharray="10 9"/><text x="${116+i*204}" y="182" text-anchor="middle" font-size="56" font-weight="700" fill="#fff6e2" font-family="Inter,sans-serif">${i+1}</text>`).join('')}`,
  things:()=>Object.keys(PT).filter(k=>!in9.includes(k)).map(k=>{const i=Object.keys(PT).indexOf(k);return{k,x:22+i*204,y:366,w:188,h:216,name:`${PT[k][0]}: ${PT[k][1]} ${PT[k][2]}`,dot:0,art:card(k,22+i*204,366)}}),
  places:()=>Object.fromEntries([0,1,2].filter(i=>!in9[i]).map(i=>['p'+i,[22+i*204,54,188,216,['First','Second','Third'][i]]])),
  drop:(k,p,ui)=>{if(ORD[+p[1]]!==k){helped('rosh');ui.say({mal:'Malchuyot is first: we crown Him before anything else.',zich:'Zichronot is second: once we’ve crowned Him, we ask Him to remember us.',shof:'Shofarot is last.'}[k],'Peninei Halacha, Yamim Nora’im 3:10',1);return false}
   in9[+p[1]]=k;A.page();if(ORD.every((z,i)=>in9[i]===z)){ui.busy=1;ui.draw();A.good(3);ui.say('The shofar is blown after each of them.','Peninei Halacha, Yamim Nora’im 3:10');ui.wait(2300).then(()=>ui.done('ok'))}return true}});if(gone())return;
 stand();await okay('The last sound is the longest of all.','','Listen');if(gone())return;
 cap('Tekiah gedolah.','');if(!await blow('ged',gone,1))return;
 /* what the Rambam and the Sages heard in it: a clock that wakes me, tears, and a crown. I can look at each */
 {const HE={wake:['The Rambam says it’s as if the shofar is calling, “Wake up you sleepy ones from your sleep.”','Laws of Teshuvah 3:4'],cry:['The Sages heard crying in it. Shevarim is like sighing, and teruah is like sobbing.','Peninei Halacha, Yamim Nora’im 4:2'],king:['On Rosh Hashanah we crown Hashem as our King, and the shofar is part of that.','']},saw=new Set();c='What is in the sound of the shofar?';sb='';
  await next(()=>{});if(gone())return;
  for(;;){box7(600,420,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#ecdcc0"/>${ledge9(250)}${pic('o_clock',34,58,140,200)}<g transform="translate(300 246)" ${INK7s}><ellipse cy="2" rx="76" ry="9" fill="#3a2010" opacity=".25" stroke="none"/><path d="M-66 -10Q-60 -40 0 -36Q60 -40 66 -10Q40 4 0 2Q-40 4 -66 -10Z" fill="#fff"/><path d="M-50 -14Q0 -28 50 -14" fill="none" stroke="#9fb6cc" stroke-width="3"/><g fill="#9cc7e6"><path d="M-24 -116q-17 28 0 36q17 -8 0 -36zM8 -96q-15 25 0 32q15 -7 0 -32zM36 -124q-15 25 0 32q15 -7 0 -32z"/></g></g><g transform="translate(498 250) scale(1.35)">${icon('mal',0,-4)}</g>`
    +TP('wake',24,50,160,216,'A clock that wakes me')+TP('cry',214,110,172,156,'Tears, and a handkerchief')+TP('king',414,130,170,136,'A crown'),[0,30,600,330]);
   q=await pickOne(c,sb,saw.size?[['ok','Go on',1]]:[]);if(gone())return;if(q==='ok')break;saw.add(q);[c,sb]=HE[q];if(q==='wake')A.tone(1200,.3,.05);if(q==='king')A.good(3)}}
 /* ---- Tashlich: on foot to the water, or not. Both stand (3:15) ---- */
 {await next(()=>{S.t=960;$('#clk').textContent=clock();view('map',330,sign(380,590,'The pond',1)+sign(715,1238,'Home',1)+TP('pond',220,500,320,130,'The pond in the park')+TP('home',560,1180,340,240,'Home'));lookAt(450,870,900)});if(gone())return;
  q=await pickOne(W?'In the afternoon some go to the water to say Tashlich. Most women don’t, and those who want to may.':'In the afternoon many go to the water to say Tashlich. It’s a custom, and nobody has to.','Peninei Halacha, Yamim Nora’im 3:15',[]);if(gone())return;
  if(q==='pond'){tash=1;let hem=0,said=0;const k=shabMe(),H=tallAt('pond',k,620,700,1),w=H*META[k][0]/META[k][1],pond=sh=>{easel(1100,733,640,`<path d="M0 732H1100V1400H0Z" fill="#a98868"/>`+pic('pond',0,0,1100,733)+`<g><ellipse cx="620" cy="700" rx="${w*.5}" ry="12" fill="#2a2016" opacity=".35"/>${pic(k,620-w/2,700-H,w,H)}${sh?'<animateTransform attributeName="transform" type="translate" values="0 0;-7 0;7 0;-6 0;6 0;0 0" dur=".9s"/>':''}</g>`+TP('water',735,395,190,110,'The water')+TP('hem',540,520,160,180,'The hem of my clothes'));Z=[700,440,610];shulFit()};
   await next(()=>{S.t=980;$('#clk').textContent=clock();pond()});if(gone())return;c='At the water I say verses from Michah.';sb='';
   while(!hem||!said){q=await pickOne(c,sb,[]);if(gone())return;
    if(q==='water'){if(said)continue;cap('');await sayIt('tash');if(gone())return;said=1;A.water();A.good(2);c=hem?'':'Some shake the hems of their clothes, to shake off what they did wrong.';sb='';pond()}
    else{if(hem)continue;if(!said){c='First the verses, by the water.';sb='';continue}hem=1;A.cloth();pond(1);setTimeout(()=>A.cloth(),350)}}
   cap('What I did wrong is on the outside, and I can shake it off.','Peninei Halacha, Yamim Nora’im 3:15');shulFit();await okay('What I did wrong is on the outside, and I can shake it off.','Peninei Halacha, Yamim Nora’im 3:15','Shanah tovah');if(gone())return}}
 yearEnd('Shanah tovah',['I made Kiddush, dipped challah and an apple in honey, and ate the simanim.','I stood and heard the shofar.','I listened to the brachot, answered Amen, and stayed quiet until the last sound.',...(tash?['I said Tashlich by the pond.']:[])],'Hear it again',rosh)})()}
/* ===== What the shared meal doesn't have yet. All of this should move into meal.js =====
   Kiddush before the meal, on the meal's own table: I tap the wine to fill the cup, and the cup to say it. The challot stay covered (Peninei Halacha, Shabbat 6:8).
   The Hebrew of the Yom Tov Kiddush is the Pesach Haggadah's Kadesh, with the name of each day from Siddur Ashkenaz (the Amidah of the three festivals),
   and Rosh Hashanah's is the Metsudah Machzor's, all on Sefaria */
const mThing=(id,n,label,x,y,w,x2='')=>{const h=w*META[n][1]/META[n][0];return`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${label}">${mShade(n,x,y,w,h)||`<ellipse cx="${x}" cy="${y-Math.min(h*.13,w*.2)}" rx="${w*.4}" ry="${Math.min(h*.12,w*.16)}" fill="#3a2010" opacity=".28"/>`}${pic(n,x-w/2,y-h,w,h)}${w<96?`<rect x="${x-48}" y="${y-h}" width="96" height="${h}" fill="transparent"/>`:''}${x2}</g>`},
 /* a thing of my own drawing that can be tapped: x is its middle and y its foot */
 mDrawn=(id,label,x,y,w,h,inner)=>`<g class="tp" data-g="${id}" tabindex="0" role="button" aria-label="${label}"><rect x="${x-Math.max(w,96)/2}" y="${y-h}" width="${Math.max(w,96)}" height="${h}" fill="transparent"/>${inner}</g>`,
 /* I choose by tapping the thing. Anything that isn't in ok gets its reason */
 mTap=async(gone,k,c,ok,why={},sub='')=>{let q;while(!ok.includes(q=await pickOne(c,sub,[]))){if(gone())return;A.no();helped(k);wrongCap();c=why[q]||why.x||c;sub=''}A.tick();return q};
const KIDA=['אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו','asher bachar banu mikol am, veromemanu mikol lashon, vekideshanu bemitzvotav','who chose us from every people, raised us above every tongue, and made us holy with His mitzvot.'],
 KIDM=['מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם','mikra kodesh, zecher litzi’at Mitzrayim','a holy gathering, to remember leaving Egypt.'],
 KIDB=['כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים','Ki vanu vacharta ve’otanu kidashta mikol ha’amim','You chose us and made us holy among all peoples,'],
 KIDF=['וַתִּתֶּן לָנוּ ה׳ אֱלֹהֵינוּ בְּאַהֲבָה מוֹעֲדִים לְשִׂמְחָה, חַגִּים וּזְמַנִּים לְשָׂשׂוֹן','Vatiten lanu, Hashem Eloheinu, be’ahavah mo’adim lesimchah, chagim uzmanim lesason','In love, Hashem our God, You gave us festivals for gladness, feasts and seasons for joy:'],
 KIDZ=[['וּמוֹעֲדֵי קָדְשֶׁךָ בְּשִׂמְחָה וּבְשָׂשׂוֹן הִנְחַלְתָּנוּ','umo’adei kodshecha besimchah uvesason hinchaltanu','and gave us Your holy festivals in gladness and joy.'],['בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים','Baruch atah Hashem, mekadesh Yisrael vehazmanim','Blessed are You, Hashem, who makes Israel and the festive seasons holy.']],
 /* the bracha on the day, in two pages, and what the day is called */
 KIDDAY={rosh:['Rosh Hashanah',[['וַתִּתֶּן לָנוּ ה׳ אֱלֹהֵינוּ בְּאַהֲבָה אֶת יוֹם הַזִּכָּרוֹן הַזֶּה','Vatiten lanu, Hashem Eloheinu, be’ahavah et Yom haZikaron hazeh','In love, Hashem our God, You gave us this Day of Remembrance,'],['יוֹם תְּרוּעָה, מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם','yom teruah, mikra kodesh, zecher litzi’at Mitzrayim','a day of sounding the shofar, a holy gathering, to remember leaving Egypt.']],
   [KIDB,['וּדְבָרְךָ אֱמֶת וְקַיָּם לָעַד','udevarcha emet vekayam la’ad','and Your word is true and stands for ever.'],['בָּרוּךְ אַתָּה ה׳, מֶלֶךְ עַל כָּל הָאָרֶץ, מְקַדֵּשׁ יִשְׂרָאֵל וְיוֹם הַזִּכָּרוֹן','Baruch atah Hashem, melech al kol ha’aretz, mekadesh Yisrael veYom haZikaron','Blessed are You, Hashem, King over all the earth, who makes Israel and the Day of Remembrance holy.']]],
  sukkot:['Sukkot',[KIDF,['אֶת יוֹם חַג הַסֻּכּוֹת הַזֶּה, זְמַן שִׂמְחָתֵנוּ','et yom Chag haSukkot hazeh, zman simchatenu','this day of the festival of Sukkot, the time of our gladness,']],[KIDM,KIDB,...KIDZ]],
  shmini:['Shemini Atzeret',[KIDF,['אֶת יוֹם הַשְּׁמִינִי חַג הָעֲצֶרֶת הַזֶּה, זְמַן שִׂמְחָתֵנוּ','et yom haShemini Chag ha’Atzeret hazeh, zman simchatenu','this eighth day, the festival of Atzeret, the time of our gladness,']],[KIDM,KIDB,...KIDZ]]};
/* the words of Kiddush for one night: the wine, the day, and then each of tail, which is [[what the page is, its lines], ...] */
function kidWords(id,yt,tail){const D=KIDDAY[yt],pg=[['The bracha on the wine.',SAY.hagafen.ph],['The bracha on the day.',[B1,KIDA,...D[1]]],['',D[2]],...tail];
 SAY[id]={plain:1,n:'Kiddush for '+D[0],he:'קידוש',en:'Over a full cup',part:pg.map(q=>q[0]),ph:pg.flatMap(q=>q[1])};PAGES[id]=pg.map(q=>q[1].length)}
/* the table before the meal: the challot under their cover, the wine and the cup. o.back() draws what else stands there */
function kidTable(o,full){if(o.tab)return o.tab(full);/* a table of the chapter's own */const T=MTAB[o.at||'home'],S5=T[1],z=T[3],[W,H]=META[T[0]];
 easel(W,H,450,pic(T[0],0,0,W,H)+(o.back?o.back():'')+mThing('bread','ml_cov','The challot',S5[0][0],S5[0][1],mWide(T[0],'ml_cov',...S5[0],235*z))+mThing('wine','sh_wine','The wine',S5[1][0],S5[1][1],mWide(T[0],'sh_wine',...S5[1],74*z))+mThing('cup',full?'hv_cup1':'sh_kcup','The Kiddush cup',S5[2][0],S5[2][1],mWide(T[0],full?'hv_cup1':'sh_kcup',...S5[2],118*z)));Z=[...T[2]];shulFit()}
/* o: at, as in meal(); id, the words from kidWords(); k, the step a mistake is counted under; c and sub, what is said first; why, reasons for other things
   on the table; ask(), a question of the chapter's own once the cup is full */
async function kiddushAt(o,gone){const why={bread:'The challot stay covered until after Kiddush.',...o.why||{}};
 kidTable(o,0);await mTap(gone,o.k,o.c||'Kiddush comes before the meal. I fill the cup.',['wine'],{cup:'The cup is empty. First the wine.',...why},o.sub||'');if(gone())return;
 A.water();kidTable(o,1);if(o.ask){await o.ask();if(gone())return;kidTable(o,1)}
 await mTap(gone,o.k,'I pick up the cup.',['cup'],{wine:'The cup is full.',...why});if(gone())return;
 cap('');await sayIt(o.id);if(gone())return;kidTable(o,0);A.good(3);await wait(rewinding()?0:900)}

/* ----- the night of Rosh Hashanah, at my own table ----- */
/* more stands on this table than at a weekday meal, so I see more of it: everything is between 150 and 750 across */
MTAB.rosh=['ml_home',[[486,1130],[245,1010],[655,1010],[655,1015],[186,1150]],[450,700,1000],1];
SAY.rhyehi={plain:1,n:'Yehi Ratzon',he:'יהי רצון',en:'With the apple in honey',ph:[['יְהִי רָצוֹן שֶׁתְּחַדֵּשׁ עָלֵינוּ שָׁנָה טוֹבָה וּמְתוּקָּה','Yehi ratzon shetechadesh aleinu shanah tovah umetukah','May it be Your will to renew for us a good and sweet year.']]};
SAY.tash={plain:1,n:'Tashlich',he:'תשליך',en:'By the water',ph:[['מִי אֵל כָּמוֹךָ נֹשֵׂא עָוֹן וְעֹבֵר עַל פֶּשַׁע','Mi El kamocha, nose avon ve’over al pesha','Who is a God like You, who forgives sin and passes over wrong?'],['יָשׁוּב יְרַחֲמֵנוּ, יִכְבֹּשׁ עֲוֹנֹתֵינוּ','Yashuv yerachamenu, yichbosh avonoteinu','He will have mercy on us again, and put down our sins.'],['וְתַשְׁלִיךְ בִּמְצֻלוֹת יָם כָּל חַטֹּאתָם','Vetashlich bimtzulot yam kol chatotam','You will throw all their sins into the depths of the sea.']]};
/* the simanim: what it is, its Yehi Ratzon, and which word in its name it plays on. Drawn until they're painted */
const SIM={bean:['Black-eyed beans','שֶׁיִּרְבּוּ זְכֻיּוֹתֵינוּ','sheyirbu zechuyoteinu','that our merits grow many','Rubia, the bean, sounds like yirbu, grow many.'],
 date:['Dates','שֶׁיִּתַּמּוּ שׂוֹנְאֵינוּ','sheyitamu sone’einu','that those who hate us come to an end','Tamar, a date, sounds like tam, finished.'],
 leek:['Leek','שֶׁיִּכָּרְתוּ שׂוֹנְאֵינוּ','sheyikartu sone’einu','that those who hate us be cut off','Karti, leek, sounds like karet, cut off.'],
 beet:['Beetroot','שֶׁיִּסְתַּלְּקוּ אוֹיְבֵינוּ','sheyistalku oyveinu','that our enemies go away','Silka, beet, sounds like siluk, going away.'],
 apple:['Apple, for the honey'],honey:['Honey'],
 gourd:['Pumpkin','שֶׁיִּקָּרַע גְּזַר דִּינֵנוּ, וְיִקָּרְאוּ לְפָנֶיךָ זְכֻיּוֹתֵינוּ','sheyikara gezar dinenu, veyikare’u lefanecha zechuyoteinu','that what’s written against us be torn up, and our merits be read out before You','Kara, a pumpkin, sounds like tear, and like read.'],
 pom:['Pomegranate','שֶׁנַּרְבֶּה זְכֻיּוֹת כְּרִמּוֹן','shenarbeh zechuyot kerimon','that our merits be as many as a pomegranate’s seeds',''],
 head:['The head of a fish','שֶׁנִּהְיֶה לְרֹאשׁ וְלֹא לְזָנָב','shenihyeh lerosh velo lezanav','that we be the head and not the tail','']},
 SIMAT=Object.fromEntries(Object.keys(SIM).map((k,i)=>[k,[112+i%3*208,178+(i/3|0)*216]])),
 dishS=(k,ate)=>{const pl='<ellipse cy="4" rx="92" ry="20" fill="#3a2010" opacity=".25" stroke="none"/><ellipse cy="-14" rx="90" ry="32" fill="#f7f1e4"/><ellipse cy="-17" rx="66" ry="21" fill="#ece2cc" stroke-width="2"/>',E2=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
  if(k==='honey')return`<g transform="scale(1.35)">${honeyS(0,0)}</g>`;if(k==='apple'&&!ate)return`<g transform="scale(1.3)">${slicesS(0,0,3,0)}</g>`;
  const F={bean:()=>[[-34,-22],[-12,-14],[12,-20],[34,-16],[-22,-34],[2,-34],[24,-34],[-6,-46],[14,-46]].map(([x,y])=>E2(x,y,15,10,'#f3e4c4')+E2(x+2,y,5,4,'#2a1c16','stroke="none"')).join(''),
   date:()=>[[-32,-24,-14],[4,-20,10],[34,-28,-8],[-12,-42,6],[20,-46,-12]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${E2(0,0,25,13,'#6b3419')}<path d="M-16 -3Q0 -9 16 -3M-14 4Q0 0 14 4" fill="none" stroke="#a5643a" stroke-width="2.500"/></g>`).join(''),
   leek:()=>[[-26,-4],[0,-14],[24,-24]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-36 -18L0 -24L0 -6L-36 -2Z" fill="#fbfbf0"/><path d="M0 -24L34 -32Q42 -20 36 -10L0 -6Z" fill="#a9cf7a"/><path d="M34 -32L60 -44L56 -28L64 -18L36 -10Q42 -20 34 -32Z" fill="#4f8a3f"/><path d="M-30 -12H-4M6 -16L30 -20" fill="none" stroke-width="1.800"/></g>`).join(''),
   beet:()=>[[-34,-20],[32,-20],[0,-16],[-16,-36],[20,-38]].map(([x,y])=>E2(x,y,27,15,'#7a1838')+E2(x,y-2,18,9,'none','stroke="#b23a62" stroke-width="2.500"')+E2(x,y-2,8,4,'none','stroke="#b23a62" stroke-width="2"')).join(''),
   apple:()=>slicesS(0,0,1,0),
   gourd:()=>[[-36,-6],[0,-2],[36,-8]].map(([x,y])=>`<path d="M${x-28} ${y-10}Q${x} ${y-66} ${x+30} ${y-16}Q${x} ${y-28} ${x-28} ${y-10}Z" fill="#ee9a35"/><path d="M${x-28} ${y-10}Q${x} ${y-28} ${x+30} ${y-16}Q${x+6} ${y+2} ${x-28} ${y-10}Z" fill="#f7bd5c"/>`).join(''),
   pom:()=>`<path d="M-10 -92l-9 -17l12 7l7 -12l7 12l12 -7l-9 17z" fill="#b32a32"/>${E2(0,-50,46,43,'#c93a3f')}<path d="M-25 -66Q0 -80 29 -60Q34 -34 6 -19Q-26 -25 -25 -66Z" fill="#f6dcc0"/>${[[-13,-58],[1,-63],[15,-57],[-15,-43],[0,-48],[16,-43],[-7,-33],[8,-31]].map(([x,y])=>E2(x,y,7,7,'#a5102e','stroke-width="1.500"')).join('')}`,
   head:()=>`<path d="M-66 -28Q-40 -74 18 -66Q42 -62 48 -62Q36 -40 48 -12Q20 -4 -14 -8Q-48 -10 -66 -28Z" fill="#a9b9c4"/><path d="M-66 -28Q-48 -10 -14 -8Q-22 -24 -66 -28Z" fill="#dfe6ea"/><path d="M22 -65Q2 -40 20 -9" fill="none" stroke-width="3.500"/><circle cx="-26" cy="-46" r="10" fill="#fff"/><circle cx="-26" cy="-46" r="4.500" fill="#2a1c16" stroke="none"/><path d="M-62 -25Q-48 -24 -38 -18" fill="none"/><path d="M32 -50q6 12 0 28" fill="none" stroke="#7d909c" stroke-width="2.500"/><path d="M50 -18q20 -14 34 -4q-14 12 -34 4z" fill="#f2dc55"/>`};
  return pl+(ate?'':F[k]())};
/* stand-ins until they're painted: a dish of honey, and an apple cut into slices */
const honeyS=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#3a2417" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><ellipse cy="-6" rx="50" ry="11" fill="#3a2010" opacity=".28" stroke="none"/><path d="M-48 -50Q-46 -4 -22 -2H22Q46 -4 48 -50z" fill="#f3e9d2"/><ellipse cy="-50" rx="48" ry="13" fill="#e9a72c"/><ellipse cx="-12" cy="-52" rx="20" ry="5" fill="#f6c95a" stroke="none"/><path d="M14 -52L50 -92" stroke="#8a5a2c" stroke-width="8"/></g>`,
 slicesS=(x,y,n,dip)=>`<g transform="translate(${x} ${y})" stroke="#3a2417" stroke-width="2.5" stroke-linejoin="round"><ellipse cy="-4" rx="62" ry="12" fill="#3a2010" opacity=".28" stroke="none"/><ellipse cy="-12" rx="62" ry="17" fill="#e8dcc0"/>${[...Array(n)].map((_,i)=>`<g transform="translate(${(i-(n-1)/2)*36} ${-14-(i%2)*6}) rotate(${(i-(n-1)/2)*16})"><path d="M-25 0Q0 -58 25 0Q0 12 -25 0z" fill="#fbf3d6"/><path d="M-25 0Q0 -58 25 0" fill="none" stroke="#c8352b" stroke-width="7"/><path d="M0 -10v-9" stroke="#6b4320" stroke-width="2.5" stroke-linecap="round"/>${dip&&!i?'<path d="M-17 -10Q0 -40 17 -10Q0 2 -17 -10z" fill="#e9a72c" stroke="#b9791c" stroke-width="1.5"/>':''}</g>`).join('')}</g>`;
async function roshNight(gone){const S5=MTAB.rosh[1],[W,H]=META.ml_home,st={lit:0,night:0,br:'ml_cov',nat:1,hon:0,ap:0,dip:0,sl:3,food:[]};
 const extras=()=>(st.night?`<rect width="${W}" height="${H}" fill="#141a45" opacity=".2"/>`:'')+mThing('cand',st.lit?'sh_candles1':'sh_candles0','The candles',450,972,mWide('ml_home','sh_candles0',450,972))+mDrawn('honey','The honey',296,1150,110,100,honeyS(296,1150))+(st.ap?st.sl?mDrawn('apple','The apple',684,1150,124,96,slicesS(684,1150,st.sl,st.dip)):'':mThing('apple','ap0','The apple',684,1150,mWide('ml_home','ap0',684,1150))),
  ko={at:'rosh',id:'rhkid',k:'rosh',back:extras,why:{honey:'The honey is for the challah and the apple, after Kiddush.',apple:'The apple comes after the challah.',cand:'The candles are lit.'}},
  tbl=()=>{const[bx,by]=S5[0],drops=st.hon?[...Array(9)].map((_,i)=>`<circle cx="${bx-46+(i*29)%92}" cy="${by-70+(i*17)%30}" r="6" fill="#e9a72c" stroke="#b9791c" stroke-width="1.5"/>`).join(''):'',sw=mWide('ml_home','ml_salt',...S5[4]),sh=sw*META.ml_salt[1]/META.ml_salt[0];
   easel(W,H,450,pic('ml_home',0,0,W,H)+extras()+st.food.map((q,i)=>mThing(q,MFOOD[q][0],MFOOD[q][2],S5[i+1][0],S5[i+1][1],mWide('ml_home',MFOOD[q][0],...S5[i+1]))).join('')+mThing('bread',st.br,'The challot',bx,by,mWide('ml_home',st.br,bx,by),drops)+(st.nat?mThing('cup','o_natla','The washing cup',S5[3][0],S5[3][1],mWide('ml_home','o_natla',...S5[3])):'')+`<ellipse cx="${S5[4][0]}" cy="${S5[4][1]-8}" rx="28" ry="9" fill="#3a2010" opacity=".28"/>`+pic('ml_salt',S5[4][0]-sw/2,S5[4][1]-sh,sw,sh));Z=[...MTAB.rosh[2]];shulFit()},
  bite=()=>{for(let i=0;i<3;i++)A.noise(1500,.12,.14,i*.2,.8)};
 kidWords('rhkid','rosh',[['And Shehecheyanu, for reaching this day.',SHH]]);
 /* before sunset: the bracha, and then the candles */
 S.t=1085;kidTable(ko,0);$('#fade').style.opacity=0;
 await mTap(gone,'rosh','Rosh Hashanah begins at sunset. I say the bracha, and then I light the candles.',['cand'],{x:'The candles come first, before sunset.'},'Peninei Halacha, Festivals 2:2');if(gone())return;
 cap('');await sayIt('ytNer');if(gone())return;st.lit=1;A.noise(3000,.35,.06,0,.8);kidTable(ko,0);cap('');await wait(1300);if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=1170;st.night=1;kidTable(ko,0);$('#fade').style.opacity=0;
 await kiddushAt(ko,gone);if(gone())return;
 /* washing and Hamotzi, as at every meal, and the challah goes into the honey */
 tbl();await mTap(gone,'rosh','There’s bread, so I wash first.',['cup'],{bread:'I wash my hands before Hamotzi.',x:'First I wash my hands.'});if(gone())return;
 await mealWash(1,'rosh');if(gone())return;await sayIt('netilat');if(gone())return;await mealDry();if(gone())return;st.nat=0;tbl();
 await mTap(gone,'rosh','I take the cover off, and hold both challot.',['bread'],{x:'First the bread.'});if(gone())return;st.br='ml_two';A.cloth();tbl();await wait(500);if(gone())return;cap('');await sayIt('hamotzi');if(gone())return;
 st.br='ml_cut';tbl();await mTap(gone,'rosh','On Rosh Hashanah many dip the challah in honey, for a good and sweet year.',['honey'],{x:'First the challah, with honey.'},'Peninei Halacha, Yamim Nora’im 3:12');if(gone())return;
 st.hon=1;tbl();await mTap(gone,'rosh','',['bread'],{x:'First I taste the challah.'});if(gone())return;bite();st.hon=0;tbl();
 /* the simanim, close to. The date first, with Ha'etz for all the fruit, and a bite before its Yehi Ratzon. For the others, its words and then a bite. The apple wants honey */
 {const ate=new Set();let up='',c='Before the meal we eat simanim, signs for the new year. Ha’etz over the date covers all the fruit.',sb='Peninei Halacha, Yamim Nora’im 3:13',q;
  const tray=()=>box7(640,640,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#f4ecdc"/><path d="M-3000 20H4000M-3000 628H4000" stroke="#cdbf9f" stroke-width="5"/>${Object.keys(SIM).map(k=>{const[x,y]=SIMAT[k];return`<g transform="translate(${x} ${y-30})" stroke="#3a2417" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">${up===k?'<ellipse cy="-34" rx="98" ry="74" fill="#ffc75e" opacity=".55" stroke="none"/>':''}${dishS(k,ate.has(k))}</g>`+(ate.has(k)?'':TP(k,x-98,y-152,196,160,SIM[k][0]))}).join('')}<rect x="-3000" y="-3000" width="7000" height="7000" fill="#141a45" opacity=".07" pointer-events="none"/>`,[4,10,632,620]),
   says=k=>{const[,h,t,e,w]=SIM[k];c=`<span class="he" style="display:block;font-size:20px">יְהִי רָצוֹן ${h}</span>Yehi ratzon ${t}: ${e}.`;sb=w};
  $('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;tray();$('#fade').style.opacity=0;
  for(;;){tray();q=await pickOne(c,sb,ate.has('date')&&ate.has('apple')&&!up?[['ok',ate.size>7?'Bring the soup':'That’s enough. Bring the soup',1]]:[]);if(gone())return;if(q==='ok')break;
   if(up&&q!=='honey'){if(q==='apple'){up='';c=sb='';continue}A.no();helped('rosh');wrongCap();c='The apple is in my hand. I dip it in the honey.';sb='';continue}
   if((q==='apple'||q==='pom')&&!ate.has('date')){A.no();helped('rosh');wrongCap();c='The date comes first. It’s one of the seven kinds the land of Israel is praised for, and its Ha’etz covers the other fruit.';sb='Peninei Halacha, Yamim Nora’im 3:13';continue}
   if(q==='honey'){if(!up){c='The honey is for the apple.';sb='';continue}up='';A.cloth();ate.add('apple');tray();bite();await wait(rewinding()?0:700);if(gone())return;cap('');await sayIt('rhyehi');if(gone())return;A.good(2);c=sb='';continue}
   if(q==='apple'){up='apple';A.tick();c='I dip a slice in the honey.';sb='Ha’etz over the date covers it.';continue}
   if(q==='date'){cap('');await sayIt('haetz');if(gone())return}
   ate.add(q);says(q);bite()}
  st.ap=1;st.sl=0;$('#fade').style.opacity=1;await wait(rewinding()?0:600);if(gone())return;tbl();$('#fade').style.opacity=0}
 /* and the meal itself */
 st.food=['soup','chick'];tbl();let first=1;
 while(st.food.length){const q=await mTap(gone,'rosh',first?'Hamotzi covers the soup and the chicken, because they are the meal.':'',[...st.food,'bread']);if(gone())return;first=0;
  if(q==='bread')bite();else{A.tone(1250,.12,.04);A.tone(1600,.1,.03,.12);st.food=st.food.filter(z=>z!==q)}tbl()}
 await okay('Today I add Ya’aleh veYavo, for Rosh Hashanah.','','Bentsh');if(gone())return;cap('');await mealBentsh(['yaaleh'],{day:['yt'],yt:'rosh'});if(gone())return;A.good(3)}
