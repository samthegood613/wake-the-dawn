/* ===== THE TELEVISION =====
   A paper-puppet show at its own time of the year, and never on Shabbat or Yom Tov. The design is team/designs/television-and-shiurim.md.
   The set is painted into the living room (tools/prep39.py). A show is optional, and I have a hand in it: I open the curtain, tap the puppets, and choose once.
   First show: Esther goes to the king. Esther 2:17 and 2:20, 3:2 to 3:6, 4:11 to 4:16, 5:1 to 5:2 and 7:5 to 7:6, in our own plain words */
const PUPPET={est:['Esther','pp_est'],queen:['Esther','pp_queen'],mord:['Mordechai','pp_mord'],haman:['Haman','pp_haman'],king:['The king','pp_king'],throne:['The throne','pp_throne'],
 /* the Chanukah show. Then the height on the stage, and how much of it is above the stick */
 yeh:['Yehudah','pp_yeh',384,.838],mat:['Matityahu','pp_mat',384,.835],greek:['The king','pp_greek',380,.843],sol:['The soldier','pp_sol',380,.844],jug:['The little jug','pp_jug',212,.633],men:['The Menorah','pp_men',390,.793]},PH=372,FLOOR=958,
 tall=k=>PUPPET[k][2]||(k==='throne'?PH*.96:PH),topOf=k=>FLOOR-tall(k)*(PUPPET[k][3]||.862);
/* painted card behind the puppets: arches by day, or the palace courtyard in the evening */
const card=(night)=>{const a=(x,w,h)=>`<path d="M${x} 990V${960-h}a${w/2} ${w/2} 0 0 1 ${w} 0V990z" fill="${night?'#3f4b86':'#f6dfb2'}" stroke="#5a3a24" stroke-width="4"/>`;
 return `<rect x="20" y="400" width="860" height="600" fill="${night?'#7d86b8':'#eec98d'}"/><rect x="20" y="400" width="860" height="600" fill="url(#cdg)"/>${night===1?'<circle cx="560" cy="592" r="30" fill="#fdf3cf" stroke="#5a3a24" stroke-width="3"/>':''}${[[90,150,210],[300,130,250],[470,130,250],[660,150,210]].map(q=>a(...q)).join('')}<path d="M20 936H880V1000H20z" fill="${night?'#5b5f93':'#d9a35f'}" stroke="#5a3a24" stroke-width="4"/>`};
function theatre(night){const cu=(x,c)=>`<g class="cu ${c}"><rect x="${x}" y="440" width="380" height="540" fill="#b5303a"/>${[...Array(9)].map((_,i)=>`<rect x="${x+i*42}" y="440" width="17" height="540" fill="#8c1f2c" opacity=".55"/>`).join('')}<path d="M${c==='l'?x+380:x} 440v540" stroke="#d9a441" stroke-width="7"/></g>`;
 easel(900,1350,450,`<defs><radialGradient id="cdg" cx=".5" cy=".4" r=".75"><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#3a2417" stop-opacity=".4"/></radialGradient><radialGradient id="tvg"><stop offset="0" stop-color="#6a4a3a"/><stop offset="1" stop-color="#1b1220"/></radialGradient></defs><rect x="-900" y="-500" width="2700" height="2600" fill="url(#tvg)"/><g id="thr" transform="translate(0 ${innerHeight<640?105:0})"><g id="card">${card(night)}</g><clipPath id="stg"><rect x="-100" y="380" width="1100" height="640"/></clipPath><g clip-path="url(#stg)"><g id="pps"></g></g>${cu(70,'l')}${cu(450,'r')}${pic('theatre',-90,300,1080,1080*META.theatre[1]/META.theatre[0])}<g id="cord"></g></g>`)}
