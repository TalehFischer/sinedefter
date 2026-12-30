# Sinədəftər — Game Design & Technical Requirements Document

**Versiya:** 1.0  
**Tarix:** 30.12.2026  
**Status:** MVP üçün funksional tələblər və texniki istiqamət  
**Platforma:** Veb-brauzer (mobil, planşet, kompüter)  
**Yayım:** GitHub Pages

## 1. Layihənin məqsədi

Sinədəftər Azərbaycan dilində söz izahları əsasında oynanılan, vaxt məhdudiyyətli interaktiv söz viktorinasıdır. Oyun həm fərdi istifadə, həm də dostlar arasında aparıcı ilə keçirilən canlı yarışlar üçün nəzərdə tutulur. İnsanlar bir GitHub Pages linkinə daxil olaraq qeydiyyatsız və əlavə proqram quraşdırmadan oynaya bilirlər.

Oyun əlifba əsaslı söz tapma janrına aiddir, lakin onun adı, vizual kimliyi, sual məzmunu, ekranları və implementasiyası müstəqil hazırlanmalıdır. Başqa saytın mənbə kodu, loqosu, xüsusi sual dəstləri, dizaynı və digər assetləri kopyalanmamalıdır.

### 1.1. MVP hədəfləri

- Fərdi oyun və aparıcı rejimi.
- 30 hərf əsasında suallar, 7 dəqiqəlik tur.
- Təsadüfi oyun və əvvəlcədən hazırlanmış xüsusi sual dəstləri.
- Aparıcının canlı oyunu rahat idarə edə bilməsi.
- Oyun nəticələri və düzgün cavabların nəzərdən keçirilməsi.
- Azərbaycan dilində, fərqli ekran ölçülərinə uyğun interfeys.
- Backend, istifadəçi hesabı və mərkəzi verilənlər bazası olmadan işləmək.

## 2. Oyun qaydaları

### 2.1. Əlifba

Standart oyun aşağıdakı 30 hərfi istifadə edir:

A, B, C, Ç, D, E, Ə, F, G, H, X, İ, J, K, Q, L, M, N, O, Ö, P, R, S, Ş, T, U, Ü, V, Y, Z.

Ğ və I (nöqtəsiz böyük I / kiçik ı) oyun hərfləri deyil. İ (nöqtəli böyük İ / kiçik i) saxlanılır. Bu məhdudiyyət yalnız hərfin turda ayrıca seçilməsinə aiddir; Ğ və ı-nın cavab sözünün daxilində istifadəsi mümkün olmalıdır.

Standart turda hər hərf üçün bir sual verilir. Cavab həmin sualı təyin edən hərflə başlamalıdır. Xüsusi turda seçilən hərflərin sayı 1–30 aralığında ola bilər, hər hərf ən çox bir dəfə istifadə edilir.

### 2.2. Turun gedişi

1. İstifadəçi oyun rejimini və sual mənbəyini seçir.
2. İstəyə bağlı olaraq iştirakçı adını daxil edir.
3. İlk sual və hərf hazır olur; tur Başla düyməsi ilə başlayır.
4. Taymer 07:00-dan geriyə işləyir.
5. İlk dövrədə suallar Azərbaycan əlifbası sırası ilə göstərilir.
6. Doğru və yanlış cavablandırılan hərflər bağlanır; pas keçilən hərflər açıq qalır.
7. İlk dövrə bitdikdə yalnız pas keçilmiş hərflər yenidən cavablandırıla bilər. İstifadəçi bu hərflər arasında sərbəst seçim edə bilər. Standart olaraq növbəti açıq hərf seçilir.
8. İstifadəçi vaxt bitənədək pas keçilmiş suallara təkrar qayıda bilər.
9. Vaxt bitərsə, bütün suallar bağlanarsa və ya istifadəçi oyunu əl ilə bitirərsə, nəticə ekranı açılır.

İlk dövrə davam etdiyi müddətdə dairədən başqa suala sərbəst keçid edilmir. Düzgün və yanlış statusları artıq təyin edilmiş hərflər təkrar cavablandırılmır. Aparıcı rejimində son əməliyyatı geri qaytarmaq bunun yeganə istisnasıdır.

### 2.3. Vaxt

