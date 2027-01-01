/* ===== RUB AND PULL: what a finger does that isn't picking up and putting down =====
   byHand() is for lifting a thing and putting it somewhere. This is for working on one thing: chopping, mashing, squeezing, tearing, twisting, wiping, brushing, pouring.
   const v=await rubIt({
     W:600,H:480,box,bg,          as in byHand
     draw:()=>svg,                the picture, drawn again after every step
     zones:()=>[{k,x,y,w,h,name,per:60,step:(ui,p)=>…}],   where my finger works. per: how far it goes for one step. One tap is one step too
                                  tap:ui=>…   instead of step: a thing beside it that I only tap
                                  hold:(ui,ms)=>…   instead of step: called over and over while I hold it
     tool:(x,y)=>svg,             optional: what is in my hand. It follows my finger, and rests at at:[x,y] until then
     say,sub,bar                  as in byHand
   });
   ui.say(words,source,wrong)  ui.at(x,y) puts the tool there  ui.draw()  ui.done(value)  ui.wait(ms)  ui.busy
   It is remembered as one answer, like byHand, so keep the value a short string.
   The places my finger works in aren't drawn again while it is down: on a phone a drag dies when the thing under it is replaced */
function rubIt(o){return kept(()=>new Promise(res=>{const my=run,W=o.W,H=o.H;let end=0,down=null,mv=0,far=0,last=null,tm=0,sig='',top=0,low=0,at=o.at||null,sv,held=0;
 const ui={busy:0,say:(c,s='',no)=>{if(end||my!==run)return;if(no){A.no();wrongCap();down=null;clearInterval(tm)}cap(c,s);requestAnimationFrame(()=>my===run&&!end&&shulFit&&shulFit())},done:v=>{if(end)return;end=1;clearInterval(tm);off();res(v==null?'done':v)},at:(x,y)=>{at=[x,y]},draw:()=>{if(!end&&my===run)paint()},wait:ms=>wait(rewinding()?0:ms)},
  Z1=()=>o.zones().filter(Boolean),
  pt=v=>{const p=new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse());return[p.x,p.y]},
  tool=()=>{const e=$('#shul #rbt');if(e)e.innerHTML=o.tool&&at?o.tool(...at):''},
  work=(z,p)=>{if(ui.busy||end)return;z.step(ui,p);if(!end)paint()},
  hitZ=()=>{const g=$('#shul #rbz');if(!g||down)return;const L=Z1(),s=L.map(z=>[z.k,z.x,z.y,z.w,z.h,z.name]).join();if(s===sig)return;sig=s;
   g.innerHTML=L.map(z=>`<g class="tp" data-g="${z.k}" tabindex="0" role="button" aria-label="${z.name}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="#0000"/>${z.dot?`<circle cx="${z.x+z.w/2}" cy="${z.y+z.h/2}" r="8" fill="#fff" stroke="#ffffff66" stroke-width="7" pointer-events="none"/>`:''}</g>`).join('');
   g.querySelectorAll('.tp').forEach(e=>{const k=e.dataset.g,now=()=>Z1().find(z=>z.k===k),go=p=>{const z=now();if(!z||ui.busy||end)return;if(z.tap){z.tap(ui);if(!end)paint()}else if(z.step){if(o.tool){at=p;tool()}work(z,p)}};e.style.touchAction='none';
    e.onclick=v=>{if(mv){mv=0;return}const z=now();go(v.detail?pt(v):z?[z.x+z.w/2,z.y+z.h/2]:[0,0])};
    e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();const z=now();if(z&&z.hold&&!v.repeat)z.hold(ui,400);else if(z)go([z.x+z.w/2,z.y+z.h/2])}};
    e.onpointerdown=v=>{const z=now();if(!z||ui.busy||end)return;down=k;mv=0;far=0;last=pt(v);if(z.hold){A.on();held=0;tm=setInterval(()=>{const q=now();if(my!==run||end||!q||!down)return clearInterval(tm);held+=50;q.hold(ui,50);if(!end)paint()},50)}}})},
  move=v=>{if(!down||end||my!==run)return;const p=pt(v),d=Math.hypot(p[0]-last[0],p[1]-last[1]);if(!mv&&d<W/70)return;mv=1;if(o.tool){at=p;tool()}far+=d;last=p;const z=Z1().find(q=>q.k===down);if(!z||!z.step)return;
   /* only what my finger does on the thing itself counts */
   if(p[0]<z.x-40||p[0]>z.x+z.w+40||p[1]<z.y-40||p[1]>z.y+z.h+40)return;if(far>=(z.per||60)){far=0;work(z,p)}},
  up=()=>{if(!down&&!tm)return;down=null;clearInterval(tm);tm=0;const z=mv;if(!end)hitZ();if(z)setTimeout(()=>mv=0,0)},
  off=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
 function paint(){if(my!==run)return off();$('#shul #rbp').innerHTML=o.draw();tool();hitZ();const b=o.bar&&o.bar(),pn=$('#panel'),h=b?`<button class="btn" data-hb>${b[0]}</button>`:'';if(pn.dataset.rb!==h||!!pn.innerHTML!==!!h){pn.dataset.rb=h;pn.innerHTML=h;pn.classList.remove('no','tall');if(b)on('[data-hb]',()=>{if(!ui.busy){A.tick();const q=o.bar();q&&q[1](ui)}})}shulFit&&shulFit()}
 easel(W,H,W/2,(o.bg?`<rect x="${-3*W}" y="${-3*H}" width="${7*W}" height="${7*H}" fill="${o.bg}"/>`:'')+'<g id="rbp"></g><g id="rbt" pointer-events="none"></g><g id="rbz"></g>');sv=$('#shul svg');$('#panel').innerHTML='';$('#panel').dataset.rb='';
 /* the picture doesn't jump when the words above it change */
 shulFit=()=>{if(!sv.isConnected)return;const pn=$('#panel'),c=$('#cap').getBoundingClientRect(),t0=$('#cap').innerText&&c.height?c.bottom+6:62,ph=pn.innerHTML?pn.offsetHeight+(parseFloat(getComputedStyle(pn).bottom)||88)+6:90,[bx,by,bw,bh]=o.box||[0,0,W,H];top=Math.max(top,Math.min(t0,vh*.34));low=Math.max(low,ph);
  const a=Math.max(top,t0),z=vh-low,s=Math.max(.1,Math.min(vw/bw,(z-a)/bh,2.2));sv.style.cssText=`width:${W*s}px;height:${H*s}px;left:${vw/2-(bx+bw/2)*s}px;top:${(a+z)/2-(by+bh/2)*s}px;overflow:visible;touch-action:none`};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 cap(o.say||'',o.sub||'');paint();$('#clk').textContent=clock();if(o.start)o.start(ui)}))}
