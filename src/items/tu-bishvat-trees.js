/* ===== TU BISHVAT: the year of the trees, the siddur, the order of the fruit and the dates =====
   Sam, 1 January 2027: "Tu Bishvat - the game of the year is a good idea but too simple. The tachunan is also good but very text based I wonder if there's a better way.
   Yes to the fruit obviously it's on your list to paint properly. Make it that 50% of the time I find a worm in the date and then... (what do I do, throw it out or take another?)"
   "Add my favourite saying to the order of the fruit. To remember it, remember that Our Dad Got Free Parking. Show a little picture of a dad so happy because he got free parking."
   Both: the date with the worm goes in the bin, and I take another and look at that one in the same way.
   Peninei Halacha, read in the Hebrew. What fixes a fruit's year is when it formed (chanitah): when it passes from unripe to something that could be eaten if it had to be. Before Tu Bishvat it
   belongs to the year before, after it to the new one (Kashrut 8:5, in the body and for tithes: one year's fruit isn't given for another's). A young tree (Kashrut 2:4, in the Land of Israel): if it
   has taken root thirty days before Rosh Hashanah, those days count as its first year. Then two more years, and until Tu Bishvat: what forms before that is orlah. What forms from then to the
   next Tu Bishvat is the fourth year's, and after that it's ordinary. 2:1: orlah isn't eaten or used. 2:10: today the fourth year's fruit is redeemed on a coin, and then eaten.
   Dates: Kashrut 23:13 and its note 19, opened and looked at against a light. 23:5: three insects in one packet mean all of it is checked; each of these is opened anyway.
   The order: Berakhot 9:10. */
