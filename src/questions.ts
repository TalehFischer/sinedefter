import {DICTIONARY_ROWS,TRANSLITERATED_ROWS} from './question-bank.ts';

export const LETTERS = [..."ABCÇDEƏFGHXİJKQLMNOÖPRSŞTUÜVYZ"];
export interface DictionarySource { volume: 1|2|3|4; pdfPage: number; year: 2006 }
export interface TransliterationSource { language: string; original: string }
export interface Question { letter: string; prompt: string; answer: string; accepted: string[]; source?: DictionarySource; transliteration?: TransliterationSource }

// Mənbə: Azərbaycan dilinin izahlı lüğəti, Şərq-Qərb, Bakı, 2006.
// İzahlar istifadəçinin təqdim etdiyi PDF-lərdən götürülüb; yalnız sütun/sətir
// bölünmələri və çıxarılmış mətnin Azərbaycan hərflərinin kodlaşdırması düzəldilib.
const rows = [
  ["A","Alt tərəfi yumru, saplaq tərəfi isə getdikcə incələşən şirin meyvə və bu meyvənin ağacı.","armud",1,136],
  ["B","Səmada toplanan su buxarı yığını.","bulud",1,356],
  ["C","Gediş-gəlişdən əmələ gələn ensiz, dar yol.","cığır",1,408],
  ["Ç","Günəşdən, yağışdan qorunmaq üçün əllə baş üstündə tutulan günlük; yağmurluq, zontik.","çətir",1,469],
  ["D","Yazı yazmaq, yaxud rəsm çəkmək üçün kitab şəklində tikilmiş eyniölçülü kağız dəstəsi.","dəftər",1,568],
  ["E","Bir dövləti başqa bir dövlətdə təmsil edən diplomatik nümayəndə; səfir.","elçi",2,15],
  ["Ə","Əli soyuqdan və s.-dən qorumaq üçün barmaqlı, ya barmaqsız əl geyimi.","əlcək",2,96],
  ["F","Rəng çəkmək, yapışqan sürtmək və s. üçün dəstəyə bərkidilmiş tük, qıl və. s. topasından ibarət alət.","fırça",2,187],
  ["G","Qarşısındakı şeylərin şəkillərini əks etdirən, xüsusi surətdə pardaqlanmış şüşə lövhə; ayna.","güzgü",2,315],
  ["H","Bağışlanan şey, bəxşiş, sovqat, töhfə, ərməğan.","hədiyyə",2,351],
  ["X","Divara vurmaq və ya döşəməyə salmaq üçün müxtəlif rəngli yun və ya iplik saplardan toxunmuş naxışlı döşənəcək.","xalça",2,414],
  ["İ","Tut yarpaqları ilə bəslənən barama qurdlarının əmələ gətirdiyi çox incə və parlaq tellər və bu tellərdən toxunan qiymətli parçalar.","ipək",2,562],
  ["J","Kitabça şəklində nəşr edilən dövri məcmuə.","jurnal",2,622],
  ["K","Üzərində hər hansı bir mətn olan vərəqlərin bir araya gətirilərək tikilib cildlənmiş nəşriyyat növü.","kitab",2,713],
  ["Q","Girib-çıxmaq üçün evin, yaxud barının və s.-nin divarında açıq yer, deşik, habelə bu deşiyi qapamaq üçün taxtadan, dəmirdən və s.-dən düzəldilən qurğu.","qapı",3,40],
  ["L","Müxtəlif növ və quruluşlu, işıq verən cihaz.","lampa",3,240],
  ["M","Hər hansı bir məqsədlə, yaxud bir şeyi xəbər verib bildirmək üçün yazılıb poçt və ya başqa vasitə ilə birinə göndərilən kağız.","məktub",3,328],
  ["N","Hər iki üzünə dəri çəkilmiş silindrik gövdəli zərb musiqi aləti.","nağara",3,445],
  ["O","Oturulan yer, üstündə oturmaq üçün şey, üstündə oturula biləcək hər şey.","oturacaq",3,531],
  ["Ö","Əti yeyilən vəhşi, ya əhli uzun boğazlı iri su quşu.","ördək",3,551],
  ["P","İşıq və hava gəlmək üçün evin və s. divarında açılan deşik və həmin deşiyi qapayan şüşəli çərçivə.","pəncərə",3,590],
  ["R","Bir şeyin işıq tonu.","rəng",3,649],
  ["S","Gecə-gündüzün iyirmi dörddə birini təşkil edən və 60 dəqiqədən ibarət olan vaxt ölçüsü vahidi.","saat",4,3],
  ["Ş","İçinə fitil qoyulmuş piyli maddələrdən hazırlanan silindrik işıq ləvazimi.","şam",4,187],
  ["T","Ağırlığı çəkib müəyyənləşdirmək üçün cihaz.","tərəzi",4,319],
  ["U","Öz təbiəti etibarilə günəşə bənzəyən və gecələr göydə parıldayaraq nöqtə kimi görünən göy cismi.","ulduz",4,399],
  ["Ü","Əsasən qızıldan qayrılan, bəzək üçün və ya evlilik rəmzi kimi barmağa taxılan halqa; barmaqlıq.","üzük",4,451],
  ["V","Müəyyən şəkildə və ölçüdə kəsilmiş kağız parçası, kağız təbəqəsi.","vərəq",4,477],
  ["Y","Ağac və s. bitkilərin yastı və cinslərinə görə müxtəlif şəkildə olan yaşıl rəngli tənəffüs orqanı.","yarpaq",4,543],
  ["Z","Vurulduqda xüsusi səs çıxarmaq üçün içərisində metal dili olan, ağzıgen, kəsik konusşəkilli mis və ya mis ərintisindən qayrılmış alət.","zəng",4,659]
] as const;

export const QUESTIONS: Question[] = rows.map(([letter,prompt,answer,volume,pdfPage]) => ({
  letter,prompt,answer,accepted:[],source:{volume,pdfPage,year:2006}
}));

export const QUESTION_BANK: Question[] = [
  ...QUESTIONS,
  ...DICTIONARY_ROWS.map(([letter,prompt,answer,volume,pdfPage])=>({
    letter,prompt,answer,accepted:[],source:{volume,pdfPage,year:2006 as const}
  })),
  ...TRANSLITERATED_ROWS.map(([letter,prompt,answer,language,original])=>({
    letter,prompt,answer,accepted:[],transliteration:{language,original}
  }))
];

// One question per selected letter, in alphabet order. Avoid the immediately
// preceding round's word whenever the bank contains an alternative.
export function selectRound(letters: readonly string[]=LETTERS, previousAnswers: readonly string[]=[], random: ()=>number=Math.random, bank: readonly Question[]=QUESTION_BANK): Question[] {
  const requested=new Set(letters);
  if(!requested.size||[...requested].some(letter=>!LETTERS.includes(letter)))throw new Error('Hərf seçimi etibarsızdır');
  const previous=new Set(previousAnswers);
  return LETTERS.filter(letter=>requested.has(letter)).map(letter=>{
    const pool=bank.filter(question=>question.letter===letter);
    if(!pool.length)throw new Error(`Sual tapılmadı: ${letter}`);
    const alternatives=pool.filter(q=>!previous.has(q.answer));
    const choices=alternatives.length?alternatives:pool;
    return choices[Math.min(choices.length-1,Math.max(0,Math.floor(random()*choices.length)))];
  });
}

