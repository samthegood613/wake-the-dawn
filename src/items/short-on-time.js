// Short on time is a rehearsal. It never writes to the morning save or log.
const lateBands = ['28–30','22–26','15–18','12–14','9–11','6–8'];
// Each is inside its band, and too short for the column before it at Sam's times.
const liftMinutes = [30,24,16,12,10,7];
// Why time is short, one reason for each band, longest first. The minutes follow.
// The first one follows 6.5: misheyakir is the earliest for the morning Shema.
const lateReasons = [
  'It’s winter, and I have a flight. The earliest time for the morning Shema is only a little before my lift to the airport comes.',
  'I woke up late, and my first appointment can’t be moved.',
  'The power went off in the night and my alarm didn’t ring. My lift is on its way.',
  'I promised to drive my neighbour’s children to school this morning. They’re waiting at half past seven.',
  'Work starts early today for stocktaking, and everyone has to be there.',
  'The plumber can only come first thing, and he’s on his way.'
];
// Section 6.8, printed page 175. Rows are in reading order.
// Each string lists the marked columns, numbered from the left.
// The number after it is the row's minutes: Sam's own times, 1 January 2027.
// With them the second, third and fourth columns come out a little under the chart's bands.
const lateRows = [
  ['Birchot HaTorah','123',2],
  ['Birchot HaShachar','1234',2],
  ['Pesukei Dezimra (at least Baruch She’amar, Ashrei and Yishtabach)','1',8],
  ['Brachot before Shema','12',5],
  ['Shema, all three paragraphs','12',3],
  ['Shema, first verse','3456',1],
  ['Emet Veyatziv','12345',2],
  ['Amidah','123456',6]
];
// Sam, 1 January 2027: "give people the option to say that they daven quicker or slower and
// change the times, either by a multiple or by hand." Kept for each player: x is the multiple,
// m the lines set by hand (a row's number, or 't' for tefillin). The chart's columns stay as
// they are: what changes is how many minutes each one takes me, and so which one fits.
const latePaces = [[.75,'Quicker','¾ of the time'],[1,'As given',''],[1.25,'Slower','1¼ times'],[1.5,'Much slower','1½ times']];
const latePace = who=>{const p=LS.get('latePace_'+who,null);return p&&latePaces.some(q=>q[0]===p.x)&&p.m&&typeof p.m==='object'?p:{x:1,m:{}};};
const lateOwn = who=>{const p=latePace(who);return p.x!==1||Object.keys(p.m).length>0;};
const lateMins = (who,i)=>{const p=latePace(who),h=p.m[i];return h>0?h:i==='t'?lateTef[1]:Math.max(1,Math.round(lateRows[i][2]*p.x));};
const lateTotal = (who,c)=>lateRows.reduce((n,[,columns],i)=>n+(columns.includes(String(c+1))?lateMins(who,i):0),0);
// The fullest column I have time for. If even the shortest takes me longer, I have as long as it takes.
const lateFit = (who,have)=>{const c=lateBands.findIndex((_,c)=>lateTotal(who,c)<=have);return c<0?lateBands.length-1:c;};
const lateHave = (who,t)=>Math.max(liftMinutes[t],lateTotal(who,lateBands.length-1));
// The chart has no tefillin row. The five minutes are Sam's ruling.
const lateTef = ['Tefillin, on and off',5];
const lateTefNote = ()=>`The chart doesn’t count tefillin. I allow ${lateMin(lateMins('m','t'))} to put them on and take them off.`;
const lateMin = n=>n+(n===1?' minute':' minutes');
const lateBand = (who,i)=>(lateOwn(who)?lateMin(lateTotal(who,i)):lateBands[i]+' minutes')+(who==='m'?`, plus ${lateMins(who,'t')} for tefillin`:'');
function latePlan(who,i,label='In all') {
  const items=lateRows.map(([name,columns],j)=>columns.includes(String(i+1))?`<li>${name} · ${lateMins(who,j)} min</li>`:'');
  // Tefillin come first (Sam, 1 January 2027).
  if(who==='m') items.unshift(`<li>${lateTef[0]} · ${lateMins(who,'t')} min</li>`);
  const total=lateTotal(who,i)+(who==='m'?lateMins(who,'t'):0);
  return '<ol>'+items.join('')+`</ol><p>${label}: ${lateMin(total)}</p>`+(who==='m'?`<p>${lateTefNote()}</p>`:'');
}
function lateFollowUp(i) {
  if(i===0) return '';
  const shema=i>=2?'If I said only the first verse of the Shema, I say all three paragraphs later that morning, within its time (6.5). ':'';
  return `<h3>Later this morning</h3><p>${shema}For anything${shema?" else":""} I left out, I ask my Rabbi whether to say it later.</p>`;
}
function shortMorning(who, target=4, review=false) {
  const box = $('#late'), key = 'latePlan_'+who;
  const saved = LS.get(key,null);
  const tef = who==='m';
  // col: the column that fits the time I have, at my own pace
  let minutes, col;
  const set = ()=>{const h=lateHave(who,target);col=lateFit(who,h);minutes=h+(tef?lateMins(who,'t'):0);};
  set();
  const picked = new Set();
  const has = i=>lateRows[i][1].includes(String(col+1));
  S=fresh(who);
  S.pose='sit';
  S.L=S.Ls=.85;
  build();
  place(true);
  $('#title').classList.remove('on');
  box.classList.add('on');

  function show(content) {
    box.innerHTML = '<div class="lateCard">'+content+
      `<button class="lateExit">${LS.un?LS.un.late?'Go on':'Another chapter':'Back to mornings'}</button></div>`;
    box.scrollTop=0;
    box.querySelector('.lateExit').onclick=()=>{
      box.classList.remove('on');
      box.replaceChildren();
      // in the unit, the plan is kept for the one review at the end
      if(LS.un) return LS.un.late?unitNext(['My plan for this morning: '+lateBand(who,LS.un.late-1)+'.'],'late'):toChapters();
      $('#title').classList.add('on');
      markRows(who);
      ($('#who [data-late]')||$('#who [data-u=u_dav]')).focus();
    };
    box.querySelector('h2').focus({preventScroll:true});
  }
  function result() {
    show(`<h2 tabindex="-1">My plan for this morning</h2>
      <strong>${lateBand(who,col)}</strong>${latePlan(who,col,'My plan')}
      ${lateFollowUp(col)}
      <button class="btn" data-replay>Try another morning</button>`);
    box.querySelector('[data-replay]').onclick=()=>shortMorning(who,(target+1)%6);
  }
  if(review) return result();
  function chart(reason='') {
    show(`<h2 tabindex="-1">My Shacharit chart</h2>
      <p role="status">${reason}</p>
      <strong>${lateBand(who,col)}</strong>${latePlan(who,col)}
      <button class="btn" data-edit>Back to my plan</button>`);
    box.querySelector('[data-edit]').onclick=choose;
  }
  // my own times: a multiple for all of it, or a line at a time
  function times() {
    const p=latePace(who), ks=[...(tef?['t']:[]),...lateRows.keys()], nm=k=>k==='t'?lateTef[0]:lateRows[k][0].split(' (')[0];
    const save=q=>{LS.set('latePace_'+who,q);set();};
    show(`<h2 tabindex="-1">My times</h2>
      <p>Do I daven quicker or slower than this?</p>
      <div class="tab6 pace">${latePaces.map(([x,n,t])=>`<button data-x="${x}" aria-pressed="${p.x===x}">${n}${t?`<small>${t}</small>`:''}</button>`).join('')}</div>
      <p class="tefNote">Or I set a line by hand.</p>
      <ul class="own">${ks.map(k=>`<li><span>${nm(k)}</span><button data-dn="${k}" aria-label="${nm(k)}, a minute less">−</button><b data-m="${k}">${lateMins(who,k)}</b><button data-up="${k}" aria-label="${nm(k)}, a minute more">+</button></li>`).join('')}</ul>
      <button class="btn" data-use>Use these times</button>`);
    // A new multiple starts again from the given times. A line set by hand stays until then.
    box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{save({x:+b.dataset.x,m:{}});times();});
    const step=(b,k,d)=>b.onclick=()=>{const q=latePace(who),n=Math.min(60,Math.max(1,lateMins(who,k)+d));save({x:q.x,m:{...q.m,[k]:n}});box.querySelector(`[data-m="${k}"]`).textContent=n;};
    box.querySelectorAll('[data-dn]').forEach(b=>step(b,b.dataset.dn,-1));
    box.querySelectorAll('[data-up]').forEach(b=>step(b,b.dataset.up,1));
    box.querySelector('[data-use]').onclick=opening;
  }
  function choose() {
    const rows=lateRows.map(([name],i)=>
      `<button data-row="${i}" aria-pressed="${picked.has(i)}">${name.split(' (')[0]} · ${lateMins(who,i)} min</button>`);
    if(tef) rows.unshift(`<button data-tef aria-pressed="true"><span>${lateTef[0]} · ${lateMins(who,'t')} min<small>A necessity</small></span></button>`);
    show(`<button data-help>My chart</button>
      <div class="tally"><h2 tabindex="-1"><span data-total></span> <span>I have: ${lateMin(minutes)}</span></h2>
      <p role="status"></p></div>
      ${tef?`<p class="tefNote">${lateTefNote()}</p>`:''}
      <div class="prayers">${rows.join('')}</div>
      <button class="btn" data-check>Check my plan</button>`);
    const status=box.querySelector('[role=status]');
    const total=()=>[...picked].reduce((n,i)=>n+lateMins(who,i),tef?lateMins(who,'t'):0);
    const tally=()=>box.querySelector('[data-total]').textContent='My plan: '+lateMin(total());
    tally();
    box.querySelector('[data-help]').onclick=()=>chart();
    box.querySelectorAll('[data-row]').forEach((b,i)=>b.onclick=()=>{
      if(picked.has(i)) picked.delete(i);
      else {
        picked.add(i);
        // The whole Shema and the first verse are alternatives.
        if(i===4||i===5){
          picked.delete(9-i);
          box.querySelector(`[data-row="${9-i}"]`).setAttribute('aria-pressed','false');
        }
      }
      b.setAttribute('aria-pressed',String(picked.has(i)));
      status.textContent='';
      tally();
    });
    if(tef) box.querySelector('[data-tef]').onclick=()=>
      status.textContent='We wear tefillin on weekdays, so they stay on my list.';
    box.querySelector('[data-check]').onclick=()=>{
      const over=total()-minutes;
      if(over>0) return status.textContent=`My plan is ${lateMin(over)} longer than I have. I’ll look again.`;
      const wrong=lateRows.findIndex((_,i)=>has(i)!==picked.has(i));
      if(wrong!==-1){
        const name=lateRows[wrong][0].split(' (')[0];
        return chart(`I’ve got ${minutes} minutes. My chart ${has(wrong)?'includes':'leaves out'} “${name}”. I’ll look again.`);
      }
      LS.set(key,target);
      played('late',who);
      if(LS.un) LS.un.late=col+1;
      result();
    };
  }
  function opening() {
  show(`<div class="lift"><small>This morning</small>
    <h2 tabindex="-1">${lateReasons[target]} I have ${minutes} minutes.</h2></div>
    <button class="btn" data-start>Plan my Shacharit</button>
    <button data-times>My times</button>
    ${Number.isInteger(saved)&&liftMinutes[saved]?'<button data-last>My last plan</button>':''}`);
  box.querySelector('[data-start]').onclick=choose;
  box.querySelector('[data-times]').onclick=times;
  const last=box.querySelector('[data-last]');
  if(last) last.onclick=()=>shortMorning(who,saved,true);
  }
  opening();
}
