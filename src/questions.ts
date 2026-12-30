import {attachWordProfiles,type WordProfile} from './word-profile.ts';

export const LETTERS = [..."ABCÇDEƏFGHXİJKQLMNOÖPRSŞTUÜVYZ"];
export const MAX_WORD_LENGTH = 10;
export interface DictionarySource { volume: 1|2|3|4; pdfPage: number; year: 2006 }
export interface TransliterationSource { language: string; original: string }
export interface Question { letter: string; prompt: string; answer: string; accepted: string[]; source?: DictionarySource; transliteration?: TransliterationSource; profile?: WordProfile }

export const DICTIONARY_FILES = ['volume-1.json','volume-2.json','volume-3.json','volume-4.json','transliterations.json'] as const;
export const WORD_METADATA_FILE = 'word-metadata.json';
const normalizeWord = (word:string)=>word.normalize('NFC').trim().toLocaleLowerCase('az-AZ');
function object(value:unknown):Record<string,unknown>{
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Lüğət faylının strukturu etibarsızdır');
  return value as Record<string,unknown>;
}
function entries(payload:unknown):{data:Record<string,unknown>;rows:unknown[]} {
  const data=object(payload);
  if(data.schemaVersion!==1||!Array.isArray(data.entries))throw new Error('Lüğət faylının versiyası və ya söz siyahısı etibarsızdır');
  return {data,rows:data.entries};
}
function rowParts(row:unknown, length:number):unknown[] {
  if(!Array.isArray(row)||row.length!==length)throw new Error('Lüğət qeydi etibarsızdır');
  return row;
}
function makeQuestion(word:unknown,definition:unknown):Question|null {
  if(typeof word!=='string'||typeof definition!=='string'||!definition.trim())throw new Error('Söz və ya izah etibarsızdır');
  const answer=normalizeWord(word);
  const letter=answer[0]?.toLocaleUpperCase('az-AZ');
  // The source files are dictionaries, not preassembled rounds. The engine
  // derives the eligible questions from the current word-length and alphabet rules.
  if(!letter||!LETTERS.includes(letter)||!/^[a-zçğıöşüə]+$/u.test(answer)||[...answer].length>MAX_WORD_LENGTH)return null;
  return {letter,answer,prompt:definition,accepted:[]};
}

export function createQuestionPool(dictionaries:readonly unknown[], transliterations:unknown):Question[] {
  if(dictionaries.length!==4)throw new Error('Dörd lüğət cildi tələb olunur');
  const pool:Question[]=[];
  const seen=new Set<string>();
  function add(q:Question|null) {if(q&&!seen.has(q.answer)){seen.add(q.answer);pool.push(q)}}
  for(let i=0;i<dictionaries.length;i++){
    const {data,rows}=entries(dictionaries[i]);
    const source=object(data.source);
    const volume=(i+1) as DictionarySource['volume'];
    if(source.volume!==volume||source.year!==2006)throw new Error('Lüğət cildi və ya nəşr ili etibarsızdır');
    for(const row of rows){
      const [word,definition,page]=rowParts(row,3);
      if(typeof page!=='number'||!Number.isInteger(page)||page<1)throw new Error('Lüğət səhifəsi etibarsızdır');
      const q=makeQuestion(word,definition);
      if(q)add({...q,source:{volume,pdfPage:page,year:2006}});
    }
  }
  for(const row of entries(transliterations).rows){
    const [word,definition,language,original]=rowParts(row,4);
    if(typeof language!=='string'||!language.trim()||typeof original!=='string'||!original.trim())throw new Error('Transliterasiya mənbəyi etibarsızdır');
    const q=makeQuestion(word,definition);
    if(q)add({...q,transliteration:{language,original}});
  }
  if(LETTERS.some(letter=>!pool.some(q=>q.letter===letter)))throw new Error('Bəzi hərflər üçün uyğun söz tapılmadı');
  return pool;
}

/** Load the dictionary data at runtime, revalidating the files each page visit. */
export async function loadQuestionBank(baseUrl:string,fetcher:typeof fetch=fetch):Promise<Question[]> {
  const base=baseUrl.endsWith('/')?baseUrl:baseUrl+'/';
  const payloads=await Promise.all([...DICTIONARY_FILES,WORD_METADATA_FILE].map(async file=>{
    const response=await fetcher(base+'dictionaries/'+file,{cache:'no-cache'});
    if(!response.ok)throw new Error('Lüğət faylı yüklənmədi: '+file);
    return response.json() as Promise<unknown>;
  }));
  return attachWordProfiles(createQuestionPool(payloads.slice(0,4),payloads[4]),payloads[5]);
}

/** Select a randomized question for each selected letter from the loaded corpus. */
export function selectRound(bank:readonly Question[],letters:readonly string[]=LETTERS,previousAnswers:readonly string[]=[],random:()=>number=Math.random,preferFamiliar=false):Question[] {
  const requested=new Set(letters);
  if(!requested.size||[...requested].some(letter=>!LETTERS.includes(letter)))throw new Error('Hərf seçimi etibarsızdır');
  const previous=new Set(previousAnswers.map(normalizeWord));
  return LETTERS.filter(letter=>requested.has(letter)).map(letter=>{
    const pool=bank.filter(question=>question.letter===letter);
    if(!pool.length)throw new Error(`Sual tapılmadı: ${letter}`);
    const alternatives=pool.filter(q=>!previous.has(q.answer));
    let choices=alternatives.length?alternatives:pool;
    if(preferFamiliar){
      const daily=choices.filter(q=>q.profile?.level===1),general=choices.filter(q=>q.profile?.level===2);
      // Ordinary mode prioritizes conversational words without eliminating general ones.
      if(daily.length&&general.length)choices=random()<0.75?daily:general;
      else if(daily.length)choices=daily;
      else if(general.length)choices=general;
    }
    return choices[Math.min(choices.length-1,Math.max(0,Math.floor(random()*choices.length)))];
  });
}

