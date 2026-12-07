import { CHAPTERS, QUESTIONS } from '../src/data/course';
import { flatPages, narrationText } from '../src/lib/course';
import { spokenText } from '../src/lib/spoken';
import fs from 'fs';
const out:Record<string,string>={};const pack:Record<string,string>={};
for(const ch of CHAPTERS)for(const p of flatPages(ch)){if(p.page.type==='teach'){out[p.key]=spokenText(narrationText(p.page));pack[p.key]=ch.id}}
for(const q of QUESTIONS){const pid=q.id.split('-')[0].toLowerCase();out['q:'+q.id]=spokenText(q.stem);pack['q:'+q.id]=pack['r:'+q.id]=pid;out['r:'+q.id]=spokenText(q.rationale);for(const c of q.choices){out['c:'+q.id+':'+c.id]=spokenText(c.text);pack['c:'+q.id+':'+c.id]=pid}}
for(const l of 'abcdefgh'){out['letter:'+l]='Option '+l.toUpperCase()+'.';pack['letter:'+l]='common'}
fs.writeFileSync('narration-packs.json',JSON.stringify(pack));
fs.writeFileSync(process.argv[2] ?? 'narration-texts.json',JSON.stringify(out));
console.log(Object.keys(out).length, Object.values(out).reduce((a,b)=>a+b.length,0));