- Standart tur müddəti: 7 dəqiqə (420 saniyə).
- Standart və xüsusi oyun dəstləri üçün ilkin versiyada eyni müddət tətbiq edilir.
- Taymer tur başladığı andan bütün suallar, paslar və cavablar üçün ümumi işləyir.
- Sualın oxunması, cavabın düşünülməsi və hərf dəyişməsi zamanı taymer avtomatik dayanmır.
- Manuel Pauza düyməsi istisnadır. Davam et düyməsi ilə taymer qaldığı yerdən davam edir.
- Son 30 saniyə taymer vizual olaraq qırmızı rəngə keçir.
- Son 10 saniyədə səsli geri sayım yoxdur.
- Vaxt sıfıra çatanda yalnız bir dəfə oyun bitmə əməliyyatı icra edilməli və əlavə cavablar bloklanmalıdır.
- Yenidən başlat əməliyyatı üçün təsdiq alınır; həmin set üzrə yeni 7 dəqiqəlik tur başlayır.
- Oyunu bitir əməliyyatı üçün təsdiq alınır; cari nəticə saxlanılaraq göstərilir.

### 2.4. Hərflərin statusları

| Status | Görünüş | Davranış |
| --- | --- | --- |
| Gözləyir | Boz | Hələ cavablandırılmayıb |
| Aktiv | Mavi vurğu | Hazırda ekranda olan sual |
| Doğru | Yaşıl | Bağlanır; normal gedişdə yenidən cavablandırıla bilməz |
| Yanlış | Qırmızı | Bağlanır; normal gedişdə yenidən cavablandırıla bilməz |
| Pas | Sarı | Açıq qalır; ilk dövrədən sonra yenidən seçilə bilər |

Aktivlik ayrıca vizual vurğudur. Pas statuslu hərf yenidən aktiv olduqda onun əvvəlki statusu itirilməməlidir. Rənglərlə yanaşı simvol və ya mətn etiketi də istifadə olunmalıdır ki, rəng fərqlərini ayırmaqda çətinlik çəkən istifadəçilər oyunu izləyə bilsin.

## 3. Oyun rejimləri

### 3.1. Fərdi oyun

- Sualın söz izahı göstərilir, düzgün cavab gizli qalır.
- İstifadəçi cavabı mətn sahəsinə daxil edir.
- Cavab ver düyməsi ilə cavab yoxlanılır.
- Pas düyməsi ilə sual açıq saxlanılır və növbəti suala keçilir.
- Sistem cavabı avtomatik qiymətləndirir.
- Düzgün və yanlış cavabdan sonra növbəti suala keçilir.
- Yanlış cavablandırılmış sualın düzgün cavabı oyun daxilində göstərilmir; nəticə ekranında açıqlanır.
- İstifadəçi boş cavabı göndərə bilməz; bunun üçün Pas istifadə olunur.
- Son əməliyyatı geri qaytarmaq fərdi rejimin tələbi deyil.
- Fərdi rejimdə xüsusi klaviatura qısayolları tələb olunmur. Mətn sahəsinin təbii klaviatura istifadəsi və əlçatanlıq davranışları qorunur.

#### Cavabların yoxlanılması

1. Azərbaycan dilinə uyğun böyük/kiçik hərf normalizasiyası tətbiq edilir (məsələn, JS-də locale-aware case conversion: az-AZ).
2. Mətn NFC formasına normallaşdırılır; baş və sondakı boşluqlar silinir, ardıcıl daxili boşluqlar birləşdirilir.
3. Ə, Ö, Ü, Ç, Ş, Ğ, I və İ kimi Azərbaycan dilinə aid simvollar adi latın hərflərinə avtomatik çevrilmir. Fərqli hərflər fərqli qalır.
4. Əsas düzgün cavab və əvvəlcədən təsdiqlənmiş alternativ cavablar qəbul edilir.
5. Alternativ cavab eyni mənanı verməlidir və sualın tələb etdiyi hərflə başlamalıdır.
6. Kiçik yazı səhvləri avtomatik doğru sayılmır. Cavab düzgün variantdan bir simvol daxil etmə, silmə, dəyişmə və ya qonşu simvol yerdəyişməsi qədər fərqlənirsə, bir dəfə Yazılışı yoxla bildirişi göstərilə bilər və istifadəçi düzəliş edə bilər.
7. Düzəliş imkanı yalnız bir sual üzrə bir dəfə verilir; taymer dayanmaz. Düzgün cavab açıqlanmır. Növbəti etibarsız göndəriş yanlış nəticə yaradır.
8. İlkin texniki hədd: yazı səhvi xəbərdarlığı yalnız normallaşdırılmış dörd və daha çox simvollu cavablar üçün tətbiq edilir. Qısaca fərqlənən, lakin başqa mənaya malik sözlərin avtomatik düzgün kimi qəbul olunmasına yol verilməməlidir.
9. Sinonimlərin aşkar edilməsi süni intellekt və ya xarici API ilə deyil, təsdiqlənmiş variantlar siyahısı ilə aparılır.

