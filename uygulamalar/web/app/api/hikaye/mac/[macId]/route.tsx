/** Maç kazanma hikâyesi (1080×1920 PNG): "ali, ayse ile mücadeleyi kazandı" */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../../sunucu/db.ts';
import { L, T, MA, Kutu, yaziRengi, Logo, siteAdi, fontListesi } from '../../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../../sunucu/istek.ts';
import { macHikayesiVerisi } from '../../../../../sunucu/hikaye.ts';
import { OyunHatasi } from '../../../../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni } from '../../../../../lib/bicim.ts';

export const runtime = 'nodejs';

/** Kupa (SVG) */
function Kupa() {
  return (
    <svg width="300" height="300" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="56" fill="#16365F" />
      <path d="M38 30h44v16c0 14-10 24-22 24S38 60 38 46Z" fill="#FFC24B" />
      <path d="M38 36H28c0 12 6 18 12 19M82 36h10c0 12-6 18-12 19" stroke="#FFC24B" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="54" y="68" width="12" height="14" fill="#F2A61E" />
      <rect x="42" y="82" width="36" height="10" rx="4" fill="#FFC24B" />
      <path d="M52 40l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#FFF3D1" transform="translate(4 -2)" />
    </svg>
  );
}

export async function GET(_: Request, ctx: { params: Promise<{ macId: string }> }) {
  try {
    const id = Number((await ctx.params).macId);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Maç bulunamadı.', 404);
    const v = await macHikayesiVerisi(await veritabani(), await mevcutOyuncu(), id);
    const ui = SEVIYE_UI[v.seviye];
    const kucult = (s: string, enCok: number) => (s.length > 12 ? Math.round(enCok * 12 / s.length) : enCok);
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', background: L, fontFamily: 'Inter', padding: '230px 90px 270px' }}>
          <Logo />
          <div style={{ display: 'flex', marginTop: 40, gap: 16 }}>
            <div style={{ display: 'flex', background: '#F28C28', color: '#2B1400', borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>MÜCADELE</div>
            <div style={{ display: 'flex', background: ui.renk, color: yaziRengi(ui.renk), borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>{ui.ad}</div>
          </div>
          <div style={{ display: 'flex', marginTop: 50 }}><Kupa /></div>
          <div style={{ display: 'flex', marginTop: 30, fontSize: kucult(v.ben, 120), fontWeight: 700, color: '#fff', letterSpacing: -3 }}>{v.ben}</div>
          <div style={{ display: 'flex', marginTop: 10, fontSize: 48, fontWeight: 500, color: '#C9DBF5', textAlign: 'center' }}>
            <span style={{ color: MA, fontWeight: 700 }}>{v.rakip}</span>&nbsp;ile mücadeleyi kazandı!
          </div>
          <div style={{ display: 'flex', width: '100%', gap: 22, marginTop: 56 }}>
            <Kutu ust="Süre" deger={sureMetni(v.sure)} alt={v.rakipSure != null ? `rakip: ${sureMetni(v.rakipSure)}` : 'rakip bitiremedi'} />
            <Kutu ust="Aramızdaki skor" deger={`${v.skorBen} - ${v.skorRakip}`} renk="#FFC58F" />
          </div>
          <div style={{ display: 'flex', flex: 1 }} />
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>Bana meydan okur musun?</div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{siteAdi()}/arkadas</div>
        </div>
      ),
      { width: 1080, height: 1920, fonts: fontListesi(), headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': `inline; filename="mavisudoku-mac-${v.macId}.png"` } },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
