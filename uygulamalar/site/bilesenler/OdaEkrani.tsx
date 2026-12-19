'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Bag as Link } from './Dil.tsx';
import { Oyun } from './Oyun.tsx';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import { OdaPaylas } from './OdaPaylas.tsx';
import { bip, titret, sesAcik, sesAyarla, gelisSesi } from '../lib/ses.ts';
import { ArkadasiniEkle } from './ArkadasiniEkle.tsx';
import { OdaSohbet } from './OdaSohbet.tsx';
import { aktifOdaYaz, aktifOdaSil } from '../lib/aktifOda.ts';
import { KisiAdi, kisiAc, Avatar } from './Kisi.tsx';
import { UnvanSatiri, amblemTuru, AMBLEMLER, Amblem, type AmblemTuru } from './Amblem.tsx';
import { IzleTahta, yanlisMaskesi } from './IzleTahta.tsx';
import { madalyaBul, sonrakiMadalya } from '../lib/madalya.ts';
import { qrYol } from '../lib/qr.ts';
import { MisafirUyarisi } from './MisafirUyarisi.tsx';

interface Uye {
  rumuz: string; dolu: number; hata: number; sure: number | null; puan: number | null; ben: boolean; sahip: boolean; cevrimici: boolean; ayrildi: boolean; tepki: string | null;
  yarim: boolean; bekleniyorSn: number | null; tahta: string | null; izlenmesin: boolean; sohbetKapali: boolean;
  /** Unvan ve İlk 100 rozeti kimliği (sunucu hesaplar) */
  unvan?: string; rozet?: string | null;
  /** Karşılaşmanın kazananı (bitirmeden de olabilir: rakipleri oyundan çıktı) */
  kazandi?: boolean;
  /** Bütün oda karşılaşmalarındaki galibiyet sayısı (oyun başlayınca gelir) */
  galibiyet?: number | null;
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
  /** Oyun başlayınca bana ait ilerleme: kazanılmış madalyalar, günlük seri, haftanın oda şampiyonlarındaki yerim */
  benim?: { madalyalar: string[]; seri: number; haftaSira: number | null } | null;
}

const gonder = (kod: string, govde: object) => fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

