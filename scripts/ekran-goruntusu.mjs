// Edge'in başsız modunu Chrome DevTools Protocol ile sürerek ekran görüntüsü alır.
// Ek paket gerektirmez (Node 22+ yerleşik WebSocket ve fetch kullanır).
//
// Kullanım:  node scripts/ekran-goruntusu.mjs <isler.json>
// isler.json: [{ "dosya": "yol/sayfa.html", "sorgu": "?a=1", "cikti": "yol/ad.png",
//                "genislik": 390, "yukseklik": 844, "olcek": 2, "mobil": true,
//                "tema": "dark", "tamSayfa": true }]
// "dosya" yerine "url" (http://...) da verilebilir.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const isDosyasi = process.argv[2];
if (!isDosyasi) {
  console.error('Kullanım: node scripts/ekran-goruntusu.mjs <isler.json>');
  process.exit(1);
}
const isler = JSON.parse(readFileSync(isDosyasi, 'utf8'));

const adaylar = [
  process.env.EDGE_YOLU,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].filter(Boolean);
const tarayici = adaylar.find((yol) => existsSync(yol));
if (!tarayici) {
  console.error('Edge veya Chrome bulunamadı. EDGE_YOLU ortam değişkenini ayarlayın.');
  process.exit(1);
}

const port = 9300 + Math.floor(Math.random() * 600);
const profil = mkdtempSync(join(tmpdir(), 'goruntu-profil-'));
const surec = spawn(
  tarayici,
  ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profil}`, '--no-first-run', '--hide-scrollbars', 'about:blank'],
  { stdio: 'ignore' }
);
const taban = `http://127.0.0.1:${port}`;
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

async function hazirOl() {
  for (let i = 0; i < 60; i++) {
    try {
      return await (await fetch(`${taban}/json/version`)).json();
    } catch {
      await bekle(250);
    }
  }
  throw new Error('Tarayıcı başlatılamadı.');
}

function baglan(adres) {
  return new Promise((coz, reddet) => {
    const ws = new WebSocket(adres);
    let sira = 0;
    const bekleyen = new Map();
    const dinleyen = new Map();
    ws.onopen = () =>
      coz({
        gonder(method, params = {}) {
          const id = ++sira;
          ws.send(JSON.stringify({ id, method, params }));
          return new Promise((c, r) => bekleyen.set(id, { c, r }));
        },
        olay(ad) {
          return new Promise((c) => dinleyen.set(ad, c));
        },
        kapat: () => ws.close(),
      });
    ws.onerror = (e) => reddet(new Error(`WebSocket hatası: ${e.message ?? e.type}`));
    ws.onmessage = (m) => {
      const veri = JSON.parse(m.data);
      if (veri.id && bekleyen.has(veri.id)) {
        const { c, r } = bekleyen.get(veri.id);
        bekleyen.delete(veri.id);
        veri.error ? r(new Error(veri.error.message)) : c(veri.result);
      } else if (veri.method && dinleyen.has(veri.method)) {
        dinleyen.get(veri.method)(veri.params);
        dinleyen.delete(veri.method);
      }
    };
  });
}

// Başsız tarayıcıda çizim karesi bazen hiç gelmez; betik asılı kalmasın diye 4 saniyelik üst sınır var.
const cizimiBekle =
  'Promise.race([document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))), new Promise((r) => setTimeout(() => r(false), 4000))])';
const enCok = (soz, ms) => Promise.race([soz, new Promise((c) => setTimeout(c, ms))]);

async function cek(is) {
  const adres = is.url ?? pathToFileURL(resolve(is.dosya)).href + (is.sorgu ?? '');
  const hedef = await (await fetch(`${taban}/json/new?about:blank`, { method: 'PUT' })).json();
  const sayfa = await baglan(hedef.webSocketDebuggerUrl);
  try {
    const olcu = { width: is.genislik ?? 1280, height: is.yukseklik ?? 800, deviceScaleFactor: is.olcek ?? 1, mobile: Boolean(is.mobil) };
    await sayfa.gonder('Page.enable');
    await sayfa.gonder('Emulation.setDeviceMetricsOverride', olcu);
    if (is.tema) await sayfa.gonder('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: is.tema }] });
    // onBetik: sayfa yüklenmeden önce çalışır (ör. localStorage ile tasarım seçmek).
    if (is.onBetik) await sayfa.gonder('Page.addScriptToEvaluateOnNewDocument', { source: is.onBetik });
    const yuklendi = sayfa.olay('Page.loadEventFired');
    await sayfa.gonder('Page.navigate', { url: adres });
    await enCok(yuklendi, 20000);
    await sayfa.gonder('Runtime.evaluate', { expression: cizimiBekle, awaitPromise: true });
    // sonBetik: sayfa yüklendikten sonra çalışır (ör. menüyü açmak, bir düğmeye basmak).
    // "olc": true ise sonBetik'in döndürdüğü değer yazdırılır (ör. taşma ölçümü); "cikti" yoksa görüntü alınmaz.
    if (is.sonBetik) {
      const yanit = await sayfa.gonder('Runtime.evaluate', { expression: is.sonBetik, awaitPromise: true, returnByValue: true });
      if (yanit.exceptionDetails) console.log('BETİK HATASI', adres, yanit.exceptionDetails.exception?.description ?? yanit.exceptionDetails.text);
      else if (is.olc) console.log('ÖLÇÜM', adres, JSON.stringify(yanit.result?.value));
      await sayfa.gonder('Runtime.evaluate', { expression: cizimiBekle, awaitPromise: true });
    }
    if (is.tamSayfa) {
      // Pencereyi içerik boyuna uzat: sabit (fixed) öğeler de tam boy çizilir.
      const { cssContentSize } = await sayfa.gonder('Page.getLayoutMetrics');
      await sayfa.gonder('Emulation.setDeviceMetricsOverride', { ...olcu, height: Math.ceil(cssContentSize.height) });
      await sayfa.gonder('Runtime.evaluate', { expression: cizimiBekle, awaitPromise: true });
    }
    if (!is.cikti) return;
    const { data } = await sayfa.gonder('Page.captureScreenshot', { format: 'png' });
    mkdirSync(dirname(resolve(is.cikti)), { recursive: true });
    writeFileSync(resolve(is.cikti), Buffer.from(data, 'base64'));
    console.log('✓', is.cikti);
  } finally {
    sayfa.kapat();
    await fetch(`${taban}/json/close/${hedef.id}`).catch(() => {});
  }
}

let cikis = 0;
try {
  const surum = await hazirOl();
  for (const is of isler) await cek(is);
  const tarayiciBag = await baglan(surum.webSocketDebuggerUrl);
  await tarayiciBag.gonder('Browser.close').catch(() => {});
} catch (hata) {
  console.error('HATA:', hata.message);
  cikis = 1;
} finally {
  await bekle(400);
  if (surec.exitCode === null) surec.kill();
  try {
    rmSync(profil, { recursive: true, force: true });
  } catch {
    // Profil klasörü hâlâ kilitliyse bırak; geçici klasördedir.
  }
}
process.exit(cikis);
