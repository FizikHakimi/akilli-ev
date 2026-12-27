import type { APIRoute } from 'astro';
import { harita } from '../icerik/harita';
export const GET: APIRoute = ({ site }) => {
  const tam = (y: string) => new URL(y, site).href;
  const url = harita.flatMap((h) => (['tr', 'en'] as const).map((d) => `  <url>
    <loc>${tam(h.yol[d])}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${tam(h.yol.tr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${tam(h.yol.en)}"/>
  </url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${url.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
