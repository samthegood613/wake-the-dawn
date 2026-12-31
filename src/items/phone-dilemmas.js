/* ===== PHONE DILEMMAS: the messages that come after davening ===== */
/* messages that come after davening, one small decision each. A reply is [words, their answer] or [words, 0, why I stop before sending it]. An answer can be a list, one bubble each. A step with see:[picture, words] shows what I can see in place of “Choose a reply”. A 1 at the end closes the conversation. From Sam's book: 6.15, 6.16 and 6.13 */
const LATE={1:['fund'],2:['gossip','supper']};
const ASKS={
 fund:{n:'Food fund',av:['F','#8a6a2f','levin'],m:'It’s Mrs Levin, from the shul’s food fund. A family near us needs groceries this week. Can you help?',
  s:[{th:'When someone asks me, I give something straight away, even if it’s small.',o:[['I’ll send something small now','Thank you. The fund’s details are here in the chat.'],['I’ve given my ma’aser already',0,'My ma’aser is my plan for the year. When someone asks me today, I still give something.'],['Who is the family?',0,'I don’t need to know their name. Keeping it private protects their dignity.']]},{th:'How much shall I send? Even a small amount is tzedakah.',o:[['R20 sent to the food fund','It’s arrived, thank you. It will go towards this week’s groceries.'],['R50 sent to the food fund','It’s arrived, thank you. It will go towards this week’s groceries.'],['R100 sent to the food fund','It’s arrived, thank you. It will go towards this week’s groceries.']],pay:1}],
  end:'I gave through a fund, so I don’t know who received it, and they don’t know who gave.<i>Rambam, Hilchot Matnot Aniyim 10</i>',next:'The groceries went out this evening. Thank you for helping.'},
 gossip:{n:'Josh',av:['J','#6a5a9a','josh'],m:'Have you heard why Leah left her job? I’ll send you the voice note. Can you forward it to the group?',
  s:[{o:[['No, what happened?',0,'Leah isn’t here. Listening to lashon hara is forbidden too, not only saying it.'],['Only tell me if it’s true',0,'It can be true and still be lashon hara. Even a true story could change how I see Leah.'],['I’d rather not hear it, or pass it on. How are you?','That’s fair. I’m well, thanks. It’s been a busy week.']]}],end:'I didn’t listen to the story, and I won’t pass it on. I’ll write to Leah myself.',to:'leah'},
 leah:{n:'Leah',av:['L','#a0526b','leah'],m:'',
  s:[{o:[['Josh was talking about you this morning',0,'If I tell Leah what Josh said, I’m carrying tales. That’s called rechilut.'],['Why did you leave your job?',0,'Leah can tell me about that if she wants to. I’d just like to say hello.'],['I’m thinking of you. Coffee on Thursday?','Thank you, I’d love that. See you on Thursday.']]}],end:'I’m meeting Leah for coffee on Thursday. I said nothing about Josh’s message.'},
 supper:{n:'Kim',av:['K','#3f7d7a','kim'],m:'Come for supper on Sunday! I’m making lasagne.',
  s:[{o:[['Yes please! I’ll eat anything',0,'I keep kosher. First I need to know about the food, the pots and the plates.'],['I’d love that! I keep kosher. May I ask what’s in the food, and how you’ll make it?','Of course! Ask me anything. I’d like to get it right.'],['Thank you, but I can’t on Sunday','No problem. Another time!',1]]}],end:'I’ll find out first, and then decide.'},
 /* my Rabbi's questions and his ruling are in ask-the-rabbi.js: they depend on what is in my kitchen */
 rabbi:{n:'My Rabbi',av:['R','#3a4a7a','rabbi'],m:'',get s(){return rabbiSteps()},get end(){return rabbiEnd()}}};

/* the messages that come after davening. f.ask keeps the replies that were sent */
/* Sam, 31 December: "Give each of those a home in a chapter and don't make them keep popping up."
   From the chapter page (LS.pr), a conversation is only on the phone in the chapter that is its home: HOME, by the row's key (LS.ch).
   In the story it comes once, on its day. When it's finished the replies are kept in asked_<who>, so on a later day it's there to read
   and it isn't new again. A day that has been lived before brings nothing that wasn't answered then.
   fit() drops a kept reply that no longer matches the conversation, so an older save can't break a rewritten one */
