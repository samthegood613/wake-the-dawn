/* ===== WHAT IS COMING, on the opening page, on the real calendar =====
   Sam, 31 December: "Nice idea about the upcoming Chag, can that be a persistent part of the build?" and "Pesach is in two weeks, and Ezra has sent you a message".
   TO ADD A CHAG: one line in COMING. Its chapter opens from here as soon as YEAR has it. Until then only the words are shown. tests/play_coming.py checks every one.
   It goes by the date and never the hour, because the game doesn't know where somebody is. day:1 is a fast that begins at daybreak, and has its line on the day too. It says nothing on Yom Tov itself, or about anything missed,
   and it doesn't say which day of the Omer it is */
const COMING=[
 {m:4,d:17,n:'The time of the Three Weeks',k:'weeks',and:'and there’s a fast to begin it'},
 {m:5,d:9,n:'Tisha B’Av',k:'av',and:'and there’s a last meal to make ready'},
 {m:7,d:1,n:'Rosh Hashanah',k:'rosh',and:'and the shofar has three sounds to learn'},
 {m:7,d:3,n:'The Fast of Gedaliah',k:'ten',and:'and it ends when three stars are out',day:1},
 {m:7,d:10,n:'Yom Kippur',k:'kip',get and(){return 'and there’s something to say to '+(lastWho()==='m'?'Ezra':'Noa')+' first'}},
 {m:7,d:15,n:'Sukkot',k:'suk',and:'and there’s a sukkah to build'},
 {m:7,d:23,n:'Simchat Torah',k:'simt',and:'and there’ll be dancing'},
 {m:9,d:25,n:'Chanukah',k:'chan',and:'and your front window is ready',nights:8},
 {m:10,d:10,n:'The Tenth of Tevet',k:'tevet',and:'and the fast begins at daybreak',day:1},
 {m:11,d:15,n:'Tu Bishvat',k:'tub',and:'and Noa is looking for fruit'},
 {m:12,d:14,n:'Purim',k:'purim',and:'and you have a parcel to pack'},
 {m:1,d:15,n:'Pesach',k:'seder',and:'and Ezra has sent you a message',last:{k:'cham',and:'and there’s chametz to find'}},
 {m:2,d:18,n:'Lag BaOmer',k:'omer',and:'and someone is stacking wood for a fire'},
 {m:3,d:6,n:'Shavuot',k:'shav',and:'and shul will be open all night'}];
/* Yom Tov outside Israel: month and days */
const YOMTOV={7:[1,2,10,15,16,22,23],1:[15,16,21,22],3:[6,7]};
const NUMW=['','one','two','three','four','five','six','seven','eight','nine','ten'],ORDW=['','first','second','third','fourth','fifth','sixth','seventh','eighth'];
/* When 9 Av is Shabbat the fast is on Sunday, the 10th, and when 3 Tishrei is, the Fast of Gedaliah is on the 4th. n counts days from a Thursday, so Shabbat is n%7===2 */
const fastDay=(h,m,n)=>m===7&&h.d<5?(h.d===3&&n%7===2?0:h.d===4&&(n-1)%7===2?3:h.d):m!==5?h.d:h.d===9&&n%7===2?0:h.d===10&&(n-1)%7===2?9:h.d;
/* e is how many days until the evening it begins */
const inTime=e=>e===0?'begins this evening':e===1?'begins tomorrow evening':e<=10?`is in ${NUMW[e]} days`:e<=17?`is in ${e===14?'':'about '}two weeks`:`is in ${e===21?'':'about '}three weeks`;
function comingUp(n=capeMorning()){
 const now=hebrew(n);if((YOMTOV[now.m]||[]).includes(now.d))return null;
 /* the middle days of Sukkot, outside Israel. On Hoshana Rabbah it's Simchat Torah's line again */
 if(now.m===7&&now.d>16&&now.d<21)return{k:'chm',t:'It’s Chol Hamoed',and:`and Simchat Torah ${inTime(22-now.d)}`};
 for(let i=-6;i<=22;i++){
  const h=hebrew(n+i),m=h.m===13?12:h.m===12&&h.L?0:h.m,d=fastDay(h,m,n+i),c=COMING.find(q=>q.d===d&&q.m===m);
  if(!c)continue;
  /* a fast that begins at daybreak goes by its day, and not by the evening before */
  if(c.day){if(i<0)continue;const the=c.n.replace('The','the');return i?{k:c.k,t:`${c.n} ${i===1?'begins tomorrow at daybreak':inTime(i)}`,and:i===1?'':c.and}:{k:c.k,t:`Today is ${the}`,and:'and it ends when three stars are out'}}
  /* the later nights of Chanukah */
  if(i<1){if(c.nights&&2-i<=c.nights)return{k:c.k,t:`This evening is the ${ORDW[2-i]} night of ${c.n}`,and:''};continue}
  const e=i-1,q=c.last&&e>0&&e<=4?c.last:c;
  return{k:q.k,t:`${c.n} ${inTime(e)}`,and:q.and}}
 return null}
function comingCard(){const u=comingUp();if(!u)return'';const w=`<b>${u.t}</b>${u.and?', '+u.and:''}.`;return YEAR[u.k]?`<button class="cmg" data-cm>${w}</button>`:`<p class="cmg">${w}</p>`}
/* who am I this time? Then straight there, as practice, so that the story doesn't move */
function goComing(){const u=comingUp();$('#who').className='who two6';$('#whoq').textContent='Who will you be?';
 $('#who').innerHTML=['m','w'].map(k=>`<button data-cw="${k}"><img src="${IMG[k+'_stand']}" alt=""><i class="pl6"><b>${namedW(k)}</b></i></button>`).join('')+'<button class="btn alt" data-bk>Back</button>';
 $$('#who [data-cw]').forEach(b=>b.onclick=()=>{A.on();A.tick();LS.pr=true;openYear(b.dataset.cw,u.k)});$('#who [data-bk]').onclick=()=>pickWho()}
