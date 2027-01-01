/* ===== TWO CHALLOT, CLOSE UP =====
   Sam: "I choose by tapping the thing, not a text button." The two lie one on the other on their board, with the knife in front of them.
   One painted loaf is cut out of Painter's pair (ml_two) and laid twice, turned to lie flat.
   cutWhich(): which one is cut, for Shabbat by day. holdWhich(): what I hold for Hamotzi. Each is asked through until(), so the wrong tap gives its reason */
const LOAF9='M187.5 106.7Q158 114 149.5 137Q147 150 149.5 156Q142 166 147 180Q153 195 178 197.5Q187 195.5 197 199.5Q241 205 252 178Q292 178 300.5 153Q330 148 337 127.5Q360 124 365.5 104Q387 90 375.5 71.5Q378 42 345 37.5Q333 37 327.5 40.5Q306 28 286 39Q277 46 275.5 53Q243 48 233.5 74Q196 72 187.5 106.7Z';
const loaf9=(x,y,held,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-2:2} 2) rotate(29) translate(-262 -118)">${held?`<path d="${LOAF9}" fill="none" stroke="#ffc75e" stroke-width="15" stroke-linejoin="round"/>`:''}<clipPath id="lf9${flip?1:0}"><path d="${LOAF9}"/></clipPath><image href="${IMG.ml_two}" width="${META.ml_two[0]}" height="${META.ml_two[1]}" clip-path="url(#lf9${flip?1:0})"/><path d="${LOAF9}" fill="none" stroke="#2b1408" stroke-width="2.5" stroke-linejoin="round"/></g>`,
 KNIFE9=`<path d="M214 566Q340 540 512 552L512 578L238 580Q222 578 214 566Z" fill="#dfe3e8" ${INK7s}/><path d="M236 572L510 570" stroke="#fff" stroke-width="4" opacity=".8"/><path d="M510 546H634Q650 564 634 584H510Z" fill="#6b4020" ${INK7s}/><g fill="#d9b45a"><circle cx="540" cy="565" r="5"/><circle cx="576" cy="565" r="5"/><circle cx="612" cy="565" r="5"/></g>`;
/* held: which loaves I have picked up. names: what the two loaves and the knife are called, for a screen reader */
function twoChallot(names,held){const up=k=>held&&held.has(k)?-26:0,T=(k,...z)=>TP(k,...z).replace('<g ',`<g ${held&&k!=='half'?`aria-pressed="${held.has(k)}" `:''}`);
 box7(840,660,`<rect x="-2000" y="-2000" width="4840" height="2260" fill="#e6d6b8"/><rect x="-2000" y="250" width="4840" height="3000" fill="#fbf6ea"/><path d="M-2000 250H2840" stroke="#cdbb95" stroke-width="4"/>
  <ellipse cx="424" cy="508" rx="370" ry="26" fill="#3a2417" opacity=".18"/><path d="M96 396H744L790 478H50Z" fill="#d3a268" ${INK7}/><path d="M50 478H790V504H50Z" fill="#a5764a" ${INK7}/><path d="M130 420H700M110 446H500M560 458H742" stroke="#a5764a" stroke-width="3" opacity=".6"/>
  <ellipse cx="420" cy="446" rx="262" ry="20" fill="#3a2417" opacity=".28"/>${loaf9(420,360+up('low'),held&&held.has('low'),1)}${loaf9(430,214+up('up'),held&&held.has('up'))}<ellipse cx="430" cy="588" rx="214" ry="7" fill="#3a2417" opacity=".16"/>${KNIFE9}`
  +T('low',170,306+up('low'),500,136,names[0])+T('up',170,118+up('up'),500,166,names[1])+T(held?'half':'both',196,508,470,130,names[2]),[130,44,600,590])}
/* which one is cut by day */
const cutWhich=(c,both)=>{twoChallot(['The lower one again','The upper one','The knife, through both at once']);
 return until('shab',c,'',[],'up',{low:'By day it’s the upper one.',both:both||'I hold both, and cut one. By day it’s the upper one.'}).then(q=>{$$('#shul .tp').forEach(e=>e.remove());return q})};
/* what I hold for Hamotzi: I tap a loaf to pick it up, and again to put it down. Then I say what I say */
async function holdWhich(c,why){const my=run,gone=()=>my!==run,held=new Set;let q,say=c,sub='';
 const ask=()=>kept(()=>new Promise(f=>{const draw=()=>{twoChallot(['One challah','The other challah','The knife, to cut one in half first'],held);
   panel(held.size?'<button class="btn" data-hm>Say Hamotzi</button>':'',0);document.body.className='pan sh';cap(say,sub);shulFit();on('[data-hm]',()=>f(held.size===2?'two':'one'));
   $$('#shul .tp').forEach(e=>{const hit=()=>{const k=e.dataset.g;if(k==='half')return f('half');held.has(k)?held.delete(k):held.add(k);A.cloth();draw();const n=$(`#shul .tp[data-g=${k}]`);n&&n.focus({preventScroll:true})};e.onclick=hit;e.onkeydown=z=>z.key==='Enter'&&hit()})};draw()}));
 while((q=await ask())!=='two'){if(gone())return;A.no();helped('shab');wrongCap();say=why[q]}
 if(!gone()){A.good(3);$$('#shul .tp').forEach(e=>e.remove());}return q}
