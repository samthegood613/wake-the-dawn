const SK='#efbe97',SK2='#d99e78';
/* the congregation from behind: painted standing (es) and with the right hand over the eyes (ec), bowing (eb) where that has been painted. Feet of the picture at 0,0. */
/* o: the outfit chosen that morning, '_g' or '_p' */
/* no tefillin on a chag or in the evening: the pictures ending in x (tools/prep33.py, prep42.py) */
function back(w,i,o=''){const [W,H]=META['k'+w],q=c=>`<image class="e${c}" href="${S.yr&&(IMG['k'+w+i+c+'_x'+o]||IMG['k'+w+i+c+'_x'])||IMG['k'+w+i+c+o]||IMG['k'+w+i+c]}" x="${-W/2}" y="${-H}" width="${W}" height="${H}"/>`;const b=!!IMG['k'+w+i+'b'];const l=S.yr&&(IMG['k'+w+i+'l_x'+o]||IMG['k'+w+i+'l_x'])||IMG['k'+w+i+'l'+o]||IMG['k'+w+i+'l'],lk=l&&META['k'+w+'k'+i],[lw,lh]=l?META['k'+w+i+'l']:[0,0];return `<g class="bk"><g class="${b?'pb':'nb'}${l?' hl'+(w==='m'?' hm':''):''}">${l?`<image class="el" href="${l}" x="${-lw*lk/2}" y="${-32-lh*lk*.6}" width="${lw*lk}" height="${lh*lk}"/>`:''}${q('s')}${q('c')}${b?q('b'):''}</g></g>`}
