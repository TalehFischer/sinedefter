import type {Question} from './questions.ts';

export const USAGE_OPTIONS = [
  ['standard','Gündəlik və ümumi (tövsiyə)'],
  ['daily','Gündəlik'],
  ['general','Ümumi'],
  ['challenging','Çətin'],
  ['rare','Nadir və ixtisaslaşmış'],
  ['all','Bütün sözlər'],
] as const;
export type UsageMode = typeof USAGE_OPTIONS[number][0];
export const TOPIC_OPTIONS = [
  ['all','Bütün mövzular'],
  ['daily','Məişət'],
  ['food','Yemək və içki'],
  ['nature','Təbiət'],
  ['health','Sağlamlıq və bədən'],
  ['technology','Texnologiya'],
  ['sports','İdman'],
  ['culture','Mədəniyyət'],
  ['society','Cəmiyyət və iqtisadiyyat'],
  ['education','Təhsil və elm'],
  ['transport','Nəqliyyat'],
  ['emotion','Hisslər və münasibətlər'],
  ['general','Digər ümumi sözlər'],
] as const;
export type TopicFilter = typeof TOPIC_OPTIONS[number][0];
export type WordCategory = Exclude<TopicFilter,'all'>;
export type WordLevel = 1|2|3|4;
export interface WordProfile {level:WordLevel;category:WordCategory;textFrequency:number;socialPosts:number}
export const LEVEL_LABELS:Record<WordLevel,string>={1:'Gündəlik',2:'Ümumi',3:'Çətin',4:'Nadir'};
export const TOPIC_LABELS=Object.fromEntries(TOPIC_OPTIONS) as Record<TopicFilter,string>;

export function attachWordProfiles(bank:readonly Question[], payload:unknown):Question[]{
  if(!payload||typeof payload!=='object')throw new Error('Söz təsnifatı etibarsızdır');
  const data=payload as {schemaVersion?:unknown; entries?:unknown};
  if(data.schemaVersion!==1||!Array.isArray(data.entries))throw new Error('Söz təsnifatının versiyası etibarsızdır');
  const profiles=new Map<string,WordProfile>();
  for(const row of data.entries){
    if(!Array.isArray(row)||row.length!==5)throw new Error('Söz təsnifatı qeydi etibarsızdır');
    const [word,level,category,textFrequency,socialPosts]=row;
    if(typeof word!=='string'||!word||![1,2,3,4].includes(level)||!TOPIC_OPTIONS.some(([key])=>key===category&&key!=='all')||!Number.isSafeInteger(textFrequency)||textFrequency<0||!Number.isSafeInteger(socialPosts)||socialPosts<0)throw new Error('Söz təsnifatı atributları etibarsızdır');
    const key=word.normalize('NFC').toLocaleLowerCase('az-AZ');
    if(profiles.has(key))throw new Error('Təkrar söz təsnifatı');
    profiles.set(key,{level:level as WordLevel,category:category as WordCategory,textFrequency,socialPosts});
  }
  return bank.map(q=>({...q,profile:profiles.get(q.answer)}));
}

/** Unknown words never enter ordinary modes automatically. */
export function filterQuestionBank(bank:readonly Question[],usage:UsageMode='standard',topic:TopicFilter='all'):Question[]{
  return bank.filter(q=>{
    const level=q.profile?.level;
    if(topic!=='all'&&q.profile?.category!==topic)return false;
    switch(usage){
      case 'standard': return level===1||level===2;
      case 'daily': return level===1;
      case 'general': return level===2;
      case 'challenging': return level===3;
      case 'rare': return level===4||level===undefined;
      case 'all': return true;
    }
  });
}