### 3.2. Aparıcı rejimi

Aparıcı sualı səsləndirir, iştirakçı şifahi cavab verir və aparıcı nəticəni uyğun düyməni basaraq qiymətləndirir.

Hər sual üçün:
- Aktiv hərf və izah.
- Düzgün cavab və varsa alternativ cavablar.
- Cavabı göstər/gizlət düyməsi.
- Doğru, Yanlış və Pas düymələri.

Aparıcıya aid tələblər:

- Bütün suallar üçün ümumi Cavabları göstər/gizlət seçimi (sessiya üzrə standart görünmə).
- Hər sualın cavabını ayrıca göstərmək və gizlətmək; fərdi seçim həmin sual üçün ümumi görünmə qaydasını əvəz edə bilər.
- Ümumi seçim dəyişdirildikdə bütün suallar yenidən həmin standart görünmə qaydasına tabe olur.
- Alternativ mənaca düzgün cavabın qəbul edilməsi aparıcının müstəqil qərarına buraxılır.
- Doğru/Yanlış/Pas düyməsi nəticəni qeyd edir və növbəti suala keçir.
- Son qiymətləndirməni geri qaytarmaq imkanı: Geri al düyməsi əvvəlki suala qayıdır, son statusu və ilk dövrə/növbəti dövrə vəziyyətini bərpa edir. Keçmiş vaxt geri qaytarılmır.
- Geri al yalnız son qiymətləndirmə əməliyyatına aiddir. Oyun bitdikdən sonra nəticə ekranında qiymətləndirmənin dəyişdirilməsi MVP-yə daxil deyil.
- İdarəetmə siçan və toxunma ilə rahat işləyəcək şəkildə qurulur.
- 1, 2, 3, Space kimi xüsusi klaviatura qısayolları tətbiq olunmur. Düymələr normal fokus və klaviatura əlçatanlığını saxlayır.
- Cavabların ekranda görünməsi iştirakçının ekranı görə bildiyi halda aparıcının seçiminə tabedir; qlobal gizlətmə bu vəziyyətdə istifadə oluna bilər. Ayrı iştirakçı ekranı/sinxron ekran MVP-yə daxil deyil.

Aparıcı rejimi onlayn multiplayer deyil: aparıcı və iştirakçılar eyni məkanda və ya ayrıca danışıq kanalı vasitəsilə oynaya bilərlər. Oyun bir cihazda idarə edilir.

## 4. Sual bazası

### 4.1. Məzmun tələbləri

- Standart suallar yalnız söz izahı formatında olmalıdır.
- Sözün işlənmə tezliyi və təsvirin tanınma səviyyəsinə əsaslanan gündəlik, ümumi, çətin və nadir səviyyələr, ayrıca mövzu filtri əlavə edilir.
- Standart oyun yalnız gündəlik və ümumi səviyyələri seçir; 75% gündəlik, 25% ümumi prioriteti hər iki səviyyə mövcud olduqda tətbiq olunur.
- Sözlərin və mənaların mənbəyi istifadəçinin təqdim etdiyi Azərbaycan dilinin izahlı lüğətinin dörd cildidir (Bakı, “Şərq-Qərb”, 2006).
- Maksimum cavab uzunluğu 10 Unicode hərfi; cavab bir söz olmalıdır. Əvvəlki 8 hərf və hər hərfə 50 sual məhdudiyyəti istifadəçinin yeni tələbi ilə əvəz edilib.
- Lüğət mətnindən oyun üçün uyğun söz və tam izahlar seçilir, cild və PDF səhifəsi saxlanılır. Az mənbə sözü olan hərflərdə istifadəçinin icazəsi ilə digər dillərdən transliterasiyalar ayrıca siyahıda saxlanıla və onlara orijinal izah yazıla bilər.
- Sözün izahı verilən hərflə başlayan cavabı yetərli dərəcədə müəyyənləşdirməlidir; cavabın özü birbaşa görünməməlidir.
- Düzgün cavablar və alternativlər orfoqrafik olaraq yoxlanmalıdır; normallaşdırılmış dublikatlar olmamalıdır.
- Avtomatik çıxarılmış təriflər ayrıca məzmun yoxlamasına açıqdır; bütün lüğət təriflərinin vizual/manual yoxlanması hələ tamamlanmayıb.
- Mənbə PDF-lərinin hamıya açıq repoda birbaşa yayımlanması üçün ayrıca paylaşım hüququ nəzərə alınmalıdır; oyunun işləməsi üçün PDF-lərin brauzerdə birbaşa parse edilməsi tələb olunmur.

