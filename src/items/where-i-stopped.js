/* a long chapter can be left halfway. Every answer is kept in dawn_trail_<chapter>_<who>.
   To carry on, the chapter plays itself again from those answers, at once and in silence, and stops at the next question.
   A chapter that wants this calls pickUp() first, and yearEnd() clears the trail */
const trail={k:'',l:[],i:0,run:0,ctx:null};
function rewinding(){return trail.k!==''&&trail.run===run&&trail.i<trail.l.length}
async function kept(ask){if(trail.k===''||trail.run!==run)return ask();
 if(trail.i<trail.l.length){const v=trail.l[trail.i++];if(trail.i===trail.l.length){if(trail.ctx)A.ctx=trail.ctx;trail.ctx=null;$('#fade').style.opacity=0}return v}
 const my=run,v=await ask();if(my===run){trail.l.push(v==null?1:v);trail.i=trail.l.length;LS.set('trail_'+trail.k+'_'+S.who,{a:trail.a,n:trail.n,l:trail.l})}return v}
/* carry on, or start again? Gives back how the chapter was begun. When a chapter's questions change, give it a higher n, and old trails are left behind */
async function pickUp(k,text,a,n=1){const my=run,old=LS.get('trail_'+k+'_'+S.who,null);trail.k='';let l=[];
 if(a!==1&&halfway(k,S.who,n)){const q=await pickOne(text,'',[['on','Carry on from there',1],['new','Start again']]);if(my!==run)return a;if(q==='on'){l=old.l;a=old.a}else LS.set('trail_'+k+'_'+S.who,null)}
 Object.assign(trail,{k,l,i:0,run,n,a:a===1?1:0});if(l.length){$('#fade').style.opacity=1;trail.ctx=A.ctx;A.ctx=null;hushed(run)}
 return a}
/* is there a place in chapter k to carry on from? n: the version the chapter gives to pickUp(). For a page where I choose a chapter */
const halfway=(k,who,n=1)=>{const o=LS.get('trail_'+k+'_'+who,null);return!!o&&(o.n||1)===n&&o.l.length>3};
/* if I leave while it is still catching up, the sound and the light come back */
async function hushed(my){while(trail.ctx&&run===my)await new Promise(f=>setTimeout(f,60));if(trail.ctx&&run!==my){A.ctx=trail.ctx;trail.ctx=null;$('#fade').style.opacity=0}}
