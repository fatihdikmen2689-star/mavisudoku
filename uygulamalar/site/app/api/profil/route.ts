import { oyuncuyuGetirYaDaAc, rumuzSorunu } from '../../../sunucu/oyuncu.ts';
import { veritabani } from '../../../sunucu/db.ts';

/** Rumuz değiştir */
export async function POST(istek: Request) {
  const g = await istek.json().catch(() => null) as { rumuz?: unknown } | null;
  const rumuz = typeof g?.rumuz === 'string' ? g.rumuz.trim() : '';
  const sorun = rumuzSorunu(rumuz);
  if (sorun) return Response.json({ hata: sorun }, { status: 400 });
  const o = await oyuncuyuGetirYaDaAc();
  const vt = await veritabani();
  const r = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [o.id, rumuz]);
  if (!r.length) return Response.json({ hata: 'Bu rumuz alınmış.' }, { status: 409 });
  return Response.json({ rumuz });
}