const HOME={gossip:['gossip','desk'],supper:['supper'],fund:['fund'],stir:['rabbi']};
const fit=(k,c)=>{const s=ASKS[k].s,a=[];for(const j of Array.isArray(c)?c:[]){const o=s[a.length]&&s[a.length].o[j];if(!o||!o[1])break;a.push(j);if(o[2])break}return a},
 full=(k,c)=>{const s=ASKS[k].s,n=c.length;return n>0&&(n===s.length||!!s[n-1].o[c[n-1]][2])},
 asked=()=>LS.pr?{}:LS.get('asked_'+S.who,{})||{},
 sent=k=>fit(k,(F().ask||{})[k]),answered=k=>full(k,sent(k)),
 /* the replies on screen: today's, or the ones kept from the day it was answered */
 told=k=>{const c=sent(k);if(c.length||k==='rabbi')return c;const p=fit(k,asked()[k]);return full(k,p)?p:[]},closed=k=>full(k,told(k)),wasOld=k=>!sent(k).length&&closed(k),
 keepAsks=()=>{if(LS.pr||S.yr)return;const a=asked(),n=Object.keys(F().ask||{}).filter(k=>ASKS[k]&&k!=='rabbi'&&answered(k)&&String(a[k])!==String(sent(k)));if(n.length)LS.set('asked_'+S.who,{...a,...Object.fromEntries(n.map(k=>[k,sent(k)]))})},
 late=()=>{const f=F();if(!f.davened)return[];const l=LS.pr?HOME[LS.ch]||[]:S.yr?[]:[...(S.day===2?['rabbi']:[]),...LATE[S.day].filter(k=>sent(k).length||wasOld(k)||!LS.get('done_'+S.who+S.day,false))];
  return l.flatMap(k=>k==='rabbi'?(S.day===2&&f.stir?[k]:[]):k==='gossip'&&closed(k)?['leah',k]:[k])},
 waiting=()=>late().filter(k=>ASKS[k].m&&!closed(k)),given=()=>S.day===2&&LS.get('fund_'+S.who,0);

/* for tests/play_messages.py only: what is waiting, and the phone in my hand. f sets parts of the morning first */
window.MSGS={waiting:()=>waiting(),late:()=>late(),closed:k=>closed(k),sent:k=>sent(k),unread:()=>unread(),phone:f=>{Object.assign(F(),f);if(f)S.pose='up';shut();phone()},keep:()=>save()};

/* a decision. The wrong reply is never sent: the reason appears, and that reply fades */
function askThread(k,{show,wire,av,bub,typing}){if(OPENS[k]&&!knows(k)&&!closed(k))return learnFirst(k);const f=F(),q=ASKS[k],c=told(k),old1=k==='fund'&&given(),end=old1||closed(k),st=q.s[c.length],say=x=>[].concat(x).map(b=>bub(b)).join(''),line=(i,j)=>bub(q.s[i].o[j][0],1)+`<div${i===c.length-1?' id="rp"':''}>${say(q.s[i].o[j][1])}</div>`,rows=old1?line(0,0)+bub(q.next):c.map((j,i)=>line(i,j)).join('');
  const foot=end?old1?'':(q.end&&!q.s[c.length-1].o[c.at(-1)][2]?`<div class="rs"><small id="why" class="end">${q.end}</small>${q.to&&!closed(q.to)?`<button data-c="${q.to}">Write to ${ASKS[q.to].n}</button>`:''}</div>`:''):`<div class="rs">${st.see?`<div class="shot see">${st.see[0]}<small id="why" role="status">${st.see[1]}</small></div>`:`<small id="why" role="status">${(S.day===1||st.pay||st.say)&&st.th||(k==='gossip'&&!c.length&&knows('rav')?'I’ve learnt to judge every person favourably. What shall I say?':q.m?'Choose a reply':'Choose a message')}</small>`}${st.o.map((o,i)=>`<button data-r="${i}"${st.pay?' class="pay"':''}>${st.pay?'Send '+o[0].split(' ')[0]:o[0]}</button>`).join('')}</div>`;
  show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>${av(k)}<b>${q.n}</b></div><div class="ms1"><small class="dy">${old1?'Yesterday':wasOld(k)?'Earlier':'Today'}</small>${q.m?bub(q.m):''}${rows}</div>${foot}</div>`,1);wire();const m=$('#panel .ms1');toReply(m);
  on('[data-r]',b=>{const i=+b.dataset.r,o=st.o[i];if(!o[1]){A.no();helped(k);shake(b);b.disabled=true;$('#why').textContent=o[2];$('#why').classList.add('no');$('.rs').scrollTop=0;m.scrollTop=9999;return}
   f.ask={...f.ask,[k]:[...c,i]};if(answered(k)){did(k);if(k==='fund')LS.set('fund_'+S.who,1);keepAsks()}save();A.tone(880,.12,.08);askThread(k,{show,wire,av,bub,typing});const t=$('#panel .rs');if(t)t.style.visibility='hidden';const a=[].concat(o[1]);typing($('#rp'),a[0],()=>{if(t)t.style.visibility='';const r=$('#rp');if(a.length>1)r.innerHTML=say(a);setTimeout(()=>toReply($('#panel .ms1')),0)})})}
/* the thread stops at the top of the newest answer, so that a long one is read from its first line */
function toReply(m){const r=$('#rp');if(!m)return;m.scrollTop=9999;if(r)m.scrollTop+=Math.min(0,r.getBoundingClientRect().top-m.getBoundingClientRect().top-6)}

/* breakfast can end the morning, unless there are messages the player hasn't seen */
function startDay(){shut();waiting().length?goOut():finish()}
