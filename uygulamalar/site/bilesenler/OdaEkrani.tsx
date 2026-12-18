'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Oyun } from './Oyun.tsx';
import { SEVIYE, type SeviyeId } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { OdaPaylas } from './OdaPaylas.tsx';
import { bip, titret, sesAcik, sesAyarla, gelisSesi } from '../lib/ses.ts';
import { ArkadasiniEkle } from './ArkadasiniEkle.tsx';
import { OdaSohbet } from './OdaSohbet.tsx';
import { aktifOdaYaz, aktifOdaSil } from '../lib/aktifOda.ts';
import { KisiAdi, kisiAc, Avatar } from './Kisi.tsx';
import { UnvanSatiri, amblemTuru, AMBLEMLER } from './Amblem.tsx';
import { IzleTahta, yanlisMaskesi, GozSimge } from './IzleTahta.tsx';
import { madalyaBul } from '../lib/madalya.ts';
import { qrYol } from '../lib/qr.ts';

interface Uye {
  rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean; ayrildi: boolean; tepki: string | null;
  yarim: boolean; bekleniyorSn: number | null; tahta: string | null; izlenmesin: boolean; sohbetKapali: boolean;
  /** Unvan ve İlk 100 rozeti kimliği (sunucu hesaplar) */
  unvan?: string; rozet?: string | null;
  /** Karşılaşmanın kazananı (bitirmeden de olabilir: rakipleri oyundan çıktı) */
  kazandi?: boolean;
}
interface Durum {
  kod: string; seviye: SeviyeId; no: number; kapasite: number; sahipBen: boolean; uyeyim: boolean; baslangic: string | null; simdi: string; bosHucre: number; herkesBitti: boolean; kapandi: boolean; izleyici: boolean; aramizda: { ben: number; rakip: number; rakipRumuz: string } | null; sonraki: { kod: string; kuran: string } | null; eslesme: boolean; masaKalanSn: number | null;
  izleme: { ayar: boolean; acik: boolean; benIstemiyorum: boolean; izleyen: number } | null;
  sohbet: 'serbest' | 'hazir'; mesajlar: { id: number; rumuz: string; metin: string; ben: boolean }[];
  uyeler: Uye[]; rumuz: string | null; bulmaca: { bulmaca: string; cozum: string } | null; hata?: string;
  /** Kazananın rumuzu: ilk bitiren ya da rakipleri çıkınca masada kalan */
  kazanan?: string | null; kazananBen?: boolean;
  /** Bu karşılaşmayla kazandığım madalyalar */
  yeniMadalyalar?: string[];
}

const gonder = (kod: string, govde: object) => fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

const dakikaSn = (sn: number) => `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`;

