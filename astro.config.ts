import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Yayın adresi ve alt yol GitHub Actions iş akışından gelir (bkz. .github/workflows/yayin.yml).
// Böylece kullanıcı adı ve depo adı koda gömülmez; özel alan adına geçmek de kod değişikliği istemez.
const site = process.env.SITE_ADRESI ?? 'http://localhost:4321';
const base = process.env.ALT_YOL || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Geliştirme sunucusu bu klasörleri izlemez: arastirma/ içinde on binlerce indirilmiş sayfa var;
  // izlenince sunucu çok geç açılıyor ve içerik ayarı zaman aşımına uğruyor. Site bu klasörlerden bir şey okumaz.
  vite: { server: { watch: { ignored: ['**/arastirma/**', '**/tasarim-onizleme/**', '**/dist-onizleme/**'] } } },
});
