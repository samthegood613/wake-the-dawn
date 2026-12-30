/* ===== NOA'S BEDROOM AND KITCHEN: two more mezuzot, straight after the front door and under the same bracha =====
   Rabbi Melamed, Peninei Halacha, Mezuzah 6:3: several put up one after the other need one bracha */
async function moreMez(gone){const X=696,Y=500,at=q=>`<g transform="translate(${X} ${Y}) rotate(-22)">${pic('mez',-9.5,-52,19,104)}</g>`;
 for(const[k,n]of[['nr_bed','bedroom'],['nr_kit','kitchen']]){
  view(k,450,`<g id="mz"></g><g id="tp">${TP('l',95,420,130,160,'The left doorpost, higher')+TP('r',X-65,420,130,160,'The right doorpost, higher')+TP('w',X-65,700,130,160,'The right doorpost, lower')}</g><g id="hm"></g>`);lookAt(450,560,980);
  await until('mez',k==='nr_bed'?'I’m going into the bedroom. Where does this one go?':'And the kitchen, coming in from the hall?',S.day===1?'The same as the front door. Tap the place.':'',[],'r',{l:'That’s on the left as I walk in. It goes on the right.',w:'That’s too low. It belongs at the bottom of the top third.'});if(gone())return;
  put('tp','');put('mz',at());lookAt(X,Y+30,420);await wait(500);if(gone())return;
  /* I hammer these in myself too: once at the top, once at the bottom */
  const ham=(i,a)=>put('hm',`<g class="ham${a?' hit':''}" style="transform-origin:${X+150}px ${Y+330}px">${pic('h_ham',X-20,Y-(i?-30:70),250,250*META.h_ham[1]/META.h_ham[0])}</g>`);
  for(let i=0;i<2;i++){ham(i,0);put('tp',TP('ok',X-75,Y+(i?-25:-125),150,130,'Tap here with the hammer'));await okay(i?'And the bottom.':'First the top.','','Tap with the hammer');if(gone())return;put('tp','');ham(i,1);await wait(170);A.noise(900,.07,.5,0,1.2);A.tone(190,.09,.18,0,'triangle');await wait(260);if(gone())return}
  put('hm','');A.good(4);await okay(`The ${n} has its mezuzah, with the top leaning into the room.`,'',k==='nr_bed'?'Now the kitchen':'Show Noa');if(gone())return}}
