/* ===== ALONG THE ROOMS: a wide strip that I drag to walk along, and tap the things in it =====
   Friday's home and the shul on Shavuot each have a strip of their own. This is the same way of moving for any other chapter: my home in the evening, the shop.
   const v=await stroll({
     W:2400,H:800,at:600,        the strip's size, and where I stand first
     back:()=>svg,               the rooms
     things:()=>[{k,x,y,w,h,name,art,dot}],   what I can tap. dot:0 for one without a white spot
     tray:()=>[{k,name,svg,box}],   optional: what I have with me, in a row under the picture. I tap one to hold it, and then tap the thing in the room
     tap:(k,held,ui)=>…,         what happens
     say,sub,                    the first words
     bar:()=>['That’s enough',ui=>…]})   optional
   ui.say(words,source,wrong)  ui.draw()  ui.done(value)  ui.wait(ms)  ui.busy  ui.hold(k or null)  ui.go(x) */
function stroll(o){return kept(()=>new Promise(res=>{const my=run,W=o.W,H=o.H||800;let end=0,x=o.at==null?W/2:o.at,l=0,s=1,held=null,sv;
 const move=v=>{l=W*s<vw?(vw-W*s)/2:Math.min(0,Math.max(vw-W*s,v));sv.style.left=l+'px';x=(vw/2-l)/s},
  ui={busy:0,say:(c,q='',no)=>{if(end||my!==run)return;if(no){A.no();wrongCap()}cap(c,q)},done:v=>{if(end)return;end=1;res(v==null?'done':v)},draw:()=>{if(!end&&my===run)draw()},wait:ms=>wait(rewinding()?0:ms),hold:k=>{held=k},
   go:to=>{if(end)return;sv.style.transition='left .55s ease-in-out';move(vw/2-to*s);setTimeout(()=>{if(sv.isConnected)sv.style.transition=''},600)}},
  hit=q=>{if(ui.busy||end)return;o.tap(q,held,ui)};
 function draw(){const T=(o.things?o.things():[]).filter(Boolean),R=o.tray?o.tray():[],b=o.bar&&o.bar();
  easel(W,H,x,o.back()+T.map(q=>`<g class="tp" data-g="${q.k}" tabindex="0" role="button" aria-label="${q.name}">${q.art||''}<rect x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" fill="#0000"/>${q.dot===0?'':dot7(q.x+q.w/2,q.y+q.h/2)}</g>`).join('')+(o.front?o.front():''));
  const pn=$('#panel');pn.classList.remove('no','tall');document.body.className='pan sh';
  pn.innerHTML=(R.length?`<div class="tr10">${R.map(q=>`<button data-tr="${q.k}" aria-label="${q.name}"${held===q.k?' aria-pressed="true"':''}><svg viewBox="${q.box||'0 0 100 100'}" aria-hidden="true">${q.svg}</svg></button>`).join('')}</div>`:'')+(b?`<button class="btn" data-hb>${b[0]}</button>`:'');
  on('[data-tr]',e=>{if(ui.busy)return;const k=e.dataset.tr;A.tick();held=held===k?null:k;$$('#panel [data-tr]').forEach(z=>z.dataset.tr===held?z.setAttribute('aria-pressed','true'):z.removeAttribute('aria-pressed'));if(o.pick&&held)o.pick(held,ui)});
  on('[data-hb]',()=>{if(!ui.busy){A.tick();b[1](ui)}});
  sv=$('#shul svg');shulFit=()=>{if(!sv.isConnected)return;const p=pn.innerHTML?pn.getBoundingClientRect().top:vh-90;s=Math.max((p+14)/H,vw/(o.see||1500));const y=x;sv.style.cssText=`width:${W*s}px;height:${H*s}px;top:0;touch-action:none;overflow:visible`;move(vw/2-y*s)};shulFit();$('#clk').textContent=clock();
  let x0=null,l0=0,mv=0,v0=0,tm=0;
  sv.onpointerdown=e=>{x0=e.clientX;l0=l;mv=0;v0=0;tm=e.timeStamp;sv.style.transition=''};
  sv.onpointermove=e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>8)mv=1;if(!mv)return;const was=l;move(l0+d);v0=(l-was)/Math.max(8,e.timeStamp-tm);tm=e.timeStamp};
  sv.onpointerup=sv.onpointercancel=()=>{if(x0==null)return;x0=null;if(mv&&Math.abs(v0)>.25){sv.style.transition='left .4s ease-out';move(l+v0*170)}};
  sv.addEventListener('click',e=>{if(mv){e.stopPropagation();mv=0}},true);
  sv.querySelectorAll('.tp').forEach(e=>{e.onclick=()=>hit(e.dataset.g);e.onkeydown=z=>z.key==='Enter'&&hit(e.dataset.g)})}
 cap(o.say||'',o.sub||'');draw();if(o.start)o.start(ui)}))}
document.head.insertAdjacentHTML('beforeend','<style>.tr10{display:flex;gap:8px;justify-content:center;margin:0 0 8px}.tr10 button{flex:1;max-width:84px;height:68px;padding:4px;border-radius:16px;background:#fff6e2;border:3px solid #0000}.tr10 svg{width:100%;height:100%;display:block}.tr10 button[aria-pressed]{border-color:var(--gold);background:#fff}</style>');
