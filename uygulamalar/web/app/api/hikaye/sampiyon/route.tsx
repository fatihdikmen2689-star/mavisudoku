/** Aylık mücadele şampiyonu hikâyesi (1080×1920 PNG): yalnızca geçen ayın şampiyonu üretebilir */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../sunucu/db.ts';
import { L, T, MA, Kutu, Logo, siteAdi, fontListesi } from '../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../sunucu/istek.ts';
import { aylikSampiyon } from '../../../../sunucu/mucadele.ts';
import { OyunHatasi } from '../../../../sunucu/oyun.ts';

export const runtime = 'nodejs';

function Tac() {
  return (
    <svg width="320" height="260" viewBox="0 0 120 96">
      <path d="M10 30l25 22L60 10l25 42 25-22-10 56H20Z" fill="#FFC24B" stroke="#F2A61E" strokeWidth="3" strokeLinejoin="round" />
      <rect x="20" y="76" width="80" height="12" rx="4" fill="#F2A61E" />
      <circle cx="60" cy="10" r="7" fill="#7FB2FF" /><circle cx="10" cy="30" r="6" fill="#7FB2FF" /><circle cx="110" cy="30" r="6" fill="#7FB2FF" />
      <circle cx="60" cy="58" r="8" fill="#F28C28" />
    </svg>
  );
}

export async function GET() {
  try {
    const o = await mevcutOyuncu();
    const s = await aylikSampiyon(await veritabani(), o);
    if (!s || !s.ben || !s.gecenAy) throw new OyunHatasi('Bu görsel yalnızca ayın mücadele şampiyonu için hazırlanır.', 403);
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', background: L, fontFamily: 'Inter', padding: '230px 90px 270px' }}>
          <Logo />
          <div style={{ display: 'flex', marginTop: 70 }}><Tac /></div>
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
