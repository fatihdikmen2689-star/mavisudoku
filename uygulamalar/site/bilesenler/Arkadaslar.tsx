'use client';
/** Arkadaş listesi: arama (arkadaş olmayana da meydan okuma), gelen/giden istekler, arkadaşlar ve durumları */
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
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
  return (
    <ul className="arkadas-liste">
      {liste.slice(0, adet).map((a) => (
        <li key={a.rumuz}>
          <button type="button" className="arkadas-kisi" onClick={() => kisiAc(a.rumuz)}>
            <Avatar rumuz={a.rumuz} renk={a.renk} durum={a.durum} tur={amblemTuru(a.unvan.id, a.rozet?.id)} />
            <span className="arkadas-metin">
              <b>{a.rumuz}{a.durum !== 'cevrimdisi' && <em className={`durum-yazi ${a.durum}`}>{DURUM_AD[a.durum]}</em>}</b>
              <small><UnvanSatiri tur={amblemTuru(a.unvan.id, a.rozet?.id)} boyut={13} yazi={`${a.rozet?.ad ?? a.unvan.ad} · ${a.sen + a.o > 0 ? `sen ${a.sen} – ${a.o}` : a.durum === 'cevrimdisi' ? (sonGorulme(a.sonGorulme) ?? 'henüz yarışmadınız') : 'henüz yarışmadınız'}`} /></small>
            </span>
          </button>
          {a.durum === 'oyunda'
            ? <span className="kucuk arkadas-sag">şu an oyunda</span>
            : <button type="button" className={`davet-dugme ${a.durum === 'cevrimici' ? 'canli' : ''}`} onClick={() => kisiAc(a.rumuz, true)}>Davet et</button>}
        </li>
      ))}
    </ul>
  );
}

export function GelenIstekler({ gelen }: { gelen: ArkadasVerisi['gelen'] }) {
  if (!gelen.length) return null;
  return (
    <ul className="arkadas-istekler">
      {gelen.map((g) => (
        <li key={g.rumuz}>
          <button type="button" className="arkadas-kisi" onClick={() => kisiAc(g.rumuz)}>
            <Avatar rumuz={g.rumuz} renk={g.renk} boyut={36} />
            <span className="arkadas-metin"><b>{g.rumuz}</b><small>arkadaş olmak istiyor</small></span>
          </button>
          <button type="button" className="istek-red" aria-label={`${g.rumuz} isteğini reddet`} onClick={() => void arkadasIslem('yanitla', g.rumuz, { kabul: false })}>×</button>
          <button type="button" className="dugme dugme-kucuk" onClick={() => void arkadasIslem('yanitla', g.rumuz, { kabul: true })}>Kabul</button>
        </li>
      ))}
    </ul>
  );
}

const ILISKI_YAZI: Partial<Record<Iliski, string>> = { arkadas: 'arkadaşın', gonderildi: 'istek gönderildi', geldi: 'sana istek gönderdi' };

/** /arkadaslar sayfası */
export function Arkadaslar() {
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
        <div><b>Arkadaşlarınla yarışmak için kaydol</b><p className="kucuk">Arkadaş eklemek, davet göndermek ve aranızdaki skoru görmek için ücretsiz bir hesap yeter.</p></div>
        <Link href="/giris?kayit=1" className="dugme dugme-kucuk">Ücretsiz kaydol</Link>
      </section>
    );
  }
  if (!v) return <p className="kucuk">Yükleniyor…</p>;
  const say = (d: string) => v.arkadaslar.filter((a) => a.durum === d).length;
  const ekle = async (rumuz: string) => {
    const r = await arkadasIslem('istek', rumuz);
    setMesaj(r.hata ?? 'Arkadaşlık isteği gönderildi.');
  };

  return (
    <div className="arkadaslar">
      <p className="kucuk">{v.arkadaslar.length} arkadaş{say('cevrimici') ? ` · ${say('cevrimici')} çevrimiçi` : ''}{say('oyunda') ? ` · ${say('oyunda')} oyunda` : ''}</p>
      <label className="arkadas-ara">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kullanıcı adıyla ara" maxLength={20} autoComplete="off" aria-label="Kullanıcı adıyla ara" />
      </label>
      {mesaj && <p role="status" className="kucuk">{mesaj}</p>}

      {sonuc && (
        <section aria-labelledby="ara-b">
          <h2 id="ara-b" className="arkadas-bolum mavi">Arama sonucu</h2>
          {!sonuc.length && <p className="kucuk">Bu adla başlayan kayıtlı oyuncu yok.</p>}
          <ul className="arkadas-istekler">
            {sonuc.map((s) => (
              <li key={s.rumuz}>
                <button type="button" className="arkadas-kisi" onClick={() => kisiAc(s.rumuz)}>
                  <Avatar rumuz={s.rumuz} renk={s.renk} boyut={36} />
                  <span className="arkadas-metin"><b>{s.rumuz}</b><small>{ILISKI_YAZI[s.iliski] ?? 'arkadaşın değil'}</small></span>
                </button>
                <button type="button" className="dugme dugme-kucuk dugme-cizgi kirmizi" onClick={() => kisiAc(s.rumuz, true)}>Meydan oku</button>
                {s.iliski === 'yok' && <button type="button" className="dugme dugme-kucuk" onClick={() => void ekle(s.rumuz)}>Ekle</button>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(v.gelen.length > 0 || v.giden.length > 0) && (
        <section aria-labelledby="istek-b">
          <h2 id="istek-b" className="arkadas-bolum mavi">İstekler</h2>
          <GelenIstekler gelen={v.gelen} />
          {v.giden.length > 0 && <p className="kucuk" style={{ marginTop: 8 }}>Yanıt bekleyen: {v.giden.map((g) => g.rumuz).join(', ')}</p>}
        </section>
      )}

      <section aria-labelledby="ark-b">
        <h2 id="ark-b" className="arkadas-bolum yesil">Arkadaşlar</h2>
        {v.arkadaslar.length ? <ArkadasSatirlari liste={v.arkadaslar} /> : <p className="kucuk">Henüz arkadaşın yok. Yukarıdan kullanıcı adıyla ara ya da sıralamada bir isme dokun.</p>}
        <div className="durum-anahtar kucuk"><span><i className="kisi-nokta cevrimici" />çevrimiçi</span><span><i className="kisi-nokta oyunda" />oyunda</span><span><i className="kisi-nokta cevrimdisi" />çevrimdışı</span></div>
        <p className="kucuk" style={{ textAlign: 'center' }}>Durumu yalnız arkadaşların görür.</p>
      </section>
    </div>
  );
}
