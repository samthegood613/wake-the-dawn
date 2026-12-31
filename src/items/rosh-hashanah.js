/* ===== ROSH HASHANAH: hearing the shofar =====
   From Sam's book 5.15, checked against Peninei Halacha, Yamim Nora'im 4:2 to 4:12. The brachot are from the Metsudah Machzor, Ashkenaz, and the
   Rambam (Laws of Teshuvah 3:4) is in Rabbi Touger's translation, both on Sefaria.
   A teruah is at least nine short sounds, and may be more if they don't stop (4:11). The tekiah is at least as long as what it surrounds (4:12) */
YEAR.rosh={n:'Rosh Hashanah',s:'Hearing the shofar',b:'Shulchan Aruch',src:'Orach Chaim 585 to 592',c:'#2c4a7c',p:[
 {h:'A day of shofar',t:['Rosh Hashanah is the start of the year, and the day of judgment. We crown Hashem as our King.','The Torah’s mitzvah for the day is to hear the shofar.']},
 {h:'Hearing it',t:['The mitzvah is to hear, not to blow. One person blows for everyone, and says the brachot for us all.','I need to hear each sound from beginning to end, so I’m completely quiet.']},
 {h:'Three sounds',t:['Tekiah is one long, steady sound. Shevarim is three sighs. Teruah is a run of at least nine short sobs.','A tekiah always comes before and after.']},
 {h:'The three parts of Mussaf',t:['Mussaf has three parts today, each made of pesukim. The shofar is blown after each one.'],q:[['Malchuyot','Hashem is King'],['Zichronot','Hashem remembers'],['Shofarot','the shofar']]}],go:rosh};
/* the sounds are a real shofar (audio/README.md). The bars follow the recording: [start, length] in seconds */
const SHO={tek:[[0,2.7]],tekl:[[0,4.9]],ged:[[0,9]],shev:[[0,.6],[.97,.6],[1.83,.65]],ter:Array.from({length:20},(_,i)=>[i*.112,.075])};
SHO.both=[...SHO.shev,...SHO.ter.map(([a,l])=>[a+2.65,l])];
const BLAST={tek:'Tekiah',tekl:'Tekiah',shev:'Shevarim',ter:'Teruah',both:'Shevarim and teruah',ged:'Tekiah gedolah'},endOf=p=>p.at(-1)[0]+p.at(-1)[1];
const barsOf=(p,T,live)=>`<div class="bars${live?' live':''}" aria-hidden="true">${p.map(([a,l])=>`<i style="left:${a/T*100}%;width:${l/T*100}%;--a:${a}s;--l:${l}s"></i>`).join('')}</div>`;
const sound1=k=>voice('shofar_'+k);
/* it is blown, and I listen. The bars fill as it sounds */
async function blow(k,gone,named){const p=SHO[k],T=endOf(p);
 $('#panel').innerHTML=`<div class="blast"><img src="${IMG.o_shofar}" alt=""><p role="status">${named?BLAST[k]:'I listen'}</p>${barsOf(p,T,1)}</div>`;document.body.className='pan sh';shulFit&&shulFit();$('#panel .blast').classList.add('on');sound1(k);await wait(T*1000+900);return!gone()}
/* the day before: I learn to tell the three sounds apart */
const threeSounds=()=>new Promise(f=>{const heard=new Set();cap('I’ll learn the three sounds first, so that I know what I’m hearing.','');
 panel(`<div class="tri">${['tek','shev','ter'].map(k=>{const p=SHO[k];return`<button data-s="${k}"><b>${BLAST[k]}</b>${barsOf(p,2.7)}<small>${{tek:'one long, steady sound',shev:'three sighs',ter:'a run of short sobs'}[k]}</small></button>`}).join('')}</div><button class="btn" data-n style="display:none">Go to shul</button><p class="soft crd">Shofar blown by Tom A. Fürstenberg, 2011. Edited. <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></p>`,0);document.body.className='pan sh';
 let on1=0;on('[data-s]',async b=>{if(on1)return;on1=1;const k=b.dataset.s;b.classList.add('on');$$('i',b).forEach(e=>e.style.animation='none');void b.offsetWidth;$$('i',b).forEach(e=>e.style.animation='');b.querySelector('.bars').classList.add('live');sound1(k);await wait(3100);on1=0;if(!b.isConnected)return;b.classList.remove('on');b.querySelector('.bars').classList.remove('live');b.classList.add('hd');heard.add(k);if(heard.size===3)$('#panel [data-n]').style.display=''});
 on('[data-n]',()=>{A.tick();$('#panel').innerHTML='';f()})});
