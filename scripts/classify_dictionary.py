#!/usr/bin/env python3
"""Generate a reproducible word-usage index from two public frequency signals.

Only aggregate word counts and editorial categories are emitted. Raw source text
is downloaded into a temporary directory and is never checked into the project.
Run: python -m pip install pyarrow==19.0.1
     python scripts/classify_dictionary.py
"""
import argparse
import base64
import collections
import csv
import gzip
import json
import pathlib
import re
import tempfile
import unicodedata
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
DICTIONARIES = ROOT / "public" / "dictionaries"
FREQUENCY_REVISION = "b4bfe4808437cd341f15854a19e0e24d46152ed7"
SOCIAL_REVISION = "8f7224f7eff4c3bb62d9cc12d7b5058b302327e8"
FREQUENCY_URL = f"https://huggingface.co/datasets/LocalDoc/azerbaijani_words_frequency/resolve/{FREQUENCY_REVISION}/data/train-00000-of-00001.parquet"
SOCIAL_BASE = f"https://huggingface.co/datasets/hajili/azerbaijani_tweet_emotion_classification/resolve/{SOCIAL_REVISION}/"
LETTERS = "ABCÇDEƏFGHXİJKQLMNOÖPRSŞTUÜVYZ"
WORD = re.compile(r"[a-zçğıöşüə]+", re.UNICODE)
CATEGORIES = ["general", "daily", "food", "nature", "health", "technology", "sports", "culture", "society", "education", "transport", "emotion"]
# High-precision definition cues; unknown or ambiguous entries remain general.
TOPICS = {
    "food": ["xörək", "yemək növü", "şirniyyat", "çörək", "qida məhsulu", "meyvə", "tərəvəz", "ədviyyat", "içki", "yeməli", "un məmulatı", "süd məhsulu", "bişirilən", "qovrulan", "mətbəx"],
    "nature": ["heyvan", "vəhşi heyvan", "quş növü", "balıq növü", "bitki", "ağac növü", "kol bitkisi", "həşərat", "canlı orqanizm", "çay yatağı", "dağ", "meşə", "atmosfer", "yağıntı", "təbiət hadisəsi", "dəniz", "okean", "iqlim", "göy cismi", "torpaq növü"],
    "health": ["xəstəlik", "müalicə", "tibb", "dərman", "orqanizm", "bədən üzvü", "həkim", "qan damar", "sinir sistemi", "insan bədəni", "əzələ", "çanaq sümüyü", "sağlamlıq"],
    "technology": ["elektron", "elektrik", "mexanizm", "cihaz", "aparat", "maşın hissəsi", "mühərrik", "kompüter", "telefon", "radio", "texniki", "istehsal qurğusu", "mexaniki", "proqram", "məlumat ötür"],
    "sports": ["idman", "oyunçu", "məşq", "futbol", "güləş", "yarış", "stadion", "tennis", "atlet", "həndbol", "basketbol"],
    "culture": ["musiqi", "rəqs", "rəssam", "rəsm", "ədəbiyyat", "şeir", "poema", "teatr", "kino", "film", "incəsənət", "səhnə", "tamaşa", "çalğı aləti", "rəngkarlıq", "heykəl", "məcmuə", "nəşr", "yazıçı"],
    "society": ["dövlət", "qanun", "hüquq", "hökumət", "siyasi", "ictimai", "idarə", "təşkilat", "vətəndaş", "məmur", "diplomatik", "iqtisadi", "dini", "əmək haqqı", "ticarət", "vergi", "mülkiyyət", "bank"],
    "education": ["məktəb", "şagird", "tələbə", "təhsil", "tədris", "universitet", "müəllim", "elm sahəsi", "elmi", "əlifba", "qrammatika", "söz növü", "riyaziyyat", "dərs"],
    "transport": ["nəqliyyat", "avtomobil", "qatar", "təyyarə", "gəmi", "avtobus", "metro", "dəmir yolu", "yol hərəkəti", "sürücü", "sərnişin"],
    "emotion": ["hiss", "sevinc", "qəzəb", "qorxu", "kədər", "kin", "nifrət", "həyəcan", "məmnun", "peşman", "ümid", "dostluq", "məhəbbət", "sevgi"],
    "daily": ["məişət", "evdə", "ev əşyası", "paltar", "geyim", "ayaqqabı", "mətbəx", "qab-qacaq", "qab", "döşəmə", "qapı", "mebel", "parça", "yataq", "tikiş", "alət", "evin", "təmizlik"],
}
# Common headwords whose displayed dictionary sense is readily recognizable.
# These are editorial seed overrides, not invented frequency counts.
DAILY_OVERRIDE = set("armud bulud cığır çətir dəftər elçi əlcək fırça güzgü hədiyyə xalça ipək jurnal kitab qapı lampa məktub nağara oturacaq ördək pəncərə rəng saat şam tərəzi ulduz üzük vərəq yarpaq zəng ayaqqabı çiçək ev telefon su duz şəkər çörək qələm saç yastıq otaq çay bağ ağac bıçaq qutu qab divar məktəb dost sevgi ana ata uşaq xəritə qarpız alma armud paltar çanta sabun stəkan fincan dəmir kağız yel atəş günəş yağış külək hava dəniz dağ çay göl quş balıq ilan it pişik qurd eşşək inək keçi quzu yumurta bal süd pendir kərə yağı soğan sarımsaq pomidor kartof xiyar üzüm nar heyva portağal fındıq qoz düyü lobya noxud yemək xörək qaşıq çəngəl xörək bıçaq qaz soba ütü qayçı palto kostyum köynək corab şalvar papaq çamadan yastıq yorğan xalça parça düymə güzgü daraq qayış üzük sırğa çəkmə əlcək məktub poçt pul qəpik manat qiymət mağaza dükan bazar qəhvə şirə su kitab qəzet jurnal şeir mahnı rəqs film bilet şəkil rəsm səs musiqi işıq gün gecə səhər axşam dəqiqə həftə ay il vaxt təqvim qapı pəncərə pilləkən nərdivan yol körpü avtomobil avtobus taksi gəmi qatar vağzal mühərrik təkər velosiped çarx bağça park stadion futbol top oyun yarış məktəb sinif dərs müəllim şagird tələbə sinif qələm dəftər kitab xəritə həkim aptek xəstə ağrı dərman göz qulaq burun ağız diş dil əl ayaq baş ürək qan dırnaq boyun qol barmaq kürək diz bel elmi jurnal jilet jest".split())
GENERAL_OVERRIDE = set("janr jaket jelatin jele jalüz jeton jandarm jokey jüri jakuzi jiqolo jandarma jurnalist davamiyyət xatirə imtahan təcrübə qiymət muzey qonaq restoran teatr rəssam rəfiqə ehsan etibar ənənə tərbiyə mədəniyyət texnika texnologiya mərc heyət səhnə təbiət bacarıq məharət qabiliyyət imza təşkilat cəmiyyət qitə məkan üfüq səma ümid ədalət vicdan hörmət səbir duyğu həyəcan təsir təşəkkür məsləhət məna ideya əhəmiyyət məqsəd problem ünsiyyət xeyirxah zəhmət".split())
# Strongly historical/archaic/dialect/specialist clues are not promoted merely by frequency.
RISK = re.compile(r"\b(keçmişdə|köhnə|qədimdə|klasik ədəbiyyat|klassik ədəbiyyat|dialekt|məhəlli|çar rusiyasında|sovet dövründə|burjuaziya|inqilabi təqvim|xviii əsr|xvii əsr|orta əsrlərdə|təhqir|söyüş)\b")
# Known homonymous or misleading clues identified while reviewing the game.
# Preserve exact dictionary wording but remove these senses from the ordinary pool.
RARE_SENSE = set("fal ox jironda jitiye jivçik jibye jibon jasp jerminal jips jivitsa jupan jurek jüs jüpon jartiyer javel juliklik jelonka jelonkaçı jirovka jmıx janrist jirondist biz olacaq rədd var fikri nuh ları çin çuşka peysər şərəfsiz ulan rəsul gəlim gir vaz qal vurum yeyə alım şəkli kart".split())
TOPIC_OVERRIDE = {
    "armud":"food","alma":"food","çay":"nature","qəhvə":"food","süd":"food","çörək":"food","pomidor":"food","qarpız":"food","nar":"food",
    "telefon":"technology","kompüter":"technology","radio":"technology","fənər":"daily","lampa":"daily","paltar":"daily",
    "qapı":"daily","pəncərə":"daily","dəftər":"education","kitab":"education","jurnal":"culture","nağara":"culture","janr":"culture",
    "xəritə":"education","ulduz":"nature","üzük":"daily","yarpaq":"nature","bulud":"nature","ördək":"nature","balıq":"nature",
    "jilet":"daily","jaket":"daily","jakuzi":"daily","jalüz":"daily","jele":"food","jelatin":"food","jokey":"sports","jüri":"culture",
}
# Reviewed topic hints for recognizable headwords, supplementing clue cues.
TOPIC_GROUPS = {
    "food": "qəhvə süd pendir yumurta bal şəkər duz soğan sarımsaq pomidor kartof xiyar üzüm heyva portağal fındıq qoz düyü lobya noxud xörək yemək çörək plov şirə şirniyyat cem pivə zoğal çiyələk giləmeyvə mürəbbə meyvə tərəvəz yağ qaymaq qatıq ayran un xəmir makaron şorba ət balıqçı kələm badam armud pomidor şor turşu",
    "nature": "günəş yağış külək hava dəniz dağ göl quş balıq ilan it pişik qurd eşşək inək keçi quzu cücə heyvan toyuq xoruz ceyran canavar öküz qoyun at bulud ulduz yarpaq çiçək lalə nərgiz ağac meşə təbiət səma üfüq payız yay yaz qış şaxta alov daş torpaq çəmən çöl arı kəpənək zəlzələ şimşək ildırım",
    "health": "həkim aptek xəstə xəstəlik ağrı dərman göz qulaq burun ağız diş dil əl ayaq baş ürək qan dırnaq boyun qol barmaq kürək diz bel qarın sümük nəfəs xərçəng xəstəxana müalicə sağlamlıq yara hamilə həkimlik",
    "technology": "kompüter telefon radio televizor kamera aparat cihaz texnika mühərrik generator elektrik robot proqram internet sistem ekran kabel siqnal düymə dinamika zavod mexanizm avadanlıq",
    "sports": "futbol futbolçu stadion idman oyunçu yarış top komanda rəqib məşq güləş boks tennis qaçış atlet çempion hakim qolçu",
    "culture": "jurnal janr şeir şair mahnı musiqi rəqs film teatr kino rəsm rəssam şəkil səhnə heykəl heykəltəraş muzey ədəbiyyat roman əsər nağara tar saz not konsert tamaşa aktyor rejissor bəstəkar ziyalı kitabxana",
    "education": "məktəb sinif dərs müəllim müəllimə şagird tələbə qələm dəftər kitab xəritə coğrafiya cümlə imtahan təhsil universitet fənn elm əlifba rəqəm vergül lüğət tərcümə hesab misal sual cavab",
    "transport": "avtomobil avtobus taksi gəmi qatar vağzal velosiped çarx təkər sürücü sərnişin nəqliyyat metro körpü yol təyyarə liman havaçı bilet lift",
    "emotion": "sevgi sevinc kədər həsrət nifrət qorxu arzu ümid həyəcan təəccüb qəzəb məhəbbət kədərli xoşbəxt xoşbəxtlik səmimi vicdan hörmət səbir duyğu hiss zarafat zarafatsız təbəssüm peşmanlıq şad məmnun",
    "society": "dövlət hökumət millət xalq cəmiyyət təşkilat qanun hüquq vəkil hakim məmur vəzifə iqtisadi vergi manat qəpik pul maaş qiymət bazar bank borc rüşvət rayon vətəndaş siyasi partiya şirkət əmək işçi işsizlik mükafat namizəd ordu əsgər şəhid həbs məhkəmə cinayət cərimə",
    "daily": "ayaqqabı paltar çanta sabun stəkan fincan qab qutu bıçaq qaşıq çəngəl soba ütü qayçı palto kostyum köynək corab şalvar papaq çamadan yastıq yorğan xalça parça güzgü daraq qayış üzük sırğa çəkmə əlcək qapı pəncərə pilləkən nərdivan otaq ev divar stol masa stul oturacaq yataq lampa fənər çətir kağız dəmir kilid açar vedrə təmizlik pərdə poçt məktub dükan mağaza hamam",
}
for category, words in TOPIC_GROUPS.items():
    for word in words.split():
        TOPIC_OVERRIDE.setdefault(word, category)
