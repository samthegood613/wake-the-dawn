/* ===== FEEDBACK FROM TESTERS: a small button that is there only for people Sam has asked to try the game =====
   Sam: "I'd send them the link and a feedback icon that's always available. They type feedback and it goes to you and we'll meet and consider it."
   The link ends in ?beta=1. That is remembered in dawn_beta, and a row in Settings turns the button off again.
   What is sent is what was typed, the kind if one was chosen, where in the game I was, the screen size and which round of testing this is. Nothing else.
   The sheet lies over the game and is taken away again. It never touches the panel, the caption or the picture underneath.
   feedbackOpen() and feedbackList() are for tests */
var FB_URL='https://docs.google.com/forms/d/e/1FAIpQLSfH_FQ04khAN9BvsVUHE4oVQZ8ssd9ehSOFvvrwC0EtdPlLsg/formResponse'; /* Sam's Google Form. Its answers go to a private sheet of his */
var FB_FIELDS={text:'entry.110652086',kind:'entry.2024582494',where:'entry.995869508',screen:'entry.697778300',build:'entry.2089963947'}; /* that form's entry.NNNN names */
const FB_BUILD='beta 1'; /* raise it when a new round of testing begins */
const FB_KINDS=['Something broke','I didn’t understand','An idea'];
if(new URLSearchParams(location.search).get('beta')==='1')LS.set('beta',true);

document.head.insertAdjacentHTML('beforeend',`<style>
#fbb{position:fixed;left:64px;top:calc(8px + env(safe-area-inset-top,0px));z-index:11;width:46px;height:46px;padding:0;border-radius:50%;background:#1b2250d9;display:grid;place-items:center}#fbb[hidden]{display:none}#fbb svg{width:26px;height:26px}
.titl #fbb{left:auto;right:8px;top:calc(4px + env(safe-area-inset-top,0px));width:42px;height:42px}body:has(#studio.on) #fbb{display:none}
@media (min-width:700px) and (min-height:700px){#fbb{zoom:1.25}}
#fbk{position:fixed;inset:0;z-index:20;background:#0b1140b8;display:flex;justify-content:center;align-items:flex-start;padding:calc(10px + env(safe-area-inset-top,0px)) 10px calc(80px + env(safe-area-inset-bottom,0px))}
#fbk .fbs{width:min(440px,100%);max-height:100%;overflow-y:auto;touch-action:pan-y;background:var(--panel);border-radius:22px;padding:14px;box-shadow:0 14px 50px #000a;display:grid;gap:8px;outline:none}
#fbk h2{font-size:22px}#fbk p{margin:0;font-size:13px;line-height:1.35;color:var(--soft)}#fbk p[role=status]{font-size:15px;color:var(--ink)}#fbk p[role=status]:empty{display:none}
#fbk textarea{width:100%;height:clamp(76px,17vh,140px);resize:none;border-radius:14px;border:2px solid #0000;padding:9px 11px;background:#fff6e2;color:#2a2050;font:16px/1.35 Lexend,system-ui,sans-serif;user-select:text;-webkit-user-select:text}#fbk textarea:focus{border-color:var(--gold);outline:none}
#fbk .fbc{display:flex;flex-wrap:wrap;gap:6px}#fbk .fbc button{min-height:40px;padding:5px 12px;border-radius:20px;background:var(--panel2);font-size:14px}#fbk .fbc button[aria-pressed=true]{background:#fff6e2;color:#2a2050;font-weight:600}
#fbk .fbn{display:grid;grid-template-columns:1fr 1fr;gap:8px}#fbk .btn{min-height:46px}#fbk .btn[hidden]{display:none}
@media (max-height:600px){#fbk .fbs{gap:6px;padding:11px}#fbk h2{font-size:19px}#fbk textarea{height:56px}#fbk .fbc{gap:4px}#fbk .fbc button{min-height:36px;padding:3px 9px;font-size:13px}#fbk p{font-size:12px}#fbk p[role=status]{font-size:13px}#fbk .btn{min-height:40px;padding:5px 12px;font-size:15px}}</style>`);
/* a speech bubble with a pencil in it */
document.body.insertAdjacentHTML('beforeend',`<button id="fbb" aria-label="Send feedback" hidden><svg viewBox="0 0 24 24" fill="none" stroke="#fff6e2" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14a2.5 2.5 0 0 1 2.500 2.500v9A2.500 2.500 0 0 1 19 17h-8l-5 4.500V17H5a2.500 2.500 0 0 1-2.500-2.500v-9A2.500 2.500 0 0 1 5 3z"/><path d="M8.200 13.200l.6-2.800 5.600-5.600 2.200 2.200-5.600 5.600z" stroke="#ffc75e"/></svg></button>`);
const fbOn=()=>LS.get('beta',false)===true,fbShow=()=>{$('#fbb').hidden=!fbOn()};

/* ----- what is kept, and what goes ----- */
function feedbackList(){const a=LS.get('fb',[]);return Array.isArray(a)?a:[]}
const fbKeep=m=>LS.set('fb',[...feedbackList().filter(q=>q.n!==m.n),m].sort((a,b)=>a.n-b.n).slice(-50));
/* where I was, from the game itself: who I'm playing, the mode, the chapter and day, and the words at the top of the screen. A name that somebody wrote for the twins isn't sent (hideNames8) */
const fbWhere=()=>mode==='title'||document.body.classList.contains('titl')?'the opening page':
 [NAME(),mode,'chapter '+(S.yr||'none'),'day '+S.day,[...$('#cap').childNodes].map(q=>q.textContent).join(' ').replace(/\s+/g,' ').trim()].map((q,i)=>i===4?hideNames8(q).slice(0,80):q).join(' | ');