const curtain=open=>{A.cloth();$$('#shul .cu').forEach(e=>e.classList.toggle('open',open))};
/* puppets on the stage: [which, where, facing left] */
const cast=L=>{$('#shul #pps').innerHTML=L.map(([k,x,l])=>{const[w,h]=META[PUPPET[k][1]],H=tall(k),W=H*w/h;return `<g class="pp" data-p="${k}" style="transform:translate(${x}px,${topOf(k)}px)"><g class="bob"><g transform="${l?'scale(-1 1)':''}">${pic(PUPPET[k][1],-W/2,0,W,H)}</g></g></g>`}).join('')};
const move=(k,x,y=0)=>{const e=$(`#shul .pp[data-p=${k}]`);if(e)e.style.transform=`translate(${x}px,${topOf(k)+y}px)`};
const wobble=(k,c='sp')=>{const e=$(`#shul .pp[data-p=${k}] .bob`);if(!e)return;e.classList.remove('sp','cross');void e.getBoundingClientRect();e.classList.add(c);[0,.13,.26].forEach((t,i)=>A.tone(({haman:170,king:210,greek:200,sol:180,mord:260,mat:220,yeh:280}[k]||390)*[1,1.12,.94][i],.1,.05,t,'triangle'))};
/* wait for me to tap the right puppet. Another puppet only wobbles */
async function tapPuppet(k,x,c,s,gone){const wide=q=>{const[w,h]=META[PUPPET[q][1]];return Math.max(160,tall(q)*w/h+10)};const others=$$('#shul .pp').map(e=>e.dataset.p).filter(q=>q!==k&&q!=='throne');
 $('#shul #thr').insertAdjacentHTML('beforeend',`<g id="tps">${others.map(q=>{const m=+$(`#shul .pp[data-p=${q}]`).style.transform.match(/\((-?[\d.]+)/)[1];return TP(q,m-wide(q)/2,620,wide(q),340,PUPPET[q][0])}).join('')}${TP(k,x-wide(k)/2,620,wide(k),340,PUPPET[k][0])}</g>`);
 for(;;){const q=await pickOne(c,s,[]);if(gone())return;if(q===k)break;wobble(q)}$('#shul #tps').remove();wobble(k)}
async function estherShow(gone){let q;theatre();
 $('#cord').innerHTML=`<g class="crd1"><path d="M756 470V716" stroke="#d9a441" stroke-width="7"/><path d="M742 716h28l8 60h-44z" fill="#d9a441" stroke="#5a3a24" stroke-width="3"/></g>`+TP('cord',690,600,140,200,'The curtain cord');
 cast([['est',300],['throne',600,1]]);await pickOne('“Esther Goes to the King.”','Pull the cord.',[]);if(gone())return;$('#cord').innerHTML='';curtain(true);await wait(1100);if(gone())return;
 await tapPuppet('est',300,'The king is looking for a new queen.','Tap Esther.',gone);if(gone())return;cast([['queen',300],['throne',600,1]]);wobble('queen');A.good(4);
 await okay('He chooses Esther. She doesn’t tell anyone that she’s Jewish.');if(gone())return;
 cast([['haman',310],['mord',590,1]]);await tapPuppet('mord',590,'The king orders everyone at the gate to bow to Haman.','Tap Mordechai.',gone);if(gone())return;wobble('haman','cross');
 await okay('Mordechai won’t bow. Haman is so angry that he plans to destroy all the Jews.');if(gone())return;
 cast([['queen',300],['mord',590,1]]);wobble('mord');q=await pickOne('Mordechai sends word to Esther: “Who knows? Perhaps you became queen for a time like this.”','What should she do?',shuffle([['go','Go to the king'],['wait','Wait until he calls her']]));if(gone())return;
 wobble('queen');await okay(q==='go'?'It’s dangerous. Nobody may go in without being called, unless the king holds out his sceptre.':'He hasn’t called her for thirty days, and nobody may go in without being called. But the Jews can’t wait.');if(gone())return;
 await okay('Esther answers: “Gather all the Jews, and fast for me for three days. Then I’ll go to the king.”');if(gone())return;
 $('#shul #card').innerHTML=card(1);cast([['queen',215],['king',620,1]]);move('king',760);await tapPuppet('king',760,'On the third day she stands in the courtyard. Will he hold out his sceptre?','Tap the king.',gone);if(gone())return;
 move('king',590);await wait(700);if(gone())return;move('queen',335);A.good(5);await okay('He does, and Esther touches the tip of it.');if(gone())return;
 $('#shul #card').innerHTML=card();cast([['queen',250],['haman',450],['king',655,1]]);await tapPuppet('haman',450,'At her second dinner, the king asks, “Who has done this?”','Whom does Esther point to?',gone);if(gone())return;
 wobble('haman','cross');await wait(500);if(gone())return;move('haman',450,420);A.noise(300,.3,.2);await okay('“This wicked Haman!”');if(gone())return;
 curtain(false);await wait(900);if(gone())return;await okay('The Megillah tells the rest tonight.','','Switch it off');if(gone())return;A.tick();S.tv=1}
/* second show: a little jug of oil. The script is ChatGPT's (team/designs/chanukah-show.md). 1 Maccabees 1 to 4, and Shabbat 21b as Rabbi Melamed
   quotes it (Peninei Halacha, Zemanim 11:1): one jug sealed by the Kohen Gadol, enough for a day, and it burned for eight */
async function jugShow(gone){let q;theatre();const cord=async t=>{$('#cord').innerHTML=`<g class="crd1"><path d="M756 470V716" stroke="#d9a441" stroke-width="7"/><path d="M742 716h28l8 60h-44z" fill="#d9a441" stroke="#5a3a24" stroke-width="3"/></g>`+TP('cord',690,600,140,200,'The curtain cord');await pickOne(t,'Pull the cord.',[]);if(gone())return;$('#cord').innerHTML='';curtain(true);await wait(1100)};
 cast([['greek',300],['sol',590,1]]);await cord('“A Little Jug of Oil.”');if(gone())return;
 await tapPuppet('greek',300,'A Greek king rules over the Land of Israel.','Tap the king.',gone);if(gone())return;await okay('He orders the Jews to stop keeping the Torah.');if(gone())return;
 cast([['mat',300],['yeh',590,1]]);await tapPuppet('mat',300,'In a small town there lives a Kohen called Matityahu.','Tap Matityahu.',gone);if(gone())return;await okay('He won’t obey the king. His five sons stand with him.');if(gone())return;
 cast([['yeh',300],['sol',590,1]]);await tapPuppet('yeh',300,'His son Yehudah leads a small army against a very big one.','Tap Yehudah.',gone);if(gone())return;wobble('sol','cross');await wait(600);if(gone())return;move('sol',1080);A.good(4);await okay('And they win.');if(gone())return;
 $('#shul #card').innerHTML=card(2);/* the end of the month, so no moon */cast([['yeh',270],['jug',590]]);await tapPuppet('jug',590,'They come back to the Temple. All the oil has been spoiled, except for one little jug.','Tap the jug.',gone);if(gone())return;
 q=await pickOne('It’s still sealed. But there’s only enough for one day.','What should they do?',shuffle([['now','Light it today'],['wait','Wait until there’s more']]));if(gone())return;
 cast([['yeh',230],['men',560]]);A.good(5);await okay(q==='now'?'Yes. They light what they have.':'It would be safer to wait. But they light what they have, today.');if(gone())return;
 /* eight days go by. I tap the Menorah, and each day leaves its light above the arches */
 $('#shul #card').insertAdjacentHTML('beforeend','<g id="days"></g>');await tapPuppet('men',560,'Will it still be burning tomorrow?','Tap the Menorah.',gone);if(gone())return;
 for(let i=0;i<8;i++){$('#shul #days').insertAdjacentHTML('beforeend',`<g class="day8"><circle cx="${240+i*60}" cy="556" r="30" fill="#ffd977" opacity=".35"/><circle cx="${240+i*60}" cy="556" r="13" fill="#fff0b8" stroke="#5a3a24" stroke-width="3"/></g>`);A.tone([262,294,330,349,392,440,494,523][i],.5,.07,0,'triangle');await wait(430);if(gone())return}
 await okay('It burns for eight days.');if(gone())return;await okay('The next year, they made these days a time to praise and thank Hashem.');if(gone())return;
 curtain(false);await wait(900);if(gone())return;await okay('It will be dark soon.','','Switch it off');if(gone())return;A.tick();S.tv=1}
let seenJug=0;
/* before a chapter's evening begins: the set is lit, and I can watch or go on */
async function onTelevision(what,show,on_,gone,n='_n'){easel(1200,800,890,roomPic('living',n)+`<rect x="798" y="399" width="170" height="88" fill="#e9b15a"/><rect x="798" y="399" width="170" height="88" fill="#b5303a" opacity=".75"/><g transform="translate(815 397) scale(.136 .118)">${pic('theatre',0,0,...META.theatre)}</g><rect class="glow" x="776" y="380" width="214" height="128" rx="10" fill="#ffcf7a" opacity=".16"/>`);lookAt(883,470,430);
 const q=await pickOne(what,'',[['tv','Watch it',1],['no',on_]]);if(gone()||q!=='tv')return;await show(gone)}
