const assert = require('node:assert/strict');
const fs = require('node:fs');
const {hebrew,hname,hnum,luachNext} = new Function(fs.readFileSync('src/items/wall-luach.js','utf8')+';return {hebrew,hname,hnum,luachNext}')();
const fmt = new Intl.DateTimeFormat('en-GB-u-ca-hebrew',{dateStyle:'long',timeZone:'UTC'});
assert.equal(fmt.resolvedOptions().calendar,'hebrew');
const day=86400000;
let count=0;
for(let t=Date.UTC(2000,0,1);t<Date.UTC(2111,0,1);t+=day){
  const h=hebrew(t/day);
  const expected=fmt.format(t).replace('Tishri','Tishrei').replace('Heshvan','Cheshvan').replace('Tammuz','Tamuz').replace('Iyyar','Iyar');
  assert.equal(h.d+' '+hname(h)[0]+' '+h.y,expected);
  count++;
}
assert.equal(hnum(15),'ט״ו');
assert.equal(hnum(16),'ט״ז');
assert.equal(hnum(787),'תשפ״ז');
assert.match(luachNext(Date.UTC(2024,1,1)/day),/14 Adar II/);
console.log(count+' dates verified');
