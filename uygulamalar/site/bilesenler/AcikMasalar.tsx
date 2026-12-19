'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bag as Link } from './Dil.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { kisiAc, Avatar } from './Kisi.tsx';
import { Amblem, amblemTuru, AMBLEMLER } from './Amblem.tsx';

interface Masa { kod: string; seviye: SeviyeId; rumuz: string; beklemeSn: number; benim: boolean; renk?: string; unvan?: string; rozet?: string | null }

const bekleme = (sn: number) => (sn < 60 ? 'az önce açtı' : `${Math.floor(sn / 60)} dk’dır bekliyor`);

/** Rakip arayan masalar: Rakip bul'a basan herkesin masası burada görünür, isteyen oturur ve yarış başlar */
export function AcikMasalar() {
  const ç = useÇ();
  const yerel = useYerel();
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
      .then((x) => x.json()).catch(() => ({ hata: ç('Bağlantı hatası.') })) as { hata?: string };
    if (r.hata) { setHata(r.hata); setOturuyor(null); void yenile(); return; }
    router.push(yerel(`/arkadasinla-sudoku-oyna/${kod}`));
  };

  return (
    <section className="masalar" aria-label={ç('Rakip arayan masalar')}>
      <div className="masalar-bas">
        <h2><Ç>Rakip arayan masalar</Ç></h2>
        {masalar && masalar.length > 0 && <span className="masalar-sayi"><i className="nabiz" /><Ç>{masalar.length}</Ç> <Ç>açık</Ç></span>}
      </div>
      {masalar === null ? (
        <p className="masalar-bos"><Ç>Yükleniyor…</Ç></p>
      ) : masalar.length === 0 ? (
        <p className="masalar-bos"><Ç>Şu an rakip bekleyen masa yok. Rakip bul’a basınca masan burada görünür, biri oturunca yarış başlar.</Ç></p>
      ) : (
        <ul>
          {masalar.map((m) => (
            <li key={m.kod} className={m.benim ? 'benim' : ''}>
              {m.benim ? (
                <>
                  <Avatar rumuz={m.rumuz} renk="#0066D6" tur={amblemTuru(m.unvan, m.rozet)} boyut={42} />
                  <span className="masalar-kim"><b>{m.rumuz}</b><small className="unvan-satir"><Amblem tur={amblemTuru(m.unvan, m.rozet)} boyut={13} /><span><Ç>{AMBLEMLER[amblemTuru(m.unvan, m.rozet)].ad}</Ç> · <Ç>{SEVIYE[m.seviye].ad}</Ç> <Ç>· senin masan</Ç></span></small></span>
                </>
              ) : (
                // Fotoğrafa ya da isme dokununca: Profili görüntüle · Mücadeleye davet et · Arkadaş olarak ekle
                <button type="button" className="masalar-kisi" onClick={() => kisiAc(m.rumuz)} aria-label={ç('{0}: profil ve seçenekler', m.rumuz)}>
                  <Avatar rumuz={m.rumuz} renk="#1D1D1F" tur={amblemTuru(m.unvan, m.rozet)} boyut={42} />
                  <span className="masalar-kim"><b>{m.rumuz}</b><small className="unvan-satir"><Amblem tur={amblemTuru(m.unvan, m.rozet)} boyut={13} /><span><Ç>{AMBLEMLER[amblemTuru(m.unvan, m.rozet)].ad}</Ç> · <Ç>{SEVIYE[m.seviye].ad}</Ç> · {bekleme(m.beklemeSn)}</span></small></span>
                </button>
              )}
              {m.benim
                ? <Link href={`/arkadasinla-sudoku-oyna/${m.kod}`} className="masalar-dugme gri"><Ç>Masana dön</Ç></Link>
                : <button type="button" className="masalar-dugme" disabled={oturuyor !== null} onClick={() => void otur(m.kod)}>{oturuyor === m.kod ? '…' : 'Otur'}</button>}
            </li>
          ))}
        </ul>
      )}
      {hata && <p role="alert" className="masalar-hata"><Ç>{hata}</Ç></p>}
      <p className="masalar-not"><Ç>Kimse oturmazsa masa 10 dk sonra kapanır.</Ç></p>
    </section>
  );
}
