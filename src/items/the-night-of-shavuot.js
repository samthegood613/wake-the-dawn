/* ===== THE NIGHT OF SHAVUOT: a night with hours in it. I can’t do everything, I get tired, and I learn by asking =====
   From Sam’s book 5.13 and Peninei Halacha, Moadim 3:2 and 13:8 to 13:12, and Prayer 10:7. Staying up is a custom, so going to bed is never a mistake.
   The Hebrew is from Sefaria: Ruth 1:16, Shemot 20:8 and Pirkei Avot 1:1. The painting is ChatGPT's */
YEAR.shav={n:'The night of Shavuot',s:'Learning in shul',b:'Shulchan Aruch',src:'Orach Chaim 494',c:'#2c4a7c',p:[
 {h:'The day we received the Torah',qt:[['ביום חמשים לספירת העומר הוא חג שבועות','“The fiftieth day of the counting of the Omer is the festival of Shavuot.”','Orach Chaim 494:1']],t:['Shavuot comes at the end of the forty-nine days of the Omer.','It’s the day Hashem gave us the Torah at Sinai.']},
 {h:'A night of learning',t:['Many people stay up on the first night and learn Torah. It’s a custom, and nobody has to stay all night.','I can learn whatever I like. The Sages say we learn best what our heart wants to learn.']},
 {h:'Flowers and cheesecake',qt:[['ונוהגין לשטוח עשבים בשבועות בבית הכנסת והבתים זכר לשמחת מתן תורה','“The custom is to spread greenery in shul and at home on Shavuot, in memory of the joy of the giving of the Torah.”','The Rema, Orach Chaim 494:3'],['ונוהגין בכל מקום לאכול מאכלי חלב ביום ראשון של שבועות','“And the custom everywhere is to eat dairy foods on the first day of Shavuot.”','The Rema, Orach Chaim 494:3']],t:['We decorate the shul with flowers and branches, and many people eat dairy foods on the first day.']}],go:shavuot};
const leaf=(src,h,he,en,b)=>new Promise(f=>{cap('');panel(`<div class="page" style="--c:#2c4a7c"><small>${src}</small><h3>${h}</h3><p class="he">${he}</p><p class="tr">${en}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>${b}</button></div>`,0);document.body.className='pan sh';on('[data-n]',()=>{A.page();$('#panel').innerHTML='';f()})});
/* the Ten Commandments in a few words each. My chavruta covers two of them */
const COMM=['I am Hashem your God','Have no other gods','Don’t misuse Hashem’s name','Remember Shabbat','Honour your father and mother','Don’t murder','Be faithful in marriage','Don’t steal','Don’t lie as a witness','Don’t envy what others have'];
const covered=(n,wrong)=>new Promise(f=>{cap('My chavruta covers one of the Ten Commandments.','Which one is it?');
 panel(`<ol class="ten">${COMM.map((t,i)=>`<li${i===n?' class="cv"':''}>${i===n?'?':t}</li>`).join('')}</ol><div class="list">${shuffle([COMM[n],...wrong]).map(t=>`<button class="btn alt" data-t="${t}">${t}</button>`).join('')}</div>`,0);document.body.className='pan sh';
 on('[data-t]',async b=>{if(b.dataset.t!==COMM[n]){A.no();shake(b);b.disabled=true;b.style.opacity=.45;return cap('That’s a mitzvah too, but it isn’t one of the ten.','')}
  A.good(3);const c=$('#panel .cv');c.textContent=COMM[n];c.className='';$('#panel .list').innerHTML='<button class="btn" data-n>Go on</button>';cap('That’s the one.');on('[data-n]',()=>{$('#panel').innerHTML='';f()})})});