### 4.2. Təsadüfi tur

- Lüğətin dörd cildindən çıxarılmış strukturlaşdırılmış məlumatlar `public/dictionaries/volume-1.json` … `volume-4.json` fayllarında, ayrıca transliterasiyalar `transliterations.json` və sözlərin səviyyə/mövzusu `word-metadata.json` faylında saxlanılır.
- Səhifə açıldıqda oyun JSON fayllarını GitHub Pages-dən oxuyur və hərf/uzunluq meyarları əsasında uyğun sual pool-u yaradır. Əvvəlcədən 50 söz/hərf limiti yoxdur.
- Başla/Yeni tur əməliyyatında seçilmiş hərflərin hər biri üçün həmin pool-dan təsadüfi bir söz və izah seçilir; mümkün olduqda əvvəlki turdakı söz təkrarlanmır.
- Seçilmiş suallar tur boyunca dəyişməz qalır; pas, geri al və səhifə yenilənməsi aktiv sessiyanın yeni sual yaratmasına səbəb olmamalıdır. Yenidən başlat eyni dəsti saxlayır.
- Lüğət faylları yüklənmədikdə aydın xəta və yenidən cəhd imkanı göstərilir.

### 4.3. Hazır və xüsusi sual dəstləri

- Standart təsadüfi oyunla yanaşı əvvəlcədən hazırlanmış set seçimi təqdim edilir.
- İstifadəçi Sual dəstləri bölməsində dəst yarada, adını yaza, düzəliş edə və silə bilər.
- İstifadəçi standart 30 hərfdən istədiyini seçir: məsələn, 15 hərflik tur.
- Hər seçilmiş hərf üçün bir sual, düzgün cavab və istəyə bağlı alternativ cavablar daxil edilir.
- Suallar dəstdə əlifba sırası ilə oynanılır.
- Dəsti başlamazdan əvvəl boş izah, boş cavab, düzgün başlanğıc hərfi olmayan cavab və dublikat hərf yoxlanılır.
- Həm fərdi, həm də aparıcı rejimi xüsusi dəstlər ilə işləyir.
- Dəst lokal yaddaşda saxlanılır; JSON ixrac/import ilə başqa cihazda köçürülə bilər.
- JSON idxalı etibarsız sxem və ya normaya uyğun olmayan məlumat aşkar etdikdə aydın xəta göstərir, mövcud dəstləri dəyişdirmir.
- Hazır dəstlər vasitəsilə mövzulu turlar gələcəkdə hazırlanmış məzmun kimi istifadə oluna bilər. Mövzu filtrlərinin ilkin avtomatik tasnifatı əlavə edilib; hazır dəstlər ayrıca funksiyadır.

## 5. İstifadəçi interfeysi və dizayn

### 5.1. Vizual istiqamət

- Marka adı: Sinədəftər.
- Estetika: müasir televiziya viktorinası atmosferi.
- Hərf indikatorları/studiya tipli dairə ekranın əsas vizual elementi olmalıdır.
- Dairə tənzimlənən seçilmiş hərflərlə işləməli və kiçik ekranlarda sualın oxunaqlılığını pozmamalıdır.
- Hərflər, taymer və sual bir baxışda başa düşülən şəkildə görünməlidir.
- Tünd mövzu əsas televiziya viktorinası atmosferini daşımalıdır; açıq mövzu ayrıca seçimdir.
- Mövzu istifadəçinin cihazında saxlanılır.
- Mobil ekranlarda iri toxunma hədəfləri, rahat cavab girişi və lazımsız üfüqi sürüşmənin qarşısı təmin edilir.
- Sadə, məqsədli animasiyalar: aktiv hərf vurğusu, status dəyişməsi, yekun nəticəyə keçid.
- Rənglər statusları göstərmək üçün ardıcıl istifadə edilir.
- Dizayn başqa oyun saytının interfeysini təkrarlamamalıdır; Sinədəftər üçün fərqli tipoqrafiya, kompozisiya və marka görünüşü qurulmalıdır.

