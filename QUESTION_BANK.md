# Dinamik lüğət mənbəyi

## Mənbə və fayllar

İstifadəçinin təqdim etdiyi Azərbaycan dilinin izahlı lüğəti (I–IV cildlər, Bakı, “Şərq-Qərb”, 2006) əsasında strukturlaşdırılmış oyun lüğəti hazırlanıb.

| Fayl | Məzmun |
| --- | --- |
| `public/dictionaries/volume-1.json` | A, B, C, Ç, D |
| `public/dictionaries/volume-2.json` | E, Ə, F, G, H, X, İ, J, K |
| `public/dictionaries/volume-3.json` | Q, L, M, N, O, Ö, P, R |
| `public/dictionaries/volume-4.json` | S, Ş, T, U, Ü, V, Y, Z |
| `public/dictionaries/transliterations.json` | J üçün ayrıca transliterasiyalar və oyun üçün yeni yazılmış izahlar |
| `public/dictionaries/word-metadata.json` | Hər sözün səviyyəsi, mövzusu və iki mənbə üzrə tezlik göstəricisi |

Hər lüğət faylında `schemaVersion: 1`, `source` (cild, nəşr ili) və `entries` sahələri var. `entries` massivində hər sətir `[söz, izah, pdfSəhifəsi]` formasındadır. PDF səhifəsi 1-dən başlayan PDF indeksidir, çap səhifəsi deyil. Transliterasiya faylında sətir `[söz, izah, dil, orijinalSöz]` formasındadır. Transliterasiyalar normativ Azərbaycan dili sözləri kimi təqdim olunmur.

## İşləmə qaydası

1. Oyun səhifəsi açıldıqda `loadQuestionBank` altı JSON faylını GitHub Pages-dən oxuyur; fayllar yenidən yoxlanır.
2. `createQuestionPool` sözləri Azərbaycan dili lokalinə görə normallaşdırır, cavabı başladığı hərfə görə qruplaşdırır, 10 hərfdən uzun, uyğun olmayan və təkrarlanan sözləri kənarlaşdırır.
3. `word-metadata.json` üzrə səviyyə və mövzu filtrləri tətbiq edilir; standart seçim yalnız 1–2-ci səviyyələrdəki sözlərdən ibarətdir.
4. Hər yeni turda `selectRound` seçilmiş hərflərin hər birinə dinamik təsadüfi sual götürür. Əvvəlki turdakı cavab mümkün olduqda təkrarlanmır.
5. Başlamış turun sualları sessiyada saxlanılır. Səhifə yenilənməsi və yenidən başlatma həmin turun suallarını dəyişdirmir.

Bu mexanizm PDF-in hər səhifə açılışında birbaşa parse edilməsinin qarşısını alır. PDF-lərdə şrift kodlaşdırması və iki sütunlu düzülüş var; strukturlaşdırılmış JSON daha az yükləmə həcmi, daha sürətli açılış və etibarlı seçim verir. Fayldakı məlumat dəyişdikdə kodu dəyişmədən növbəti açılışda yeni məlumat istifadə edilə bilər.

## Cari korpus

- 8 268 uyğun unikal söz: 8 243 izahlı lüğət qeydi, 25 əlavə transliterasiya.
- 1 502 söz 9 və ya 10 hərflidir. Maksimum uzunluq 10; 30 hərfin hamısında uyğun sözlər mövcuddur.
- 2 870 PDF səhifəsi nəzərdən keçirilib, əlavə olaraq J bölməsi əvvəlki mərhələdə ayrıca oxunub.
- Çıxarış tam müstəqil izahları seçir; kodlaşdırma və sətir/sütun qırılmaları normallaşdırılıb, şübhəli qeydlər, dublikatlar və avtomatik çıxarış zamanı defislə bölünmüş təriflər süzgəcdən keçirilib. Bu fayllar PDF-in bütün sözlərinin əskiksiz bir transkripsiyası deyil.
- Struktur və seçim testləri avtomatlaşdırılıb. Bütün təriflərin orijinal səhifə şəkilləri ilə əl ilə yoxlanılması hələ tamamlanmayıb.
- Sinonimlər lüğəti gələcəkdə mənaca təsdiqlənmiş alternativ cavablar üçün istifadə ediləcək, hazırda dinamik sual mənbəyi deyil.

## Sözlərin işlənmə səviyyəsi

Hər qeyd `[söz, səviyyə, mövzu, mətnTezliyi, sosialPaylaşımSayı]` formasındadır. Mənbələr:

- [LocalDoc/azerbaijani_words_frequency](https://huggingface.co/datasets/LocalDoc/azerbaijani_words_frequency), MIT olaraq qeyd edilmiş 80 000 söz-formalı tezlik cədvəli; AzTC mətn korpusundan alınmışdır. Sabitlənmiş versiya: `b4bfe4808437cd341f15854a19e0e24d46152ed7`.
- [hajili/azerbaijani_tweet_emotion_classification](https://huggingface.co/datasets/hajili/azerbaijani_tweet_emotion_classification), MIT olaraq qeyd edilmiş 2021-ci ilin 150 000 təmizlənmiş tviti. Sabitlənmiş versiya: `8f7224f7eff4c3bb62d9cc12d7b5058b302327e8`. Orijinal tvitlər repoya və oyuna daxil edilmir; yalnız hər sözün göründüyü paylaşım sayı saxlanılır.

| Səviyyə | Qeyd sayı |
|---|---:|
| Gündəlik | 864 |
| Ümumi | 1 031 |
| Çətin | 1 623 |
| Nadir və ixtisaslaşmış | 4 750 |

Standart pool 1 895 sözdür. Hər hərf üzrə, uyğun alternativlər olduqda 75% ehtimalla gündəlik, 25% ehtimalla ümumi səviyyədən söz götürülür. Əvvəlki turun cavabı alternativ varsa təkrarlanmır. Mövzu filtri hərf üzrə uyğun söz yoxdursa həmin hərfi deaktiv edir; avtomatik olaraq başqa mövzudan və ya nadir sözlərdən sual götürülmür. Filtr dəyişdikdə bütün uyğun hərflər seçilir.

Tezlik sözün geniş tanınmasının təxmini göstəricisidir, insanların biliyinin ölçülməsi deyil. Mətn korpusu daha çox yazılı mənbələri, sosial nümunə isə yalnız 2021-ci il tvitlərini əhatə edir. Söz-formaları dəqiq, Azərbaycan dilinin hərfləri qorunmaqla müqayisə olunur; şəkilçilər avtomatik kökə birləşdirilmir. Oyun üçün lüğətdəki izahın tanınan mənaya daha yaxın olmasına redaksiya süzgəci tətbiq edilir; məsələn, **biz** (deşici alət mənası), **rədd** (ayaq izi mənası) və **olacaq** (alın yazısı mənası) standartdan çıxarılıb. Bütün 8 268 izahın semantik mənası hələ əl ilə tam yoxlanmayıb. Mövzular izahdakı açar sözlər və redaksiya düzəlişləri ilə ilkin avtomatik təsnifatdır; qeyri-müəyyən sözlər digər ümumi sözlərdə qalır. Yeni təsnif edilməmiş sözlər standart oyuna avtomatik daxil edilmir.

Davamlı yeniləmə: `python -m pip install pyarrow==19.0.1` və `python scripts/classify_dictionary.py`. GitHub Actions-də `Classify dictionary words` workflow-u təsnifatın yenidən yaradılmasına və commit edilmiş JSON ilə müqayisəyə imkan verir.
