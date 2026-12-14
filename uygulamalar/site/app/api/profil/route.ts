import { oyuncuyuGetirYaDaAc, rumuzSorunu, mevcutOyuncu, cikisYap } from '../../../sunucu/oyuncu.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { RENKLER } from '../../../sunucu/profil.ts';

/** Rumuz ya da profil rengi değiştir */
export async function POST(istek: Request) {
  const g = await istek.json().catch(() => null) as { rumuz?: unknown; renk?: unknown } | null;
  if (typeof g?.renk === 'string') {
    if (!(RENKLER as readonly string[]).includes(g.renk)) return Response.json({ hata: 'Geçersiz renk.' }, { status: 400 });
    const o = await mevcutOyuncu();
    if (!o) return Response.json({ hata: 'Önce oyuncu olmalısın.' }, { status: 401 });
    await (await veritabani()).sorgu('UPDATE y_oyuncu SET renk = $2 WHERE id = $1', [o.id, g.renk]);
    return Response.json({ renk: g.renk });
  }
  const rumuz = typeof g?.rumuz === 'string' ? g.rumuz.trim() : '';
  const sorun = rumuzSorunu(rumuz);
  if (sorun) return Response.json({ hata: sorun }, { status: 400 });
  const o = await oyuncuyuGetirYaDaAc();
  const vt = await veritabani();
  const r = await vt.sorgu('UPDATE y_oyuncu SET rumuz = $2 WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM y_oyuncu WHERE lower(rumuz) = lower($2) AND id <> $1) RETURNING id', [o.id, rumuz]);
  if (!r.length) return Response.json({ hata: 'Bu rumuz alınmış.' }, { status: 409 });
  return Response.json({ rumuz });
}

/** Hesabı ve bütün sonuçları kalıcı olarak sil (KVKK: silme hakkı) */
export async function DELETE() {
  const o = await mevcutOyuncu();
  if (o) {
    const vt = await veritabani();
    await vt.sorgu('DELETE FROM y_oyuncu WHERE id = $1', [o.id]);
  }
  await cikisYap();
  return Response.json({ tamam: true });
}
