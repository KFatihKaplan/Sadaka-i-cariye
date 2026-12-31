// KULLANILAN KAYNAKLARIN TELİF ÖZETİ
// Sitedeki içerik dosyalarını tarar ve "hangi kaynaktan ne kadar, nasıl yararlandık" dökümünü
// KULLANILAN-KAYNAKLAR.md dosyasına yazar. Hiçbir şeyi elle saymaz; içerik değişince yeniden çalıştırılır.
// Not: "yaml" paketi Astro ile birlikte gelir (ayrıca kurulmadı); bu betik yalnız yerelde çalışır.
//
// Kullanım: node scripts/kaynak-ozeti.mjs

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const oku = (yol) => readFileSync(yol, 'utf8');
const klasor = (yol, uzanti) => readdirSync(yol).filter((d) => d.endsWith(uzanti)).map((d) => [d.slice(0, -uzanti.length), oku(join(yol, d))]);

const kaynaklar = new Map(klasor('src/content/kaynaklar', '.yaml').map(([id, metin]) => [id, { id, ...parse(metin), atif: 0, alinti: 0, harf: 0, enUzun: 0, diller: new Set(), konular: new Set(), hadis: 0 }]));
const eksik = new Set();

/** İçerikteki bütün atıf nesnelerini ({ kaynak, yer, url, alinti }) dolaşır. */
function dolas(deger, konu) {
  if (Array.isArray(deger)) return deger.forEach((d) => dolas(d, konu));
  if (!deger || typeof deger !== 'object') return;
  if (typeof deger.kaynak === 'string' && ('yer' in deger || 'alinti' in deger || 'url' in deger)) {
    const k = kaynaklar.get(deger.kaynak);
    if (!k) eksik.add(deger.kaynak);
    else {
      k.atif++;
      k.konular.add(konu);
      if (deger.alinti) {
        k.alinti++;
        k.harf += deger.alinti.length;
        k.enUzun = Math.max(k.enUzun, deger.alinti.length);
        k.diller.add(deger.alintiDili ?? 'ar');
      }
    }
  }
  Object.values(deger).forEach((d) => dolas(d, konu));
}
const konular = klasor('src/content/konular', '.md');
for (const [id, metin] of konular) dolas(parse(metin.split(/^---\s*$/m)[1]), id);
// Hadis kayıtları: Arapça hadis metni kaynağın kendisinden alınır
const hadisler = klasor('src/content/hadisler', '.yaml').map(([id, metin]) => ({ id, ...parse(metin) }));
for (const h of hadisler) {
  const k = kaynaklar.get(h.kaynak);
  if (!k) { eksik.add(h.kaynak); continue; }
  k.hadis++;
  if (h.arapca) { k.harf += h.arapca.length; k.enUzun = Math.max(k.enUzun, h.arapca.length); k.diller.add('ar'); }
}

// Sınıflama yalnız künyedeki "vefat" alanına bakar: hicrî tarih ya da 1955 ve öncesi → Türkiye'de koruma süresi
// (ölümden sonra 70 yıl) dolmuş sayılır. Vefat yazmayan ya da daha yeni olanlar "çağdaş / kurum" grubuna girer.
// Künyesinde vefat yılı yazmayan, ama klasik dönem müellifi olduğu açık olan eserler (hadis kitapları vb.).
// Yıl hafızadan yazılmaz; künyeye kaynaktan eklenince bu listeye gerek kalmaz.
const KLASIK_VEFATSIZ = ['ahmed', 'buhari', 'ebu-davud', 'ibn-mace', 'musannef-abdurrezzak', 'muslim', 'muvatta', 'nesai', 'tirmizi', 'ibn-sad', 'kessaful-kina', 'vahidi'];
function eski(k) {
  if (KLASIK_VEFATSIZ.includes(k.id)) return true;
  const v = String(k.vefat ?? '');
  const hicri = /h\.\s*(\d{3,4})(?!\.)/i.exec(v);
  if (hicri) return Number(hicri[1]) <= 1374; // h. 1374 ≈ m. 1955
  if (/h\./i.test(v)) return true; // "h. 12. yüzyıl" gibi
  const yil = /(\d{4})/.exec(v)?.[1];
  return yil ? Number(yil) <= 1955 : false;
}
const kullanilan = [...kaynaklar.values()].filter((k) => k.atif || k.hadis);
const sirala = (l) => l.sort((a, b) => b.harf - a.harf || b.atif - a.atif || a.yazar.localeCompare(b.yazar, 'tr'));
const klasik = sirala(kullanilan.filter(eski));
const cagdasAlintili = sirala(kullanilan.filter((k) => !eski(k) && k.alinti));
const cagdasAlintisiz = sirala(kullanilan.filter((k) => !eski(k) && !k.alinti));
const kullanilmayan = [...kaynaklar.values()].filter((k) => !k.atif && !k.hadis);

