/** Aylık mücadele şampiyonu hikâyesi (1080×1920 PNG): yalnızca geçen ayın şampiyonu üretebilir */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../sunucu/db.ts';
import { L, T, MA, Kutu, Logo, siteAdi, fontListesi, HavaliMaskot, Zemin, ZEMIN_RENGI, VIDEO_KARE } from '../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../sunucu/istek.ts';
import { aylikSampiyon } from '../../../../sunucu/mucadele.ts';
import { OyunHatasi } from '../../../../sunucu/oyun.ts';

export const runtime = 'nodejs';

export async function GET(istek: Request) {
  try {
    const kare = Math.max(0, Math.min(VIDEO_KARE - 1, Number(new URL(istek.url).searchParams.get('kare')) || 0));
    const o = await mevcutOyuncu();
    const s = await aylikSampiyon(await veritabani(), o);
    if (!s || !s.ben || !s.gecenAy) throw new OyunHatasi('Bu görsel yalnızca ayın mücadele şampiyonu için hazırlanır.', 403);
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', backgroundImage: ZEMIN_RENGI, backgroundColor: L, fontFamily: 'Inter', padding: '230px 90px 270px' }}>
          <Zemin />
          <Logo />
          <div style={{ display: 'flex', marginTop: 40 }}><HavaliMaskot boyut={270} aksesuar="tac" kare={kare} /></div>
          <div style={{ display: 'flex', marginTop: 30, fontSize: 52, fontWeight: 500, color: '#C9DBF5' }}>{s.ay} ayının</div>
          <div style={{ display: 'flex', marginTop: 6, fontSize: 84, fontWeight: 700, color: '#FFC24B', letterSpacing: -2 }}>Mücadele Şampiyonu</div>
          <div style={{ display: 'flex', marginTop: 40, fontSize: s.rumuz.length > 12 ? Math.round(1440 / s.rumuz.length) : 120, fontWeight: 700, color: '#fff' }}>{s.rumuz}</div>
          <div style={{ display: 'flex', width: '100%', gap: 22, marginTop: 56 }}>
            <Kutu ust="Galibiyet" deger={String(s.galibiyet)} alt="arkadaşla oyna maçlarında" renk="#FFC58F" />
          </div>
          <div style={{ display: 'flex', flex: 1 }} />
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>Tacımı almaya <span style={{ color: MA }}>&nbsp;var mısın?</span></div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{siteAdi()}/arkadas</div>
        </div>
      ),
      { width: 1080, height: 1920, fonts: fontListesi(), headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': 'inline; filename="mavisudoku-sampiyon.png"' } },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
