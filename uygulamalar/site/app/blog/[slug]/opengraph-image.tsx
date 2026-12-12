import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BLOG_YAZILARI, blogYazisiBul } from '../../../lib/icerik/blog-yazilari.ts';

export const alt = 'MaviSudoku blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = () => BLOG_YAZILARI.map((y) => ({ slug: y.slug }));

const RENK = ['#AFCBF2', '#84B1EB', '#5895E2', '#2B7BDC', '#0066D6'];

/** Blog kapak görseli: başlık solda, büyük kapak işareti ve basamak ızgarası sağda */
export default async function Kapak({ params }: { params: Promise<{ slug: string }> }) {
  const y = blogYazisiBul((await params).slug);
  const klasor = join(process.cwd(), 'sunucu', 'yazitipi');
  const [kalin, orta] = await Promise.all([readFile(join(klasor, 'Inter-Bold.ttf')), readFile(join(klasor, 'Inter-Medium.ttf'))]);
  const isaret = y?.kapak && /^[\p{Script=Latin}\p{N}\p{P}′ ]+$/u.test(y.kapak) ? y.kapak : '';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#FFFFFF', fontFamily: 'Inter', padding: 72, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 28, fontWeight: 700, color: '#1D1D1F' }}>
            <svg width="40" height="40" viewBox="0 0 66 66">{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={RENK[r + c]} />))}</svg>
            MaviSudoku · Blog
          </div>
          <div style={{ marginTop: 36, fontSize: 64, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2, color: '#1D1D1F' }}>{y?.baslik ?? 'MaviSudoku blog'}</div>
        </div>
        <div style={{ display: 'flex', width: 380, height: 380, borderRadius: 48, background: '#EEF3FC', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {isaret
            ? <div style={{ fontSize: isaret.length > 2 ? 120 : 180, fontWeight: 700, color: '#0066D6', letterSpacing: -6 }}>{isaret}</div>
            : <svg width="240" height="240" viewBox="0 0 66 66">{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 23} y={r * 23} width="20" height="20" rx="5" fill={RENK[r + c]} />))}</svg>}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Inter', data: kalin, weight: 700 }, { name: 'Inter', data: orta, weight: 500 }] },
  );
}
