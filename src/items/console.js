/* A games console on the television. Sam, 31 December: "a games console linked to the TV at home where we can play the Brachot game and whatever else is a
   straight up Jewish knowledge tester game", like the chicken arcade game inside Space Quest. Only that idea is borrowed: the chicken, the name and the pictures are ours.
   The first cartridge: a chicken falls with a food in its feet, and I steer it to the nest with the right bracha. A wrong nest is a cloud of feathers, the reason, and the same food again.
   He said yes to a high score, here and nowhere else. It is kept as dawn_hen_best on this phone.
   Every bracha and every reason is the game's own (FOOD in breakfasts.js and my-own-shopping.js), from Peninei Halacha, Berakhot. Until I've learnt the order of brachot
   from the bookshelf, it asks only about the food that Monday morning explains. The television is only on in an ordinary weekday, so never on Shabbat or Yom Tov.
   It is drawn in big square dots on purpose: it's an old arcade game. */
const HENMORE={bagel:{b:'hamotzi',n:'a bagel',p:'bagel',why:'A bagel is baked dough, so it’s bread. Its bracha is Hamotzi.'},loaf:{b:'hamotzi',n:'bread',p:'br0',why:'The bracha on bread is Hamotzi.'}},
 HENB={hamotzi:'Hamotzi',mezonot:'Mezonot',hagafen:'Hagafen',haetz:'Ha’etz',haadamah:'Ha’adamah',shehakol:'Shehakol'},HENN=8;
var hen=null;
function henFoods(){const all={...FOOD,...HENMORE},first=['apple','yoghurt','banana','rusk','juice','loaf'];return Object.entries(all).filter(([k,q])=>(first.includes(k)||knows('order'))&&(IMG[q.p]||IMG[q.p+'0'])).map(([k,q])=>({k,b:q.b,n:q.n,why:q.why,img:IMG[q.p+'0']||IMG[q.p]}))}
function henTv(){const best=LS.get('hen_best',0);A.on();A.tick();
 panel(`<h2>The Bracha Chicken</h2><div class="htv"><canvas id="henc" width="180" height="90" aria-label="A chicken on the television"></canvas></div><p class="soft">Steer the chicken to the nest with the right bracha.${best?` Best score: ${best}.`:''}</p><div class="two"><button class="btn alt" data-off>Switch it off</button><button class="btn" data-pl>Play</button></div>`,0,1);
 const c=$('#henc').getContext('2d');let t=0;const f=()=>{if(!c.canvas.isConnected)return;t++;henSky(c,90);henDraw(c,90+Math.sin(t/40)*38,48+Math.sin(t/14)*5,t,0);requestAnimationFrame(f)};f();
 on('[data-off]',()=>{A.tick();shut();cap('')});on('[data-pl]',henPlay)}
/* the evening sky over the mountain */
function henSky(c,h){const G=['#1b1f5e','#3a2f7d','#7a3f8c','#c9577d','#f08a5d'];G.forEach((g,i)=>{c.fillStyle=g;c.fillRect(0,Math.floor(h*.8*i/5),180,Math.ceil(h*.8/5)+1)});c.fillStyle='#fff';[[14,8],[52,20],[97,6],[141,15],[168,30],[33,34],[121,28]].forEach(([x,y])=>c.fillRect(x,y,1,1));
 c.fillStyle='#2a2550';c.fillRect(28,h*.62,124,h);c.fillRect(20,h*.68,140,h);c.fillRect(8,h*.75,164,h);c.fillStyle='#2f7d4f';c.fillRect(0,h*.84,180,h)}
/* x and y are the middle of the chicken; d turns it round */
function henDraw(c,x,y,t,d,dazed){x=Math.round(x);y=Math.round(y);const r=(a,b,w,h,f)=>{c.fillStyle=f;c.fillRect(x+(d<0?-a-w:a),y+b,w,h)},up=t%10<5;
 r(-9,-5,16,11,'#fff');r(-7,6,12,2,'#fff');r(-12,-8,4,7,'#fff');r(-13,-10,3,4,'#e9e4d6');r(4,-13,8,10,'#fff');r(6,-16,2,3,'#e23b3b');r(9,-16,2,3,'#e23b3b');r(12,-9,4,3,'#ffb52e');r(11,-6,2,3,'#e23b3b');
 dazed?(r(7,-11,3,1,'#222'),r(8,-12,1,3,'#222')):r(8,-11,2,2,'#222');r(-6,up?-10:-1,9,up?6:7,'#dcd5c2');r(-4,8,2,3,'#ffb52e');r(2,8,2,3,'#ffb52e')}
