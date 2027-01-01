/* ===== THE CHANUKAH SHOW: a little jug of oil =====
   Sam: "Chanukah we can maybe have the same kind of show as purim telling the story." The stage and the puppets are in television.js, and the first script
   is ChatGPT's (team/designs/chanukah-show.md). What I do in it: pull the cord, send the soldiers off one by one, look for the jug that is still sealed,
   choose when to light, and light the Menorah.
   The story is the one in Al Hanissim (Siddur Ashkenaz, on Sefaria): the many into the hands of the few, the lights in the courtyards, and eight days to thank
   and praise. The jug is Shabbat 21b, as Rabbi Melamed quotes it (Peninei Halacha, Zemanim 11:1): the Greeks had defiled all the oil, and one jug still had the
   Kohen Gadol's seal. It held enough for one day, and burned for eight. Matityahu, Yehudah and the king's decrees: Zemanim 11:3.
   Al Hanissim thanks Hashem for the victory and for the oil: 11:5 */
SAY.chnis={plain:1,n:'Al Hanissim, for Chanukah',he:'על הניסים',en:'In the Amidah and in bentshing',ph:[
 ['בִּימֵי מַתִּתְיָהוּ בֶּן יוֹחָנָן כֹּהֵן גָּדוֹל חַשְׁמוֹנַאי וּבָנָיו','Bimei Matityahu ben Yochanan kohen gadol, Chashmonai uvanav','In the days of Matityahu, son of Yochanan, the Kohen Gadol, the Chashmonai, and his sons …'],
 ['מָסַרְתָּ גִבּוֹרִים בְּיַד חַלָּשִׁים, וְרַבִּים בְּיַד מְעַטִּים','masarta giborim beyad chalashim, verabim beyad me’atim','You gave the strong into the hands of the weak, and the many into the hands of the few …'],
 ['וְהִדְלִיקוּ נֵרוֹת בְּחַצְרוֹת קָדְשֶׁךָ','vehidliku nerot bechatzrot kodshecha','They lit lights in Your holy courtyards,'],
 ['וְקָבְעוּ שְׁמוֹנַת יְמֵי חֲנֻכָּה אֵלּוּ, לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל','vekav’u shemonat yemei Chanukah elu, lehodot ulehallel leshimcha hagadol','and they set these eight days of Chanukah, to thank and praise Your great name.']]};
