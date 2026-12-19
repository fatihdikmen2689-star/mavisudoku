'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useDil } from './Dil.tsx';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Bag as Link } from './Dil.tsx';
import { useRouter } from 'next/navigation';
import { duzen, ipucuPlani, kalinParcala, type SeviyeId, type IpucuPlani, type Boyut } from '@mavisudoku/motor';
import { HATA_HAKKI, IPUCU_HAKKI, puanHesapla } from '../lib/puan.ts';
import { odulluReklamGoster } from '../lib/odullu.ts';
import { rastgeleNo } from '../lib/seviye.ts';
import { arayuz } from '../lib/dil/arayuz.ts';
import { yol } from '../lib/dil/yollar.ts';
import type { Dil } from '../lib/dil/ayar.ts';
import { sureMetni } from '../lib/tarih.ts';
import { kayitOku, kayitYaz, cozulduKaydet, istatistikOku, type OyunKaydi, type Istatistik } from '../lib/kayit.ts';
import { kaydirIsaretle, isaretliyseKaydir } from '../lib/kaydir.ts';
import { SonucSeri } from './SonucSeri.tsx';
import { hesapSerisi, type SeriOzeti } from '../lib/hesapSeri.ts';
import { HataBildirDugme } from './HataBildir.tsx';
import { MisafirUyarisi } from './MisafirUyarisi.tsx';
import { KubiKose, KubiSevinc, type KubiDurum } from './KubiKose.tsx';
import { Meyve, meyveAdi, ModSecici, useResimModu } from './Resimler.tsx';
import { kubiMetni } from '../lib/dil/kubi.ts';
import { AlbumDugme, AlbumPencere, CikartmaKutusu, useAlbum } from './Album.tsx';
import { ALBUM_ACIK, cikartmaKazan, type Kazanim } from '../lib/album.ts';
import { SEVIYE as SEVIYE_BILGI } from '../lib/seviye.ts';
import { Amblem, type AmblemTuru } from './Amblem.tsx';
import { UNVANLAR } from '../lib/unvan.ts';

export interface OyunProps {
  kimlik: string;
  baslik: string;
  seviye: SeviyeId;
  bulmaca: string;
  cozum: string;
  /** Günün sudokusu: seri sayılır */
  gunluk?: boolean;
  /** Arayüz dili (varsayılan Türkçe) */
  dil?: Dil;
  /** Arkadaş odası: sonuç odaya gider, ilerleme bildirilir. Odada bitiş penceresi açılmaz: sonucu oda ekranı tahtanın yanında gösterir */
  oda?: {
    /** Tahta her değiştiğinde (izleyenler için güncel tahta, rakip bitirince kısmi puan için) */
    ilerleme: (d: { dolu: number; hata: number; ipucu: number; tahta: string }) => void; bitti: (d: { cevap: string; hata: number; ipucu: number }) => void;
    /** "Oyundan çık" onaylanınca */
    cik: () => void;
    /** "Oyundan çık" sorusundaki açıklama (rakip bitirdiyse kısmi puan yazılır) */
    cikMetni?: string;
    /** Tahtanın üstünde gösterilecek oda penceresi (ör. "Rakip bitirdi"); açıkken tahtaya yazılamaz */
    perde?: ReactNode;
    /** "Oyundan çık" oda şeridinde duruyorsa panelde gösterilmez; şerit 'oda-cik-sor' olayıyla soruyu açar */
    cikSeritte?: boolean;
    /** Rakam tuşlarının altında açılan oda sohbeti: tahtayı ve tuşları hiç örtmez */
    yanPanel?: ReactNode;
    /** Oyunun başladığı an (cihaz saatiyle, ms). Verilirse süre herkes için bu andan sayılır ve duraklatılamaz */
    baslangic?: number;
  };
  /** Sonuç penceresi kapanınca (günün sudokusunda bitmiş tahtanın yerine yeni bulmaca açmak için) */
  sonucKapandi?: () => void;
  /** Yalnızca görünüş: rakam tuşlarının üstünde gösterilen ek (ör. ana sayfadaki Günün sudokusu bağlantısı) */
  panelUst?: ReactNode;
  /** Yalnızca görünüş: bilgisayarda seçicilerin yanındaki boşlukta gösterilen kart (telefonda gizli) */
  yanKart?: ReactNode;
}

type Hamle = { i: number; deger: number; not: number };

const rakamlar = (n: number) => Array.from({ length: n }, (_, k) => k + 1);
const bitVar = (m: number, v: number) => (m & (1 << v)) !== 0;

export function Simge({ ad }: { ad: 'geri' | 'sil' | 'not' | 'ipucu' }) {
  const ortak = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (ad === 'geri') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M7 5 3 9l4 4" /><path {...ortak} d="M3 9h9a5 5 0 0 1 0 10h-2" /></svg>;
  if (ad === 'sil') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M7 4h10v12H7l-5-6z" /><path {...ortak} d="m10 8 4 4m0-4-4 4" /></svg>;
  if (ad === 'not') return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M13.5 3.5 16.5 6.5 7 16H4v-3z" /><path {...ortak} d="m11.5 5.5 3 3" /></svg>;
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path {...ortak} d="M10 2.5a5.5 5.5 0 0 0-3 10.1V15h6v-2.4a5.5 5.5 0 0 0-3-10.1Z" /><path {...ortak} d="M8 17.5h4" /></svg>;
}

