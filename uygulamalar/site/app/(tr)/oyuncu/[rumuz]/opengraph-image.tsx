import { ImageResponse } from 'next/og';
import { yaziTipleri, Logo } from '../../../../sunucu/gorsel.tsx';
import { acikProfil } from '../../../../sunucu/arkadas.ts';

export const alt = 'MaviSudoku oyuncu profili';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** WhatsApp paylaşım kartı: rumuz, unvan, puan, genel sıra ve rozet sayısı (emoji yok, yazı tipi güvenli) */
export default async function ProfilGorseli({ params }: { params: Promise<{ rumuz: string }> }) {
  let rumuz = '';
  try { rumuz = decodeURIComponent((await params).rumuz).slice(0, 20); } catch { /* bozuk adres */ }
  const p = rumuz ? await acikProfil(null, rumuz).catch(() => null) : null;
  const ad = p?.rumuz ?? 'MaviSudoku oyuncusu';
  const kutular: [string, string][] = p ? [
    ['Toplam puan', p.puan.toLocaleString('tr-TR')],
    ['Genel sıra', p.genelSira ? `${p.genelSira}.` : '–'],
    ['Rozet', String(p.rozetler.length)],
  ] : [];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF', fontFamily: 'Inter', padding: '64px 72px' }}>
        <Logo />
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <div style={{ width: 150, height: 150, borderRadius: 75, background: p?.renk ?? '#0066D6', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 76, fontWeight: 700 }}>{ad.slice(0, 1).toLocaleUpperCase('tr')}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: ad.length > 14 ? 64 : 80, fontWeight: 700, letterSpacing: -2.5, color: '#1D1D1F', lineHeight: 1.05 }}>{ad}</div>
            {p && (
              <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                <div style={{ display: 'flex', padding: '10px 24px', borderRadius: 999, background: p.unvan.renk, color: '#FFFFFF', fontSize: 30, fontWeight: 700 }}>{p.unvan.ad}</div>
                {p.siraRozeti && <div style={{ display: 'flex', padding: '10px 24px', borderRadius: 999, background: '#F2F6FD', color: '#0066D6', fontSize: 30, fontWeight: 700 }}>{p.siraRozeti.rozet.ad}</div>}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            {kutular.map(([e, d]) => (
              <div key={e} style={{ display: 'flex', flexDirection: 'column', padding: '16px 28px', borderRadius: 22, background: '#F5F5F7' }}>
                <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, color: '#6E6E73' }}>{e}</div>
                <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, color: '#1D1D1F' }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', padding: '22px 40px', borderRadius: 999, background: '#0066D6', color: '#FFFFFF', fontSize: 32, fontWeight: 700 }}>Benimle yarış</div>
        </div>
      </div>
    ),
    { ...size, fonts: await yaziTipleri() },
  );
}
