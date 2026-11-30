import {students} from './data.js';
export function createState(){return {students:students.map((s,i)=>({...s,name:'Aluno Exemplo '+String(i+1).padStart(2,'0'),enrolled:i!==2})),payments:students.slice(0,6).map((s,i)=>({id:i+1,student:s.id,value:390,paid:i<3}))};}
export function register(state,name,unit){if(!name.trim()||name.trim().length>60)throw Error('Informe um nome fictício de até 60 caracteres.');const id=Math.max(0,...state.students.map(s=>s.id))+1;state.students.push({id,name:name.trim(),unit,group:'A definir',grade:0,attendance:100,enrolled:false});return id;}
export function enroll(state,id,group){const s=state.students.find(s=>s.id===id);if(!s||!['6º A','7º A','8º A'].includes(group))throw Error('Selecione uma turma válida.');s.group=group;s.enrolled=true;}
export function saveGrade(state,id,grade){if(!Number.isFinite(grade)||grade<0||grade>10)throw Error('A nota precisa estar entre 0 e 10.');const s=state.students.find(s=>s.id===id);if(!s)throw Error('Registro não encontrado.');s.grade=grade;}
export function settle(state,id){const p=state.payments.find(p=>p.id===id);if(!p)throw Error('Parcela não encontrada.');p.paid=true;}
