import test from 'node:test';
import assert from 'node:assert/strict';
import {QUESTIONS,LETTERS,QUESTION_BANK,selectRound} from '../src/questions.ts';
import {start,mark,select,tick,remaining,togglePause,undo,submit,normalize,isExact,oneEdit,DURATION} from '../src/engine.ts';
test('alphabet and dictionary-sourced questions',()=>{assert.equal(LETTERS.length,30);assert.equal(QUESTIONS.length,30);assert.deepEqual(QUESTIONS.map(q=>q.letter),LETTERS);assert.equal(new Set(LETTERS).size,30);assert(!LETTERS.includes('Ğ'));assert(!LETTERS.includes('I'));assert(LETTERS.includes('İ'));for(const q of QUESTIONS){assert(isExact(q,q.answer));assert(q.source && q.source.pdfPage>0 && q.source.year===2006);assert([...q.answer].length<=8);assert.equal(q.answer[0].toLocaleUpperCase('az-AZ'),q.letter);assert(/^[a-zçğıöşüəı]+$/u.test(q.answer))} });
test('pass cycle and final status',()=>{let g=start('host','',QUESTIONS.slice(0,3),1000);g=mark(g,'pass','',1100);g=mark(g,'wrong','',1200);g=mark(g,'pass','',1300);assert.equal(g.phase,'review');assert.equal(g.index,0);assert.equal(select(g,1).index,0);g=select(g,2);g=mark(g,'correct','',1400);assert.equal(g.index,0);g=mark(g,'correct','',1500);assert.equal(g.phase,'finished');assert.deepEqual(g.statuses,['correct','wrong','correct'])});
test('timer, pause, restore and expiry',()=>{let g=start('solo','',QUESTIONS,1000);assert.equal(remaining(g,1000),DURATION);g=togglePause(g,11000);assert.equal(remaining(g,999999),DURATION-10000);g=togglePause(g,20000);assert.equal(remaining(g,20000),DURATION-10000);assert.equal(tick(g,20000+DURATION).phase,'finished')});
test('host undo does not move deadline',()=>{let g=start('host','',QUESTIONS,1000);const before=g.deadline;g=mark(g,'wrong','',3000);g=undo(g,4000);assert.equal(g.index,0);assert.equal(g.statuses[0],'pending');assert.equal(g.deadline,before)});
test('Azerbaijani case and one typo correction',()=>{assert.equal(normalize(' İPƏK '),'ipək');assert.equal(normalize('I'),'ı');assert(oneEdit('ALM','alma'));let g=start('solo','',QUESTIONS,1000);let r=submit(g,'armudd',1100);assert(r.warning);assert.equal(r.game.index,0);r=submit(r.game,'ARMUD',1150);assert.equal(r.game.statuses[0],'correct');g=start('solo','',QUESTIONS,1000);r=submit(g,'armudd',1100);r=submit(r.game,'armudd',1200);assert.equal(r.game.statuses[0],'wrong')});
test('expanded bank: 50 unique entries per letter, valid sources and word lengths',()=>{
  assert.equal(QUESTION_BANK.length,1500);
  assert.equal(new Set(QUESTION_BANK.map(q=>normalize(q.answer))).size,1500);
  for(const letter of LETTERS)assert.equal(QUESTION_BANK.filter(q=>q.letter===letter).length,50,letter);
  for(const q of QUESTION_BANK){
    assert.equal(q.answer[0].toLocaleUpperCase('az-AZ'),q.letter,q.answer);
    assert([...q.answer].length<=8,q.answer);assert(/^[a-zçğıöşüə]+$/u.test(q.answer),q.answer);
    assert(q.prompt.length>0&&q.prompt.endsWith('.'),q.answer);
    assert.notEqual(Boolean(q.source),Boolean(q.transliteration),q.answer);
    if(q.source){assert(q.source.year===2006&&q.source.pdfPage>0)}
    if(q.transliteration){assert(q.transliteration.language&&q.transliteration.original)}
  }
  assert.equal(QUESTION_BANK.filter(q=>q.source).length,1475);
  assert.equal(QUESTION_BANK.filter(q=>q.transliteration).length,25);
});
test('each new round uses one question per letter and excludes last-round answers',()=>{
  const first=selectRound(LETTERS,[],()=>0);
  const second=selectRound(LETTERS,first.map(q=>q.answer),()=>0);
  assert.deepEqual(first.map(q=>q.letter),LETTERS);
  assert.deepEqual(second.map(q=>q.letter),LETTERS);
  assert(first.every((q,i)=>q.answer!==second[i].answer));
  assert.equal(selectRound(LETTERS,[],()=>.9999).length,30);
});
test('custom letter selection is unique and ordered; empty or excluded letters are rejected',()=>{
  assert.deepEqual(selectRound(['Z','A','J','A'],[],()=>0).map(q=>q.letter),['A','J','Z']);
  assert.throws(()=>selectRound([]));assert.throws(()=>selectRound(['Ğ']));assert.throws(()=>selectRound(['I']));
});

