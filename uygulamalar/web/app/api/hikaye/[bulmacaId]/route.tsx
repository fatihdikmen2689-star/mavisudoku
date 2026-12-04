/**
 * Instagram hikâyesi görseli (1080×1920 PNG): oyuncunun bu bulmacadaki gerçek sonucu.
 * Bulmacanın yalnızca verilen rakamları çizilir; çözüm gösterilmez.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { veritabani, depoKoku } from '../../../../sunucu/db.ts';
import { mevcutOyuncu, hataYaniti } from '../../../../sunucu/istek.ts';
import { hikayeVerisi } from '../../../../sunucu/hikaye.ts';
import { OyunHatasi } from '../../../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni, sayi } from '../../../../lib/bicim.ts';

export const runtime = 'nodejs';

let fontlar: { orta: Buffer; kalin: Buffer } | null = null;
function fontlariYukle() {
  if (!fontlar) {
    const k = join(depoKoku(), 'uygulamalar', 'web', 'sunucu', 'yazitipi');
    fontlar = { orta: readFileSync(/*turbopackIgnore: true*/ join(k, 'Inter-Medium.ttf')), kalin: readFileSync(/*turbopackIgnore: true*/ join(k, 'Inter-Bold.ttf')) };
  }
  return fontlar;
}

const L = '#0B2545', L2 = '#16365F', M = '#2F7BF5', MA = '#7FB2FF', T = '#F28C28';

function Izgara({ bulmaca, boyut }: { bulmaca: string; boyut: number }) {
  const n = Math.round(Math.sqrt(bulmaca.length));
  const kS = n === 9 ? 3 : 2, kW = n === 4 ? 2 : 3;
  const h = Math.floor((boyut - 8) / n);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: '#123056', border: `4px solid ${MA}`, borderRadius: 22, overflow: 'hidden' }}>
      {Array.from({ length: n }, (_, r) => (
        <div key={r} style={{ display: 'flex' }}>
          {Array.from({ length: n }, (_, c) => {
            const v = bulmaca[r * n + c];
            return (
              <div key={c} style={{
                width: h, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRight: c === n - 1 ? '0' : `${(c + 1) % kW === 0 ? 4 : 1.5}px solid ${(c + 1) % kW === 0 ? MA : '#2D4E7C'}`,
                borderBottom: r === n - 1 ? '0' : `${(r + 1) % kS === 0 ? 4 : 1.5}px solid ${(r + 1) % kS === 0 ? MA : '#2D4E7C'}`,
                color: '#fff', fontSize: h * 0.56, fontWeight: 700,
              }}>{v !== '0' ? v : ''}</div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Kutu({ ust, deger, alt, renk = '#fff' }: { ust: string; deger: string; alt?: string; renk?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, background: L2, borderRadius: 28, padding: '24px 28px', gap: 4 }}>
      <div style={{ display: 'flex', color: '#9CC1F5', fontSize: 28, fontWeight: 500 }}>{ust}</div>
      <div style={{ display: 'flex', color: renk, fontSize: 54, fontWeight: 700 }}>{deger}</div>
      {alt && <div style={{ display: 'flex', color: '#C9DBF5', fontSize: 24, fontWeight: 500 }}>{alt}</div>}
    </div>
  );
}

/** Seviye renginin üstünde okunur yazı rengi (açık renklerde lacivert) */
function yaziRengi(hex: string): string {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? L : '#fff';
}

export async function GET(_: Request, ctx: { params: Promise<{ bulmacaId: string }> }) {
  try {
    const id = Number((await ctx.params).bulmacaId);
    if (!Number.isInteger(id) || id <= 0) throw new OyunHatasi('Bulmaca bulunamadı.', 404);
    const v = await hikayeVerisi(await veritabani(), await mevcutOyuncu(), id);
    const f = fontlariYukle();
    const site = (process.env.SITE_URL ?? 'https://mavisudoku.com').replace(/^https?:\/\//, '').replace(/\/$/, '');
    const ui = SEVIYE_UI[v.seviye];
    return new ImageResponse(
      (
        <div style={{ width: 1080, height: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', background: L, fontFamily: 'Inter', padding: '250px 90px 280px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 84, height: 84, borderRadius: 22, background: M, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 48, fontWeight: 700 }}>9</div>
            <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, color: '#fff' }}>Mavi<span style={{ color: MA }}>Sudoku</span></div>
          </div>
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
          <div style={{ display: 'flex', marginTop: 50 }}><Izgara bulmaca={v.bulmaca} boyut={420} /></div>
          <div style={{ display: 'flex', flex: 1 }} />
          {/* Davet */}
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, color: '#fff' }}>Sen geçebilir misin?</div>
          <div style={{ display: 'flex', marginTop: 22, background: T, color: '#2B1400', borderRadius: 999, padding: '24px 48px', fontSize: 42, fontWeight: 700 }}>{site}/bulmaca/{v.bulmacaId}</div>
        </div>
      ),
      {
        width: 1080, height: 1920,
        fonts: [{ name: 'Inter', data: f.orta, weight: 500, style: 'normal' }, { name: 'Inter', data: f.kalin, weight: 700, style: 'normal' }],
        headers: { 'Cache-Control': 'private, no-store', 'Content-Disposition': `inline; filename="mavisudoku-${v.bulmacaId}.png"` },
      },
    );
  } catch (e) {
    return hataYaniti(e);
  }
}
