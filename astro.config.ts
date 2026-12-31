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
});