const DIL = { ar: 'Arapça', en: 'İngilizce', tr: 'Türkçe', de: 'Almanca', fr: 'Fransızca' };
const hucre = (m) => String(m ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ');
const satir = (k) => `| ${hucre(k.yazar)}${k.vefat ? ` (ö. ${hucre(k.vefat)})` : KLASIK_VEFATSIZ.includes(k.id) ? ' (klasik; künyede vefat yılı yok)' : ''} | ${k.url ? `[${hucre(k.eser)}](${k.url})` : hucre(k.eser)}${k.baski ? `<br>${hucre(k.baski)}` : ''} | ${k.atif}${k.hadis ? ` + ${k.hadis} hadis` : ''} | ${k.alinti} | ${k.harf.toLocaleString('tr-TR')} | ${k.enUzun.toLocaleString('tr-TR')} | ${[...k.diller].map((d) => DIL[d] ?? d).join(', ')} | ${k.konular.size} |`;
const tablo = (liste) => ['| Yazar | Eser (bağlantı) ve baskı | Atıf | Alıntı | Alıntı toplamı (harf) | En uzun alıntı (harf) | Dil | Kaç konuda |', '|---|---|--:|--:|--:|--:|---|--:|', ...liste.map(satir)].join('\n');
const topla = (l, alan) => l.reduce((t, k) => t + k[alan], 0);

const bugun = new Date().toISOString().slice(0, 10);
const cikti = `# Sitede kullanılan kaynaklar: telif açısından özet

Bu dosyayı \`node scripts/kaynak-ozeti.mjs\` üretir (son üretim: ${bugun}); elle düzenlenmez. Amaç, telif konusunu bilen birine
“sitede kimden, ne kadar, nasıl yararlanılıyor?” sorusunun tam dökümünü vermektir. Hukuki görüş değildir.
Lisansların ayrıntısı ve doğrulama notları \`LISANSLAR.md\` dosyasındadır.

## 1. Kısa cevap

- Site ücretsizdir, reklam ve gelir yoktur. Bütün içerik şu an **incelemede**dir, hiçbiri onaylanmamıştır. Site önizleme modunda yayımlanır: her sayfada “onaylanmadı” bandı durur, sayfalar arama motorlarına kapalıdır.
- Sitede ${konular.length} konu, ${hadisler.length} hadis kaydı ve ${kullanilan.length} ayrı kaynak kullanılıyor.
- **Anlatım metinlerinin tamamı sitenin kendi cümleleridir.** Kaynaklardan yalnız (a) kısa alıntı ve (b) bağlantı alınır.
- Alıntıların büyük bölümü **müellifi yüzyıllar önce vefat etmiş klasik eserlerden**, özgün dilinde (Arapça) yapılır: ${klasik.length} eser, ${topla(klasik, 'alinti')} alıntı, ${hadisler.length} hadis metni.
- **Sorulması gereken asıl grup:** yazarı hayatta olan ya da yakın zamanda vefat etmiş kişilerin ve kurumların yayınlarından alınan **kısa alıntılar**: ${cagdasAlintili.length} kaynak, ${topla(cagdasAlintili, 'alinti')} alıntı, toplam ${topla(cagdasAlintili, 'harf').toLocaleString('tr-TR')} harf (ortalama alıntı ${Math.round(topla(cagdasAlintili, 'harf') / Math.max(1, topla(cagdasAlintili, 'alinti')))} harf; en uzunu ${Math.max(0, ...cagdasAlintili.map((k) => k.enUzun)).toLocaleString('tr-TR')} harf). Bunlar atıf amaçlıdır, kaynağı ve bağlantısı her alıntının yanında durur (bkz. 4. bölüm).
- ${cagdasAlintisiz.length} çağdaş kaynaktan hiç alıntı yapılmamıştır; yalnız kendi cümlemizle özet ve bağlantı vardır (5. bölüm).

## 2. Metin dışı malzeme (alıntı değil, bütün olarak kullanılanlar)

| Ne | Kaynak | Lisans / durum | Nasıl kullanılıyor |
|---|---|---|---|
| Kur'an'ın Arapça metni (tamamı) | Tanzil Project, Uthmani metin | Creative Commons Attribution 3.0; birebir kopya serbest, değiştirmek yasak, kaynak gösterme şart | Değiştirilmeden; her ayetin altında kaynak notu ve bağlantı |
| Sure, sayfa ve cüz bilgisi | Tanzil Project, Quran Metadata | Creative Commons Attribution 3.0 | Okuyucunun 604 sayfalık düzeni |
| Meal 1 (tamamı) | İsmail Hakkı İzmirli (ö. 1946), Meânî-i Kur'ân; dijital metin kuranmeali.com | Yazar 1946'da vefat etti; Türkiye'de koruma süresi (70 yıl) 2016 sonunda doldu. Dijital metnin hangi baskıdan geldiği kesin değil | Dipnotsuz; durum: taslak |
| Meal 2 (tamamı) | Elmalılı M. Hamdi Yazır (ö. 1942), Hak Dini Kur'an Dili, **özgün** meal (sadeleştirilmiş sürüm değil); dijital metin kuranmeali.com | Yazar 1942'de vefat etti; Türkiye'de koruma süresi 2012 sonunda doldu. ABD hukukunda küçük bir belirsizlik var (ayrıntı LISANSLAR.md) | Dipnotsuz, yayınevi eklemeleri olmadan; durum: taslak |
| Yazı tipleri | Amiri Quran, Literata, Inter | SIL Open Font License | Site içinde barındırılıyor |
| Hadislerin Türkçesi | Sitenin kendi anlam aktarımı | Kendi metnimiz | Telifli Türkçe hadis çevirisi kullanılmadı |
| Görseller | Sitenin kendi çizimleri (soyut, geometrik) | Kendi işimiz | Fotoğraf, harita, başkasının çizimi yok |
| Ses | Yok | – | Doğrulanmış serbest kayıt bulunamadığı için eklenmedi |

kuranmeali.com'un “Sık Sorulan Sorular” sayfası, sitedeki meallerin başka sitelerde kullanılmasına izin verildiğini yazar; cümlenin aslı LISANSLAR.md'dedir.

## 3. Klasik eserler (müellifi 1955 ve öncesinde vefat etmiş): ${klasik.length} eser

Müelliflerin metni Türkiye'de kamu malıdır. Metinler çoğunlukla shamela.ws (el-Mektebetü'ş-Şâmile) üzerindeki dijital nüshalardan,
özgün dilinde, kısa alıntı olarak alındı. **Sorulabilecek nokta:** bu nüshalar çağdaş bir neşrin (tahkikin) dizgisidir. Biz yalnız müellifin
kendi cümlelerini aldık; neşredenin dipnotu, önsözü, açıklaması alınmadı (basılı nüshanın dipnot numaraları da betikle silindi).

${tablo(klasik)}

## 4. Çağdaş kaynaklardan kısa alıntılar: ${cagdasAlintili.length} kaynak (asıl sorulacak bölüm)

Her satırda: o kaynaktan kaç alıntı yapıldığı, toplam ve en uzun alıntının harf sayısı. Alıntılar özgün dilindedir, tırnak içinde ve kaynağıyla
birlikte verilir; anlatım bizim cümlemizdir. Türk hukukunda bu, “iktibas serbestisi” (FSEK m. 35) kapsamında değerlendirilebilir; karar için bir bilene sorulmalıdır.
İstenirse bu alıntıların tamamı tek komutla kaldırılabilir; o zaman yalnız özet ve bağlantı kalır.

${tablo(cagdasAlintili)}

## 5. Çağdaş kaynaklar, alıntısız (yalnız özet ve bağlantı): ${cagdasAlintisiz.length} kaynak

${tablo(cagdasAlintisiz)}

## 6. Bilerek kullanılmayanlar

- Diyanet ve diğer güncel mealler, telifli Türkçe hadis çevirileri, TDV İslâm Ansiklopedisi metni (yalnız özetlenip bağlantı verilir).
- Tanzil'deki “Elmalılı” meali (sadeleştirilmiş sürüm), Quran.com / Quran Foundation verisi, KFGQPC Hafs yazı tipi.
- Telifli tenkitli neşirlerin metni (yalnız karşılaştırma için bakıldı).
- Basılı kitaplardan sayfa görüntüsü, fotoğraf, el yazması fotoğrafı.
${kullanilmayan.length ? `\n## 7. Künyesi olup sayfalarda atıf verilmeyen kaynaklar (${kullanilmayan.length})\n\n${kullanilmayan.map((k) => `- ${k.yazar}, ${k.eser}`).join('\n')}\n` : ''}${eksik.size ? `\n## Uyarı: künyesi bulunamayan kaynak kimlikleri\n\n${[...eksik].map((e) => `- ${e}`).join('\n')}\n` : ''}`;
writeFileSync('KULLANILAN-KAYNAKLAR.md', cikti, 'utf8');
console.log(`✓ KULLANILAN-KAYNAKLAR.md: klasik ${klasik.length}, çağdaş alıntılı ${cagdasAlintili.length}, çağdaş alıntısız ${cagdasAlintisiz.length}, atıfsız ${kullanilmayan.length}, künyesiz ${eksik.size}`);