/* who passed the Torah on: I tap them in order */
const CHAIN=['Moshe','Yehoshua','The elders','The prophets','The Great Assembly'];
const passOn=()=>new Promise(f=>{let i=1;cap('Moshe received the Torah at Sinai. Who passed it on, and in what order?','');
 panel(`<p class="chn" role="status"><b>Moshe</b></p><div class="list">${shuffle(CHAIN.slice(1)).map(t=>`<button class="btn alt" data-t="${t}">${t}</button>`).join('')}</div>`,0);document.body.className='pan sh';
 on('[data-t]',b=>{if(b.dataset.t!==CHAIN[i]){A.no();shake(b);return cap(`Not yet. Who received it from ${CHAIN[i-1].replace('The','the')}?`,'')}
  A.good(3);$('#panel .chn').innerHTML+=` <i>›</i> <b>${CHAIN[i]}</b>`;b.remove();cap('');if(++i<5)return;
  $('#panel .list').innerHTML='<button class="btn" data-n>Go on</button>';on('[data-n]',()=>{$('#panel').innerHTML='';f()})})});
const LEARN={
 ruth:{n:'The book of Ruth',did:'the book of Ruth',go:async gone=>{
  await leaf('Ruth 1:16','Ruth stays with Naomi','עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי','“Your people is my people, and your God is my God.”','Talk about it');if(gone())return;
  const q=await pickOne('My chavruta asks, “Why do you think we read Ruth on Shavuot?”','',shuffle([['t','She chose the Torah'],['k','It’s about kindness'],['d','King David came from her']]));if(gone())return;
  await okay({t:'“Yes. At Sinai our people accepted the Torah too, so her story belongs to this day.”',k:'“Yes. The Sages say it was written to teach us how great the reward for kindness is.”',d:'“Yes, he was her great-grandson. Some say that he died on Shavuot.”'}[q],'')}},
 ten:{n:'The Ten Commandments',did:'the Ten Commandments',go:async gone=>{
  await leaf('Shemot 20:8','At Sinai','זָכוֹר אֶת יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ','“Remember the day of Shabbat, to make it holy.” This is one of the ten.','See if I know them');if(gone())return;
  await covered(4,['Light Chanukah candles','Put up a mezuzah']);if(gone())return;await covered(7,['Keep kosher','Hear the shofar']);if(gone())return;
  await okay('“They’ll be read from the Torah in the morning,” my chavruta says.','')}},
 avot:{n:'Pirkei Avot',did:'the first mishnah of Pirkei Avot',go:async gone=>{
  await leaf('Pirkei Avot 1:1','From Sinai to us','מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ','“Moshe received the Torah from Sinai, and passed it on to Yehoshua.”','Who came next?');if(gone())return;
  await passOn();if(gone())return;await okay('“And teachers have passed it on ever since,” my chavruta says.')}}};
/* one sitting: my chavruta reads the mishnah, and I tap the word I'd ask about. Nobody is marked right */
const ASKED={sinai:'why it begins at Sinai',yeho:'why it was Yehoshua',pass:'who passed it on'};
const word=(C,done)=>kept(()=>new Promise(f=>{const W=(k,t)=>done.includes(k)?t:`<button class="wd" data-w="${k}">${t}</button>`;
 cap(`${C} reads the mishnah aloud.`,done.length?'I tap another word I’d ask about.':'I tap the word I’d ask about.');
 panel(`<div class="page" style="--c:#7a4a2c"><small>Pirkei Avot 1:1</small><h3>From Sinai to us</h3><p class="he">מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ</p><p class="tr">“Moshe received the Torah <span class="nw">${W('sinai','from Sinai')},</span> and ${W('pass','passed it on')} to <span class="nw">${W('yeho','Yehoshua')}.”</span></p></div>`,0);document.body.className='pan sh';
 on('[data-w]',b=>{A.page();$('#panel').innerHTML='';f(b.dataset.w)})}));
