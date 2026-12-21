const assert=require('assert'),fs=require('fs'),path=require('path');
const I=require('./site/icons.js');assert(Object.keys(I.ICONS).length>=24);
for(const n of ['diaryChart','trophy','chart','ticket','wallet','target','percent','clock','trash','download','upload','sparkles','arrow'])assert(I.ICONS[n],n);
const src=['index.html','icons.js','sw.js'].map(f=>fs.readFileSync(path.join(__dirname,'site',f),'utf8')).join('\n');
assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(src),'emoji left');
assert(src.includes('bet-diary-pwa-v8')&&src.includes('./icons.js')&&src.includes('data-l="Pick"'));
for(const m of src.matchAll(/data-icon="([A-Za-z]+)"/g))assert(I.ICONS[m[1]],'unregistered '+m[1]);
console.log(`Bet Diary icon tests passed (${Object.keys(I.ICONS).length} icons)`);
