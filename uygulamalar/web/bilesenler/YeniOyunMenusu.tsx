'use client';
/**
 * "Yeni oyun" düğmesi ve açılan seviye seçici: seçilen seviyede hemen yeni bulmaca başlar.
 * Oyun sürerken "Baştan başla" da sunulur. Yarım kalan bulmacalar zaten kaydedildiği için ilerleme kaybolmaz.
 */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SEVIYELER, type SeviyeId } from '@mavisudoku/motor';
import { SEVIYE_UI } from '../lib/bicim.ts';

const yaziRengi = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6 ? '#0B2545' : '#fff';
};

/** Seviyenin zorluğunu gösteren 1–8 arası çubuklar */
function ZorlukCubugu({ derece }: { derece: number }) {
  return (
    <span className="yo-cubuk" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <i key={i} className={i < derece ? 'dolu' : ''} />)}
    </span>
  );
}

export function YeniOyunMenusu({ seviye, onAyniSeviye, onBastan, acik: disAcik = false, koyu = false }: {
  seviye: SeviyeId; onAyniSeviye: () => void; onBastan?: () => void; acik?: boolean; koyu?: boolean;
}) {
  const [acik, setAcik] = useState(disAcik);
  const kutu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!acik) return;
    const disari = (e: PointerEvent) => { if (!kutu.current?.contains(e.target as Node)) setAcik(false); };
    const tus = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); setAcik(false); } };
    document.addEventListener('pointerdown', disari);
    document.addEventListener('keydown', tus, true);
    return () => { document.removeEventListener('pointerdown', disari); document.removeEventListener('keydown', tus, true); };
  }, [acik]);
  const seviyeler = Object.keys(SEVIYELER) as SeviyeId[];
  return (
    <div className={`yeni-oyun${koyu ? ' koyu' : ''}`} ref={kutu}>
      {acik && (
        <div className="yo-menu" role="menu" aria-label="Seviye seç">
          <div className="yo-baslik">
            <strong>Hangi seviye?</strong>
            <span>Yarım kalan bulmacan kaydedilir.</span>
          </div>
          <div className="yo-liste">
            {seviyeler.map((s, i) => {
              const ui = SEVIYE_UI[s], sv = SEVIYELER[s];
              const icerik = (
                <>
                  <span className="yo-renk" style={{ background: ui.renk, color: yaziRengi(ui.renk) }} aria-hidden="true">{sv.boyut}×{sv.boyut}</span>
                  <span className="yo-ad">{ui.ad}{s === seviye && <em>şu an</em>}</span>
                  <ZorlukCubugu derece={i + 1} />
                  <span className="yo-sure">~{Math.round(sv.hedefSaniye / 60)} dk</span>
                </>
              );
              return s === seviye
                ? <button key={s} type="button" role="menuitem" className="yo-oge secili" style={{ ['--s' as string]: i } as React.CSSProperties} onClick={() => { setAcik(false); onAyniSeviye(); }}>{icerik}</button>
                : <Link key={s} role="menuitem" className="yo-oge" href={`/oyna/${s}?yeni=1`} style={{ ['--s' as string]: i } as React.CSSProperties} onClick={() => setAcik(false)}>{icerik}</Link>;
            })}
          </div>
          {onBastan && (
            <button type="button" role="menuitem" className="yo-bastan" onClick={() => { setAcik(false); onBastan(); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
              Bu bulmacayı baştan başla
            </button>
          )}
        </div>
      )}
      <button type="button" className="yo-dugme" aria-haspopup="menu" aria-expanded={acik} onClick={() => setAcik((x) => !x)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></svg>
        Yeni oyun
        <svg className="yo-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
      </button>
    </div>
  );
}