async function sitting(C,done,gone){const k=await word(C,done);if(gone())return;done.push(k);
 if(k==='pass'){await passOn();if(gone())return;return okay(`“And teachers have passed it on ever since,” ${C} says.`)}
 if(k==='sinai'){await okay(`${C}: “The Bartenura asks that too. This book is about how to behave. It opens at Sinai to tell us that this is Torah as well.”`,'Rabbi Ovadiah of Bartenura, on this mishnah');if(gone())return;
  const q=await pickOne(`${C}: “Did you think of it that way?”`,'',[['y','Yes, I did'],['n','No. I thought Torah was the rules'],['m','I’m not sure yet']]);if(gone())return;
  return okay({y:'“Then you’re ahead of me. I only learnt it last year.”',n:'“So did I, until last year.”',m:'“Good. Ask me again at three o’clock.”'}[q],'')}
 await okay(`${C}: “The Torah says that Yehoshua never left Moshe’s tent. He was the one who stayed.”`,'Shemot 33:11');if(gone())return;
 const q=await pickOne(`${C}: “Whom did you stay close to, to learn?”`,'',[['t','A teacher of mine'],['f','Someone in my family'],['l','I’m still looking']]);if(gone())return;
 return okay(q==='l'?'“Pirkei Avot has something to say about that. It’s on the next page.”':'“Tell me about them on the way home.”','')}