### 5.2. Ana səhifə / oyun konfiqurasiyası

Tövsiyə olunan ana səhifə seçimi (ayrıca təsdiqlənməmiş, ilkin dizayn qərarı):

- Fərdi oyun
- Aparıcı rejimi
- Sual dəstləri

Hər iki oyun rejimində iştirakçı adı daxil etmə sahəsi, Təsadüfi tur / Hazır dəst seçimi və Başla düyməsi olmalıdır. Mövzu və səs ayarlarına rahat giriş təmin edilir.

### 5.3. Oyun ekranı

- Sinədəftər loqotipi və ya yazı markası.
- 7 dəqiqəlik taymer.
- Hərf dairəsi.
- Aktiv hərf və söz izahı.
- Rejimə uyğun idarəetmə.
- Doğru, yanlış və qalan/pas sual sayı.
- Pauza/Davam et, Yenidən başlat, Oyunu bitir.
- Tam ekran rejiminə keçid (cihaz və brauzerin dəstəyindən asılı olaraq).
- Səs və mövzu seçimləri.
- Aparıcı rejimində cavab görünmə və Geri al idarəetməsi.

### 5.4. Səs

- Sadə, qısa, bir-birindən ayırd edilən səs effektləri: doğru, yanlış, pas və vaxt bitməsi.
- Musiqi və səsli geri sayım nəzərdə tutulmur.
- Səs effektlərini söndürmək mümkündür.
- Effektlər yalnız istifadəçi ilə qarşılıqlı əlaqədən sonra, brauzerin autoplay məhdudiyyətlərinə uyğun işləməlidir.
- Səslər orijinal və ya istifadəsinə icazəli, minimal səslər olmalıdır.

### 5.5. Yekun nəticə ekranı

- İştirakçının adı (daxil edilibsə).
- Doğru cavab sayı və ümumi sual sayı.
- Yanlış cavab sayı.
- Cavablandırılmamış sual sayı (pas daxil).
- İstifadə olunan vaxt (manuel pauza müddəti daxil edilmir).
- Hərflərin yekun statusları.
- Bütün suallar üzrə izah, düzgün cavab, varsa alternativlər və nəticə; fərdi rejimdə verilmiş cavab da göstərilə bilər.
- Yeni tur və Ana səhifəyə qayıtmaq.

Nəticə ekranının göstərilməsi kifayətdir; şəkil kimi ixrac edilən nəticə kartı və paylaşım funksiyası MVP-yə daxil deyil.

### 5.6. Dil və əlçatanlıq

- Bütün istifadəçi mətnləri Azərbaycan dilindədir.
- Başqa dillərə keçid və beynəlmiləlləşdirmə sistemi tələb olunmur.
- Azərbaycan hərflərini tam dəstəkləyən şrift seçilməlidir.
- Düymələrin aydın fokus vəziyyəti, kifayət qədər kontrastı və əlçatan adları olmalıdır.
- Statusu yalnız rənglə fərqləndirmək olmaz.
- Reduced-motion brauzer seçimi olduqda qeyri-vacib animasiyalar azaldılmalıdır.
- Tam ekran brauzerin Fullscreen API dəstəyinə bağlıdır; mümkün olmadıqda standart interfeys işləməyə davam etməlidir.

## 6. Texniki arxitektura

### 6.1. Tövsiyə olunan stack

- React + TypeScript — interfeys və domen məntiqi.
- Vite — development və production build.
- CSS modulları və ya modullu CSS/Tailwind CSS — responsive dizayn və tema.
- LocalStorage — aktiv oyun sessiyası, xüsusi dəstlər, istifadəçi seçimləri.
- JSON — standart sual bazası və dəstlər.
- GitHub Actions — build, test və GitHub Pages deployment.
- Vitest (və uyğun olduqda React Testing Library) — məntiq və komponent testləri.
- Playwright və ya ekvivalent — əsas brauzer ssenariləri.

Backend, giriş/hesab, server və mərkəzi verilənlər bazası lazım deyil.

