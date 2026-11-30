// Amostra inteiramente fictícia, criada para este portfólio.
export const students=[
{id:1,name:'Estudante 01',unit:'Horizonte',group:'6º A',grade:8.4,attendance:96},
{id:2,name:'Estudante 02',unit:'Horizonte',group:'6º A',grade:7.2,attendance:90},
{id:3,name:'Estudante 03',unit:'Horizonte',group:'7º A',grade:6.1,attendance:82},
{id:4,name:'Estudante 04',unit:'Horizonte',group:'7º A',grade:8.7,attendance:97},
{id:5,name:'Estudante 05',unit:'Horizonte',group:'8º A',grade:7.8,attendance:92},
{id:6,name:'Estudante 06',unit:'Horizonte',group:'8º A',grade:6.8,attendance:71},
{id:7,name:'Estudante 07',unit:'Jardim',group:'6º A',grade:9.1,attendance:98},
{id:8,name:'Estudante 08',unit:'Jardim',group:'6º A',grade:7.6,attendance:89},
{id:9,name:'Estudante 09',unit:'Jardim',group:'7º A',grade:8.2,attendance:95},
{id:10,name:'Estudante 10',unit:'Jardim',group:'7º A',grade:5.9,attendance:73},
{id:11,name:'Estudante 11',unit:'Jardim',group:'8º A',grade:8.5,attendance:94},
{id:12,name:'Estudante 12',unit:'Jardim',group:'8º A',grade:7.3,attendance:91}];
export const attention=s=>s.grade<7||s.attendance<75;
export function summarize(rows){const n=rows.length;return {total:n,grade:n?rows.reduce((s,r)=>s+r.grade,0)/n:0,attendance:n?rows.reduce((s,r)=>s+r.attendance,0)/n:0,risk:rows.filter(attention).length};}
export function selectStudents(unit,query=''){const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return students.filter(s=>(unit==='all'||s.unit===unit)&&norm(s.name+' '+s.group).includes(norm(query)));}
export function csv(rows){const q=s=>'"'+String(s).replaceAll('"','""')+'"';return '\ufeff'+[['Estudante','Turma','Unidade','Nota','Frequência (%)','Situação'],...rows.map(s=>[s.name,s.group,s.unit,s.grade.toFixed(1).replace('.',','),s.attendance,attention(s)?'Atenção':'Regular'])].map(r=>r.map(q).join(';')).join('\r\n');}
