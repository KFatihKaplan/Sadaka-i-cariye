// DOĞRULAMA LİSTESİ ÜRETİCİ
// Konu ajanlarının raporlarından (arastirma/RAPORLAR.json) DOGRULAMA.md dosyasını üretir:
// içeriği onaylayacak kişinin konu konu nereye bakması gerektiğini tek yerde toplar.
//   node arastirma/dogrulama-listesi.mjs

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const raporlar = JSON.parse(readFileSync(join(kok, 'arastirma/RAPORLAR.json'), 'utf8'));

const konular = readdirSync(join(kok, 'src/content/konular')).filter((ad) => ad.endsWith('.md')).map((ad) => ad.replace(/\.md$/, '')).map((kimlik) => {
  const md = readFileSync(join(kok, 'src/content/konular', `${kimlik}.md`), 'utf8');
  const al = (alan) => new RegExp(`^${alan}:\\s*"?(.+?)"?\\s*$`, 'm').exec(md)?.[1] ?? '';
  return { kimlik, baslik: al('baslik'), bolum: al('bolum'), sira: Number(al('sira') || 999), isaret: (md.match(/\[KAYNAK GEREKLİ\]/g) ?? []).length, rapor: raporlar[kimlik] };
});
konular.sort((a, b) => a.sira - b.sira);

// Raporlar meal alınmadan önce yazıldı; "meal henüz yok" türü notlar artık geçerli olmadığı için listeye alınmaz.
const eskimis = (o) => /meal/i.test(o) && /(henüz|eksik|toplu|alınınca|alınacak|bekliyor|alınmamış|eklenmedi)/i.test(o) && String(o).length < 260;
const liste = (ogelerHam) => ((ogeler) => ogeler?.length ? ogeler.map((o) => `- ${String(o).replace(/\s+/g, ' ').trim()}`).join('\n') : '- (yok)')(ogelerHam?.filter((o) => !eskimis(String(o))));

let cikti = `# Doğrulama listesi

Bu dosya, içeriği onaylayacak kişi için hazırlandı: her konuda neye özellikle bakılması gerektiğini toplar.
Konuları yazan araştırma ajanlarının raporlarından betikle üretilir (\`node arastirma/dogrulama-listesi.mjs\`); elle düzenlenmez.

**Nasıl kullanılır?**
1. \`npm run dev\` ile siteyi açın; her konu sayfasının üstünde “İncelemede” bandı görünür.
2. Sayfadaki her iddianın altında kaynak satırı vardır: bağlantıya tıklayınca kaynağın sayfası, “Özgün metni göster”e tıklayınca oradan kopyalanan Arapça (ya da özgün dildeki) cümle açılır.
3. Aşağıdaki listede o konu için işaretlenen yerlere öncelik verin.
4. Uygun bulduğunuz konunun dosyasında (\`src/content/konular/<konu>.md\`) \`durum: onayli\`, \`inceleyen\` ve \`onayTarihi\` alanlarını doldurun. Konunun hadisleri (\`src/content/hadisler/\`) ve seçili meal (\`src/data/kuran/meal-ayarlari.json\`) de onaylı olmalıdır; değilse derleme durur ve nedenini söyler.

**Bütün konular için geçerli notlar**
- Hadislerin Türkçesi kelime kelime çeviri değil, sitenin kendi anlam aktarımıdır; her biri Arapçasıyla karşılaştırılmalıdır.
- Arapça alıntılar shamela.ws ve sunnah.com'daki dijital metinlerden araçla kopyalandı; basılı nüshalarla karşılaştırılmadı.
- Hadislerin sıhhat derecesi ve hükmü veren âlim her kartta yazılıdır; çoğu sunnah.com kaydından ya da tahkik notundan alınmıştır.
- Sözlükteki kısa tanımların bir kısmı hazır bir sözlük tanımı değil, kaynağın kullanımından çıkarılmıştır; böyle olanlar tanımda belirtilmiştir.
- Meal henüz seçilip onaylanmadı (şimdilik İzmirli gösteriliyor; ayrıntı \`LISANSLAR.md\`).

`;

for (const k of konular) {
  const r = k.rapor;
  if (!r) {
    cikti += `## ${k.sira}. ${k.baslik}\n\nSayfa: \`/${k.bolum}/${k.kimlik}/\` · Dosya: \`src/content/konular/${k.kimlik}.md\` · Sayfadaki \`[KAYNAK GEREKLİ]\` işareti: ${k.isaret}\n\nBu konu ilk örnek olarak ayrı yürütüldü; ajan raporu yoktur. Görüş ayrılıkları ve zayıf rivayetler sayfanın kendisinde işaretlidir.\n\n`;
    continue;
  }
  cikti += `## ${k.sira}. ${k.baslik}

Sayfa: \`/${k.bolum}/${k.kimlik}/\` · Dosya: \`src/content/konular/${k.kimlik}.md\` · Sayfadaki \`[KAYNAK GEREKLİ]\` işareti: ${k.isaret}

### Kaynaklar, istenen açıdan farklı ne söylüyor?
${liste(r.aciFarklari)}

### Bulunamayanlar ve kaynağı eksik yerler
${liste(r.kaynakGerekli)}

### Özellikle bakılması gerekenler
${liste(r.ilahiyatciDikkat)}

`;
}

writeFileSync(join(kok, 'DOGRULAMA.md'), cikti, 'utf8');
console.log(`✓ DOGRULAMA.md (${konular.length} konu)`);
