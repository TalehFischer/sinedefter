# Sinədəftər

Azərbaycan dilində söz izahları əsasında oynanılan interaktiv viktorina.

## Layihənin vəziyyəti

Oyun hər açılışda `public/dictionaries/` qovluğundakı dörd lüğət JSON faylını və ayrıca transliterasiya və söz təsnifatı fayllarını oxuyur. Cari məlumatlar 8 268 uyğun sözdən ibarətdir: 8 243 lüğət qeydi, 25 transliterasiya. Maksimum cavab uzunluğu 10 hərfdir. Hər yeni turda seçilmiş hərflərin hər biri üçün cari lüğətdən təsadüfi söz və izah seçilir; mümkün olduqda əvvəlki turdakı sözlər təkrarlanmır. Standart tur gündəlik və ümumi səviyyədəki 1 895 sözdən seçir (864 gündəlik, 1 031 ümumi); bütün 30 hərf mövcuddur. Söz səviyyəsi və mövzu filtrləri ilə digər sözlərdən də tur qurmaq olar. Əvvəlki sabit 50 sual/hərf məhdudiyyəti yoxdur. Mümkün PDF çıxarış xətaları sonrakı məzmun yoxlamasında redaktə oluna bilər; hazır set redaktoru və təsdiqlənmiş sinonimlər növbəti mərhələlərdir.

## Sənədlər

- [Game Design & Technical Requirements v1.0](./Sinedefter_GDD_v1.0.md)
- [Codex üçün layihə qaydaları](./AGENTS.md)
- [Sual bankının mənbə və seçim qaydaları](./QUESTION_BANK.md)

## Hədəf

Fərdi və aparıcı rejimlərində işləyən, 30 hərf və 7 dəqiqəlik taymer əsasında qurulan, qeydiyyatsız və backendsiz veb oyunu. [GitHub Pages-də oynamaq](https://talehfischer.github.io/sinedefter/).

## Lokal işə salma

Node.js 22 və ya daha yeni versiya tələb olunur.

```sh
npm install
npm run dev
```

## Yoxlama və build

```sh
npm test
npm run build
npm run preview
```

## Deployment

GitHub repository-nin Settings → Pages bölməsində Source kimi GitHub Actions seçilir. `develop` budağında test və build keçirilir; `main` budağına birləşdirilən uğurlu dəyişikliklər GitHub Pages-də avtomatik yayımlanır.

## İnkişaf prosesi

- `develop`: yeni funksiyalar və sınaqlar.
- `main`: yoxlamalardan keçmiş, yayımlanacaq versiya.