export function Oyun({ kimlik, baslik, seviye, bulmaca, cozum, gunluk = false, oda, sonucKapandi, panelUst, yanKart, dil: dilVerilen }: OyunProps) {
  const ç = useÇ();
  const baglamDili = useDil();
  const dil = dilVerilen ?? baglamDili;
  const router = useRouter();
  const t = arayuz(dil);
  const o = t.oyun;
  const SEVIYE = t.seviye;
  const n = Math.round(Math.sqrt(bulmaca.length)) as Boyut;
  const d = useMemo(() => duzen(n), [n]);
  const bas = useMemo(() => [...bulmaca].map(Number), [bulmaca]);
  const coz = useMemo(() => [...cozum].map(Number), [cozum]);
  const [ekHata, setEkHata] = useState(0);
  const [ekIpucu, setEkIpucu] = useState(0);
  const [reklamda, setReklamda] = useState(false);
  const hataHakki = HATA_HAKKI(seviye) + ekHata;
  const ipucuHakki = IPUCU_HAKKI(seviye) + ekIpucu;

  const [girilen, setGirilen] = useState<number[]>(() => new Array(n * n).fill(0));
  const [notlar, setNotlar] = useState<number[]>(() => new Array(n * n).fill(0));
  const [secili, setSecili] = useState<number>(-1);
  const [notModu, setNotModu] = useState(false);
  const [hata, setHata] = useState(0);
  const [ipucu, setIpucu] = useState(0);
  const [sure, setSure] = useState(0);
  const [duraklat, setDuraklat] = useState(false);
  const [bitti, setBitti] = useState(false);
  const [cikSor, setCikSor] = useState(false);
  const odaVar = !!oda;
  useEffect(() => {
    if (!odaVar) return;
    const ac = () => setCikSor(true);
    window.addEventListener('oda-cik-sor', ac);
    return () => window.removeEventListener('oda-cik-sor', ac);
  }, [odaVar]);
  const [hakBitti, setHakBitti] = useState(false);
  const [gecmis, setGecmis] = useState<Hamle[][]>([]);
  const [plan, setPlan] = useState<IpucuPlani | null>(null);
  const [adim, setAdim] = useState(0);
  const [yeni, setYeni] = useState<number>(-1);
  const [dalga, setDalga] = useState<Set<number>>(new Set());
  const [yuklendi, setYuklendi] = useState(false);
  const [enIyi, setEnIyi] = useState<number | null>(null);
  const diyalog = useRef<HTMLDialogElement>(null);
  const oyunKutu = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<Istatistik | null>(null);
  const [resimTercih, setResimTercih, resimDenendi] = useResimModu();
  // Kübi çıkartma albümü (yalnızca çocuk modu)
  const album = useAlbum();
  const [kazanim, setKazanim] = useState<Kazanim | null>(null);
  const [albumAcik, setAlbumAcik] = useState<{ sayfa?: number } | null>(null);
  // Tür ya da seviye seçilerek gelindiyse tahtaya kaydır (yalnızca görünüş)
  useEffect(() => { isaretliyseKaydir(oyunKutu.current); }, [kimlik]);
  const basladiBildirildi = useRef(false);
  const [sunucu, setSunucu] = useState<{ sira: number | null; toplam: number; rumuz: string; puan: number; kazanim?: { unvan: string; puan: number; yeniler: { kod: string; tur: 'unvan' | 'rozet'; ad: string; simge: string; aciklama?: string }[] } | null; seri?: SeriOzeti | null } | null>(null);
  // Arkadaşlara "oyunda" görünmek için: zil yoklaması bu işareti okur
  useEffect(() => {
    const kok = document.documentElement;
    if (yuklendi && !bitti && !hakBitti) kok.dataset.oyunda = '1'; else delete kok.dataset.oyunda;
    return () => { delete kok.dataset.oyunda; };
  }, [yuklendi, bitti, hakBitti]);
  const [kaydedildi, setKaydedildi] = useState(false);
  // Giriş yapmış oyuncuya tuşların altındaki not sonuçların hesaba kaydedildiğini söyler (yarım oyun yine bu cihazda kalır)
  const [hesapli, setHesapli] = useState(false);
  useEffect(() => { if (dil === 'tr') hesapSerisi().then((h) => setHesapli(!!h)); }, [dil]);

  /** Sıralama kaydı: oyun bittiği an gönderilir, sonuç penceresine bağlı değildir. Sunucu her bulmacada yalnızca ilk kaydı tutar. */
  const sonucGonder = useCallback((s: { cevap: string; sure: number; hata: number; ipucu: number }) => {
    // Oyun bu arada ekrandan kalkmış olabilir (yerine yeni bulmaca açıldı): işareti doğrudan kayda yaz
    const kaydedildiIsle = () => { const k = kayitOku(kimlik); if (k && !k.kaydedildi) kayitYaz(kimlik, { ...k, kaydedildi: true }); };
    fetch('/api/sonuc', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kimlik, ...s, gunler: istatistikOku().gunler }), keepalive: true })
      .then(async (x) => {
        if (x.ok) { setSunucu(await x.json()); setKaydedildi(true); kaydedildiIsle(); }
        else if (x.status < 500) { setKaydedildi(true); kaydedildiIsle(); } // geçersiz istek: tekrar denemenin anlamı yok
      }).catch(() => { /* ağ hatası: sayfa yeniden açılınca tekrar denenir */ });
  }, [kimlik]);

  // Kayıtlı oyunu yükle
  useEffect(() => {
    const k = kayitOku(kimlik);
    if (k && k.girilen.length === n * n) {
      setGirilen(k.girilen); setNotlar(k.notlar); setHata(k.hata); setIpucu(k.ipucu); setSure(k.sure); setBitti(k.bitti); setEkHata(k.ekHata ?? 0); setEkIpucu(k.ekIpucu ?? 0);
      if (!k.bitti && k.hata >= HATA_HAKKI(seviye) + (k.ekHata ?? 0)) setHakBitti(true);
      setKaydedildi(!!k.kaydedildi);
      // Bitmiş ama sonucu sunucuya ulaşmamış oyun: kaydı yeniden gönder
      if (k.bitti && !k.kaydedildi && !oda) sonucGonder({ cevap: bas.map((b, i) => b || k.girilen[i]).join(''), sure: k.sure, hata: k.hata, ipucu: k.ipucu });
    }
    const ist = istatistikOku();
    setEnIyi(ist.enIyi[seviye] ?? null);
    setSt(ist);
    setYuklendi(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kimlik, n, seviye]);

  // Kaydet
  useEffect(() => {
    if (!yuklendi) return;
    const k: OyunKaydi = { girilen, notlar, hata, ipucu, sure, bitti, seviye, baslik, tarih: Date.now(), ekHata, ekIpucu, kaydedildi };
    kayitYaz(kimlik, k);
  }, [yuklendi, kimlik, girilen, notlar, hata, ipucu, sure, bitti, seviye, baslik, ekHata, ekIpucu, kaydedildi]);

  // Oda: süre herkes için oyunun başladığı andan sayılır (sekme arkadayken de işler, duraklatılamaz)
  const odaBaslangic = oda?.baslangic;
  useEffect(() => {
    if (!yuklendi || bitti || hakBitti || odaBaslangic == null) return;
    const say = () => setSure(Math.max(0, Math.floor((Date.now() - odaBaslangic) / 1000)));
    say();
    const t = setInterval(say, 500);
    return () => clearInterval(t);
  }, [yuklendi, bitti, hakBitti, odaBaslangic]);

  // Sayaç: sekme gizliyken, duraklatılınca ya da bitince durur
  useEffect(() => {
    if (!yuklendi || bitti || duraklat || hakBitti || odaBaslangic != null) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') setSure((s) => s + 1); }, 1000);
    return () => clearInterval(t);
  }, [yuklendi, bitti, duraklat, hakBitti, odaBaslangic]);

  const deger = (i: number) => bas[i] || girilen[i];
  const dogruMu = (i: number) => bas[i] !== 0 || girilen[i] === coz[i];
  const kalan = useMemo(() => bas.reduce((t, v, i) => t + (v || girilen[i] === coz[i] ? 0 : 1), 0), [bas, girilen, coz]);
  const adet = useMemo(() => {
    const a = new Array(n + 1).fill(0);
    for (let i = 0; i < n * n; i++) { const v = bas[i] || (girilen[i] === coz[i] ? girilen[i] : 0); if (v) a[v]++; }
    return a;
  }, [bas, girilen, coz, n]);

  const bitir = useCallback((sonSure: number, cevap: string) => {
    setBitti(true);
    setPlan(null);
    if (oda) oda.bitti({ cevap, hata, ipucu });
    else sonucGonder({ cevap, sure: sonSure, hata, ipucu });
    const st = cozulduKaydet({ seviye, sure: sonSure, gunluk, kimlik, puan: puanHesapla(seviye, sonSure, hata, ipucu) });
    setEnIyi(st.enIyi[seviye] ?? null);
    setSt(st);
    if (ALBUM_ACIK && !oda && SEVIYE_BILGI[seviye]?.cocuk) setKazanim(cikartmaKazan(kimlik));
    if (!oda) setTimeout(() => diyalog.current?.showModal(), 900);
  }, [seviye, gunluk, kimlik, hata, ipucu, oda, sonucGonder, dil]);

  /** Birim tamamlanınca kısa bir dalga */
  const dalgaBaslat = (i: number, yeniGirilen: number[]) => {
    const tamam = new Set<number>();
    for (const b of [d.birimler[d.satirOf[i]], d.birimler[n + d.sutunOf[i]], d.birimler[2 * n + d.kutuOf[i]]]) {
      if (b.every((j) => (bas[j] || yeniGirilen[j]) === coz[j])) b.forEach((j) => tamam.add(j));
    }
    if (tamam.size) { setDalga(tamam); setTimeout(() => setDalga(new Set()), 800); }
  };

  const yaz = useCallback((v: number, i = secili, ipucuyla = false) => {
    if (i < 0 || bitti || duraklat || hakBitti || odaPerdeRef.current || bas[i]) return;
    if (!basladiBildirildi.current && !girilen.some(Boolean)) { basladiBildirildi.current = true; fetch('/api/olay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tur: 'basla', seviye }), keepalive: true }).catch(() => {}); }
    if (girilen[i] === coz[i]) return; // doğru rakam kilitli
    if (notModu && !ipucuyla) {
      if (girilen[i]) return;
      setGecmis((g) => [...g, [{ i, deger: girilen[i], not: notlar[i] }]]);
      setNotlar((ns) => { const k = ns.slice(); k[i] ^= 1 << v; return k; });
      return;
    }
    const hamleler: Hamle[] = [{ i, deger: girilen[i], not: notlar[i] }];
    const yeniGirilen = girilen.slice(); yeniGirilen[i] = v;
    const yeniNot = notlar.slice(); yeniNot[i] = 0;
    if (v === coz[i]) {
      // Komşulardaki bu rakamın notlarını sil
      for (const j of d.komsular[i]) if (bitVar(yeniNot[j], v)) { hamleler.push({ i: j, deger: girilen[j], not: notlar[j] }); yeniNot[j] &= ~(1 << v); }
    }
    setGecmis((g) => [...g, hamleler]);
    setGirilen(yeniGirilen);
    setNotlar(yeniNot);
    setYeni(i);
    if (v !== coz[i] && !ipucuyla) {
      const h = hata + 1;
      setHata(h);
      if (h >= hataHakki) setHakBitti(true);
    } else {
      dalgaBaslat(i, yeniGirilen);
      const kalanYeni = bas.reduce((t, b, k) => t + (b || yeniGirilen[k] === coz[k] ? 0 : 1), 0);
      if (kalanYeni === 0) bitir(sure, bas.map((b, k) => b || yeniGirilen[k]).join(''));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili, bitti, duraklat, hakBitti, bas, girilen, coz, notModu, notlar, d, hata, hataHakki, sure, bitir]);

  const sil = useCallback(() => {
    const i = secili;
    if (i < 0 || bitti || bas[i] || girilen[i] === coz[i]) return;
    if (!girilen[i] && !notlar[i]) return;
    setGecmis((g) => [...g, [{ i, deger: girilen[i], not: notlar[i] }]]);
    setGirilen((gs) => { const k = gs.slice(); k[i] = 0; return k; });
    setNotlar((ns) => { const k = ns.slice(); k[i] = 0; return k; });
  }, [secili, bitti, bas, girilen, coz, notlar]);

  const geriAl = useCallback(() => {
    if (bitti || !gecmis.length) return;
    const son = gecmis[gecmis.length - 1];
    setGirilen((gs) => { const k = gs.slice(); for (const h of [...son].reverse()) k[h.i] = h.deger; return k; });
    setNotlar((ns) => { const k = ns.slice(); for (const h of [...son].reverse()) k[h.i] = h.not; return k; });
    setGecmis((g) => g.slice(0, -1));
    setSecili(son[0].i);
  }, [bitti, gecmis]);

  const ipucuIste = useCallback(() => {
    if (bitti || duraklat || hakBitti) return;
    if (plan) { setPlan(null); return; }
    if (ipucu >= ipucuHakki) { void reklamlaIpucu(); return; }
    const p = ipucuPlani(bas, girilen, coz, d, secili, Math.random, t.ipucu);
    if (!p) return;
    setIpucu((k) => k + 1); // hak düğmeye basıldığı an düşer; Kapat ya da yenileme geri vermez
    setPlan(p); setAdim(0); setSecili(-1);
  }, [bitti, duraklat, hakBitti, plan, ipucu, ipucuHakki, bas, girilen, coz, d, secili]);

  /** Ödüllü reklam: izlenirse (ya da reklam gelmezse) +1 hak */
  const reklamIzle = async (): Promise<boolean> => {
    if (reklamda) return false;
    setReklamda(true);
    const sonuc = await odulluReklamGoster();
    setReklamda(false);
    return sonuc !== 'kapatildi';
  };
  const reklamlaIpucu = async () => {
    if (await reklamIzle()) {
      setEkIpucu((k) => k + 1);
      const p = ipucuPlani(bas, girilen, coz, d, secili, Math.random, t.ipucu);
      if (p) { setIpucu((k) => k + 1); setPlan(p); setAdim(0); setSecili(-1); }
    }
  };
  const reklamlaHata = async () => {
    if (await reklamIzle()) { setEkHata((k) => k + 1); setHakBitti(false); }
  };

  const ipucuIlerle = () => {
    if (!plan) return;
    if (adim < plan.adimlar.length - 1) { setAdim(adim + 1); return; }
    setSecili(plan.hucre);
    const p = plan;
    setPlan(null);
    yaz(p.rakam, p.hucre, true);
  };

  // Arkadaş odası: tahta, hata ya da ipucu değişince odaya bildirilir (istemci seyreltir, son hâl her zaman gider)
  const odaIlerleme = oda?.ilerleme;
  useEffect(() => {
    if (!odaIlerleme || !yuklendi || bitti) return;
    odaIlerleme({ dolu: bas.filter((v) => !v).length - kalan, hata, ipucu, tahta: bas.map((b, i) => b || girilen[i]).join('') });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [girilen, hata, ipucu, yuklendi]);
  const odaPerdeRef = useRef(false);
  odaPerdeRef.current = !!oda?.perde && !bitti;

  // Klavye
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (odaPerdeRef.current) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); geriAl(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const v = Number(e.key);
      if (v >= 1 && v <= n) { e.preventDefault(); yaz(v); return; }
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { e.preventDefault(); sil(); return; }
      if (e.key === 'n' || e.key === 'N') { setNotModu((m) => !m); return; }
      if (e.key === 'h' || e.key === 'H') { ipucuIste(); return; }
      if (e.key === 'Escape') { setPlan(null); setSecili(-1); return; }
      const ok: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (ok[e.key]) {
        e.preventDefault();
        setSecili((s) => {
          if (s < 0) return 0;
          const r = (Math.floor(s / n) + ok[e.key][0] + n) % n, c = ((s % n) + ok[e.key][1] + n) % n;
          return r * n + c;
        });
      }
    };
    window.addEventListener('keydown', tus);
    return () => window.removeEventListener('keydown', tus);
  }, [n, yaz, sil, geriAl, ipucuIste]);

  const bastanBasla = () => {
    setGirilen(new Array(n * n).fill(0)); setNotlar(new Array(n * n).fill(0));
    setHata(0); setIpucu(0); setSure(0); setBitti(false); setHakBitti(false); setEkHata(0); setEkIpucu(0); setGecmis([]); setPlan(null); setSecili(-1);
    diyalog.current?.close();
  };
  /** "Sıradaki" ile çıkılıyorsa sonuç penceresinin kapanması sayfada yeni bulmaca açmaz (yeni sayfaya gidiliyor) */
  const sayfadanCikiyor = useRef(false);
  const yeniBulmaca = () => { sayfadanCikiyor.current = true; kaydirIsaretle(); router.push(yol(dil, { tur: 'bulmaca', no: rastgeleNo(seviye) })); };

  // Vurgular
  const sd = secili >= 0 ? deger(secili) : 0;
  const plAdim = plan?.adimlar[adim];
  const ipVurgu = new Set(plAdim?.vurgu ?? []);
  const ipEngel = new Set(plAdim?.engel ?? []);

  const sinif = (i: number) => {
    const r = d.satirOf[i], c = d.sutunOf[i];
    const k: string[] = ['hucre'];
    if ((c + 1) % d.kutuSutun === 0 && c < n - 1) k.push('sk');
    if ((r + 1) % d.kutuSatir === 0 && r < n - 1) k.push('ak');
    if (c === n - 1) k.push('sonS');
    if (r === n - 1) k.push('sonA');
    if (plan) {
      if (plAdim?.hedefGoster && i === plan.hucre) k.push('ipucu-hedef');
      if (ipEngel.has(i)) k.push('ipucu-engel'); else if (ipVurgu.has(i)) k.push('ipucu-vurgu');
    } else if (secili >= 0) {
      if (i === secili) k.push('secili');
      else if (sd && deger(i) === sd) k.push('ayni');
      else if (d.satirOf[i] === d.satirOf[secili] || d.sutunOf[i] === d.sutunOf[secili] || d.kutuOf[i] === d.kutuOf[secili]) k.push('bolge');
    }
    if (!bas[i] && girilen[i]) k.push(girilen[i] === coz[i] ? 'girilen' : 'yanlis');
    if (i === yeni) k.push('yeni');
    if (dalga.has(i)) k.push('dalga');
    return k.join(' ');
  };

  const etiket = (i: number) => {
    const v = deger(i);
    const yerAd = o.hucre(d.satirOf[i] + 1, d.sutunOf[i] + 1);
    if (!v) return `${yerAd}, ${o.bos}${notlar[i] ? `, ${o.notlar} ${rakamlar(n).filter((x) => bitVar(notlar[i], x)).join(' ')}` : ''}`;
    return `${yerAd}, ${resim ? meyveAdi(v, dil) : v}${bas[i] ? '' : dogruMu(i) ? '' : `, ${o.yanlis}`}`;
  };

  const hataMetni = `${hata} / ${hataHakki}`;
  // Canlı puan: doldurulan hücre oranında birikir, bitince tam puan
  const bosSayisi = bas.filter((v) => !v).length || 1;
  const puan = bitti ? puanHesapla(seviye, sure, hata, ipucu) : Math.round(puanHesapla(seviye, sure, hata, ipucu) * (bosSayisi - kalan) / bosSayisi);
  const notRakamlari = n === 9 ? rakamlar(9) : rakamlar(n);
  // Robot Kübi: bütün dillerde çocuk modunda (Mini 4×4 / 6×6), odalarda yok
  const kubi = !oda && SEVIYE_BILGI[seviye]?.cocuk;
  // Resim modu: yalnızca çocuk modunda, rakamlar yerine meyveler (oyun yine rakamlarla işler)
  const resim = !!kubi && resimTercih;
  const goster = (v: number, k?: string) => (resim ? <Meyve v={v} className={k} /> : v);
  const kubiDurum: KubiDurum = { n, bitti, hakBitti, duraklat, ipucuAcik: !!(plan && plAdim), hata, kalan, bosSayisi, hamle: gecmis.length + kalan, resim, tanit: !resimDenendi };
  const albumVar = ALBUM_ACIK && !!kubi;
  const albumAc = (sayfa?: number) => setAlbumAcik({ sayfa });
  const modSecici = kubi ? <div className="kubi-ekler"><ModSecici resim={resim} degistir={setResimTercih} dil={dil} parla={!resimDenendi} />{albumVar && <AlbumDugme durum={album} ac={() => albumAc()} dil={dil} />}</div> : undefined;
  const modSeciciTek = kubi ? <><ModSecici resim={resim} degistir={setResimTercih} tek dil={dil} parla={!resimDenendi} />{albumVar && <AlbumDugme durum={album} ac={() => albumAc()} tek dil={dil} />}</> : undefined;
  const kostum = albumVar ? album?.kostum : null;

  const basBilgi = (
    <div className="bilgi-satir">
      <span className="bilgi-hata"><svg className="bilgi-simge" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17s-6.5-3.9-6.5-8.6A3.6 3.6 0 0 1 10 6a3.6 3.6 0 0 1 6.5 2.4C16.5 13.1 10 17 10 17Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg><em>{o.hata}</em> <b><Ç>{hataMetni}</Ç></b></span>
      <span className="bilgi-puan"><em>{o.puan}</em> <b>{puan}</b></span>
      {bitti || oda ? (
        /* Odada süre herkes için aynıdır, duraklatılamaz */
        <span className="bilgi-sure"><em className="bilgi-seviye"><Ç>{SEVIYE[seviye].ad}</Ç> ·</em><em className="bilgi-sure-ad">{o.sure}</em> <b aria-live="off">{sureMetni(sure)}</b></span>
      ) : (
        /* Süre kutusunun tamamı duraklat düğmesi: mavi zemin, beyaz simge ve süre */
        <button type="button" className="bilgi-sure durdur-kutu" onClick={() => setDuraklat((x) => !x)} aria-label={duraklat ? o.devamEt : o.duraklat} aria-pressed={duraklat}>
          {duraklat
            ? <svg className="durdur-simge" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor" /></svg>
            : <svg className="durdur-simge" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>}
          <em className="bilgi-seviye"><Ç>{SEVIYE[seviye].ad}</Ç> ·</em><em className="bilgi-sure-ad">{o.sure}</em> <b aria-live="off">{sureMetni(sure)}</b>
        </button>
      )}
    </div>
  );

  return (
    <div className={`oyun${oda && bitti ? ' oyun-oda-bitti' : ''}`} ref={oyunKutu}>
      <div className="oyun-tahta">
        {kubi && <KubiKose durum={kubiDurum} cesit="serit" ek={modSeciciTek} dil={dil} kostum={kostum} />}
        <Ç>{basBilgi}</Ç>
        <div className={`tahta${duraklat ? ' bulanik' : ''}${resim ? ' resimli' : ''}`} data-n={n} style={{ ['--n' as string]: n }} role="grid" aria-label={`${baslik}, ${SEVIYE[seviye].ad}`}>
          {Array.from({ length: n * n }, (_, i) => (
            <button key={i} type="button" className={sinif(i)} onClick={() => { setPlan(null); setSecili(i); }} aria-label={etiket(i)} aria-pressed={i === secili} tabIndex={i === Math.max(secili, 0) ? 0 : -1}>
              {duraklat ? '' : deger(i) ? goster(deger(i)) : notlar[i] ? (
                <span className="notlar" aria-hidden="true">
                  {notRakamlari.map((x) => <span key={x} className={sd === x ? 'esles' : ''}>{bitVar(notlar[i], x) ? goster(x) : ''}</span>)}
                </span>
              ) : ''}
            </button>
          ))}
        </div>
        {duraklat && (
          <div className="perde">
            <p className="h3">{o.duraklatildi}</p>
            <p className="kucuk">{sureMetni(sure)} · <Ç>{SEVIYE[seviye].ad}</Ç></p>
            <button type="button" className="dugme" onClick={() => setDuraklat(false)}>{o.devamEt}</button>
          </div>
        )}
        {cikSor && oda && !bitti && (
          <div className="perde" role="alertdialog" aria-labelledby="cik-baslik">
            <p className="h3" id="cik-baslik">{o.cikBaslik}</p>
            <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}>{oda.cikMetni ?? o.cikMetin}</p>
            <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
              <button type="button" className="dugme" onClick={() => setCikSor(false)}>{o.oynamayaDevam}</button>
              <button type="button" className="dugme dugme-gri" onClick={oda.cik}>{o.evetCik}</button>
            </div>
          </div>
        )}
        {oda?.perde && !bitti && !cikSor && <div className="perde oda-perde"><Ç>{oda.perde}</Ç></div>}
        {hakBitti && !bitti && (
          <div className="perde" role="alertdialog" aria-labelledby="hak-baslik">
            <p className="h3" id="hak-baslik">{o.hakBitti}</p>
            <p className="orta-metin" style={{ fontSize: 17, maxWidth: 340 }}>{o.hakBittiMetin(hataHakki)}</p>
            <div className="dugmeler" style={{ justifyContent: 'center', gap: 12 }}>
              <button type="button" className="dugme" onClick={reklamlaHata} disabled={reklamda}>{reklamda ? o.reklamAciliyor : o.reklamIzle}</button>
              <button type="button" className="dugme dugme-gri" onClick={bastanBasla}>{o.bastanBasla}</button>
            </div>
          </div>
        )}
      </div>

      <div className="oyun-panel">
        {panelUst && <div className="oyun-panel-ust"><Ç>{panelUst}</Ç></div>}
        {oda ? (bitti || oda.cikSeritte ? null : <button type="button" className="dugme dugme-gri yeni-oyun" onClick={() => setCikSor(true)}>{o.oyundanCik}</button>) : gunluk
          ? <Link href={yol(dil, { tur: 'seviye', seviye })} className="dugme yeni-oyun">{o.yeniOyun}</Link>
          : <button type="button" className="dugme yeni-oyun" onClick={yeniBulmaca}>{o.yeniOyun}</button>}

        <div className="araclar">
          <button type="button" className="arac" onClick={geriAl} disabled={!gecmis.length || bitti}><span className="arac-yuvar"><Simge ad="geri" /></span>{o.geriAl}</button>
          <button type="button" className="arac" onClick={sil} disabled={bitti}><span className="arac-yuvar"><Simge ad="sil" /></span>{o.sil}</button>
          <button type="button" className="arac" aria-pressed={notModu} onClick={() => setNotModu((m) => !m)} disabled={bitti}><span className="arac-yuvar"><Simge ad="not" /><i className="rozet">{notModu ? o.acik : o.kapali}</i></span>{o.not}</button>
          <button type="button" className="arac" onClick={ipucuIste} disabled={bitti || reklamda}><span className="arac-yuvar"><Simge ad="ipucu" /><i className="rozet">{ipucu >= ipucuHakki ? '▶' : ipucuHakki - ipucu}</i></span>{o.ipucu}</button>
        </div>

        {plan && plAdim ? (
          <div className="ipucu-kutu" role="status">
            <b className="bas"><Ç>{plAdim.baslik}</Ç></b>
            <p>{kalinParcala(plAdim.metin).map((p, k) => (p.kalin ? <strong key={k}><Ç>{p.metin}</Ç></strong> : <span key={k}><Ç>{p.metin}</Ç></span>))}</p>
            <div className="dugmeler">
              <button type="button" className="dugme" onClick={ipucuIlerle}>{adim < plan.adimlar.length - 1 ? o.devam : resim ? <span className="yerlestir-resim"><Ç>{kubiMetni(dil).yerlestir}</Ç> <Meyve v={plan.rakam} /></span> : o.yerlestir(plan.rakam)}</button>
              <button type="button" className="dugme dugme-gri" onClick={() => setPlan(null)}>{o.kapat}</button>
            </div>
          </div>
        ) : (
          <div className="tuslar" data-n={n}>
            {rakamlar(n).map((v) => (
              <button key={v} type="button" className="tus" onClick={() => yaz(v)} disabled={adet[v] >= n || bitti} aria-label={`${resim ? meyveAdi(v, dil) : v}${notModu ? ` ${o.tusNot}` : ''}`}>
                {adet[v] >= n ? <span className="tus-tamam" aria-hidden="true">✓</span> : goster(v, ç('meyve tus-meyve'))}<small aria-hidden="true">{n - adet[v] > 0 ? n - adet[v] : ''}</small>
              </button>
            ))}
          </div>
        )}

        <div className="panel-alt">
          <span>{o.kalan} <b><Ç>{kalan}</Ç></b></span>
          {dil === 'tr' && <HataBildirDugme cesit="panel" />}
        </div>
        {dil === 'tr' && <HataBildirDugme cesit="satir" />}
        {kubi ? <div className="yan-kart yan-kubi"><KubiKose durum={kubiDurum} cesit="kose" ek={modSecici} dil={dil} kostum={kostum} /></div> : yanKart && <div className="yan-kart"><Ç>{yanKart}</Ç></div>}
        <p className="kucuk klavye-notu" style={{ fontSize: 12 }}>{dil === 'tr' ? (hesapli ? ç('Sonuçların hesabına, yarım oyunun bu cihaza kaydedilir.') : ç('İlerlemen bu cihazda kaydedilir.')) : o.klavye(n)}</p>
        {oda?.yanPanel && <div className="oda-yan-panel"><Ç>{oda.yanPanel}</Ç></div>}
      </div>

      {!oda && <dialog ref={diyalog} className={`diyalog${kubi ? ' diyalog-kubi' : ''}`} aria-labelledby="bitti-baslik" onClose={() => { if (!sayfadanCikiyor.current) sonucKapandi?.(); }}>
        {kubi && <KubiSevinc kostum={kostum} />}
        <p className="ust-baslik" style={{ marginBottom: 4 }}><Ç>{SEVIYE[seviye].ad}</Ç> · <Ç>{baslik}</Ç></p>
        <p id="bitti-baslik" className="h3" style={{ fontSize: 34 }}>{kubi && dil === 'tr' ? ç('Çözdün!') : o.cozdun}</p>
        <dl>
          <div><dt>{o.sure}</dt><dd>{sureMetni(sure)}</dd></div>
          <div><dt>{o.seviye}</dt><dd style={{ fontSize: 18 }}><Ç>{SEVIYE[seviye].ad}</Ç></dd></div>
          <div><dt>{o.puan}</dt><dd style={{ color: 'var(--mavi)' }}>{puan}</dd></div>
        </dl>
        {sunucu?.sira && <p style={{ margin: '-6px 0 10px', fontSize: 17 }}><b>{o.sira(sunucu.sira, sunucu.toplam)[0]}</b>{o.sira(sunucu.sira, sunucu.toplam)[1]}{dil === 'tr' ? <Link href="/sudoku-siralamasi">{sunucu.rumuz}</Link> : sunucu.rumuz}</p>}
        {albumVar && kazanim && <CikartmaKutusu kazanim={kazanim} ac={albumAc} dil={dil} />}
        {sunucu?.kazanim?.yeniler.length && dil === 'tr' ? <Kutlama yeniler={sunucu.kazanim.yeniler} /> : null}
        {dil === 'tr' && <SonucSeri st={st} gunluk={gunluk} rozetGosterildi={!!sunucu?.kazanim?.yeniler.length} hesap={sunucu?.seri} />}
        <p className="kucuk" style={{ marginBottom: 18 }}>{o.hataIpucu(hata, ipucu)}{enIyi != null ? o.enIyi(sureMetni(enIyi)) : ''}</p>
        {dil === 'tr' && <MisafirUyarisi acik={bitti && !!sunucu} />}
        <div className="dugmeler">
          <button type="button" className="dugme" autoFocus onClick={() => { yeniBulmaca(); diyalog.current?.close(); }}>{dil === 'tr' ? ç('Sıradaki: {0} ›', SEVIYE[seviye].ad) : o.yeniBulmaca}</button>
          <button type="button" className="dugme dugme-gri" onClick={() => diyalog.current?.close()}>{o.kapat}</button>
        </div>
      </dialog>}
      {albumVar && <AlbumPencere acik={!!albumAcik} sayfa={albumAcik?.sayfa} kapat={() => setAlbumAcik(null)} dil={dil} />}
    </div>
  );
}

