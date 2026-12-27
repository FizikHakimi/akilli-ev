import { writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

const kok = (process.env.BASE ?? '/').replace(/\/?$/, '/');

// Derleme bitince sunucu dosyalarını yazar: Apache için 404 kuralı, GitHub Pages için .nojekyll.
const sunucuDosyalari = {
  name: 'sunucu-dosyalari',
  hooks: {
    'astro:build:done': ({ dir }) => {
      writeFileSync(new URL('.nojekyll', dir), '');
      writeFileSync(new URL('.htaccess', dir), `ErrorDocument 404 ${kok}404.html
<If "%{REQUEST_URI} =~ m#^${kok}en/#">
  ErrorDocument 404 ${kok}en/404/index.html
</If>
AddType image/webp .webp
AddType font/woff2 .woff2
AddType video/mp4 .mp4
AddType text/vtt .vtt
<IfModule mod_headers.c>
  <FilesMatch "\\.(webp|woff2|svg|jpg|png|mp4)$">
    Header set Cache-Control "public, max-age=31536000"
  </FilesMatch>
</IfModule>
`);
    },
  },
};

// Yayın adresi ortam değişkeniyle değiştirilebilir; aynı kod hem kendi sunucumda
// hem GitHub Pages altındaki bir klasörde çalışır.
export default defineConfig({
  site: process.env.SITE ?? 'https://akilliev.emrecanacik.com.tr',
  base: kok,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [sunucuDosyalari],
  image: { responsiveStyles: false },
});