PAGES.chnis=[1,1,1,1];
async function jugShow(gone){let q;
 Object.assign(PUPPET,{...Object.fromEntries([2,3,4,5].map(i=>['yeh'+i,['One of his sons',...PUPPET.yeh.slice(1)]])),sol2:PUPPET.sol,sol3:PUPPET.sol,jug1:['A jug','pp_jug',290,.633],jug2:['A jug','pp_jug',290,.633],jug3:['A jug','pp_jug',290,.633],jug4:['A jug','pp_jug',290,.633]});
 theatre();const ends=()=>{if(gone())return 1;const e=$('#shul #tps');if(e)e.remove()},
  tps=(L,w=150)=>$('#shul #thr').insertAdjacentHTML('beforeend',`<g id="tps">${L.map(([k,x])=>TP(k,x-w/2,600,w,350,PUPPET[k][0])).join('')}</g>`),
  /* a seal that has been broken: the cloth with two halves of red wax. Drawn over the painted one until Painter's jug comes */
  broke=k=>{const[w,h]=META.pp_jug,H=tall(k),W=H*w/h,z=H/100;$(`#shul .pp[data-p=${k}] .bob`).insertAdjacentHTML('beforeend',`<g transform="translate(0 ${H*.189}) scale(${z})"><circle r="6" fill="#e6c795"/><path d="M-7 3q7 2 14 -1" stroke="#a5764a" stroke-width=".8" fill="none"/>${[['-3.4 -.6','-16','M0 -5A5 5 0 0 0 0 5L-1.600 2.400L1 .4L-1.400 -2Z'],['3.800 1.800','22','M0 -5A5 5 0 0 1 0 5L-.6 2.400L1.800 .4L-.4 -2Z']].map(([t,r,d])=>`<path transform="translate(${t}) rotate(${r})" d="${d}" fill="#b5303a" stroke="#5a2018" stroke-width=".8" stroke-linejoin="round"/>`).join('')}</g>`)};
 $('#cord').innerHTML=`<g class="crd1"><path d="M756 470V716" stroke="#d9a441" stroke-width="7"/><path d="M742 716h28l8 60h-44z" fill="#d9a441" stroke="#5a3a24" stroke-width="3"/></g>`+TP('cord',690,600,140,200,'The curtain cord');
 cast([['greek',300],['sol',590,1]]);await pickOne('“A Little Jug of Oil.”','Pull the cord.',[]);if(gone())return;$('#cord').innerHTML='';curtain(true);await wait(1100);if(gone())return;
 await tapPuppet('greek',300,'A Greek king rules over the Land of Israel.','Tap the king.',gone);if(gone())return;await okay('He orders the Jews to stop keeping the Torah.');if(gone())return;
 /* his five sons. Painter's Yehudah stands for his brothers too, in cloaks of other colours */
 cast([['yeh5',735,1],['yeh4',655,1],['yeh3',575,1],['yeh2',495,1],['yeh',415,1],['mat',230]]);['hue-rotate(28deg)','saturate(.45)','sepia(.55) brightness(1.1)','brightness(.84) hue-rotate(-20deg)'].forEach((f,i)=>$(`#shul .pp[data-p=yeh${i+2}] .bob`).style.filter=f);await tapPuppet('mat',230,'In a small town there lives a Kohen called Matityahu.','Tap Matityahu.',gone);if(gone())return;await okay('He won’t obey the king. His five sons stand with him.');if(gone())return;
 /* the many into the hands of the few */
 {const L=[['sol',430],['sol2',565],['sol3',700]];cast([['yeh',220],...L.map(([k,x])=>[k,x,1])]);let c='His son Yehudah leads a small army against a very big one.',s='Tap the soldiers.';
  while(L.length){tps(L,128);q=await pickOne(c,s,[]);if(ends())return;const i=L.findIndex(z=>z[0]===q);if(i<0)continue;L.splice(i,1);wobble('yeh');wobble(q,'cross');await wait(350);if(gone())return;move(q,1120);A.good(3-L.length);c=L.length===1?'One is left.':'The king’s army is running.';s=''}
  await wait(500);if(gone())return;await okay('The few win against the many.');if(gone())return}
 /* one jug out of four */
 $('#shul #card').innerHTML=card(2);/* the end of the month, so no moon */
 {const at=[210,370,530,690],right=1+Math.random()*4|0,L=at.map((x,i)=>['jug'+(i+1),x]);cast(L);L.forEach(([k])=>k!=='jug'+right&&broke(k));
  let c='They come back to the Temple, and need oil for the Menorah. The Greeks have spoiled it.',s='One jug still has the Kohen Gadol’s seal, unbroken. Tap it.';
  for(;;){tps(L,146);q=await pickOne(c,s,[]);if(ends())return;if(q==='jug'+right)break;A.no();helped('chan');wrongCap();wobble(q);c='That seal is broken, so the Greeks may have touched the oil.';s='I look for the one that’s still sealed.'}
  wobble(q);A.good(4);cast([['yeh',270],['jug',590]])}
 /* light it, or wait? I tap the Menorah, or the olive tree that new oil would come from. The tree is drawn, like a paper puppet */
 cast([['yeh',180],['men',430]]);$('#shul #thr').insertAdjacentHTML('beforeend',`<g id="olv" transform="translate(690 905)" stroke="#3a2417" stroke-width="4" stroke-linejoin="round"><path d="M-14 0q10 -60 -4 -110q-20 -30 -34 -44l12 -8q20 18 32 32q4 -24 24 -44l12 10q-22 30 -18 66q0 50 12 98z" fill="#8a6a4a"/><path d="M-84 -150q-20 -44 24 -62q4 -44 54 -38q40 -26 62 16q46 8 30 54q16 40 -30 46q-30 26 -62 4q-50 24 -78 -20z" fill="#8d9f6a"/>${[[-50,-180],[-20,-214],[14,-168],[44,-206],[52,-160],[-8,-142]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="11" fill="#4a5a34" stroke-width="2.500"/>`).join('')}</g>`);
 $('#shul #thr').insertAdjacentHTML('beforeend',`<g id="tps">${TP('now',330,600,200,350,'The Menorah')}${TP('wait',595,620,190,320,'The olive tree')}</g>`);
 q=await pickOne('It’s still sealed. But there’s only enough for one day.','Do they light the Menorah today, or wait for new oil from the olive tree?',[]);if(ends())return;{const e=$('#shul #olv');if(e)e.remove()}
 cast([['yeh',230],['men',560]]);A.good(5);await okay(q==='now'?'Yes. They light what they have.':'It would be safer to wait. But they light what they have, today.');if(gone())return;
 /* eight days go by. I tap the Menorah, and each day leaves its light above the arches */
 $('#shul #card').insertAdjacentHTML('beforeend','<g id="days"></g>');await tapPuppet('men',560,'Will it still be burning tomorrow?','Tap the Menorah.',gone);if(gone())return;
 for(let i=0;i<8;i++){$('#shul #days').insertAdjacentHTML('beforeend',`<g class="day8"><circle cx="${240+i*60}" cy="556" r="30" fill="#ffd977" opacity=".35"/><circle cx="${240+i*60}" cy="556" r="13" fill="#fff0b8" stroke="#5a3a24" stroke-width="3"/></g>`);A.tone([262,294,330,349,392,440,494,523][i],.5,.07,0,'triangle');await wait(430);if(gone())return}
 await okay('It burns for eight days.','Shabbat 21b');if(gone())return;await okay('The next year, they made these days a time to praise and thank Hashem.','We do it with Hallel and Al Hanissim, on all eight days. Peninei Halacha, Zemanim 11:5','Say Al Hanissim');if(gone())return;
 cap('');await sayIt('chnis');if(gone())return;
 curtain(false);await wait(900);if(gone())return;await okay('It will be dark soon.','','Switch it off');if(gone())return;A.tick();S.tv=1}
