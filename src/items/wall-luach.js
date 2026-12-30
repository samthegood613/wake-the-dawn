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
// Selected first daytime dates, chapters 5.1 onwards. Purim follows the last Adar.
const luachDays = [
  [7,1,'Rosh Hashanah'],[7,10,'Yom Kippur'],[7,15,'Sukkot'],
  [7,22,'Shemini Atzeret'],[7,23,'Simchat Torah'],[9,25,'Chanukah'],
  [11,15,'Tu Bishvat'],[12,14,'Purim'],[1,15,'Pesach'],[2,18,'Lag BaOmer'],[3,6,'Shavuot']
];
function luachNext(n) {
  const rows=[];
  for(let i=1;i<=385 && rows.length<3;i++){
    const h=hebrew(n+i);
    const day=luachDays.find(([m,d])=>h.d===d && h.m===(m===12 && h.L?13:m));
    if(!day) continue;
    const when=new Date((n+i)*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
    rows.push(`<li><b>${day[2]}</b><span>${h.d} ${hname(h)[0]} · ${when}</span></li>`);
  }
  return rows.join('');
}
function openLuach() {
  const n=capeMorning(), h=hebrew(n), names=hname(h);
  const civil=new Date(n*86400000).toLocaleDateString('en-GB',{timeZone:'UTC',dateStyle:'long'});
  const sheet=panel(`<div class="luach">
    <h2>My luach</h2>
    <div class="leaf">
      <small>This morning in Cape Town</small>
      <h3 lang="he" dir="rtl">${hnum(h.d)} ${names[1]} ${hnum(h.y%1000)}</h3>
      <b>${h.d} ${names[0]} ${h.y}</b><br>${civil}
    </div>
    <h3>Coming up</h3>
    <ul>${luachNext(n)}</ul>
    <p class="soft">I’m looking at the real date, even when I replay a morning.</p>
    <button class="btn" data-return>Back to my morning</button>
  </div>`,0);
  sheet.querySelector('[data-return]').onclick=()=>{
    shut();
    $('#hot [data-h="luach"]')?.focus({preventScroll:true});
  };
}