function henPlay(){const bag=shuffle(henFoods()),run1={};let last='';while(bag.length<HENN)bag.push(...shuffle(henFoods()));
 const st=hen={i:-1,x:90,y:24,vx:0,vy:0,t:0,dir:0,d:1,score:0,first:0,mode:'wait',q:null,nests:[],shut1:[],pt:[]};let im=null,prev=0,key=0;
 panel(`<h2 class="hnh"><span id="hnq" role="status"></span><small id="hns"></small></h2><div class="htv"><canvas id="henc" width="180" height="176"></canvas><div class="hnb" id="hnb"></div></div><p class="hnw" id="hnw" role="status"></p><div class="two"><button class="btn alt hst" data-s="-1" aria-label="Fly left">◀</button><button class="btn alt hst" data-s="1" aria-label="Fly right">▶</button></div>`,0,1);
 $('#panel').classList.add('hng');const cv=$('#henc'),c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const say=()=>{$('#hns').textContent=`${Math.min(st.i+1,HENN)} of ${HENN} · ${st.score}`;$('#hnb').innerHTML=st.nests.map((b,i)=>`<span class="${st.shut1.includes(i)?'off':''}">${HENB[b]}</span>`).join('')},
  drop=()=>{st.x=90;st.y=24;st.vx=0;st.vy=0;st.mode='fall'},
  next=()=>{st.i++;if(st.i>=HENN)return end();do st.q=bag.shift();while(st.q.k===last&&bag.length);last=st.q.k;im=new Image();im.src=st.q.img;st.nests=shuffle([st.q.b,...shuffle(Object.keys(HENB).filter(b=>b!==st.q.b)).slice(0,2)]);st.shut1=[];$('#hnq').textContent=st.q.n[0].toUpperCase()+st.q.n.slice(1);$('#hnw').textContent='';$('#hnw').className='hnw';say();drop();A.tone(740,.06,.05,0,'square');A.tone(980,.07,.05,.07,'square')},
  land=()=>{const i=Math.max(0,Math.min(2,Math.floor(st.x/60)));if(st.shut1.includes(i)){st.vy=-60;st.vx=(90-st.x||60)*.9;return}
   if(st.nests[i]===st.q.b){const near=Math.max(0,1-Math.abs(st.x-(30+i*60))/30);if(!st.shut1.length)st.first++;st.score+=(st.shut1.length?20:100)+Math.round(near*5)*10;st.mode='egg';st.t0=st.t;st.x=30+i*60;st.y=134;say();[523,659,784].forEach((f,k)=>A.tone(f,.09,.06,k*.08,'square'));
    for(let k=0;k<12;k++)st.pt.push([st.x,130,(Math.random()-.5)*90,-40-Math.random()*50,'#ffd34d',0])}
   else{st.shut1.push(i);st.mode='daze';st.y=134;say();$('#hnw').textContent=st.q.why;$('#hnw').className='hnw no';A.tone(300,.12,.07,0,'square',140);A.tone(180,.25,.07,.12,'square',90);A.noise(1800,.3,.12);
    for(let k=0;k<26;k++)st.pt.push([st.x,128,(Math.random()-.5)*130,-30-Math.random()*70,'#fff',0])}},
  end=()=>{hen={done:1,score:st.score,first:st.first};const best=LS.get('hen_best',0),nw=st.score>best;if(nw)LS.set('hen_best',st.score);$('#panel').classList.remove('hng');[523,659,784,1047].forEach((f,k)=>A.tone(f,.14,.06,k*.12,'square'));
   panel(`<h2>${nw?'A new best score':'That’s the round'}</h2><p>${st.score} points. ${st.first} of ${HENN} at the first try.${nw?'':` The best score is ${best}.`}</p><div class="two"><button class="btn alt" data-off>Switch it off</button><button class="btn" data-pl>Play again</button></div>`,0,1);on('[data-off]',()=>{A.tick();shut();cap('')});on('[data-pl]',henPlay)},
  steer=d=>{if(d&&st.mode==='daze'){$('#hnw').className='hnw';drop();A.tone(420,.05,.05,0,'square',700);return}if(d&&d!==st.dir)A.tone(520,.04,.04,0,'square',760);st.dir=d;if(d)st.d=d};
 $$('#panel .hst').forEach(b=>{const s=+b.dataset.s;b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}steer(s)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>steer(0);b.oncontextmenu=e=>e.preventDefault()});
 /* or a finger on the screen itself: the chicken flies towards it */
 cv.onpointerdown=cv.onpointermove=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*180;if(e.type==='pointerdown'||st.mode==='fall')steer(Math.abs(x-st.x)<5?0:Math.sign(x-st.x))};cv.onpointerup=cv.onpointercancel=()=>steer(0);
 const frame=now=>{if(!cv.isConnected||hen!==st)return;const dt=Math.min(.05,(now-(prev||now))/1000);prev=now;st.t+=dt*60;
  if(st.mode==='fall'){st.vx+=st.dir*330*dt;st.vx*=Math.pow(st.dir?.35:.04,dt);st.x+=st.vx*dt;if(st.x<12||st.x>168){st.x=Math.max(12,Math.min(168,st.x));st.vx*=-.4}
   const max=(24+st.i*1.8)*(st.dir?.8:1);st.vy+=(max-st.vy)*Math.min(1,dt*3);st.y+=st.vy*dt;if(st.y>=134)land()}
  if(st.mode==='egg'&&st.t-st.t0>62)next();if(hen!==st)return;
  henSky(c,176);[0,1,2].forEach(i=>{const x=30+i*60,o=st.shut1.includes(i);c.fillStyle=o?'#4c4636':'#8a5a2b';c.fillRect(x-20,146,40,9);c.fillRect(x-16,155,32,4);c.fillStyle=o?'#6b6350':'#d9a14e';for(let k=0;k<8;k++)c.fillRect(x-20+k*5,144+(k%2)*3,4,2)});
  if(st.mode==='egg'){c.fillStyle='#fff6df';c.fillRect(st.x-3,137,7,8);c.fillRect(st.x-2,135,5,11)}
  const hop=st.mode==='egg'?-Math.abs(Math.sin((st.t-st.t0)/10))*9:0;if(im&&im.complete&&im.naturalWidth&&(st.mode==='fall'||st.mode==='daze')){const k=30/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;c.drawImage(im,Math.round(st.x-w/2),Math.round(st.y+9),Math.round(w),Math.round(h))}
  henDraw(c,st.x,st.y+hop-(st.mode==='egg'?6:0),st.dir?st.t*2:st.t,st.d,st.mode==='daze');
  st.pt=st.pt.filter(p=>{p[5]+=dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[3]+=90*dt;c.fillStyle=p[4];c.fillRect(Math.round(p[0]),Math.round(p[1]),p[4]==='#fff'?3:2,2);return p[5]<1.3});
  requestAnimationFrame(frame)};next();requestAnimationFrame(frame)}
