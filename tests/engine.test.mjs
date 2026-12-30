import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {LETTERS,MAX_WORD_LENGTH,DICTIONARY_FILES,createQuestionPool,loadQuestionBank,selectRound} from '../src/questions.ts';
import {start,mark,select,tick,remaining,togglePause,undo,submit,normalize,isExact,oneEdit,DURATION} from '../src/engine.ts';

const payloads=DICTIONARY_FILES.map(name=>JSON.parse(readFileSync(new URL('../public/dictionaries/'+name,import.meta.url),'utf8')));
const QUESTION_BANK=createQuestionPool(payloads.slice(0,4),payloads[4]);
const fixtureWords=["armud","bulud","cığır","çətir","dəftər","elçi","əlcək","fırça","güzgü","hədiyyə","xalça","ipək","jurnal","kitab","qapı","lampa","məktub","nağara","oturacaq","ördək","pəncərə","rəng","saat","şam","tərəzi","ulduz","üzük","vərəq","yarpaq","zəng"];
const QUESTIONS=fixtureWords.map(word=>QUESTION_BANK.find(q=>q.answer===word));
test('alphabet and dictionary-sourced questions',()=>{assert.equal(LETTERS.length,30);assert.equal(QUESTIONS.length,30);assert.deepEqual(QUESTIONS.map(q=>q.letter),LETTERS);assert.equal(new Set(LETTERS).size,30);assert(!LETTERS.includes('Ğ'));assert(!LETTERS.includes('I'));assert(LETTERS.includes('İ'));for(const q of QUESTIONS){assert(isExact(q,q.answer));assert(q.source && q.source.pdfPage>0 && q.source.year===2006);assert([...q.answer].length<=MAX_WORD_LENGTH);assert.equal(q.answer[0].toLocaleUpperCase('az-AZ'),q.letter);assert(/^[a-zçğıöşüəı]+$/u.test(q.answer))} });
test('pass cycle and final status',()=>{let g=start('host','',QUESTIONS.slice(0,3),1000);g=mark(g,'pass','',1100);g=mark(g,'wrong','',1200);g=mark(g,'pass','',1300);assert.equal(g.phase,'review');assert.equal(g.index,0);assert.equal(select(g,1).index,0);g=select(g,2);g=mark(g,'correct','',1400);assert.equal(g.index,0);g=mark(g,'correct','',1500);assert.equal(g.phase,'finished');assert.deepEqual(g.statuses,['correct','wrong','correct'])});
test('timer, pause, restore and expiry',()=>{let g=start('solo','',QUESTIONS,1000);assert.equal(remaining(g,1000),DURATION);g=togglePause(g,11000);assert.equal(remaining(g,999999),DURATION-10000);g=togglePause(g,20000);assert.equal(remaining(g,20000),DURATION-10000);assert.equal(tick(g,20000+DURATION).phase,'finished')});
test('host undo does not move deadline',()=>{let g=start('host','',QUESTIONS,1000);const before=g.deadline;g=mark(g,'wrong','',3000);g=undo(g,4000);assert.equal(g.index,0);assert.equal(g.statuses[0],'pending');assert.equal(g.deadline,before)});
test('Azerbaijani case and one typo correction',()=>{assert.equal(normalize(' İPƏK '),'ipək');assert.equal(normalize('I'),'ı');assert(oneEdit('ALM','alma'));let g=start('solo','',QUESTIONS,1000);let r=submit(g,'armudd',1100);assert(r.warning);assert.equal(r.game.index,0);r=submit(r.game,'ARMUD',1150);assert.equal(r.game.statuses[0],'correct');g=start('solo','',QUESTIONS,1000);r=submit(g,'armudd',1100);r=submit(r.game,'armudd',1200);assert.equal(r.game.statuses[0],'wrong')});
test('loaded dictionary corpus is unique, complete, correctly sourced and supports 10-letter words',()=>{
  assert.equal(MAX_WORD_LENGTH,10);
  assert(QUESTION_BANK.length>1500);
  assert.equal(new Set(QUESTION_BANK.map(q=>normalize(q.answer))).size,QUESTION_BANK.length);
  for(const letter of LETTERS)assert(QUESTION_BANK.filter(q=>q.letter===letter).length>0,letter);
  assert(QUESTION_BANK.some(q=>[...q.answer].length===9));
  assert(QUESTION_BANK.some(q=>[...q.answer].length===10));
  for(const q of QUESTION_BANK){
    assert.equal(q.answer[0].toLocaleUpperCase('az-AZ'),q.letter,q.answer);
    assert([...q.answer].length<=MAX_WORD_LENGTH,q.answer);assert(/^[a-zçğıöşüə]+$/u.test(q.answer),q.answer);
    assert(q.prompt.length>0&&q.prompt.endsWith('.'),q.answer);
    assert.notEqual(Boolean(q.source),Boolean(q.transliteration),q.answer);
    if(q.source)assert(q.source.year===2006&&q.source.pdfPage>0);
    if(q.transliteration)assert(q.transliteration.language&&q.transliteration.original);
  }
});
test('each next round has one random question per letter and excludes previous answers',()=>{
  const first=selectRound(QUESTION_BANK,LETTERS,[],()=>0);
  const second=selectRound(QUESTION_BANK,LETTERS,first.map(q=>q.answer),()=>0);
  assert.deepEqual(first.map(q=>q.letter),LETTERS);
  assert.deepEqual(second.map(q=>q.letter),LETTERS);
  assert(first.every((q,i)=>q.answer!==second[i].answer));
  assert.equal(selectRound(QUESTION_BANK,LETTERS,[],()=>.9999).length,30);
});
test('custom letter selection is unique and ordered; empty or excluded letters are rejected',()=>{
  assert.deepEqual(selectRound(QUESTION_BANK,['Z','A','J','A'],[],()=>0).map(q=>q.letter),['A','J','Z']);
  assert.throws(()=>selectRound(QUESTION_BANK,[]));assert.throws(()=>selectRound(QUESTION_BANK,['Ğ']));assert.throws(()=>selectRound(QUESTION_BANK,['I']));
});
test('the current files define the question pool and length rule is applied at runtime',()=>{
  const changed=structuredClone(payloads);
  changed[0].entries.push(['abbbbbbbbb','Sınaq üçün on hərfli söz.',24]);
  changed[0].entries.push(['abbbbbbbbbb','Sınaq üçün on bir hərfli söz.',24]);
  changed[0].entries.push(['ğbbb','Sınaq üçün oyuna daxil olmayan hərf.',24]);
  changed[0].entries.push(['abbbbbbbbb','Təkrar qeyd.',24]);
  const bank=createQuestionPool(changed.slice(0,4),changed[4]);
  assert.equal(bank.filter(q=>q.answer==='abbbbbbbbb').length,1);
  assert(!bank.some(q=>q.answer==='abbbbbbbbbb'||q.answer==='ğbbb'));
  assert.equal(bank.length,QUESTION_BANK.length+1);
});
test('loadQuestionBank fetches all dictionary files using deployment base path and revalidation',async()=>{
  const requests=[];
  const fake=async(url,options)=>{
    requests.push([url,options.cache]);
    const idx=DICTIONARY_FILES.indexOf(url.split('/').at(-1));
    return {ok:idx>=0,json:async()=>payloads[idx]};
  };
  const bank=await loadQuestionBank('/sinedefter/',fake);
  assert.deepEqual(requests.map(r=>r[0]),DICTIONARY_FILES.map(f=>'/sinedefter/dictionaries/'+f));
  assert(requests.every(r=>r[1]==='no-cache'));
  assert.equal(bank.length,QUESTION_BANK.length);
  await assert.rejects(loadQuestionBank('/sinedefter/',async()=>({ok:false})));
});