def norm(word):
    return unicodedata.normalize("NFC", word.translate(str.maketrans({"I":"ı","İ":"i"})).lower().strip())
def download(url, target):
    req = urllib.request.Request(url, headers={"User-Agent": "Sinedefter-word-usage/1.0"})
    with urllib.request.urlopen(req, timeout=120) as src, target.open("wb") as dst:
        while True:
            buf = src.read(1024 * 1024)
            if not buf:
                break
            dst.write(buf)
def dictionary_entries():
    entries = {}
    for file in [*(DICTIONARIES / f"volume-{i}.json" for i in range(1, 5)), DICTIONARIES / "transliterations.json"]:
        for row in json.loads(file.read_text(encoding="utf-8"))["entries"]:
            word = norm(row[0])
            if word and len(word) <= 10 and WORD.fullmatch(word):
                entries.setdefault(word, (row[1], file.name == "transliterations.json"))
    return entries
def corpus_counts(path, words):
    from pyarrow import parquet
    table = parquet.read_table(path)
    cols = {name.lower(): name for name in table.column_names}
    word_col, count_col = cols["word"], cols["frequency"]
    out = {}
    for w, f in zip(table[word_col].to_pylist(), table[count_col].to_pylist()):
        if w and norm(w) in words:
            a = norm(w)
            out[a] = max(out.get(a, 0), int(f))
    return out, table.num_rows
