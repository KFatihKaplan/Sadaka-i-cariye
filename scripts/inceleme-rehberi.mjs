// İNCELEME REHBERİ ÜRETİCİ
// İçeriği okuyup onaylayacak kişi için INCELEME-REHBERI.md dosyasını üretir: site nedir, neler var,
// hangi kaynaklar kullanıldı, bir bilgi nasıl teyit edilir, konu konu neye bakılır.
// Sayılar, başlıklar, özetler ve kaynak adları içerik dosyalarından okunur; elle yazılmaz.
//
//   node scripts/inceleme-rehberi.mjs [site adresi]
//
// Ayrıntılı kontrol listesi DOGRULAMA.md'dedir (arastirma/dogrulama-listesi.mjs üretir); bu dosya onun okunaklı girişidir.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.argv[2] ?? 'https://kfatihkaplan.github.io/Sadaka-i-cariye').replace(/\/$/, '');
const DEPO = 'https://github.com/KFatihKaplan/Sadaka-i-cariye/blob/main';
const oku = (yol) => readFileSync(join(kok, yol), 'utf8');
const yamlKlasoru = (klasor) =>
  Object.fromEntries(readdirSync(join(kok, klasor)).filter((ad) => ad.endsWith('.yaml')).map((ad) => [ad.replace(/\.yaml$/, ''), parse(oku(`${klasor}/${ad}`))]));
const tek = (metin) => String(metin ?? '').replace(/\s+/g, ' ').trim();
const say = (dizi) => dizi.reduce((s, x) => s.set(x, (s.get(x) ?? 0) + 1), new Map());
const cokluden = (sayac) => [...sayac.entries()].sort((a, b) => b[1] - a[1]);

const kaynaklar = yamlKlasoru('src/content/kaynaklar');
const hadisler = yamlKlasoru('src/content/hadisler');
const sozluk = yamlKlasoru('src/content/sozluk');
const mealAyarlari = JSON.parse(oku('src/data/kuran/meal-ayarlari.json'));

const raporlar = JSON.parse(oku('arastirma/RAPORLAR.json'));
if (existsSync(join(kok, 'arastirma/RAPORLAR-IBADET.json'))) for (const r of JSON.parse(oku('arastirma/RAPORLAR-IBADET.json'))) raporlar[r.konu] = r;

const eserAdi = (kimlik) => {
  const k = kaynaklar[kimlik];
  return k ? [k.yazar, k.eser].filter(Boolean).join(', ') : kimlik;
};
const eserBaglantili = (kimlik) => (kaynaklar[kimlik]?.url ? `[${eserAdi(kimlik)}](${kaynaklar[kimlik].url})` : eserAdi(kimlik));

// Bir konu dosyasının ön bilgisinde (frontmatter) geçen ayet ve hadis referanslarını toplar.
function topla(deger, ayetler, hadisKimlikleri) {
  if (Array.isArray(deger)) return deger.forEach((oge) => topla(oge, ayetler, hadisKimlikleri));
  if (deger === null || typeof deger !== 'object') return;
  for (const [anahtar, v] of Object.entries(deger)) {
    if (anahtar === 'ref' && typeof v === 'string' && /^\d{1,3}:\d{1,3}/.test(v)) ayetler.add(v);
    else if (anahtar === 'hadisler' && Array.isArray(v)) v.filter((x) => typeof x === 'string').forEach((x) => hadisKimlikleri.add(x));
    else if (anahtar === 'hadis' && typeof v === 'string' && hadisler[v]) hadisKimlikleri.add(v);
    else topla(v, ayetler, hadisKimlikleri);
  }
}

