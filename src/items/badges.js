/* ===== BADGES: enamel pins, and the board by my front door =====
   team/designs/badges.md, and Sam, 1 January 2027: "enamel pins … Some apply to both of them. That has a particular color. And then you get blue ones, which are only for
   [Daniel], and pink ones, which are only for Rachel."
   Nobody says beforehand that there is one. It is pinned on at the last page of the chapter, with its source, and it hangs at home from then on. Nothing is counted, and
   no empty place is shown. There is none for davening.
     badge('torah')   I did it. One line in the chapter, where it happened. It is kept in dawn_badge_<id>_<who>, as sukkot.js already did, in the story and from the chapter page
     pinsNow()        on a last page: the pins that I have and haven't seen pinned on yet (yearEnd, a unit's review, the morning's review)
     pinNow(id)       on the last page of a phone conversation: this one
   has: for one that another file keeps in its own way. c: g for both of them, b for Daniel, p for Rachel */
const pk='stroke="#3a2417" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"',
 PINS={
 torah:{n:'Torah on Shabbat',c:'g',t:'I learnt Torah on Shabbat afternoon.',s:'Peninei Halacha, Shabbat 5:1'},
 sukkah:{n:'The sukkah',c:'g',t:'I built a kosher sukkah.',s:'Vayikra 23:42'},
 orchim:{n:'Hachnasat orchim',c:'g',t:'A guest asked to eat in my sukkah, and we ate together.',s:'Bereshit 18:1 to 18:8'},
 aveidah:{n:'Hashavat aveidah',c:'g',t:'I found something that was lost, and it went back to its owner.',s:'Devarim 22:1'},
 honest:{n:'Honest in business',c:'g',t:'Somebody wanted to buy my desk, and I told her about the drawer that sticks.',s:'Choshen Mishpat 228:6'},
 teach:{n:'Teaching children',c:'g',t:'I chose something I’ve learnt, and taught it to a class.',s:'Torah school',
  a:`<path d="M20 20H180V180H20z" fill="#f3e4c4"/><path d="M38 44H162V120H38z" fill="#3e6f58" ${pk}/><path d="M118 62L102 100M118 62L128 100M108 84H124M88 62V100M88 62L66 62M66 62L66 74" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/><g ${pk}><circle cx="62" cy="138" r="14" fill="#e8b48c"/><circle cx="100" cy="142" r="14" fill="#c98f63"/><circle cx="138" cy="138" r="14" fill="#f0c6a4"/></g><path d="M20 158H180V180H20z" fill="#a5713f" ${pk}/>`},
 eruv:{n:'The eruv',c:'g',t:'I drew the map with the Rabbi, and helped to put up the wire.',s:'Peninei Halacha, Shabbat 29:2',
  a:`<path d="M20 20H180V180H20z" fill="#bfe0ee"/><path d="M20 138Q100 124 180 138V180H20z" fill="#8fb26a" ${pk}/><g ${pk}><path d="M52 62H64V158H52zM136 62H148V158H136z" fill="#a5713f"/></g><path d="M44 60Q100 70 156 60" fill="none" stroke="#3a2417" stroke-width="5" stroke-linecap="round"/><g ${pk}><path d="M78 132H122V112Q100 92 78 112z" fill="#d9694f"/><path d="M93 132V118H107V132z" fill="#fffaf0"/></g>`},
 tefillin:{n:'Tefillin',c:'b',t:'I put on my tefillin by myself, with every step in its place.',s:'Devarim 6:8',has:()=>knewTefillin()},
 prayer:{n:'My own prayer',c:'p',t:'When I’d lit my candles, I prayed in my own words.',s:'Peninei Halacha, Shabbat 4:1',has:()=>!!LS.get('herPrayer',false)}},
 mine_=(id,w=S.who)=>{const p=PINS[id];return!(p.c==='b'&&w!=='m'||p.c==='p'&&w!=='w')&&!!(p.has?p.has():LS.get('badge_'+id+'_'+w,0))},
 pinsGot=()=>Object.keys(PINS).filter(id=>mine_(id)),
 /* metal, enamel, a small picture, and the light on it */
 /* Painter's enamel. A pin that hasn't been painted yet has its drawing on the empty one */
 pinArt=(id,z=96,x='')=>{const p=PINS[id],u='pn'+(pinArt.n=(pinArt.n||0)+1);return`<svg viewBox="0 0 200 204" width="${z}" height="${z*1.02}" ${x||`role="img" aria-label="${p.n}, an enamel pin"`} style="display:block"><ellipse cx="106" cy="194" rx="72" ry="7" fill="#000" opacity=".2"/>${META['pn_'+id]?pic('pn_'+id,6,4,188,188):`${pic('pn_none',6,4,188,188)}<clipPath id="${u}"><circle cx="100" cy="98" r="66"/></clipPath><g clip-path="url(#${u})">${p.a}</g><circle cx="100" cy="98" r="66" fill="none" stroke="#e0b64c" stroke-width="5"/>`}</svg>`},
 pinFig=ids=>`<div class="pins">${ids.map(id=>`<figure>${pinArt(id,86)}<figcaption>${PINS[id].n}<small>${PINS[id].s}</small></figcaption></figure>`).join('')}</div>`;
