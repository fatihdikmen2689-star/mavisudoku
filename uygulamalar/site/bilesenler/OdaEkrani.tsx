'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Oyun } from './Oyun.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { OdaPaylas } from './OdaPaylas.tsx';
import { bip, titret, sesAcik, sesAyarla } from '../lib/ses.ts';
import { OdaSohbet } from './OdaSohbet.tsx';
import { aktifOdaYaz, aktifOdaSil } from '../lib/aktifOda.ts';
import { KisiAdi } from './Kisi.tsx';

interface Uye { rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean; ayrildi: boolean; tepki: string | null }
interface Durum {
  kod: string; seviye: SeviyeId; no: number; kapasite: number; sahipBen: boolean; uyeyim: boolean; baslangic: string | null; simdi: string; bosHucre: number; herkesBitti: boolean; sonraki: { kod: string; kuran: string } | null; eslesme: boolean;
  sohbet: 'serbest' | 'hazir'; mesajlar: { id: number; rumuz: string; metin: string; ben: boolean }[];
  uyeler: Uye[]; rumuz: string | null; bulmaca: { bulmaca: string; cozum: string } | null; hata?: string;
}

const gonder = (kod: string, govde: object) => fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

/** Oda: bekleme salonu → geri sayım → oyun + canlı tablo → sonuç */
export function OdaEkrani({ kod }: { kod: string }) {
  const [d, setD] = useState<Durum | null>(null);
  const [hata, setHata] = useState('');
  const [fark, setFark] = useState(0); // sunucu saati − cihaz saati
  const [simdi, setSimdi] = useState(Date.now());
  const [kopyalandi, setKopyalandi] = useState(false);
  const sonIlerleme = useRef(0);

  const yenile = useCallback(async () => {
    const r = await fetch(`/api/oda/${kod}`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null) as Durum | null;
    if (!r) return;
    if (r.hata) { setHata(r.hata); return; }
    setFark(new Date(r.simdi).getTime() - Date.now());
    setD(r);
  }, [kod]);

  useEffect(() => {
    void yenile();
    const t = setInterval(() => { if (document.visibilityState === 'visible') void yenile(); }, 2000);
    const s = setInterval(() => setSimdi(Date.now()), 250);
    return () => { clearInterval(t); clearInterval(s); };
  }, [yenile]);

  // Sesler: geri sayımda bip, başlarken yüksek bip; başkası bitirince ve rakip bulununca titreşim
  const [ses, setSes] = useState(true);
  useEffect(() => { setSes(sesAcik()); }, []);
  const sonSaniye = useRef<number | null>(null);
  const oncekiBiten = useRef<number | null>(null);
  const oncekiKisi = useRef<number | null>(null);
  useEffect(() => {
    if (!d?.baslangic) return;
    const k = Math.ceil((new Date(d.baslangic).getTime() - fark - simdi) / 1000);
    if (k === sonSaniye.current || k < -1 || k > 5) return;
    sonSaniye.current = k;
    if (k > 0) bip(660, 0.12); else if (k === 0) { bip(990, 0.3); titret(80); }
  }, [d?.baslangic, fark, simdi]);
  useEffect(() => {
    if (!d) return;
    const n = d.uyeler.filter((u) => u.sure != null).length;
    const ilk = d.uyeler.find((u) => u.sure != null);
    if (oncekiBiten.current !== null && n > oncekiBiten.current && ilk && !ilk.ben && n === 1) { bip(440, 0.25); titret([120, 60, 120]); }
    oncekiBiten.current = n;
    if (oncekiKisi.current !== null && d.uyeler.length > oncekiKisi.current && !d.baslangic) { bip(880, 0.1); titret(60); }
    oncekiKisi.current = d.uyeler.length;
  }, [d]);
  // "Karşılaşmaya Dön" şeridi için ipucu: oyun başladı ve ben hâlâ oynuyorum. Bitirince ya da çıkınca silinir.
  useEffect(() => {
    if (!d?.uyeyim || !d.baslangic) return;
    const ben = d.uyeler.find((u) => u.ben);
    if (!ben || ben.sure != null || ben.ayrildi || d.herkesBitti) aktifOdaSil(kod); else aktifOdaYaz(kod);
  }, [d, kod]);
  const tepki = async (emoji: string) => { await gonder(kod, { islem: 'tepki', emoji }); void yenile(); };

  const katil = async () => { const r = await gonder(kod, { islem: 'katil' }); if (r.hata) setHata(r.hata); void yenile(); };
  const basla = async () => { const r = await gonder(kod, { islem: 'basla' }); if (r.hata) setHata(r.hata); void yenile(); };
  const paylas = async () => {
    const adres = `${location.origin}/arkadasinla-sudoku-oyna/${kod}`;
    try {
      await navigator.clipboard.writeText(adres); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000);
    } catch { /* iptal */ }
  };

  const davetMetni = () => `MaviSudoku'da benimle sudoku oynar mısın? Oda kodu: ${kod}\n${location.origin}/arkadasinla-sudoku-oyna/${kod}`;
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(davetMetni())}`, '_blank', 'noopener');
  const paylasDugmeleri = (
    <div className="dugmeler" style={{ gap: 10 }}>
      <button type="button" className="dugme dugme-wp" onClick={whatsapp}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.4-.3Z" /></svg>
        WhatsApp’tan paylaş
      </button>
      <button type="button" className="dugme dugme-gri" onClick={paylas}>{kopyalandi ? 'Bağlantı kopyalandı' : 'Bağlantıyı kopyala'}</button>
    </div>
  );

  const [cikiliyor, setCikiliyor] = useState(false);
  const [rovansBekle, setRovansBekle] = useState(false);
  const [rovansHata, setRovansHata] = useState('');
  const rovansYap = useCallback(async () => {
    setRovansBekle(true); setRovansHata('');
    const r = await gonder(kod, { islem: 'rovans' });
    if (r.kod) { window.location.assign(`/arkadasinla-sudoku-oyna/${r.kod}`); return; }
    setRovansHata(r.hata ?? 'Rövanş odası açılamadı.'); setRovansBekle(false);
  }, [kod]);
  const cik = useCallback(async () => {
    setCikiliyor(true);
    aktifOdaSil(kod);
    await gonder(kod, { islem: 'cik' });
    window.location.assign('/arkadasinla-sudoku-oyna');
  }, [kod]);
  const odaIslem = useMemo(() => ({
    ilerleme: ({ dolu, hata: h }: { dolu: number; hata: number }) => {
      if (Date.now() - sonIlerleme.current < 800) return;
      sonIlerleme.current = Date.now();
      void gonder(kod, { islem: 'ilerleme', dolu, hata: h });
    },
    bitti: ({ cevap, hata: h, ipucu }: { cevap: string; hata: number; ipucu: number }) => { void gonder(kod, { islem: 'bitti', cevap, hata: h, ipucu }).then(() => yenile()); },
  }), [kod, yenile]);

  if (hata && !d) return <div className="kart" style={{ padding: 32 }}><p style={{ fontSize: 19 }}>{hata}</p><p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag">Yeni oda kur</Link></p></div>;
  if (!d) return <p className="kucuk">Oda yükleniyor…</p>;

  const baslangic = d.baslangic ? new Date(d.baslangic).getTime() - fark : null;
  const kalanSn = baslangic ? Math.ceil((baslangic - simdi) / 1000) : null;
  const basladi = baslangic !== null && kalanSn !== null && kalanSn <= 0;
  const bitenler = d.uyeler.filter((u) => u.sure != null);
  const benBittim = d.uyeler.some((u) => u.ben && u.sure != null);

  const tablo = (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {d.uyeler.map((u, k) => (
        <li key={u.rumuz} style={{ padding: '12px 0', borderBottom: '1px solid var(--cizgi)', opacity: u.ayrildi ? 0.55 : 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 15 }}>
            <span style={{ fontWeight: u.ben ? 600 : 400 }}>
              <span className="sayi" style={{ display: 'inline-block', minWidth: 26 }}>{u.sure != null && k < 3 ? ['🥇', '🥈', '🥉'][k] : `${k + 1}.`}</span>
              {u.ben ? u.rumuz : <KisiAdi rumuz={u.rumuz} />}{u.ben ? ' (sen)' : ''}{u.sahip ? ' · kurucu' : ''}
              {u.ayrildi ? <span className="kucuk"> · oyundan çıktı</span> : !u.cevrimici && u.sure == null && <span className="kucuk"> · bağlantı yok</span>}
            </span>
            <span className="sayi" style={{ color: 'var(--ikincil)' }}>{u.sure != null ? `${sureMetni(u.sure)} · ${u.puan} p` : u.ayrildi ? '—' : d.herkesBitti ? 'bitirmedi' : basladi ? `%${Math.round((u.dolu / d.bosHucre) * 100)}` : 'hazır'}</span>
          </div>
          {basladi && !u.ayrildi && <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: 'var(--cizgi)' }}><div style={{ width: `${Math.min(100, (u.dolu / d.bosHucre) * 100)}%`, height: '100%', borderRadius: 2, background: u.ben ? 'var(--mavi)' : 'var(--metin)', transition: 'width .5s' }} /></div>}
        </li>
      ))}
    </ol>
  );

  const benAyrildim = d.uyeler.some((u) => u.ben && u.ayrildi);
  const tabloBaslik = d.herkesBitti ? (bitenler.length ? `Sonuç: ${bitenler[0].ben ? 'kazandın! 🏆' : `${bitenler[0].rumuz} kazandı`}` : 'Oyun bitti')
    : bitenler.length ? `${bitenler[0].ben ? 'İlk sen bitirdin' : `${bitenler[0].rumuz} ilk bitirdi`} · diğerleri çözüyor` : 'Canlı sıralama';
  const benSira = bitenler.findIndex((u) => u.ben) + 1;
  const paylasMetni = benSira === 1 ? `MaviSudoku'da ${d.uyeler.length} kişilik odada birinci oldum! 🏆 Sen de arkadaşlarınla dene:` : benSira > 1 ? `MaviSudoku'da ${d.uyeler.length} kişilik odada ${benSira}. oldum. Sen de arkadaşlarınla dene:` : `MaviSudoku'da arkadaşlarımla sudoku yarışı yaptık. Sen de dene:`;
  const sonucEylem = d.uyeyim && bitenler.length > 0 && (benBittim || benAyrildim || d.herkesBitti) ? (
    <div className="oda-eylem">
      <button type="button" className="dugme" onClick={() => void rovansYap()} disabled={rovansBekle}>
        {rovansBekle ? 'Açılıyor…' : d.sonraki ? `Rövanşa katıl · ${d.sonraki.kuran} kurdu` : 'Rövanş: aynı ekiple tekrar'}
      </button>
      <OdaPaylas kod={kod} metin={paylasMetni} />
      {rovansHata && <p className="kucuk" role="alert" style={{ color: 'var(--kirmizi)', flexBasis: '100%' }}>{rovansHata}</p>}
    </div>
  ) : null;
  const odaProp = { ...odaIslem, cik: () => { if (!cikiliyor) void cik(); }, siralama: <><p style={{ fontWeight: 600, margin: '4px 0 2px' }}>{tabloBaslik}</p>{tablo}{sonucEylem}</> };

  // Oyun başladı ama ben oyunda değilim (çıktım ya da dışarıdan bakıyorum): sıralama
  const sohbet = d.uyeyim ? <OdaSohbet kod={kod} mesajlar={d.mesajlar} mod={d.sohbet} yazabilir yenile={() => void yenile()} /> : null;

  if (basladi && (!d.uyeyim || benAyrildim)) {
    return (
      <div className="oda-alt-izgara">
      <section className="kart" aria-label="Oda sıralaması">
        <p className="ust-baslik" style={{ fontSize: 15 }}>Oda {kod} · {SEVIYE[d.seviye].ad}</p>
        <h1 className="h3" style={{ fontSize: 28, margin: '4px 0 12px' }}>{benAyrildim ? 'Oyundan çıktın' : 'Bu odada oyun başladı'}</h1>
        <h2 style={{ fontSize: 17, fontWeight: 600 }}>{tabloBaslik}</h2>
        {tablo}
        {sonucEylem}
        <p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag">Yeni oda kur</Link></p>
      </section>
      {sohbet}
      </div>
    );
  }

  // Oyun sürerken: tahta + canlı tablo
  if (basladi && d.uyeyim && d.bulmaca) {
    return (
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap', marginBottom: 12 }}>
          <span className="kucuk">Oda</span><b className="sayi" style={{ fontSize: 24, letterSpacing: '.12em' }}>{kod}</b>
          <span className="kucuk">{d.uyeler.length} / {d.kapasite} kişi · {SEVIYE[d.seviye].ad}</span>
          <button type="button" style={{ marginLeft: 'auto', background: 'none', border: 0, fontSize: 15, color: 'var(--mavi)', cursor: 'pointer' }} aria-pressed={ses} onClick={() => { const y = !ses; setSes(y); sesAyarla(y); if (y) bip(660, 0.1); }}>{ses ? '🔊 Ses açık' : '🔇 Ses kapalı'}</button>
        </div>
        <Oyun key={`oda:${kod}`} kimlik={`oda:${kod}`} baslik={`Oda ${kod}`} seviye={d.seviye} bulmaca={d.bulmaca.bulmaca} cozum={d.bulmaca.cozum} oda={odaProp} />
        <div className="oda-alt-izgara" style={{ marginTop: 32 }}>
        <section className="kart" aria-label="Canlı sıralama">
          <h2 id="oda-siralama" style={{ fontSize: 19, fontWeight: 600 }}>{tabloBaslik}</h2>
          {tablo}
          {sonucEylem}
          {benBittim && <p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag">Yeni oda kur</Link></p>}
        </section>
        {benBittim ? sohbet : <OdaSohbet kod={kod} mesajlar={[]} mod={d.sohbet} yazabilir={false} yenile={() => {}} />}
        </div>
      </div>
    );
  }

  // Rastgele rakip aranıyor
  if (d.eslesme && !d.baslangic && d.uyeyim && d.uyeler.length < 2) {
    return (
      <div className="kart arama" role="status" aria-live="polite">
        <div className="arama-halka" aria-hidden="true" />
        <h1 className="h2">Rakip aranıyor…</h1>
        <p className="alt-metin" style={{ maxWidth: 480 }}>{SEVIYE[d.seviye].ad} seviyede bekleyen biri gelince yarış kendiliğinden başlar. Bu sayfayı açık tut.</p>
        <div className="dugmeler" style={{ justifyContent: 'center' }}>
          <Link href="/arkadasinla-sudoku-oyna" className="dugme dugme-gri">Vazgeç</Link>
        </div>
        <p className="kucuk">Uzun sürerse arkadaşını davet et: oda kodu <b className="sayi">{kod}</b>. {paylasDugmeleri}</p>
      </div>
    );
  }

  // Bekleme salonu
  const sahip = d.uyeler.find((u) => u.sahip)?.rumuz ?? 'Arkadaşın';
  const geriSayim = kalanSn !== null && kalanSn > 0;
  const dolu = d.uyeler.length >= d.kapasite;
  const adim = geriSayim ? 3 : !d.uyeyim ? 0 : d.uyeler.length < 2 ? 1 : 2;
  const baslik = geriSayim ? 'Başlıyor…' : !d.uyeyim ? `${sahip} seni sudokuya çağırıyor.` : d.sahipBen ? 'Odan hazır.' : 'Odadasın.';
  const alt = geriSayim ? 'Tahta birazdan açılacak. Hazır ol.'
    : !d.uyeyim ? `${SEVIYE[d.seviye].ad} seviyede, ${d.kapasite} kişilik bir oda. Katıl, kurucu başlatınca herkese aynı bulmaca açılır.`
    : d.sahipBen ? 'Kodu ya da bağlantıyı arkadaşlarına gönder. Herkes gelince Başlat’a bas.'
    : `${sahip} başlatınca bulmaca herkese aynı anda açılacak.`;
  const bos = Math.max(0, d.kapasite - d.uyeler.length);

  return (
    <div className="lobi">
      <header style={{ marginBottom: 28 }}>
        <p className="ust-baslik" style={{ fontSize: 15 }}>{SEVIYE[d.seviye].ad} · {d.kapasite} kişilik oda</p>
        <h1 className="h1">{baslik}</h1>
        <p className="alt-metin" style={{ marginTop: 10, maxWidth: 640, fontSize: 19 }}>{alt}</p>
      </header>

      {d.uyeyim && !geriSayim && (
        <ol className="lobi-adimlar" aria-label="Adımlar">
          {['Arkadaşlarını davet et', 'Gelmelerini bekle', 'Başlat'].map((a, k) => (
            <li key={a} className={k < adim ? 'tamam' : k === adim ? 'simdi' : ''}><span>{k < adim ? '✓' : k + 1}</span>{a}</li>
          ))}
        </ol>
      )}

      {d.uyeyim && !geriSayim && (
        <div className="lobi-alt">
          {d.sahipBen ? (
            <>
              <button type="button" className="dugme lobi-ana" onClick={basla}>Başlat · {d.uyeler.length} kişi</button>
              <p className="kucuk">{d.uyeler.length < 2 ? 'Tek başına da başlatabilirsin, ama arkadaşını beklemek daha eğlenceli.' : dolu ? 'Herkes hazır.' : 'Oda dolmadan da başlatabilirsin.'}</p>
            </>
          ) : (
            <p className="lobi-bekle"><i className="nabiz" />{sahip} başlatmayı bekliyor…</p>
          )}
        </div>
      )}

      {geriSayim ? (
        <div className="kart lobi-sayac"><span key={kalanSn} className="sayi">{kalanSn}</span></div>
      ) : (
        <div className="lobi-izgara">
          <section className="kart lobi-kart" aria-label="Davet">
            <p className="kucuk">Oda kodu</p>
            <p className="lobi-kod sayi">{kod}</p>
            {!d.uyeyim ? (
              <button type="button" className="dugme lobi-ana" onClick={katil}>Odaya katıl</button>
            ) : dolu ? (
              <p className="kucuk" style={{ fontSize: 15 }}>Oda doldu, herkes burada.</p>
            ) : (
              <>
                <p className="kucuk" style={{ fontSize: 15, margin: '4px 0 14px' }}>Arkadaşın bu kodu “Odaya katıl” kısmına yazar ya da aşağıdaki bağlantıya dokunur.</p>
                {paylasDugmeleri}
              </>
            )}
          </section>

          <section className="kart lobi-kart" aria-label="Oyuncular">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 style={{ fontSize: 19, fontWeight: 600 }}>Oyuncular</h2>
              <span className="sayi" style={{ fontSize: 15, color: 'var(--ikincil)' }}>{d.uyeler.length} / {d.kapasite}</span>
            </div>
            <ul className="lobi-oyuncular">
              {d.uyeler.map((u) => (
                <li key={u.rumuz}>
                  <span className="lobi-avatar" style={{ background: u.ben ? 'var(--mavi)' : 'var(--metin)' }}>{u.rumuz.slice(0, 1)}</span>
                  <span style={{ fontWeight: u.ben ? 600 : 400 }}>{u.ben ? u.rumuz : <KisiAdi rumuz={u.rumuz} />}{u.ben ? ' (sen)' : ''}</span>
                  {u.tepki && <span key={u.tepki + u.rumuz} className="lobi-tepki" aria-label={`${u.rumuz}: ${u.tepki}`}>{u.tepki}</span>}
                  <span className="kucuk" style={{ marginLeft: 'auto' }}>{u.sahip ? 'Kurucu' : u.cevrimici ? 'Hazır' : 'Ayrıldı'}</span>
                </li>
              ))}
              {Array.from({ length: bos }, (_, k) => (
                <li key={`bos${k}`} className="bos">
                  <span className="lobi-avatar">?</span>
                  <span>Bekleniyor<span className="noktalar" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></span>
                </li>
              ))}
            </ul>
            {d.uyeyim && (
              <div className="tepkiler" aria-label="Tepki gönder">
                {['👋', '🔥', '😅', '💪', '😎', '🍀'].map((e) => <button key={e} type="button" onClick={() => void tepki(e)} aria-label={`${e} gönder`}>{e}</button>)}
              </div>
            )}
          </section>
        </div>
      )}

      {!geriSayim && sohbet && <div style={{ marginTop: 16 }}>{sohbet}</div>}

      {hata && <p role="alert" style={{ marginTop: 14, color: 'var(--kirmizi)' }}>{hata}</p>}
      {d.rumuz && <p className="kucuk" style={{ marginTop: 24 }}>Rumuzun: <b>{d.rumuz}</b> · <Link href="/profil">değiştir</Link></p>}
    </div>
  );
}
