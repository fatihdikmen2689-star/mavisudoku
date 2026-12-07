/** Maç hikâyesi (1080×1920 PNG): kazanan "ali, ayse ile mücadeleyi kazandı", kaybeden "ali, ayse ile kıyasıya mücadele etti" */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../../sunucu/db.ts';
import { L, T, MA, Kutu, yaziRengi, Logo, siteAdi, fontListesi, HavaliMaskot, Zemin, ZEMIN_RENGI, VIDEO_KARE } from '../../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../../sunucu/istek.ts';
import { macHikayesiVerisi } from '../../../../../sunucu/hikaye.ts';
import { OyunHatasi } from '../../../../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni } from '../../../../../lib/bicim.ts';

export const runtime = 'nodejs';

export async function GET(istek: Request, ctx: { params: Promise<{ macId: string }> }) {
  try {
    const kare = Math.max(0, Math.min(VIDEO_KARE - 1, Number(new URL(istek.url).searchParams.get('kare')) || 0));
    const id = Number((await ctx.params).macId);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Maç bulunamadı.', 404);
    const v = await macHikayesiVerisi(await veritabani(), await mevcutOyuncu(), id);
    const ui = SEVIYE_UI[v.seviye];
    const kucult = (s: string, enCok: number) => (s.length > 12 ? Math.round(enCok * 12 / s.length) : enCok);
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', backgroundImage: ZEMIN_RENGI, backgroundColor: L, fontFamily: 'Inter', padding: '230px 90px 270px' }}>
          <Zemin />
          <Logo />
          <div style={{ display: 'flex', marginTop: 40, gap: 16 }}>
            <div style={{ display: 'flex', background: '#F28C28', color: '#2B1400', borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>MÜCADELE</div>
            <div style={{ display: 'flex', background: ui.renk, color: yaziRengi(ui.renk), borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>{ui.ad}</div>
          </div>
          <div style={{ display: 'flex', marginTop: 40 }}><HavaliMaskot boyut={270} kare={kare} /></div>
          <div style={{ display: 'flex', marginTop: 30, fontSize: kucult(v.ben, 120), fontWeight: 700, color: '#fff', letterSpacing: -3 }}>{v.ben}</div>
          <div style={{ display: 'flex', marginTop: 10, fontSize: 48, fontWeight: 500, color: '#C9DBF5', textAlign: 'center' }}>
            <span style={{ color: MA, fontWeight: 700 }}>{v.rakip}</span>&nbsp;{v.kazandi ? 'ile mücadeleyi kazandı!' : 'ile kıyasıya mücadele etti!'}
          </div>
          <div style={{ display: 'flex', width: '100%', gap: 22, marginTop: 56 }}>
            <Kutu ust="Süre" deger={v.sure != null ? sureMetni(v.sure) : '—'} alt={v.rakipSure != null ? `rakip: ${sureMetni(v.rakipSure)}` : 'rakip bitiremedi'} />
            <Kutu ust="Aramızdaki skor" deger={`${v.skorBen} - ${v.skorRakip}`} renk="#FFC58F" />
          </div>
          <div style={{ display: 'flex', flex: 1 }} />
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>{v.kazandi ? 'Bana meydan okur musun?' : 'Rövanş yakında!'}</div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{siteAdi()}/arkadas</div>
        </div>
      ),
      { width: 1080, height: 1920, fonts: fontListesi(), headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': `inline; filename="mavisudoku-mac-${v.macId}.png"` } },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
