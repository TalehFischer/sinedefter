# Sinədəftər

Azərbaycan dilində söz izahları əsasında oynanılan interaktiv viktorina.

## Layihənin vəziyyəti

İlkin oyun prototipi hazırlanıb. Bu versiyada Azərbaycan dilinin izahlı lüğətindən seçilmiş 30 sual var (hər hərfə bir); hər cavab maksimum 8 hərfdir. Daha geniş sual bankı, təsdiqlənmiş sinonimlər və dəst redaktoru növbəti mərhələlərdə əlavə olunacaq.

## Sənədlər

- [Game Design & Technical Requirements v1.0](./Sinedefter_GDD_v1.0.md)
- [Codex üçün layihə qaydaları](./AGENTS.md)
- [Sual bankının mənbə və seçim qaydaları](./QUESTION_BANK.md)

## Hədəf

Fərdi və aparıcı rejimlərində işləyən, 30 hərf və 7 dəqiqəlik taymer əsasında qurulan, qeydiyyatsız və backendsiz veb oyunu. Hazır olduqda GitHub Pages vasitəsilə yayımlanacaq.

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
