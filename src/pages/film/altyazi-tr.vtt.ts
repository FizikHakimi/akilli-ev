import { vtt } from '../../icerik/film';
export const GET = () => new Response(vtt('tr'), { headers: { 'content-type': 'text/vtt; charset=utf-8' } });
