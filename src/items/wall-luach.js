// Both dates refer to the real Cape Town morning, not the fictional weekday.
function luachDates(now) {
  const options = {timeZone:'Africa/Johannesburg',day:'numeric',month:'long',year:'numeric'};
  const civil = new Intl.DateTimeFormat('en-GB',options).format(now);
  let hebrew = '';
  try {
    const fmt = new Intl.DateTimeFormat('en-GB-u-ca-hebrew',options);
    if (fmt.resolvedOptions().calendar === 'hebrew') hebrew = fmt.format(now);
  } catch { /* The civil date remains readable on older browsers. */ }
  return {civil,hebrew};
}

function openLuach() {
  const {civil,hebrew} = luachDates(new Date());
  function draw(flipped) {
    const sheet = panel(`<div class="luach">
      <h2>My luach</h2>
      <div class="leaf" aria-live="polite">
        <small>This morning in Cape Town</small>
        <h3>${flipped?hebrew:civil}</h3>
        ${flipped?civil:hebrew?'':'I can’t see the Hebrew date on this device.'}
      </div>
      <p>I’m looking at the real date, even when I replay a morning.</p>
      ${hebrew?`<button class="btn" data-turn>Show the ${flipped?'civil':'Hebrew'} date</button>`:''}
      <button class="btn alt" data-return>Back to my morning</button>
    </div>`,0);
    const turn = sheet.querySelector('[data-turn]');
    if (turn) turn.onclick = ()=>{
      A.tick();
      draw(!flipped);
      $('#panel [data-turn]').focus({preventScroll:true});
    };
    sheet.querySelector('[data-return]').onclick = ()=>{
      shut();
      $('#hot [data-h="luach"]')?.focus({preventScroll:true});
    };
  }
  draw(false);
}