const fbGoing=new Set();
/* true when it has left the phone. A Google Form never answers a page, so "left" is all that can be known */
async function fbPost(m){if(!FB_URL||fbGoing.has(m.n))return false;fbGoing.add(m.n);const stop=new AbortController(),t=setTimeout(()=>stop.abort(),12000);
 try{await fetch(FB_URL,{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',signal:stop.signal,body:new URLSearchParams(Object.keys(FB_FIELDS).map(k=>[FB_FIELDS[k]||k,m[k]]))});fbKeep({...m,sent:true});return true}
 catch(e){return false}finally{clearTimeout(t);fbGoing.delete(m.n)}}
const fbRetry=async()=>{if(FB_URL)for(const m of feedbackList().filter(q=>!q.sent))if(!await fbPost(m))break};

/* ----- the sheet ----- */
let fbDraft={text:'',kind:''}; /* so that closing it by mistake loses nothing */
function fbClose(){const e=$('#fbk');if(!e)return;const back=e.back;e.remove();back&&back.isConnected&&back.focus({preventScroll:true})}
function feedbackOpen(){if($('#fbk'))return;const where=fbWhere(),screen=innerWidth+'x'+innerHeight,back=document.activeElement;fbRetry();
 document.body.insertAdjacentHTML('beforeend',`<div id="fbk"><div class="fbs" role="dialog" aria-modal="true" aria-labelledby="fbh" tabindex="-1"><h2 id="fbh">Tell Sam what you think</h2>
 <textarea maxlength="2000" aria-label="What happened, or what would make this better?" placeholder="What happened, or what would make this better?"></textarea>
 <div class="fbc" role="group" aria-label="What kind, if you like">${FB_KINDS.map(k=>`<button data-k="${k}" aria-pressed="${fbDraft.kind===k}">${k}</button>`).join('')}</div>
 <p>This goes to Sam and the people making the game: what you typed, which page you were on, and your screen size. Nothing else. Please leave out names, yours and other people’s.</p><p role="status"></p>
 <button class="btn alt" data-cp hidden>Copy it, to send to Sam yourself</button><div class="fbn"><button class="btn" data-send>Send</button><button class="btn alt" data-x>Close</button></div></div></div>`);
 const e=$('#fbk'),q=s=>e.querySelector(s),box=q('textarea'),say=t=>q('[role=status]').textContent=t;let m=null,done=false;e.back=back;box.value=fbDraft.text;q('.fbs').focus({preventScroll:true});
 box.oninput=()=>{fbDraft.text=box.value;say('')};
 e.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{fbDraft.kind=fbDraft.kind===b.dataset.k?'':b.dataset.k;e.querySelectorAll('[data-k]').forEach(o=>o.setAttribute('aria-pressed',o.dataset.k===fbDraft.kind))});
 q('[data-x]').onclick=fbClose;
 q('[data-send]').onclick=async()=>{if(done)return;const text=box.value.trim();if(!text)return say('Write something first, or close this.');
  /* sending the same words again is the same message, not a second one */
  if(!m||m.text!==text||m.kind!==fbDraft.kind){const a=feedbackList(),old=m&&a.find(x=>x.n===m.n&&!x.sent);m={n:old?old.n:a.reduce((h,x)=>Math.max(h,x.n),0)+1,text,kind:fbDraft.kind,where,screen,build:FB_BUILD,sent:false};fbKeep(m)}
  say('Sending…');q('[data-send]').disabled=true;const went=await fbPost(m);q('[data-send]').disabled=false;
  if(went){done=true;fbDraft={text:'',kind:''};if(!e.isConnected)return;box.value='';q('[data-cp]').hidden=true;say('Thank you. Sam reads every one.');setTimeout(()=>e.isConnected&&fbClose(),1800);return}
  say((FB_URL?'It didn’t send. You may be offline.':'Sending isn’t set up yet, so it hasn’t gone to Sam.')+(feedbackList().some(x=>x.n===m.n)?' It’s kept on this phone.':' Please copy it so it isn’t lost.'));q('[data-cp]').hidden=false};
 q('[data-cp]').onclick=async()=>{const t=[box.value.trim(),fbDraft.kind,`(${where}, screen ${screen}, ${FB_BUILD})`].filter(Boolean).join('\n');
  try{await navigator.clipboard.writeText(t);say('Copied. You can paste it into a message to Sam.')}catch(x){box.value=t;box.focus();box.select();say('Copying isn’t allowed here. I’ve selected it so you can copy it yourself.')}}}
$('#fbb').onclick=e=>{e.stopPropagation();feedbackOpen()};
/* Escape closes the sheet only, and never the game's panel under it */
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#fbk')){e.stopPropagation();fbClose()}},true);

/* ----- the row in Settings, for people who came by the testers' link ----- */
const fbSettings=settings;
settings=function(sure,page){fbSettings(sure,page);const at=$('#who .setl');if(page||!at||LS.get('beta',null)===null)return;const on=fbOn();
 at.querySelector('[data-sh]').previousElementSibling.insertAdjacentHTML('beforebegin',`<p><b>Feedback button</b> <span>for telling Sam what I think of the game</span></p><div class="seg" role="group" aria-label="Feedback button"><button data-fb="1" aria-pressed="${on}">On</button><button data-fb="0" aria-pressed="${!on}">Off</button></div>`);
 $$('#who [data-fb]').forEach(b=>b.onclick=()=>{A.on();A.tick();LS.set('beta',b.dataset.fb==='1');fbShow();settings()})};
fbShow();