### 6.2. Modul strukturu (tövsiyə)

    src/
      app/            # tətbiqin açılışı, navigasiya və ümumi layout
      game/           # tur reducer-i/state machine, taymer, qiymətləndirmə
      questions/      # sual seçimi, validasiya, normalizasiya
      modes/          # fərdi və aparıcı rejiminə aid UI
      sets/           # xüsusi dəst yaratmaq, import/export
      components/     # hərf dairəsi, düymələr, taymer, nəticə ekranı
      storage/        # localStorage, schema migration, bərpa
      data/           # təsdiqlənmiş orijinal sual bazası
      styles/         # tema və responsive dizayn
      tests/          # testlər
    .github/workflows/

Oyun vəziyyətinin məntiqi UI komponentlərindən ayrılmalıdır. Fərdi və aparıcı rejimləri eyni turn engine və sual modelini istifadə edir; yalnız cavabın qiymətləndirilməsi üsulu və idarəetmə paneli fərqlənir.

### 6.3. Sual modeli (nümunə)

    type Letter = string;

    interface Question {
      id: string;
      letter: Letter;
      prompt: string;
      answer: string;
      acceptedAnswers: string[];
      sourceNote?: string; // daxili məzmun yoxlaması üçün
    }

    interface QuestionSet {
      id: string;
      name: string;
      questions: Question[];
      schemaVersion: number;
    }

    type QuestionStatus = "pending" | "correct" | "wrong" | "pass";
    type GameMode = "solo" | "host";
    type GamePhase = "ready" | "first-pass" | "review" | "paused" | "finished";

Bu sahə adları ilkin implementasiya təklifidir; kod daxilində ekvivalent, daha güclü tiplər istifadə oluna bilər.

### 6.4. Oyun vəziyyəti

Tur ən azı aşağıdakı məlumatları saxlamalıdır:
- Oyun/sessiya ID-si, set ID-si və ya təsadüfi seçimdən dondurulmuş suallar.
- Rejim, iştirakçı adı.
- Turun mərhələsi və pauzadan əvvəlki mərhələ.
- Aktiv sual və bütün sualların statusları.
- Cavab girişləri və yazı səhvi üçün istifadə edilmiş düzəliş imkanı.
- Taymer üçün son tarix və/və ya dəqiq qalan vaxt, pauza vəziyyəti və aktiv oynanılmış vaxt.
- Aparıcı rejimində son əməliyyatı geri qaytarmaq üçün snapshot və cavab görünmə vəziyyəti.
- Nəticə və bitmə səbəbi.

Taymer hər saniyə lokal dəyəri kor-koranə azaltmaqla deyil, real vaxt fərqi əsasında hesablanmalıdır. Bu, brauzer fon rejiminə keçəndə və ya timer callback gecikəndə vaxtın yanlış getməsinin qarşısını alır.

### 6.5. Sessiyanın bərpası

- Aktiv oyun mərhələsi və cavablar localStorage-də saxlanılır.
- Səhifə yeniləndikdə, bağlanıb eyni cihaz/brauzerdə yenidən açıldıqda sessiya bərpa oluna bilər.
- İşləyən taymer üçün real-vaxt deadline yanaşması: səhifə bağlansa belə qalan vaxt uzadılmır. Bitmə anı keçibsə, yekun nəticə açılır. Manuel pauza edilmiş oyunda qalan vaxt olduğu kimi saxlanılır.
- Bu seçim taymerin fasiləsiz işləməsi qaydasına uyğun ilkin texniki interpretasiyadır.
- Yeni oyun köhnə aktiv sessiyanı əvəz edəcəksə, təsdiq soruşulur.
- Storage-də məlumat etibarsızdırsa və ya versiyası uyğun gəlmirsə, istifadəçiyə aydın bildiriş göstərilir və tətbiq təhlükəsiz şəkildə yeni tur açmağa imkan verir.
- Saxlanmış məlumat yalnız həmin cihaz/brauzerə aiddir; cihazlar arasında avtomatik sinxronizasiya yoxdur.
- Xüsusi dəstlər və aktiv sessiya bir-birindən ayrı storage bölmələrində saxlanılır.

### 6.6. GitHub Pages deployment

