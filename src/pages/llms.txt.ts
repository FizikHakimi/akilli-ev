// Yapay zekâ araçlarının siteyi tanıması için kısa özet (GEO).
import type { APIRoute } from 'astro';
import { harita } from '../icerik/harita';
export const GET: APIRoute = ({ site }) => {
  const satir = (d: 'tr' | 'en') => harita.map((h) => `- [${h.ad[d]}](${new URL(h.yol[d], site).href}): ${h.ozet[d]}`).join('\n');
  return new Response(`# Akıllı Ev

> Akıllı ampul, priz, kilit, kamera, duman dedektörü ve ev merkezini oda oda tanıtan iki dilli site. Akdeniz Üniversitesi Web Tasarımının Temelleri dersi final projesidir; ürünler örnektir, satış yapılmaz.

## Türkçe sayfalar

${satir('tr')}

## English pages

${satir('en')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
