/* ===== THE FRIDGE, OPEN =====
   Sam, 31 December: "If you're getting the next course, go to the kitchen and get the next course - get the actual food from the fridge. It
   shouldn't be totally dark, but it should be darker than during the week. And during the week we'll open the fridge too, that's how we'll
   get the yoghurt etc."
   One drawing for every chapter, in the kitchen painting's own measure (kit and kit_n, 1200 by 800), over the fridge's upper doors.
   How to call it:
     easel(1200,800,600,roomPic('kit','')+fridgeOpen({lit:true,items:['juice','milk','yog']})+fridgeSpots(['yog']));Z=FRIDGE_Z;shulFit()
   lit:true is a weekday, with the little light on. lit:false is Shabbat, when the light was switched off beforehand: dimmer, and the food can
   still be seen. night:true goes with kit_n. items are the foods on the shelves (leave one out once it is taken). fridgeSpots gives a place to
   tap for each food named, and the tap answers 'f_' and the food's name, like any other TP. fridgeSpots(items,1) adds the light's own place,
   which answers 'bulb'.
   Drawn in SVG until it is painted (team/chatgpt-queue.md) */
const FRIDGE_Z=[150,402,300],
 /* each food: its shelf (0 the top one), where it stands along it, its name, and its picture standing on 0,0 */
 FRIDGE_FOOD={juice:[0,122,'The juice','<path d="M-7 0v-32q0 -5 3 -7v-8h8v8q3 2 3 7v32z" fill="#e8a23c"/><path d="M-4 -47h8v-4h-8z" fill="#d9d4c6"/>'],
  milk:[0,170,'The milk','<path d="M-8 0v-30l5 -9h6l5 9v30z" fill="#fdfdfd"/><path d="M-3 -39h6v-5h-6z" fill="#6f9fd0"/><path d="M-8 -22h16" fill="none" stroke="#6f9fd0"/>'],
  salad:[1,124,'The salad','<path d="M-15 -11q15 -13 30 0z" fill="#6fa35a"/><path d="M-6 -17l3 4M5 -18l-2 5" fill="none" stroke="#c9566a"/><path d="M-17 -11h34q-2 11 -17 11t-17 -11z" fill="#e8eef2"/>'],
  yog:[1,172,'The yoghurt','<path d="M-10 0l-2 -21h24l-2 21z" fill="#fdfdfd"/><path d="M-13 -21h26v-4h-26z" fill="#7fb0d8"/>'],
  cheese:[2,124,'The cheese','<path d="M-15 0v-9l30 -9v18z" fill="#f2c94c"/><circle cx="-4" cy="-6" r="2" fill="#d9a92c" stroke="none"/><circle cx="7" cy="-9" r="1.600" fill="#d9a92c" stroke="none"/>'],
  pot:[2,172,'The pot','<path d="M-14 0v-17h28v17z" fill="#8fa7b8"/><path d="M-17 -17h34M-14 -10h-5M14 -10h5" fill="none"/><path d="M-4 -17q4 -6 8 0" fill="none"/>']},
 FRIDGE_Y=(x,s)=>{const t=[.3,.56,.8][s];return 262+286*t+(x-97)/101*(34-44*t)};
function fridgeOpen({lit=true,items=Object.keys(FRIDGE_FOOD),night=false}={}){const K='stroke="#4a3018" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',IN='M97 262L198 296V538L97 548Z';
 const s=`<path d="M97 262L56 240V572L97 548Z" fill="#d9d4c6" ${K}/><path d="M62 330l30 6M62 420l30 2M62 500l30 -3" fill="none" stroke="#8a8f99" stroke-width="2"/><path d="M198 296L238 286V556L198 538Z" fill="#cfc9ba" ${K}/><path d="${IN}" fill="${lit?'#fff3cf':'#d6d9de'}" ${K}/>`
  +[0,1,2].map(i=>`<path d="M97 ${FRIDGE_Y(97,i)}L198 ${FRIDGE_Y(198,i)}" stroke="#8a8f99" stroke-width="2.500"/>`).join('')
  +items.map(k=>{const [sh,x,,d]=FRIDGE_FOOD[k];return`<g transform="translate(${x} ${FRIDGE_Y(x,sh)})" ${K} stroke-width="1.500">${d}</g>`}).join('')
  +`<circle cx="148" cy="290" r="6.500" fill="${lit?'#fff7b0':'#8a8a84'}" ${K}/><rect x="161" y="290" width="10" height="7" rx="1.500" fill="#e9e4d6" ${K} stroke-width="1.500"/>`
  +(lit?'':`<path d="${IN}" fill="#12152a" opacity="${night?.3:.42}"/>`);
 return(night?`<g filter="url(#frn)"><filter id="frn"><feColorMatrix type="matrix" values=".6 0 0 0 0 0 .6 0 0 0 0 0 .76 0 0 0 0 0 1 0"/></filter>${s}</g>`:s)+(lit?'<circle class="gl7" cx="148" cy="390" r="130" fill="#fff3b0" opacity=".5"/>':'')}
/* a food alone on its shelf gets the whole shelf to tap, which is 44 pixels on the smallest phone; two on one shelf share it */
function fridgeSpots(items,bulb){return(bulb?TP('bulb',98,248,100,80,'The little light'):'')+items.map(k=>{const [sh,x,n]=FRIDGE_FOOD[k],two=items.some(j=>j!==k&&FRIDGE_FOOD[j][0]===sh);return TP('f_'+k,two?x-25:98,FRIDGE_Y(x,sh)-66,two?50:100,72,n)}).join('')}
