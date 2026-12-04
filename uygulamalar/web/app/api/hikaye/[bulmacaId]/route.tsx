/**
 * Instagram hikâyesi görseli (1080×1920 PNG): oyuncunun bu bulmacadaki gerçek sonucu.
 * Bulmacanın yalnızca verilen rakamları çizilir; çözüm gösterilmez.
 */
import { ImageResponse } from 'next/og';
import { veritabani } from '../../../../sunucu/db.ts';
import { L, L2, T, Izgara, Kutu, yaziRengi, Logo, siteAdi, fontListesi, HavaliMaskot, Zemin, ZEMIN_RENGI, VIDEO_KARE } from '../../../../sunucu/hikaye-cizim.tsx';
import { mevcutOyuncu, hataYaniti } from '../../../../sunucu/istek.ts';
import { hikayeVerisi } from '../../../../sunucu/hikaye.ts';
import { OyunHatasi } from '../../../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni, sayi } from '../../../../lib/bicim.ts';

export const runtime = 'nodejs';

export async function GET(istek: Request, ctx: { params: Promise<{ bulmacaId: string }> }) {
  try {
    const kare = Math.max(0, Math.min(VIDEO_KARE - 1, Number(new URL(istek.url).searchParams.get('kare')) || 0));
    const id = Number((await ctx.params).bulmacaId);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Bulmaca bulunamadı.', 404);
    const v = await hikayeVerisi(await veritabani(), await mevcutOyuncu(), id);
    const site = siteAdi();
    const ui = SEVIYE_UI[v.seviye];
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', backgroundImage: ZEMIN_RENGI, backgroundColor: L, fontFamily: 'Inter', padding: '250px 90px 280px' }}>
          <Zemin />
          <Logo />
          {/* Seviye ve bulmaca */}
          <div style={{ display: 'flex', marginTop: 46, gap: 16 }}>
            <div style={{ display: 'flex', background: ui.renk, color: yaziRengi(ui.renk), borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 700 }}>{ui.ad}</div>
            <div style={{ display: 'flex', background: L2, color: '#C9DBF5', borderRadius: 999, padding: '12px 30px', fontSize: 34, fontWeight: 500 }}>Bulmaca #{v.bulmacaId}</div>
          </div>
          {/* Süre */}
          <div style={{ display: 'flex', marginTop: 30, fontSize: 200, fontWeight: 700, color: '#fff', letterSpacing: -6, lineHeight: 1 }}>{sureMetni(v.sure)}</div>
          <div style={{ display: 'flex', marginTop: 10, fontSize: 44, fontWeight: 500, color: '#C9DBF5' }}>sürede çözdüm</div>
          {/* Kutular */}
          <div style={{ display: 'flex', width: '100%', gap: 22, marginTop: 44 }}>
            <Kutu ust="Sıralama" deger={v.sira ? `${sayi(v.sira)}.` : '—'} alt={v.sira ? `${sayi(v.toplam)} kişi içinde` : undefined} />
            <Kutu ust="Puan" deger={`+${sayi(v.puan)}`} />
            {v.seri >= 2 ? <Kutu ust="Seri" deger={`${v.seri} gün`} renk="#FFC58F" /> : <Kutu ust="Hata" deger={String(v.hata)} />}
          </div>
          {/* Bulmaca önizlemesi (yalnızca verilen rakamlar) */}
          <div style={{ display: 'flex', marginTop: 50, width: '100%', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <HavaliMaskot boyut={235} kare={kare} />
            <Izgara bulmaca={v.bulmaca} boyut={330} />
          </div>
          <div style={{ display: 'flex', flex: 1 }} />
          {/* Davet */}
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>Sen geçebilir misin?</div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{site}/bulmaca/{v.bulmacaId}</div>
        </div>
      ),
      {
        width: 1080, height: 1920,
        fonts: fontListesi(),
        headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': `inline; filename="mavisudoku-${v.bulmacaId}.png"` },
      },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
