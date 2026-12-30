# Sual bankı — mənbə və seçim qaydaları

## Mənbə

Azərbaycan dilinin izahlı lüğəti, dörd cilddə, I–IV cildlər, Bakı, “Şərq-Qərb”, 2006. Dörd cildin PDF-lərini istifadəçi təqdim edib:

- I: A, B, C, Ç, D
- II: E, Ə, F, G, H, X, İ, J, K
- III: Q, L, M, N, O, Ö, P, R
- IV: S, Ş, T, U, Ü, V, Y, Z

İstifadəçi həmçinin Azərbaycan dilinin sinonimlər lüğətini təqdim edib. Bu lüğət alternativ cavabların ayrıca məna baxımından yoxlanması üçün istifadə ediləcək; bütün sinonimlər avtomatik düzgün cavab sayılmayacaq.

## Bankın tərkibi

- 30 hərf × 50 unikal sual = 1 500 sual.
- 1 475 sual: izahlı lüğətdən seçilmiş təriflər.
- 25 sual: J hərfini tamamlamaq üçün, istifadəçinin göstərişi ilə başqa dillərdən transliterasiya edilmiş sözlər. Bu sualların izahları oyun üçün ayrıca yazılıb, lüğət sitatı kimi təqdim edilmir. `transliteration` sahəsində ilkin dil və orijinal söz saxlanılır. Transliterasiya sözləri normativ Azərbaycan dili sözləri kimi təqdim olunmur.
- Lüğət suallarında `source` sahəsində cild, nəşr ili, PDF səhifəsi saxlanılır. `pdfPage` PDF-in 1-dən başlayan səhifə indeksidir, çap səhifəsi deyil.
- Məlumatlar `src/questions.ts` və `src/question-bank.ts` fayllarındadır.

## Seçim meyarları

- Cavab maksimum 8 hərfli, bir söz olmalıdır; uzunluq Azərbaycan əlifbasının Unicode hərfləri üzrə hesablanır.
- Cavab turun seçilmiş hərfi ilə başlamalıdır. Ğ və I/ı başlanğıc hərfləri kimi oyunda ayrıca istifadə edilmir.
- Lüğət təriflərinin sözləri dəyişdirilmir; tam və müstəqil izah seçilir, qrammatik və etimoloji etiketlər və nümunə cümlələri daxil edilmir.
- PDF-dəki Azərbaycan hərflərinin kodlaşdırması və sətir/sütun qırılmaları normallaşdırılır. Avtomatik seçim zamanı lüğət mətnindəki izah və sözün nümunələrdə görünməsi yoxlanır. Sətir sonunda defislə bölünmüş təriflər avtomatik seçimdən çıxarılıb; J bölməsi ayrıca əl ilə oxunub.
- Bank struktur baxımından avtomatik testlərlə yoxlanıb (say, bütün hərflər, unikal cavablar, uzunluq, mənbə, yeni tur seçimi). Bütün 1 475 tərifin səhifə şəkilləri ilə mətn-mətn əl ilə tutuşdurulması hələ tamamlanmayıb; mümkün PDF çıxarış xətaları oyun sınaqlarında əlavə redaktə edilə bilər.
- Yeni tur təsadüfi seçim edir və mümkün olduqda əvvəlki turdakı cavabı götürmür; "Yenidən başlat" eyni sualları saxlayır.
