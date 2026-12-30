/* ===== TEA AT NOA'S: she remembers what really happened =====
   Both of ChatGPT's critiques asked for people who remember me. After Tuesday, Noa's invitation waits next to the story, and it can be left.
   What she says comes from dawn_mem_<who>: mez (I put up her mezuzot), dv (what I shared with her), shop (I found her food).
   Only the story writes there. With nothing to remember she talks about her own week, and nobody is told off */
const mem=()=>{const m=LS.get('mem_'+S.who,{});return LS.get('mz_'+S.who,0)?{...m,mez:1}:m},
 remember=(k,v=1)=>LS.set('mem_'+S.who,{...LS.get('mem_'+S.who,{}),[k]:v});
/* what she has done since with the thing I told her */
const SINCE={
 road:['“You told me about the six books. I bought the first one, and I’m reading a few lines every evening.”',''],
 mez:['“You told me what’s written inside the mezuzah. I stopped at my door yesterday and thought about it.”','The day I shared it, she said she’d been rushing past.'],
 kel:['“You told me about new dishes. I took my pots to the mikveh on Sunday.”','“I peeled all the labels off first.”'],
 order:['“You told me about the apple and the yoghurt. Now I sit down, and I look at my plate first.”','She used to eat standing up.'],
 rav:['“You told me to judge people favourably. My neighbour didn’t greet me this week, and I remembered.”','“It turned out she hadn’t heard me.”'],
 say:['“You told me I don’t have to finish the whole job. I’ve opened one box every day since then.”','“There are only three left.”'],
 bless:['“You told me why we say thank you after we eat. On Shabbat I stayed at the table a little longer.”',''],
 thanks:['“You told me about the first words of the day. This morning I said Modah Ani before I looked at my phone.”','']};
async function teaTime(){let drink='';const my=++run,gone=()=>my!==run,m=mem(),X=696,Y=500;S.t=940;S.day=2;S.L=S.Ls=1;lit(1);
 const N=(n,x,y,h)=>{const[w,H]=META['noa'+n];return `<ellipse cx="${x+h*w/H/2}" cy="${y+h-6}" rx="${h*.17}" ry="${h*.02}" fill="#3a2417" opacity=".28"/>`+pic('noa'+n,x,y,h*w/H,h)},
  mz=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-22)">${pic('mez',-9.5,-52,19,104)}</g>`,
  hall=n=>{view('noadoor',450,`<g id="noa">${N(n,385,640,600)}</g>`+(m.mez?mz(666,630):''));lookAt(450,860,1000)},
  cups=()=>`<g>${[[150,0],[610,1]].map(([x,r],i)=>`<g transform="translate(${x} 1120)"><ellipse cx="75" cy="128" rx="92" ry="17" fill="#3a2417" opacity=".25"/>${pic('k_mug',0,0,150,135)}<ellipse cx="55" cy="20" rx="44" ry="8" fill="${drink==='mint'?'#c9b458':'#a8431f'}" opacity=".85"/>${`<g class="stm" style="animation-delay:${-i*.9}s"><path d="M55 -8q-16 -24 0 -46t0 -44M92 -8q-16 -24 0 -46t0 -44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/></g>`}</g>`).join('')}</g>`,
  room=(n,c=0)=>{view('nr_kit',450,(m.mez?mz(X,Y):'')+`<g id="noa">${N(n,345,560,540)}</g>`+(c?`<path d="M-10 1225H910V1370H-10z" fill="#c08a55" stroke="#4a2d1a" stroke-width="5"/><path d="M-10 1240H910" stroke="#e0b07c" stroke-width="7"/>`+cups():''));lookAt(450,c?900:780,c?960:1050)};
 easel(1200,800,330,roomPic('living',''));cap('');$('#clk').textContent=clock();A.buzz();
 await chatWith('Noa',AV.friend,'I’ve found the kettle and my cups! Will you come for tea this afternoon?',[{th:'',o:[['I’d love to','I’ll put the kettle on.'],['Yes please. Shall I bring something?','Only yourself. I’ll put the kettle on.']]}],'Go to Noa');if(gone())return;
 hall(1);A.latch();
 if(m.mez){put('noa',N(1,385,640,600)+TP('ok',596,560,140,150,'The mezuzah I put up'));let q=pickOne('Noa: “Come in! Look, it’s still there.”','I touch the mezuzah and kiss my fingers.',[['ok','Touch the mezuzah',1]]);lookAt(450,860,1000);await q;if(gone())return;put('noa',N(3,420,640,600));A.good(3);await okay('Noa: “I think of you when I come home.”','','Go in');if(gone())return}
 else{await okay('Noa: “Come in! Mind the boxes.”','“My mezuzot are still in their box. When you have a morning, will you help me put them up?”','I’d like that');if(gone())return}
 /* tea, and the bracha before it */
 room(1);const t=await pickOne('Noa: “What would you like?”','',[['roo','Rooibos'],['mint','Mint from the garden']]);if(gone())return;drink=t;const same=m.tea===t;remember('tea',t);
 room(1,1);A.pour();await okay(same?'Noa: “The same as last time.”':t==='roo'?'Noa pours the rooibos. It smells like home.':'Noa picks a few leaves and pours the water over them.','','Say Shehakol');if(gone())return;await sayIt('shehakol');if(gone())return;
 /* one real thing, if there is one */
 const d=SINCE[m.dv];room(d||m.shop?3:1,1);
 if(d)await okay('Noa: '+d[0],d[1],'I’m glad');
 else if(m.shop)await okay('Noa: “Those crackers you found were just right. Everyone asked where I got them.”','','I’m glad');
 else await okay('Noa: “I’ve met three of my neighbours this week, and I can only remember one name.”','','I do that too');
 if(gone())return;
 /* what I say here is hers to use, when she has guests (team/designs/friday-evening.md) */
 room(1,1);const f=await pickOne('Noa: “I’d love to have people here on a Friday evening, but I’ve never done it. What would you do first?”','',[['ask','Ask the people first'],['few','Start small, with three or four friends'],['food','Choose one thing you cook well']]);if(gone())return;remember('fri',f);
 room(3,1);await okay({ask:'“You’re right. I’ll ask them this week, before I change my mind.”',few:'“Three or four. I can do that. I have four chairs.”',food:'“My chicken soup. That’s settled, then.”'}[f],f==='few'?'“And you’re one of them.”':'“And you’re coming.”','Of course');if(gone())return;
 hall(1);const out=[m.mez?'The mezuzah I put up is in her doorway.':'She’d like some help with her mezuzot, when I have a morning.',d?'She’d remembered what I shared with her, and she’d done something with it.':m.shop?'Her supper went well. She told me about it.':'She told me about her new neighbours.','She’s going to have people for a Friday evening, and I’m invited.'];
 yearEnd('Tea with Noa',out,'Have tea again',()=>teaAt(S.who))}
function teaAt(who,tale){run++;S=fresh(who,2);S.yr='tea';S.tale=tale;S.pose='up';F().dressed=1;busy=false;tx=null;clearHint();$('#title').classList.remove('on');$('#lids').className='open';teaTime()}
