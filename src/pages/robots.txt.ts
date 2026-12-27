import type { APIRoute } from 'astro';
import { adres } from '../icerik/yollar';
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *
Allow: /

Sitemap: ${new URL(adres('sitemap.xml'), site).href}
`);
