/** Odanın sıralaması: herkes bitince ilk üç için podyum, altında tüm oyuncular (puan, süre, hata) */
import type { OdaDurumu } from '../sunucu/oda.ts';
import { sureMetni } from '../lib/bicim.ts';

export function OdaSiralamasi({ d }: { d: OdaDurumu }) {
  const bitti = d.bitti;
  const ilkUc = d.oyuncular.filter((o) => o.bitti).slice(0, 3);
  return (
    <>
      {bitti && ilkUc.length >= 2 && (
        <div className="oda-podyum" aria-hidden="true">
          {[ilkUc[1], ilkUc[0], ilkUc[2]].filter(Boolean).map((o) => (
            <div key={o.ad} className={`oda-basamak s${o.sira}`}><span className="ad">{o.ben ? 'Sen' : o.ad}</span><span className="puan">{(o.puan ?? 0).toLocaleString('tr-TR')}</span><span className="kup">{o.sira}</span></div>
          ))}
        </div>
      )}
      <ol className="oda-liste genis" aria-label="Oda sıralaması">
        {d.oyuncular.map((o) => (
          <li key={o.ad} className={[o.ben ? 'ben' : '', o.ayrildi ? 'cikti' : ''].filter(Boolean).join(' ') || undefined}>
            <span className="oda-sira">{o.sira}</span>
            <div className="oda-orta"><div className="oda-ust">
              <strong>{o.ben ? `${o.ad} (sen)` : o.ad}</strong>
              <span>{o.bitti ? `${sureMetni(o.sure)} · ${o.hata} hata` : o.ayrildi ? 'Oyundan çıktı' : bitti ? 'Bitirmedi' : `Çözüyor · ${o.dogru}/${d.bosHucre}`}</span>
            </div></div>
            <b className="oda-puan">{o.bitti ? (o.puan ?? 0).toLocaleString('tr-TR') : '—'}</b>
          </li>
        ))}
      </ol>
    </>
  );
}