const dakikaSn = (sn: number) => `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`;
const saatSn = (sn: number) => `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;
/** Oyun sırasında gönderilebilen tepkiler (sunucudaki TEPKILER listesinde olmalı) */
const OYUN_TEPKI = ['👏', '🔥', '😮', '😂', '💪', '🍀'];
const MADALYA_SIRA = ['🥇', '🥈', '🥉'];

/** Oda: bekleme salonu → geri sayım → oyun + canlı tablo → sonuç */
export function OdaEkrani({ kod }: { kod: string }) {
  const ç = useÇ();
  const yerel = useYerel();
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
    document.title = ç('🔔 {0} odaya geldi', gelen);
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
    bildiriGoster(ç('Sohbet kapandı. Yeni mesajlar gelmeyecek, rakiplerin de sohbeti kapattığını görür.'));
  };
  const sohbetiAc = () => {
    setSohbetKapali(false); setSohbetAcik(true);
    try { sessionStorage.removeItem(`oda-sohbet-kapali:${kod}`); } catch { /* gizli sekme */ }
    void gonder(kod, { islem: 'sohbet', acik: true });
    bildiriGoster(ç('Sohbet yeniden açıldı.'));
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
      if (yeni.length) bildiriGoster(ç('{0} oyundan çıktı. Son sıraya düştü, oyun sürüyor.', yeni.join(', ')));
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
      if (kapatan.length) bildiriGoster(ç('🔕 {0} sohbeti kapattı. Mesajlarını görmeyecek.', kapatan.join(', ')));
      else if (acan.length) bildiriGoster(ç('💬 {0} sohbeti yeniden açtı.', acan.join(', ')));
    }
    oncekiKapatan.current = simdi;
  }, [d, bildiriGoster]);
  const kapaliNotu = sohbetiKapatanlar.length
    ? ç('🔕 {0} sohbeti kapattı, mesajlarını görmüyor.', sohbetiKapatanlar.join(', '))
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
  const izleAc = (rumuz: string) => {
    setIzlenen(rumuz);
    setTimeout(() => document.getElementById('oda-izle')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  };

  const katil = async () => { const r = await gonder(kod, { islem: 'katil' }); if (r.hata) setHata(r.hata); void yenile(); };
  // Dışarıdan izleme: kurucu açar/kapatır; her oyuncu istemezse maç kimseye gösterilmez
  const izlemeDegistir = async (acik: boolean) => { const r = await gonder(kod, { islem: 'izleme', acik }); if (r.hata) setHata(r.hata); void yenile(); };
  const izinDegistir = async (acik: boolean) => { await gonder(kod, { islem: 'izin', acik }); void yenile(); };
  const basla = async () => { const r = await gonder(kod, { islem: 'basla' }); if (r.hata) setHata(r.hata); void yenile(); };
  const paylas = async () => {
    const adres = `${location.origin}${yerel(`/arkadasinla-sudoku-oyna/${kod}`)}`;
    try {
      await navigator.clipboard.writeText(adres); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000);
    } catch { /* iptal */ }
  };

  const davetAdresi = () => `${location.origin}${yerel(`/arkadasinla-sudoku-oyna/${kod}`)}`;
  const davetMetni = () => ç('MaviSudoku\'da benimle sudoku oynar mısın? Bağlantıya dokun, odaya gel:\n{0}', davetAdresi());
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(davetMetni())}`, '_blank', 'noopener');
  // Instagram'ın bağlantı paylaşma adresi yok: telefonda paylaş menüsü açılır (Instagram oradan seçilir), açılmazsa bağlantı kopyalanır
  const [igNot, setIgNot] = useState(false);
  const instagram = async () => {
    const dokunmatik = typeof window !== 'undefined' && window.matchMedia(ç('(pointer: coarse)')).matches;
    if (dokunmatik && navigator.share) {
      try { await navigator.share({ title: 'MaviSudoku', text: ç('MaviSudoku\'da benimle sudoku oynar mısın?'), url: davetAdresi() }); return; } catch { /* iptal ya da desteklenmiyor */ }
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
      <button type="button" className="dugme dugme-gri" onClick={paylas}>{kopyalandi ? ç('Kopyalandı') : ç('Bağlantıyı kopyala')}</button>
      {igNot && <p className="kucuk" role="status" style={{ flexBasis: '100%', margin: 0 }}><Ç>Bağlantı kopyalandı. Instagram’da mesaja yapıştırıp gönder.</Ç></p>}
    </div>
  );
  const [kapaniyor, setKapaniyor] = useState(false);
  const kapat = async () => {
    setKapaniyor(true);
    const r = await gonder(kod, { islem: 'kapat' });
    if (r.hata) { setHata(r.hata); setKapaniyor(false); void yenile(); return; }
    window.location.assign(yerel('/arkadasinla-sudoku-oyna'));
  };

  // Bekleme salonu: telefonda sohbet tek satır (dokununca açılır), kurucu seviye ve kişi sayısını değiştirebilir
  const [lobiSohbet, setLobiSohbet] = useState(false);
  const [ayarAcik, setAyarAcik] = useState(false);
  const ayarKaydet = async (seviye: SeviyeId, kapasite: number) => {
    const r = await gonder(kod, { islem: 'ayar', seviye, kapasite });
    if (r.hata) setHata(r.hata);
    void yenile();
  };
  const davetPaylas = async () => {
    if (navigator.share) { try { await navigator.share({ title: 'MaviSudoku', text: ç('MaviSudoku\'da benimle sudoku oynar mısın?'), url: davetAdresi() }); return; } catch { /* iptal */ } }
    await paylas();
  };

  const [cikiliyor, setCikiliyor] = useState(false);
  const [rovansBekle, setRovansBekle] = useState(false);
  const [rovansHata, setRovansHata] = useState('');
  const rovansYap = useCallback(async () => {
    setRovansBekle(true); setRovansHata('');
    const r = await gonder(kod, { islem: 'rovans' });
    if (r.kod) { window.location.assign(yerel(`/arkadasinla-sudoku-oyna/${r.kod}`)); return; }
    setRovansHata(r.hata ?? ç('Rövanş odası açılamadı.')); setRovansBekle(false);
  }, [kod]);
  const cik = useCallback(async () => {
    setCikiliyor(true);
    aktifOdaSil(kod);
    await gonder(kod, { islem: 'cik' });
    window.location.assign(yerel('/arkadasinla-sudoku-oyna'));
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

  // Bitiş anında, sonuç kartı ekranda değilse (telefon) ona kaydır; sayfa yeniden açılınca kaydırmaz
  const sonucModuHam = !!d && (d.herkesBitti || d.uyeler.some((u) => u.ben && u.sure != null));
  const oncekiSonuc = useRef<boolean | null>(null);
  useEffect(() => {
    if (!d?.baslangic) return;
    const once = oncekiSonuc.current;
    oncekiSonuc.current = sonucModuHam;
    if (once !== false || !sonucModuHam) return;
    const t = setTimeout(() => {
      const el = document.getElementById('oda-sonuc');
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight - 120 || r.bottom < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 900);
    return () => clearTimeout(t);
  }, [sonucModuHam, d?.baslangic]);

  // Sonuçta "X ile arkadaş ol": iki taraf da üyeyse ve henüz arkadaş değilsek; dokununca kişi menüsü açılır
  const [arkadasOl, setArkadasOl] = useState<string | null>(null);
  const rakipAnahtar = d ? d.uyeler.filter((u) => !u.ben).map((u) => u.rumuz).join(',') : '';
  useEffect(() => {
    if (!sonucModuHam || !rakipAnahtar) return;
    let iptal = false;
    const bak = async () => {
      for (const r of rakipAnahtar.split(',').slice(0, 4)) {
        const x = await fetch(`/api/arkadas?kisi=${encodeURIComponent(r)}`, { cache: 'no-store' }).then((y) => y.json()).catch(() => null) as { benUye?: boolean; kisi?: { uye: boolean; iliski: string } } | null;
        if (iptal) return;
        if (x?.benUye && x.kisi?.uye && x.kisi.iliski === 'yok') { setArkadasOl(r); return; }
      }
      if (!iptal) setArkadasOl(null);
    };
    void bak();
    const degisti = () => void bak();
    window.addEventListener('ms:kisi-degisti', degisti);
    return () => { iptal = true; window.removeEventListener('ms:kisi-degisti', degisti); };
  }, [sonucModuHam, rakipAnahtar]);

  if (hata && !d) return <div className="kart" style={{ padding: 32 }}><p style={{ fontSize: 19 }}><Ç>{hata}</Ç></p><p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag"><Ç>Yeni oda kur</Ç></Link></p></div>;
  if (!d) return <p className="kucuk"><Ç>Oda yükleniyor…</Ç></p>;

  const baslangic = d.baslangic ? new Date(d.baslangic).getTime() - fark : null;
  const kalanSn = baslangic ? Math.ceil((baslangic - simdi) / 1000) : null;
  const basladi = baslangic !== null && kalanSn !== null && kalanSn <= 0;
  const bitenler = d.uyeler.filter((u) => u.sure != null);
  const benBittim = d.uyeler.some((u) => u.ben && u.sure != null);
  const sonucModu = sonucModuHam;

  const yuzde = (u: Uye) => Math.min(100, Math.round((u.dolu / d.bosHucre) * 100));
  // Canlı sıralama: profil (dokununca kişi menüsü), unvan ve şampiyonluk rozeti, galibiyet sayısı, günlük serim, tepki ve ilerleme
  const siralama = (
    <ol className="oda-sira">
      {d.uyeler.map((u, k) => {
        const unvanTur = amblemTuru(u.unvan, null);
        const rozetTur = u.rozet ? amblemTuru(null, u.rozet) : null;
        const durum = u.kazandi && u.sure == null ? ç('kazandı, {0} çıktı', d.uyeler.length > 2 ? 'rakipleri' : 'rakibi')
          : u.yarim ? ç('bitirmeden puanını aldı')
          : u.ayrildi ? ç('oyundan çıktı')
          : u.bekleniyorSn != null ? `bekleniyor ${dakikaSn(u.bekleniyorSn)}`
          : !u.cevrimici && u.sure == null && basladi ? (d.herkesBitti ? ç('bağlantısı koptu') : ç('bağlantısı koptu, çıktı sayıldı')) : '';
        const alt = [u.galibiyet != null ? ç('{0} oda galibiyeti', u.galibiyet) : '', basladi && !u.ayrildi ? `${u.hata} hata` : '', u.sahip ? 'kurucu' : '', durum].filter(Boolean).join(' · ');
        const sag = u.sure != null ? `${sureMetni(u.sure)} · ${u.puan} p` : u.kazandi && !d.herkesBitti ? `%${yuzde(u)}` : u.kazandi ? ç('kazandı') : u.yarim ? `${u.puan} p` : u.ayrildi ? '—' : d.herkesBitti ? 'bitirmedi' : basladi ? `%${yuzde(u)}` : ç('hazır');
        const foto = <Avatar rumuz={u.rumuz} renk={u.ben ? '#0066D6' : '#1D1D1F'} tur={amblemTuru(u.unvan, u.rozet)} boyut={44} durum={u.cevrimici && !u.ayrildi ? 'cevrimici' : undefined} />;
        return (
          <li key={u.rumuz} className={`oda-sira-satir${u.ben ? ' ben' : ''}${u.ayrildi ? ' cikti' : ''}`}>
            <span className="oda-sira-no sayi">{(u.sure != null || u.kazandi) && k < 3 ? MADALYA_SIRA[k] : `${k + 1}.`}</span>
            {u.ben ? <span className="oda-sira-foto"><Ç>{foto}</Ç></span>
              : <button type="button" className="kisi-foto oda-sira-foto" onClick={() => kisiAc(u.rumuz)} aria-label={ç('{0}: profil ve seçenekler', u.rumuz)}><Ç>{foto}</Ç></button>}
            <span className="oda-sira-ad">
              <span className="oda-sira-ust">
                <b>{u.ben ? `${u.rumuz} (sen)` : <KisiAdi rumuz={u.rumuz} />}</b>
                <UnvanEtiket tur={unvanTur} />
                {rozetTur && <UnvanEtiket tur={rozetTur} />}
                {u.ben && !!d.benim?.seri && <span className="oda-seri" title={ç('Günlük seri')}>🔥 {d.benim.seri} <Ç>gün</Ç></span>}
                {u.tepki && <span key={u.tepki} className="oda-sira-tepki" aria-label={`${u.rumuz}: ${u.tepki}`}><Ç>{u.tepki}</Ç></span>}
              </span>
              {alt && <span className="kucuk oda-sira-alt"><Ç>{alt}</Ç></span>}
            </span>
            {basladi && !u.ayrildi && u.sure == null && !d.herkesBitti && <span className="oda-sira-cubuk" aria-hidden="true"><i style={{ width: `${yuzde(u)}%` }} /></span>}
            <span className="oda-sira-sag sayi">
              {d.izleyici && u.tahta && <button type="button" className="izle-dugme" onClick={() => izleAc(u.rumuz)}><Ç>İzle</Ç></button>}
              <Ç>{sag}</Ç>
            </span>
          </li>
        );
      })}
    </ol>
  );

  const benAyrildim = d.uyeler.some((u) => u.ben && u.ayrildi);
  const kazananAd = d.kazanan ?? (bitenler.length ? bitenler[0].rumuz : null);
  const kazananBen = d.kazanan ? !!d.kazananBen : !!bitenler[0]?.ben;
  const tabloBaslik = d.herkesBitti ? (kazananAd ? ç('Sonuç: {0}', kazananBen ? 'kazandın! 🏆' : `${kazananAd} kazandı`) : ç('Oyun bitti'))
    : bitenler.length ? ç('{0} · diğerleri çözüyor', bitenler[0].ben ? 'İlk sen bitirdin' : `${bitenler[0].rumuz} ilk bitirdi`)
    : d.kazanan ? (d.kazananBen ? ç('{0} oyundan çıktı · kazandın 🏆', d.uyeler.length > 2 ? 'Rakiplerin' : 'Rakibin') : ç('{0} kazandı', d.kazanan)) : ç('Canlı sıralama');
  const benSira = kazananBen ? 1 : bitenler.findIndex((u) => u.ben) + 1;
  const paylasMetni = benSira === 1 ? ç('MaviSudoku\'da {0} kişilik odada birinci oldum! 🏆 Sen de arkadaşlarınla dene:', d.uyeler.length) : benSira > 1 ? ç('MaviSudoku\'da {0} kişilik odada {1}. oldum. Sen de arkadaşlarınla dene:', d.uyeler.length, benSira) : ç('MaviSudoku\'da arkadaşlarımla sudoku yarışı yaptık. Sen de dene:');
  const sonucEylem = d.uyeyim && (bitenler.length > 0 || !!d.kazanan) && (benBittim || benAyrildim || d.herkesBitti) ? (
    <div className="oda-eylem">
      <button type="button" className="dugme" onClick={() => void rovansYap()} disabled={rovansBekle}>
        <Simge ad="tekrar" boyut={17} />{rovansBekle ? ç('Açılıyor…') : d.sonraki ? ç('Rövanşa katıl · {0} kurdu', d.sonraki.kuran) : ç('Rövanş')}
      </button>
      <OdaPaylas kod={kod} metin={paylasMetni} />
      {arkadasOl && (
        <button type="button" className="dugme oda-beyaz" onClick={() => kisiAc(arkadasOl)} aria-label={ç('{0} arkadaş ekle', belirtme(arkadasOl))}>
          <Simge ad="kisi" boyut={16} /><span className="oda-genis">{belirtme(arkadasOl)} <Ç>arkadaş ekle</Ç></span><span className="oda-dar"><Ç>{arkadasOl}</Ç></span>
        </button>
      )}
      {rovansHata && <p className="kucuk" role="alert" style={{ color: 'var(--kirmizi)', flexBasis: '100%' }}><Ç>{rovansHata}</Ç></p>}
    </div>
  ) : null;
  const ben = d.uyeler.find((u) => u.ben);
  const benOynuyorum = !!ben && ben.sure == null && !ben.ayrildi;
  const ikiKisi = d.uyeler.length === 2;
  const rakip = ikiKisi ? d.uyeler.find((u) => !u.ben) : undefined;
  // İki kişilik odada rakip bitirdiyse ve ben hâlâ çözüyorsam: devam et ya da o ana kadarki puanını al
  const rakipBitirdi = !!rakip && rakip.sure != null && benOynuyorum && !d.kapandi;
  const aramizdaSatiri = d.aramizda && d.herkesBitti ? (
    <p className="aramizda" aria-label={ç('Aranızdaki skor')}>
      <span className="kucuk"><Ç>Aranızdaki skor</Ç></span>
      <b className="sayi"><Ç>Sen</Ç> <Ç>{d.aramizda.ben}</Ç></b><span aria-hidden="true">·</span><b className="sayi"><Ç>{d.aramizda.rakipRumuz}</Ç> <Ç>{d.aramizda.rakip}</Ç></b>
    </p>
  ) : null;
  const yeniMadalyalar = (d.yeniMadalyalar ?? []).map(madalyaBul).filter((m): m is NonNullable<typeof m> => !!m);
  const madalyaKutusu = yeniMadalyalar.length ? (
    <div className="oda-madalya" role="status">
      <p className="oda-madalya-ust"><Ç>Yeni madalya</Ç></p>
      {yeniMadalyalar.map((m) => (
        <p key={m.id} className="oda-madalya-satir"><span className="oda-madalya-simge" aria-hidden="true"><Ç>{m.simge}</Ç></span><span><b><Ç>{m.ad}</Ç></b><span className="kucuk"><Ç>{m.aciklama}</Ç></span></span></p>
      ))}
      <p className="kucuk" style={{ margin: '6px 0 0' }}><Ç>Madalyaların profilinde görünür.</Ç></p>
    </div>
  ) : null;
  const kapanisNotu = d.kapandi ? <p className="kucuk" style={{ margin: '2px 0 4px' }}><Ç>Herkes bitirdi, sıralama kesinleşti.</Ç></p> : null;
  const rakipPerde = rakipBitirdi && !devamEdiyorum ? (
    <>
      <p className="h3" id="rakip-bitirdi">{rakip!.rumuz} bitirdi</p>
      <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}><Ç>Devam etmek ister misin? Bitirirsen şu ana kadar doğru doldurduğun hücrelerin puanı genel puanına eklenir.</Ç></p>
      <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
        <button type="button" className="dugme" onClick={devamEt}><Ç>Devam et</Ç></button>
        <button type="button" className="dugme dugme-gri" onClick={() => void teslimEt()} disabled={teslimBekle}>{teslimBekle ? 'Kaydediliyor…' : ç('Bitir, puanımı al')}</button>
      </div>
    </>
  ) : undefined;
  // Rakip(ler) çıktı, masada ben kaldım: galibiyet yazıldı. Devam edip bitirirsem puanım da eklenir.
  const kalanPerde = !rakipPerde && d.kazananBen && benOynuyorum && !kazandimGordum && !d.kapandi ? (
    <>
      <p className="h3" id="rakip-cikti">🏆 {ikiKisi && rakip ? ç('{0} oyundan çıktı', rakip.rumuz) : ç('Rakiplerin oyundan çıktı')}</p>
      <p className="orta-metin" style={{ fontSize: 19, fontWeight: 600, margin: '2px 0 0' }}><Ç>Kazandın, galibiyetin yazıldı.</Ç></p>
      <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}><Ç>Bitirmene gerek yok. Devam edip bitirirsen aldığın puan genel puanına eklenir.</Ç></p>
      <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
        <button type="button" className="dugme" onClick={kazandimKapat}><Ç>Devam et</Ç></button>
        <button type="button" className="dugme dugme-gri" onClick={() => { kazandimKapat(); void cik(); }} disabled={cikiliyor}>{cikiliyor ? ç('Çıkılıyor…') : 'Bitir'}</button>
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
    cikMetni: rakipBitirdi ? ç('Rakibin bitirdi. Çıkarsan şu ana kadar doğru doldurduğun hücrelerin puanı genel puanına eklenir.')
      : d.kazananBen ? ç('Galibiyetin yazıldı. Çıkarsan puan almazsın, bitirirsen puanın genel puanına eklenir.')
      : ikiKisi && bitenler.length === 0 ? ç('Çıkarsan bu karşılaşmayı kaybedersin. Galibiyet rakibine yazılır.')
      : d.uyeler.length > 2 ? ç('Çıkarsan en sona düşersin, oyun diğerleri için sürer.') : undefined,
    perde: rakipPerde ?? kalanPerde,
    cikSeritte: true,
    baslangic: baslangic ?? undefined,
  };

  // İzleme kartı: bitirdim, hâlâ çözen var
  const izlenebilir = d.izleyici && d.bulmaca ? d.uyeler.filter((u) => u.tahta) : [];
  const izleSecili = izlenebilir.find((u) => u.rumuz === izlenen) ?? izlenebilir[0];
  const izleKart = izleSecili && d.bulmaca ? (
    <section className="kart izle-kart" id="oda-izle" aria-label={ç('Oyunu izle')}>
      <div className="sohbet-ust">
        <h2 style={{ fontSize: 19, fontWeight: 600 }}><Ç>İzliyorsun:</Ç> {izleSecili.rumuz} <span className="izle-canli"><Ç>Canlı</Ç></span></h2>
        <span className="kucuk">%{Math.round((izleSecili.dolu / d.bosHucre) * 100)} · <Ç>{izleSecili.hata}</Ç> hata</span>
      </div>
      {izlenebilir.length > 1 && (
        <div className="izle-secim" role="tablist">
          {izlenebilir.map((u) => <button key={u.rumuz} type="button" role="tab" aria-selected={u === izleSecili} onClick={() => setIzlenen(u.rumuz)}>{u.rumuz}</button>)}
        </div>
      )}
      <IzleTahta tahta={izleSecili.tahta!} bulmaca={d.bulmaca.bulmaca} yanlis={yanlisMaskesi(d.bulmaca.bulmaca, d.bulmaca.cozum, izleSecili.tahta!)} />
      <p className="kucuk" style={{ margin: '10px 0 0' }}><Ç>Yalnızca izleyebilirsin; tahtaya dokunamazsın. Sohbette sayı ya da yer tarif edemezsin.</Ç></p>
    </section>
  ) : null;

  // Rakip bekleniyor: bağlantısı kopan oyuncu 2 dakika içinde dönebilir; dönmezse oyundan çıkmış sayılır
  const bekleyenler = d.uyeler.filter((u) => !u.ben && u.bekleniyorSn != null);
  const bekleniyorEtiket = bekleyenler.length ? (
    <span className="oda-hap bekleniyor" role="status">
      <i className="nabiz" />{ikiKisi ? 'Rakip' : bekleyenler[0].rumuz} <Ç>bekleniyor ·</Ç> {dakikaSn(bekleyenler[0].bekleniyorSn!)}{bekleyenler.length > 1 ? ` (+${bekleyenler.length - 1})` : ''}
    </span>
  ) : null;
  const sohbetDugme = d.uyeyim ? (
    <span className="sohbet-capa">
      {sohbetKapali ? (
        <button type="button" className="oda-hap sohbet-ac kapali" onClick={sohbetiAc} title={ç('Dokununca sohbet yeniden açılır')}>
          <span aria-hidden="true">🔕</span><span className="sohbet-yazi"><Ç>Sohbet kapalı</Ç></span>
        </button>
      ) : (
        <button type="button" className="oda-hap sohbet-ac" title="Sohbet" aria-expanded={sohbetAcik} onClick={() => { setSohbetAcik((x) => !x); setBalon(null); }}>
          <Simge ad="sohbet" boyut={19} /><span className="sohbet-yazi"><Ç>Sohbet</Ç></span>{sohbetiKapatanlar.length > 0 && <span className="sohbet-rakip-kapali" title={kapaliNotu} aria-label={kapaliNotu}>🔕</span>}{okunmamis > 0 && <b className="okunmamis" aria-label={ç('{0} yeni mesaj', okunmamis)}><Ç>{okunmamis}</Ç></b>}
        </button>
      )}
    </span>
  ) : null;
  const balonGoster = balon && !sohbetAcik ? (
    <div key={balon.id} className="sohbet-balon" role="status">
      <button type="button" className="sohbet-balon-ac" onClick={() => { setSohbetAcik(true); setBalon(null); }} aria-label={ç('{0}: {1}. Sohbeti aç', balon.rumuz, balon.metin)}>
        <b>{balon.rumuz}</b> <Ç>{balon.metin}</Ç>
      </button>
      <button type="button" className="sohbet-balon-kapat" onClick={() => setBalon(null)} aria-label={ç('Bildirimi kapat')}>✕</button>
    </div>
  ) : null;

  // Oyun başladı ama ben oyunda değilim (çıktım ya da dışarıdan bakıyorum): sıralama
  const sohbet = d.uyeyim ? <OdaSohbet kod={kod} mesajlar={d.mesajlar} mod={d.sohbet} yazabilir izleyici={d.izleyici} yenile={() => void yenile()} not={kapaliNotu} /> : null;

  if (basladi && (!d.uyeyim || benAyrildim)) {
    return (
      <div className="oda-alt-izgara">
      <section className="kart" aria-label={ç('Oda sıralaması')}>
        <p className="ust-baslik" style={{ fontSize: 15 }}><Ç>Oda</Ç> {kod} · <Ç>{SEVIYE[d.seviye].ad}</Ç></p>
        <h1 className="h3" style={{ fontSize: 28, margin: '4px 0 12px' }}>{ben?.kazandi ? ç('Kazandın 🏆') : ben?.yarim ? ç('Puanını aldın') : benAyrildim ? ç('Oyundan çıktın') : ç('Bu odada oyun başladı')}</h1>
        {ben?.kazandi && <p style={{ margin: '-4px 0 14px', fontSize: 17 }}>{ikiKisi ? 'Rakibin' : 'Rakiplerin'} <Ç>oyundan çıktı, galibiyetin yazıldı.</Ç></p>}
        <Ç>{madalyaKutusu}</Ç>
        {ben?.yarim && <p style={{ margin: '-4px 0 14px', fontSize: 17 }}>{ben.puan ? <><b className="sayi" style={{ color: 'var(--mavi)' }}>{ben.puan} puan</b> <Ç>genel puanına eklendi.</Ç></> : ç('Doğru doldurulmuş hücre olmadığı için puan eklenmedi.')}</p>}
        <h2 style={{ fontSize: 17, fontWeight: 600 }}><Ç>{tabloBaslik}</Ç></h2>
        <Ç>{kapanisNotu}</Ç>
        <Ç>{aramizdaSatiri}</Ç>
        <Ç>{siralama}</Ç>
        <Ç>{sonucEylem}</Ç>
        <p style={{ marginTop: 16 }}><Link href="/arkadasinla-sudoku-oyna" className="bag"><Ç>Yeni oda kur</Ç></Link></p>
      </section>
      <Ç>{izleKart}</Ç>
      <Ç>{sohbet}</Ç>
      </div>
    );
  }

  // Oyun sürerken: tahta ve rakam tuşları olduğu gibi kalır, yanlarına hiçbir şey gelmez.
  // Üstte iki satırlık maç başlığı (oda, ortak süre, sohbet, ses, çık / aranızdaki skor, izleyenler, tepkiler),
  // bitirince sonuç kartı tahtanın üstünde; altta canlı sıralama ve bu maçın hedefleri.
  if (basladi && d.uyeyim && d.bulmaca) {
    const ortakSn = baslangic !== null ? Math.max(0, Math.floor((simdi - baslangic) / 1000)) : 0;
    const kazananUye = d.uyeler.find((u) => u.rumuz === kazananAd);
    const sonSure = ben?.sure ?? kazananUye?.sure ?? null;
    const saat = sonucModu ? (sonSure != null ? saatSn(sonSure) : '--:--') : saatSn(ortakSn);
    const saatAlt = !sonucModu ? null : d.herkesBitti ? ç('Maç bitti') : benBittim ? ç('Bitirdin · diğerleri çözüyor') : ç('Maç bitti');
    const gelenTepkiler = d.uyeler.filter((u) => !u.ben && u.tepki);
    const tepkiSatiri = d.uyeler.length >= 2 && !d.herkesBitti;
    const izleyenSayi = d.izleme?.acik ? d.izleme.izleyen : 0;
    const ustAlt = !!(d.aramizda || izleyenSayi > 0 || tepkiSatiri);

    // Bu maçın hedefleri: madalyalar ve özel başarılar (yalnızca en az iki kişilik odada sayılır)
    const benim = d.benim;
    const galibiyetim = ben?.galibiyet ?? null;
    const siradaki = galibiyetim != null ? sonrakiMadalya(galibiyetim) : null;
    const var_ = (id: string) => !!benim?.madalyalar.includes(id);
    const hedefler = benim && ben && d.uyeler.length >= 2 && !sonucModu ? [
      siradaki && galibiyetim != null ? { id: 'galibiyet', simge: siradaki.madalya.simge, ad: `${siradaki.madalya.ad} madalya`, alt: ç('Kazanırsan {0} / {1}', galibiyetim + 1, siradaki.madalya.esik), oran: (galibiyetim + 1) / (siradaki.madalya.esik ?? 1), tamam: false } : null,
      { id: 'hatasiz', simge: '🎯', ad: ç('Hatasız galibiyet'), alt: var_('hatasiz') ? ç('Kazanılmış') : ben.hata > 0 ? ç('{0} hata yaptın, bu maçta yok', ben.hata) : ç('Hiç hata yapmadan kazan'), tamam: var_('hatasiz'), oran: null },
      { id: 'hizli', simge: '⚡', ad: ç('Hızlı galibiyet'), alt: var_('hizli') ? ç('Kazanılmış') : ortakSn >= 300 ? ç('5 dakika geçti, bu maçta yok') : ç('{0} içinde bitirip kazan', dakikaSn(300 - ortakSn)), tamam: var_('hizli'), oran: null },
      { id: 'kalabalik', simge: '👥', ad: ç('Kalabalık masa'), alt: var_('kalabalik') ? ç('Kazanılmış') : d.uyeler.length >= 4 ? ç('Birinci olursan kazanırsın') : ç('4+ kişilik odada birinci ol'), tamam: var_('kalabalik'), oran: null },
    ].filter((x): x is NonNullable<typeof x> => !!x) : [];

    // Sonuç: kazandıklarım ve ilerlemem (gerçek veriden; olmayan gösterilmez)
    const kazanimlar = benim ? [
      ...yeniMadalyalar.map((m) => ({ id: m.id, simge: m.simge, ad: m.ad, alt: ç('Yeni madalya, profiline eklendi'), vurgu: true, oran: null as number | null })),
      ...(siradaki && galibiyetim != null ? [{ id: 'ilerleme', simge: siradaki.madalya.simge, ad: `${siradaki.madalya.ad} madalyaya ${siradaki.kalan}`, alt: ç('{0} / {1} galibiyet', galibiyetim, siradaki.madalya.esik), vurgu: false, oran: galibiyetim / (siradaki.madalya.esik ?? 1) }] : []),
      ...(benim.haftaSira ? [{ id: 'hafta', simge: '🏆', ad: ç('Bu hafta {0}. sıradasın', benim.haftaSira), alt: ç('Haftanın oda şampiyonlarında'), vurgu: false, oran: null }] : []),
      ...(benim.seri > 0 ? [{ id: 'seri', simge: '🔥', ad: ç('Günlük seri {0} gün', benim.seri), alt: ç('Günün sudokusunu çözdükçe sürer'), vurgu: false, oran: null }] : []),
    ] : [];

    const sonucBuyuk = d.herkesBitti ? (kazananAd ? (kazananBen ? ç('Kazandın! 🏆') : ç('{0} kazandı', kazananAd)) : ç('Oyun bitti'))
      : kazananBen ? (bitenler[0]?.ben ? ç('İlk sen bitirdin 🏁') : ç('Kazandın! 🏆'))
      : benSira > 0 ? ç('{0}. bitirdin', benSira) : ç('Oyun bitti');
    const sonucKart = sonucModu ? (
      <section className="oda-sonuc2" id="oda-sonuc" aria-labelledby="oda-sonuc-bas">
        <p className="oda-sonuc2-ust"><b><Ç>Sonuç</Ç></b> <span>· {d.herkesBitti ? ç('Herkes bitirdi') : ç('Diğerleri hâlâ çözüyor, sıralama canlı')}</span></p>
        <div className="oda-sonuc2-bas">
          <h2 id="oda-sonuc-bas"><Ç>{sonucBuyuk}</Ç></h2>
          {ben?.sure != null && <span className="kucuk">{sureMetni(ben.sure)} · {ben.puan} <Ç>puan ·</Ç> {ben.hata ? `${ben.hata} hata` : ç('hatasız')}</span>}
        </div>
        <ol className="oda-podyum">
          {d.uyeler.map((u, k) => (
            <li key={u.rumuz} className={`${u.ben ? 'ben' : ''}${k === 0 && (u.sure != null || u.kazandi) ? ' bir' : ''}`} style={{ opacity: u.ayrildi ? 0.6 : 1 }}>
              {u.ben ? <span className="oda-sira-foto"><Avatar rumuz={u.rumuz} renk="#0066D6" tur={amblemTuru(u.unvan, u.rozet)} boyut={44} /></span>
                : <button type="button" className="kisi-foto oda-sira-foto" onClick={() => kisiAc(u.rumuz)} aria-label={ç('{0}: profil ve seçenekler', u.rumuz)}><Avatar rumuz={u.rumuz} renk="#1D1D1F" tur={amblemTuru(u.unvan, u.rozet)} boyut={44} /></button>}
              <span className="oda-podyum-m" aria-hidden="true">{(u.sure != null || u.kazandi) && k < 3 ? MADALYA_SIRA[k] : `${k + 1}.`}</span>
              <span className="oda-podyum-ad">
                <b><span className="oda-genis">{(u.sure != null || u.kazandi) && k < 3 ? `${MADALYA_SIRA[k]} ` : `${k + 1}. `}</span>{u.rumuz}{u.ben ? <span className="oda-genis"> <Ç>(sen)</Ç></span> : ''}</b>
                <span className="kucuk sayi">
                  {u.sure != null ? `${sureMetni(u.sure)} · ${u.puan} p` : u.kazandi ? ç('kazandı') : u.yarim ? ç('{0} p · bitirmeden', u.puan) : u.ayrildi ? ç('oyundan çıktı') : d.herkesBitti ? 'bitirmedi' : ç('çözüyor · %{0}', yuzde(u))}
                </span>
              </span>
              {d.izleyici && u.tahta && <button type="button" className="izle-dugme" onClick={() => izleAc(u.rumuz)}><Ç>İzle</Ç></button>}
            </li>
          ))}
        </ol>
        {d.aramizda && <p className="oda-sonuc-aramizda"><Ç>{d.aramizda.rakipRumuz}</Ç> <Ç>ile aranızda</Ç> <b className="sayi"><Ç>{d.aramizda.ben}</Ç> – <Ç>{d.aramizda.rakip}</Ç></b></p>}
        {kazanimlar.length > 0 && (
          <>
            <h3 className="oda-sonuc2-alt">{yeniMadalyalar.length ? <><span className="oda-genis"><Ç>Bu maçta k</Ç></span><span className="oda-dar">K</span><Ç>azandıkların</Ç></> : ç('İlerlemen')}</h3>
            <ul className="oda-kazanim">
              {kazanimlar.map((x) => (
                <li key={x.id} className={x.vurgu ? 'vurgu' : ''}>
                  <b><span aria-hidden="true"><Ç>{x.simge}</Ç></span> <Ç>{x.ad}</Ç></b>
                  {x.oran != null && <span className="oda-hedef-cubuk" aria-hidden="true"><i style={{ width: `${Math.min(100, Math.round(x.oran * 100))}%` }} /></span>}
                  <span className="kucuk"><Ç>{x.alt}</Ç></span>
                </li>
              ))}
            </ul>
          </>
        )}
        <Ç>{sonucEylem}</Ç>
        <MisafirUyarisi acik={benBittim} gecikme={1500} />
        <p className="oda-sonuc2-bag">
          <Link href="/arkadasinla-sudoku-oyna" className="oda-bag"><Ç>Yeni oda kur</Ç></Link>
          <Link href="/arkadasinla-sudoku-oyna#mucadele-b" className="oda-bag oda-genis"><Ç>Haftalık sıralamayı gör</Ç></Link>
          {!sohbetKapali && <button type="button" className="oda-sonuc2-sohbet" onClick={sohbetiKapat}><Ç>Sohbeti kapat</Ç></button>}
        </p>
      </section>
    ) : null;
    return (
      <div className={sonucModu ? 'oda-sonuclu' : undefined}>
        <header className="oda-mac">
          <div className="oda-serit">
            <div className="oda-mac-kod">
              <span className="oda-mac-etiket"><Ç>Oda</Ç></span>
              <b className="sayi">{kod}</b>
              <span className="kucuk"><Ç>{SEVIYE[d.seviye].ad}</Ç> · <Ç>{d.uyeler.length}</Ç> <Ç>kişi</Ç></span>
            </div>
            <div className="oda-mac-sure" aria-label={sonucModu ? ç('Süre {0}', saat) : ç('Ortak süre {0}', saat)}>
              <b className="sayi">{saat}</b>
              <span className="kucuk">{saatAlt ?? <><i className="canli-nokta" aria-hidden="true" /> <Ç>Canlı</Ç><span className="oda-genis"> <Ç>· ortak süre</Ç></span></>}</span>
            </div>
            <Ç>{bekleniyorEtiket}</Ç>
            <span className="oda-serit-ara" />
            {sohbetDugme && <span className="oda-sohbet-yer"><Ç>{sohbetDugme}</Ç><Ç>{balonGoster}</Ç><Ç>{sohbetPencere}</Ç></span>}
            <button type="button" className="oda-hap oda-ses" aria-pressed={ses} aria-label={ses ? ç('Sesi kapat') : ç('Sesi aç')} title={ses ? ç('Ses açık') : ç('Ses kapalı')} onClick={() => { const y = !ses; setSes(y); sesAyarla(y); if (y) bip(660, 0.1); }}><Simge ad={ses ? 'ses' : 'sessiz'} /></button>
            {benOynuyorum ? (
              <button type="button" className="oda-cik" onClick={() => { setSohbetAcik(false); setBalon(null); window.dispatchEvent(new Event('oda-cik-sor')); }} aria-label={ç('Oyundan çık')}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
                <span className="oda-cik-yazi"><Ç>Oyundan çık</Ç></span>
              </button>
            ) : (
              <Link href="/arkadasinla-sudoku-oyna" className="oda-cik" aria-label={ç('Odadan çık')}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
                <span className="oda-cik-yazi"><Ç>Odadan çık</Ç></span>
              </Link>
            )}
          </div>
          {ustAlt && (
            <div className="oda-mac-alt">
              {d.aramizda && <span className="oda-mac-skor"><Ç>{d.aramizda.rakipRumuz}</Ç> ile<span className="oda-genis"> <Ç>aranızda</Ç></span> <b className="sayi"><Ç>{d.aramizda.ben}</Ç> – <Ç>{d.aramizda.rakip}</Ç></b></span>}
              {d.aramizda && izleyenSayi > 0 && <span className="oda-mac-ayrac" aria-hidden="true">|</span>}
              {izleyenSayi > 0 && <span className="oda-mac-izleyen" role="status"><Simge ad="goz" boyut={17} /><span><b className="sayi"><Ç>{izleyenSayi}</Ç></b> izliyor</span></span>}
              <span className="oda-serit-ara" />
              {tepkiSatiri && (
                <span className="oda-mac-tepki" aria-label={ç('Tepki gönder')}>
                  {gelenTepkiler.map((u) => <span key={u.rumuz + u.tepki} className="oda-gelen-tepki" role="status">{u.rumuz} <Ç>{u.tepki}</Ç></span>)}
                  <span className="oda-tepki-yazi"><Ç>Tepki</Ç></span>
                  {OYUN_TEPKI.map((e) => <button key={e} type="button" onClick={() => void tepki(e)} aria-label={ç('{0} gönder', e)}><Ç>{e}</Ç></button>)}
                </span>
              )}
            </div>
          )}
        </header>
        {bildiri && <div key={bildiri.id} className="oda-toast oda-bildiri" role="status"><Ç>{bildiri.metin}</Ç></div>}
        <Ç>{sonucKart}</Ç>
        <Oyun key={`oda:${kod}`} kimlik={`oda:${kod}`} baslik={`Oda ${kod}`} seviye={d.seviye} bulmaca={d.bulmaca.bulmaca} cozum={d.bulmaca.cozum} oda={odaProp} />
        {izleKart && <div className="oda-alt-oyun"><Ç>{izleKart}</Ç></div>}
        {!sonucModu && (
          <section className="oda-sira2" aria-labelledby="oda-siralama">
            <div className="oda-blok-bas">
              <h2 id="oda-siralama"><Ç>{tabloBaslik}</Ç></h2>
              {d.uyeler.length > 1 && <span className="kucuk"><Ç>Bir oyuncuya dokununca profili açılır</Ç></span>}
            </div>
            <Ç>{madalyaKutusu}</Ç>
            <Ç>{siralama}</Ç>
          </section>
        )}
        {hedefler.length > 0 && (
          <section className="oda-hedef" aria-labelledby="oda-hedef-bas">
            <h2 id="oda-hedef-bas"><Ç>Bu maçın hedefleri</Ç></h2>
            <ul>
              {hedefler.map((h) => (
                <li key={h.id} className={h.tamam ? 'tamam' : ''}>
                  <span className="oda-hedef-ik" aria-hidden="true"><Ç>{h.simge}</Ç></span>
                  <span className="oda-hedef-govde">
                    <b><Ç>{h.ad}</Ç></b>
                    <span className="kucuk">{h.tamam ? '✓ ' : ''}<Ç>{h.alt}</Ç></span>
                    {h.oran != null && <span className="oda-hedef-cubuk" aria-hidden="true"><i style={{ width: `${Math.min(100, Math.round(h.oran * 100))}%` }} /></span>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  // Rakip arayan masa: kurucu tek başına bekliyor
  if (d.eslesme && !d.baslangic && d.uyeyim && d.uyeler.length < 2) {
    const kalan = d.masaKalanSn === null ? null : Math.max(0, d.masaKalanSn - Math.floor((simdi - new Date(d.simdi).getTime() + fark) / 1000));
    if (kalan === 0) {
      return (
        <div className="kart arama" role="status">
          <h1 className="h2"><Ç>Masan kapandı</Ç></h1>
          <p className="alt-metin" style={{ maxWidth: 480 }}><Ç>10 dakika içinde kimse oturmadı. Yeniden rakip arayabilirsin.</Ç></p>
          <div className="dugmeler" style={{ justifyContent: 'center' }}>
            <Link href="/arkadasinla-sudoku-oyna" className="dugme"><Ç>Yeniden rakip bul</Ç></Link>
          </div>
        </div>
      );
    }
    return (
      <div className="kart arama" role="status" aria-live="polite">
        <div className="arama-halka" aria-hidden="true" />
        <p className="ust-baslik" style={{ fontSize: 15 }}><Ç>{SEVIYE[d.seviye].ad}</Ç> <Ç>· bire bir</Ç></p>
        <h1 className="h2"><Ç>Masan açık, rakip bekleniyor</Ç></h1>
        <p className="alt-metin" style={{ maxWidth: 480 }}><Ç>Masan “Rakip arayan masalar” listesinde görünüyor. Biri oturunca yarış kendiliğinden başlar, sesli haber veririz.</Ç></p>
        {kalan !== null && <p className="sayi arama-sure">{Math.floor(kalan / 60)}:{String(kalan % 60).padStart(2, '0')}<small> <Ç>sonra masa kapanır</Ç></small></p>}
        <div className="dugmeler" style={{ justifyContent: 'center' }}>
          <button type="button" className="dugme dugme-gri" onClick={() => void kapat()} disabled={kapaniyor}>{kapaniyor ? ç('Kapatılıyor…') : ç('Masayı kapat')}</button>
        </div>
        <div className="arama-davet">
          <p className="kucuk"><Ç>Beklemek istemezsen arkadaşını çağır:</Ç></p>
          <Ç>{paylasDugmeleri}</Ç>
        </div>
        <ArkadasiniEkle kod={kod} />
        {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}><Ç>{hata}</Ç></p>}
      </div>
    );
  }

  // Bekleme salonu
  const sahip = d.uyeler.find((u) => u.sahip)?.rumuz ?? ç('Arkadaşın');
  const geriSayim = kalanSn !== null && kalanSn > 0;
  const dolu = d.uyeler.length >= d.kapasite;
  const baslik = geriSayim ? ç('Başlıyor…') : !d.uyeyim ? (d.eslesme ? ç('{0} rakip arıyor.', sahip) : ç('{0} seni sudokuya çağırıyor.', sahip)) : d.sahipBen ? ç('Odan hazır.') : ç('Odadasın.');
  const alt = geriSayim ? ç('Tahta birazdan açılacak. Hazır ol.')
    : !d.uyeyim ? (d.eslesme ? ç('{0} seviyede bire bir. Masaya oturunca yarış hemen başlar.', SEVIYE[d.seviye].ad) : ç('{0} seviyede, {1} kişilik bir oda. Katıl, kurucu başlatınca herkese aynı bulmaca açılır.', SEVIYE[d.seviye].ad, d.kapasite))
    : d.sahipBen ? ç('Bağlantıyı arkadaşlarına gönder. Gelen olunca sesli haber veririz. Herkes gelince Başlat’a bas.')
    : ç('{0} başlatınca bulmaca herkese aynı anda açılacak.', sahip);
  const bos = Math.max(0, d.kapasite - d.uyeler.length);
  const masadakiler = [...d.uyeler].sort((x, y) => Number(y.sahip) - Number(x.sahip));
  const sonMesaj = [...d.mesajlar].reverse().find((m) => !m.ben) ?? d.mesajlar.at(-1);
  const baslik2 = geriSayim ? ç('Başlıyor…') : !d.uyeyim ? baslik : ç('Maç masası kuruldu.');
  const izlemeAlt = !d.izleme ? '' : !d.izleme.ayar ? (d.sahipBen ? ç('Kapalıysa yalnızca oyuncular görür') : ç('Odayı kuran izlemeyi açmadı'))
    : d.izleme.acik ? ç('Biri istemezse maç kimseye gösterilmez') : ç('Biri izlenmek istemedi, maç kimseye gösterilmez');
  const anahtar = (acik: boolean, etiket: string, degis: () => void) => (
    <button type="button" role="switch" aria-checked={acik} aria-label={etiket} className="oda-anahtar" onClick={degis}><i /></button>
  );
  const koltukAlt = (u: Uye) => {
    const satirlar: ReactNode[] = [];
    if (u.galibiyet != null) satirlar.push(<span key="g"><Ç>{u.galibiyet}</Ç> <Ç>oda galibiyeti</Ç></span>);
    if (u.ben && d.benim?.seri) satirlar.push(<span key="s" className="oda-alev">🔥 {d.benim.seri} <Ç>günlük seri</Ç></span>);
    else if (!u.ben && d.aramizda && d.aramizda.rakipRumuz === u.rumuz) satirlar.push(<span key="a"><Ç>Aranızda</Ç> <b className="sayi"><Ç>{d.aramizda.ben}</Ç> – <Ç>{d.aramizda.rakip}</Ç></b></span>);
    return satirlar;
  };
  const telAlt = (u: Uye) => {
    const p: ReactNode[] = [];
    if (u.sahip) p.push(ç('Oda sahibi'));
    if (u.ben && d.benim?.seri) p.push(<span key="s" className="oda-alev">🔥 {d.benim.seri} <Ç>gün</Ç></span>);
    if (!u.ben && d.aramizda && d.aramizda.rakipRumuz === u.rumuz) p.push(ç('Aranızda {0} – {1}', d.aramizda.ben, d.aramizda.rakip));
    if (!u.sahip) p.push(u.cevrimici ? ç('✓ Hazır') : ç('Ayrıldı'));
    return p.flatMap((x, i) => (i ? [' · ', x] : [x]));
  };

  return (
    <div className="lobi2">
      <header className="lobi2-bas">
        <div>
          <p className="ust-baslik"><Ç>Arkadaşınla oyna ·</Ç> <Ç>{SEVIYE[d.seviye].ad}</Ç></p>
          <h1>{!d.uyeyim && !geriSayim && d.eslesme && d.uyeler.some((u) => u.sahip) ? <><KisiAdi rumuz={sahip} /> <Ç>rakip arıyor.</Ç></> : baslik2}</h1>
          {(!d.uyeyim || geriSayim) && <p className="alt-metin lobi2-alt-metin"><Ç>{alt}</Ç></p>}
        </div>
        <span className="kucuk lobi2-kod"><Ç>Oda kodu</Ç> {kod} · <Ç>{d.kapasite}</Ç> <Ç>kişilik</Ç></span>
      </header>

      {geriSayim ? (
        <div className="kart lobi-sayac"><span key={kalanSn} className="sayi"><Ç>{kalanSn}</Ç></span></div>
      ) : (
        <div className="lobi2-izgara">
          <section className="lobi2-masa" aria-labelledby="oda-masa-bas">
            <div className="lobi2-masa-bas">
              <h2 id="oda-masa-bas"><Ç>Masadakiler</Ç></h2>
              <span className="kucuk sayi"><Ç>{d.uyeler.length}</Ç> / <Ç>{d.kapasite}</Ç></span>
            </div>
            <div className="lobi2-koltuklar">
              {masadakiler.map((u) => {
                const tur = amblemTuru(u.unvan, u.rozet);
                const foto = (b: number) => <Avatar rumuz={u.rumuz} renk={u.ben ? '#0066D6' : '#1D1D1F'} tur={tur} boyut={b} durum={u.cevrimici ? 'cevrimici' : undefined} />;
                const rozetTur = u.rozet ? amblemTuru(null, u.rozet) : null;
                return (
                  <div key={u.rumuz} className="lobi2-koltuk">
                    {u.ben ? <span className="lobi2-foto">{foto(64)}</span>
                      : <button type="button" className="kisi-foto lobi2-foto" onClick={() => kisiAc(u.rumuz)} aria-label={ç('{0}: profil ve seçenekler', u.rumuz)}>{foto(64)}</button>}
                    <span className="lobi2-tel-foto" aria-hidden="true">{foto(44)}</span>
                    <div className="lobi2-koltuk-govde">
                      <div className="lobi2-koltuk-ad">
                        <b>{u.ben ? u.rumuz : <KisiAdi rumuz={u.rumuz} />}</b>{u.ben && <span className="kucuk oda-genis"> <Ç>(sen)</Ç></span>}
                        <span className="oda-dar"><UnvanEtiket tur={amblemTuru(u.unvan, null)} /></span>
                      </div>
                      <div className="lobi2-rozetler oda-genis">
                        <UnvanEtiket tur={amblemTuru(u.unvan, null)} />
                        {rozetTur && <UnvanEtiket tur={rozetTur} />}
                      </div>
                      <div className="lobi2-koltuk-alt oda-genis">{koltukAlt(u)}</div>
                      <div className="lobi2-koltuk-alt oda-dar">{telAlt(u)}</div>
                    </div>
                    {u.tepki && <span key={u.tepki + u.rumuz} className="lobi-tepki" aria-label={`${u.rumuz}: ${u.tepki}`}><Ç>{u.tepki}</Ç></span>}
                    <span className={`lobi2-hazir oda-genis${u.sahip ? ' sahip' : !u.cevrimici ? ' gitti' : ''}`}>{u.sahip ? ç('Oda sahibi') : u.cevrimici ? ç('✓ Hazır') : ç('Ayrıldı')}</span>
                  </div>
                );
              })}
              {Array.from({ length: bos }, (_, k) => (
                <div key={`bos${k}`} className="lobi2-koltuk bos">
                  <span className="lobi2-tel-foto lobi2-arti" aria-hidden="true">+</span>
                  <div className="lobi2-koltuk-govde">
                    <b className="lobi2-bos-bas"><Ç>Boş koltuk</Ç></b>
                    {k === 0 && d.uyeyim
                      ? <span className="kucuk"><Ç>Arkadaşlarını odaya çağır:</Ç></span>
                      : <span className="kucuk"><Ç>Bekleniyor</Ç><span className="noktalar" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></span>}
                  </div>
                  {k === 0 && d.uyeyim && <ArkadasiniEkle kod={kod} koltuk haric={d.uyeler.map((u) => u.rumuz)} />}
                  {k === 0 && d.uyeyim && <button type="button" className="oda-dav lobi2-cagir oda-dar" onClick={() => void davetPaylas()}><Ç>Arkadaş çağır</Ç></button>}
                </div>
              ))}
            </div>
            <div className="lobi2-basla">
              {!d.uyeyim ? (
                <button type="button" className="dugme" onClick={katil}>{d.eslesme ? ç('Masaya otur') : ç('Odaya katıl')}</button>
              ) : d.sahipBen ? (
                <>
                  <button type="button" className="dugme" onClick={basla}><Ç>Maçı başlat</Ç></button>
                  <span className="kucuk">{d.uyeler.length < 2 ? ç('Tek başına da başlatabilirsin, ama arkadaşını beklemek daha eğlenceli.') : dolu ? ç('Herkes hazır, başlatabilirsin.') : ç('Herkes hazır olunca başlat. Boş koltuk beklemeden de başlayabilirsin.')}</span>
                </>
              ) : (
                <p className="lobi-bekle"><i className="nabiz" /><Ç>{sahip}</Ç> <Ç>başlatmayı bekliyor…</Ç></p>
              )}
            </div>
          </section>

          {d.uyeyim && !dolu && (
            <section className="lobi2-davet" aria-label="Davet">
              <h2><Ç>Davet kodu</Ç></h2>
              <p className="lobi2-davet-kod sayi" aria-label={ç('Oda kodu {0}', kod.split('').join(' '))}>{kod}</p>
              <p className="lobi2-davet-metin"><Ç>Kodu söyle, bağlantıyı gönder ya da QR kodu okut.</Ç></p>
              <OdaQr kod={kod} />
              <p className="lobi2-baglanti" title={ç('Davet bağlantısı')}>
                <span>{typeof window !== 'undefined' ? davetAdresi().replace(/^https?:\/\//, '') : ''}</span>
                <button type="button" className="lobi2-kopyala" onClick={() => void paylas()}><Simge ad="kopya" boyut={16} />{kopyalandi ? ç('Kopyalandı') : 'Kopyala'}</button>
              </p>
              <div className="lobi2-davet-alt">
                <button type="button" className="lobi2-kopyala oda-dar" onClick={() => void paylas()}><Simge ad="kopya" boyut={16} />{kopyalandi ? ç('Kopyalandı') : 'Kopyala'}</button>
                <button type="button" className="dugme dugme-wp" onClick={whatsapp}>WhatsApp</button>
                <button type="button" className="dugme oda-beyaz" onClick={() => void davetPaylas()} aria-label={ç('Paylaş')}><Simge ad="paylas" boyut={17} /><span className="oda-genis"><Ç>Paylaş</Ç></span></button>
              </div>
            </section>
          )}
        </div>
      )}

      {!geriSayim && d.uyeyim && (
        <div className="lobi2-izgara lobi2-alt">
          <div className={`lobi2-sohbet${lobiSohbet ? ' acik' : ''}`}>
            <button type="button" className="kart lobi2-sohbet-satir" onClick={() => setLobiSohbet(true)} aria-label={ç('Sohbeti aç')}>
              <Simge ad="sohbet" boyut={20} />
              <span>{sonMesaj ? <><b>{sonMesaj.ben ? 'Sen' : sonMesaj.rumuz}:</b> <Ç>{sonMesaj.metin}</Ç></> : ç('Sohbet · ilk selamı sen ver')}</span>
              {d.mesajlar.filter((m) => !m.ben).length > 0 && <b className="okunmamis"><Ç>{d.mesajlar.filter((m) => !m.ben).length}</Ç></b>}
            </button>
            <OdaSohbet kod={kod} mesajlar={d.mesajlar} mod={d.sohbet} yazabilir izleyici={d.izleyici} yenile={() => void yenile()} not={kapaliNotu} baslikNot={ç('Maç başlayınca düğmeye taşınır')} />
          </div>
          <section className="kart lobi2-ayarlar" aria-labelledby="oda-ayarlar-bas">
            <h2 id="oda-ayarlar-bas"><Ç>Oda ayarları</Ç></h2>
            {d.izleme && (
              <div className="lobi2-ayar">
                <span className="lobi2-ayar-metin">
                  {d.sahipBen ? ç('Maç dışarıdan izlenebilsin') : d.izleme.ayar ? (d.izleme.acik ? ç('Bu maç izlemeye açık') : ç('Bu maç izlemeye kapalı')) : ç('Dışarıdan izleme kapalı')}
                  <small className="oda-genis"><Ç>{izlemeAlt}</Ç></small>
                </span>
                {d.sahipBen && anahtar(d.izleme.ayar, ç('Maç dışarıdan izlenebilsin'), () => void izlemeDegistir(!d.izleme!.ayar))}
              </div>
            )}
            {d.izleme?.ayar && (
              <div className="lobi2-ayar lobi2-ayar-izin">
                <span className="lobi2-ayar-metin">
                  <Ç>İzlenmeye izin veriyorum</Ç>
                  <small>{d.uyeler.filter((u) => u.izlenmesin).length ? ç('İstemeyen: {0}', d.uyeler.filter((u) => u.izlenmesin).map((u) => u.rumuz).join(', ')) : ç('Herkes izin verdi')}</small>
                </span>
                {anahtar(!d.izleme.benIstemiyorum, ç('İzlenmeye izin veriyorum'), () => void izinDegistir(d.izleme!.benIstemiyorum))}
              </div>
            )}
            <div className="lobi2-ayar">
              <span className="lobi2-ayar-metin"><Ç>Ses ve titreşim</Ç></span>
              {anahtar(ses, ç('Ses ve titreşim'), () => { const y = !ses; setSes(y); sesAyarla(y); if (y) bip(660, 0.1); })}
            </div>
            {d.rumuz && (
              <div className="lobi2-ayar">
                <span className="lobi2-ayar-metin"><span><Ç>Rumuzun</Ç> <b>{d.rumuz}</b></span></span>
                <Link href="/profil" className="lobi2-ayar-bag"><Ç>Değiştir</Ç></Link>
              </div>
            )}
            {d.sahipBen && !d.eslesme && (
              <div className="lobi2-ayar oda-genis-blok">
                <span className="lobi2-ayar-metin"><span><Ç>Seviye</Ç> <b><Ç>{SEVIYE[d.seviye].ad}</Ç></b> · <b className="sayi"><Ç>{d.kapasite}</Ç></b> <Ç>kişi</Ç></span></span>
                <button type="button" className="lobi2-ayar-bag" aria-expanded={ayarAcik} onClick={() => setAyarAcik((x) => !x)}>{ayarAcik ? 'Tamam' : ç('Değiştir')}</button>
              </div>
            )}
            {d.sahipBen && !d.eslesme && ayarAcik && (
              <div className="lobi2-ayar-sec oda-genis-blok">
                <div role="radiogroup" aria-label="Seviye">
                  {SEVIYE_SIRASI.map((s) => <button key={s} type="button" role="radio" aria-checked={d.seviye === s} onClick={() => void ayarKaydet(s, d.kapasite)}><Ç>{SEVIYE[s].ad}</Ç></button>)}
                </div>
                <div role="radiogroup" aria-label={ç('Kişi sayısı')}>
                  {[2, 3, 4, 5, 6, 7, 8].map((n) => <button key={n} type="button" role="radio" aria-checked={d.kapasite === n} disabled={n < d.uyeler.length} onClick={() => void ayarKaydet(d.seviye, n)}>{n} <Ç>kişi</Ç></button>)}
                </div>
              </div>
            )}
            {d.sahipBen && d.uyeler.length < 2 && (
              <div className="lobi2-ayar oda-genis-blok">
                <button type="button" className="lobi2-ayar-kapat" onClick={() => void kapat()} disabled={kapaniyor}>{kapaniyor ? ç('Kapatılıyor…') : ç('Odayı kapat')}</button>
              </div>
            )}
          </section>
        </div>
      )}

      {gelen && <div className="oda-toast" role="status">🔔 <b><Ç>{gelen}</Ç></b> <Ç>odaya geldi</Ç></div>}
      {hata && <p role="alert" style={{ marginTop: 14, color: 'var(--kirmizi)' }}><Ç>{hata}</Ç></p>}
      {d.rumuz && !d.uyeyim && <p className="kucuk" style={{ marginTop: 24 }}>Rumuzun: <b>{d.rumuz}</b> · <Link href="/profil"><Ç>değiştir</Ç></Link></p>}
    </div>
  );
}

/** Lobide davet bağlantısının karekodu: bilgisayarda telefonla okutup odaya gelmek için (telefonda gizli) */
function OdaQr({ kod }: { kod: string }) {
  const ç = useÇ();
  const yerel = useYerel();
  const [adres, setAdres] = useState('');
  useEffect(() => { setAdres(`${location.origin}${yerel(`/arkadasinla-sudoku-oyna/${kod}`)}`); }, [kod]);
  const yolu = useMemo(() => (adres ? qrYol(adres) : null), [adres]);
  if (!yolu) return null;
  return (
    <div className="lobi-qr">
      <svg viewBox={`-2 -2 ${yolu.n + 4} ${yolu.n + 4}`} shapeRendering="crispEdges" role="img" aria-label={ç('Davet bağlantısının karekodu')}><path d={yolu.d} fill="#1D1D1F" /></svg>
      <span><Ç>Telefonla okut</Ç></span>
    </div>
  );
}

/** Oda ekranının çizgi simgeleri (taslaktaki gibi ince, yuvarlak uçlu) */
function Simge({ ad, boyut = 18 }: { ad: 'sohbet' | 'ses' | 'sessiz' | 'cik' | 'goz' | 'kopya' | 'paylas' | 'tekrar' | 'kisi'; boyut?: number }) {
  const yol: Record<typeof ad, ReactNode> = {
    sohbet: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
    ses: <><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></>,
    sessiz: <><path d="M11 5 6 9H2v6h4l5 4z" /><path d="m23 9-6 6M17 9l6 6" /></>,
    cik: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
    goz: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    kopya: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>,
    paylas: <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13" />,
    tekrar: <><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></>,
    kisi: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></>,
  };
  return <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><Ç>{yol[ad]}</Ç></svg>;
}

const SAMPIYON = new Set(['altin', 'gumus', 'bronz', 'elit', 'yildiz', 'ilk100']);
/** Unvan renkli etiket olarak (Çözücü yeşil, Usta mavi, Çaylak gri…); şampiyonluk ve özel rozetler beyaz, çerçeveli hap */
function UnvanEtiket({ tur }: { tur: AmblemTuru }) {
  const t = AMBLEMLER[tur];
  if (SAMPIYON.has(tur)) return <span className="oda-sampiyon"><Amblem tur={tur} boyut={13} /><Ç>{t.ad}</Ç></span>;
  return <span className={`oda-unvan${tur === 'caylak' ? ' acik' : ''}`} style={tur === 'caylak' ? undefined : { background: t.r[1] }}><Ç>{t.ad}</Ç></span>;
}

/** "Mert" → "Mert'i", "Ayşe" → "Ayşe'yi", "Dalga7" → "Dalga7'yi" (belirtme durumu eki) */
function belirtme(ad: string): string {
  const son = ad.slice(-1).toLocaleLowerCase('tr');
  const rakam: Record<string, string> = { '0': 'ı', '1': 'i', '2': 'yi', '3': 'ü', '4': 'ü', '5': 'i', '6': 'yı', '7': 'yi', '8': 'i', '9': 'u' };
  if (son in rakam) return `${ad}'${rakam[son]}`;
  const unluler = ad.toLocaleLowerCase('tr').match(/[aeıioöuü]/g);
  const u = unluler?.at(-1) ?? 'e';
  const ek = 'aı'.includes(u) ? 'ı' : 'ei'.includes(u) ? 'i' : 'ou'.includes(u) ? 'u' : 'ü';
  return `${ad}'${'aeıioöuü'.includes(son) ? 'y' : ''}${ek}`;
}
