'use client';
import { Ç, useÇ } from './Dil.tsx';
/** Üst menüdeki zil: arkadaşlık istekleri, kabuller ve mücadele davetleri. Yalnızca kayıtlı üyelere görünür. */
import { useEffect, useRef, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import type { Bildirim } from '../sunucu/arkadas.ts';
import { SEVIYE } from '../lib/seviye.ts';
import { Avatar, arkadasIslem, kisiAc } from './Kisi.tsx';

const once = (iso: string) => {
  const dk = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (dk < 1) return 'şimdi';
  if (dk < 60) return `${dk} dk`;
  if (dk < 1440) return `${Math.floor(dk / 60)} sa`;
  return `${Math.floor(dk / 1440)} gün`;
};

export function Bildirimler() {
  const ç = useÇ();
  const [v, setV] = useState<{ liste: Bildirim[]; okunmamis: number } | null>(null);
  const [acik, setAcik] = useState(false);
  const kap = useRef<HTMLDivElement>(null);
  const yukle = () => {
    const oyunda = document.documentElement.dataset.oyunda === '1' ? '?oyunda=1' : '';
    return fetch(`/api/bildirim${oyunda}`, { cache: 'no-store' }).then((x) => x.json()).then(setV).catch(() => {});
  };
  useEffect(() => {
    void yukle();
    const z = window.setInterval(() => { if (document.visibilityState === 'visible') void yukle(); }, 60_000);
    const gorunur = () => { if (document.visibilityState === 'visible') void yukle(); };
    document.addEventListener('visibilitychange', gorunur);
    window.addEventListener('ms:kisi-degisti', gorunur);
    return () => { window.clearInterval(z); document.removeEventListener('visibilitychange', gorunur); window.removeEventListener('ms:kisi-degisti', gorunur); };
  }, []);
  useEffect(() => {
    if (!acik) return;
    const disari = (e: MouseEvent) => { if (kap.current && !kap.current.contains(e.target as Node)) setAcik(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setAcik(false); };
    document.addEventListener('mousedown', disari);
    document.addEventListener('keydown', esc);
    // Açınca okundu say (bekleyen istekler yanıtlanana kadar sayılmaya devam eder)
    const t = window.setTimeout(() => { void fetch('/api/bildirim', { method: 'POST' }).then(yukle); }, 1500);
    return () => { document.removeEventListener('mousedown', disari); document.removeEventListener('keydown', esc); window.clearTimeout(t); };
  }, [acik]);

  const yanitla = async (rumuz: string, kabul: boolean) => {
    const r = await arkadasIslem('yanitla', rumuz, { kabul });
    if (!r.hata) void yukle();
  };
  const n = v?.okunmamis ?? 0;

  return (
    <div className="zil-kap" ref={kap}>
      <button type="button" className="zil" aria-label={n ? ç('Bildirimler, {0} yeni', n) : 'Bildirimler'} aria-expanded={acik} onClick={() => setAcik((a) => !a)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
        {n > 0 && <b className="zil-sayi">{n > 9 ? '9+' : n}</b>}
      </button>
      {acik && (
        <div className="zil-panel" role="region" aria-label="Bildirimler">
          <div className="zil-baslik"><b><Ç>Bildirimler</Ç></b><Link href="/arkadaslar" className="kucuk" onClick={() => setAcik(false)}><Ç>Arkadaşlar</Ç></Link></div>
          {!v?.liste.length && <p className="kucuk" style={{ padding: '18px 4px' }}><Ç>Henüz bildirim yok. Arkadaş ekleyince istekler ve davetler burada görünür.</Ç></p>}
          <ul>
            {v?.liste.map((b) => (
              <li key={b.id} className={b.okundu ? '' : 'yeni'}>
                <button type="button" className="zil-avatar" onClick={() => { setAcik(false); kisiAc(b.rumuz); }} aria-label={ç('{0} menüsü', b.rumuz)}><Avatar rumuz={b.rumuz} renk={b.renk} boyut={38} /></button>
                <div className="zil-metin">
                  {b.tur === 'istek' && <p><b>{b.rumuz}</b> <Ç>arkadaşın olmak istiyor</Ç></p>}
                  {b.tur === 'kabul' && <p><b>{b.rumuz}</b> <Ç>arkadaşlık isteğini kabul etti</Ç></p>}
                  {b.tur === 'davet' && <p><b>{b.rumuz}</b> seni {b.seviye && b.seviye in SEVIYE ? `${SEVIYE[b.seviye as keyof typeof SEVIYE].ad} seviyede ` : ''}<Ç>mücadeleye çağırıyor</Ç></p>}
                  <small>{once(b.zaman)}</small>
                  {b.tur === 'istek' && b.bekliyor && (
                    <div className="zil-eylem">
                      <button type="button" className="dugme dugme-kucuk" onClick={() => void yanitla(b.rumuz, true)}><Ç>Kabul et</Ç></button>
                      <button type="button" className="dugme dugme-kucuk dugme-gri" onClick={() => void yanitla(b.rumuz, false)}><Ç>Reddet</Ç></button>
                    </div>
                  )}
                  {b.tur === 'davet' && b.kod && !b.okundu && (
                    <div className="zil-eylem">
                      <Link href={`/arkadasinla-sudoku-oyna/${b.kod}`} className="dugme dugme-kucuk" style={{ background: 'var(--kirmizi)' }} onClick={() => setAcik(false)}><Ç>Katıl</Ç></Link>
                      <button type="button" className="dugme dugme-kucuk dugme-gri" onClick={() => setAcik(false)}><Ç>Sonra</Ç></button>
                    </div>
                  )}
                  {b.tur === 'davet' && b.kod && b.okundu && <Link href={`/arkadasinla-sudoku-oyna/${b.kod}`} className="kucuk" onClick={() => setAcik(false)}><Ç>Odaya git</Ç></Link>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
