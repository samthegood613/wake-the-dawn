/* carrying something across a painted scene. The thing is #hold inside #shul, and the places it can go are the usual TP() places.
   Letting go over a place is the same as tapping it, so pickOne() and until() work as they always do */
function carryIt(){const g=$('#shul #hold');if(!g)return;const sv=g.ownerSVGElement;let from=null,m=1;g.style.touchAction='none';
 const back=()=>{g.style.transition='transform .25s ease-out';g.style.transform=''};
 g.onpointerdown=e=>{from=[e.clientX,e.clientY];m=sv.getScreenCTM().a;g.setPointerCapture(e.pointerId);g.classList.add('held');g.style.transition='';A.tick()};
 g.onpointermove=e=>{if(from)g.style.transform=`translate(${(e.clientX-from[0])/m}px,${(e.clientY-from[1])/m}px)`};
 g.onpointerup=e=>{if(!from)return;const far=Math.hypot(e.clientX-from[0],e.clientY-from[1]);from=null;
  if(g.dataset.pull){if(far<8||far>26){const t=$('#shul .tp[data-g=pull]');if(t)t.onclick()}else back();return}
  /* the nearest place, if I let go on it or just beside it */
  const p=$$('#shul .tp').map(t=>{const r=t.getBoundingClientRect();return[Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom)),t]}).sort((a,b)=>a[0]-b[0])[0];
  back();if(p&&p[0]<22&&far>12)p[1].onclick()};
 g.onpointercancel=()=>{from=null;back()}}
/* in a painted scene too, a tap that just misses is meant for the nearest place */
$('#shul').addEventListener('click',e=>{if(e.target.closest('.tp,.hold'))return;const t=nearTap(e.clientX,e.clientY,'#shul .tp');if(t&&t.onclick)t.onclick()});
