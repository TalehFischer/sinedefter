import type { Question } from './questions.ts';
export type Status = 'pending'|'correct'|'wrong'|'pass';
export type Mode = 'solo'|'host';
type Phase = 'first'|'review'|'paused'|'finished';
type Snapshot = {statuses: Status[]; index:number; phase:'first'|'review'; answers:string[]};
export interface Game { mode:Mode; name:string; questions:Question[]; statuses:Status[]; answers:string[]; index:number; phase:Phase; pausedFrom?:'first'|'review'; deadline:number; frozen:number; undo?:Snapshot; corrections:boolean[] }
export const DURATION = 420000;
export const normalize = (s:string) => s.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('az-AZ');
export function remaining(g:Game,now=Date.now()) { return g.phase==='finished'||g.phase==='paused'?g.frozen:Math.max(0,g.deadline-now); }
export function start(mode:Mode,name:string,questions:Question[],now=Date.now()):Game {
  if(!questions.length) throw new Error('Sual dəsti boşdur');
  return {mode,name,questions,statuses:questions.map(()=> 'pending'),answers:questions.map(()=>''),index:0,phase:'first',deadline:now+DURATION,frozen:DURATION,corrections:questions.map(()=>false)};
}
export function finish(g:Game,now=Date.now()):Game { if(g.phase==='finished')return g; return {...g,phase:'finished',frozen:remaining(g,now),undo:undefined}; }
export function tick(g:Game,now=Date.now()):Game { return g.phase!=='paused'&&g.phase!=='finished'&&remaining(g,now)===0?finish(g,now):g; }
export function togglePause(g:Game,now=Date.now()):Game {
  if(g.phase==='finished')return g;
  if(g.phase==='paused')return {...g,phase:g.pausedFrom??'first',deadline:now+g.frozen,pausedFrom:undefined};
  if(remaining(g,now)===0)return finish(g,now);
  return {...g,pausedFrom:g.phase,phase:'paused',frozen:remaining(g,now)};
}
export function select(g:Game,index:number):Game {
  return g.phase==='review'&&g.statuses[index]==='pass'?{...g,index}:g;
}
export function mark(g:Game,status:Exclude<Status,'pending'>,answer='',now=Date.now()):Game {
  g=tick(g,now); if(g.phase==='finished'||g.phase==='paused')return g;
  if(g.statuses[g.index]==='correct'||g.statuses[g.index]==='wrong')return g;
  const snapshot:Snapshot={statuses:[...g.statuses],index:g.index,phase:g.phase,answers:[...g.answers]};
  const statuses=[...g.statuses]; statuses[g.index]=status;
  const answers=[...g.answers]; answers[g.index]=answer;
  const next={...g,statuses,answers,undo:g.mode==='host'?snapshot:undefined};
  if(statuses.every(s=>s==='correct'||s==='wrong'))return finish(next,now);
  if(g.phase==='first'&&g.index<g.statuses.length-1)return {...next,index:g.index+1};
  const after=statuses.findIndex((s,i)=>i>g.index&&s==='pass');
  const first=statuses.findIndex(s=>s==='pass');
  return {...next,phase:'review',index:after>=0?after:first};
}
export function undo(g:Game,now=Date.now()):Game {
  g=tick(g,now); if(g.mode!=='host'||!g.undo||g.phase==='paused'||g.phase==='finished')return g;
  return {...g,...g.undo,undo:undefined};
}
export function isExact(q:Question,answer:string):boolean {
  const value=normalize(answer);
  return !!value&&[q.answer,...q.accepted].some(a=>normalize(a)===value&&value.startsWith(normalize(q.letter)));
}
export function oneEdit(a:string,b:string):boolean {
  const x=[...normalize(a)],y=[...normalize(b)];
  if(Math.min(x.length,y.length)<3||Math.max(x.length,y.length)<4||Math.abs(x.length-y.length)>1)return false;
  if(x.length===y.length){
    const mismatch=x.map((c,i)=>c!==y[i]?i:-1).filter(i=>i>=0);
    return mismatch.length===1||(mismatch.length===2&&mismatch[1]===mismatch[0]+1&&x[mismatch[0]]===y[mismatch[1]]&&x[mismatch[1]]===y[mismatch[0]]);
  }
  const [short,long]=x.length<y.length?[x,y]:[y,x];let i=0,j=0,edits=0;
  while(i<short.length&&j<long.length){if(short[i]===long[j]){i++;j++;}else{edits++;j++;if(edits>1)return false;}}
  return true;
}
export function submit(g:Game,value:string,now=Date.now()):{game:Game;warning:boolean} {
  g=tick(g,now);if(g.phase==='finished'||g.phase==='paused'||!value.trim())return {game:g,warning:false};
  const q=g.questions[g.index];
  if(isExact(q,value))return {game:mark(g,'correct',value,now),warning:false};
  if(!g.corrections[g.index]&&[q.answer,...q.accepted].some(a=>oneEdit(value,a))){
    const corrections=[...g.corrections];corrections[g.index]=true;
    return {game:{...g,corrections},warning:true};
  }
  return {game:mark(g,'wrong',value,now),warning:false};
}
