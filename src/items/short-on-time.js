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
  return `<h3>Later this morning</h3><p>${shema}For anything else I left out, I ask my Rabbi whether to say it later.</p>`;
}
function shortMorning(who, target=4, review=false) {
  const box = $('#late'), key = 'latePlan_'+who;
  const saved = LS.get(key,null);
  const minutes = liftMinutes[target];
  const choices = [target, (target+2)%6, (target+5)%6];
  choices.sort((a,b)=>a-b);
  let selected = null;
  $('#title').classList.remove('on');
  box.classList.add('on');
  box.style.setProperty('--lateSky',`url(${IMG.view})`);
  function show(content) {
    box.innerHTML = '<div class="lateCard">'+content+
      '<button class="lateExit">Back to mornings</button></div>';
    box.scrollTop=0;
    box.querySelector('.lateExit').onclick=()=>{
      box.classList.remove('on');
      box.replaceChildren();
      $('#title').classList.add('on');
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
  show(`<div class="lateTop"><img src="${IMG.o_clock}" alt="">
    <h2 tabindex="-1">Short on time</h2></div>
    <p>I’ve woken up late. My lift is coming in <strong>${minutes} minutes</strong>.
    What can I fit in before I leave?</p>
    <p class="soft">I can take my time reading.</p>
    <p>Which column of my Shacharit chart fits?</p>
    <div class="bands">${choices.map(i=>`<button data-band="${i}" aria-pressed="false">${lateBands[i]}<small>min</small></button>`).join('')}</div>
    <div data-plan aria-live="polite"></div>
    <button class="btn" data-check hidden>Check my plan</button>
    ${Number.isInteger(saved)&&liftMinutes[saved]?'<button data-last>My last plan</button>':''}`);
  const plan=box.querySelector('[data-plan]'), check=box.querySelector('[data-check]');
  const last=box.querySelector('[data-last]');
  if(last) last.onclick=()=>shortMorning(who,saved,true);
  const buttons=box.querySelectorAll('[data-band]');
  buttons.forEach(button=>button.onclick=()=>{
    selected=Number(button.dataset.band);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    plan.innerHTML=latePlan(selected);
    check.hidden=false;
    if(last) last.hidden=true;
  });
  check.onclick=()=>{
    if(selected!==target){
      plan.innerHTML=`<p>My lift will be here in ${minutes} minutes. I’ve picked a plan for ${lateBands[selected]} minutes. I’ll look again.</p>`;
      check.hidden=true;
      box.scrollTop=0;
      buttons[choices.indexOf(selected)].focus({preventScroll:true});
      return;
    }
    LS.set(key,target);
    result();
  };
}
