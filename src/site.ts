// Sitenin adı ve bölümleri tek yerde durur; ad değişirse yalnız bu dosya değişir.

export const SITE = {
  ad: 'Arayan Bulur',
  slogan: 'Bildiğimiz hükümlere hangi ayetten, hangi olaydan varılıyor?',
  aciklama:
    "Kur'an, kelam ve hadis usulünü sade ve görsel biçimde anlatan, ücretsiz ve reklamsız Türkçe eğitim sitesi.",
  dil: 'tr',
} as const;

export const BOLUMLER = [
  { id: 'sorular', ad: 'Sorular', ikon: 'sorular', aciklama: 'Hükümlere hangi delilden varıldığını soru soru izle.' },
  { id: 'ibadet', ad: 'İbadet', ikon: 'ibadet', aciklama: 'Namaz vakitleri, özel günler, zekât hesabı ve namazın kılınışı; delili ve kaynağıyla.' },
  { id: 'kitaplik', ad: 'Kitaplık', ikon: 'kitaplik', aciklama: "Kur'an ve meal okuyucu, telifsiz eserler." },
  { id: 'kelam', ad: 'Kelam', ikon: 'kelam', aciklama: 'İnanç konularında akıl yürütmeyi adım adım gör.' },
  { id: 'hadis-usulu', ad: 'Hadis Usulü', ikon: 'agac', aciklama: 'Rivayetlerin nasıl sınıflandırıldığını ağaç üzerinde keşfet.' },
] as const;

export type BolumKimligi = (typeof BOLUMLER)[number]['id'];

export const DAYANAK_ADLARI = { ayet: 'Ayet', hadis: 'Hadis', icma: 'İcma', kiyas: 'Kıyas', akil: 'Aklî delil', veri: 'Veri' } as const;
export type Dayanak = keyof typeof DAYANAK_ADLARI;

export const MEZHEP_ADLARI = { hanefi: 'Hanefî', safii: 'Şâfiî', maliki: 'Mâlikî', hanbeli: 'Hanbelî' } as const;

export const DURUM_ADLARI = { taslak: 'Taslak', incelemede: 'İncelemede', onayli: 'Onaylı' } as const;
