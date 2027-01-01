/* ===== THE LUACH ON THE WALL: today's Hebrew date, and what is coming =====
   Worked out here, so every phone gives the same date. The game is always a morning, so it is the Hebrew date of the day outside, before sunset.
   Days and dates from Sam's book, 5.1. Fasts and modern days that can move to another day are left out */
const HMON={7:['Tishrei','תשרי'],8:['Cheshvan','חשון'],9:['Kislev','כסלו'],10:['Tevet','טבת'],11:['Shevat','שבט'],12:['Adar','אדר'],13:['Adar II','אדר ב׳'],1:['Nisan','ניסן'],2:['Iyar','אייר'],3:['Sivan','סיון'],4:['Tamuz','תמוז'],5:['Av','אב'],6:['Elul','אלול']};
const hleap=y=>(7*y+1)%19<7,hel=y=>{const m=Math.floor((235*y-234)/19),d=29*m+Math.floor((12084+13753*m)/25920);return(3*(d+1))%7<3?d+1:d},hny=y=>{const a=hel(y-1),b=hel(y),c=hel(y+1);return b+(c-b===356?2:b-a===382?1:0)};
/* days since 1 January 1970, from the calendar on the wall and not the clock */
const HOFF=2092590;
function hebrew(n){const t=n+HOFF;let y=Math.floor(t/365.2468)+1;while(hny(y)>t)y--;while(hny(y+1)<=t)y++;const len=hny(y+1)-hny(y),L=hleap(y);let d=t-hny(y);
 for(const m of[7,8,9,10,11,12,...(L?[13]:[]),1,2,3,4,5,6]){const k=m===8?len%10===5?30:29:m===9?len%10===3?29:30:m===12?L?30:29:m===13?29:m%2?30:29;if(d<k)return{d:d+1,m,y,L};d-=k}}