function badge(id){if(!mine_(id))LS.set('badge_'+id+'_'+S.who,1)}
const pinOn=ids=>{const k='pinned_'+S.who,was=LS.get(k,[]);LS.set(k,[...new Set([...was,...ids])])};
function pinsNow(){const was=LS.get('pinned_'+S.who,[]),l=pinsGot().filter(id=>!was.includes(id));if(!l.length)return'';pinOn(l);return pinFig(l)}
function pinNow(id){badge(id);pinOn([id]);return pinFig([id])}

/* ---- the board: linen in a wooden frame, on the wall by my front door, over the little painting. It isn't there until there's a pin for it ---- */
const PBW=[2120,172,136,86],
 pinSpots=(n,w,h,z)=>{const r=n>4?2:1,c=Math.ceil(n/r);return Array.from({length:n},(_,i)=>{const q=i/c|0,m=q===r-1?n-c*q:c;return[w/2+(i%c-(m-1)/2)*w/(c+.35),h/2+(q-(r-1)/2)*z*1.12]})};
function pinWall(){const l=pinsGot();if(!l.length)return'';const[x,y,w,h]=PBW,z=l.length>4?34:42;
 return`<svg aria-hidden="true" width="${px(w)}" height="${px(h)}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:${px(x)};top:${px(y)};filter:drop-shadow(1px 3px 2px #3a241766)"><path d="M1.500 1.500H${w-1.5}V${h-1.5}H1.500z" fill="#a5713f" stroke="#3a2417" stroke-width="2"/><path d="M8 8H${w-8}V${h-8}H8z" fill="#efe3c6" stroke="#3a2417" stroke-width="1.500"/>${pinSpots(l.length,w-16,h-16,z).map(([a,b],i)=>`<svg x="${8+a-z/2}" y="${8+b-z/2}" width="${z}" height="${z}" viewBox="0 0 200 204">${pinArt(l[i],200,' ')}</svg>`).join('')}</svg>`}
function openPins(){const l=pinsGot();A.tick();const p=panel(`<h2 class="sr">The board by my front door</h2><div class="pbd"><div>${l.map(id=>`<button data-pin="${id}" aria-label="${PINS[id].n}">${pinArt(id,76)}</button>`).join('')}</div></div><p class="pbt" role="status"></p><button class="btn alt" data-x>Step back</button>`,null,1);
 on('[data-pin]',b=>{const q=PINS[b.dataset.pin];A.tone(1320,.16,.05);A.tone(1980,.2,.03,.05);$$('#panel [data-pin]').forEach(e=>e.classList.toggle('on',e===b));p.querySelector('.pbt').innerHTML=`<b>${q.n}</b><br>${q.t}<small>${q.s}</small>`});on('[data-x]',()=>{shut();cap('')})}
HS.push({id:'pins',x:PBW[0],y:PBW[1],w:PBW[2],h:PBW[3],sx:2040,n:'The board by my front door',q:1,if:()=>up()&&pinsGot().length>0,go:openPins});
document.head.insertAdjacentHTML('beforeend','<style>.pins{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;margin:2px 0 10px}.pins figure{margin:0;display:grid;justify-items:center;gap:3px;text-align:center;max-width:170px;animation:pinon .5s ease-out both .25s}.pins figcaption{font-size:14.5px;font-weight:600;line-height:1.25}.pins small,.pbt small{display:block;font-weight:400;font-size:12.5px;color:var(--soft)}@keyframes pinon{0%{opacity:0;transform:translateY(-26px) scale(1.5) rotate(-9deg)}70%{opacity:1;transform:translateY(2px) scale(.96)}}.pbd{border-radius:8px;background:#a5713f;padding:10px;border:2px solid #3a2417;box-shadow:0 5px 12px #0006}.pbd>div{background:#efe3c6;border:2px solid #3a2417;border-radius:3px;padding:12px 6px;display:flex;flex-wrap:wrap;gap:8px 10px;justify-content:center}.pbd button{background:none;padding:2px;border-radius:50%;line-height:0;transition:transform .15s}.pbd button.on{transform:scale(1.14)}.pbt{min-height:5.1em;margin:10px 4px;text-align:center;line-height:1.35}@media(max-height:620px){.pins svg{width:64px;height:65px}.pbd button svg{width:62px;height:63px}}@media(max-height:620px){.pins{gap:4px 12px;margin:0 0 6px}.pins figure{grid-template-columns:auto auto;align-items:center;gap:0 9px;text-align:left;max-width:none}.pins figure svg{width:46px;height:47px}.pins:has(figure:nth-child(2)){display:grid;grid-template-columns:1fr 1fr}.pins:has(figure:nth-child(2)) figure{grid-template-columns:auto;justify-items:center;text-align:center;gap:2px}.pins:has(figure:nth-child(2)) small{display:none}.pins:has(figure:nth-child(2)) svg{width:38px!important;height:39px!important}#panel:has(.pins)>p{font-size:15px;line-height:1.35;margin:0 0 5px}#panel:has(.pins) .btn{min-height:44px;padding:8px 10px;font-size:15.5px;margin:0}#panel:has(.pins) .list{display:grid;grid-template-columns:1fr 1fr;gap:7px}#panel:has(.pins) .list .btn:first-child,#panel:has(.pins) .list .btn:nth-child(2):last-child{grid-column:1/-1}}</style>');
/* for tests/play_badges.py only: my living room, and a last page */
window.PINTEST={home:w=>{LS.pr=true;atHome(w,2,{},2240,()=>{})},end:w=>{LS.pr=true;run++;S=fresh(w,2);S.yr='shday';yearEnd('Shabbat',['I slept.'],'Live this Shabbat again',()=>{})}};
