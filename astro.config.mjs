import { defineConfig } from 'astro/config';

// Yayın adresi ortam değişkeninden gelir; aynı kod hem kendi sunucumda
// hem GitHub Pages altındaki bir klasörde çalışır.
export default defineConfig({
  site: process.env.SITE ?? 'https://ornek.invalid',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
});
