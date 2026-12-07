/** Oda hikâyesi (1080×1920 PNG): "Odada 2. oldum" + ilk üç. Yalnızca oyun bitince, odadaki oyuncu, gerçek sonuçla üretebilir */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../../sunucu/db.ts';
import { L, T, MA, Kutu, yaziRengi, Logo, siteAdi, fontListesi, HavaliMaskot, Zemin, ZEMIN_RENGI, VIDEO_KARE } from '../../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../../sunucu/istek.ts';
import { odaDurumu, kodGecerli } from '../../../../../sunucu/oda.ts';
import { OyunHatasi } from '../../../../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni } from '../../../../../lib/bicim.ts';

export const runtime = 'nodejs';

const MADALYA = ['#FFC24B', '#D7E2F0', '#E8A56B'];

export async function GET(istek: Request, ctx: { params: Promise<{ kod: string }> }) {
  try {
    const kare = Math.max(0, Math.min(VIDEO_KARE - 1, Number(new URL(istek.url).searchParams.get('kare')) || 0));
    const kod = String((await ctx.params).kod ?? '').toUpperCase();
    if (!kodGecerli(kod)) throw new OyunHatasi('Oda bulunamadı.', 404);
    const d = await odaDurumu(await veritabani(), await mevcutOyuncu(), kod);
    const ben = d.oyuncular.find((o) => o.ben);
    if (!ben || !d.bitti || ben.sira == null) throw new OyunHatasi('Bu görsel oyun bitince odadaki oyuncular için hazırlanır.', 403);
    const ui = SEVIYE_UI[d.seviye];
    const birinci = ben.sira === 1;
    const ilkUc = d.oyuncular.filter((o) => o.sira != null && o.sira <= 3).sort((a, b) => a.sira! - b.sira!);
    const kisalt = (s: string) => (s.length > 14 ? s.slice(0, 13) + '…' : s);
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', backgroundImage: ZEMIN_RENGI, backgroundColor: L, fontFamily: 'Inter', padding: '230px 90px 270px' }}>
          <Zemin />
          <Logo />
          <div style={{ display: 'flex', marginTop: 40, gap: 16 }}>
            <div style={{ display: 'flex', background: '#F28C28', color: '#2B1400', borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>{d.oyuncular.length} KİŞİLİK ODA</div>
            <div style={{ display: 'flex', background: ui.renk, color: yaziRengi(ui.renk), borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>{ui.ad}</div>
          </div>
          <div style={{ display: 'flex', marginTop: 28 }}><HavaliMaskot boyut={200} kare={kare} aksesuar={birinci ? 'tac' : 'gozluk'} /></div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 104, fontWeight: 700, color: birinci ? '#FFC24B' : '#fff', letterSpacing: -3 }}>{birinci ? 'Odada birinciyim!' : `Odada ${ben.sira}. oldum`}</div>
          <div style={{ display: 'flex', marginTop: 34, width: '100%', flexDirection: 'column', gap: 14 }}>
            {ilkUc.map((o) => (
              <div key={o.ad} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '20px 30px', borderRadius: 28, background: o.ben ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)', border: o.ben ? `3px solid ${MA}` : '3px solid transparent' }}>
                <div style={{ display: 'flex', width: 66, height: 66, borderRadius: 33, background: MADALYA[o.sira! - 1], color: '#1A2B45', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 700 }}>{o.sira}</div>
                <div style={{ display: 'flex', flex: 1, fontSize: 46, fontWeight: 700, color: '#fff' }}>{kisalt(o.ad)}</div>
                <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, color: '#FFC58F' }}>{(o.puan ?? o.canliPuan).toLocaleString('tr-TR')}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', width: '100%', gap: 22, marginTop: 30 }}>
            <Kutu ust="Puanım" deger={(ben.puan ?? ben.canliPuan).toLocaleString('tr-TR')} renk="#FFC58F" />
            <Kutu ust="Süre" deger={ben.sure != null ? sureMetni(ben.sure) : '—'} alt={`${ben.hata} hata`} />
          </div>
          <div style={{ display: 'flex', flex: 1 }} />
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>Bir sonraki odaya <span style={{ color: MA }}>&nbsp;sen de gel!</span></div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{siteAdi()}/arkadas</div>
        </div>
      ),
      { width: 1080, height: 1920, fonts: fontListesi(), headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': `inline; filename="mavisudoku-oda-${kod}.png"` } },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
