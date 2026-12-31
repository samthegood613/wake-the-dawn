/* ===== THE HOURS BEFORE PURIM =====
   Sam: "it shouldn't be that you start purim with the TV on, it should be that you start purim in your flat and you have options about how to get ready… And you go to shul when you choose."
   It's still the Fast of Esther, so nothing is eaten here (Peninei Halacha, Zemanim 15:6: no meal before the Megillah at night).
   Each thing I do comes back later: in shul, at Noa's door or in the food box */
/* a box of pasta makes a good noise, and is food for somebody afterwards */
const PASTA='<svg viewBox="0 0 100 100"><path d="M24 10h52l4 6v72q0 4 -4 4H24q-4 0 -4 -4V16z" fill="#2f6f8f" stroke="#4a2c14" stroke-width="4" stroke-linejoin="round"/><rect x="28" y="24" width="44" height="26" rx="6" fill="#f6e7c4" stroke="#4a2c14" stroke-width="2.5"/><g fill="none" stroke="#e0a63c" stroke-width="7" stroke-linecap="round"><path d="M34 64q8 -8 14 0"/><path d="M54 62q8 8 14 0"/><path d="M38 80q8 -8 14 0"/><path d="M58 78q6 6 10 0"/></g><path d="M36 37h28" stroke="#b8683a" stroke-width="5" stroke-linecap="round"/></svg>';
function shakeIt(pasta){for(let q=0;q<11;q++)if(pasta){A.noise(3400,.07,.2,q*.09,1.4);A.noise(2300,.05,.16,q*.09+.04,2)}else A.noise(1700,.05,.28,q*.085,3)}
async function beforePurim(gone){const P=S.pu={book:'shul'},did={},n=S.who+'_stand',[w,h]=META[n],H=400,mine=F().out||'';S.t=1020;
 const flat=(...z)=>{easel(1200,800,640,roomPic('living','')
   +(P.crown?'':`<g transform="translate(588 462) scale(.62)">${CROWN}</g>`)
   +`<ellipse cx="660" cy="768" rx="78" ry="11" fill="#3a241466"/>${pic(n+mine,660-H*w/h/2,768-H,H*w/h,H)}`
   +(P.crown?`<g transform="translate(662 ${768-H+22}) rotate(3) scale(.78)">${CROWN}</g>`:'')
   +(did.crown?'':TP('crown',540,410,96,70,'My costume'))+(did.tv?'':TP('tv',796,396,172,96,'The television'))
   +(did.book?'':TP('book',330,176,160,240,'The bookshelf'))+(did.noise?'':TP('noise',326,440,164,110,'The cupboard')));lookAt(...(z.length?z:[648,470,600]))};
 const ALL=[['crown','My costume'],['tv','The puppet show'],['book','A Megillah'],['noise','Something noisy'],['snack','A snack']];
 let c='It’s five o’clock, and I’m still fasting. Today is the Fast of Esther.',s='Purim starts tonight. What shall I get ready?';
 for(;;){flat();const p=under(c,s,[...ALL.filter(q=>!did[q[0]]),['go','Go to shul',1]]);$$('#panel .list').forEach(e=>e.classList.add('g2'));
  const q=await p;if(gone())return P;s='';if(q==='go')return P;did[q]=1;S.t+=20;
  if(q==='crown'){P.crown=1;flat(660,540,460);A.good(3);c='My crown is a little crooked. I like it.'}
  if(q==='tv'){await onTelevision('There’s a puppet show for Purim.',estherShow,'Not now',gone,'');if(gone())return P;c=S.tv?'Now I know how the story starts.':'Maybe another time.'}
  if(q==='book'){flat(406,330,420);P.book=await pickOne('My own Megillah is on the shelf.','There are copies in shul too.',[['mine','Take my own'],['shul','Borrow one in shul']]);if(gone())return P;c=P.book==='mine'?'My Megillah is in my bag.':'I’ll take one from the shelf in shul.'}
  if(q==='noise'){flat(430,480,460);const g=await pickOne('What shall I shake when I hear Haman’s name?','',[['grag','My gragger'],['pasta','A box of pasta, to give away tomorrow']]);if(gone())return P;P.pasta=g==='pasta';shakeIt(P.pasta);c=P.pasta?'That’s loud enough.':'It still works.'}
  if(q==='snack'){let t='An apple and some biscuits.',a;while((a=await pickOne(t,'',[['now','Eat them now'],['bag','Put them in my bag']]))==='now'){if(gone())return P;A.no();t='The fast ends when it’s dark, and the Megillah comes before supper.'}if(gone())return P;P.snack=1;c='They’re in my bag, for after the Megillah.'}}}