const SHB=[B1,K1,['לִשְׁמֹעַ קוֹל שׁוֹפָר','lishmo’a kol shofar','to hear the sound of the shofar.']],SHH=[B1,['שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה','shehecheyanu vekiyemanu vehigi’anu lazman hazeh','who kept us alive, looked after us, and brought us to this time.']];
const heardBracha=(h,ph)=>new Promise(f=>{cap(h,'');panel(`<div class="page" style="--c:#2c4a7c"><p class="he">${ph.map(q=>q[0]).join(' ')}</p><p class="tr">${ph.map(q=>q[2]).join(' ')}</p></div><div class="list" style="margin-top:10px"><button class="btn" data-n>Amen</button></div>`,0);document.body.className='pan sh';shulFit();on('[data-n]',()=>{A.good(2);$('#panel').innerHTML='';f()})});
const standUp=()=>$$('#shul .bk').forEach(e=>e.setAttribute('class','bk'));
function rosh(){const my=++run,gone=()=>my!==run;(async()=>{
 S.t=1020;S.L=S.Ls=.8;easel(1200,800,330,roomPic('living','')+'<g id="hush"/>');await threeSounds();if(gone())return;
 $('#fade').style.opacity=1;await wait(700);if(gone())return;S.t=620;$('#clk').textContent=clock();shulView();$('#shul svg').insertAdjacentHTML('beforeend','<g id="hush"/>');$('#fade').style.opacity=0;
 await okay('It’s the morning of Rosh Hashanah, and the shul is full. We’ve read from the Torah.','Now it’s time for the shofar.','Stand up');if(gone())return;standUp();A.cloth();
 await until('rosh','One person will blow for all of us, and say the brachot first. What do I do?','',shuffle([['say','Say the brachot with him'],['hear','Listen, and answer Amen'],['wait','Wait until I hear the shofar']]),'hear',{say:'He says them for all of us. I listen to every word, and answer Amen.',wait:'The brachot are for me too. I listen, and answer Amen.'});if(gone())return;
 await heardBracha('The first bracha, on the mitzvah.',SHB);if(gone())return;await heardBracha('The second, for reaching this day.',SHH);if(gone())return;
 await until('rosh','The man beside me leans over. “Shanah tovah! How’s your new job?”'.replace('The man',S.who==='w'?'The woman':'The man'),'',shuffle([['talk','Tell him about it'.replace('him',S.who==='w'?'her':'him')],['smile','Smile, and stay quiet']]),'smile',{talk:'We’ve said the brachot, so I don’t talk until all the shofar blowing is over, after Mussaf. A smile says enough.'});if(gone())return;
 cap('He begins. I listen to each sound from beginning to end.','');
 for(const k of['tekl','both','tekl'])if(!await blow(k,gone,1))return;
 for(const m of['shev','ter']){cap('This time I listen for what’s in the middle.','');for(const k of['tek',m,'tek'])if(!await blow(k,gone))return;
  await until('rosh','What did I hear in the middle?','I think it, and don’t say it aloud.',shuffle([['shev','Shevarim, three sighs'],['ter','Teruah, a run of short sobs']]),m,{shev:'Those were short and quick, like sobbing. That’s teruah.',ter:'Those were longer, and only three, like sighing. That’s shevarim.'});if(gone())return}
 await okay('We hear each set three times. That makes thirty sounds, and there are more during Mussaf.','The last one is the longest of all.','Listen');if(gone())return;
 cap('Tekiah gedolah.','');if(!await blow('ged',gone,1))return;
 const q=await pickOne('It’s quiet again. What did it feel like?','',[['wake','It woke me up'],['cry','It sounded like crying'],['king','It sounded like a king arriving']]);if(gone())return;
 await okay({wake:'The Rambam heard that too. He says it’s as if the shofar is calling, “Wake up you sleepy ones from your sleep.”',cry:'The Sages heard that too. Shevarim is like sighing, and teruah is like sobbing.',king:'On Rosh Hashanah we crown Hashem as our King, and the shofar is part of that.'}[q],q==='wake'?'Laws of Teshuvah 3:4':'','Go on');if(gone())return;
 await roshMussaf(gone);if(gone())return;
 yearEnd('Shanah tovah',['I heard the shofar, and stayed quiet until the last sound.','I found my way through Mussaf: Malchuyot, Zichronot and Shofarot.','At home there’ll be round challah, and an apple dipped in honey.'],'Hear it again',rosh)})()}
