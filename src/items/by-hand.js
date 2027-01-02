/* ===== WHAT I DO WITH MY HANDS =====
   Sam, 1 January 2027: do, don't show; show, don't tell. One way, for every chapter, of giving me things to handle.
   A scene has THINGS I can tap, or pick up and put somewhere, and PLACES they can go. I go in any order, and the picture changes as I do.

   const v=await byHand({
     W:800,H:600,               the picture's size
     box:[0,0,800,600],         the part that always stays in sight, between the words and the buttons
     bg:'#e9d9bd',              the colour around the picture
     back:()=>svg,              what is behind (also what has already been put down)
     things:()=>[{k:'fish',x,y,w,h,art:svg,name:'The fish',tap:ui=>…}],   art is drawn where it stands. tap: what happens if I tap it
     places:k=>({table:[x,y,w,h,'The table']}),   where thing k can go. A 1 after the name: the place lies over the things, when a thing is a place too
     drop:(k,place,ui)=>…,      I put a thing in a place. Return true if it stays there
     front:()=>svg,             optional: in front of everything
     say:'…',sub:'…',           the first words, if any
     over:(k,held)=>'table',    optional: a tap on thing k while I hold something else means I put it in this place
     bar:()=>['The table is laid',ui=>…]   optional: a button for when I think I'm done
   });
   ui.say(words,source,wrong)  ui.draw()  ui.done(value)  ui.wait(ms)  ui.busy
   A thing with no tap: one tap picks it up, and a tap on a place puts it down. If there is only one place, one tap takes it there. It can always be dragged.
   A thing can be a place too, if it has the same name in places(): a basket that I fill and then pick up
   byHand() is remembered as one answer (where-i-stopped.js), so draw the result again from the value it gives back, and keep that value a short string.
   In the tests: taps.py T.tap('fish'), then T.tap('table'). */
/* A tap that comes just after a drag. The browser takes the end of a quick drag for a fling, and the next tap only stops the fling: my finger goes down and up on the
   thing, but no click is ever sent. In tests/play_taps.py about four taps in ten were lost that way, up to half a second after a drag. So, for every chapter: if a finger
   goes down and up in one place on something that can be tapped, and no click has followed, the click is made here. If the browser's own comes after all, it is dropped */
{let D=null,late=0,drop=null;const at=v=>v.target.closest&&v.target.closest('button,a,[role=button],.tp');
 addEventListener('pointerdown',v=>{drop=null;D=v.isPrimary&&v.pointerType==='touch'&&at(v)?{e:v.target,x:v.clientX,y:v.clientY,t:Date.now()}:null},true);
 addEventListener('pointercancel',()=>D=null,true);
 addEventListener('pointerup',v=>{const d=D;D=null;if(!d||Math.hypot(v.clientX-d.x,v.clientY-d.y)>10||Date.now()-d.t>700)return;clearTimeout(late);
  late=setTimeout(()=>{late=0;if(!d.e.isConnected)return;drop=d;d.e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,clientX:d.x,clientY:d.y}))},90)},true);
 addEventListener('click',v=>{if(!v.isTrusted)return;clearTimeout(late);late=0;if(drop&&v.detail&&Math.hypot(v.clientX-drop.x,v.clientY-drop.y)<12){drop=null;v.stopPropagation();v.preventDefault()}},true)}
