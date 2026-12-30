/* ===== THE LUACH ON THE WALL: today's Hebrew date, and what is coming =====
   Worked out here, so every phone gives the same date. The game is always a morning, so it is the Hebrew date of the day outside, before sunset.
   Days and dates from Sam's book, 5.1. Fasts and modern days that can move to another day are left out */
const HMON={7:['Tishrei','תשרי'],8:['Cheshvan','חשון'],9:['Kislev','כסלו'],10:['Tevet','טבת'],11:['Shevat','שבט'],12:['Adar','אדר'],13:['Adar II','אדר ב׳'],1:['Nisan','ניסן'],2:['Iyar','אייר'],3:['Sivan','סיון'],4:['Tammuz','תמוז'],5:['Av','אב'],6:['Elul','אלול']};
const hleap=y=>(7*y+1)%19<7,hel=y=>{const m=Math.floor((235*y-234)/19),d=29*m+Math.floor((12084+13753*m)/25920);return(3*(d+1))%7<3?d+1:d},hny=y=>{const a=hel(y-1),b=hel(y),c=hel(y+1);return b+(c-b===356?2:b-a===382?1:0)};
/* days since 1 January 1970, from the calendar on the wall and not the clock */
const dayNo=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),HOFF=2092590;
function hebrew(n){const t=n+HOFF;let y=Math.floor(t/365.2468)+1;while(hny(y)>t)y--;while(hny(y+1)<=t)y++;const len=hny(y+1)-hny(y),L=hleap(y);let d=t-hny(y);
 for(const m of[7,8,9,10,11,12,...(L?[13]:[]),1,2,3,4,5,6]){const k=m===8?len%10===5?30:29:m===9?len%10===3?29:30:m===12?L?30:29:m===13?29:m%2?30:29;if(d<k)return{d:d+1,m,y,L};d-=k}}
const hnum=n=>{let s='';for(const[v,c]of[[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק']])while(n>=v){s+=c;n-=v}if(n===15||n===16)s+=n===15?'טו':'טז';else s+=['','י','כ','ל','מ','נ','ס','ע','פ','צ'][n/10|0]+['','א','ב','ג','ד','ה','ו','ז','ח','ט'][n%10];return s.length>1?s.slice(0,-1)+'״'+s.at(-1):s+'׳'};
const hname=h=>h.m===12&&h.L?['Adar I','אדר א׳']:HMON[h.m];
/* name, month, day, how many days */
const DAYS_UP=[['Rosh Hashanah',7,1,2],['Yom Kippur',7,10,1],['Sukkot',7,15,7],['Shemini Atzeret',7,22,2],['Chanukah',9,25,8],['Tu Bishvat',11,15,1],['Purim',12,14,1],['Pesach',1,15,8],['Lag BaOmer',2,18,1],['Shavuot',3,6,2]];
function upcoming(n){const out=[],seen=new Set();for(let i=-8;i<400&&out.length<3;i++){const h=hebrew(n+i),q=DAYS_UP.find(q=>q[2]===h.d&&(q[1]===12?h.L?13:12:q[1])===h.m);
  if(q&&i+q[3]>0)out.push([q[0],i,i+q[3]-1]);else if(i>=0&&!seen.has('rc')&&(h.d===30||h.d===1&&h.m!==7)){seen.add('rc');const nx=h.d===30?hebrew(n+i+1):h;out.push(['Rosh Chodesh '+hname(nx)[0],i,i])}}return out}
const civil=n=>{const d=new Date(n*864e5);return d.getUTCDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][d.getUTCMonth()]};
const luachPic=()=>{const h=hebrew(dayNo(new Date()));return`<div class="lua" style="left:${px(1333+668)};top:${px(262)};width:${px(66)};height:${px(84)};border-width:${px(1.6)};border-radius:${px(3)}" aria-hidden="true"><b style="font-size:${px(14)};padding:${px(3)} 0">${hname(h)[1]}</b><i style="font-size:${px(34)}">${hnum(h.d)}</i><small style="font-size:${px(12)};margin-bottom:${px(5)}">${h.d}</small></div>`};
function luach(){A.cloth();const n=dayNo(new Date()),h=hebrew(n),N=hname(h);
 panel(`<div class="lpg"><b dir="rtl" lang="he">${N[1]} ${hnum(h.y%1000)}</b><i dir="rtl" lang="he">${hnum(h.d)}</i><span>${h.d} ${N[0]} ${h.y}</span></div><h2>Today on my luach</h2><p>A Jewish day begins in the evening, so this one began last night.</p><div class="lup">${upcoming(n).map(q=>`<p><b>${q[0]}</b><span>${q[1]<=0?'Today':q[1]===1?'Tomorrow':civil(n+q[1])}</span></p>`).join('')}</div><small class="lsm">The fasts are in my shul’s luach.</small><button class="btn" data-x>Step back</button>`,null,1);on('[data-x]',()=>{shut();cap('')})}
