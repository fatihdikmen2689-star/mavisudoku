import { olay } from '../../../sunucu/olay.ts';
import { cocukPdf, EN_FAZLA_ADET, seviyePdf, pdfSeviyeMi, pdfDiliMi, SEVIYE_PDF_EN_FAZLA } from '../../../sunucu/yazdir.ts';

export const runtime = 'nodejs';

/** Yazdırılabilir sudoku PDF'i. Aynı tohum her zaman aynı PDF'i verir (önbelleğe alınabilir). */
export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const verilen = Number.parseInt(p.get('tohum') ?? '', 10);
  const sabit = Number.isFinite(verilen) && verilen >= 0;
  const tohum = sabit ? verilen % 2 ** 31 : Math.floor(Math.random() * 2 ** 31);
  const seviye = p.get('seviye');
  const dilP = p.get('dil');
  const dil = pdfDiliMi(dilP) ? dilP : 'tr';
  const ek = dil === 'tr' ? '' : `-${dil}`;
  let pdf: Uint8Array, ad: string;
  if (pdfSeviyeMi(seviye)) {
    const adet = Math.min(SEVIYE_PDF_EN_FAZLA, Math.max(1, Number.parseInt(p.get('adet') ?? '', 10) || 8));
    pdf = await seviyePdf({ seviye, adet, tohum, dil });
    ad = `mavisudoku-${seviye}-sudoku${ek}-${tohum}.pdf`;
  } else {
    const boyut = p.get('boyut') === '6' ? 6 : p.get('boyut') === '9' ? 9 : 4;
    const adet = Math.min(EN_FAZLA_ADET, Math.max(1, Number.parseInt(p.get('adet') ?? '', 10) || 6));
    pdf = await cocukPdf({ boyut, adet, tohum, dil });
    ad = `mavisudoku-cocuk-${boyut}x${boyut}${ek}-${tohum}.pdf`;
  }
  if (!/bot|crawl|spider/i.test(istek.headers.get('user-agent') ?? '')) await olay('pdf', pdfSeviyeMi(seviye) ? seviye : `cocuk-${p.get('boyut') ?? '4'}`);
  return new Response(pdf as unknown as BodyInit, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${ad}"`,
      'Cache-Control': sabit ? 'public, max-age=86400, immutable' : 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