function shavuot(){const my=++run,gone=()=>my!==run;(async()=>{const w=S.who==='w',C=w?'Leah':'Ezra',O=w?'Daniel':'Rachel',he=w?'she':'he',ohe=w?'he':'she',done=[],did=[];let bed=false,nap=false;
 const at=t=>{S.t=t;$('#clk').textContent=clock()},home=()=>{view('shav',w?215:690,'');lookAt(w?190:715,1030,640)};
 S.t=1350;home();
 await okay('It’s the first night of Shavuot. The shul is full of flowers, and people are learning.','I walked here, and my phone is at home, because it’s Yom Tov.','Find my chavruta');if(gone())return;
 await okay(`Two people who learn together are called a chavruta. Mine is ${C}, and ${he} has kept me a seat.`,'In Cape Town, Shavuot comes in winter, so the night is long.','Sit down');if(gone())return;
 at(1380);await sitting(C,done,gone);if(gone())return;
 for(;;){at(45);
  let q=await pickOne('It’s a quarter to one. Two things are starting.','I can’t be at both.',[['shiur','The Rabbi’s shiur on Ruth, in the hall',1],['sit',`The next word, with ${C}`,1],['bed','Go home to bed']]);if(gone())return;
  if(q==='bed'){bed=true;break}
  if(q==='sit'){await sitting(C,done,gone);if(gone())return;did.push('I stayed at the table, and missed the shiur.')}
  else{await okay('In the hall, men and women sit together for the shiur. The Rabbi: “Ruth has no laws in it. So why was it written?”','','Listen');if(gone())return;
   await okay('“To teach how great the reward is for acts of kindness.”','Ruth Rabbah 2:14');if(gone())return;
   await okay(`The Rabbi: “Where is the kindness?” ${O} answers from the next row. “She went out to glean, so that Naomi could eat.”`,`I met ${O} at Ezra’s seder.`,`Go back to ${C}`);if(gone())return;
   did.push('I went to the Rabbi’s shiur on Ruth.')}
  at(180);const sv=$('#shul');sv.style.transition='filter 1.2s';sv.style.filter='blur(3px)';setTimeout(()=>sv.style.filter='',2600);
  q=await pickOne('It’s three o’clock. I’ve read the same line three times.',`${C} is yawning too.`,[['tea','Tea from the urn',1],['air','The steps outside',1],['nap','Shut my eyes for a minute'],['bed','Go home to bed']]);if(gone())return;
  if(q!=='nap')sv.style.filter='';
  if(q==='bed'){bed=true;break}
  if(q==='tea'){/* the urn's own table (the paintings are shabbat-day.js's): a bag in a dry cup, then water from the tap, then Shehakol with the cup in my hand.
     Peninei Halacha, Berakhot 8:3: tea is Shehakol. 10:10: sipped slowly, it has no bracha after it (Sam, 31 December) */
   const urn=(i,an,tp)=>{easel(600,560,300,pic('sh_counter',0,0,600,559.7)+sdUrn(100,345,1,1)+(an?'<rect x="92" y="300" width="7" height="54" rx="3.5" fill="#cfe7ef"><animate attributeName="opacity" values="1;1;0" keyTimes="0;.85;1" dur="1.3s" fill="freeze"/></rect>':'')+'<ellipse cx="98" cy="413" rx="36" ry="5" fill="#3a2a1a" opacity=".2"/>'+sdCup(57,i,an?[5,.3]:0)+(tp?TP('urn',20,70,160,220,'The urn')+TP('cup',50,318,114,116,'My cup'):''));Z=[212,285,440];shulFit();$('#clk').textContent=clock()};
   urn(5,0,1);await tapFor('shav','The urn has been on since before Yom Tov, and on Yom Tov I may make tea.','',['urn','cup']);if(gone())return;
   A.pour();urn(2,1);cap('');await wait(1500);if(gone())return;urn(2,0,1);
   await tapFor('shav','','',['cup'],{urn:'My cup is full.'});if(gone())return;cap('');await sayIt('shehakol');if(gone())return;sipIt();urn(4);await wait(700);if(gone())return;home();at(180);
   await okay(`${O} is at the tea table. “I keep thinking about Ruth,” ${ohe} says. “Naomi told her to go home, and she stayed.”`,'','Talk about it');if(gone())return;
   const r=await pickOne(`${O}: “Why do you think she stayed?”`,'',[['k','She couldn’t leave Naomi alone'],['h','She had found her home'],['d','I don’t know yet']]);if(gone())return;
   await okay({k:'“That’s what I thought. The kindness came first.”',h:'“I like that. I hadn’t seen it that way.”',d:'“Nor do I. Let’s ask the Rabbi tomorrow.”'}[r],`${C} is waving from the door.`,'Go back in');if(gone())return;
   did.push(`I talked about Ruth with ${O} over tea.`)}
  else if(q==='air'){await okay('It’s cold on the steps, and the stars are out over the mountain.','','Go back in');if(gone())return;did.push('At three I stood outside in the cold.')}
  else{nap=true;$('#fade').style.opacity=1;await wait(900);if(gone())return;at(330);sv.style.filter='';$('#fade').style.opacity=0;
   await okay('I open my eyes, and it’s half past five. My cheek is on the book.',`${C}: “You didn’t miss much. I slept too.”`,'Sit up');if(gone())return;did.push('At three I slept on my book.');break}
  at(270);q=await pickOne('It’s half past four. One more, before it gets light.','',[['ten','The Ten Commandments',1],...(done.length<3?[['word','Another word in the mishnah',1]]:[]),['bed','Go home to bed']]);if(gone())return;
  if(q==='bed'){bed=true;break}
  if(q==='ten'){A.page();await LEARN.ten.go(gone);if(gone())return;did.push('Before dawn we went through the Ten Commandments.')}else{await sitting(C,done,gone);if(gone())return}
  break}
 const asked=done.map(k=>ASKED[k]),list=asked.length>1?asked.slice(0,-1).join(', ')+' and '+asked.at(-1):asked[0];
 if(!bed){$('#fade').style.opacity=1;await wait(650);if(gone())return;at(375);S.L=S.Ls=.7;easel(1500,1000,760,`<image href="${IMG.view}" width="1500" height="1000"/>`);$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(300);
  await okay('We go out onto the steps. The sky is getting light behind the mountain.','','Go in to daven');if(gone())return;
  await okay('I use the bathroom and wash my hands, and say the bracha. Then I listen to the brachot on Torah from someone who slept at home.','We’ll daven together as the sun comes up.','Finish');if(gone())return}
 yearEnd('The night of Shavuot',[`With ${C} I asked ${list}.`,...did,bed?'Then I went home to bed, so that I’d be awake for davening.':nap?'I saw the dawn from the steps.':'I stayed until the morning, and saw the dawn from the steps.',...(did.length>1?[]:['In shul we’ll hear the Ten Commandments read from the Torah.'])],'Learn again',shavuot)})()}
