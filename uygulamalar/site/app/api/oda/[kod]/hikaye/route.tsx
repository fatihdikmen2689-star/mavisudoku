import { ImageResponse } from 'next/og';
import { odaDurumu, kodMu } from '../../../../../sunucu/oda.ts';
import { mevcutOyuncu } from '../../../../../sunucu/oyuncu.ts';
import { yaziTipleri, Logo } from '../../../../../sunucu/gorsel.tsx';
import { SEVIYE } from '../../../../../lib/seviye.ts';
import { sureMetni } from '../../../../../lib/tarih.ts';

const MADALYA = ['#F5B82E', '#B8C2CF', '#D9925A'];

/** Oda sonucu, Instagram hikâyesi boyutunda (1080×1920); bakan oyuncu vurgulanır */
export async function GET(_: Request, { params }: { params: Promise<{ kod: string }> }) {
  const kod = (await params).kod.toUpperCase();
  if (!kodMu(kod)) return new Response('Bulunamadı', { status: 404 });
  const o = await mevcutOyuncu();
  const d = await odaDurumu(kod, o?.id ?? null);
  if (!d || !d.baslangic) return new Response('Bulunamadı', { status: 404 });
  const bitenler = d.uyeler.filter((u) => u.sure != null);
  if (!bitenler.length) return new Response('Henüz sonuç yok', { status: 404 });
  const benSira = bitenler.findIndex((u) => u.ben) + 1;
  const baslik = benSira === 1 ? 'Odada birinci oldum!' : benSira > 1 ? `Odada ${benSira}. oldum` : `${bitenler[0].rumuz} kazandı`;
  const liste = d.uyeler.slice(0, 6);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: 'linear-gradient(180deg, #0066D6 0%, #0A4FB0 100%)', fontFamily: 'Inter', padding: '110px 80px 120px', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', padding: '18px 28px', borderRadius: 28, background: '#FFFFFF', alignSelf: 'flex-start' }}><Logo boyut={52} yazi={40} /></div>
        <div style={{ margin: 'auto 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 38, fontWeight: 500, color: '#CFE0F7' }}>{SEVIYE[d.seviye].ad} · {d.uyeler.length} kişilik oda · Oda {kod}</div>
        <div style={{ marginTop: 24, display: 'flex', fontSize: baslik.length > 18 ? 96 : 116, lineHeight: 1.02, fontWeight: 700, letterSpacing: -4 }}>{baslik}</div>
        <div style={{ marginTop: 70, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {liste.map((u, i) => {
            const bitti = u.sure != null;
            return (
              <div key={u.rumuz} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '26px 32px', borderRadius: 30, background: u.ben ? '#FFFFFF' : 'rgba(255,255,255,0.12)', color: u.ben ? '#0B2A55' : '#FFFFFF', opacity: u.ayrildi ? 0.6 : 1 }}>
                <div style={{ width: 72, height: 72, borderRadius: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 700, background: bitti && i < 3 ? MADALYA[i] : u.ben ? '#E6EEF9' : 'rgba(255,255,255,0.18)', color: bitti && i < 3 ? '#3A2600' : 'inherit' }}>{i + 1}</div>
                <div style={{ flex: 1, display: 'flex', fontSize: 44, fontWeight: 700, overflow: 'hidden' }}>{u.rumuz}{u.ben ? ' (ben)' : ''}</div>
                <div style={{ display: 'flex', fontSize: 38, fontWeight: 500 }}>{bitti ? sureMetni(u.sure!) : u.ayrildi ? 'çıktı' : '—'}</div>
              </div>
            );
          })}
        </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', fontSize: 46, fontWeight: 700 }}>Aynı bulmaca. Aynı anda.</div>
          <div style={{ display: 'flex', fontSize: 38, fontWeight: 500, color: '#CFE0F7' }}>mavisudoku.com/arkadas</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920, fonts: await yaziTipleri(), headers: { 'Cache-Control': 'no-store' } },
  );
}