/** Oda: bekleme salonu → geri sayım → oyun + canlı tablo → sonuç */
export function OdaEkrani({ kod }: { kod: string }) {
  const [d, setD] = useState<Durum | null>(null);
  const [hata, setHata] = useState('');
  const [fark, setFark] = useState(0); // sunucu saati − cihaz saati
  const [simdi, setSimdi] = useState(Date.now());
  const [kopyalandi, setKopyalandi] = useState(false);
  const sonIlerleme = useRef(0);
  const bekleyenIlerleme = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Oyuncunun son tahtası: "Bitir, puanımı al" ve rakip bitirdikten sonra "Oyundan çık" bununla gönderilir
  const sonDurum = useRef<{ dolu: number; hata: number; ipucu: number; tahta: string } | null>(null);

  const yenile = useCallback(async () => {
    const r = await fetch(`/api/oda/${kod}`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null) as Durum | null;
    if (!r) return;
    if (r.hata) { setHata(r.hata); return; }
    setFark(new Date(r.simdi).getTime() - Date.now());
    setD(r);
  }, [kod]);

  // Oyun başlamadan sekme arka plandayken de (ör. daveti WhatsApp'tan gönderirken) 10 sn'de bir sorar:
  // kurucu gelenleri duyar, rakip arayan masası da listede kalır.
  const basladiRef = useRef(false);
  useEffect(() => { basladiRef.current = !!d?.baslangic; }, [d?.baslangic]);
  useEffect(() => {
    void yenile();
    let tur = 0;
    const t = setInterval(() => {
      tur++;
      if (document.visibilityState === 'visible' || (!basladiRef.current && tur % 5 === 0)) void yenile();
    }, 2000);
    const s = setInterval(() => setSimdi(Date.now()), 250);
    return () => { clearInterval(t); clearInterval(s); };
  }, [yenile]);

  // Sesler: geri sayımda bip, başlarken yüksek bip; başkası bitirince ve rakip bulununca titreşim
  const [ses, setSes] = useState(true);
  useEffect(() => { setSes(sesAcik()); }, []);
  const sonSaniye = useRef<number | null>(null);
  const oncekiBiten = useRef<number | null>(null);
  const oncekiKisi = useRef<string[] | null>(null);
  const oncekiBaslangic = useRef<string | null | undefined>(undefined);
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
    // Odaya biri gelince: kurucuya belirgin ses + "X odaya geldi" bildirimi (sekme arkadaysa başlıkta da yazar), diğerlerine kısa bip
    const rumuzlar = d.uyeler.map((u) => u.rumuz);
    // Rakip arayan masada oturan gelince yarış hemen başlar; kurucu o an da duysun
    const yeniBasladi = d.eslesme && !!d.baslangic && oncekiBaslangic.current === null;
    oncekiBaslangic.current = d.baslangic;
    if (oncekiKisi.current !== null && (!d.baslangic || yeniBasladi)) {
      const yeni = rumuzlar.filter((r) => !oncekiKisi.current!.includes(r) && !d.uyeler.find((u) => u.rumuz === r)?.ben);
      if (yeni.length && d.sahipBen) { gelisSesi(); setGelen(yeni.join(', ')); }
      else if (yeni.length) { bip(880, 0.1); titret(60); }
    }
    oncekiKisi.current = rumuzlar;
  }, [d]);
  const [gelen, setGelen] = useState('');
  useEffect(() => {
    if (!gelen) return;
    const eski = document.title;
    document.title = `🔔 ${gelen} odaya geldi`;
    const t = setTimeout(() => setGelen(''), 6000);
    return () => { clearTimeout(t); document.title = eski; };
  }, [gelen]);
  // "Karşılaşmaya Dön" şeridi için ipucu: oyun başladı ve ben hâlâ oynuyorum. Bitirince ya da çıkınca silinir.
  useEffect(() => {
    if (!d?.uyeyim || !d.baslangic) return;
    const ben = d.uyeler.find((u) => u.ben);
    if (!ben || ben.sure != null || ben.ayrildi || d.herkesBitti) aktifOdaSil(kod); else aktifOdaYaz(kod);
  }, [d, kod]);
  const tepki = async (emoji: string) => { await gonder(kod, { islem: 'tepki', emoji }); void yenile(); };

  // Oyun sırasında sohbet: yeni mesaj oda satırının üstünde küçük bir bildirim olarak görünür (tahtayı ve tuşları örtmez),
  // Sohbet düğmesine dokununca pencere düğmenin altında, oyunun üstünde açılır; oyunun yerleşimi değişmez.
  // "Sohbeti kapat": bu odada yeni mesaj bildirimi ve sayısı gelmez (bu sekmede hatırlanır), düğmeye dokununca yeniden açılır.
  const [sohbetAcik, setSohbetAcik] = useState(false);
  const [sohbetKapali, setSohbetKapali] = useState(false);
  useEffect(() => { try { setSohbetKapali(sessionStorage.getItem(`oda-sohbet-kapali:${kod}`) === '1'); } catch { /* gizli sekme */ } }, [kod]);
  const [bildiri, setBildiri] = useState<{ id: number; metin: string } | null>(null);
  const bildiriGoster = useCallback((metin: string) => setBildiri({ id: Date.now(), metin }), []);
  useEffect(() => { if (!bildiri) return; const t = setTimeout(() => setBildiri(null), 5000); return () => clearTimeout(t); }, [bildiri]);
  const sohbetiKapat = () => {
    setSohbetKapali(true); setSohbetAcik(false); setBalon(null);
    try { sessionStorage.setItem(`oda-sohbet-kapali:${kod}`, '1'); } catch { /* gizli sekme */ }
    void gonder(kod, { islem: 'sohbet', acik: false });
    bildiriGoster('Sohbet kapandı. Yeni mesajlar gelmeyecek, rakiplerin de sohbeti kapattığını görür.');
  };
  const sohbetiAc = () => {
    setSohbetKapali(false); setSohbetAcik(true);
    try { sessionStorage.removeItem(`oda-sohbet-kapali:${kod}`); } catch { /* gizli sekme */ }
    void gonder(kod, { islem: 'sohbet', acik: true });
    bildiriGoster('Sohbet yeniden açıldı.');
  };
  useEffect(() => {
    if (!sohbetAcik) return;
    const kapat = (e: KeyboardEvent) => { if (e.key === 'Escape') setSohbetAcik(false); };
    window.addEventListener('keydown', kapat);
    return () => window.removeEventListener('keydown', kapat);
  }, [sohbetAcik]);
  const [balon, setBalon] = useState<{ id: number; rumuz: string; metin: string } | null>(null);
  const okunan = useRef<number | null>(null);
  const sonBalon = useRef<number | null>(null);
  useEffect(() => {
    if (!d) return;
    const son = d.mesajlar.at(-1)?.id ?? 0;
    if (okunan.current === null || sohbetAcik || sohbetKapali) okunan.current = son;
    if (sonBalon.current === null) { sonBalon.current = son; return; }
    const yeni = d.mesajlar.filter((m) => m.id > (sonBalon.current ?? 0) && !m.ben);
    sonBalon.current = son;
    if (yeni.length && !sohbetAcik && !sohbetKapali) setBalon(yeni[yeni.length - 1]);
  }, [d, sohbetAcik, sohbetKapali]);
  useEffect(() => { if (!balon) return; const t = setTimeout(() => setBalon(null), 4500); return () => clearTimeout(t); }, [balon]);

  // 3 ve daha kalabalık odada biri oyundan çıkınca oynayanlara kısa bir bildirim: çıkan en sona düşer, oyun sürer.
  // (İki kişilik odada rakip çıkınca kalana "Kazandın" penceresi açılır.)
  const oncekiAyrilan = useRef<string[] | null>(null);
  useEffect(() => {
    if (!d?.baslangic) return;
    const ayrilanlar = d.uyeler.filter((u) => u.ayrildi && !u.ben).map((u) => u.rumuz);
    const ben = d.uyeler.find((u) => u.ben);
    const oynuyorum = !!ben && ben.sure == null && !ben.ayrildi;
    if (oncekiAyrilan.current !== null && oynuyorum && d.uyeler.length >= 3 && !d.kazananBen) {
      const yeni = ayrilanlar.filter((r) => !oncekiAyrilan.current!.includes(r));
      if (yeni.length) bildiriGoster(`${yeni.join(', ')} oyundan çıktı. Son sıraya düştü, oyun sürüyor.`);
    }
    oncekiAyrilan.current = ayrilanlar;
  }, [d, bildiriGoster]);

  // Rakip sohbeti kapatınca diğerleri görür: kısa bildirim ve sohbet penceresinde not
  const sohbetiKapatanlar = d ? d.uyeler.filter((u) => !u.ben && u.sohbetKapali && !u.ayrildi).map((u) => u.rumuz) : [];
  const oncekiKapatan = useRef<string[] | null>(null);
  useEffect(() => {
    if (!d?.uyeyim) return;
    const simdi = d.uyeler.filter((u) => !u.ben && u.sohbetKapali && !u.ayrildi).map((u) => u.rumuz);
    if (oncekiKapatan.current !== null) {
      const kapatan = simdi.filter((r) => !oncekiKapatan.current!.includes(r));
      const acan = oncekiKapatan.current.filter((r) => !simdi.includes(r) && d.uyeler.some((u) => u.rumuz === r && !u.ayrildi));
      if (kapatan.length) bildiriGoster(`🔕 ${kapatan.join(', ')} sohbeti kapattı. Mesajlarını görmeyecek.`);
      else if (acan.length) bildiriGoster(`💬 ${acan.join(', ')} sohbeti yeniden açtı.`);
    }
    oncekiKapatan.current = simdi;
  }, [d, bildiriGoster]);
  const kapaliNotu = sohbetiKapatanlar.length
    ? `🔕 ${sohbetiKapatanlar.join(', ')} sohbeti kapattı, mesajlarını görmüyor.`
    : undefined;

  // Rakipler çıkınca masada kalan kazanır: bir kez sorulur (bu sekmede hatırlanır), istersen bitirip puanını da alırsın
  const [kazandimGordum, setKazandimGordum] = useState(false);
  useEffect(() => { try { setKazandimGordum(sessionStorage.getItem(`oda-kazandim:${kod}`) === '1'); } catch { /* gizli sekme */ } }, [kod]);
  const kazandimKapat = () => { setKazandimGordum(true); try { sessionStorage.setItem(`oda-kazandim:${kod}`, '1'); } catch { /* gizli sekme */ } };
  const okunmamis = d ? d.mesajlar.filter((m) => !m.ben && m.id > (okunan.current ?? Infinity)).length : 0;

  // "Rakip bitirdi, devam etmek ister misin?": iki kişilik odada bir kez sorulur, cevap bu sekmede hatırlanır
  const [devamEdiyorum, setDevamEdiyorum] = useState(false);
  useEffect(() => { try { setDevamEdiyorum(sessionStorage.getItem(`oda-devam:${kod}`) === '1'); } catch { /* gizli sekme */ } }, [kod]);
  const devamEt = () => { setDevamEdiyorum(true); try { sessionStorage.setItem(`oda-devam:${kod}`, '1'); } catch { /* gizli sekme */ } };

  // İzleme: bitirmiş oyuncu, hâlâ çözenlerden birinin tahtasını seçer
  const [izlenen, setIzlenen] = useState<string | null>(null);
  const izleAc = (rumuz: string, e: { currentTarget: HTMLElement }) => {
    setIzlenen(rumuz);
    e.currentTarget.closest('dialog')?.close();
    setTimeout(() => document.getElementById('oda-izle')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  };

  const katil = async () => { const r = await gonder(kod, { islem: 'katil' }); if (r.hata) setHata(r.hata); void yenile(); };
  // Dışarıdan izleme: kurucu açar/kapatır; her oyuncu istemezse maç kimseye gösterilmez
  const izlemeDegistir = async (acik: boolean) => { const r = await gonder(kod, { islem: 'izleme', acik }); if (r.hata) setHata(r.hata); void yenile(); };
  const izinDegistir = async (acik: boolean) => { await gonder(kod, { islem: 'izin', acik }); void yenile(); };
  const basla = async () => { const r = await gonder(kod, { islem: 'basla' }); if (r.hata) setHata(r.hata); void yenile(); };
  const paylas = async () => {
    const adres = `${location.origin}/arkadasinla-sudoku-oyna/${kod}`;
    try {
      await navigator.clipboard.writeText(adres); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000);
    } catch { /* iptal */ }
  };

  const davetAdresi = () => `${location.origin}/arkadasinla-sudoku-oyna/${kod}`;
  const davetMetni = () => `MaviSudoku'da benimle sudoku oynar mısın? Bağlantıya dokun, odaya gel:\n${davetAdresi()}`;
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(davetMetni())}`, '_blank', 'noopener');
  // Instagram'ın bağlantı paylaşma adresi yok: telefonda paylaş menüsü açılır (Instagram oradan seçilir), açılmazsa bağlantı kopyalanır
  const [igNot, setIgNot] = useState(false);
  const instagram = async () => {
    const dokunmatik = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (dokunmatik && navigator.share) {
      try { await navigator.share({ title: 'MaviSudoku', text: "MaviSudoku'da benimle sudoku oynar mısın?", url: davetAdresi() }); return; } catch { /* iptal ya da desteklenmiyor */ }
    }
    try { await navigator.clipboard.writeText(davetAdresi()); } catch { /* izin yok */ }
    setIgNot(true); setTimeout(() => setIgNot(false), 5000);
  };
  const paylasDugmeleri = (
    <div className="dugmeler" style={{ gap: 10 }}>
      <button type="button" className="dugme dugme-wp" onClick={whatsapp}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.4-.3Z" /></svg>
        WhatsApp
      </button>
      <button type="button" className="dugme dugme-ig" onClick={() => void instagram()}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" /></svg>
        Instagram
      </button>
      <button type="button" className="dugme dugme-gri" onClick={paylas}>{kopyalandi ? 'Kopyalandı' : 'Bağlantıyı kopyala'}</button>
      {igNot && <p className="kucuk" role="status" style={{ flexBasis: '100%', margin: 0 }}>Bağlantı kopyalandı. Instagram’da mesaja yapıştırıp gönder.</p>}
    </div>
  );
  const [kapaniyor, setKapaniyor] = useState(false);
  const kapat = async () => {
    setKapaniyor(true);
    const r = await gonder(kod, { islem: 'kapat' });
    if (r.hata) { setHata(r.hata); setKapaniyor(false); void yenile(); return; }
    window.location.assign('/arkadasinla-sudoku-oyna');
  };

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
  const [teslimBekle, setTeslimBekle] = useState(false);
  const teslimEt = useCallback(async () => {
    const s = sonDurum.current;
    if (!s || teslimBekle) return;
    setTeslimBekle(true);
    if (bekleyenIlerleme.current) { clearTimeout(bekleyenIlerleme.current); bekleyenIlerleme.current = null; }
    aktifOdaSil(kod);
    const r = await gonder(kod, { islem: 'teslim', tahta: s.tahta, hata: s.hata, ipucu: s.ipucu });
    if (r.hata) setHata(r.hata);
    setTeslimBekle(false);
    void yenile();
  }, [kod, teslimBekle, yenile]);
  const odaIslem = useMemo(() => ({
    // Seyreltilmiş gönderim: en çok 800 ms'de bir, ama son hâl her zaman gider (izleyenler güncel tahtayı görsün)
    ilerleme: (g: { dolu: number; hata: number; ipucu: number; tahta: string }) => {
      sonDurum.current = g;
      const yolla = () => { bekleyenIlerleme.current = null; sonIlerleme.current = Date.now(); const x = sonDurum.current; if (x) void gonder(kod, { islem: 'ilerleme', ...x }); };
      const gecen = Date.now() - sonIlerleme.current;
      if (gecen >= 800) yolla();
      else if (!bekleyenIlerleme.current) bekleyenIlerleme.current = setTimeout(yolla, 800 - gecen);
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, fontSize: 15 }}>
            <span className="oda-kisi" style={{ fontWeight: u.ben ? 600 : 400 }}>
              <span className="sayi" style={{ display: 'inline-block', minWidth: 26, flex: 'none' }}>{(u.sure != null || u.kazandi) && k < 3 ? ['🥇', '🥈', '🥉'][k] : `${k + 1}.`}</span>
              <Avatar rumuz={u.rumuz} renk={u.ben ? '#0066D6' : '#1D1D1F'} tur={amblemTuru(u.unvan, u.rozet)} boyut={32} />
              <span className="oda-kisi-ad">
                <span>
                  {u.ben ? u.rumuz : <KisiAdi rumuz={u.rumuz} />}{u.ben ? ' (sen)' : ''}{u.sahip ? ' · kurucu' : ''}
                  {u.kazandi && u.sure == null ? <span className="kucuk"> · kazandı, {d.uyeler.length > 2 ? 'rakipleri' : 'rakibi'} çıktı</span>
                    : u.yarim ? <span className="kucuk"> · bitirmeden puanını aldı</span>
                    : u.ayrildi ? <span className="kucuk"> · oyundan çıktı</span>
                    : u.bekleniyorSn != null ? <span className="kucuk bekleniyor"> · bekleniyor {dakikaSn(u.bekleniyorSn)}</span>
                    : !u.cevrimici && u.sure == null && <span className="kucuk"> · {d.herkesBitti ? 'bağlantısı koptu' : 'bağlantısı koptu, çıktı sayıldı'}</span>}
                </span>
                <UnvanSatiri tur={amblemTuru(u.unvan, u.rozet)} boyut={13} />
              </span>
            </span>
            <span className="sayi" style={{ color: 'var(--ikincil)', display: 'flex', alignItems: 'baseline', gap: 10 }}>
              {d.izleyici && u.tahta && <button type="button" className="izle-dugme" onClick={(e) => izleAc(u.rumuz, e)}>İzle</button>}
              {u.sure != null ? `${sureMetni(u.sure)} · ${u.puan} p` : u.kazandi && !d.herkesBitti ? `kazandı · %${Math.round((u.dolu / d.bosHucre) * 100)}` : u.kazandi ? 'kazandı' : u.yarim ? `${u.puan} p` : u.ayrildi ? '—' : d.herkesBitti ? 'bitirmedi' : basladi ? `%${Math.round((u.dolu / d.bosHucre) * 100)}` : 'hazır'}
            </span>
          </div>
          {basladi && !u.ayrildi && <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: 'var(--cizgi)' }}><div style={{ width: `${Math.min(100, (u.dolu / d.bosHucre) * 100)}%`, height: '100%', borderRadius: 2, background: u.ben ? 'var(--mavi)' : 'var(--metin)', transition: 'width .5s' }} /></div>}
        </li>
      ))}
    </ol>
  );

  const benAyrildim = d.uyeler.some((u) => u.ben && u.ayrildi);
  const kazananAd = d.kazanan ?? (bitenler.length ? bitenler[0].rumuz : null);
  const kazananBen = d.kazanan ? !!d.kazananBen : !!bitenler[0]?.ben;
  const tabloBaslik = d.herkesBitti ? (kazananAd ? `Sonuç: ${kazananBen ? 'kazandın! 🏆' : `${kazananAd} kazandı`}` : 'Oyun bitti')
    : bitenler.length ? `${bitenler[0].ben ? 'İlk sen bitirdin' : `${bitenler[0].rumuz} ilk bitirdi`} · diğerleri çözüyor`
    : d.kazanan ? (d.kazananBen ? `${d.uyeler.length > 2 ? 'Rakiplerin' : 'Rakibin'} oyundan çıktı · kazandın 🏆` : `${d.kazanan} kazandı`) : 'Canlı sıralama';
  const benSira = kazananBen ? 1 : bitenler.findIndex((u) => u.ben) + 1;
  const paylasMetni = benSira === 1 ? `MaviSudoku'da ${d.uyeler.length} kişilik odada birinci oldum! 🏆 Sen de arkadaşlarınla dene:` : benSira > 1 ? `MaviSudoku'da ${d.uyeler.length} kişilik odada ${benSira}. oldum. Sen de arkadaşlarınla dene:` : `MaviSudoku'da arkadaşlarımla sudoku yarışı yaptık. Sen de dene:`;
  const sonucEylem = d.uyeyim && (bitenler.length > 0 || !!d.kazanan) && (benBittim || benAyrildim || d.herkesBitti) ? (
    <div className="oda-eylem">
      <button type="button" className="dugme" onClick={() => void rovansYap()} disabled={rovansBekle}>
        {rovansBekle ? 'Açılıyor…' : d.sonraki ? `Rövanşa katıl · ${d.sonraki.kuran} kurdu` : 'Rövanş: aynı ekiple tekrar'}
      </button>
      <OdaPaylas kod={kod} metin={paylasMetni} />
      {rovansHata && <p className="kucuk" role="alert" style={{ color: 'var(--kirmizi)', flexBasis: '100%' }}>{rovansHata}</p>}
    </div>
  ) : null;
  const ben = d.uyeler.find((u) => u.ben);
  const benOynuyorum = !!ben && ben.sure == null && !ben.ayrildi;
  const ikiKisi = d.uyeler.length === 2;
  const rakip = ikiKisi ? d.uyeler.find((u) => !u.ben) : undefined;
  // İki kişilik odada rakip bitirdiyse ve ben hâlâ çözüyorsam: devam et ya da o ana kadarki puanını al
  const rakipBitirdi = !!rakip && rakip.sure != null && benOynuyorum && !d.kapandi;
  const aramizdaSatiri = d.aramizda && d.herkesBitti ? (
    <p className="aramizda" aria-label="Aranızdaki skor">
      <span className="kucuk">Aranızdaki skor</span>
      <b className="sayi">Sen {d.aramizda.ben}</b><span aria-hidden="true">·</span><b className="sayi">{d.aramizda.rakipRumuz} {d.aramizda.rakip}</b>
    </p>
  ) : null;
  const yeniMadalyalar = (d.yeniMadalyalar ?? []).map(madalyaBul).filter((m): m is NonNullable<typeof m> => !!m);
  const madalyaKutusu = yeniMadalyalar.length ? (
    <div className="oda-madalya" role="status">
      <p className="oda-madalya-ust">Yeni madalya</p>
      {yeniMadalyalar.map((m) => (
        <p key={m.id} className="oda-madalya-satir"><span className="oda-madalya-simge" aria-hidden="true">{m.simge}</span><span><b>{m.ad}</b><span className="kucuk">{m.aciklama}</span></span></p>
      ))}
      <p className="kucuk" style={{ margin: '6px 0 0' }}>Madalyaların profilinde görünür.</p>
    </div>
  ) : null;
  const kapanisNotu = d.kapandi ? <p className="kucuk" style={{ margin: '2px 0 4px' }}>Herkes bitirdi, sıralama kesinleşti.</p> : null;
  const rakipPerde = rakipBitirdi && !devamEdiyorum ? (
    <>
      <p className="h3" id="rakip-bitirdi">{rakip!.rumuz} bitirdi</p>
      <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}>Devam etmek ister misin? Bitirirsen şu ana kadar doğru doldurduğun hücrelerin puanı genel puanına eklenir.</p>
      <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
        <button type="button" className="dugme" onClick={devamEt}>Devam et</button>
        <button type="button" className="dugme dugme-gri" onClick={() => void teslimEt()} disabled={teslimBekle}>{teslimBekle ? 'Kaydediliyor…' : 'Bitir, puanımı al'}</button>
      </div>
    </>
  ) : undefined;
  // Rakip(ler) çıktı, masada ben kaldım: galibiyet yazıldı. Devam edip bitirirsem puanım da eklenir.
  const kalanPerde = !rakipPerde && d.kazananBen && benOynuyorum && !kazandimGordum && !d.kapandi ? (
    <>
      <p className="h3" id="rakip-cikti">🏆 {ikiKisi && rakip ? `${rakip.rumuz} oyundan çıktı` : 'Rakiplerin oyundan çıktı'}</p>
      <p className="orta-metin" style={{ fontSize: 19, fontWeight: 600, margin: '2px 0 0' }}>Kazandın, galibiyetin yazıldı.</p>
      <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}>Bitirmene gerek yok. Devam edip bitirirsen aldığın puan genel puanına eklenir.</p>
      <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
        <button type="button" className="dugme" onClick={kazandimKapat}>Devam et</button>
        <button type="button" className="dugme dugme-gri" onClick={() => { kazandimKapat(); void cik(); }} disabled={cikiliyor}>{cikiliyor ? 'Çıkılıyor…' : 'Bitir'}</button>
      </div>
    </>
  ) : undefined;
  const sohbetPencere = sohbetAcik && d.uyeyim ? (
    <div className="oda-sohbet-acilir">
      <OdaSohbet kod={kod} mesajlar={d.mesajlar} mod={d.sohbet} yazabilir izleyici={d.izleyici} yenile={() => void yenile()} kapat={() => setSohbetAcik(false)} sohbetiKapat={sohbetiKapat} not={kapaliNotu} sinif="oda-sohbet-yan" gonderildi={() => setSohbetAcik(false)} />
    </div>
  ) : null;
  const odaProp = {
    ...odaIslem,
    cik: () => { if (cikiliyor || teslimBekle) return; if (rakipBitirdi) void teslimEt(); else void cik(); },
    cikMetni: rakipBitirdi ? 'Rakibin bitirdi. Çıkarsan şu ana kadar doğru doldurduğun hücrelerin puanı genel puanına eklenir.'
      : d.kazananBen ? 'Galibiyetin yazıldı. Çıkarsan puan almazsın, bitirirsen puanın genel puanına eklenir.'
      : ikiKisi && bitenler.length === 0 ? 'Çıkarsan bu karşılaşmayı kaybedersin. Galibiyet rakibine yazılır.'
      : d.uyeler.length > 2 ? 'Çıkarsan en sona düşersin, oyun diğerleri için sürer.' : undefined,
    perde: rakipPerde ?? kalanPerde,
    cikSeritte: true,
    baslangic: baslangic ?? undefined,
    sonucBaslik: d.kazananBen ? 'Kazandın!' : undefined,
    siralama: <><p style={{ fontWeight: 600, margin: '4px 0 2px' }}>{tabloBaslik}</p>{madalyaKutusu}{kapanisNotu}{aramizdaSatiri}{tablo}{sonucEylem}</>,
  };

  // İzleme kartı: bitirdim, hâlâ çözen var
  const izlenebilir = d.izleyici && d.bulmaca ? d.uyeler.filter((u) => u.tahta) : [];
  const izleSecili = izlenebilir.find((u) => u.rumuz === izlenen) ?? izlenebilir[0];
  const izleKart = izleSecili && d.bulmaca ? (
    <section className="kart izle-kart" id="oda-izle" aria-label="Oyunu izle">
      <div className="sohbet-ust">
        <h2 style={{ fontSize: 19, fontWeight: 600 }}>İzliyorsun: {izleSecili.rumuz} <span className="izle-canli">Canlı</span></h2>
        <span className="kucuk">%{Math.round((izleSecili.dolu / d.bosHucre) * 100)} · {izleSecili.hata} hata</span>
      </div>
      {izlenebilir.length > 1 && (
        <div className="izle-secim" role="tablist">
          {izlenebilir.map((u) => <button key={u.rumuz} type="button" role="tab" aria-selected={u === izleSecili} onClick={() => setIzlenen(u.rumuz)}>{u.rumuz}</button>)}
        </div>
      )}
      <IzleTahta tahta={izleSecili.tahta!} bulmaca={d.bulmaca.bulmaca} yanlis={yanlisMaskesi(d.bulmaca.bulmaca, d.bulmaca.cozum, izleSecili.tahta!)} />
      <p className="kucuk" style={{ margin: '10px 0 0' }}>Yalnızca izleyebilirsin; tahtaya dokunamazsın. Sohbette sayı ya da yer tarif edemezsin.</p>
    </section>
  ) : null;

  // Rakip bekleniyor: bağlantısı kopan oyuncu 2 dakika içinde dönebilir; dönmezse oyundan çıkmış sayılır
  const bekleyenler = d.uyeler.filter((u) => !u.ben && u.bekleniyorSn != null);
  const bekleniyorEtiket = bekleyenler.length ? (
    <span className="oda-hap bekleniyor" role="status">
      <i className="nabiz" />{ikiKisi ? 'Rakip' : bekleyenler[0].rumuz} bekleniyor · {dakikaSn(bekleyenler[0].bekleniyorSn!)}{bekleyenler.length > 1 ? ` (+${bekleyenler.length - 1})` : ''}
    </span>
  ) : null;
  // Oyuncular maçı kaç kişinin dışarıdan izlediğini görür
  const izleyenHap = d.izleme?.acik && d.izleme.izleyen > 0 ? (
    <span className="oda-hap izleyen-hap" role="status"><GozSimge />{d.izleme.izleyen} kişi izliyor</span>
  ) : null;
  const sohbetDugme = d.uyeyim ? (
    <span className="sohbet-capa">
      {sohbetKapali ? (
        <button type="button" className="oda-hap sohbet-ac kapali" onClick={sohbetiAc} title="Dokununca sohbet yeniden açılır">
          <span aria-hidden="true">🔕</span><span className="sohbet-yazi">Sohbet kapalı</span>
        </button>
      ) : (
        <button type="button" className="oda-hap sohbet-ac" title="Sohbet" aria-expanded={sohbetAcik} onClick={() => { setSohbetAcik((x) => !x); setBalon(null); }}>
          <span aria-hidden="true">💬</span><span className="sohbet-yazi">Sohbet</span>{sohbetiKapatanlar.length > 0 && <span className="sohbet-rakip-kapali" title={kapaliNotu} aria-label={kapaliNotu}>🔕</span>}{okunmamis > 0 && <b className="okunmamis" aria-label={`${okunmamis} yeni mesaj`}>{okunmamis}</b>}
        </button>
      )}
    </span>
  ) : null;
  const balonGoster = balon && !sohbetAcik ? (
    <div key={balon.id} className="sohbet-balon" role="status">
      <button type="button" className="sohbet-balon-ac" onClick={() => { setSohbetAcik(true); setBalon(null); }} aria-label={`${balon.rumuz}: ${balon.metin}. Sohbeti aç`}>
        <b>{balon.rumuz}</b> {balon.metin}
      </button>
      <button type="button" className="sohbet-balon-kapat" onClick={() => setBalon(null)} aria-label="Bildirimi kapat">✕</button>
    </div>
  ) : null;

  // Oyun başladı ama ben oyunda değilim (çıktım ya da dışarıdan bakıyorum): sıralama
  const sohbet = d.uyeyim ? <OdaSohbet kod={kod} mesajlar={d.mesajlar} mod={d.sohbet} yazabilir izleyici={d.izleyici} yenile={() => void yenile()} not={kapaliNotu} /> : null;

  if (basladi && (!d.uyeyim || benAyrildim)) {
    return (
      <div className="oda-alt-izgara">
      <section className="kart" aria-label="Oda sıralaması">
        <p className="ust-baslik" style={{ fontSize: 15 }}>Oda {kod} · {SEVIYE[d.seviye].ad}</p>
        <h1 className="h3" style={{ fontSize: 28, margin: '4px 0 12px' }}>{ben?.kazandi ? 'Kazandın 🏆' : ben?.yarim ? 'Puanını aldın' : benAyrildim ? 'Oyundan çıktın' : 'Bu odada oyun başladı'}</h1>
        {ben?.kazandi && <p style={{ margin: '-4px 0 14px', fontSize: 17 }}>{ikiKisi ? 'Rakibin' : 'Rakiplerin'} oyundan çıktı, galibiyetin yazıldı.</p>}
        {madalyaKutusu}
        {ben?.yarim && <p style={{ margin: '-4px 0 14px', fontSize: 17 }}>{ben.puan ? <><b className="sayi" style={{ color: 'var(--mavi)' }}>{ben.puan} puan</b> genel puanına eklendi.</> : 'Doğru doldurulmuş hücre olmadığı için puan eklenmedi.'}</p>}
        <h2 style={{ fontSize: 17, fontWeight: 600 }}>{tabloBaslik}</h2>
        {kapanisNotu}
        {aramizdaSatiri}
        {tablo}
        {sonucEylem}
        <p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag">Yeni oda kur</Link></p>
      </section>
      {izleKart}
      {sohbet}
      </div>
    );
  }

  // Oyun sürerken: üstte oda şeridi (sohbet düğmesinin altında açılır pencere), tahta, altta canlı sıralama
  if (basladi && d.uyeyim && d.bulmaca) {
    const ortakSn = baslangic !== null ? Math.max(0, Math.floor((simdi - baslangic) / 1000)) : 0;
    const ortakSure = `${String(Math.floor(ortakSn / 60)).padStart(2, '0')}:${String(ortakSn % 60).padStart(2, '0')}`;
    const rakipler = d.uyeler.filter((u) => !u.ben);
    return (
      <div>
        <div className="oda-serit">
          <div className="oda-serit-kod"><span className="kucuk">Oda</span><b className="sayi">{kod}</b></div>
          <span className="oda-hap genis">{SEVIYE[d.seviye].ad} · {d.uyeler.length}/{d.kapasite} kişi</span>
          {d.herkesBitti
            ? <span className="oda-hap genis" style={{ color: 'var(--yesil)' }}>Herkes bitirdi</span>
            : <span className="oda-hap genis" aria-label={`Ortak süre ${ortakSure}`}><i className="canli-nokta" aria-hidden="true" />Canlı · ortak süre <b className="sayi">{ortakSure}</b></span>}
          {bekleniyorEtiket}
          {izleyenHap}
          <span className="oda-mini-liste">
            {rakipler.map((u) => (
              <span key={u.rumuz} className="oda-mini" style={{ opacity: u.ayrildi ? 0.5 : 1 }} title={u.rumuz}>
                <Avatar rumuz={u.rumuz} renk="#1D1D1F" tur={amblemTuru(u.unvan, u.rozet)} boyut={24} />
                <span className="sayi">{u.sure != null ? '✓' : u.ayrildi ? '—' : `%${Math.round((u.dolu / d.bosHucre) * 100)}`}</span>
              </span>
            ))}
          </span>
          <span className="oda-serit-ara" />
          {sohbetDugme && <span className="oda-sohbet-yer">{sohbetDugme}{balonGoster}{sohbetPencere}</span>}
          <button type="button" className="oda-hap oda-ses" aria-pressed={ses} aria-label={ses ? 'Sesi kapat' : 'Sesi aç'} title={ses ? 'Ses açık' : 'Ses kapalı'} onClick={() => { const y = !ses; setSes(y); sesAyarla(y); if (y) bip(660, 0.1); }}>{ses ? '🔊' : '🔇'}</button>
          {benOynuyorum && (
            <button type="button" className="oda-cik" onClick={() => { setSohbetAcik(false); setBalon(null); window.dispatchEvent(new Event('oda-cik-sor')); }} aria-label="Oyundan çık">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
              <span className="oda-cik-yazi">Oyundan çık</span>
            </button>
          )}
        </div>
        {bildiri && <div key={bildiri.id} className="oda-toast oda-bildiri" role="status">{bildiri.metin}</div>}
        <Oyun key={`oda:${kod}`} kimlik={`oda:${kod}`} baslik={`Oda ${kod}`} seviye={d.seviye} bulmaca={d.bulmaca.bulmaca} cozum={d.bulmaca.cozum} oda={odaProp} />
        <div className="oda-alt-izgara oda-alt-oyun">
        {izleKart}
        <section className={`kart oda-sira-kart${izleKart ? '' : ' iki-sutun'}`} aria-label="Canlı sıralama">
          <h2 id="oda-siralama" style={{ fontSize: 19, fontWeight: 600 }}>{tabloBaslik}</h2>
          {madalyaKutusu}
          {kapanisNotu}
          {aramizdaSatiri}
          {tablo}
          {sonucEylem}
          {benBittim && <p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag">Yeni oda kur</Link></p>}
        </section>
        </div>
      </div>
    );
  }

  // Rakip arayan masa: kurucu tek başına bekliyor
  if (d.eslesme && !d.baslangic && d.uyeyim && d.uyeler.length < 2) {
    const kalan = d.masaKalanSn === null ? null : Math.max(0, d.masaKalanSn - Math.floor((simdi - new Date(d.simdi).getTime() + fark) / 1000));
    if (kalan === 0) {
      return (
        <div className="kart arama" role="status">
          <h1 className="h2">Masan kapandı</h1>
          <p className="alt-metin" style={{ maxWidth: 480 }}>10 dakika içinde kimse oturmadı. Yeniden rakip arayabilirsin.</p>
          <div className="dugmeler" style={{ justifyContent: 'center' }}>
            <Link href="/arkadasinla-sudoku-oyna" className="dugme">Yeniden rakip bul</Link>
          </div>
        </div>
      );
    }
    return (
      <div className="kart arama" role="status" aria-live="polite">
        <div className="arama-halka" aria-hidden="true" />
        <p className="ust-baslik" style={{ fontSize: 15 }}>{SEVIYE[d.seviye].ad} · bire bir</p>
        <h1 className="h2">Masan açık, rakip bekleniyor</h1>
        <p className="alt-metin" style={{ maxWidth: 480 }}>Masan “Rakip arayan masalar” listesinde görünüyor. Biri oturunca yarış kendiliğinden başlar, sesli haber veririz.</p>
        {kalan !== null && <p className="sayi arama-sure">{Math.floor(kalan / 60)}:{String(kalan % 60).padStart(2, '0')}<small> sonra masa kapanır</small></p>}
        <div className="dugmeler" style={{ justifyContent: 'center' }}>
          <button type="button" className="dugme dugme-gri" onClick={() => void kapat()} disabled={kapaniyor}>{kapaniyor ? 'Kapatılıyor…' : 'Masayı kapat'}</button>
        </div>
        <div className="arama-davet">
          <p className="kucuk">Beklemek istemezsen arkadaşını çağır:</p>
          {paylasDugmeleri}
        </div>
        <ArkadasiniEkle kod={kod} />
        {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
      </div>
    );
  }

  // Bekleme salonu
  const sahip = d.uyeler.find((u) => u.sahip)?.rumuz ?? 'Arkadaşın';
  const geriSayim = kalanSn !== null && kalanSn > 0;
  const dolu = d.uyeler.length >= d.kapasite;
  const adim = geriSayim ? 3 : !d.uyeyim ? 0 : d.uyeler.length < 2 ? 1 : 2;
  const baslik = geriSayim ? 'Başlıyor…' : !d.uyeyim ? (d.eslesme ? `${sahip} rakip arıyor.` : `${sahip} seni sudokuya çağırıyor.`) : d.sahipBen ? 'Odan hazır.' : 'Odadasın.';
  const alt = geriSayim ? 'Tahta birazdan açılacak. Hazır ol.'
    : !d.uyeyim ? (d.eslesme ? `${SEVIYE[d.seviye].ad} seviyede bire bir. Masaya oturunca yarış hemen başlar.` : `${SEVIYE[d.seviye].ad} seviyede, ${d.kapasite} kişilik bir oda. Katıl, kurucu başlatınca herkese aynı bulmaca açılır.`)
    : d.sahipBen ? 'Bağlantıyı arkadaşlarına gönder. Gelen olunca sesli haber veririz. Herkes gelince Başlat’a bas.'
    : `${sahip} başlatınca bulmaca herkese aynı anda açılacak.`;
  const bos = Math.max(0, d.kapasite - d.uyeler.length);

  return (
    <div className="lobi">
      <header style={{ marginBottom: 28 }}>
        <p className="ust-baslik" style={{ fontSize: 15 }}>{SEVIYE[d.seviye].ad} · {d.kapasite} kişilik oda</p>
        <h1 className="h1">{!d.uyeyim && !geriSayim && d.eslesme && d.uyeler.some((u) => u.sahip) ? <><KisiAdi rumuz={sahip} /> rakip arıyor.</> : baslik}</h1>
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
          <section className={`kart lobi-kart${d.uyeyim && !dolu ? ' lobi-davet' : ''}`} aria-label="Davet">
            {!d.uyeyim ? (
              <button type="button" className="dugme lobi-ana" onClick={katil}>{d.eslesme ? 'Masaya otur' : 'Odaya katıl'}</button>
            ) : dolu ? (
              <p className="kucuk" style={{ fontSize: 15 }}>Oda doldu, herkes burada.</p>
            ) : (
              <>
                <h2 className="lobi-davet-etiket">Oda kodu</h2>
                <p className="lobi-davet-kod sayi" aria-label={`Oda kodu ${kod.split('').join(' ')}`}>{kod}</p>
                <p className="lobi-davet-metin">Bağlantıyı gönder, arkadaşın dokununca odaya gelir.</p>
                <OdaQr kod={kod} />
                <p className="lobi-baglanti" title="Davet bağlantısı"><span>{typeof window !== 'undefined' ? davetAdresi().replace(/^https?:\/\//, '') : ''}</span></p>
                {paylasDugmeleri}
                <ArkadasiniEkle kod={kod} />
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
                  {u.ben
                    ? <Avatar rumuz={u.rumuz} renk="#0066D6" tur={amblemTuru(u.unvan, u.rozet)} boyut={38} />
                    : <button type="button" className="kisi-foto lobi-foto" onClick={() => kisiAc(u.rumuz)} aria-label={`${u.rumuz}: profil ve seçenekler (${AMBLEMLER[amblemTuru(u.unvan, u.rozet)].ad})`}><Avatar rumuz={u.rumuz} renk="#1D1D1F" tur={amblemTuru(u.unvan, u.rozet)} boyut={38} /></button>}
                  <span className="oda-kisi-ad" style={{ fontWeight: u.ben ? 600 : 400 }}>
                    <span>{u.ben ? u.rumuz : <KisiAdi rumuz={u.rumuz} />}{u.ben ? ' (sen)' : ''}</span>
                    <UnvanSatiri tur={amblemTuru(u.unvan, u.rozet)} boyut={13} />
                  </span>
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

      {!geriSayim && d.uyeyim && (
        <div className="lobi-izgara lobi-izgara-alt">
          {sohbet}
          <section className="kart lobi-ayarlar" aria-labelledby="oda-ayarlar-bas">
            <h2 id="oda-ayarlar-bas">Oda ayarları</h2>
            {d.izleme && (
              <div className="lobi-ayar lobi-ayar-izleme">
                <div className="lobi-ayar-satir">
                  <span className="lobi-ayar-metin">
                    <span>{d.sahipBen ? 'Maç dışarıdan izlenebilsin' : d.izleme.ayar ? (d.izleme.acik ? 'Bu maç izlemeye açık' : 'Bu maç izlemeye kapalı') : 'Dışarıdan izleme kapalı'}</span>
                    <span className="kucuk">
                      {!d.izleme.ayar ? (d.sahipBen ? 'Açarsan maç “Şu an oynananlar” listesinde görünür. İzleyen tahtaya dokunamaz, yazamaz.' : 'Odayı kuran izlemeyi açmadı, maçı kimse dışarıdan göremez.')
                        : d.izleme.acik ? 'Biri istemezse maç kimseye gösterilmez.' : 'Biri izlenmek istemedi, maç kimseye gösterilmez.'}
                    </span>
                  </span>
                  {d.sahipBen && (
                    <button type="button" role="switch" aria-checked={d.izleme.ayar} aria-label="Maç dışarıdan izlenebilsin" className="anahtar" onClick={() => void izlemeDegistir(!d.izleme!.ayar)}><i /></button>
                  )}
                </div>
                {d.izleme.ayar && (
                  <>
                    <ul className="lobi-izleme-liste">
                      {d.uyeler.map((u) => (
                        <li key={u.rumuz}><span>{u.rumuz}{u.ben ? ' (sen)' : ''}</span><b className={u.izlenmesin ? 'hayir' : 'evet'}>{u.izlenmesin ? 'İstemiyor' : '✓ İzin verdi'}</b></li>
                      ))}
                    </ul>
                    <button type="button" className="dugme dugme-gri lobi-izleme-dugme" onClick={() => void izinDegistir(d.izleme!.benIstemiyorum)}>
                      {d.izleme.benIstemiyorum ? 'İzlenmeme izin ver' : 'İzlenmek istemiyorum'}
                    </button>
                  </>
                )}
              </div>
            )}
            <div className="lobi-ayar lobi-ayar-satir">
              <span className="lobi-ayar-metin"><span>Ses ve titreşim</span></span>
              <button type="button" role="switch" aria-checked={ses} aria-label="Ses ve titreşim" className="anahtar" onClick={() => { const y = !ses; setSes(y); sesAyarla(y); if (y) bip(660, 0.1); }}><i /></button>
            </div>
            {d.rumuz && (
              <div className="lobi-ayar lobi-ayar-satir">
                <span className="lobi-ayar-metin"><span>Rumuzun: <b>{d.rumuz}</b></span></span>
                <Link href="/profil" className="lobi-ayar-bag">değiştir</Link>
              </div>
            )}
            {d.sahipBen && d.uyeler.length < 2 && (
              <div className="lobi-ayar lobi-ayar-satir">
                <button type="button" className="lobi-ayar-kapat" onClick={() => void kapat()} disabled={kapaniyor}>{kapaniyor ? 'Kapatılıyor…' : 'Odayı kapat'}</button>
              </div>
            )}
          </section>
        </div>
      )}

      {gelen && <div className="oda-toast" role="status">🔔 <b>{gelen}</b> odaya geldi</div>}
      {hata && <p role="alert" style={{ marginTop: 14, color: 'var(--kirmizi)' }}>{hata}</p>}
      {d.rumuz && !d.uyeyim && <p className="kucuk" style={{ marginTop: 24 }}>Rumuzun: <b>{d.rumuz}</b> · <Link href="/profil">değiştir</Link></p>}
    </div>
  );
}

/** Lobide davet bağlantısının karekodu: bilgisayarda telefonla okutup odaya gelmek için (telefonda gizli) */
function OdaQr({ kod }: { kod: string }) {
  const [adres, setAdres] = useState('');
  useEffect(() => { setAdres(`${location.origin}/arkadasinla-sudoku-oyna/${kod}`); }, [kod]);
  const yolu = useMemo(() => (adres ? qrYol(adres) : null), [adres]);
  if (!yolu) return null;
  return (
    <div className="lobi-qr">
      <svg viewBox={`-2 -2 ${yolu.n + 4} ${yolu.n + 4}`} shapeRendering="crispEdges" role="img" aria-label="Davet bağlantısının karekodu"><path d={yolu.d} fill="#1D1D1F" /></svg>
      <span>Telefonla okut, odaya gel</span>
    </div>
  );
}