const BOLUM = { sorular: 'Sorular', kelam: 'Kelam', 'hadis-usulu': 'Hadis usulü', ibadet: 'İbadet' };
const konular = readdirSync(join(kok, 'src/content/konular')).filter((ad) => ad.endsWith('.md')).map((ad) => {
  const kimlik = ad.replace(/\.md$/, '');
  const ham = oku(`src/content/konular/${ad}`);
  const on = parse(ham.split(/^---\s*$/m)[1]);
  const ayetler = new Set();
  const hadisKimlikleri = new Set();
  topla(on, ayetler, hadisKimlikleri);
  const atiflar = say([...ham.matchAll(/kaynak:\s*"([^"]+)"/g)].map((m) => m[1]).filter((k) => kaynaklar[k]));
  return { kimlik, on, ayetler, hadisKimlikleri: [...hadisKimlikleri].filter((h) => hadisler[h]), atiflar, isaret: (ham.match(/\[KAYNAK GEREKLİ\]/g) ?? []).length };
});
konular.sort((a, b) => Object.keys(BOLUM).indexOf(a.on.bolum) - Object.keys(BOLUM).indexOf(b.on.bolum) || (a.on.sira ?? 999) - (b.on.sira ?? 999));

// ---- Genel sayılar
const SIHHAT = { sahih: 'sahih', 'hasen-sahih': 'hasen-sahih', hasen: 'hasen', zayif: 'zayıf', mevzu: 'mevzû (uydurma)', belirtilmemis: 'derecesi belirtilmemiş' };
const sihhatSayilari = cokluden(say(Object.values(hadisler).map((h) => h.sihhat)));
const hadisKitaplari = cokluden(say(Object.values(hadisler).map((h) => h.kaynak)));
const TUR = { tefsir: 'Tefsir', hadis: 'Hadis', fikih: 'Fıkıh', kelam: 'Kelam', usul: 'Usul', siyer: 'Siyer', tarih: 'Tarih', bilim: 'Bilim', rapor: 'Rapor ve istatistik', diger: 'Diğer' };
const turSayilari = cokluden(say(Object.values(kaynaklar).map((k) => k.tur)));

const toplamAtif = new Map();
const kacKonuda = new Map();
for (const k of konular) for (const [kimlik, adet] of k.atiflar) {
  toplamAtif.set(kimlik, (toplamAtif.get(kimlik) ?? 0) + adet);
  kacKonuda.set(kimlik, (kacKonuda.get(kimlik) ?? 0) + 1);
}
const enCok = cokluden(toplamAtif).slice(0, 30);

const hadisinKonulari = (kimlik) => konular.filter((k) => k.hadisKimlikleri.includes(kimlik)).map((k) => k.on.baslik);
const sahihOlmayan = Object.entries(hadisler).filter(([, h]) => !['sahih', 'hasen', 'hasen-sahih'].includes(h.sihhat));
const notluTerimler = Object.entries(sozluk).filter(([, t]) => t.editorNotu || JSON.stringify(t).includes('[KAYNAK GEREKLİ]'));
const mealNotlari = Object.keys(mealAyarlari.notlar ?? {}).length;

const sayfa = (yol) => `${SITE}/${yol}`;
const bugun = new Date().toISOString().slice(0, 10);

let c = `# İnceleme rehberi

Bu rehber, sitenin içeriğini okuyup onaylayacak kişi için yazıldı. Önce siteyi tanıtır, sonra hangi kaynakların
kullanıldığını ve bir bilginin kaynağından nasıl teyit edileceğini anlatır; en sonda konu konu neye bakılacağını listeler.

Sayılar, başlıklar, özetler ve kaynak adları içerik dosyalarından betikle çekildi (\`node scripts/inceleme-rehberi.mjs\`, son üretim: ${bugun}).

**Site adresi:** ${SITE}/

## 1. Kısaca

- **Arayan Bulur** (geçici ad), Kur'an, kelam, hadis usulü ve ibadet konularını sade bir dille ve görsellerle anlatan, ücretsiz ve reklamsız bir sitedir. Üyelik, izleme, gelir yoktur; sadaka-i câriye niyetiyle hazırlanıyor.
- Hedef okur İslam'a mesafeli, meraklı gençtir. Bu yüzden her konu bir soruyla başlar, kısa bir özetle cevap verir, isteyen aşağıya inip delilleri ve ayrıntıyı okur.
- Şu an sitede **${konular.length} konu**, **${Object.keys(hadisler).length} hadis kaydı**, **${Object.keys(sozluk).length} terim**, **${Object.keys(kaynaklar).length} ayrı kaynak künyesi**, 604 sayfalık Kur'an okuyucu ve iki tam meal var.
- **Hiçbir içerik henüz onaylanmadı.** Her sayfanın üstünde “onaylanmadı” bandı durur; site arama motorlarına kapalıdır ve bağlantısı paylaşılmamaktadır. Onayı yalnız inceleyen kişi verir.

## 2. İçerik nasıl hazırlandı? (açıkça bilinmesi gereken)

- Metinleri bir **yapay zekâ** (Claude) hazırladı. Çalışma kuralı şuydu: hiçbir ayet, hadis, meal, tefsir ya da kaynak bilgisi ezberden yazılmaz; kaynağın internetteki sayfası açılır, oradaki cümle bulunur, sitede o cümleye dayanan anlatım yazılır.
- Arapça alıntılar elle yazılmadı: kaynak sayfasından araçla kopyalanıp dosyalara aktarıldı. Kur'an metni de böyle: Tanzil'den bütün olarak alındı, değiştirilmedi.
- Kaynağı bulunamayan yerlere \`[KAYNAK GEREKLİ]\` işareti kondu; bu işaretler sayfada görünür.
- **Sınırı:** bu taslağı bugüne kadar hiçbir uzman okumadı. Yapay zekâ kaynağı yanlış anlamış, bir cümleyi bağlamından koparmış ya da Türkçeye eksik aktarmış olabilir. Sitedeki her atıfın yanına özgün cümlenin konmasının sebebi budur: teyit edecek kişi iddiayı kaynağın kendi cümlesiyle yan yana görsün.
- Arapça alıntılar dijital nüshalardan (çoğu shamela.ws, hadislerin bir kısmı sunnah.com) alındı; **basılı nüshalarla karşılaştırılmadı**.

## 3. Sitede neler var?

| Bölüm | Ne var | Adres |
|---|---|---|
| Ana sayfa | Öne çıkan soru, arama, “Beni şaşırt”, bugünün namaz vakti ve hicrî tarih | ${sayfa('')} |
| Sorular | ${konular.filter((k) => k.on.bolum === 'sorular').length} konu: içki, faiz, miras, çok eşlilik, mürted gibi sık sorulanlar | ${sayfa('sorular/')} |
| Kelam | ${konular.filter((k) => k.on.bolum === 'kelam').length} konu: Allah'ın varlığı, peygamberlik, Kur'an'ın korunması | ${sayfa('kelam/')} |
| Hadis usulü | ${konular.filter((k) => k.on.bolum === 'hadis-usulu').length} konu: hadis çeşitleri ağacı | ${sayfa('hadis-usulu/')} |
| İbadet | ${konular.filter((k) => k.on.bolum === 'ibadet').length} konu ve araçlar: namaz vakitleri, özel günler, zekât hesabı, 32 farz, namaz nasıl kılınır (Hanefî mezhebine göre) | ${sayfa('ibadet/')} |
| Kur'an okuyucu | 604 sayfa, Arapça metin ve iki meal; ayet notları | ${sayfa('kitaplik/kuran/1/')} |
| Kelime testi | “Şu kelime Kur'an'da kaç kez geçer?” iddialarını okurun kendisinin sayabildiği araç | ${sayfa('kitaplik/kelime-testi/')} |
| Zor kelimeler | ${Object.keys(sozluk).length} terim: kısaca ne demek, bir örnek, nerede geçer | ${sayfa('sozluk/')} |
| Lisanslar | Kullanılan her dış kaynağın lisansı | ${sayfa('lisanslar/')} |

**Bir konu sayfasının düzeni:** Özet (en çok 80 kelime) → Açıklama (ayetler, hadisler, hükme varış adımları; hükmün **delili** ile **hikmeti** ayrı başlıkta) → İtirazlar ve cevaplar → Derin (tefsir özetleri, mezhep görüşleri, ayrıntı; kapalı gelir, tıklanınca açılır) → Kaynaklar.

**Üslup hakkında bir not:** Özet ve Açıklama en güçlü delille, kendinden emin bir dille başlar. Çekinceler, görüş ayrılıkları ve zayıf rivayetler **silinmedi**; “İtirazlar ve cevaplar”a ya da Derin katmana taşındı. Sayfayı incelerken bu bölümlere de bakılması gerekir.

## 4. Bir bilgi nasıl teyit edilir?

1. Sitede konu sayfasını açın. Her iddianın altında bir **kaynak satırı** vardır: eser adı, cilt ve sayfa (hadiste kitap ve numara).
2. Kaynak satırındaki **bağlantıya** tıklayın: kaynağın o sayfası yeni sekmede açılır (çoğunlukla shamela.ws).
3. **“Özgün metni göster”**e tıklayın: o sayfadan kopyalanan Arapça (ya da özgün dildeki) cümle açılır. Sitedeki Türkçe anlatım bu cümleye dayanıyor mu, ona bakın.
4. Hadis kartlarında kitap, numara, **sıhhat derecesi** ve o hükmü kimin verdiği yazılıdır. Türkçesi kelime kelime çeviri değil, sitenin kendi anlam aktarımıdır; Arapçasıyla karşılaştırılmalıdır.
5. Ayetlerde Arapça metin Tanzil'den, meal İzmirli ya da Elmalılı'dandır (düğmeyle değişir); ikisi de sitenin yazdığı metin değildir.
6. Bir yanlış gördüğünüzde **sayfanın adını ve cümleyi** not edin; düzeltme o cümlenin geçtiği dosyada yapılır.

Uygun bulunan konu için dosyada \`durum: onayli\`, \`inceleyen\` ve \`onayTarihi\` alanları doldurulur (bunu site sahibi yapar). Bir konunun onaylanması için o konunun hadisleri ve seçili meal de onaylı olmalıdır; değilse site derlenmez ve nedenini söyler.

## 5. Hangi kaynaklar kullanıldı?

Bütün dökümler iki dosyadadır: [KULLANILAN-KAYNAKLAR.md](${DEPO}/KULLANILAN-KAYNAKLAR.md) (kimden ne kadar alıntı yapıldı) ve [LISANSLAR.md](${DEPO}/LISANSLAR.md) (her kaynağın lisansı).

### Kur'an metni ve mealler
- **Arapça metin:** Tanzil Project, Uthmani metin (tanzil.net); değiştirilmeden, bütün olarak.
- **Meal 1 (ilk gösterilen):** İsmail Hakkı İzmirli (ö. 1946), *Meânî-i Kur'ân*.
- **Meal 2:** Elmalılı M. Hamdi Yazır (ö. 1942), *Hak Dini Kur'an Dili*'ndeki özgün meal (sadeleştirilmiş sürüm değil).
- İki mealin dijital metni kuranmeali.com'dan alındı; hangi baskıdan geldiği kesin değildir. Elmalılı'nın dijital metninde satırı düşmüş ayetler bulundu; ${mealNotlari} ayet notla işaretlidir. Mealler de onay bekliyor.

### Hadisler
- ${Object.keys(hadisler).length} hadis kaydı var. Kitaplara göre: ${hadisKitaplari.map(([k, n]) => `${eserAdi(k)} ${n}`).join(' · ')}.
- Sıhhat derecesine göre: ${sihhatSayilari.map(([s, n]) => `${SIHHAT[s] ?? s} ${n}`).join(' · ')}.
- Derece ve hükmü veren âlim her kartta yazılıdır; çoğu sunnah.com kaydından ya da neşrin tahkik notundan alındı.

### Kaynak künyeleri (tür olarak)
${turSayilari.map(([t, n]) => `- ${TUR[t] ?? t}: ${n}`).join('\n')}

### En çok başvurulan ${enCok.length} eser
| Eser | Tür | Atıf sayısı | Kaç konuda |
|---|---|--:|--:|
${enCok.map(([k, n]) => `| ${eserBaglantili(k)} | ${TUR[kaynaklar[k].tur] ?? kaynaklar[k].tur} | ${n} | ${kacKonuda.get(k)} |`).join('\n')}

Çağdaş yazar ve kurumlardan (Din İşleri Yüksek Kurulu fetvaları, akademik makaleler, istatistik raporları gibi) yalnız **kısa alıntı** ve bağlantı alındı; tam listesi KULLANILAN-KAYNAKLAR.md'dedir.

## 6. Sahih ya da hasen olmayan rivayetler

Sitede bu rivayetler sahih gibi sunulmaz; kartında derecesi yazar. Yine de her birinin neden ve nerede kullanıldığına bakılması iyi olur.

| Kaynak ve numara | Derece | Hükmü veren | Geçtiği konu |
|---|---|---|---|
${sahihOlmayan.map(([kimlik, h]) => `| ${eserAdi(h.kaynak)} ${h.numara ?? ''} | ${SIHHAT[h.sihhat] ?? h.sihhat} | ${tek(h.hukmuVeren)} | ${hadisinKonulari(kimlik).join('; ') || '(konu sayfasında kullanılmıyor)'} |`).join('\n')}

## 7. Bütün konular için geçerli, bilinen eksikler

- Hadislerin Türkçesi ve namazda okunanların Latin harfli okunuşu ile anlamı sitenin kendi yazımıdır.
- Zor kelimelerdeki “bir örnekle” ve “nerede karşına çıkar” satırları kaynaktan alıntı değil, tanımı somutlaştıran editör cümleleridir. ${notluTerimler.length} terimin tanımı hazır bir sözlük tanımı değildir ya da kaynağı eksiktir: ${notluTerimler.map(([, t]) => t.terim).join(', ')} (ayrıntı DOGRULAMA.md'nin sonunda).
- Namaz vakitleri güneşin konumundan hesaplanır ve Diyanet'in ilan ettiği saatlerle sınandı (48 vakitte en büyük fark 1 dakika); resmî takvimin yerini tutmaz. İmsak ve yatsı açıları Diyanet'in açıklamasından, temkin dakikaları ise resmî olmayan bir kaynaktandır.
- Özel günlerin tarihleri Diyanet'in ilan ettiği takvimden alındı.
- İbadet sayfaları yalnız Hanefî mezhebine göre yazıldı; dört mezhep ayrı ayrı anlatılmadı.
- Her kelimenin açıklaması ve bütün ayetlerin iniş sebebi yoktur; ayet notları yalnız konu sayfalarındaki kaynaklı metinden derlenir.
- Kur'an tilaveti (ses) yoktur: kullanım hakkı doğrulanmış bir kayıt bulunamadı.

## 8. Konu konu: ne anlatıyor, neye dayanıyor, önce neye bakılmalı?

Her konunun tam kontrol listesi [DOGRULAMA.md](${DEPO}/DOGRULAMA.md) dosyasında aynı başlıkla durur; aşağıda her konudan ilk üç madde verildi. Maddeler konuyu hazırlayan yapay zekânın kendi notlarıdır; “benim çıkarımım” diyen odur, yani o cümle kaynakta birebir yoktur.

`;

let sonBolum = '';
for (const k of konular) {
  if (k.on.bolum !== sonBolum) {
    sonBolum = k.on.bolum;
    c += `### ${BOLUM[sonBolum] ?? sonBolum}\n\n`;
  }
  const hk = cokluden(say(k.hadisKimlikleri.map((h) => hadisler[h].kaynak))).map(([kaynak, n]) => `${eserAdi(kaynak)} ${n}`);
  const zayiflar = k.hadisKimlikleri.filter((h) => !['sahih', 'hasen', 'hasen-sahih'].includes(hadisler[h].sihhat)).length;
  const bakilacak = (raporlar[k.kimlik]?.ilahiyatciDikkat ?? []).slice(0, 3);
  const toplam = raporlar[k.kimlik]?.ilahiyatciDikkat?.length ?? 0;
  c += `#### ${k.on.baslik}

- **Soru:** ${tek(k.on.soru)}
- **Sayfa:** ${sayfa(`${k.on.bolum}/${k.kimlik}/`)}
- **Sitedeki özet:** ${tek(k.on.kisaCevap)}
- **Dayanak:** ${k.ayetler.size} ayet referansı · ${k.hadisKimlikleri.length} hadis${hk.length ? ` (${hk.join(', ')}${zayiflar ? `; sahih ya da hasen olmayan: ${zayiflar}` : ''})` : ''}${k.isaret ? ` · sayfada ${k.isaret} yerde \`[KAYNAK GEREKLİ]\` işareti var` : ''}
- **En çok başvurulan kaynaklar:** ${cokluden(k.atiflar).slice(0, 6).map(([kimlik, n]) => `${eserAdi(kimlik)} (${n})`).join('; ') || '(atıf yok)'}
${bakilacak.length ? `- **Önce bakılacaklar** (${toplam} maddeden ilk ${bakilacak.length}):\n${bakilacak.map((m) => `  - ${tek(m)}`).join('\n')}` : '- **Önce bakılacaklar:** bu konu ilk örnek olarak ayrı yürütüldü; ajan raporu yoktur. Görüş ayrılıkları ve zayıf rivayetler sayfanın kendisinde işaretlidir.'}

`;
}

writeFileSync(join(kok, 'INCELEME-REHBERI.md'), c, 'utf8');
console.log(`✓ INCELEME-REHBERI.md (${konular.length} konu, ${c.split('\n').length} satır)`);