- Layihənin GitHub repository-si yaradılır və Git vasitəsilə idarə edilir.
- GitHub Actions əsas budaqda build/test işlədir və müvəffəqiyyətli nəticədən sonra GitHub Pages-ə statik faylları yayımlayır.
- Vite base path repository Pages ünvanına uyğun konfiqurasiya olunur.
- Səhifə daxili navigasiya hash routing və ya uyğun statik routing strategiyası ilə işləyir ki, birbaşa açma və refresh GitHub Pages-də 404 yaratmasın.
- Production bundle və bütün məzmun yalnız statik resurslardan istifadə etməlidir.
- README-də lokal işə salma, test, build, deployment və sual dəstlərinin idarə olunması izah edilir.
- Repository-yə secret və ya şəxsi məlumat daxil edilmir.

### 6.7. Statik tətbiqin məhdudiyyəti

Standart sualların cavabları client-side JSON/bundle-da yerləşdiyinə görə texniki olaraq baxıla bilər. MVP-də bu qəbul edilən məhdudiyyətdir. Oyun dostlar arasında canlı və ya qeyri-rəsmi fərdi istifadə üçündür; anti-cheat və mərkəzi liderlik sistemi bu scope-a daxil deyil.

## 7. Qəbul meyarları və test ssenariləri

| ID | Ssenari | Gözlənilən nəticə |
| --- | --- | --- |
| AC-01 | Standart tur başlat | Dəqiq 30 fərqli hərf, Ğ və nöqtəsiz I yoxdur; İ mövcuddur; 07:00-dan başlayır. |
| AC-02 | İlk dövrə | Suallar Azərbaycan əlifbası sırasındadır; başqa sualı seçmək bloklanır. |
| AC-03 | Doğru cavab | Yaşıl status, sual bağlanır, növbəti sual açılır. |
| AC-04 | Yanlış cavab | Qırmızı status, sual bağlanır, standart gedişdə təkrar cavab mümkün deyil. |
| AC-05 | Pas | Sarı status; ilk dövrədən sonra sual yenidən seçilə bilir. |
| AC-06 | Sonrakı dövrlər | Yalnız açıq/pas hərflər seçilir; istifadəçi onların arasında sərbəst keçə bilir. |
| AC-07 | Taymer | Sual dəyişməsi və cavab əməliyyatları vaxtı dayandırmır. |
| AC-08 | Pauza | Vaxt yalnız manual pauzada dayanır, davam edərkən qaldığı yerdən gedir. |
| AC-09 | Time-out | 00:00-da tur bitir və input/düymələr əlavə cavab qəbul etmir. |
| AC-10 | Normalizasiya | Azərbaycan böyük/kiçik hərfləri düzgün yoxlanılır; İ/I fərqi və diakritiklər qorunur. |
| AC-11 | Yazı səhvi | Uyğun bir simvollu səhvə bir dəfə düzəliş xəbərdarlığı; ikinci etibarsız cavab yanlış sayılır. |
| AC-12 | Alternativ cavab | Təsdiqlənmiş və həmin hərflə başlayan sinonim doğru sayılır. |
| AC-13 | Aparıcı görünmə | Ümumi cavab görünmə seçimi və bir sual üçün ayrıca override işləyir. |
| AC-14 | Geri al | Son aparıcı qiymətləndirməsi, status və mərhələ bərpa olunur; taymer geri getmir. |
| AC-15 | Xüsusi dəst | İstənilən 15 müxtəlif hərflə düzgün formalaşdırılmış tur yaratmaq və oynamaq mümkündür. |
| AC-16 | Dəst import/export | Etibarlı JSON round-trip işləyir; zədələnmiş JSON mövcud dəstlərə ziyan vurmur. |
| AC-17 | Refresh | Aktiv suallar, statuslar, iştirakçı adı və vaxt qaydası qorunur; yeni suallar seçilmir. |
| AC-18 | Nəticə | Ad, bütün statuslar, doğru/yanlış/cavabsız suallar və düzgün cavablar görünür. |
| AC-19 | Mobil ekran | Dairə, sual, taymer və idarəetmə kiçik ekranda oxunaqlı və toxunula biləndir. |
| AC-20 | Tema və səs | Açıq/tünd tema və səs ayarı işləyir, seçimlər saxlanılır; səsli geri sayım yoxdur. |
| AC-21 | Tam ekran | Dəstəkləyən brauzerdə tam ekran açılıb bağlanır; digər cihazda oyun pozulmur. |
| AC-22 | Deployment | GitHub Pages linki brauzerdə açılır, statik resurslar və refresh naviqasiya xətasızdır. |
| AC-23 | Məzmun | Oyun cari lüğət JSON fayllarından dinamik olaraq 30 hərf üçün unikal, maksimum 10 hərfli uyğun sözlər seçir; sabit 50 söz/hərf limiti yoxdur. |

