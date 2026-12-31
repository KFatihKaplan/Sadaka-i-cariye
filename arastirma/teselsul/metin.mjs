// İndirilen HTML sayfalarını düz metne çevirir: node metin.mjs dosya.html ...
import { readFileSync, writeFileSync } from 'node:fs';
for (const f of process.argv.slice(2)) {
  let s = readFileSync(f, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  s = s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&[lr]dquo;/g,'"').replace(/&rsquo;/g,"'");
  writeFileSync(f.replace(/\.\w+$/, '.txt'), s.replace(/\s+/g, ' '));
}
