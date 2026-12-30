/* ===== ROSH HASHANAH: hearing the shofar =====
   From Sam's book 5.15, checked against Peninei Halacha, Yamim Nora'im 4:2 to 4:12. The brachot are from the Metsudah Machzor, Ashkenaz, and the
   Rambam (Laws of Teshuvah 3:4) is in Rabbi Touger's translation, both on Sefaria.
   A teruah is nine short sounds, each of the three in shevarim is as long as three of them, and the tekiah is as long as what it surrounds */
YEAR.rosh={n:'Rosh Hashanah',s:'Hearing the shofar',b:'Shulchan Aruch',src:'Orach Chaim 585 to 592',c:'#2c4a7c',p:[
 {h:'A day of shofar',t:['Rosh Hashanah is the start of the year, and the day of judgment. We crown Hashem as our King.','The Torah’s mitzvah for the day is to hear the shofar.']},
 {h:'Hearing it',t:['The mitzvah is to hear, not to blow. One person blows for everyone, and says the brachot for us all.','I need to hear each sound from beginning to end, so I’m completely quiet.']},
 {h:'Three sounds',t:['Tekiah is one long, steady sound. Shevarim is three sighs. Teruah is nine short sobs.','A tekiah always comes before and after.']}],go:rosh};
Object.assign(A,{
 /* one breath into the horn: a reedy note with a little air in it. up: it rises at the end; from: where it slides from */
 horn(w,t,f,{from=f*.93,up=f,v=.13}={}){const c=this.ctx;if(!c)return;const n=c.currentTime+w,g=c.createGain(),l=c.createBiquadFilter(),k=c.createBiquadFilter(),vb=c.createOscillator(),vg=c.createGain();
  l.type='lowpass';l.Q.value=1.2;l.frequency.setValueAtTime(700,n);l.frequency.linearRampToValueAtTime(2300,n+Math.min(.12,t*.4));k.type='peaking';k.frequency.value=980;k.gain.value=8;k.Q.value=1.1;
  g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.min(.05,t*.25));g.gain.setValueAtTime(v,n+t*.8);g.gain.linearRampToValueAtTime(0,n+t);vb.frequency.value=5.2;vg.gain.setValueAtTime(0,n);vg.gain.linearRampToValueAtTime(f*.006,n+t*.6);vb.connect(vg);
  [['sawtooth',1,.62],['square',1.002,.2],['sine',2,.3]].forEach(([ty,m,a])=>{const o=c.createOscillator(),q=c.createGain();o.type=ty;o.frequency.setValueAtTime(from*m,n);o.frequency.exponentialRampToValueAtTime(f*m,n+Math.min(.1,t*.4));o.frequency.setValueAtTime(f*m,n+t*.82);o.frequency.exponentialRampToValueAtTime(up*m,n+t);vg.connect(o.frequency);q.gain.value=a;o.connect(q).connect(l);o.start(n);o.stop(n+t+.03)});
  l.connect(k).connect(g).connect(this.m);vb.start(n);vb.stop(n+t+.03);this.noise(1500,t,v*.16,w,.7)}});
const TM=.23,PART={ /* the sounds as [start, length] in seconds */
 tek:t=>[[0,t]],shev:()=>[0,1,2].map(i=>[i*(TM*3+.09),TM*3]),ter:()=>Array.from({length:9},(_,i)=>[i*TM,TM*.82])};
