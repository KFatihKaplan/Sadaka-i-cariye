// ARAMA DİZİNİ: derlemede üretilen küçük JSON. Canlı derlemede yalnız onaylı konular girer.
import type { APIRoute } from 'astro';
import { konulariGetir, konuYolu } from '../lib/icerik';
import { yol } from '../lib/yollar';
import { BOLUMLER } from '../site';

export const GET: APIRoute = async () => {
  const konular = await konulariGetir();
  const dizin = konular.map((konu) => ({
    baslik: konu.data.baslik,
    soru: konu.data.soru,
    ozet: konu.data.kisaCevap,
    etiketler: konu.data.etiketler,
    bolum: BOLUMLER.find((b) => b.id === konu.data.bolum)!.ad,
    adres: yol(konuYolu(konu)),
  }));
  return new Response(JSON.stringify(dizin), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