const hnum=n=>{let s='';for(const[v,c]of[[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק']])while(n>=v){s+=c;n-=v}if(n===15||n===16)s+=n===15?'טו':'טז';else s+=['','י','כ','ל','מ','נ','ס','ע','פ','צ'][n/10|0]+['','א','ב','ג','ד','ה','ו','ז','ח','ט'][n%10];return s.length>1?s.slice(0,-1)+'״'+s.at(-1):s+'׳'};
const hname=h=>h.m===12&&h.L?['Adar I','אדר א׳']:HMON[h.m];

// The story is set in the morning. The device may be in a different time zone.
function capeMorning(now=new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB',{
    timeZone:'Africa/Johannesburg',year:'numeric',month:'numeric',day:'numeric'
  }).formatToParts(now);
  const p = Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return Date.UTC(+p.year,p.month-1,+p.day)/86400000;
}
function wallPage() {
  const h=hebrew(capeMorning());
  return `<b>${h.d}</b><small>${hname(h)[0]}</small>`;
}
/* the days to remember: month, day, name, and how many days it lasts here. Purim follows the last Adar. tests/play_coming.py reads this list */
const luachDays = [
  [7,1,'Rosh Hashanah',2],[7,10,'Yom Kippur'],[7,15,'Sukkot',7],
  [7,22,'Shemini Atzeret'],[7,23,'Simchat Torah'],[9,25,'Chanukah',8],
  [11,15,'Tu Bishvat'],[12,14,'Purim'],[1,15,'Pesach',8],[2,18,'Lag BaOmer'],[3,6,'Shavuot',2]
];
/* the fasts. One that falls on Shabbat is on Sunday, and the Fast of Esther is on the Thursday before (Sam's book, 5.1) */
const luachFasts=[[7,3,'The Fast of Gedaliah'],[10,10,'The Tenth of Tevet'],[12,13,'The Fast of Esther'],[4,17,'The 17th of Tamuz'],[5,9,'Tisha B’Av']];
/* My calendar: this Hebrew month on Painter's leaf, from Sunday to Shabbat. Today is ringed, and the days to remember are coloured. I tap a day, or turn to the next month */
function openLuach(){
  const n0=capeMorning();let first=n0-hebrew(n0).d+1,pick=n0;
  const last=(h,m)=>h.m===(m===12&&h.L?13:m),from=(n,m,d)=>{const h=hebrew(n);return last(h,m)&&h.d===d},
   NOTE=n=>{for(const[m,d,t,k=1]of luachDays)for(let i=0;i<k;i++)if(from(n-i,m,d))return t;
    if(wd(n)!==6)for(const[m,d,t]of luachFasts)if(from(n,m,d)||(d===13?wd(n)===4&&from(n+2,m,d):wd(n)===0&&from(n-1,m,d)))return t;
    const h=hebrew(n);return h.d===30||h.d===1?'Rosh Chodesh':''},
   wd=n=>(n+4)%7,civ=(n,o)=>new Date(n*86400000).toLocaleDateString('en-GB',{timeZone:'UTC',...o});
  const draw=()=>{
    const len=(()=>{let i=28;while(hebrew(first+i).d!==1)i++;return i})(),h0=hebrew(first),w0=wd(first),h=hebrew(pick),names=hname(h),rows=Math.ceil((w0+len)/7),top=vh<700?302:88;
    const cell=i=>{const n=first+i,c=w0+i,x=37+107.3*(c%7),y=434+119*(c/7|0),t=NOTE(n);
      return`<g data-d="${n}" tabindex="0" role="button" aria-label="${hebrew(n).d} ${hname(h0)[0]}${t?', '+t:''}" style="cursor:pointer;outline:none"><rect x="${x}" y="${y}" width="107" height="119" fill="${t?'#ffd98a':wd(n)===6?'#e3ecf3':'#fff'}" fill-opacity="${t?.85:wd(n)===6?.9:.01}"/>${n===n0?`<ellipse cx="${x+53}" cy="${y+50}" rx="46" ry="42" fill="none" stroke="#b5303a" stroke-width="7"/>`:''}${n===pick?`<rect x="${x+4}" y="${y+4}" width="99" height="111" rx="8" fill="none" stroke="#274a86" stroke-width="6"/>`:''}<text x="${x+53}" y="${y+66}" text-anchor="middle" font-size="46" font-weight="600" fill="#2a1c22">${hebrew(n).d}</text><text x="${x+53}" y="${y+103}" text-anchor="middle" font-size="27" fill="#5a4630">${civ(n,{day:'numeric'})}</text></g>`};
    const sheet=panel(`<div class="luach"><svg viewBox="0 ${top} 820 ${(rows>5?1168:1038)-top}" role="group" aria-label="${hname(h0)[0]} ${h0.y}" style="display:block;width:100%;max-height:calc(100vh - ${vw>700?420:330}px);border-radius:10px;font-family:Lexend,sans-serif">${pic('lu_cal',0,0,820,1230)}
      <text x="52" y="384" font-size="52" font-weight="700" fill="#274a86">${hname(h0)[0]} ${h0.y}</text><text x="768" y="384" text-anchor="start" font-size="52" font-weight="700" fill="#274a86" direction="rtl" lang="he">${hname(h0)[1]}</text>
      ${[...Array(len)].map((_,i)=>cell(i)).join('')}</svg>
      <div class="leaf"><h3 lang="he" dir="rtl">${hnum(h.d)} ${names[1]} ${hnum(h.y%1000)}</h3><b>${h.d} ${names[0]} ${h.y}</b>${NOTE(pick)?`<br><b class="dn">${NOTE(pick)}</b>`:''}<br>${civ(pick,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}${pick===n0?', today':''}</div>
      <div class="duo"><button class="btn alt" data-turn="-1" aria-label="The month before">Before</button><button class="btn" data-return>Step back</button><button class="btn alt" data-turn="1" aria-label="The next month">Next</button></div></div>`,0);
    sheet.querySelectorAll('[data-d]').forEach(e=>{e.onclick=()=>{pick=+e.dataset.d;A.tick();draw()};e.onkeydown=k=>k.key==='Enter'&&e.onclick()});
    sheet.querySelectorAll('[data-turn]').forEach(e=>e.onclick=()=>{A.page();if(+e.dataset.turn>0)first+=len;else{const q=first-1;first=q-hebrew(q).d+1}pick=first<=n0&&n0-first<hebrew(n0).d&&hebrew(first).m===hebrew(n0).m?n0:first;draw()});
    sheet.querySelector('[data-return]').onclick=()=>{shut();$('#hot [data-h="luach"]')?.focus({preventScroll:true})}};
  draw()}
