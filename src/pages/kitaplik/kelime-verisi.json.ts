// Kelime testi verisi: okuyucu ve kelime testi sayfası tarayıcıda bunu okur.
import type { APIRoute } from 'astro';
import { kelimeVerisi } from '../../lib/kelime-verisi';

export const GET: APIRoute = async () => new Response(JSON.stringify(await kelimeVerisi()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
