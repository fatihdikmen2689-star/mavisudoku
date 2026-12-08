/** Yönetim paneli için sunucuda çizilen basit SVG grafikler (kütüphane yok) */
import { sayi } from '../lib/bicim.ts';

export type Seri = { ad: string; renk: string; degerler: number[] };

/** Çizgi grafik: etiketler soldan sağa (eskiden yeniye) */
export function CizgiGrafik({ etiketler, seriler, yukseklik = 220 }: { etiketler: string[]; seriler: Seri[]; yukseklik?: number }) {
  const G = 720, H = yukseklik, sol = 40, alt = 24, ust = 10, sag = 24;
  const enBuyuk = Math.max(1, ...seriler.flatMap((s) => s.degerler));
  const tavan = Math.max(4, Math.ceil(enBuyuk / 4) * 4);
  const n = Math.max(1, etiketler.length - 1);
  const x = (i: number) => sol + (i / n) * (G - sol - sag);
  const y = (v: number) => ust + (1 - v / tavan) * (H - ust - alt);
  const cizgiler = [0, 0.25, 0.5, 0.75, 1].map((k) => Math.round(tavan * k));
  const adim = Math.ceil(etiketler.length / 8);
  return (
    <figure className="yg-grafik">
      <svg viewBox={`0 0 ${G} ${H}`} role="img" aria-label={seriler.map((s) => s.ad).join(', ')}>
        {cizgiler.map((v) => (
          <g key={v}>
            <line x1={sol} x2={G - sag} y1={y(v)} y2={y(v)} stroke="var(--cizgi)" strokeWidth="1" />
            <text x={sol - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="var(--soluk)">{sayi(v)}</text>
          </g>
        ))}
        {etiketler.map((e, i) => ((i % adim === 0 && etiketler.length - 1 - i >= adim / 2) || i === etiketler.length - 1) && (
          <text key={e} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--soluk)">{e.slice(5).replace('-', '.')}</text>
        ))}
        {seriler.map((s) => (
          <g key={s.ad}>
            <polyline fill="none" stroke={s.renk} strokeWidth="2.5" strokeLinejoin="round" points={s.degerler.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
            {s.degerler.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="2.5" fill={s.renk}><title>{`${etiketler[i]} · ${s.ad}: ${sayi(v)}`}</title></circle>)}
          </g>
        ))}
      </svg>
      <figcaption className="yg-lejant">{seriler.map((s) => <span key={s.ad}><i style={{ background: s.renk }} />{s.ad}</span>)}</figcaption>
    </figure>
  );
}

/** Yatay çubuklu dağılım listesi (kaynak, cihaz, sayfa …) */
export function Dagilim({ satirlar, ad = (s: string) => s }: { satirlar: { ad: string; sayi: number }[]; ad?: (s: string) => string }) {
  const toplam = satirlar.reduce((a, s) => a + s.sayi, 0);
  if (!toplam) return <p className="kart-alt">Henüz veri yok. Yeni ölçüm bu sürümle başladı; birkaç ziyaretten sonra dolacak.</p>;
  const enBuyuk = Math.max(...satirlar.map((s) => s.sayi));
  return (
    <ul className="yg-dagilim">
      {satirlar.map((s) => (
        <li key={s.ad}>
          <span className="yg-ad">{ad(s.ad)}</span>
          <span className="yg-cubuk"><i style={{ width: `${(s.sayi / enBuyuk) * 100}%` }} /></span>
          <span className="yg-sayi">{sayi(s.sayi)} <small>%{Math.round((s.sayi / toplam) * 100)}</small></span>
        </li>
      ))}
    </ul>
  );
}

/** Bu hafta / geçen hafta değişimi */
export function Degisim({ bu, gecen }: { bu: number; gecen: number }) {
  if (!gecen) return <small className="yg-degisim">{bu ? 'yeni' : '—'}</small>;
  const d = Math.round(((bu - gecen) / gecen) * 100);
  return <small className={`yg-degisim ${d > 0 ? 'art' : d < 0 ? 'azal' : ''}`}>{d > 0 ? '▲' : d < 0 ? '▼' : '•'} %{Math.abs(d)}</small>;
}
