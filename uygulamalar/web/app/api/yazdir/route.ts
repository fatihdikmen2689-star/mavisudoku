import { cocukPdf, EN_FAZLA_ADET, SAYFA_BASI, seviyePdf, pdfSeviyeMi, SEVIYE_PDF_EN_FAZLA } from '../../../sunucu/yazdir.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { olayKaydet } from '../../../sunucu/olcum.ts';

export const runtime = 'nodejs';

export async function GET(istek: Request) {
  const p = new URL(istek.url).searchParams;
  const seviye = p.get('seviye');
  if (pdfSeviyeMi(seviye)) {
    const verilenT = Number.parseInt(p.get('tohum') ?? '', 10);
    const tohumS = Number.isFinite(verilenT) && verilenT >= 0 ? verilenT % 2 ** 31 : Math.floor(Math.random() * 2 ** 31);
    const adetS = Math.min(SEVIYE_PDF_EN_FAZLA, Math.max(1, Number.parseInt(p.get('adet') ?? '', 10) || 8));
    const pdfS = await seviyePdf({ seviye, adet: adetS, tohum: tohumS });
    if (!/bot|crawl|spider/i.test(istek.headers.get('user-agent') ?? '')) await olayKaydet(await veritabani(), 'pdf');
    return new Response(pdfS as unknown as BodyInit, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="mavisudoku-${seviye}-sudoku-${tohumS}.pdf"`,
        'Cache-Control': Number.isFinite(verilenT) ? 'public, max-age=86400, immutable' : 'no-store',
      },
    });
  }
  const boyut = p.get('boyut') === '6' ? 6 : p.get('boyut') === '9' ? 9 : 4;
  // adet: toplam bulmaca (en fazla 12); eski bağlantılardaki "sayfa" da kabul edilir
  const eskiSayfa = Number.parseInt(p.get('sayfa') ?? '', 10);
  const istenen = Number.parseInt(p.get('adet') ?? '', 10) || (eskiSayfa > 0 ? eskiSayfa * SAYFA_BASI[boyut] : 6);
  const adet = Math.min(EN_FAZLA_ADET, Math.max(1, istenen));
  const verilen = Number.parseInt(p.get('tohum') ?? '', 10);
  const tohum = Number.isFinite(verilen) && verilen >= 0 ? verilen % 2 ** 31 : Math.floor(Math.random() * 2 ** 31);
  const pdf = await cocukPdf({ boyut, adet, tohum });
  if (!/bot|crawl|spider/i.test(istek.headers.get('user-agent') ?? '')) await olayKaydet(await veritabani(), 'pdf');
  return new Response(pdf as unknown as BodyInit, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="mavisudoku-cocuk-${boyut}x${boyut}-${tohum}.pdf"`,
      // Aynı tohum her zaman aynı PDF'i verir; önbelleğe alınabilir
      'Cache-Control': Number.isFinite(verilen) ? 'public, max-age=86400, immutable' : 'no-store',
    },
  });
}
