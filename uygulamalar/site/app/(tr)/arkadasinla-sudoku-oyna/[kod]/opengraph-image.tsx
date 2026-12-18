import { ImageResponse } from 'next/og';
import { odaDurumu, kodMu } from '../../../../sunucu/oda.ts';
import { yaziTipleri, Logo } from '../../../../sunucu/gorsel.tsx';
import { SEVIYE } from '../../../../lib/seviye.ts';

export const alt = 'MaviSudoku sudoku odası daveti';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Davet bağlantısının önizlemesi: "X seni sudokuya çağırıyor" ve oda kodu */
export default async function DavetGorseli({ params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  const d = kodMu(kod) ? await odaDurumu(kod, null).catch(() => null) : null;
  const kurucu = d?.uyeler.find((u) => u.sahip)?.rumuz;
  const baslik = kurucu ? `${kurucu} seni sudokuya çağırıyor` : 'Sudoku odasına davetlisin';
  const alt = d ? `${SEVIYE[d.seviye].ad} · ${d.kapasite} kişilik oda` : 'Aynı bulmaca, aynı anda';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF', fontFamily: 'Inter', padding: '64px 72px' }}>
        <Logo />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: baslik.length > 30 ? 64 : 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2.5, color: '#1D1D1F', maxWidth: 1000 }}>{baslik}</div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 34, fontWeight: 500, color: '#6E6E73' }}>{alt} · İlk bitiren kazanır</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {[...kod].map((h, i) => (
              <div key={i} style={{ width: 84, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 18, background: '#F2F6FD', border: '2px solid #D5E3F8', fontSize: 56, fontWeight: 700, color: '#0066D6' }}>{h}</div>
            ))}
          </div>
          <div style={{ display: 'flex', padding: '22px 40px', borderRadius: 999, background: '#0066D6', color: '#FFFFFF', fontSize: 34, fontWeight: 700 }}>Odaya katıl</div>
        </div>
      </div>
    ),
    { ...size, fonts: await yaziTipleri() },
  );
}