HS.push({id:'tv',x:2160,y:506,w:138,h:58,sx:2130,n:'Television',q:1,if:()=>F().davened&&!S.yr&&!sold('con')&&!sold('tv'),go:henTv});
document.head.insertAdjacentHTML('beforeend','<style>.htv{position:relative;background:#15130f;border-radius:16px;padding:9px 9px 13px;margin:8px auto;box-shadow:inset 0 0 0 2px #3b352b,0 6px 18px #0006;width:fit-content;max-width:100%}.htv canvas{display:block;image-rendering:pixelated;border-radius:6px;touch-action:none;width:min(100%,520px);height:auto}.hng .htv canvas{width:auto;height:min(46vh,430px,calc(100vh - 480px),calc((100vw - 66px)*.977));max-width:100%}.hnb{width:0;min-width:100%;display:grid;grid-template-columns:repeat(3,1fr);margin-top:5px}.hnb span{text-align:center;font-weight:700;font-size:15px;color:#ffe9b8;line-height:1.3}.hnb .off{opacity:.4;text-decoration:line-through}.hnh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;min-height:36px}.hnh span{white-space:nowrap}.hnh small{font-size:14px;opacity:.85;white-space:nowrap}.hnw{box-sizing:border-box;min-height:calc(3.9em + 8px);margin:4px 0 8px;font-size:15px;line-height:1.3;border-radius:12px;padding:4px 10px}.hnw.no{box-shadow:inset 0 0 0 2px #ff7b7b}.hst{font-size:26px;min-height:58px;touch-action:none;user-select:none;-webkit-user-select:none}@media (min-width:700px) and (min-height:700px){.hng .htv canvas{height:min(430px,calc(80vh - 420px))}}@media (max-height:640px){.hng .htv canvas{height:30vh;width:216px}.hng{padding:10px!important}.hnh{font-size:19px;padding-right:44px}.hnh small{font-size:12.5px}.hnb span{font-size:12.5px}.hst{min-height:48px}.hnw{font-size:13.5px;line-height:1.25;margin:2px 0 6px}}</style>');