def social_counts(paths, words):
    result = collections.Counter()
    total = 0
    for path in paths:
        with path.open(encoding="utf-8-sig", newline="") as stream:
            for row in csv.DictReader(stream):
                text = row.get("tweet")
                if text is None:
                    raise ValueError("The social CSV no longer contains a tweet column")
                total += 1
                for token in set(WORD.findall(norm(text))):
                    if token in words:
                        result[token] += 1
    return result, total
def topic(word, definition):
    if word in TOPIC_OVERRIDE:
        return TOPIC_OVERRIDE[word]
    text = norm(definition)
    scores = {}
    for cat, cues in TOPICS.items():
        # Prefer precise multi-word signals over a single generic word.
        scores[cat] = sum(2 if " " in clue else 1 for clue in cues if re.search(r"(?<![a-zçğıöşüə])" + re.escape(clue), text))
    best = max(scores.values())
    leaders = [cat for cat, value in scores.items() if value == best]
    return leaders[0] if best > 0 and len(leaders) == 1 else "general"
def classify(word, definition, transliterated, text_count, social_count):
    if social_count >= 35 or (social_count >= 12 and text_count >= 10000):
        level = 1
    elif social_count >= 5 or text_count >= 10000:
        level = 2
    elif social_count >= 1 or text_count >= 1500:
        level = 3
    else:
        level = 4
    if word in DAILY_OVERRIDE:
        level = 1
    elif word in GENERAL_OVERRIDE:
        level = min(level, 2)
    if (transliterated and word not in GENERAL_OVERRIDE and word not in DAILY_OVERRIDE) or RISK.search(norm(definition)) or word in RARE_SENSE:
        level = 4
    return level
