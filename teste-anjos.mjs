// Confere a tabela dos 72 anjos: roda com `node teste-anjos.mjs`
import {readFileSync} from 'fs';
const src = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const pega = re => src.match(re)[0];
const {ANJOS, anjoDe} = new Function(pega(/const ANJOS = \[[\s\S]*?\];/)+pega(/const k = [^\n]*/)+'\n'+pega(/function anjoDe[\s\S]*?\n}/)+';return {ANJOS,anjoDe}')();
const assert = (c,m)=>{ if(!c){console.error('FALHOU',m);process.exit(1)} };
assert(ANJOS.length===72,'72 anjos');
const casos = [[3,21,'Vehuiah'],[3,20,'Mumiah'],[1,1,'Nemamiah'],[2,29,'Habuhiah'],[12,31,'Poiel'],[3,25,'Vehuiah'],[3,26,'Jeliel'],[10,19,'Mikael'],[6,21,'Caliel'],[8,28,'Lecabel']];
for (const [m,d,n] of casos) assert(ANJOS[anjoDe(m,d)][0]===n, `${d}/${m} -> ${ANJOS[anjoDe(m,d)][0]} (esperado ${n})`);
// todo dia do ano cai em algum anjo e os 72 aparecem
const vistos = new Set();
for (let t=new Date(2024,0,1); t.getFullYear()===2024; t.setDate(t.getDate()+1)) vistos.add(anjoDe(t.getMonth()+1,t.getDate()));
assert(vistos.size===72,'os 72 aparecem no ano, vi '+vistos.size);
console.log('ok: 72 anjos, 366 dias cobertos');
