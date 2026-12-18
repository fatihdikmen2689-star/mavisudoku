'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { kisiAc } from './Kisi.tsx';

interface Masa { kod: string; seviye: SeviyeId; rumuz: string; beklemeSn: number; benim: boolean }

const bekleme = (sn: number) => (sn < 60 ? 'az önce açtı' : `${Math.floor(sn / 60)} dk’dır bekliyor`);

/** Rakip arayan masalar: Rakip bul'a basan herkesin masası burada görünür, isteyen oturur ve yarış başlar */
export function AcikMasalar() {
  const router = useRouter();
  const [masalar, setMasalar] = useState<Masa[] | null>(null);
  const [oturuyor, setOturuyor] = useState<string | null>(null);
  const [hata, setHata] = useState('');

  const yenile = useCallback(async () => {
    const r = await fetch('/api/oda/masalar', { cache: 'no-store' }).then((x) => x.json()).catch(() => null) as { masalar?: Masa[] } | null;
    if (r?.masalar) setMasalar(r.masalar);
  }, []);
  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 5000);
    return () => clearInterval(t);
  }, [yenile]);

  const otur = async (kod: string) => {
    setOturuyor(kod); setHata('');
    const r = await fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'katil' }) })
      .then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' })) as { hata?: string };
    if (r.hata) { setHata(r.hata); setOturuyor(null); void yenile(); return; }
    router.push(`/arkadasinla-sudoku-oyna/${kod}`);
  };

  return (
    <section className="masalar" aria-label="Rakip arayan masalar">
      <div className="masalar-bas">
        <h2>Rakip arayan masalar</h2>
        {masalar && masalar.length > 0 && <span className="masalar-sayi"><i className="nabiz" />{masalar.length} açık</span>}
      </div>
      {masalar === null ? (
        <p className="masalar-bos">Yükleniyor…</p>
      ) : masalar.length === 0 ? (
        <p className="masalar-bos">Şu an rakip bekleyen masa yok. Rakip bul’a basınca masan burada görünür, biri oturunca yarış başlar.</p>
      ) : (
        <ul>
          {masalar.map((m) => (
            <li key={m.kod} className={m.benim ? 'benim' : ''}>
              {m.benim ? (
                <>
                  <span className="masalar-avatar" aria-hidden="true">{m.rumuz.slice(0, 1)}</span>
                  <span className="masalar-kim"><b>{m.rumuz}</b><small>{SEVIYE[m.seviye].ad} · senin masan</small></span>
                </>
              ) : (
                // Fotoğrafa ya da isme dokununca: Profili görüntüle · Mücadeleye davet et · Arkadaş olarak ekle
                <button type="button" className="masalar-kisi" onClick={() => kisiAc(m.rumuz)} aria-label={`${m.rumuz}: profil ve seçenekler`}>
                  <span className="masalar-avatar" aria-hidden="true">{m.rumuz.slice(0, 1)}</span>
                  <span className="masalar-kim"><b>{m.rumuz}</b><small>{SEVIYE[m.seviye].ad} · {bekleme(m.beklemeSn)}</small></span>
                </button>
              )}
              {m.benim
                ? <Link href={`/arkadasinla-sudoku-oyna/${m.kod}`} className="masalar-dugme gri">Masana dön</Link>
                : <button type="button" className="masalar-dugme" disabled={oturuyor !== null} onClick={() => void otur(m.kod)}>{oturuyor === m.kod ? '…' : 'Otur'}</button>}
            </li>
          ))}
        </ul>
      )}
      {hata && <p role="alert" className="masalar-hata">{hata}</p>}
      <p className="masalar-not">Kimse oturmazsa masa 10 dk sonra kapanır.</p>
    </section>
  );
}
