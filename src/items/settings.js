/* ===== SETTINGS: the music, all the sound, and starting again =====
   Sam asked for it on 31 December. Starting again forgets my progress, and keeps my notes, my recordings and these settings */
const KEEP=/^dawn_(p_)?(mute|quiet|hard|slow|notes)$/;
function settings(sure){$('#who').className='who one yrs';$('#whoq').textContent='Settings';
 const seg=(a,on)=>`<div class="seg" role="group"><button data-${a}="1" aria-pressed="${on}">On</button><button data-${a}="0" aria-pressed="${!on}">Off</button></div>`,
  sound=(mute,quiet)=>{A.on();A.mute=mute;A.quiet=quiet;LS.set('mute',mute);LS.set('quiet',quiet);if(A.m)A.m.gain.value=mute?0:.9;A.level();muteIcon();settings()};
 $('#who').innerHTML=`<div class="setl"><p><b>Music</b></p>${seg('mu',!A.mute&&!A.quiet)}<p><b>All sound</b> <span>the music, the voices and the other sounds</span></p>${seg('so',!A.mute)}
  <p><b>Start again</b> <span>${sure?'This forgets where I am in the story and what I’ve learnt. It can’t be undone.':'I begin the story from the first morning. My notes and recordings stay.'}</span></p>
  ${sure?'<button class="btn" data-yes>Yes, start again</button><button class="btn alt" data-no>No, keep my place</button>':'<button class="btn alt" data-re>Start again</button>'}</div><button class="btn alt" data-bk>Back</button>`;
 $$('#who [data-mu]').forEach(b=>b.onclick=()=>sound(false,b.dataset.mu==='0'));
 $$('#who [data-so]').forEach(b=>b.onclick=()=>sound(b.dataset.so==='0',b.dataset.so==='0'?A.quiet:false));
 const q=s=>$('#who '+s);if(q('[data-re]'))q('[data-re]').onclick=()=>{A.on();A.tick();settings(1)};
 if(q('[data-no]'))q('[data-no]').onclick=()=>{A.on();A.tick();settings()};
 if(q('[data-yes]'))q('[data-yes]').onclick=()=>{try{Object.keys(localStorage).filter(k=>/^dawn_/.test(k)&&!KEEP.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload()};
 q('[data-bk]').onclick=()=>{A.on();A.tick();pickWho()}}
