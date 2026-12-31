/* ===== Messages I can listen to =====
   Sam, 31 December, on text to speech for voice notes: "Go for it."
   A message from somebody else can be tapped, and the phone reads it aloud in its own voice. Nothing is sent anywhere:
   the voice is the one already on the phone. Where a phone has no voice, the mark isn't shown and nothing changes.
   Brachot are not read this way. They wait for a recording, where Hashem's name is said in full. */
const SPOKEN=(()=>{const sy=window.speechSynthesis,ok=!!(sy&&window.SpeechSynthesisUtterance);let v=null;
 const pick=()=>{if(!ok)return;const L=sy.getVoices();v=L.find(q=>/en[-_]ZA/i.test(q.lang))||L.find(q=>/en[-_]GB/i.test(q.lang))||L.find(q=>/^en/i.test(q.lang))||null};
 if(ok){pick();sy.addEventListener&&sy.addEventListener('voiceschanged',pick);document.documentElement.classList.add('canhear')}
 const stop=()=>{if(ok)sy.cancel();document.querySelectorAll('.bub.on').forEach(e=>e.classList.remove('on'))},
  say=e=>{if(!ok||A.mute)return;const was=e.classList.contains('on');stop();if(was)return;
   /* the name before the colon in "Noa: ..." isn't read, and nor are the quotation marks */
   const t=e.innerText.replace(/[“”"]/g,'').trim();if(!t)return;const u=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?v.lang:'en-GB';u.rate=.95;
   u.onend=u.onerror=()=>e.classList.remove('on');e.classList.add('on');sy.speak(u)};
 document.addEventListener('click',ev=>{const e=ev.target.closest&&ev.target.closest('.ms1 .bub:not(.me):not(.typ)');if(e)say(e)});
 return{ok,stop}})();
