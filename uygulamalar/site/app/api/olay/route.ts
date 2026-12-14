import { olay } from '../../../sunucu/olay.ts';
import { seviyeMi } from '../../../lib/seviye.ts';

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

/** Sayfa görüntüleme ve oyun başlatma sayacı (anonim) */
export async function POST(istek: Request) {
  if (BOT.test(istek.headers.get('user-agent') ?? '')) return new Response(null, { status: 204 });
  const g = await istek.json().catch(() => null) as { tur?: string; yol?: string; seviye?: string } | null;
  if (g?.tur === 'sayfa' && typeof g.yol === 'string' && /^\/[\w\-/.%]*$/.test(g.yol) && !g.yol.startsWith('/yonetim')) {
    const yol = g.yol.replace(/^\/bulmaca\/\d+$/, '/bulmaca/*').replace(/^\/arkadasinla-sudoku-oyna\/[A-Z0-9]{5}$/, '/arkadasinla-sudoku-oyna/*');
    await olay('sayfa', yol);
  } else if (g?.tur === 'basla' && seviyeMi(g.seviye)) await olay('basla', g.seviye);
  return new Response(null, { status: 204 });
}
