/** Bağlantı paylaşıldığında (WhatsApp, X, Facebook, Google) görünen 1200×630 önizleme görseli */
import { ImageResponse } from 'next/og';
import { L, MA, T, Izgara, fontListesi, siteAdi, yaziRengi } from './hikaye-cizim.tsx';
import { Maskot } from '../bilesenler/Maskot.tsx';

export const PAYLASIM_BOYUTU = { width: 1200, height: 630 };

// Yalnızca süs: gerçek bir sudoku çözümünden boşluklar açılmış hali
const ORNEK = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';

export function paylasimGorseli({ baslik, alt, rozet, rozetRenk = T }: { baslik: string; alt: string; rozet?: string; rozetRenk?: string }) {
  const boyut = baslik.length > 34 ? 54 : baslik.length > 24 ? 62 : 72;
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', position: 'relative', backgroundImage: 'linear-gradient(150deg, #10305E 0%, #0B2545 55%, #0E2B55 100%)', backgroundColor: L, fontFamily: 'Inter', padding: '56px 64px' }}>
        <div style={{ position: 'absolute', top: -220, left: -200, width: 640, height: 640, borderRadius: 320, background: 'radial-gradient(circle, rgba(47,123,245,.40) 0%, rgba(47,123,245,0) 70%)', display: 'flex' }} />
        <div style={{ position: 'absolute', top: 330, left: 820, width: 620, height: 620, borderRadius: 310, background: 'radial-gradient(circle, rgba(242,140,40,.22) 0%, rgba(242,140,40,0) 70%)', display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', paddingRight: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: '#2F7BF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 38, fontWeight: 700 }}>9</div>
            <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, color: '#fff' }}>Mavi<span style={{ color: MA }}>Sudoku</span></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {rozet && <div style={{ display: 'flex', alignSelf: 'flex-start', background: rozetRenk, color: yaziRengi(rozetRenk), fontSize: 26, fontWeight: 700, padding: '8px 20px', borderRadius: 999 }}>{rozet}</div>}
            <div style={{ display: 'flex', fontSize: boyut, fontWeight: 700, color: '#fff', lineHeight: 1.1 }}>{baslik}</div>
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 500, color: '#C9DBF5', lineHeight: 1.35 }}>{alt}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: MA }}>{siteAdi()}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Izgara bulmaca={ORNEK} boyut={430} />
          <div style={{ position: 'absolute', bottom: -30, right: -36, display: 'flex' }}>
            {Maskot({ hal: 'mutlu', boyut: 150 })}
          </div>
        </div>
      </div>
    ),
    { ...PAYLASIM_BOYUTU, fonts: fontListesi() },
  );
}
