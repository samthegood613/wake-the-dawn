/* ===== THE NIGHT OF SHAVUOT: I choose what to learn, and how long to stay =====
   From Sam's book 5.13, checked against Peninei Halacha, Moadim 13:8 to 13:14. Staying up is a custom, so going to bed is never a mistake.
   The Hebrew is from Sefaria: Ruth 1:16, Shemot 20:8 and Pirkei Avot 1:1. The painting is ChatGPT's */
YEAR.shav={n:'The night of Shavuot',s:'Learning in shul',b:'Shulchan Aruch',src:'Orach Chaim 494',c:'#2c4a7c',p:[
 {h:'The day we received the Torah',t:['Shavuot comes at the end of the forty-nine days of the Omer.','It’s the day Hashem gave us the Torah at Sinai.']},
 {h:'A night of learning',t:['Many people stay up on the first night and learn Torah. It’s a custom, and nobody has to stay all night.','I can learn whatever I like. The Sages say we learn best what our heart wants to learn.']},
 {h:'Flowers and cheesecake',t:['We decorate the shul with flowers and branches, because the Torah gives life.','Many people eat dairy foods on the first day. One reason is that the Torah is compared to milk and honey.']}],go:shavuot};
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
  await leaf('Ruth 1:16','Ruth stays with Naomi','עַמֵּךְ עַמִּי וֵאלֹקַיִךְ אֱלֹקָי','“Your people is my people, and your God is my God.”','Talk about it');if(gone())return;
  const q=await pickOne('My chavruta asks, “Why do you think we read Ruth on Shavuot?”','',shuffle([['t','She chose the Torah'],['k','It’s about kindness'],['d','King David came from her']]));if(gone())return;
  await okay({t:'“Yes. At Sinai our people accepted the Torah too, so her story belongs to this day.”',k:'“Yes. The Sages say it was written to teach us how great the reward for kindness is.”',d:'“Yes, he was her great-grandson. Some say that he died on Shavuot.”'}[q],'')}},
 ten:{n:'The Ten Commandments',did:'the Ten Commandments',go:async gone=>{
  await leaf('Shemot 20:8','At Sinai','זָכוֹר אֶת יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ','“Remember the day of Shabbat, to make it holy.” This is one of the ten.','See if I know them');if(gone())return;
  await covered(4,['Light Chanukah candles','Put up a mezuzah']);if(gone())return;await covered(7,['Keep kosher','Hear the shofar']);if(gone())return;
  await okay('“They’ll be read from the Torah in the morning,” my chavruta says.','')}},
 avot:{n:'Pirkei Avot',did:'the first mishnah of Pirkei Avot',go:async gone=>{
  await leaf('Pirkei Avot 1:1','From Sinai to us','מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ','“Moshe received the Torah from Sinai, and passed it on to Yehoshua.”','Who came next?');if(gone())return;
  await passOn();if(gone())return;await okay('“And teachers have passed it on ever since,” my chavruta says.','I think of someone who taught me.')}}};
function shavuot(){const my=++run,gone=()=>my!==run;(async()=>{const w=S.who==='w',done=[];S.t=1380;
 view('shav',w?215:690,'');lookAt(w?190:715,1030,640);
 await okay('It’s the first night of Shavuot. The shul is full of flowers, and people are learning.','I walked here, and my phone is at home, because it’s Yom Tov.','Find my chavruta');if(gone())return;
 await okay('Two people who learn together are called a chavruta. Mine has kept me a seat.','','Sit down');if(gone())return;
 for(;;){const k=await pickOne(done.length?`It’s ${clock()}. What now?`:'What shall we learn?',done.length?'I can learn something else, or go home to bed.':'I can choose whatever I like.',[...Object.entries(LEARN).filter(([k])=>!done.includes(k)).map(([k,l])=>[k,l.n]),...(done.length?[['bed','Go home to bed']]:[])]);if(gone())return;
  if(k==='bed')break;A.page();await LEARN[k].go(gone);if(gone())return;done.push(k);S.t=(S.t+145)%1440;$('#clk').textContent=clock();if(done.length===3)break}
 const all=done.length===3,list=done.map(k=>LEARN[k].did);
 if(all){$('#fade').style.opacity=1;await wait(650);if(gone())return;S.t=375;S.L=S.Ls=.7;easel(1500,1000,760,`<image href="${IMG.view}" width="1500" height="1000"/>`);$('#panel').innerHTML='';cap('');$('#fade').style.opacity=0;await wait(300);
  await okay('We’ve learnt all night, and the sky is getting light. We’ll daven together as the sun comes up.','I haven’t slept, so I listen to the brachot on Torah from someone who has.','Finish');if(gone())return}
 yearEnd('The night of Shavuot',[`I learnt ${list.length>1?list.slice(0,-1).join(', ')+' and '+list.at(-1):list[0]}.`,all?'I stayed until the morning.':'Then I went home to bed, so that I’d be awake for davening.','In shul we’ll hear the Ten Commandments read from the Torah.'],'Learn again',shavuot)})()}
