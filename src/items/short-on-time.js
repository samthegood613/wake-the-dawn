// Short on time is a rehearsal. It never writes to the morning save or log.
const lateBands = ['28–30','22–26','15–18','12–14','9–11','6–8'];
const liftMinutes = [29,24,16,13,10,7];
// Section 6.8, printed page 175. Rows are in reading order.
// Each string lists the marked columns, numbered from the left.
const lateRows = [
  ['Birchot HaTorah','123'],
  ['Birchot HaShachar','1234'],
  ['Pesukei Dezimra (at least Baruch She’amar, Ashrei and Yishtabach)','1'],
  ['Brachot before Shema','12'],
  ['Shema, all three paragraphs','12'],
  ['Shema, first verse','3456'],
  ['Emet Veyatziv','12345'],
  ['Amidah','123456']
];
function latePlan(i) {
  return '<ol>'+lateRows.filter(([,columns])=>columns.includes(String(i+1)))
    .map(([name])=>`<li>${name}</li>`).join('')+'</ol>';
}
function lateFollowUp(i) {
  if(i===0) return '';
  const shema=i>=2?'If I said only the first verse of the Shema, I say all three paragraphs later that morning, within its time (6.5). ':'';
  return `<h3>Later this morning</h3><p>${shema}For anything${shema?" else":""} I left out, I ask my Rabbi whether to say it later.</p>`;
}
function shortMorning(who, target=4, review=false) {
  const box = $('#late'), key = 'latePlan_'+who;
  const saved = LS.get(key,null);
  const minutes = liftMinutes[target];
  const picked = new Set();
  const has = i=>lateRows[i][1].includes(String(target+1));
  S=fresh(who);
  S.pose='sit';
  S.L=S.Ls=.85;
  build();
  place(true);
  $('#title').classList.remove('on');
  box.classList.add('on');

  function show(content) {
    box.innerHTML = '<div class="lateCard">'+content+
      '<button class="lateExit">Back to mornings</button></div>';
    box.scrollTop=0;
    box.querySelector('.lateExit').onclick=()=>{
      box.classList.remove('on');
      box.replaceChildren();
      $('#title').classList.add('on');
      markRows(who);
      $('#who [data-late]').focus();
    };
    box.querySelector('h2').focus({preventScroll:true});
  }
  function result() {
    show(`<h2 tabindex="-1">My plan for this morning</h2>
      <strong>${lateBands[target]} minutes</strong>${latePlan(target)}
      ${lateFollowUp(target)}
      <button class="btn" data-replay>Try another morning</button>`);
    box.querySelector('[data-replay]').onclick=()=>shortMorning(who,(target+1)%6);
  }
  if(review) return result();
  function chart(reason='') {
    show(`<h2 tabindex="-1">My Shacharit chart</h2>
      <p role="status">${reason}</p>
      <strong>${lateBands[target]} minutes</strong>${latePlan(target)}
      <button class="btn" data-edit>Back to my plan</button>`);
    box.querySelector('[data-edit]').onclick=choose;
  }
  function choose() {
    show(`<button data-help>My chart</button>
      <h2 tabindex="-1">I have ${minutes} minutes</h2>
      <div class="prayers">${lateRows.map(([name],i)=>
        `<button data-row="${i}" aria-pressed="${picked.has(i)}">${name.split(' (')[0]}</button>`).join('')}</div>
      <button class="btn" data-check>Check my plan</button>`);
    box.querySelector('[data-help]').onclick=()=>chart();
    box.querySelectorAll('[data-row]').forEach((b,i)=>b.onclick=()=>{
      if(picked.has(i)) picked.delete(i);
      else picked.add(i);
      b.setAttribute('aria-pressed',String(picked.has(i)));
    });
    box.querySelector('[data-check]').onclick=()=>{
      const wrong=lateRows.findIndex((_,i)=>has(i)!==picked.has(i));
      if(wrong!==-1){
        const name=lateRows[wrong][0].split(' (')[0];
        return chart(`I’ve got ${minutes} minutes. My chart ${has(wrong)?'includes':'leaves out'} “${name}”. I’ll look again.`);
      }
      LS.set(key,target);
      played('late',who);
      result();
    };
  }
  show(`<div class="lift"><small>Messages · My lift</small>
    <h2 tabindex="-1">I’m on my way.</h2>
    <p>I’ll be outside in ${minutes} minutes.</p></div>
    <button class="btn" data-start>Plan my Shacharit</button>
    ${Number.isInteger(saved)&&liftMinutes[saved]?'<button data-last>My last plan</button>':''}`);
  box.querySelector('[data-start]').onclick=choose;
  const last=box.querySelector('[data-last]');
  if(last) last.onclick=()=>shortMorning(who,saved,true);
}