const ink8='stroke="#3a2417" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',
 blob8=(l,f)=>`<g fill="${f}">${l.map(([a,b,k])=>`<ellipse cx="${a}" cy="${b}" rx="${k*1.1}" ry="${k}"/>`).join('')}</g>`,
 /* a leaf of Painter's fig (tools/prep_painter_jan1b.py). Its stalk is at the bottom */
 leaf8=(x,y,a,z=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${pic('fs_leaf',-50,-41,100,75)}</g>`,
 mid8=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t)),
 /* a basket with its name on it, w wide */
 basket8=(x,t,w=340,y=770)=>{const h=w/2,z=w/340;return`<ellipse cx="${x}" cy="${y+135}" rx="${h+18}" ry="18" fill="#3a2417" opacity=".25"/><path d="M${x-h} ${y}H${x+h}L${x+h*.81} ${y+120}Q${x} ${y+142} ${x-h*.81} ${y+120}Z" fill="#c99358" ${ink8}/><path d="M${x-h*.94} ${y+38}H${x+h*.94}M${x-h*.88} ${y+78}H${x+h*.88}M${x-h*.59} ${y+4}l${14*z} 124M${x-h*.2} ${y+4}l6 130M${x+h*.2} ${y+4}l-6 130M${x+h*.59} ${y+4}l${-14*z} 124" stroke="#8a5a30" stroke-width="4" fill="none"/><rect x="${x-h*.8}" y="${y+42}" width="${h*1.6}" height="60" rx="12" fill="#fdf7e8" ${ink8}/><text x="${x}" y="${y+84}" text-anchor="middle" font-size="36" font-weight="700" fill="#33261a">${t}</text>`},
 /* one fig, hanging from (x,y). g: 0 nothing, up to .3 a hard bud, 1 full grown. ripe: 0 green, 1 ripe. rib: my ribbon */
 figOn=(x,y,g,ripe=0,rib=0)=>{if(g<=0)return'';const h=g<.5?24+g*40:mid8(66,112,(g-.5)*2),bud=g<.5;return`<path d="M${x} ${y-8}v14" stroke="#5c4326" stroke-width="7" stroke-linecap="round"/>${bud?`<ellipse cx="${x}" cy="${y+h*.45}" rx="${h*.4}" ry="${h*.46}" fill="#8d7a4a" stroke="#3a2f14" stroke-width="4"/><path d="M${x-h*.2} ${y+h*.35}q${h*.2} ${-h*.2} ${h*.4} 0" fill="none" stroke="#d8c894" stroke-width="4" stroke-linecap="round"/>`
   :pic('fu_green',x-h*.42,y-2,h*.84,h*1.02)}${ripe>0?`<g opacity="${Math.min(1,ripe)}">${pic('fu_fig',x-h*.34,y-h*.05,h*.68,h*1.07)}</g>`:''}${rib?ribbon8(x,y+4):''}`},
 ribbon8=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})" stroke="#5c1019" stroke-width="3" stroke-linejoin="round"><path d="M-3 4L-20 40L-8 36L-2 46L3 6zM3 4L20 40L8 36L2 46z" fill="#c8313f"/><path d="M0 0Q-34 -26 -36 2Q-32 22 0 4zM0 0Q34 -26 36 2Q32 22 0 4z" fill="#e0485a"/><ellipse cy="2" rx="8" ry="8" fill="#a8202f"/></g>`,
 /* the strip of time, which I slide under the pointer. L: [from, to, words]; marks: [where, words] */
 strip8=(t,L,marks,U)=>{const X=v=>450+(v-t)*U;return`<rect x="-2000" y="716" width="5000" height="150" fill="#3a2417"/><rect x="-2000" y="724" width="5000" height="134" fill="#f5e6c4"/>${L.map(([a,b,n],i)=>`<rect x="${X(a)}" y="724" width="${X(b)-X(a)}" height="134" fill="${i%2?'#ead3a0':'#f9eed3'}"/>${[...Array(Math.round((b-a)*4)+1)].map((_,j)=>`<path d="M${X(a)+j*U/4} 858v-${j%4?14:30}" stroke="#8a6a3c" stroke-width="4"/>`).join('')}<text x="${(X(a)+X(b))/2}" y="804" text-anchor="middle" font-size="50" font-weight="700" fill="#33261a">${n}</text>`).join('')}${marks.map(([a,n])=>`<path d="M${X(a)} 724V858" stroke="#b4303c" stroke-width="12"/><rect x="${X(a)-112}" y="664" width="224" height="58" rx="12" fill="#b4303c" ${ink8}/><text x="${X(a)}" y="705" text-anchor="middle" font-size="36" font-weight="700" fill="#fff">${n}</text>`).join('')}
   <path d="M450 742l-26 -40h52z" fill="#fff" ${ink8}/><path d="M450 742V858" stroke="#3a2417" stroke-width="5"/><g fill="none" stroke="#3a2417" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55"><path d="M60 770l-26 22l26 22M840 770l26 22l-26 22"/></g>`},
 fit8=(W,H,[bx,by,bw,bh])=>{shulFit=()=>{const c=$('#cap').getBoundingClientRect(),a=$('#cap').innerText&&c.height?c.bottom+6:62,z=vh-90,s=Math.min(vw/bw,(z-a)/bh,2.2);$('#shul svg').style.cssText=`width:${W*s}px;height:${H*s}px;left:${vw/2-(bx+bw/2)*s}px;top:${(a+z)/2-(by+bh/2)*s}px;overflow:visible`};Z=[0];shulFit()},
 /* I slide the strip until time reaches the next stop. A tap, or an arrow key, moves it one step */
 slide8=o=>kept(()=>new Promise(res=>{const my=run,U=o.U||250;let t=o.from,end=0,busy=0;cap(o.say||'',o.sub||'');$('#panel').innerHTML='';
  easel(900,940,450,`<g id="yr8">${o.draw(t)}</g><g id="st8">${strip8(t,o.L,o.marks,U)}</g>`+TP('strip',0,664,900,210,o.name));document.body.className='pan sh';fit8(900,940,BOX8);
  const e=$('#shul .tp[data-g=strip]'),sv=$('#shul svg');e.querySelector('circle').remove();e.style.touchAction='none';e.style.cursor='grab';
  const pt=v=>new DOMPoint(v.clientX,v.clientY).matrixTransform(sv.getScreenCTM().inverse()).x,
   set=v=>{if(end||my!==run)return;const was=Math.floor(t*4);t=Math.max(o.from,Math.min(o.to,v));put('yr8',o.draw(t));put('st8',strip8(t,o.L,o.marks,U));if(Math.floor(t*4)!==was)A.tick();if(t>=o.to){end=1;A.cloth();wait(rewinding()?0:450).then(()=>res('ok'))}},
   step=async d=>{if(busy||end)return;busy=1;const a=t,b=t+d*(o.step||.5);for(let i=1;i<=12&&my===run&&!end;i++){set(a+(b-a)*i/12);await wait(28)}busy=0};
  let x0=null,t0=0,mv=0;e.onpointerdown=v=>{if(busy)return;x0=pt(v);t0=t;mv=0;try{e.setPointerCapture(v.pointerId)}catch(x){}};
  e.onpointermove=v=>{if(x0==null)return;const d=pt(v)-x0;if(Math.abs(d)>14)mv=1;if(mv)set(t0-d/U)};e.onpointerup=e.onpointercancel=()=>{x0=null};
  e.onclick=()=>{if(!mv)step(1);mv=0};e.onkeydown=v=>{if(['ArrowRight','Enter',' '].includes(v.key)){v.preventDefault();step(1)}if(v.key==='ArrowLeft')step(-1)}})),
 BOX8=[12,8,876,900],
 /* the grove, and a tree with n branches. lv: how far its leaves are out. Winter is green underfoot and has rain in it, summer is dry */
 grove8=(wet)=>`<rect x="-2000" y="-2000" width="5000" height="2640" fill="#cfe4ee"/><rect x="-2000" y="-2000" width="5000" height="2640" fill="#93a8b5" opacity="${(wet*.55).toFixed(2)}"/><path d="M-2000 520Q-900 420 -300 520T450 490T1400 500T3000 470V3000H-2000z" fill="#9db27a"/><path d="M-2000 560Q-200 470 450 545T3000 520V3000H-2000z" fill="#b9a26a" ${ink8}/><path d="M-2000 560Q-200 470 450 545T3000 520V3000H-2000z" fill="#7fa04c" opacity="${(wet*.9).toFixed(2)}"/>${stones8(960,'#a89468','#7c6a34')}`,
 rain8=(wet,t)=>wet>.15?`<g stroke="#5d7f95" stroke-width="4" stroke-linecap="round" opacity="${(wet*.6).toFixed(2)}">${[...Array(34)].map((_,i)=>{const x=(i*137)%1000-50,y=((i*211+t*900)%760)-60;return`<path d="M${x} ${y}l-9 34"/>`}).join('')}</g>`:'';

/* ---- a page past Tachanun: the siddur is in my hands, and I turn it ---- */
const pages8=[['תַּחֲנוּן','וַיֹּאמֶר דָּוִד אֶל גָּד','רַחוּם וְחַנּוּן'],['תַּחֲנוּן','שׁוֹמֵר יִשְׂרָאֵל','וַאֲנַחְנוּ לֹא נֵדַע'],['אַשְׁרֵי','אַשְׁרֵי יוֹשְׁבֵי בֵיתֶךָ','עוֹד יְהַלְלוּךָ סֶּלָה']],
 turnPast=()=>{let p=0;const lines=(x,y,n)=>[...Array(n)].map((_,i)=>`<path d="M${x+(i===n-1?90:0)} ${y+i*34}H${x+270}" stroke="#6b5a48" stroke-width="5" opacity=".45" stroke-dasharray="${46+i*7} 12 ${70-i*4} 12"/>`).join(''),
  side=(x,h,a,n)=>(h?`<text x="${x+135}" y="176" text-anchor="middle" font-size="54" font-weight="700" fill="#7a2430" direction="rtl">${h}</text>`:'')+`<text x="${x+135}" y="${h?244:190}" text-anchor="middle" font-size="35" font-weight="700" fill="#2a1c22" direction="rtl">${a}</text>`+lines(x,h?280:230,n);
  return byHand({W:800,H:700,box:[20,40,760,600],bg:'#7a4f2e',back:()=>`${[...Array(26)].map((_,i)=>`<path d="M-1200 ${-900+i*120}H2000" stroke="#5c3a20" stroke-width="5" opacity=".6"/>`).join('')}<path d="M60 96Q230 60 400 100Q570 60 740 96V596Q570 560 400 600Q230 560 60 596z" transform="translate(10 16)" fill="#2a180a" opacity=".4"/><path d="M44 84H756V610H44z" fill="#5b2230" ${ink8}/><path d="M60 92Q230 62 400 100Q570 62 740 92V588Q570 560 400 598Q230 560 60 588z" fill="#fbf4e2" ${ink8}/><path d="M400 100V598" stroke="#3a2417" stroke-width="4"/>${[0,1,2].slice(p).map(i=>`<path d="M${66+i*7} 584Q230 ${556-i*5} 396 ${592-i*5}" fill="none" stroke="#c9b48a" stroke-width="3"/>`).join('')}${side(438,pages8[p][0],pages8[p][1],8)}`,
   say:'The siddur is open at Tachanun. I turn to what comes next.',
   things:()=>[{k:'page',x:62,y:90,w:330,h:500,dot:0,name:p<2?'The page. Turn it':'The page after',art:side(92,'',pages8[p][2],9)+(p<2?`<path d="M62 588L62 510Q100 530 132 574z" fill="#e6d6ae" ${ink8}/>`:'')},
     {k:'words',x:404,y:120,w:330,h:470,still:1,dot:0,name:p<2?'The words of Tachanun':'Ashrei',tap:ui=>{if(p<2){helped('tub');return ui.say('Tachanun isn’t said today. I turn past it.','',1)}A.good(2);ui.done('ashrei')}}],
   places:()=>({over:[408,90,330,500,'Turned over']}),
   drop:(_,to,ui)=>{if(p>1){ui.say('Ashrei is on this page.');return false}p++;A.page();ui.say(p<2?'This is Tachanun too.':'Ashrei. This is where I carry on.');return true}})};

/* ---- the fig tree: I slide the months, watch which figs have formed by Tu Bishvat, and pick them in the summer ---- */
const MON8=['Kislev','Tevet','Shevat','Adar','Nisan','Iyar','Sivan','Tamuz'].map((n,i)=>[i,i+1,n]),
 /* where it hangs, when its bud comes, and when it has formed (Tu Bishvat is 2.5) */
 FIGS8={a:[178,196,-.2,.9],b:[652,92,.5,1.7],c:[420,318,1.1,2.3],d:[300,92,1.7,2.9],e:[748,262,2.1,3.3],f:[150,372,2.9,4],g:[572,236,3.5,4.6],h:[470,96,4.2,5.3]},
 isOld=k=>FIGS8[k][3]<2.5,
 figTree8=(t,rib='',gone8='')=>{const lv=mid8(0,1,(t-2.7)/1.6),wet=mid8(1,0,(t-2.6)/1.8),K=Object.entries(FIGS8);
  /* Painter's tree. Its bare branches follow his, and end where a fig hangs. His leaves come out over them */
  return grove8(wet)+`<ellipse cx="450" cy="698" rx="120" ry="14" fill="#3a2417" opacity=".3"/><g transform="translate(88 4) scale(.587)" fill="none" stroke-linecap="round" stroke-linejoin="round">${[['#4a2f17',12],['#c0915a',0]].map(([c,o])=>`<g stroke="${c}">`
    +[[62,'M600 880Q575 790 480 715M622 880Q650 790 735 700'],[38,'M585 850Q540 720 540 600M480 715Q400 660 372 590M735 700Q800 620 838 556'],[26,'M540 610Q530 500 572 430Q600 385 655 345M372 590Q350 540 305 526M838 556Q880 532 970 522M372 590Q350 480 318 432'],
      [15,'M305 526Q190 540 106 615M318 432Q240 340 153 318M655 345Q625 270 651 149M655 345Q800 320 825 387M690 335Q800 200 961 142M880 532Q920 400 1124 432M572 430Q440 330 361 142M541 540Q556 520 566 528M470 705Q430 690 380 694M700 800Q735 780 770 782M775 675Q850 665 900 730']].map(([w,d])=>`<path stroke-width="${w+o}" d="${d}"/>`).join('')+'</g>').join('')}</g>${pic('ft_trunk',377.4,497,124.4,202.5)}`+
   (lv>0?`<g opacity="${Math.min(1,lv*1.4).toFixed(2)}">${pic('ft_tree',88,4,736,736)}</g>`:'')+
   K.map(([k,[x,y,s,f]])=>gone8.includes(k)?'':figOn(x,y,t<s?0:t<f?mid8(.02,.38,(t-s)/(f-s)):mid8(.5,1,(t-f)/Math.max(.6,6.6-f)),(t-5.9)/1.1,rib.includes(k))).join('')+rain8(wet,t)},
 figYear=async gone=>{const TB=[[2.5,'Tu Bishvat']],cover='<rect x="-2000" y="716" width="5000" height="150" fill="#8a6a3c" opacity="0"/>';
  await slide8({from:.1,to:2.5,L:MON8,marks:TB,name:'The months. Slide them along',draw:t=>figTree8(t),say:'I think of a fig tree in the Land of Israel. I slide the months along, and watch each bud.',sub:'A fig’s year is the one it forms in: when it’s no longer a hard bud, and could be eaten if it had to be.'});if(gone())return;
  /* two ribbons, and three figs that have formed */
  const spool=(x)=>`<ellipse cx="${x}" cy="842" rx="62" ry="12" fill="#3a2417" opacity=".3"/>${ribbon8(x,786,1.6)}`;let rib='';
  rib=await byHand({W:900,H:940,box:BOX8,bg:'#7fa04c',back:()=>figTree8(2.5,rib)+`<rect x="300" y="664" width="300" height="58" rx="12" fill="#b4303c" ${ink8}/><text x="450" y="705" text-anchor="middle" font-size="36" font-weight="700" fill="#fff">Tu Bishvat</text>`,
   say:'It’s Tu Bishvat, the new year for trees. I have two ribbons, to mark figs that have formed already.',sub:'Any more than two, I’ll have to remember.',
   things:()=>[0,1].slice(rib.length).map(i=>({k:'rib'+i,x:[250,530][i],y:735,w:120,h:120,name:'A ribbon',dot:0,art:spool([310,590][i])})),
   places:()=>Object.fromEntries(Object.entries(FIGS8).filter(([k,f])=>f[2]<2.5&&!rib.includes(k)).map(([k,[x,y]],i)=>['on_'+k,[x-58,y-28,116,130,isOld(k)?'A green fig':'A hard bud']])),
   drop:(_,to,ui)=>{const k=to.slice(3);if(!isOld(k)){helped('tub');ui.say('This one’s still a hard bud. It hasn’t formed yet.','',1);return false}rib+=k;A.cloth();if(rib.length>1){ui.busy=1;wait(rewinding()?0:900).then(()=>ui.done(rib))}else ui.say('That one had formed before Tu Bishvat.');return true}});if(gone())return;
  await slide8({from:2.5,to:7.4,step:1,L:MON8,marks:TB,name:'The months. Slide them along',draw:t=>figTree8(t,rib),say:'I slide on to the summer.'});if(gone())return;
  const got={};
  await byHand({W:900,H:940,box:BOX8,bg:'#b9a26a',back:()=>{const g=Object.keys(got),row=to=>{const l=g.filter(k=>got[k]===to);return l.map((k,i)=>pic('fu_fig',(to==='old'?225:675)+(i-(l.length-1)/2)*58-32,694,64,101)+(rib.includes(k)?ribbon8((to==='old'?225:675)+(i-(l.length-1)/2)*58,700,.7):'')).join('')};return figTree8(7.4,rib,Object.keys(FIGS8).join(''))+row('old')+row('new')+basket8(225,'Old year')+basket8(675,'New year')},
   say:'Now they’re all ripe, and look the same. I pick each one into the basket of its own year.',sub:'The old year ended at Tu Bishvat.',
   things:()=>Object.entries(FIGS8).filter(([k])=>!got[k]).map(([k,[x,y]],i)=>({k,x:x-56,y:y-20,w:112,h:138,dot:0,name:rib.includes(k)?'A ripe fig with a ribbon':'A ripe fig',art:figOn(x,y,1,1,rib.includes(k))})),
   places:()=>({old:[45,680,360,230,'The old year'],new:[495,680,360,230,'The new year']}),
   drop:(k,to,ui)=>{if(to!==(isOld(k)?'old':'new')){helped('tub');ui.say(isOld(k)?'This one had formed before Tu Bishvat. The day I pick it doesn’t move it to the new year.':FIGS8[k][2]<2.5?'This was only a hard bud at Tu Bishvat. It formed afterwards, in the new year.':'This one wasn’t there yet at Tu Bishvat. It belongs to the new year.','',1);return false}
    got[k]=to;A.good(1+Object.keys(got).length%4);const n=8-Object.keys(got).length;n?ui.say(n===1?'And the last one.':'','' ):ui.say('One tree, and fruit from two years. In the Land, tithes are given from each year’s fruit by itself.','Peninei Halacha, Kashrut 8:5');return true},
   bar:()=>Object.keys(got).length>7?['Plant a young tree',ui=>ui.done('ok')]:null})};

/* ---- a young tree: the years of its fruit ---- */
const YRS8=[[0,1,'Year 1'],[1,2,'Year 2'],[2,3,'Year 3'],[3,4,'Year 4'],[4,5,'Year 5']],
 /* when I come to it, where it belongs, and why */
 ORL8=[[1.85,'orl','Year two. It’s orlah, and nobody eats it.'],[2.85,'orl','Year three. It’s still orlah, and nobody eats it.'],[3.27,'orl','It formed before Tu Bishvat, so it still goes with year three. It’s orlah.'],[3.85,'rev','It formed after Tu Bishvat in year four. It’s redeemed on a coin, and then eaten.'],[4.85,'eat','Year four ended at Tu Bishvat. From now on its fruit is eaten like any other.']],
 young8=(t,fig,grown)=>{const H=mid8(230,560,(t-.7)/3.4),y=650,z=H/560,w=((t%1)+1)%1,wet=w<.45?mid8(0,1,w/.12)*mid8(1,0,(w-.3)/.15):0,lv=w<.08?1-w/.08:w<.42?0:mid8(0,1,(w-.42)/.2),P=(a,b)=>[450+a*z,y-b*z],br=[[-190,400],[-90,490],[20,540],[130,470],[200,370],[-120,330],[120,340]];
  return grove8(wet)+`<ellipse cx="450" cy="${y}" rx="${80+70*z}" ry="22" fill="#6b4526" ${ink8}/>`+[['#4a2f17',1],['#c0915a',0]].map(([c,o])=>`<g fill="none" stroke="${c}" stroke-linecap="round"><path d="M450 ${y}Q${P(-14,140)} ${P(0,260)}" stroke-width="${40*z+(o?10:0)}"/>${br.map(([a,b])=>`<path d="M${P(0,220)}Q${P(a*.3,b*.8)} ${P(a,b)}" stroke-width="${17*z+(o?9:0)}"/>`).join('')}</g>`).join('')+
   (lv>0?br.concat([[-40,420],[70,420],[0,330],[-170,350],[170,420]]).map(([a,b],i)=>{const[x,q]=P(a,b);return leaf8(x,q,i*47-90,lv*(1+z*.9),i%3?'#7fa94b':'#93bd5c')}).join(''):'')+(fig?'<path d="M450 300V330" stroke="#5c4326" stroke-width="8"/>'+figOn(...P(20,300),fig,0):'')+rain8(wet,t)},
 youngTree=async gone=>{const M=[3.37,4.37].map(a=>[a,'Tu Bishvat']),put8=[],at8={orl:155,rev:450,eat:745},spot=i=>{const t=ORL8[i][0],z=mid8(230,560,(t-.7)/3.4)/560;return[450+20*z,650-300*z]};
  for(let i=0;i<ORL8.length;i++){const[t,ok,why]=ORL8[i];
   await slide8({from:i?ORL8[i-1][0]:.7,to:t,L:YRS8,marks:M,U:330,name:'The years. Slide them along',draw:v=>young8(v,v>t-.2?mid8(.05,.75,(v-t+.2)/.2):0),say:i?'':'I plant a young fig tree in Sivan. That summer already counts as its first year.',sub:i?'':'Peninei Halacha, Kashrut 2:4, for the Land of Israel'});if(gone())return;
   await byHand({W:900,H:940,box:BOX8,bg:'#b9a26a',back:()=>{const held=to=>{const l=put8.filter(q=>q===to);return l.map((_,j)=>figOn(at8[to]+(j-(l.length-1)/2)*66,702,.75)).join('')};return young8(t,0)+`<path d="M130 650V560" stroke="#3a2417" stroke-width="18"/><path d="M130 650V560" stroke="#a5764a" stroke-width="10"/><rect x="40" y="500" width="180" height="74" rx="10" fill="#f5e6c4" ${ink8}/><text x="130" y="552" text-anchor="middle" font-size="44" font-weight="700" fill="#33261a">Year ${i+2-(i>2)}</text>`+held('orl')+held('rev')+held('eat')+basket8(155,'Not eaten',274)+basket8(450,'A coin first',274)+`<g transform="translate(560 752)"><ellipse cy="4" rx="27" ry="27" fill="#3a2417" opacity=".3"/><circle r="26" fill="#d9b04a" ${ink8}/><circle r="17" fill="none" stroke="#8a6a1c" stroke-width="3"/></g>`+basket8(745,'Eaten',274)},
    say:['The fruit of its first three years is orlah, and isn’t eaten. Which basket is this for?','A fig in the next summer.','This one has formed in the winter of year four, before Tu Bishvat.','Year four, and this one formed after Tu Bishvat.','Year five, after Tu Bishvat.'][i],sub:i?'':'After that, up to the next Tu Bishvat, its fruit is redeemed on a coin first.',
    things:()=>put8.length>i?[]:[{k:'fig',x:spot(i)[0]-62,y:spot(i)[1]-24,w:124,h:150,name:'The fig',dot:0,art:figOn(...spot(i),.75)}],
    places:()=>({orl:[14,690,284,225,'Not eaten'],rev:[308,690,284,225,'Redeemed on a coin first'],eat:[602,690,284,225,'Eaten']}),
    drop:(_,to,ui)=>{if(to!==ok){helped('tub');ui.say(why,'',1);return false}put8.push(to);A.good(1+i%4);ui.busy=1;ui.say(why);wait(rewinding()?0:1700).then(()=>ui.done('y'));return true}});if(gone())return;
   if(put8.length<=i)put8.push(ok)}};

/* ---- Our Dad Got Free Parking ---- */
/* the small picture is Painter's */
const dadArt=(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*.8}" viewBox="0 134 760 608">${pic('dad_park',0,0,760,760)}</svg>`,
 SAY8=[['olives','Our','Olives'],['dates','Dad','Dates'],['grapes','Got','Grapes'],['figs','Free','Figs'],['pom','Parking','Pomegranates']],
 five8=(k,x,y,w)=>k==='pom'?`<g transform="translate(${x-w/2} ${y-w/2}) scale(${w/60})">${fruitPic('fu_pom')}</g>`:fruitAt(k,x,y,w),
 dadOrder=async gone=>{
  await byHand({W:800,H:700,box:[20,20,760,660],bg:'#b98552',back:()=>cloth8(660),say:'Noa: “This is how I remember which fruit comes first: Our Dad Got Free Parking.”',sub:'“Olives, dates, grapes, figs, pomegranates.”',
   things:()=>[{k:'dad',x:40,y:40,w:720,h:590,dot:0,still:1,name:'Noa’s picture: a dad who is delighted with his parking space',art:`<rect x="48" y="54" width="720" height="590" rx="10" fill="#3a2417" opacity=".3"/><rect x="40" y="44" width="720" height="586" rx="10" fill="#fdf8ea" ${ink8}/><rect x="62" y="66" width="676" height="541" fill="#fff"/>${dadArt(62,66,676)}<rect x="62" y="66" width="676" height="541" fill="none" ${ink8}/>`,tap:ui=>{A.page();ui.done('ok')}}]});if(gone())return;
  /* the five, in any order, on to the words of the saying */
  const got=[],L={grapes:0,pom:1,olives:2,figs:3,dates:4},X=i=>100+i*175;
  await byHand({W:900,H:900,box:[10,10,880,880],bg:'#b98552',back:()=>cloth8(860)+`<rect x="290" y="24" width="330" height="270" rx="8" fill="#3a2417" opacity=".3"/><rect x="284" y="16" width="330" height="270" rx="8" fill="#fdf8ea" ${ink8}/>${dadArt(296,28,306)}`+SAY8.map(([k,w],i)=>`<ellipse cx="${X(i)}" cy="470" rx="82" ry="30" fill="#3a2417" opacity=".3"/><ellipse cx="${X(i)}" cy="460" rx="82" ry="32" fill="#f4efe4" stroke="#4a5a7a" stroke-width="5"/><text x="${X(i)}" y="548" text-anchor="middle" font-size="40" font-weight="700" fill="#fff8e6">${w}</text>${got.includes(k)?five8(k,X(i),408,136):''}`).join('')+`<path d="M-2000 590H3000" stroke="#8a5a30" stroke-width="6"/>`,
   say:'I put a fruit on each word.',
   things:()=>SAY8.filter(([k])=>!got.includes(k)).map(([k,w,n])=>({k,x:X(L[k])-78,y:630,w:156,h:190,dot:0,name:n,art:`<ellipse cx="${X(L[k])}" cy="798" rx="70" ry="12" fill="#3a2417" opacity=".3"/>${five8(k,X(L[k]),724,150)}`})),
   places:()=>Object.fromEntries(SAY8.map(([k,w,n],i)=>['w'+i,[X(i)-86,330,172,240,w]])),
   drop:(k,to,ui)=>{const i=+to[1],[r,w,n]=SAY8[i];if(r!==k){if(got.includes(r)){ui.say(`${n} are there already.`);return false}helped('tub');ui.say(`${w} is for ${n.toLowerCase()}.`,'',1);return false}got.push(k);A.good(got.length);if(got.length>4)ui.say('The bracha goes on the first of these that I have.','Peninei Halacha, Berakhot 9:10');else ui.say('');return true},
   bar:()=>got.length>4?['Choose my first fruit',ui=>ui.done('ok')]:null})};

/* ---- the dates: I open each one and hold it up to the light. Half of them have a worm, and never more than two one after the other ---- */
const openDate=(x,y,z,lit,bad)=>`<g transform="translate(${x} ${y}) scale(${z})"><g${lit?' style="filter:brightness(1.2) saturate(1.15)"':''}>${pic(bad?'dt_worm':'dt_open',-145,-84,290,168)}</g></g>`,
 checkDates=()=>{let st=0,worms=0,row=0,bad=0,n=0;const next=()=>{bad=row<2&&Math.random()<.5?1:0;row=bad?row+1:0};
  return byHand({W:800,H:900,box:[14,14,772,860],bg:'#e6d3b0',back:()=>`<rect x="-2000" y="480" width="5000" height="3000" fill="#b98552"/><path d="M-2000 480H3000" ${ink8}/>${cloth8(868)}<rect x="176" y="24" width="448" height="420" rx="10" fill="#a8743c" ${ink8}/><rect x="204" y="52" width="392" height="364" fill="#fff6d2" ${ink8}/><circle cx="400" cy="200" r="150" fill="#ffe58c" opacity=".8"/><circle cx="400" cy="200" r="92" fill="#fffbe6"/><path d="M204 340Q300 300 400 334T596 320V416H204z" fill="#b9cf93"/>${st>1?'':`<path d="M400 52V416M204 173H596M204 294H596" stroke="#a8743c" stroke-width="12"/>`}<rect x="156" y="436" width="488" height="24" rx="6" fill="#c08a52" ${ink8}/>
     <ellipse cx="180" cy="752" rx="150" ry="52" fill="#3a2417" opacity=".3"/><ellipse cx="180" cy="742" rx="150" ry="54" fill="#f4efe4" stroke="#4a5a7a" stroke-width="5"/><ellipse cx="180" cy="742" rx="118" ry="38" fill="none" stroke="#7d93b8" stroke-width="3"/><text x="180" y="842" text-anchor="middle" font-size="36" font-weight="700" fill="#33261a">My plate</text>
     <ellipse cx="640" cy="776" rx="104" ry="18" fill="#3a2417" opacity=".3"/><ellipse cx="640" cy="636" rx="100" ry="24" fill="#3f4a46" ${ink8}/>${worms?[...Array(worms)].map((_,i)=>openDate(604+i*62,642,.3,0,1)).join(''):''}<path d="M540 636Q640 684 740 636L722 768Q640 796 558 768z" fill="#7f9488" ${ink8}/><path d="M572 672l10 92M640 682v98M708 672l-10 92" stroke="#5d7268" stroke-width="5"/><text x="640" y="842" text-anchor="middle" font-size="36" font-weight="700" fill="#33261a">The bin</text>`,
   say:'I open a date before I eat it, and hold it up to the light.',sub:'Peninei Halacha, Kashrut 23:13',
   things:()=>st===0?[{k:'date',x:300,y:490,w:200,h:170,still:1,dot:0,name:n?'Another date':'The dates',art:`<ellipse cx="400" cy="646" rx="92" ry="15" fill="#3a2417" opacity=".3"/><ellipse cx="400" cy="626" rx="104" ry="30" fill="#dfe9ee" stroke="#4a5a7a" stroke-width="5"/>${pic('fu_dates',320,510,160,160*META.fu_dates[1]/META.fu_dates[0])}`,tap:ui=>{n++;next();st=1;A.noise(1800,.1,.12,0,.8);ui.say('It’s open. Now the light.');ui.draw()}}]
     :st===1?[{k:'half',x:300,y:484,w:200,h:180,dot:0,name:'The open date',art:openDate(400,574,.68,0,0)}]:st===2?[{k:'lit',x:225,y:72,w:350,h:330,dot:0,name:bad?'The date against the light. There’s a worm in it':'The date against the light. There’s only a stone in it',art:openDate(400,236,1.26,1,bad)}]:[{k:'ok',x:60,y:670,w:240,h:120,still:1,dot:0,name:'The date on my plate',art:openDate(180,718,.5,0,0),tap:()=>{}}],
   places:k=>({...(k==='half'?{light:[190,30,420,410,'Up to the light']}:{}),me:[24,660,312,200,'My plate'],bin:[520,596,250,260,'The bin']}),
   drop:(k,to,ui)=>{if(to==='light'){st=2;A.cloth();ui.say(bad?'There’s something next to where the stone was.':'The light comes through it.');return true}
    if(k==='half'){helped('tub');ui.say('I haven’t held this one up to the light yet.','',1);return false}
    if(to==='me'){if(bad){helped('tub');ui.say('There’s a worm in this one. I don’t eat it.','',1);return false}st=3;ui.busy=1;A.good(3);ui.say('Just a stone. This one is fine to eat.');ui.draw();wait(rewinding()?0:1300).then(()=>ui.done('n'+worms));return true}
    if(!bad){helped('tub');ui.say('I looked, and there’s only a stone in this one. It’s fine to eat.','',1);return false}
    worms++;st=0;ui.say('That one goes in the bin. I take another, and look at it in the same way.');return true}})};
