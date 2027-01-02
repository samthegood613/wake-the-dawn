/* ===== A CAR EACH =====
   Sam's testers wanted a nicer car, "maybe a different one for each of them". Daniel's is a red coupé and Rachel's is pink with roof bars: the two a tester chose.
   Every place that draws the car asks for car2_s, car2_f or car2_b, so those three names now answer with the car of whoever I am.
   The new pictures are the same size as the old ones (tools/prep58.py), so nothing else changes. */
for(const v of['s','f','b']){const old=IMG['car2_'+v];IMG['car0_'+v]=old;META['car0_'+v]=META['car2_'+v];/* the little green car, for sale in the-twins.js */Object.defineProperty(IMG,'car2_'+v,{get:()=>{const k='car_'+(S&&S.who==='w'?'w':'m')+'_'+v;/* payday.js: this year's model, or swapped for the little green one */return sold('car')?old:treat('car')&&IMG[k+'_new']||IMG[k]||old}})}

/* ===== DANIEL'S BICYCLE =====
   Sam: "Also give Daniel a bicycle he can use when he wants." On a weekday he goes by car or by bicycle, and can change at each map and in front of the house.
   Never on Shabbat or Yom Tov: a chapter with S.yr has neither. His choice is S.ride, in the same save as his morning.
   He is put together from his own walking pictures (tools/prep_bike.py) until he is painted on it. Since 2 January he is Painter's, with a helmet over his kippah (tools/prep_helmet.py) */
const canRide=()=>!!S&&S.who==='m'&&!S.yr&&!sold('bike');/* yr: a chapter of the year, or a walk on Shabbat or Yom Tov */
let byCar=false;/* to the kelim mikveh he goes by car, with a box of dishes */
const biking=()=>canRide()&&!byCar&&S.ride==='bike';
/* the two pictures beside the button: I tap the one I'm taking. again() puts it on the map at once */
function rideRow(again){if(!canRide()||byCar)return;$('#panel').insertAdjacentHTML('afterbegin',`<div class="rid" role="group" aria-label="How I’m going">${[['car','car2_s','By car'],['bike','bike','By bicycle']].map(([k,n,t])=>`<button data-rd="${k}" aria-label="${t}"><img src="${IMG[n]}" alt=""></button>`).join('')}</div>`);
 const lit=()=>$$('#panel [data-rd]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.rd==='bike')===biking()));lit();shulFit&&shulFit();
 on('[data-rd]',b=>{S.ride=b.dataset.rd;save();biking()?bell():A.tick();lit();again&&again()})}
const bell=()=>{A.tone(2093,.5,.05);A.tone(2093,.6,.05,.16)};
/* Daniel on it, in whatever he is wearing. w: how wide. The wheels stand on y */
const onBike=(x,y,w,x2='')=>{const n='m_bike'+(F().out||''),h=w*META.m_bike[1]/META.m_bike[0];return pic(IMG[n]?n:'m_bike',x-w/2,y-h,w,h,x2)};
