/* ===== THE MORNING MESSAGE FROM WORK =====
   The messages from my family and friends were taken out on 1 January 2027 (Sam). They are kept whole in team/archive/morning-messages.js.txt.
   None is sent now. The chats inside the chagim are below.
   A save may still hold a reply to 'mom', or a turn_ number. Nothing reads them */
const OTHERS=[['Thandi from work',['T','#4b6f8c','thandi'],'Good morning! Someone left a blue umbrella at the office. Is it yours?',[['Yes, it’s mine!','I’ll keep it at my desk for you.',['Fetch my umbrella from Thandi','At work']],['It isn’t mine','I’ll ask the others, until we find out whose it is.']]]];
/* a picture inside a message. None is sent now */
function pix(x){return String(x)}
const palOn=()=>false; /* the last small-talk message, Thandi’s umbrella, is in team/archive/morning-messages.js.txt with the others */
const morningOf=()=>OTHERS[0];
const morningChat=k=>{const m=morningOf(k);return[m[0],m[2],m[3]]};
const morningTodo=()=>{const n=(F().chat||{}).pal,t=palOn()&&n!=null&&(OTHERS[0][3][n]||[])[2];return t?[t]:[]};

/* a chat inside a chag. Each step is {th, o:[[my words, their answer] or [my words, 0, why I don't send it]]}. It ends when every step is answered */
function chatWith(...a){return kept(()=>chatNow(...a))}
function chatNow(name,who,first,steps,done){return new Promise(f=>{const said=[],bub=(x,me)=>`<p class="bub${me?' me':''}">${x}</p>`;
 const draw=()=>{const st=steps[said.length];
  panel(`<div class="dev"><div class="pscr">${bar(1)}<div class="app th"><div class="phd">${avDot(who)}<b>${name}</b></div><div class="ms1">${first?bub(first):''}${said.map((q,i)=>bub(q[0],1)+`<div${i===said.length-1?' id="rp"':''}>${bub(q[1])}</div>`).join('')}</div><div class="rs"><small id="why" role="status">${st?st.th:''}</small>${st?st.o.map((o,i)=>`<button data-r="${i}">${o[0]}</button>`).join(''):`<button data-r="x">${done}</button>`}</div></div></div></div>`,0);document.body.className='pan sh';shulFit&&shulFit();const m=$('#panel .ms1');m.scrollTop=9999;
  on('[data-r]',b=>{if(b.dataset.r==='x'){A.tick();$('#panel').innerHTML='';return f(said.at(-1)?.[0])}const o=st.o[+b.dataset.r];if(!o[1]){A.no();shake(b);b.disabled=true;$('#why').textContent=o[2];$('#why').classList.add('no');$('.rs').scrollTop=0;m.scrollTop=9999;return}
   said.push(o);A.tone(880,.12,.08);draw();const e=$('#rp'),t=$('#panel .rs');t.style.visibility='hidden';e.innerHTML='<p class="bub typ" aria-label="Writing"><i></i><i></i><i></i></p>';$('#panel .ms1').scrollTop=9999;wait(1300).then(()=>{if(!e.isConnected)return;e.innerHTML=bub(o[1]);A.tone(1175,.16,.07);t.style.visibility='';$('#panel .ms1').scrollTop=9999})})};draw()})}