const BLAST={tek:'Tekiah',shev:'Shevarim',ter:'Teruah',both:'Shevarim and teruah',ged:'Tekiah gedolah'},MID={shev:TM*9+.2,ter:TM*9,both:TM*18+.55};
/* the pieces of one sound, and how long it lasts */
const pieces1=(k,t)=>k==='both'?[...PART.shev().map(q=>[...q,'shev']),...PART.ter().map(([a,l])=>[a+TM*9+.42,l,'ter'])]:PART[k==='ged'?'tek':k](t).map(q=>[...q,k]);
const barsOf=(p,T,live)=>`<div class="bars${live?' live':''}" aria-hidden="true">${p.map(([a,l])=>`<i style="left:${a/T*100}%;width:${l/T*100}%;--a:${a}s;--l:${l}s"></i>`).join('')}</div>`;
const sound1=p=>p.forEach(([a,l,k])=>k==='shev'?A.horn(a+.05,l,392,{from:294,up:415}):k==='ter'?A.horn(a+.05,l,392,{from:370,v:.12}):A.horn(a+.05,l,392,{from:294,up:l>5?440:400}));
/* it is blown, and I listen. The bars fill as it sounds */
async function blow(k,t,gone,named){const p=pieces1(k,t),T=p.at(-1)[0]+p.at(-1)[1];
 $('#panel').innerHTML=`<div class="blast"><img src="${IMG.o_shofar}" alt=""><p role="status">${named?BLAST[k]:'I listen'}</p>${barsOf(p,T,1)}</div>`;document.body.className='pan sh';shulFit&&shulFit();$('#panel .blast').classList.add('on');sound1(p);await wait(T*1000+650);return!gone()}
/* the day before: I learn to tell the three sounds apart */
const threeSounds=()=>new Promise(f=>{const heard=new Set();cap('I’ll learn the three sounds first, so that I know what I’m hearing.','I tap each one.');
 panel(`<div class="tri">${['tek','shev','ter'].map(k=>{const p=pieces1(k,TM*9);return`<button data-s="${k}"><b>${BLAST[k]}</b>${barsOf(p,p.at(-1)[0]+p.at(-1)[1])}<small>${{tek:'one long, steady sound',shev:'three sighs',ter:'nine short sobs'}[k]}</small></button>`}).join('')}</div><button class="btn" data-n style="display:none">I know them now</button>`,0);document.body.className='pan sh';
 let on1=0;on('[data-s]',async b=>{if(on1)return;on1=1;const k=b.dataset.s,p=pieces1(k,TM*9);b.classList.add('on');$$('i',b).forEach(e=>e.style.animation='none');void b.offsetWidth;$$('i',b).forEach(e=>e.style.animation='');b.querySelector('.bars').classList.add('live');sound1(p);await wait(TM*9000+500);on1=0;if(!b.isConnected)return;b.classList.remove('on');b.querySelector('.bars').classList.remove('live');b.classList.add('hd');heard.add(k);if(heard.size===3)$('#panel [data-n]').style.display=''});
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
 for(const[k,t]of[['tek',MID.both],['both'],['tek',MID.both]])if(!await blow(k,t,gone,1))return;
 for(const m of['shev','ter']){cap('This time I listen for what’s in the middle.','');for(const[k,t]of[['tek',MID[m]],[m],['tek',MID[m]]])if(!await blow(k,t,gone))return;
  await until('rosh','What did I hear in the middle?','I think it, and don’t say it aloud.',shuffle([['shev','Shevarim, three sighs'],['ter','Teruah, nine short sobs']]),m,{shev:'Those were short and quick, like sobbing. That’s teruah.',ter:'Those were longer, and only three, like sighing. That’s shevarim.'});if(gone())return}
 await okay('We hear each set three times. That makes thirty sounds, and there are more during Mussaf.','The last one is the longest of all.','Listen');if(gone())return;
 cap('Tekiah gedolah.','');if(!await blow('ged',8.5,gone,1))return;
 const q=await pickOne('It’s quiet again. What did it feel like?','Everyone hears it differently.',[['wake','It woke me up'],['cry','It sounded like crying'],['king','It sounded like a king arriving']]);if(gone())return;
 await okay({wake:'The Rambam heard that too. He says it’s as if the shofar is calling, “Wake up you sleepy ones from your sleep.”',cry:'The Sages heard that too. Shevarim is like sighing, and teruah is like sobbing.',king:'On Rosh Hashanah we crown Hashem as our King, and the shofar is part of that.'}[q],q==='wake'?'Laws of Teshuvah 3:4':'','Go on');if(gone())return;
 yearEnd('Shanah tovah',['I stood with everyone and heard the shofar.','I listened to the brachot, answered Amen, and stayed quiet until the last sound.','At home there’ll be round challah, and an apple dipped in honey.'],'Hear it again',rosh)})()}
