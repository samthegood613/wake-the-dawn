/* ===== PHONE DILEMMAS: the messages that come after davening ===== */
/* messages that come after davening, one small decision each. A reply is [words, their answer] or [words, 0, why I stop before sending it]. A 1 at the end closes the conversation. From Sam's book: 6.15, 6.16 and 6.13 */
const LATE={1:['fund'],2:['gossip','supper']};
const ASKS={
 fund:{n:'Food fund',av:['F','#8a6a2f'],m:'It’s Mrs Levin, from the shul’s food fund. A family near us needs groceries this week. Can you help?',
  s:[{th:'When someone asks me, I give something straight away, even if it’s small.',o:[['I’ll send something small now','Thank you. It will go towards this week’s groceries.'],['I’ve given my tenth already',0,'A tenth is my plan for the year. When someone asks me today, I still give something.'],['Who is the family?',0,'I don’t need to know their name. Keeping it private protects their dignity.']]}],
  end:'I gave through a fund, so I don’t know who received it, and they don’t know who gave.<i>Rambam, Hilchot Matnot Aniyim 10</i>',next:'The groceries went out this evening. Thank you for helping.'},
 gossip:{n:'Josh',av:['J','#6a5a9a'],m:'Did you hear why Leah left her job? I know the whole story.',
  s:[{o:[['No, what happened?',0,'Leah isn’t here. Listening to lashon hara is forbidden too, not only saying it.'],['Only tell me if it’s true',0,'It can be true and still be lashon hara. True words can lower Leah in my eyes.'],['I’d rather not talk about Leah. How are you?','That’s fair. I’m well, thanks. It’s been a busy week.']]}],end:'I could write to Leah myself.',to:'leah'},
 leah:{n:'Leah',av:['L','#a0526b'],m:'',
  s:[{o:[['Josh was talking about you this morning',0,'If I tell Leah what Josh said, I’m carrying tales. That’s called rechilut.'],['Why did you leave your job?',0,'Leah can tell me about that if she wants to. I’d just like to say hello.'],['I’m thinking of you. Coffee on Thursday?','Thank you, I’d love that. See you on Thursday.']]}],end:''},
 supper:{n:'Kim',av:['K','#3f7d7a'],m:'Come for supper on Sunday! I’m making lasagne.',
  s:[{o:[['Yes please! I’ll eat anything',0,'I keep kosher and Kim doesn’t. First I need to know about the food, the pots and the plates.'],['I’d love to. I keep kosher, so can we plan it together?','Of course! I’d like to get it right. What would work?'],['Thank you, but I can’t on Sunday','No problem. Another time!',1]]},
   {o:[['Come to me, and I’ll cook','Lovely. What time shall I come?'],['Shall we go to a kosher restaurant?','Good idea. You choose one, and I’ll book.'],['I’ll ask my Rabbi about eating at yours','Of course. Let me know what works.']]}],end:''},
 rabbi:{n:'My Rabbi',av:['R','#3a4a7a'],m:'',
  s:[{o:[['Is my kitchen still kosher?',0,'My Rabbi can’t tell from this. I’ll say what happened.'],['I stirred hot chicken soup with my milk spoon. I’ve put the pot and the spoon aside. What should I do?','Thank you for asking, and for waiting. I have a few questions. I’ll phone you this evening.'],['I used the wrong spoon. Sorry!',0,'I don’t need to say sorry. My Rabbi needs to know which spoon, and what was in the pot.']]}],end:'I’ll leave them both where they are until we’ve spoken. I’ll make something else for supper.'}};

/* the messages that come after davening. f.ask keeps the replies that were sent */
const sent=k=>(F().ask||{})[k]||[],answered=k=>{const c=sent(k),s=ASKS[k].s,n=c.length;return n>0&&(n===s.length||!!s[n-1].o[c[n-1]][2])},late=()=>F().davened?[...(S.day===2&&F().stir?['rabbi']:[]),...LATE[S.day].flatMap(k=>k==='gossip'&&answered(k)?['leah',k]:[k])]:[],waiting=()=>late().filter(k=>ASKS[k].m&&!answered(k)),given=()=>S.day===2&&LS.get('fund_'+S.who,0);

/* a decision. The wrong reply is never sent: the reason appears, and that reply fades */
function askThread(k,{show,wire,av,bub,typing}){const f=F(),q=ASKS[k],c=sent(k),old1=k==='fund'&&given(),end=old1||answered(k),st=q.s[c.length],line=(i,j)=>bub(q.s[i].o[j][0],1)+`<div${i===c.length-1?' id="rp"':''}>${bub(q.s[i].o[j][1])}</div>`,rows=old1?line(0,0)+bub(q.next):c.map((j,i)=>line(i,j)).join('');
  const foot=end?old1?'':(q.end?`<div class="rs"><small id="why" class="end">${q.end}</small>${q.to&&!answered(q.to)?`<button data-c="${q.to}">Write to ${ASKS[q.to].n}</button>`:''}</div>`:''):`<div class="rs"><small id="why" role="status">${S.day===1&&st.th||(q.m?'Choose a reply':'Choose a message')}</small>${st.o.map((o,i)=>`<button data-r="${i}">${o[0]}</button>`).join('')}</div>`;
  show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>${av(k)}<b>${q.n}</b></div><div class="ms1">${old1?'<small class="dy">Yesterday</small>':'<small class="dy">Today</small>'}${q.m?bub(q.m):''}${rows}</div>${foot}</div>`,1);wire();const m=$('#panel .ms1');m.scrollTop=9999;
  on('[data-r]',b=>{const i=+b.dataset.r,o=st.o[i];if(!o[1]){A.no();helped(k);shake(b);b.disabled=true;$('#why').textContent=o[2];$('#why').classList.add('no');m.scrollTop=9999;return}
   f.ask={...f.ask,[k]:[...c,i]};if(answered(k)){did(k);if(k==='fund')LS.set('fund_'+S.who,1)}save();A.tone(880,.12,.08);askThread(k,{show,wire,av,bub,typing});const t=$('#panel .rs');if(t)t.style.visibility='hidden';typing($('#rp'),o[1],()=>{if(t)t.style.visibility=''})})}

/* breakfast can end the morning, unless there are messages the player hasn't seen */
function startDay(){shut();waiting().length?goOut():finish()}