## 8. İcra mərhələləri

1. **Layihə skeleti:** repository, Vite/TypeScript, əsas UI, app routing, mövzu infrastrukturu və CI.
2. **Oyun mühərriki:** 30 hərf, timer, state machine, pas, nəticə, fərdi və aparıcı idarəetməsi.
3. **Sual dəstləri:** bank modeli, təsadüfi seçim, hazır setlər, xüsusi set redaktoru, JSON import/export.
4. **Məzmun:** lüğət fayllarının hazırlanması, dinamik seçim və məzmunun yoxlanılması.
5. **Təcrübə və davamlılıq:** tema, səs, mobil görünüş, tam ekran, sessiyanın bərpası və UI testləri.
6. **Yekun yoxlama və yayım:** qəbul meyarları, production build, GitHub Pages.

Mərhələlərdə demo üçün az miqdarda orijinal, yoxlanılmış nümunə sualdan istifadə oluna bilər. Tam bank hazır olmadan oyun skeletinin işləkliyi yoxlanıla bilər, lakin bu hal tam məzmunlu MVP kimi təqdim edilməməlidir.

## 9. MVP scope-undan kənar və gələcək qeydlər

- İstifadəçi qeydiyyatı və giriş.
- Real-time onlayn multiplayer / şəbəkə ilə sinxronlaşdırılmış otaqlar.
- Aparıcının ekranından ayrı iştirakçı/TV ekranının sinxronizasiyası.
- Backend və mərkəzi database.
- Online leaderboard, hesab və tarixçə sinxronizasiyası, anti-cheat.
- Avtomatik kateqoriya və söz səviyyəsinin semantik dəqiqliyini artırmaq.
- Cihaz üzrə sual təkrarlarını azaltmaq (gələcək üçün qeyd edilib).
- Nəticə kartının şəkil kimi ixracı və sosial paylaşım.
- Çoxdilli interfeys.
- Oyun üçün xüsusi klaviatura qısayolları.

## 10. Açıq qərarlar və qəbul edilmiş texniki ehtimallar

- Ana səhifədə üç əsas seçim (Fərdi oyun, Aparıcı rejimi, Sual dəstləri) təklif olaraq daxil edilib, ayrıca təsdiqlənməyib.
- Oyun hərfləri 30 olaraq təsdiqlənib; xüsusi turda seçilmiş hərflərdən 1–30 ədəd istifadə oluna bilər. Minimum 1 hərf texniki ehtimaldır, ayrıca biznes qaydası müəyyən edilməyib.
- Düzəliş xəbərdarlığının dəqiq alqoritmi və minimum dörd simvol həddi texniki ilkin qərardır; testlərdə yanlış müsbət nəticələr izlənilməlidir.
- Səhifə bağlandıqda işləyən taymerin real-vaxt əsasında davam etməsi fəal taymer qaydasından çıxarılan texniki qərardır.
- Lüğət mənbəyi istifadəçi tərəfindən təqdim edilib; PDF-lərin ictimai repoda birbaşa paylaşılması və hər bir çıxarılmış izahın əl ilə yoxlanması ayrıca məzmun mərhələsidir.
- Dəqiq vizual dizayn, şriftlər, səslər və loqo implementasiya mərhələsində orijinal şəkildə hazırlanacaq.
- Repository adı, GitHub hesabı və GitHub Pages linki layihənin qurulması zamanı müəyyənləşdiriləcək.

## 11. Codex üçün icra təlimatı

Bu sənədi layihənin əsas tələb mənbəyi kimi istifadə et. Hər mərhələnin sonunda işlək build və test nəticələri yarat. Qəbul meyarlarına və scope-a riayət et; əlavə hesab, backend, online multiplayer qurma; yalnız sahibin təsdiqlədiyi səviyyə/mövzu filtrlərini saxla. Tələblərdə ziddiyyət, mənbə hüququ, qeyri-müəyyənlik və ya konkret platforma məhdudiyyəti varsa, fərziyyəni sənədləşdir və funksiyaya başlamadan əvvəl sahibinə bildir. İstifadəçi tərəfindən təsdiqlənmiş məzmunu avtomatik olaraq dəyişdirmə.

