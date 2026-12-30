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

Hər lüğət faylında `schemaVersion: 1`, `source` (cild, nəşr ili) və `entries` sahələri var. `entries` massivində hər sətir `[söz, izah, pdfSəhifəsi]` formasındadır. PDF səhifəsi 1-dən başlayan PDF indeksidir, çap səhifəsi deyil. Transliterasiya faylında sətir `[söz, izah, dil, orijinalSöz]` formasındadır. Transliterasiyalar normativ Azərbaycan dili sözləri kimi təqdim olunmur.

## İşləmə qaydası

1. Oyun səhifəsi açıldıqda `loadQuestionBank` beş JSON faylını GitHub Pages-dən oxuyur; fayllar yenidən yoxlanır.
2. `createQuestionPool` sözləri Azərbaycan dili lokalinə görə normallaşdırır, cavabı başladığı hərfə görə qruplaşdırır, 10 hərfdən uzun, uyğun olmayan və təkrarlanan sözləri kənarlaşdırır.
3. Hər yeni turda `selectRound` seçilmiş hərflərin hər birinə dinamik təsadüfi sual götürür. Əvvəlki turdakı cavab mümkün olduqda təkrarlanmır.
4. Başlamış turun sualları sessiyada saxlanılır. Səhifə yenilənməsi və yenidən başlatma həmin turun suallarını dəyişdirmir.

Bu mexanizm PDF-in hər səhifə açılışında birbaşa parse edilməsinin qarşısını alır. PDF-lərdə şrift kodlaşdırması və iki sütunlu düzülüş var; strukturlaşdırılmış JSON daha az yükləmə həcmi, daha sürətli açılış və etibarlı seçim verir. Fayldakı məlumat dəyişdikdə kodu dəyişmədən növbəti açılışda yeni məlumat istifadə edilə bilər.

## Cari korpus

- 8 268 uyğun unikal söz: 8 243 izahlı lüğət qeydi, 25 əlavə transliterasiya.
- 1 502 söz 9 və ya 10 hərflidir. Maksimum uzunluq 10; 30 hərfin hamısında uyğun sözlər mövcuddur.
- 2 870 PDF səhifəsi nəzərdən keçirilib, əlavə olaraq J bölməsi əvvəlki mərhələdə ayrıca oxunub.
- Çıxarış tam müstəqil izahları seçir; kodlaşdırma və sətir/sütun qırılmaları normallaşdırılıb, şübhəli qeydlər, dublikatlar və avtomatik çıxarış zamanı defislə bölünmüş təriflər süzgəcdən keçirilib. Bu fayllar PDF-in bütün sözlərinin əskiksiz bir transkripsiyası deyil.
- Struktur və seçim testləri avtomatlaşdırılıb. Bütün təriflərin orijinal səhifə şəkilləri ilə əl ilə yoxlanılması hələ tamamlanmayıb.
- Sinonimlər lüğəti gələcəkdə mənaca təsdiqlənmiş alternativ cavablar üçün istifadə ediləcək, hazırda dinamik sual mənbəyi deyil.
