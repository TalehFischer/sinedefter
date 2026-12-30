# Sinədəftər

Azərbaycan dilində söz izahları əsasında oynanılan interaktiv viktorina.

## Layihənin vəziyyəti

Sual bankında 1 500 qeyd (hər hərfə 50) var: 1 475-i izahlı lüğətdən, 25-i isə J hərfi üçün digər dillərdən transliterasiya edilmiş sözlərdir. Hər cavab maksimum 8 hərfdir. Hər yeni turda seçilmiş hərflərin hər biri üçün təsadüfi sual götürülür; əvvəlki turdakı sözlər təkrarlanmır. Hərfləri ayrıca seçmək mümkündür. Lüğətin avtomatik çıxarılmış mətnində mümkün OCR və kodlaşdırma səhvləri üçün əlavə redaktə davam edə bilər; təsdiqlənmiş sinonimlər və hazır dəst redaktoru növbəti mərhələlərdir.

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
