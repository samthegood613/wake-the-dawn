/* ===== A NEWER VERSION =====
   A tester, 1 January 2027, still met the old car "sometimes": a phone keeps a page that was left open, and shows it for days.
   When the opening page is on screen, the game asks its own address when it was last changed, and nothing else. If that is later than the copy I have, a button loads it.
   Nothing is sent about me or my game. From a file on a computer, or with no connection, nothing happens */
const MADE=(()=>{const d=new Date(document.lastModified);return isNaN(d)?0:+d})();
const madeOn=()=>MADE&&location.protocol.startsWith('http')?new Date(MADE).toLocaleString('en-GB',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
let newerAt=0;
async function newer(){if(!location.protocol.startsWith('http')||!MADE||!$('#title').classList.contains('on')||$('#tonewer')||Date.now()-newerAt<60000)return;newerAt=Date.now();
 try{const r=await fetch(location.pathname,{method:'HEAD',cache:'no-store'}),t=+new Date(r.headers.get('last-modified')||0);
  if(r.ok&&t>MADE+60000&&!$('#tonewer')){$('#title .ver').innerHTML='<button id="tonewer" style="min-height:44px;padding:0 10px;color:#ffc75e;text-decoration:underline;text-underline-offset:4px">Load the newer version</button>';$('#tonewer').onclick=()=>location.reload()}}catch(e){}}
newer();addEventListener('visibilitychange',()=>{if(!document.hidden)newer()});addEventListener('pageshow',newer);setInterval(newer,600000);
