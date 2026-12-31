/* ===== SETTINGS: the music, all the sound, and starting again =====
   Sam asked for it on 31 December. Starting again forgets my progress, and keeps my notes, my recordings and these settings */
const KEEP=/^dawn_(p_)?(mute|quiet|hard|slow|notes|big)$/,LIVE='https://wake-the-dawn.netlify.app';
if(LS.get('big',false))document.documentElement.classList.add('bgw');
const ABOUT=['Wake the Dawn is a game about ordinary Jewish life in Cape Town. I wake up, wash my hands, daven, eat and go to shul, and I meet the chagim one after another, as Daniel or as Rachel.','It’s for anyone who would like to learn by doing: adults who are beginning, families and children.','A mistake gets a reason and another try. Nothing is counted, and nobody is watching.','Nothing I do here is sent anywhere. My place in the story stays on this phone.','The name comes from Tehillim 57:9: “I will wake the dawn.”'],
 CREDITS=[['Made by','Rabbi Sam Thurgood, Cape Town'],['Halachah','Follows Peninei Halacha, by Rabbi Eliezer Melamed'],['Texts','Hebrew texts from Sefaria'],['Words of Torah','Rabbi Lord Jonathan Sacks, of blessed memory'],['A true story','Fred Lessing and his bear, from Yad Vashem'],['Pictures','Painted with ChatGPT, to Sam’s direction, in watercolour and ink'],['Building','Written with Claude'],['Thank you','To everyone who played it first and said what was wrong']];
function settings(sure,page){$('#who').className='who one yrs';$('#whoq').textContent=page==='about'?'About this game':page==='credits'?'Credits':'Settings';
 if(page){$('#who').innerHTML=`<div class="setl abt">${page==='about'?ABOUT.map(t=>`<p>${t}</p>`).join(''):CREDITS.map(([a,b])=>`<p><b>${a}</b> <span>${b}</span></p>`).join('')}</div><button class="btn alt" data-bk>Back</button>`;$('#who [data-bk]').onclick=()=>{A.on();A.tick();settings()};return}
 const seg=(a,on)=>`<div class="seg" role="group"><button data-${a}="1" aria-pressed="${on}">On</button><button data-${a}="0" aria-pressed="${!on}">Off</button></div>`,
  sound=(mute,quiet)=>{A.on();A.mute=mute;A.quiet=quiet;LS.set('mute',mute);LS.set('quiet',quiet);if(A.m)A.m.gain.value=mute?0:.9;A.level();muteIcon();settings()};
 $('#who').innerHTML=`<div class="setl"><p><b>Music</b></p>${seg('mu',!A.mute&&!A.quiet)}<p><b>All sound</b> <span>the music, the voices and the other sounds</span></p>${seg('so',!A.mute)}
  <p><b>Bigger words</b></p>${seg('bg',document.documentElement.classList.contains('bgw'))}
  <p><b>Start again</b> <span>${sure?'This forgets where I am in the story and what I’ve learnt. It can’t be undone.':'I begin the story from the first morning. My notes and recordings stay.'}</span></p>
  ${sure?'<button class="btn" data-yes>Yes, start again</button><button class="btn alt" data-no>No, keep my place</button>':'<button class="btn alt" data-re>Start again</button>'}
  <p><b>This game</b> <span data-said></span></p><button class="btn alt" data-sh>Share it with a friend</button><button class="btn alt" data-ab>About this game</button><button class="btn alt" data-cr>Credits</button></div><button class="btn alt" data-bk>Back</button>`;
 $$('#who [data-mu]').forEach(b=>b.onclick=()=>sound(false,b.dataset.mu==='0'));
 $$('#who [data-so]').forEach(b=>b.onclick=()=>sound(b.dataset.so==='0',b.dataset.so==='0'?A.quiet:false));
 $$('#who [data-bg]').forEach(b=>b.onclick=()=>{A.on();A.tick();const on=b.dataset.bg==='1';LS.set('big',on);document.documentElement.classList.toggle('bgw',on);settings()});
 const q=s=>$('#who '+s);q('[data-ab]').onclick=()=>{A.on();A.tick();settings(0,'about')};q('[data-cr]').onclick=()=>{A.on();A.tick();settings(0,'credits')};
 q('[data-sh]').onclick=async()=>{A.on();A.tick();const d={title:'Wake the Dawn',text:'A game about ordinary Jewish life.',url:LIVE},say=t=>{const e=q('[data-said]');if(e)e.textContent=t};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(LIVE);say('The link is copied.')}}catch(e){if(e&&e.name!=='AbortError')say(LIVE)}};if(q('[data-re]'))q('[data-re]').onclick=()=>{A.on();A.tick();settings(1)};
 if(q('[data-no]'))q('[data-no]').onclick=()=>{A.on();A.tick();settings()};
 if(q('[data-yes]'))q('[data-yes]').onclick=()=>{try{Object.keys(localStorage).filter(k=>/^dawn_/.test(k)&&!KEEP.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload()};
 q('[data-bk]').onclick=()=>{A.on();A.tick();pickWho()}}
