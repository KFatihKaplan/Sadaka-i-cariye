// İÇERİK ŞEMASI
// Her içerik dosyası derlemede bu şemaya göre denetlenir; hata varsa derleme durur.
// Yeni konu eklemek = src/content/konular/ altına bir .md dosyası eklemek.

import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const durum = z.enum(['taslak', 'incelemede', 'onayli']);
const dayanak = z.enum(['ayet', 'hadis', 'icma', 'kiyas']);

/** Onaylı içerikte kimin, ne zaman onayladığı zorunludur. */
const onayAlanlari = {
  durum,
  inceleyen: z.string().optional(),
  onayTarihi: z.coerce.date().optional(),
};
function onayKurali(veri: { durum: string; inceleyen?: string; onayTarihi?: Date }, ctx: z.RefinementCtx) {
  if (veri.durum === 'onayli' && (!veri.inceleyen || !veri.onayTarihi)) {
    ctx.addIssue({ code: 'custom', message: '"onayli" içerikte "inceleyen" ve "onayTarihi" zorunludur.' });
  }
}

/** Atıf: bir iddianın dayandığı kaynak. Doğrulamayı kolaylaştırmak için bağlantı ve özgün alıntı taşır. */
const atif = z.object({
  kaynak: reference('kaynaklar'),
  /** Cilt, sayfa veya numara. Örn: "c. 3, s. 670" */
  yer: z.string(),
  /** Kaynağın açılıp kontrol edilebileceği adres. */
  url: z.url().optional(),
  /** Özgün dilde, kaynaktan birebir alınmış kısa alıntı. */
  alinti: z.string().optional(),
  alintiDili: z.enum(['ar', 'tr']).default('ar'),
});
const atiflar = z.array(atif).default([]);

/** Ayet referansı: "2:219" veya "5:90-91". Metin konu dosyasına yazılmaz, veri dosyasından gelir. */
const ayetRef = z.string().regex(/^\d{1,3}:\d{1,3}(-\d{1,3})?$/, 'Biçim "2:219" veya "5:90-91" olmalı.');

const konular = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/konular' }),
  schema: z
    .object({
      baslik: z.string(),
      soru: z.string(),
      bolum: z.enum(['sorular', 'kelam', 'hadis-usulu']),
      ...onayAlanlari,
      sira: z.number().default(100),
      kisaCevap: z.string(),
      gorsel: z.object({ tur: z.enum(['yok', 'zaman-cizgisi', 'domino', 'agac']) }).default({ tur: 'yok' }),
      dayanaklar: z.array(dayanak).min(1),
      ayetler: z
        .array(
          z.object({
            ref: ayetRef,
            /** Zaman çizgisindeki kısa etiket. Örn: "1. adım" */
            asama: z.string().optional(),
            /** Zaman çizgisinde görünen bir cümlelik özet. */
            ozet: z.string().optional(),
            /** "Bu ayet ne getirdi?" kutusundaki açıklama; iddiaları aciklamaAtiflari ile kaynaklanır. */
            aciklama: z.string().optional(),
            aciklamaAtiflari: atiflar,
            inisOlayi: z
              .object({
                metin: z.string(),
                /** Rivayet zayıfsa veya tartışmalıysa true; sayfada açıkça belirtilir. */
                zayifRivayet: z.boolean().default(false),
                not: z.string().optional(),
                hadisler: z.array(reference('hadisler')).default([]),
                atiflar,
              })
              .optional(),
          })
        )
        .default([]),
      hukumAdimlari: z.array(z.object({ metin: z.string(), dayanak, hadisler: z.array(reference('hadisler')).default([]), atiflar })).default([]),
      tefsirler: z.array(z.object({ mufessir: z.string(), ozet: z.string(), atiflar })).default([]),
      mezhepler: z
        .array(z.object({ mezhep: z.enum(['hanefi', 'safii', 'maliki', 'hanbeli']), gorus: z.string(), atiflar }))
        .default([]),
      /** Görüş ayrılığı varsa burada açıkça yazılır. */
      gorusAyriligi: z.object({ metin: z.string(), atiflar }).optional(),
      /** En çok üç ilgili soru; eksik kalırsa aynı etiketli konularla tamamlanır. */
      ilgili: z.array(reference('konular')).max(3).default([]),
      etiketler: z.array(z.string()).default([]),
    })
    .superRefine(onayKurali),
});

const hadisler = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/hadisler' }),
  schema: z
    .object({
      /** Arapça metin: kaynaktan araçla kopyalanır, elle yazılmaz. */
      arapca: z.string(),
      ceviri: z.string(),
      /** editor-meali: sitenin kendi Türkçe ifadesi. lisansli-ceviri: lisansı doğrulanmış hazır çeviri. */
      ceviriTuru: z.enum(['editor-meali', 'lisansli-ceviri']),
      ravi: z.string().optional(),
      kaynak: reference('kaynaklar'),
      bolum: z.string().optional(),
      numara: z.string(),
      /** Numaranın hangi baskı veya siteye göre olduğu. */
      numaralandirma: z.string(),
      sihhat: z.enum(['sahih', 'hasen-sahih', 'hasen', 'zayif', 'mevzu', 'belirtilmemis']),
      /** Sıhhat hükmünü veren âlim ve eseri. */
      hukmuVeren: z.string(),
      url: z.url().optional(),
      /** Aynı rivayetin geçtiği diğer kaynaklar. */
      digerKaynaklar: z.array(z.string()).default([]),
      not: z.string().optional(),
      ...onayAlanlari,
    })
    .superRefine(onayKurali),
});

const sozluk = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/sozluk' }),
  schema: z
    .object({
      terim: z.string(),
      kisaAciklama: z.string(),
      arapca: z.string().optional(),
      atiflar,
      ...onayAlanlari,
    })
    .superRefine(onayKurali),
});

const kaynaklar = defineCollection({
  // Her eser bir dosya: dosya adı kaynağın kimliğidir (ör. taberi.yaml → "taberi").
  loader: glob({ pattern: '**/*.yaml', base: './src/content/kaynaklar' }),
  schema: z.object({
    yazar: z.string(),
    /** Vefat yılı; kaynağın telif durumunu ve dönemini gösterir. */
    vefat: z.string().optional(),
    eser: z.string(),
    baski: z.string().optional(),
    url: z.url().optional(),
    tur: z.enum(['tefsir', 'hadis', 'fikih', 'kelam', 'usul', 'meal', 'diger']),
    dil: z.enum(['ar', 'tr']).default('ar'),
  }),
});

export const collections = { konular, hadisler, sozluk, kaynaklar };
