/* ===== ART: everything here is drawn in code and can be swapped for a painted image, room by room ===== */
const W=3733,H=800,ROOMS={bed:[0,800],bath:[800,533],living:[1333,1200],kit:[2533,1200]};
const lg=(id,a,b,h)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const r=(x,y,w,h,f,rx=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const el=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const ln=(d,s,w,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const G=(t,s,o='')=>`<g transform="${t}" ${o}>${s}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
let seed=7;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;

const DRAWN={
 bird:p('M12 34C12 22 26 18 34 24L46 16 42 28C46 40 34 48 24 46 16 44 12 40 12 34Z','#6d7f5c')+p('M46 16L58 18 45 22Z','#3d3a35')+el(40,22,1.8,1.8,'#111')+p('M18 34C24 30 32 32 34 38 28 44 20 42 18 34Z','#94a67c')+ln('M26 46V54M32 45V54','#a5583a',2.5),
 eyes:p('M6 30C16 14 44 14 54 30 44 44 16 44 6 30Z','#fff')+el(30,29,10,10,'#4b7bd0')+el(30,29,5,5,'#14203f')+el(33,26,2,2,'#fff')+ln('M6 30C16 14 44 14 54 30','#3a2417',3.5)+ln('M14 16L11 10M24 11L23 5M36 11L37 5M46 16L49 10','#3a2417',2.5)};
const drops='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" fill="#3f97de"><path d="M10 6c6 7 6 13 0 13s-6-6 0-13zM50 4c6 7 6 13 0 13s-6-6 0-13zM6 32c6 7 6 13 0 13s-6-6 0-13zM54 32c6 7 6 13 0 13s-6-6 0-13z"/></svg>');
/* small pictures: painted wherever a painting exists */
const pc=(k,w,s=56)=>{if(DRAWN[k])return `<svg class="pc" viewBox="0 0 60 60" width="${s}" height="${s}" aria-hidden="true">${DRAWN[k]}</svg>`;
 const m={sit:[w+(w==='m'?'sit':'sit'),'150%','45% 8%'],stand:[w+'_pstand','auto 96%','50% 50%'],walk:[w+'_pa1','auto 96%','50% 50%'],floor:[w+'_pstand','190%','50% 100%'],face:[w+'_pstand','190%','50% 0%'],clothes:[w+'_stand'+(F().out||''),'auto 96%','50% 50%'],head:[w==='m'?'o_kippah':'o_scarf','contain','50% 50%'],shoes:[w==='w'?'o_flats':'o_shoes','auto 92%','50% 50%']}[k]||['o_'+k,'86%','50% 50%'];
 return `<span class="pc" style="width:${s}px;height:${s}px;background:${k==='face'?`url('${drops}') center/contain no-repeat,`:''}url('${IMG[m[0]]}') ${m[2]}/${m[1]} no-repeat #ffefd0"></span>`};
