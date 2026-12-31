// SÖZLÜK ÜRETİCİ
// Konu ajanlarının raporlarındaki (arastirma/RAPORLAR.json) terimleri src/content/sozluk/<kimlik>.yaml
// dosyalarına çevirir. Tanımlar ve Arapça yazımlar rapordan betikle kopyalanır; elle yazılmaz.
// Aynı terimi birden çok konu istediyse hangisinin tanımının alınacağı SECIM tablosunda yazılıdır.
//
//   node arastirma/sozluk-uret.mjs          ne yazacağını gösterir
//   node arastirma/sozluk-uret.mjs --yaz    dosyaları yazar (ÜZERİNE YAZAR; elle düzeltmeden sonra çalıştırma)

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, notuAyir, yamlYaz } from '../scripts/lib/icerik-yaz.mjs';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const raporlar = JSON.parse(readFileSync(join(kok, 'arastirma/RAPORLAR.json'), 'utf8'));

// Kaynak adı → src/content/kaynaklar/<kimlik>.yaml. Sıra önemli: ilk tutan alınır.
const KAYNAKLAR = [
  [/Minhâcü't-tâlibîn/, 'minhacut-talibin'],
  [/Hidâye/, 'el-hidaye'],
  [/Bidâyetü'l-müctehid/, 'bidayetul-muctehid'],
  [/TDV İslâm Ansiklopedisi/, 'tdv-islam-ansiklopedisi'],
  [/Kurtubî/, 'kurtubi'],
  [/Buhârî/, 'buhari'],
  [/Ebû Dâvûd/, 'ebu-davud'],
  [/ed-Dâ' ve'd-devâ'/, 'ed-da-ved-deva'],
  [/Zâdü'l-meâd/, 'zadul-mead'],
  [/Şerhu (Sahîhi )?Müslim/, 'serhu-sahihi-muslim'],
  [/Mefâtîhu'l-gayb/, 'razi'],
  [/Muğnî/, 'el-mugni'],
  [/Merâtibü'l-icmâ/, 'meratibul-icma'],
  [/Elmalılı/, 'elmalili'],
  [/İbn Kesîr, Tefsîr/, 'ibn-kesir'],
  [/Dihlevî/, 'el-insaf-dihlevi'],
  [/Risâle/, 'er-risale'],
  [/Taberî/, 'taberi'],
  [/Kâsânî/, 'bedaius-sanai'],
  [/İbn Haldûn/, 'mukaddime-ibn-haldun'],
  [/Fethu'l-bârî/, 'fethul-bari'],
  [/TÜBİTAK/, 'ince-irtidat-tubitak'],
  [/İbn Âbidîn/, 'reddul-muhtar'],
  [/İktisâd/, 'el-iktisad'],
  [/Der'u teâruz/, 'der-u-tearuz'],
  [/Bishop/, 'bishop-chaos'],
  [/Pew Research/, 'pew-dinlerin-gelecegi-2026'],
  [/Islamic Awareness/, 'islamic-awareness-karbon'],
  [/University of Birmingham/, 'birmingham-kuran-parsomeni'],
  [/Meâlimü usûli'd-dîn/, 'mealimu-usulid-din'],
  [/Şifâ/, 'es-sifa'],
  [/Bakkal/, 'bakkal-hissi-mucize-2025'],
  [/Nüzhetü'n-nazar/, 'nuzhetun-nazar'],
  [/Destûru'l-ulemâ/, 'dusturul-ulema'],
  [/Şerhu'l-Makāsıd/, 'serhul-makasid'],
];

// Aynı terimi birkaç konu tanımladıysa hangisi alınır (gerekçe: birincil kaynağa dayanan, hazır tanım olan).
const SECIM = {
  nesep: 'cok-eslilik',
  had: 'zina',
  icma: 'cok-eslilik',
  kiyas: 'mezhepler',
  mutevatir: 'hadis-cesitleri',
  munker: 'hadis-cesitleri',
  mevzu: 'hadis-cesitleri',
  mursel: 'hadis-cesitleri',
};

// Raporda tek satırda iki kaynak geçen ya da raporda hiç olmayan terimler için elle kurulan atıflar.
// Buradaki bilgiler (eser, cilt/sayfa, bağlantı) rapordaki satırdan ya da üretilmiş konu dosyasından alınmıştır.
const ELLE = {
  'fecr-i-sadik': [
    { kaynak: 'minhacut-talibin', yer: 's. 21', url: 'https://shamela.ws/book/12096/21' },
    { kaynak: 'el-hidaye', yer: 'c. 1, s. 40' },
  ],
  vitir: [
    { kaynak: 'bidayetul-muctehid', yer: 'c. 1, s. 96', url: 'https://shamela.ws/book/21739/88' },
    { kaynak: 'el-hidaye', yer: 'c. 1, s. 41' },
  ],
  // Bu iki terim Nüzhetü'n-nazar'ın künyedeki Itr baskısından değil, Ruhaylî tahkikinden okundu; sayfa numaraları o baskıya göredir.
  munker: [{ kaynak: 'nuzhetun-nazar', yer: 's. 96-98 (Ruhaylî tahkiki; künyedeki baskıdan farklıdır)', url: 'https://shamela.ws/book/37456/90' }],
  mevzu: [{ kaynak: 'nuzhetun-nazar', yer: 's. 120 (Ruhaylî tahkiki; künyedeki baskıdan farklıdır)', url: 'https://shamela.ws/book/37456/114' }],
  'tibb-i-nebevi': [
    { kaynak: 'mukaddime-ibn-haldun', yer: 'c. 1, s. 651', url: 'https://shamela.ws/book/12320/649' },
    { kaynak: 'zadul-mead', yer: 'c. 4, s. 33 (karşı görüş)' },
  ],
};

// İçki konusunun raporu yok (ilk konu elle yürütüldü). Tanımlar icki-yasagi sayfasındaki kaynaklı cümlelerden
// çıkarıldı; hazır birer sözlük tanımı değildir. Atıflar src/content/konular/icki-yasagi.md ile aynıdır.
const EK_TERIMLER = [
  {
    kimlik: 'hamr',
    terim: 'Hamr',
    kisaAciklama:
      "Sarhoş edici içki. Hanefî kaynağı el-Hidâye'ye göre asıl anlamı, kaynayıp keskinleşen ve köpüğünü atan çiğ üzüm suyudur. Çoğunluk ise “Sarhoşluk veren her şey hamrdır” hadisine dayanarak her sarhoş edici içeceği hamr sayar (Müslim 2003). (İçki konusundaki kaynaklardan çıkarıldı; hazır bir sözlük tanımı değildir.)",
    atiflar: [{ kaynak: 'el-hidaye', yer: '4/393, 4/395', url: 'https://shamela.ws/book/11820/1057' }],
  },
  {
    kimlik: 'tedric',
    terim: 'Tedrîc',
    kisaAciklama:
      'Bir hükmün bir anda değil, adım adım getirilmesi. Kurtubî, içki yasağının böyle geldiğini söyler. (Kurtubî’nin kullanımından çıkarıldı; hazır bir sözlük tanımı değildir.)',
    atiflar: [{ kaynak: 'kurtubi', yer: '6/286', url: 'https://shamela.ws/book/20855/2383' }],
  },
];

const YER = /(c\.\s*\d+,\s*s\.\s*[\d-]+.*|s\.\s*[\d-]+.*|\d+\/\d+.*|no:\s*\d+.*|§.*|[“"”].*|\b\d{3,4}\b.*)$/;

function atiflariKur(t, uyarilar) {
  if (ELLE[t.kimlik]) return ELLE[t.kimlik];
  const ad = t.kaynakAdi ?? '';
  if (!ad || ad.includes('[KAYNAK GEREKLİ]')) return [];
  const es = KAYNAKLAR.find(([desen]) => desen.test(ad));
  if (!es) {
    uyarilar.push(`${t.kimlik}: kaynak eşleşmedi → ${ad}`);
    return [];
  }
  if (!existsSync(join(kok, 'src/content/kaynaklar', `${es[1]}.yaml`))) {
    uyarilar.push(`${t.kimlik}: künye dosyası yok → ${es[1]}`);
    return [];
  }
  const yer = (ad.match(YER)?.[0] ?? 'terimin geçtiği bölüm').trim().replace(/^2020-2070,\s*/, '').replace(/, Stanford Encyclopedia of Philosophy$/, '');
  const url = typeof t.kaynakUrl === 'string' && /^https?:\/\//.test(t.kaynakUrl) ? t.kaynakUrl : undefined;
  return [{ kaynak: es[1], yer, url }];
}

const secilen = new Map();
for (const [konu, rapor] of Object.entries(raporlar)) {
  for (const t of rapor.terimler ?? []) {
    const once = secilen.get(t.kimlik);
    const tercih = SECIM[t.kimlik];
    if (!once || tercih === konu) secilen.set(t.kimlik, { ...t, konu });
  }
}
for (const t of EK_TERIMLER) if (!secilen.has(t.kimlik)) secilen.set(t.kimlik, { ...t, konu: 'icki-yasagi' });

const uyarilar = [];
const dosyalar = [];
for (const t of [...secilen.values()].sort((a, b) => a.kimlik.localeCompare(b.kimlik))) {
  const atiflar = t.atiflar ?? atiflariKur(t, uyarilar);
  // Tanımın sonundaki editör notu okura gösterilmez; ayrı alana alınır.
  const { tanim, not: editorNotu } = notuAyir(t.kisaAciklama.trim());
  let aciklama = tanim;
  if (atiflar.length === 0 && !aciklama.includes('[KAYNAK GEREKLİ]')) aciklama += ' [KAYNAK GEREKLİ]';
  // Ajanın kaynaktan betikle kopyalamadığını bildirdiği Arapça yazımlar sözlüğe alınmaz.
  const ARAPCA_ATLA = ['adalet-zabt', 'sened'];
  const arapca = typeof t.arapca === 'string' && /[\u0600-\u06FF]/.test(t.arapca) && !ARAPCA_ATLA.includes(t.kimlik) ? t.arapca.trim() : undefined;
  dosyalar.push([
    `src/content/sozluk/${t.kimlik}.yaml`,
    `# ${t.konu} konusunun raporundan arastirma/sozluk-uret.mjs ile üretildi.\n` +
      yamlYaz({ terim: t.terim, kisaAciklama: aciklama, editorNotu, arapca, durum: 'incelemede', atiflar }) +
      '\n',
  ]);
}

for (const u of uyarilar) console.log('UYARI', u);
console.log(`${dosyalar.length} terim`);
dosyalariYaz(kok, Object.fromEntries(dosyalar));
