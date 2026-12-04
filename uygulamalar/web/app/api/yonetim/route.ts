import { veritabani } from '../../../sunucu/db.ts';
import { mevcutOyuncu, kaynakKontrol, govde, hataYaniti } from '../../../sunucu/istek.ts';
import { yoneticiMi } from '../../../sunucu/olcum.ts';
import { askiyaAl, askiyiKaldir, yorumDurumu, cozumSiralamasi } from '../../../sunucu/yonetim.ts';
import { OyunHatasi } from '../../../sunucu/oyun.ts';

export const dynamic = 'force-dynamic';

/** Yönetim işlemi: { islem: 'askiya-al' | 'askiyi-kaldir' | 'yorum-gizle' | 'yorum-goster' | 'cozum-cikar' | 'cozum-geri-al', id, neden? } */
export async function POST(istek: Request) {
  try {
    kaynakKontrol(istek);
    const o = await mevcutOyuncu();
    if (o?.tip !== 'uye' || !yoneticiMi(o.rumuz)) throw new OyunHatasi('Bulunamadı.', 404);
    const g = await govde<{ islem: string; id: number; neden?: string }>(istek);
    const id = Number(g.id);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Geçersiz kayıt.');
    const db = await veritabani();
    switch (g.islem) {
      case 'askiya-al': await askiyaAl(db, o.id, id, String(g.neden ?? '')); break;
      case 'askiyi-kaldir': await askiyiKaldir(db, o.id, id); break;
      case 'yorum-gizle': await yorumDurumu(db, o.id, id, true); break;
      case 'yorum-goster': await yorumDurumu(db, o.id, id, false); break;
      case 'cozum-cikar': await cozumSiralamasi(db, o.id, id, true); break;
      case 'cozum-geri-al': await cozumSiralamasi(db, o.id, id, false); break;
      default: throw new OyunHatasi('Bilinmeyen işlem.');
    }
    return Response.json({ tamam: true });
  } catch (e) { return hataYaniti(e); }
}