function byHand(o){return kept(()=>new Promise(res=>{const my=run,W=o.W||800,H=o.H||600;let up=null,end=false,top=0,low=0,kept9=0;
 const list=()=>(o.things?o.things():[]).filter(Boolean),spots=k=>o.places?o.places(k):{},
  ui={busy:0,say:(c,s='',no)=>{if(end||my!==run)return;if(no){A.no();wrongCap()}cap(c,s);requestAnimationFrame(()=>my===run&&!end&&shulFit&&shulFit())},
   done:v=>{if(end)return;end=true;res(v==null?'done':v)},draw:()=>{if(!end&&my===run)draw()},wait:ms=>wait(rewinding()?0:ms)},
  dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="${Math.max(7,W/90)}" fill="#fff" stroke="#ffffff66" stroke-width="${Math.max(6,W/100)}" pointer-events="none"/>`,
  hit=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>`,
  put=(k,p)=>{up=null;const ok=o.drop&&o.drop(k,p,ui);if(ok)A.tick();if(!end)draw();return ok},
  tap=q=>{if(ui.busy||end)return;if(up&&up!==q.k){const s=spots(up),p=o.over&&o.over(q.k,up)||q.k;if(s[p])return put(up,p)}if(q.tap){up=null;q.tap(ui);return}const S0=Object.keys(spots(q.k));if(S0.length===1)return put(q.k,S0[0]);up=up===q.k?null:q.k;A.tick();draw()};
 function draw(){const T=list(),P=up?spots(up):{},spot=v=>Object.entries(P).filter(([,z])=>!!z[5]==!!v).map(([k,[x,y,w,h,n]])=>`<g class="tp" data-g="${k}" tabindex="0" role="button" aria-label="${n}">${hit(x,y,w,h)}${dot(x+w/2,y+h/2)}</g>`).join(''),was=$('#shul svg')&&$('#shul').dataset.hands===String(my)?$('#shul svg').style.cssText:'';
  const bk=o.back?o.back():'';/* behind a painting the plain colour is a wall, and gets no grain */
  easel(W,H,W/2,(o.bg?`<rect x="${-3*W}" y="${-3*H}" width="${7*W}" height="${7*H}" fill="${o.bg}"${/<image[^>]*\swidth="(?:[6-9]\d\d|\d{4})/.test(bk)?' data-ng="1"':''}/>`:'')+bk+spot(0)
   +T.map(q=>`<g class="tp hnd${up===q.k?' up':''}" data-g="${q.k}" tabindex="0" role="button" aria-label="${q.name}"${up===q.k?' aria-pressed="true"':''}>${q.art||''}${hit(q.x,q.y,q.w,q.h)}${q.dot===0||up?'':dot(q.x+q.w/2,q.y+q.h/2)}</g>`).join('')+spot(1)+(o.front?o.front():''));
  $('#shul').dataset.hands=my;const sv=$('#shul svg'),[bx,by,bw,bh]=o.box||[0,0,W,H];if(was)sv.style.cssText=was;
  const b=o.bar&&o.bar(),pn=$('#panel');if(b){pn.innerHTML=`<button class="btn" data-hb>${b[0]}</button>`;on('[data-hb]',()=>{if(!ui.busy){A.tick();b[1](ui)}})}else pn.innerHTML='';pn.classList.remove('no','tall');document.body.className='pan sh';
  /* the picture doesn't jump when the words above it change */
  shulFit=()=>{const c=$('#cap').getBoundingClientRect(),t0=$('#cap').innerText&&c.height?c.bottom+6:62,ph=pn.innerHTML?pn.offsetHeight+(parseFloat(getComputedStyle(pn).bottom)||88)+6:90;top=Math.max(top,Math.min(t0,vh*.34));low=Math.max(low,ph);
   /* full: a painting that covers the whole screen, with the middle of the box in the middle of it */
   if(o.full){const s=Math.max(vh/H,vw/W),x=Math.min(0,Math.max(vw-W*s,vw/2-(bx+bw/2)*s));sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${x}px;top:${(vh-H*s)/2}px;overflow:visible`;return}
   const a=Math.max(top,t0),z=vh-low,thin=kept9&&vw<vh&&pn.innerHTML&&z-a<vh*.3/* a long bracha: the picture keeps its size, and its lower part goes behind the words */,s=thin?kept9:Math.max(.1,Math.min(vw/bw,(z-a)/bh,2.2));if(!thin)kept9=s;sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${vw/2-(bx+bw/2)*s}px;top:${thin?a-by*s:(a+z)/2-(by+bh/2)*s}px;overflow:visible`};shulFit();$('#clk').textContent=clock();
  const pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());
  T.forEach(q=>{const e=sv.querySelector(`.hnd[data-g="${q.k}"]`);let s0=null,mv=0,gh=null;const back=()=>{if(gh)gh.remove();gh=null;e.style.opacity=''};e.onkeydown=v=>{if(v.key==='Enter'||v.key===' ')tap(q)};e.onclick=()=>{if(!mv)tap(q);mv=0};
   if(!o.drop||q.still)return;e.style.cursor='grab';e.style.touchAction='none';
   e.onpointerdown=v=>{if(ui.busy)return;s0=pt(v);mv=0;try{e.setPointerCapture(v.pointerId)}catch(x){}};
   e.onpointermove=v=>{if(!s0)return;const p=pt(v),x=p.x-s0.x,y=p.y-s0.y;if(Math.hypot(x,y)>W/70)mv=1;if(mv){/* what moves is a copy on top: on a phone a drag dies if the thing itself is moved in the page */if(!gh){gh=e.cloneNode(true);gh.removeAttribute('data-g');gh.setAttribute('class','');gh.style.pointerEvents='none';sv.appendChild(gh);e.style.opacity=0}gh.setAttribute('transform',`translate(${x} ${y})`)}};
   e.onpointerup=e.onpointercancel=v=>{if(!s0)return;const a=s0,p=pt(v);s0=null;if(!mv)return;setTimeout(()=>mv=0,0);if(v.type!=='pointerup')return back();
    const X=q.x+q.w/2+p.x-a.x,Y=q.y+q.h/2+p.y-a.y,inn=([x,y,w,h],m)=>[[X,Y],[p.x,p.y]].some(([i,j])=>i>x-m&&i<x+w+m&&j>y-m&&j<y+h+m),P1=Object.entries(spots(q.k)),g=P1.find(([,r])=>inn(r,0))||P1.find(([,r])=>inn(r,W/20));
    if(!g||!put(q.k,g[0]))if(!end)draw()}});
  Object.keys(P).forEach(k=>{const e=sv.querySelector(`.tp:not(.hnd)[data-g="${k}"]`);if(e){e.onclick=()=>up&&!ui.busy&&put(up,k);e.onkeydown=v=>v.key==='Enter'&&e.onclick()}})}
 cap(o.say||'',o.sub||'');draw();if(o.start)o.start(ui)}))}