/** Oyun sonu kutlaması: yeni unvan önce, sonra yeni rozetler. Profilde gör bağlantısı. */
function Kutlama({ yeniler }: { yeniler: { kod: string; tur: 'unvan' | 'rozet'; ad: string; simge: string; aciklama?: string }[] }) {
  const ç = useÇ();
  const unvan = yeniler.find((y) => y.tur === 'unvan');
  const rozetler = yeniler.filter((y) => y.tur === 'rozet');
  const ana = unvan ?? rozetler[0];
  const diger = rozetler.filter((r) => r !== ana);
  const digerSatir = diger.length > 0 && <span><Ç>Bir de</Ç> {diger.map((d) => `${d.simge} ${d.ad}`).join(', ')} rozeti</span>;
  if (unvan) {
    // Yeni unvan: ortada, ışıltılı amblem; kutu unvanın rengini alır
    const bilgi = UNVANLAR.find((u) => u.id === unvan.kod.slice(6));
    return (
      <div className="kutlama kutlama-unvan" role="status" style={{ ['--u' as string]: bilgi?.renk ?? '#0066D6' }}>
        <span className="kutlama-amblem" aria-hidden="true">
          <i className="kutlama-isilti" /><i className="kutlama-isilti" /><i className="kutlama-isilti" /><i className="kutlama-isilti" />
          <Amblem tur={unvan.kod.slice(6) as AmblemTuru} boyut={56} />
        </span>
        <div className="kutlama-metin">
          <small><Ç>YENİ UNVAN</Ç></small>
          <b>{ç('Artık {0}sın', unvan.ad)}</b>
          {bilgi && bilgi.esik > 0 && <span>{bilgi.esik.toLocaleString('tr-TR')} <Ç>puanı geçtin</Ç></span>}
          <Ç>{digerSatir}</Ç>
        </div>
        <Link href="/profil" className="kutlama-bag"><Ç>Profilde gör ›</Ç></Link>
      </div>
    );
  }
  return (
    <div className="kutlama" role="status">
      <span className="kutlama-simge" aria-hidden="true"><Ç>{ana.simge}</Ç></span>
      <div className="kutlama-metin">
        <small><Ç>YENİ ROZET</Ç></small>
        <b><Ç>{ana.ad}</Ç></b>
        {ana.aciklama && <span><Ç>{ana.aciklama}</Ç></span>}
        <Ç>{digerSatir}</Ç>
      </div>
      <Link href="/profil" className="kutlama-bag"><Ç>Profilde gör ›</Ç></Link>
    </div>
  );
}