def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("--output", type=pathlib.Path, default=DICTIONARIES / "word-metadata.json")
    cli.add_argument("--emit-compressed", action="store_true")
    cli.add_argument("--frequency-file", type=pathlib.Path)
    cli.add_argument("--social-files", type=pathlib.Path, nargs=2)
    args = cli.parse_args()
    entries = dictionary_entries()
    with tempfile.TemporaryDirectory() as directory:
        temp = pathlib.Path(directory)
        freq_file = args.frequency_file or temp / "frequency.parquet"
        social_files = args.social_files or [temp / f"{split}.csv" for split in ("train", "test")]
        if not args.frequency_file:
            download(FREQUENCY_URL, freq_file)
        if not args.social_files:
            for path in social_files:
                download(SOCIAL_BASE + path.name, path)
        counts, corpus_rows = corpus_counts(freq_file, entries)
        social, posts = social_counts(social_files, entries)
    if corpus_rows < 79000 or posts < 145000:
        raise ValueError(f"Incomplete inputs: {corpus_rows} frequency rows, {posts} social posts")
    classified = []
    for word, (definition, translit) in sorted(entries.items()):
        f, s = counts.get(word, 0), social.get(word, 0)
        level = classify(word, definition, translit, f, s)
        classified.append([word, level, topic(word, definition), f, s])
    level_counts = collections.Counter(row[1] for row in classified)
    by_letter = {letter: sum(1 for a, level, *_ in classified if norm(letter) == a[0] and level <= 2) for letter in LETTERS}
    if not all(by_letter.values()):
        raise ValueError(f"No standard words for some letters: {by_letter}")
    data = {
        "schemaVersion": 1,
        "sources": [
            {"name": "LocalDoc/azerbaijani_words_frequency", "revision": FREQUENCY_REVISION, "license": "MIT", "rows": corpus_rows, "url": "https://huggingface.co/datasets/LocalDoc/azerbaijani_words_frequency"},
            {"name": "hajili/azerbaijani_tweet_emotion_classification", "revision": SOCIAL_REVISION, "license": "MIT", "posts": posts, "year": 2021, "url": "https://huggingface.co/datasets/hajili/azerbaijani_tweet_emotion_classification"}
        ],
        "method": "Exact normalized word frequency and unique social post occurrences; editorial overrides and definition keyword topics. Frequency is not a direct measurement of familiarity.",
        "entries": classified
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    args.output.write_bytes(raw + b"\n")
    print("SUMMARY", json.dumps({"total": len(classified), "levels": dict(level_counts), "standard_by_letter": by_letter, "categories": dict(collections.Counter(row[2] for row in classified)), "corpus_rows": corpus_rows, "posts": posts}, ensure_ascii=False))
    for letter in LETTERS:
        examples = [r for r in classified if r[0][0] == norm(letter) and r[1] <= 2]
        examples.sort(key=lambda r: (-r[4], -r[3]))
        print("SAMPLE", letter, json.dumps([[r[0], r[1], entries[r[0]][0], r[3], r[4]] for r in examples[:3]], ensure_ascii=False))
    if args.emit_compressed:
        encoded = base64.b64encode(gzip.compress(raw, mtime=0)).decode("ascii")
        chunks = [encoded[i:i+4000] for i in range(0, len(encoded), 4000)]
        for i, chunk in enumerate(chunks):
            print(f"METADATA_CHUNK {i+1}/{len(chunks)} {chunk}")
if __name__ == "__main__":
    main()

