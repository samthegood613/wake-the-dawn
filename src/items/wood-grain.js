/* ===== WOOD GRAIN: every table, board and floor drawn in one plain brown gets the grain of Painter's wood, and keeps its own colour =====
   edges() in game.js calls this whenever a scene is put up. What counts: a rect, or a path that begins M..H.., at least 600 wide and 24 high, in a brown that isn't see-through.
   data-ng="1" on a shape leaves it plain (earth, sand, a wall). The grain is tools/prep_grain.py */
const woody=c=>{if(!/^#[0-9a-f]{6}$/i.test(c||''))return 0;const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m,s=d/(1-Math.abs(2*l-1)||1);
 if(!d||M!==r)return 0;const h=60*((g-b)/d);return h>=14&&h<=40&&s>.27&&l>.2&&l<.69};
/* a room of ours, with its floor carried on below it (tools/prep_floors.py), behind whatever stands there */
const FLOORS=['living','living_n','kit','kit_n','home2','bed','bed_n','bed_m1','bed_m2','bath','bath_n','street','street_dusk','cst_road','yz_side','sukday','chup','out','hall','ezdoor','noadoor','ez_lunch','ml_many','pond','park','hs_wait','hs_nurs','sv_side','stp_n','stp_d','ruth','yich','shul_ds','bp_fire'];
function floorOn(sv){const m=floorOn.m||(floorOn.m=new Map(FLOORS.map(k=>[IMG[k],k])));sv.querySelectorAll('image').forEach(e=>{const k=m.get(e.getAttribute('href'));if(!k||e.dataset.fl||+e.getAttribute('width')<600/* a small picture of the place */||e.closest('defs,clipPath,mask,pattern,svg svg,[clip-path]'))return;
  /* a painting that is folded: upwards it stays as it is, and downwards the ground takes its place */
  const g=(e.parentNode.getAttribute('transform')||'').match(/matrix\(1 0 0 -1 0 ([\d.]+)\)|^(?:translate\(\S+ (\S+)\) )?scale\(1 -1\)$/);if(g){if(+(g[1]||g[2]||0)>400)e.remove();return}
  const a=n=>+e.getAttribute(n)||0,w=a('width'),f='fl_'+k,h=w*META[f][1]/META[f][0];e.dataset.fl=1;
  /* a long room whose ceiling stops inside a tall phone: the ceiling goes on, and so does the cord of the lamp */
  if((k==='ez_lunch'||k==='ml_many')&&!a('y')){const c=e.cloneNode(false);c.dataset.fl=1;const g9=document.createElementNS('http://www.w3.org/2000/svg','g');g9.setAttribute('transform','matrix(1 0 0 -1 0 1)');g9.setAttribute('pointer-events','none');g9.append(c);e.before(g9)}
  sv.dataset.flo=1;e.insertAdjacentHTML('afterend',`<image href="${IMG[f]}" x="${a('x')}" y="${a('y')+a('height')-1}" width="${w}" height="${h}" preserveAspectRatio="none" pointer-events="none"/>`)})}
function grainOn(sv){floorOn(sv);
 if(!$('#grain7')){document.body.insertAdjacentHTML('beforeend',`<svg id="grain7" width="0" height="0" aria-hidden="true" style="position:absolute"><defs><pattern id="wood7g" width="800" height="400" patternUnits="userSpaceOnUse"><image href="${IMG.grain}" width="800" height="400"/></pattern></defs></svg>`)}
 sv.querySelectorAll('rect[fill],path[fill]').forEach(e=>{
  if(!woody(e.getAttribute('fill'))||e.hasAttribute('opacity')||e.hasAttribute('fill-opacity')||e.dataset.ng||e.closest('.tp,defs,clipPath,mask,pattern,[opacity]'))return;
  let w=0,h=0;if(e.tagName==='rect'){w=+e.getAttribute('width');h=+e.getAttribute('height')}else{const q=/^M(-?[\d.]+)[ ,](-?[\d.]+) ?(?:H(-?[\d.]+)|h([\d.]+)) ?(?:V(-?[\d.]+)|v(-?[\d.]+)|L ?-?[\d.]+[ ,](-?[\d.]+))/.exec(e.getAttribute('d')||'');if(q){w=q[4]||q[3]-q[1];h=Math.abs(q[6]||(q[5]||q[7])-q[2])}}
  if(w<600||h<24)return;
  const c=e.cloneNode(false);c.removeAttribute('id');c.setAttribute('fill','url(#wood7g)');c.setAttribute('stroke','none');c.setAttribute('pointer-events','none');c.dataset.gr=1;e.after(c)})}
