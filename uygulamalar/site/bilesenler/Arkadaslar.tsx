'use client';
import { Ç, useÇ } from './Dil.tsx';
/** Arkadaş listesi: arama (arkadaş olmayana da meydan okuma), gelen/giden istekler, arkadaşlar ve durumları */
import { useCallback, useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import type { ArkadasSatiri, Iliski } from '../sunucu/arkadas.ts';
import { Avatar, DURUM_AD, arkadasIslem, kisiAc } from './Kisi.tsx';
import { UnvanSatiri, amblemTuru } from './Amblem.tsx';

export interface ArkadasVerisi {
  arkadaslar: ArkadasSatiri[];
  gelen: { rumuz: string; renk: string }[];
  giden: { rumuz: string; renk: string }[];
  rakipler: { rumuz: string; renk: string; mac: number; sen: number; o: number }[];
}

export function useArkadaslar() {
  const [v, setV] = useState<ArkadasVerisi | null>(null);
  const yukle = useCallback(() => fetch('/api/arkadas', { cache: 'no-store' }).then((x) => x.json()).then(setV).catch(() => {}), []);
  useEffect(() => {
    void yukle();
    window.addEventListener('ms:kisi-degisti', yukle);
    return () => window.removeEventListener('ms:kisi-degisti', yukle);
  }, [yukle]);
  return v;
}

const sonGorulme = (iso: string | null) => {
  if (!iso) return null;
  const dk = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (dk < 60) return `${Math.max(1, dk)} dk önce`;
  if (dk < 1440) return `${Math.floor(dk / 60)} saat önce`;
  return dk < 2880 ? 'dün' : `${Math.floor(dk / 1440)} gün önce`;
};

export function ArkadasSatirlari({ liste, adet }: { liste: ArkadasSatiri[]; adet?: number }) {
  const ç = useÇ();
  return (
    <ul className="arkadas-liste">
      {liste.slice(0, adet).map((a) => (
        <li key={a.rumuz}>
          <button type="button" className="arkadas-kisi" onClick={() => kisiAc(a.rumuz)}>
            <Avatar rumuz={a.rumuz} renk={a.renk} durum={a.durum} tur={amblemTuru(a.unvan.id, a.rozet?.id)} />
            <span className="arkadas-metin">
              <b>{a.rumuz}{a.durum !== 'cevrimdisi' && <em className={`durum-yazi ${a.durum}`}><Ç>{DURUM_AD[a.durum]}</Ç></em>}</b>
              <small><UnvanSatiri tur={amblemTuru(a.unvan.id, a.rozet?.id)} boyut={13} yazi={`${a.rozet?.ad ?? a.unvan.ad} · ${a.sen + a.o > 0 ? ç('sen {0} – {1}', a.sen, a.o) : a.durum === 'cevrimdisi' ? (sonGorulme(a.sonGorulme) ?? ç('henüz yarışmadınız')) : ç('henüz yarışmadınız')}`} /></small>
            </span>
          </button>
          {a.durum === 'oyunda'
            ? <span className="kucuk arkadas-sag"><Ç>şu an oyunda</Ç></span>
            : <button type="button" className={`davet-dugme ${a.durum === 'cevrimici' ? 'canli' : ''}`} onClick={() => kisiAc(a.rumuz, true)}><Ç>Davet et</Ç></button>}
        </li>
      ))}
    </ul>
  );
}

export function GelenIstekler({ gelen }: { gelen: ArkadasVerisi['gelen'] }) {
  const ç = useÇ();
  if (!gelen.length) return null;
  return (
    <ul className="arkadas-istekler">
      {gelen.map((g) => (
        <li key={g.rumuz}>
          <button type="button" className="arkadas-kisi" onClick={() => kisiAc(g.rumuz)}>
            <Avatar rumuz={g.rumuz} renk={g.renk} boyut={36} />
            <span className="arkadas-metin"><b>{g.rumuz}</b><small><Ç>arkadaş olmak istiyor</Ç></small></span>
          </button>
          <button type="button" className="istek-red" aria-label={ç('{0} isteğini reddet', g.rumuz)} onClick={() => void arkadasIslem('yanitla', g.rumuz, { kabul: false })}>×</button>
          <button type="button" className="dugme dugme-kucuk" onClick={() => void arkadasIslem('yanitla', g.rumuz, { kabul: true })}><Ç>Kabul</Ç></button>
        </li>
      ))}
    </ul>
  );
}

const ILISKI_YAZI: Partial<Record<Iliski, string>> = { arkadas: 'arkadaşın', gonderildi: 'istek gönderildi', geldi: 'sana istek gönderdi' };

/** /arkadaslar sayfası */
export function Arkadaslar() {
  const ç = useÇ();
  const v = useArkadaslar();
  const [uye, setUye] = useState<boolean | null>(null);
  const [q, setQ] = useState('');
  const [sonuc, setSonuc] = useState<{ rumuz: string; renk: string; iliski: Iliski }[] | null>(null);
  const [mesaj, setMesaj] = useState('');
  useEffect(() => { fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x) => setUye(!!(x.oyuncu?.google || x.oyuncu?.eposta))).catch(() => setUye(false)); }, []);
  useEffect(() => {
    const t = q.trim();
    if (t.length < 2) { setSonuc(null); return; }
    const z = window.setTimeout(() => {
      fetch(`/api/arkadas?ara=${encodeURIComponent(t)}`, { cache: 'no-store' }).then((x) => x.json()).then((x) => setSonuc(x.sonuclar ?? [])).catch(() => setSonuc([]));
    }, 250);
    return () => window.clearTimeout(z);
  }, [q, v]);

  if (uye === false) {
    return (
      <section className="kart profil-google">
        <div><b><Ç>Arkadaşlarınla yarışmak için kaydol</Ç></b><p className="kucuk"><Ç>Arkadaş eklemek, davet göndermek ve aranızdaki skoru görmek için ücretsiz bir hesap yeter.</Ç></p></div>
        <Link href="/giris?kayit=1" className="dugme dugme-kucuk"><Ç>Ücretsiz kaydol</Ç></Link>
      </section>
    );
  }
  if (!v) return <p className="kucuk"><Ç>Yükleniyor…</Ç></p>;
  const say = (d: string) => v.arkadaslar.filter((a) => a.durum === d).length;
  const ekle = async (rumuz: string) => {
    const r = await arkadasIslem('istek', rumuz);
    setMesaj(r.hata ?? ç('Arkadaşlık isteği gönderildi.'));
  };

  return (
    <div className="arkadaslar">
      <p className="kucuk"><Ç>{v.arkadaslar.length}</Ç> <Ç>arkadaş</Ç>{say('cevrimici') ? ç(' · {0} çevrimiçi', say('cevrimici')) : ''}{say('oyunda') ? ç(' · {0} oyunda', say('oyunda')) : ''}</p>
      <label className="arkadas-ara">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ç('Kullanıcı adıyla ara')} maxLength={20} autoComplete="off" aria-label={ç('Kullanıcı adıyla ara')} />
      </label>
      {mesaj && <p role="status" className="kucuk"><Ç>{mesaj}</Ç></p>}

      {sonuc && (
        <section aria-labelledby="ara-b">
          <h2 id="ara-b" className="arkadas-bolum mavi"><Ç>Arama sonucu</Ç></h2>
          {!sonuc.length && <p className="kucuk"><Ç>Bu adla başlayan kayıtlı oyuncu yok.</Ç></p>}
          <ul className="arkadas-istekler">
            {sonuc.map((s) => (
              <li key={s.rumuz}>
                <button type="button" className="arkadas-kisi" onClick={() => kisiAc(s.rumuz)}>
                  <Avatar rumuz={s.rumuz} renk={s.renk} boyut={36} />
                  <span className="arkadas-metin"><b>{s.rumuz}</b><small>{ILISKI_YAZI[s.iliski] ?? ç('arkadaşın değil')}</small></span>
                </button>
                <button type="button" className="dugme dugme-kucuk dugme-cizgi kirmizi" onClick={() => kisiAc(s.rumuz, true)}><Ç>Meydan oku</Ç></button>
                {s.iliski === 'yok' && <button type="button" className="dugme dugme-kucuk" onClick={() => void ekle(s.rumuz)}><Ç>Ekle</Ç></button>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(v.gelen.length > 0 || v.giden.length > 0) && (
        <section aria-labelledby="istek-b">
          <h2 id="istek-b" className="arkadas-bolum mavi"><Ç>İstekler</Ç></h2>
          <GelenIstekler gelen={v.gelen} />
          {v.giden.length > 0 && <p className="kucuk" style={{ marginTop: 8 }}><Ç>Yanıt bekleyen:</Ç> {v.giden.map((g) => g.rumuz).join(', ')}</p>}
        </section>
      )}

      <section aria-labelledby="ark-b">
        <h2 id="ark-b" className="arkadas-bolum yesil"><Ç>Arkadaşlar</Ç></h2>
        {v.arkadaslar.length ? <ArkadasSatirlari liste={v.arkadaslar} /> : <p className="kucuk"><Ç>Henüz arkadaşın yok. Yukarıdan kullanıcı adıyla ara ya da sıralamada bir isme dokun.</Ç></p>}
        <div className="durum-anahtar kucuk"><span><i className="kisi-nokta cevrimici" /><Ç>çevrimiçi</Ç></span><span><i className="kisi-nokta oyunda" />oyunda</span><span><i className="kisi-nokta cevrimdisi" /><Ç>çevrimdışı</Ç></span></div>
        <p className="kucuk" style={{ textAlign: 'center' }}><Ç>Durumu yalnız arkadaşların görür.</Ç></p>
      </section>
    </div>
  );
}
