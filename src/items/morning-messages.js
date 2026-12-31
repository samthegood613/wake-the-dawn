/* ===== MORNING MESSAGES: someone different each day =====
   Two of the chats belong to whoever writes this morning: one from the family ('mom'), one from everyone else ('pal').
   Each is [name, [letter, colour, key], message, [[my reply, their answer, a line for the to-do list], ...]]. They take turns, so nobody sends the same thing two mornings running */
const FAMILY=[
 ['Mom',['M','#b8674b','mom'],'Good morning, my love. I found a photo of you on your first day of school. You look so serious!',[['Please send it to me','[kid]Here you are. I’ll look for the others too.'],['I remember that day','So do I. You wouldn’t let go of my hand.']]],
 ['Dad',['D','#46708f','dad'],'Morning! The mountain’s so clear today. Can you see it from your window?',[['Yes, it’s beautiful','I thought of you when I saw it.'],['I haven’t looked yet','Go and look, before the cloud comes over.']]],
 ['My sister',['S','#8a5a94','sister'],'I’ve got a job interview this morning. I’m so nervous!',[['Phone me as soon as it’s over','Thank you. I will!',['My sister is phoning','After her interview']],['I’m thinking of you','That helps. Thank you.']]],
 ['Gran',['G','#7d6b3a','gran'],'Hello, it’s Gran. I sent you a voice note, but I don’t know where it went.',[['It arrived, Gran. I love hearing your voice','Oh, I’m glad! Then I’ll send you another one.'],['Try once more','I’ll ask your cousin to show me again.']]],
 ['Mom',['M','#b8674b','mom'],'Good morning! May I phone you this evening? I’d love to hear how you are.',[['Yes please','Lovely. We’ll speak later.',['My Imma is phoning','This evening']],['Can we speak tomorrow?','Of course, my love. Have a good day.']]],
 ['Dad',['D','#46708f','dad'],'Is your car still making that noise?',[['Yes, it is','I’ll come and listen to it on Sunday.',['Dad is looking at the car','Sunday']],['No, it’s fixed','Good. I was worried about it.']]]];
const OTHERS=[
 ['Ezra',['E','#b07a2a','ezra'],'Good morning! I’m walking on the promenade on Sunday. Do you want to come?',[['Yes, I’d like that','Great! I’ll see you at nine.',['A walk with Ezra','Sunday, 9:00']],['Not this week','Next time, then. Have a good day!']]],
 ['Mrs Abrahams',['A','#5f7a4a','abrahams'],'Hello dear, it’s your neighbour. Your post came to me again. I’ll put it under your door.',[['Thank you so much','It’s a pleasure. Have a good day.'],['I’ll come and fetch it later','Come for a chat too, if you have time.',['Fetch my post from Mrs Abrahams','Later today']]]],
 ['Thandi from work',['T','#4b6f8c','thandi'],'Good morning! Someone left a blue umbrella at the office. Is it yours?',[['Yes, it’s mine!','I’ll keep it at my desk for you.',['Fetch my umbrella from Thandi','At work']],['It isn’t mine','I’ll ask the others, until we find out whose it is.']]],
 ['Ezra',['E','#b07a2a','ezra'],'My nephew lost his first tooth, and he wants me to tell everyone!',[['Mazal tov to him!','He’ll be so pleased that you said so.'],['Please send me a photo','I’ll take one when he wakes up.']]]];
/* Sam: when Rachel meets Ezra, it's with other friends. The same walk, for her */
const WALK_W=['Ezra',['E','#b07a2a','ezra'],'Good morning! Leah, Josh and I are walking on the promenade on Sunday. Do you want to come?',[['Yes, I’d like that','Great! We’ll see you at nine.',['A walk with Ezra, Leah and Josh','Sunday, 9:00']],['Not this week','Next time, then. Have a good day!']]];
/* a picture inside a message: the photo Mom found, of whoever I am */
function pix(x){return String(x).replace('[kid]',()=>`<img class="kid" src="${IMG['kid_'+S.who]}" alt="Me at six, in my school uniform, holding my Imma’s hand at the front door">`)}
/* whoever's turn it is this morning. f keeps the choice, so the chat stays the same all morning */
const morningOf=k=>{const f=F(),P=k==='mom'?FAMILY:OTHERS,q='turn_'+k;if(!f[q]){const n=LS.get(q+S.who,0);f[q]=n%P.length+1;LS.set(q+S.who,n+1);save()}const m=P[f[q]-1];return m===OTHERS[0]&&S.who==='w'?WALK_W:m};
const morningChat=k=>{const m=morningOf(k);return[m[0],m[2],m[3]]};
const morningTodo=()=>['mom','pal'].flatMap(k=>{const n=(F().chat||{})[k],t=n!=null&&(morningOf(k)[3][n]||[])[2];return t?[t]:[]});

/* a chat inside a chag. Each step is {th, o:[[my words, their answer] or [my words, 0, why I don't send it]]}. It ends when every step is answered */
function chatWith(...a){return kept(()=>chatNow(...a))}
function chatNow(name,who,first,steps,done){return new Promise(f=>{const said=[],bub=(x,me)=>`<p class="bub${me?' me':''}">${x}</p>`;
 const draw=()=>{const st=steps[said.length];
  panel(`<div class="dev"><div class="pscr">${bar(1)}<div class="app th"><div class="phd">${avDot(who)}<b>${name}</b></div><div class="ms1">${first?bub(first):''}${said.map((q,i)=>bub(q[0],1)+`<div${i===said.length-1?' id="rp"':''}>${bub(q[1])}</div>`).join('')}</div><div class="rs"><small id="why" role="status">${st?st.th:''}</small>${st?st.o.map((o,i)=>`<button data-r="${i}">${o[0]}</button>`).join(''):`<button data-r="x">${done}</button>`}</div></div></div></div>`,0);document.body.className='pan sh';shulFit&&shulFit();const m=$('#panel .ms1');m.scrollTop=9999;
  on('[data-r]',b=>{if(b.dataset.r==='x'){A.tick();$('#panel').innerHTML='';return f(said.at(-1)?.[0])}const o=st.o[+b.dataset.r];if(!o[1]){A.no();shake(b);b.disabled=true;$('#why').textContent=o[2];$('#why').classList.add('no');$('.rs').scrollTop=0;m.scrollTop=9999;return}
   said.push(o);A.tone(880,.12,.08);draw();const e=$('#rp'),t=$('#panel .rs');t.style.visibility='hidden';e.innerHTML='<p class="bub typ" aria-label="Writing"><i></i><i></i><i></i></p>';$('#panel .ms1').scrollTop=9999;wait(1300).then(()=>{if(!e.isConnected)return;e.innerHTML=bub(o[1]);A.tone(1175,.16,.07);t.style.visibility='';$('#panel .ms1').scrollTop=9999})})};draw()})}
