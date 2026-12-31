/* ===== THE FRIDGE, OPEN =====
   Sam, 31 December: "If you're getting the next course, go to the kitchen and get the next course - get the actual food from the fridge. It
   shouldn't be totally dark, but it should be darker than during the week. And during the week we'll open the fridge too, that's how we'll
   get the yoghurt etc."
   One painting for every chapter (originals/fridge-open.png, cut by tools/prep63.py), laid over the kitchen painting (kit and kit_n, 1200 by
   800) where the fridge stands, and seen close to: it is larger than the fridge in the room, so the room behind it is dimmed.
   How to call it:
     easel(1200,800,600,roomPic('kit','')+fridgeOpen({lit:true,items:['juice','milk','yog']})+fridgeSpots(['yog']));fridgeNear()
   lit:true is a weekday, with the little light on. lit:false is Shabbat, when the light was switched off beforehand: the same painting, darker
   and cooler, and the food can still be seen. night:true goes with kit_n. items are the foods on the shelves (leave one out once it is taken,
   and its place is painted empty). fridgeSpots gives a place to tap for each food named, and the tap answers 'f_' and the food's name, like any
   other TP. fridgeSpots(items,1) adds the light's own place, which answers 'bulb'.
   fridgeNear looks at it close to: from the light down to the apples at least, and more when the phone is tall, until both doors are in view.
   On the smallest phone (320 by 568, under a caption of three lines) that leaves each shelf 45 pixels high and each of its two foods 50 wide.
   The light's place is as big as that when no food on the top shelf is asked for with it; asked for together, it has only the strip above them */
const FRIDGE_AT=[0,226,372],FRIDGE_K=FRIDGE_AT[2]/848,FX=x=>FRIDGE_AT[0]+x*FRIDGE_K,FY=y=>FRIDGE_AT[1]+y*FRIDGE_K,
 FRIDGE_Z=[FX(424),FY(615),970*FRIDGE_K],
 /* each food: the place to tap for it, measured on the painting (left, top, right, bottom), and its name. Two foods share a shelf, half each */
 FRIDGE_FOOD={juice:[208,232,424,455,'The juice'],milk:[424,232,640,455,'The milk'],yog:[208,455,424,690,'The yoghurt'],cheese:[424,455,640,690,'The cheese'],
  salad:[208,690,424,905,'The salad'],pot:[424,690,640,905,'The pot'],apples:[208,905,640,1100,'The apples']},
 FRIDGE_DOOR=[0,420,208,900];
function fridgeNear(){const base=shulFit,[cx,cy,h]=FRIDGE_Z;shulFit=()=>{const c=$('#cap').getBoundingClientRect(),p=$('#panel').innerHTML?$('#panel').getBoundingClientRect():null,t=c.height?c.bottom+6:62,b=p&&p.height?p.top-6:vh-90;Z=[cx,cy,Math.max(h,(b-t)*FRIDGE_AT[2]/vw)];base()};Z=FRIDGE_Z;shulFit()}
function fridgeOpen({lit=true,items=Object.keys(FRIDGE_FOOD),night=false}={}){const [X,Y,W]=FRIDGE_AT,k=FRIDGE_K,m=lit?(night?[.8,.8,.92]:null):night?[.5,.54,.72]:[.58,.62,.8];
 const s=pic('fr_open',X,Y,W,1264*k)+Object.keys(FRIDGE_FOOD).filter(f=>!items.includes(f)).map(f=>{const [w,h,x,y]=META['fr_no_'+f];return pic('fr_no_'+f,FX(x),FY(y),w*k,h*k)}).join('');
 return`<rect width="1200" height="800" fill="#1a1208" opacity=".3"/>`+(m?`<g filter="url(#frn)" data-dim="${lit?0:1}"><filter id="frn"><feColorMatrix type="matrix" values="${m[0]} 0 0 0 0 0 ${m[1]} 0 0 0 0 0 ${m[2]} 0 0 0 0 0 1 0"/></filter>${s}</g>`:s)+(lit?`<circle class="gl7" cx="${FX(424)}" cy="${FY(420)}" r="120" fill="#fff3b0" opacity=".4"/>`:'')}
function fridgeSpots(items,bulb){const sp=(g,[a,b,c,d],n)=>TP(g,FX(a),FY(b),(c-a)*FRIDGE_K,(d-b)*FRIDGE_K,n);return(bulb?sp('bulb',[208,130,640,items.includes('juice')||items.includes('milk')?232:340],'The little light'):'')+items.map(k=>sp('f_'+k,FRIDGE_FOOD[k],FRIDGE_FOOD[k][4])).join('')}
/* the open door, to close it by */
function fridgeDoor(){const [a,b,c,d]=FRIDGE_DOOR;return TP('shut',FX(a),FY(b),(c-a)*FRIDGE_K,(d-b)*FRIDGE_K,'The fridge door')}
