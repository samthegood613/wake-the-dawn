// Sam's course book §6.12. Fictional practice list, no real products or marks.
const shopMessage=['Noa · Shopping','Can you get plain crackers? Please check the packet against the list.',[['I’ve found them.','Thank you!']]];
BOOKS.find(b=>b.id==='sa').l.push({
  id:'shop',t:'Checking a packet',src:'Study note · 6.12',p:[
    {h:'The hechsher',t:['I look for the Beth Din’s stamp or a certification it approves. A plain K isn’t reliable.',
      'Ingredients alone can’t tell me which equipment was used. Wine, grape juice, bread and cheese always need supervision.']},
    {h:'My practice list',t:['I check the name, flavour and size. In this exercise the approved mark is a blue kite.',
      'The kite and the products are made up. In a real shop I check the Beth Din’s guide.']}
  ]
});
OPENS.shop={w:'How do I check the packet?',go:'Go to the supermarket',f:()=>shopAisle(),
  if:()=>S.day===2&&F().davened&&F().shopAsked};
function shopThread({show,wire,av,bub}){
  const done=F().shopDone;
  show(`<div class="app th"><div class="phd"><button data-bk aria-label="Back to messages">‹</button>
    ${av('shop')}<b>${shopMessage[0]}</b></div><div class="ms1">${bub(shopMessage[1])}
    ${done?bub(shopMessage[2][0][0],1)+bub(shopMessage[2][0][1]):''}</div>
    <div class="rs"><button data-shop>${done?'Check again':knows('shop')?'Go to the supermarket':'Check my bookshelf'}</button></div></div>`,1);
  wire();
  on('[data-shop]',()=>{F().shopAsked=true;save();shut();knows('shop')?shopAisle():learnFirst('shop')});
}
function shopAisle(){
  const packs=shuffle([
    ['Bay Mill','Plain','200 g','kite',''],
    ['Bay Mill','Herb','200 g','kite','The list says plain. This one has herbs.'],
    ['Bay Mills','Plain','250 g','kite','The name and weight are different. I need Bay Mill, 200 g.'],
    ['Bay Mill','Plain','200 g','K','A plain K isn’t reliable. I need the blue kite on my practice list.']
  ]);
  const label=([brand,flavour,size,mark])=>`<span style="display:grid;place-content:center;width:100%;height:100%;line-height:1.16;text-align:center;background:center/100% 100% no-repeat url('${IMG.carton}');color:#272345;font: bold 14px/1.15 Georgia">
    <b>${brand}</b><span>${flavour}</span><span>${size}</span><span style="color:#225e96" aria-label="${mark==='K'?'Plain K':'Blue kite'}">${mark==='K'?'K':'◆'}</span></span>`;
  function draw(html){
    const box=panel(`<section style="text-align:center">${html}</section>`,0,1);
    box.querySelector('h2').tabIndex=-1;
    box.querySelector('h2').focus({preventScroll:true});
  }
  function shelfView(){
    draw(`<h2>Crackers for Noa</h2>
      <div style="background:linear-gradient(#24142333,#221935aa),url('${IMG.aisle}') center/cover;border-radius:14px;display:grid;grid-template-columns:repeat(2,1fr);gap:6px;padding:10px;justify-items:center">
      ${packs.map((p,i)=>`<button data-pack="${i}" style="width:min(104px,18vh);aspect-ratio:240/325;background:none;padding:0;border:none" aria-label="${p.slice(0,3).join(', ')}, ${p[3]==='K'?'plain K':'blue kite'}">${label(p)}</button>`).join('')}</div>
      <p class="soft">I’ll pick a packet to look at.</p>`);
    on('[data-pack]',b=>detail(packs[+b.dataset.pack]));
  }
  function detail(p,list=false,reason=''){
    draw(`<h2>${list?'Practice list':'My packet'}</h2>
      <div style="margin:auto;width:104px;height:140px">${label(p)}</div>
      ${list?'<p>Bay Mill · Plain · 200 g<br>◆ Blue kite (practice only)</p>':'<p>Ingredients: flour, oil, salt'+(p[1]==='Herb'?', herbs':'')+'</p>'}
      ${reason?`<p role="status">${reason}</p>`:''}
      <div class="list">
      <button class="btn" data-compare>${list?'Back to the packet':'Check the list'}</button>
      ${list&&!reason?'<button class="btn alt" data-buy>Put it in the trolley</button>':''}
      <button class="btn alt" data-shelf>Back to the shelf</button></div>`);
    on('[data-compare]',()=>detail(p,!list));
    on('[data-shelf]',shelfView);
    on('[data-buy]',()=>{
      if(p[4])return detail(p,true,p[4]);
      F().shopDone=true;F().chat.shop=0;save();
      draw('<h2>In my trolley</h2><p>I checked the blue kite, the name, the flavour and the size. I found the plain crackers on my practice list.</p><button class="btn" data-return>Back to Noa’s message</button>');
      on('[data-return]',()=>phone('shop'));
    });
  }
  shelfView();
}
