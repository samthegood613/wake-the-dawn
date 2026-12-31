/* ===== A HAIRCUT ON LAG BAOMER. Sam: "you arrive looking dishevelled and overgrown and leave like a movie star" =====
   Ashkenazim don't cut their hair in these weeks until the morning of the thirty-third (Peninei Halacha, Zemanim 3:6), so this is the morning after the fire.
   My face is in the mirror. The overgrown picture lies over the new one, and my finger cuts it away */
const HAIR={m:{s:[['1','Loose on top, short at the sides'],['2','Short all over'],['3','A proper side parting']],pts:[[70,70],[105,40],[150,50],[55,105],[75,150],[215,90],[300,110],[315,165],[300,215],[285,255],[150,320],[190,310]],d:'I can see my own face again.'},
 w:{s:[['1','A low ponytail'],['2','A soft bun'],['3','Half up, half down']],pts:[[60,130],[55,200],[70,250],[60,310],[40,370],[290,170],[330,220],[310,290],[345,340],[350,400],[260,330],[280,100]],d:'It feels lighter already.'}};
async function haircut(next,gone){const W=S.who==='w',H=HAIR[S.who],p='h'+S.who,[fw,fh]=META[p+0],k=.92,X=312,Y=668-fh*k,who=W?'Zanele':'Riaan',
  at=(n,x='')=>`<image href="${IMG[p+n]}" x="${X}" y="${Y}" width="${fw*k}" height="${fh*k}" ${x}/>`,
  shop=(inner,z=[496,520,640])=>{view('hshop',496,`<clipPath id="hmr"><rect x="280" y="264" width="430" height="404" rx="26"/></clipPath><g clip-path="url(#hmr)">${inner}</g><g id="hfl"></g>`);lookAt(...z)};
 await next(()=>{S.t=570;shop(at(0))});if(gone())return;
 await under(`“There’s somebody in there,” says ${who}, looking at my hair.`,'',[['ok','I haven’t cut it since before Pesach',1]]);if(gone())return;
 await under('“And today you can?”','“It’s the morning of Lag BaOmer. For us, the sad weeks are over.”',[['ok','Sit back in the chair',1]]);if(gone())return;
 const s=await under('“So what shall we do?”','',H.s.map(q=>[q[0],`<span class="hop"><img src="${IMG[p+q[0]]}" alt="">${q[1]}</span>`]));if(gone())return;
 /* no blade: Sam's book 0.3, and Vayikra 19:27 */
 if(!W){let q,c='“And your beard? Shall I use a blade?”',x='',o=[['blade','Yes, please'],['why','What does the Torah say?'],['sc','Not a blade. Scissors, please']];
  while((q=await under(c,x,o))!=='sc'){if(gone())return;const y=q==='why';if(!y)A.no();c=y?'<span class="he" style="display:block;text-align:center;font-size:24px;margin-bottom:4px">וְלֹא תַשְׁחִית אֵת פְּאַת זְקָנֶךָ</span>“Don’t destroy the edge of your beard.”':'The Torah asks me not to use a blade on my beard.';x=y?'Vayikra 19:27':'';o=o.filter(z=>z[0]!==q)}if(gone())return;
  await under('“Scissors it is,” says Riaan.','',[['ok','Pick up the scissors',1]]);if(gone())return}
 await kept(()=>new Promise(f=>{
  shop(`<mask id="hk1" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="1350"><rect width="900" height="1350" fill="#fff"/><g class="hkc" stroke="#000"></g></mask><mask id="hk2" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="1350"><g class="hkc" stroke="#fff"></g></mask>${at(s,'mask="url(#hk2)"')}${at(0,'mask="url(#hk1)"')}`,[496,500,560]);
  const sv=$('#shul svg'),T=H.pts.map(q=>[X+q[0]*k,Y+q[1]*k,0]);let last=null,far=0,end=false;sv.style.touchAction='none';
  const pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return[q.x,q.y]},
   snip=()=>{A.noise(5200,.05,.13);A.noise(3600,.04,.1,.07)},
   lock=(x,y)=>$('#hfl').insertAdjacentHTML('beforeend',`<path class="hlk" style="--r:${(Math.random()*300-150)|0}deg;--x:${(Math.random()*80-40)|0}px" d="M${x} ${y}q16 8 10 24t8 24" fill="none" stroke="#4a3120" stroke-width="7" stroke-linecap="round"/>`),
   done=()=>{if(end)return;end=true;sv.onpointerdown=sv.onpointermove=null;setTimeout(()=>{if(!gone()){shop(at(s)+'<rect class="hsh" x="180" y="240" width="110" height="460" fill="#fff" opacity=".5"/>',[496,500,600]);A.good(5)}f()},350)},
   cut=(a,b)=>{$$('#shul .hkc').forEach(g=>g.insertAdjacentHTML('beforeend',`<path d="M${a[0]} ${a[1]}L${b[0]+.1} ${b[1]}" stroke-width="86" stroke-linecap="round"/>`));T.forEach(q=>{if(!q[2]&&Math.hypot(q[0]-b[0],q[1]-b[1])<62)q[2]=1});if(T.filter(q=>q[2]).length>=T.length-1)done()};
  sv.onpointerdown=e=>{last=pt(e);cut(last,last);snip();lock(...last)};
  sv.onpointermove=e=>{if(!last||!e.buttons)return;const q=pt(e),d=Math.hypot(q[0]-last[0],q[1]-last[1]);if(d<9)return;cut(last,q);far+=d;if(far>75){far=0;snip();lock(...q)}last=q};
  sv.onpointerup=sv.onpointercancel=()=>{last=null};
  under(`${who} lets me hold the scissors.`,'Cut the hair in the mirror.',[['fin',W?'Let her finish it':'Let him finish it']]).then(()=>{if(!end&&!gone())done()})}));if(gone())return;
 await under(`“There you are,” says ${who}.`,H.d,[['ok','Send Noa a picture',1]]);if(gone())return;
 A.buzz();await under(W?'Noa: “Wow! Are you off to a film premiere?”':'Noa: “Who is this handsome man, and where is Daniel?”','',[['ok','Out into the sunshine',1]])}
