'use client';
/**
 * "Tek başına çöz" ekranı. Bulmacayı sunucudan alır; ilerleme (girilen rakamlar, notlar, süre)
 * tarayıcıda oyun numarasına göre saklanır, bitince çözüm sunucuya gönderilip doğrulanır.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Reklam } from './Reklam.tsx';
import Link from 'next/link';
import { duzen, metindenIzgara, bulmacaUret, SEVIYELER, IPUCU_HAKKI, HATA_HAKKI, EK_HAK, canliPuan, type Hamle, kayitliSureyiOnar, SURE_SURUMU } from '@mavisudoku/motor';
import type { SeviyeId } from '@mavisudoku/motor';
import { sureMetni, sayi, SEVIYE_UI } from '../lib/bicim.ts';
import type { VerilenOyun, BittiSonucu } from '../sunucu/oyun.ts';
import type { MacDurumu } from '../sunucu/mac.ts';
import { useMac } from './MacBaglantisi.tsx';
import { useOda } from './OdaBaglantisi.tsx';
import type { OdaDurumu } from '../sunucu/oda.ts';
import { Konfeti, SiralamaTablosu, KareTezahurat, seriDonumu } from './Kutlama.tsx';
import { Maskot } from './Maskot.tsx';
import { YeniOyunMenusu } from './YeniOyunMenusu.tsx';
import { MiniIzgara } from './MiniIzgara.tsx';
import { HikayePaylas } from './HikayePaylas.tsx';
import { InstagramBaglanti } from './Instagram.tsx';
import { sesCal, sesAcikMi, sesAyarla } from '../lib/ses.ts';
import { odulluAcik, odulluReklamGoster } from '../lib/odullu.ts';
import { ipucuPlani, kalinParcala, type IpucuPlani } from '@mavisudoku/motor';
import { olayGonder } from './Olcum.tsx';
import { OdaSiralamasi } from './OdaSiralamasi.tsx';
import { MacSiralamasi } from './MacSiralamasi.tsx';
const EK_HAK_SINIRI = EK_HAK;

interface Adim { i: number; deger: number; not: number }
/** hamleler: [zaman (ms), hücre, rakam] — sunucu sıralamaya almadan önce zamanlamanın insana uygunluğuna bakar */
/** ekHata/ekIpucu: ödüllü reklamla kazanılan ek haklar (bulmaca başına en fazla EK_HAK_SINIRI) */
interface Ilerleme { girilen: number[]; notlar: number[]; hata: number; ipucu: number; gecen: number; sv?: number; hamleler?: [number, number, number][]; ekHata?: number; ekIpucu?: number; bastan?: boolean; ipuclari?: number[];
  /** Açılmış ama henüz yerleştirilmemiş ipucu [hücre, reklamla mı]: yenileme ya da sayfa değişiminde kart yeniden açılır, hak mutlaka harcanır */
  ipucuBekleyen?: [number, boolean] }

const MOD_ANAHTAR = 'ms:oyun-modu';
const IPUCU_ANAHTAR = 'ms:ilk-ipucu';
const ilerlemeAnahtar = (oyunId: number) => `ms:oyun:${oyunId}`;

function oku<T>(anahtar: string): T | null {
  try { const h = localStorage.getItem(anahtar); return h ? (JSON.parse(h) as T) : null; } catch { return null; }
}
function yaz(anahtar: string, deger: unknown): void {
  try { localStorage.setItem(anahtar, JSON.stringify(deger)); } catch { /* gizli sekme */ }
}
function sil(anahtar: string): void {
  try { localStorage.removeItem(anahtar); } catch { /* yok say */ }
}
/** Sunucunun karıştırdığı çözümü açar (sunucudaki cozumKaristir ile aynı işlem) */
function cozumAc(k: string, anahtar: number): number[] {
  return [...k].map((c, i) => Number(String.fromCharCode(c.charCodeAt(0) ^ (((anahtar * 31 + i * 17) % 23) + 1))));
}

/**
 * İnternet yokken bulmacayı tarayıcıda üretir. Bu oyunlar sunucuya gitmez, sıralamaya girmez.
 * Kimlikler negatiftir ki sunucudaki oyunlarla karışmasın.
 */
function yerelOyun(seviye: SeviyeId): VerilenOyun | null {
  for (let deneme = 0; deneme < 6; deneme++) {
    const b = bulmacaUret(seviye, Math.floor(Math.random() * 2 ** 31));
    if (!b) continue;
    const oyunId = -1 - Math.floor(Math.random() * 1e9);
    const cozum = b.cozum;
    // cozumAc'ın tersi: aynı XOR anahtarıyla karıştır
    const cozumK = [...cozum].map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ (((oyunId * 31 + i * 17) % 23) + 1))).join('');
    return { oyunId, bulmacaId: 0, seviye, bulmaca: b.bulmaca, cozumK, gecenSaniye: 0, devam: false };
  }
  return null;
}

export interface OyuncuOzetiIstemci { cozulen: number; enIyi: number | null }

export function OyunEkrani({ seviye, bulmacaId, ozet, uye, mac, oda, yeniBaslat = false, devamSorulsun = false, baslikH1 = true }: { seviye: SeviyeId; bulmacaId?: number; ozet: OyuncuOzetiIstemci; uye: boolean; mac?: { id: number; rakip: string }; oda?: { kod: string; kapasite: number }; yeniBaslat?: boolean; devamSorulsun?: boolean; /** Seviye sayfasında asıl başlık (H1) seviye metnindedir */ baslikH1?: boolean }) {
  /** Yarış: arkadaşla maç ya da çok oyunculu oda (ortak başlangıç, ipucu ve duraklatma yok) */
  const yaris = !!mac || !!oda;
  const [oyun, setOyun] = useState<VerilenOyun | null>(null);
  const [hataMesaji, setHataMesaji] = useState<string | null>(null);
  const [ilerleme, setIlerleme] = useState<Ilerleme | null>(null);
  const [secili, setSecili] = useState(-1);
  const [notModu, setNotModu] = useState(false);
  const [duraklat, setDuraklat] = useState(false);
  /** Yarım kalan oyuna dönüldüğünde sorulur: kaldığı yerden mi, yeni bulmaca mı */
  const [devamSor, setDevamSor] = useState<{ bulmacaId: number; dolu: number; sure: number } | null>(null);
  const [oyunModu, setOyunModu] = useState(false);
  const [ipucuAdimi, setIpucuAdimi] = useState(0);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [sonuc, setSonuc] = useState<BittiSonucu | null>(null);
  const [oyuncuAdi, setOyuncuAdi] = useState('');
  const gecmis = useRef<Adim[]>([]);
  /** Tamamlanan satır/sütun/kutu üzerinden geçen dalga (her seferinde A/B değişir ki animasyon yeniden başlasın) */
  const [dalga, setDalga] = useState<{ gecikme: Map<number, number>; sayac: number } | null>(null);
  const [tamamEtiket, setTamamEtiket] = useState<{ metin: string; anahtar: number } | null>(null);
  const sonGiris = useRef<number>(-1);

  const yukle = useCallback(async (yeni: boolean, sorulsun = false) => {
    setHataMesaji(null);
    setDevamSor(null);
    setSonuc(null);
    setOyun(null);
    gecmis.current = [];
    const yerelBaslat = () => {
      const v = yerelOyun(seviye);
      if (!v) { setHataMesaji('İnternet bağlantısı yok ve bulmaca üretilemedi. Bağlanınca tekrar dene.'); return; }
      const n = v.bulmaca.length;
      setIlerleme({ girilen: new Array(n).fill(0), notlar: new Array(n).fill(0), hata: 0, ipucu: 0, gecen: 0, sv: SURE_SURUMU });
      setOyun(v);
      setSecili(metindenIzgara(v.bulmaca).findIndex((x) => !x));
      setDuraklat(false); setNotModu(false);
    };
    if (!yaris && typeof navigator !== 'undefined' && navigator.onLine === false) { yerelBaslat(); return; }
    try {
      const r = await fetch('/api/oyna', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seviye, bulmacaId: yeni ? undefined : bulmacaId, yeni }),
      });
      const veri = await r.json();
      if (!r.ok) { setHataMesaji(veri.hata ?? 'Bulmaca yüklenemedi.'); return; }
      const v: VerilenOyun = veri.oyun;
      const n = v.bulmaca.length;
      const kayitliHam = oku<Ilerleme>(ilerlemeAnahtar(v.oyunId));
      // Eski sayaç hatasıyla 60:00'a dayanmış kayıtlı süre hamlelerden yeniden hesaplanır
      const kayitli = kayitliHam ? { ...kayitliHam, gecen: kayitliSureyiOnar(kayitliHam.gecen, kayitliHam.hamleler, kayitliHam.sv), sv: SURE_SURUMU } : kayitliHam;
      // Kayıtlı oyuna dönüşte hız saati sıfırlanır (aradaki süre puanı düşürmesin).
      // Cihazda kayıt yoksa sayaç 0'dan başlar: sunucudaki açılış zamanı oynanan süreyi göstermez (eskiden 60:00'a dayanıyordu)
      setIlerleme(kayitli && kayitli.girilen.length === n ? (kayitli.hamleler?.length ? { ...kayitli, hamleler: [...kayitli.hamleler, [Date.now(), -2, 0]] } : kayitli)
        : { girilen: new Array(n).fill(0), notlar: new Array(n).fill(0), hata: 0, ipucu: 0, gecen: 0, sv: SURE_SURUMU });
      setOyun(v);
      setOyuncuAdi(veri.oyuncu?.ad ?? '');
      const b = metindenIzgara(v.bulmaca);
      setSecili(b.findIndex((x) => !x));
      setDuraklat(false);
      setNotModu(false);
      if (yeni) window.history.replaceState(null, '', `/oyna/${seviye}`);
      // Yarım kalan oyun: oyuncuya sor (süre o sırada durur)
      const dolu = kayitli?.girilen.filter((x) => x > 0).length ?? 0;
      const sure = kayitli?.gecen ?? 0;
      // Yalnızca "Yeni oyun" menüsünden gelindiyse sorulur; seviye sekmeleri yarım oyunu doğrudan açar
      if (sorulsun && !yeni && !yaris && v.devam && (dolu > 0 || sure >= 20)) { setDevamSor({ bulmacaId: v.bulmacaId, dolu, sure }); setDuraklat(true); }
      if (sorulsun) window.history.replaceState(null, '', `/oyna/${seviye}`);
    } catch {
      // Sunucuya ulaşılamadı: maç dışında beklemeden çevrimdışı bulmacayla devam
      if (!yaris) yerelBaslat();
      else setHataMesaji('Bağlantı sorunu. İnternetini kontrol edip tekrar dene.');
    }
  }, [seviye, bulmacaId, yaris]);

  /** Yeni bulmaca gerçek bir sayfa açılışıyla gelir: her bulmaca yeni içerikli ayrı bir sayfa görüntülemesidir
   *  (reklamlar kurallara uygun biçimde yenilenir, "Bu seviyede sen" istatistiği de tazelenir).
   *  Maçta ve çevrimdışıyken sayfa içinde yüklenir. */
  const yeniBulmaca = useCallback(() => {
    if (yaris || (typeof navigator !== 'undefined' && navigator.onLine === false)) { void yukle(true); return; }
    window.location.assign(`/oyna/${seviye}?yeni=1`);
  }, [yaris, seviye, yukle]);
  useEffect(() => {
    if (oku<boolean>(MOD_ANAHTAR)) setOyunModu(true);
    if (!oku<boolean>(IPUCU_ANAHTAR)) setIpucuAdimi(1);
    void yukle(yeniBaslat, devamSorulsun); // "Yeni oyun" menüsünden başka seviyeye gelindiyse yarım oyun için sorulur
  }, [yukle]);

  const bulmaca = useMemo(() => (oyun ? metindenIzgara(oyun.bulmaca) : []), [oyun]);
  const cozum = useMemo(() => (oyun ? cozumAc(oyun.cozumK, oyun.oyunId) : []), [oyun]);
  const d = useMemo(() => duzen((oyun ? Math.round(Math.sqrt(oyun.bulmaca.length)) : 9) as 4 | 6 | 9), [oyun]);
  const bitti = !!sonuc;
  // Haklar seviyeye göre (motor: IPUCU_HAKKI, HATA_HAKKI). Hata sınırı ve reklamla ek hak yalnızca ödüllü reklam
  // açıkken geçerli; Mini seviyelerde (çocuklar, reklamsız) hata sınırsız, maçta sınır yok.
  const sinirli = odulluAcik() && !yaris && seviye !== 'mini4' && seviye !== 'mini6';
  const hataHakki = sinirli ? HATA_HAKKI[seviye] : null;
  const hataSiniri = (hataHakki ?? 0) + (ilerleme?.ekHata ?? 0);
  const ipucuSiniri = IPUCU_HAKKI[seviye] + (sinirli ? ilerleme?.ekIpucu ?? 0 : 0);
  const hakBitti = hataHakki !== null && !!ilerleme && ilerleme.hata > hataSiniri && !bitti;
  const [reklamMesaj, setReklamMesaj] = useState<string | null>(null);
  const [reklamda, setReklamda] = useState(false);
  const [ipucuOnay, setIpucuOnay] = useState(false);
  const [ipucuAkis, setIpucuAkis] = useState<{ plan: IpucuPlani; adim: number; ekle: boolean } | null>(null);
  // Onay ya da "hak bitti" kutusu açılınca tahta görünür olsun (sabit çubuğun altında kalmasın)
  useEffect(() => {
    if (ipucuOnay || hakBitti) document.querySelector('.tahta-alani')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [ipucuOnay, hakBitti]);
  /** Çözüm dalgası tahtada oynasın diye sonuç paneli kısa bir gecikmeyle görünür (hareketi azalt açıksa hemen) */
  const [sonucGoster, setSonucGoster] = useState(false);
  useEffect(() => {
    if (!sonuc) { setSonucGoster(false); return; }
    const hemen = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setSonucGoster(true), hemen ? 0 : sonuc.bulmacaId ? 2700 : 950);
    return () => clearTimeout(t);
  }, [sonuc]);
  const panel = sonuc && sonucGoster ? sonuc : null;
  // Puan dökümü: bulmaca bitti, sonuç paneli açılmadan önce hücrelerde kazanılan puanlar görünür
  const dokum = !!sonuc && !sonucGoster && !!sonuc.bulmacaId;
  useEffect(() => { if (!tamamEtiket) return; const t = setTimeout(() => setTamamEtiket(null), 1600); return () => clearTimeout(t); }, [tamamEtiket]);
  const dogruSayisi = ilerleme ? bulmaca.filter((v, i) => !v && ilerleme.girilen[i] === cozum[i]).length : 0;
  const [canliHam, setCanliHam] = useState(0); // odadaki canlı puan bildirimi için (puan aşağıda hesaplanır)
  const macB = useMac(mac?.id, dogruSayisi, ilerleme?.hata ?? 0);
  const odaB = useOda(oda?.kod, dogruSayisi, ilerleme?.hata ?? 0, canliHam);
  const yarisB = oda ? odaB : macB;
  /** "Oyundan çık" onayı (yalnızca maç ve odada) */
  const [cikOnay, setCikOnay] = useState(false);
  const [cikiliyor, setCikiliyor] = useState(false);
  const oyundanCik = async () => {
    setCikiliyor(true);
    try {
      if (mac) await fetch(`/api/mac/${mac.id}/cik`, { method: 'POST' });
      else if (oda) await fetch(`/api/oda/${oda.kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'kapat' }) });
    } catch { /* bağlantı yoksa da sayfadan çıkılır */ }
    window.location.assign('/arkadas');
  };
  /** Maç modunda geri sayım bitene kadar tahta kapalı */
  const bekliyor = yaris && !yarisB.basladi;

  // İlerlemeyi kaydet
  useEffect(() => { if (oyun && ilerleme && !bitti) yaz(ilerlemeAnahtar(oyun.oyunId), ilerleme); }, [oyun, ilerleme, bitti]);
  // Oyun modu: sayfa kararır, yalnızca oyunla ilgili kısımlar kalır
  useEffect(() => {
    const kok = document.documentElement;
    kok.classList.toggle('oyun-modu', oyunModu);
    yaz(MOD_ANAHTAR, oyunModu);
    // Koyu renkler yalnızca oyun modunda; cihaz karanlık moddayken de oyun beyaz kalır
    kok.classList.toggle('koyu', oyunModu);
    return () => { kok.classList.remove('oyun-modu', 'koyu'); };
  }, [oyunModu]);

  // Hız puanı duraklatılan/görünmeyen süreyi saymasın: oyuna dönüşte hamle kaydına "saat sıfırla" işareti (-2) düşülür
  const saatSifirla = useCallback(() => {
    setIlerleme((p) => (p && (p.hamleler?.length ?? 0) > 0 ? { ...p, hamleler: [...(p.hamleler ?? []), [Date.now(), -2, 0]] } : p));
  }, []);
  const oncekiDuraklat = useRef(duraklat);
  useEffect(() => { if (oncekiDuraklat.current && !duraklat) saatSifirla(); oncekiDuraklat.current = duraklat; }, [duraklat, saatSifirla]);
  useEffect(() => {
    const gor = () => { if (!document.hidden) saatSifirla(); };
    document.addEventListener('visibilitychange', gor);
    return () => document.removeEventListener('visibilitychange', gor);
  }, [saatSifirla]);
  // Süre: duraklatınca ve sekme gizlenince durur
  useEffect(() => {
    if (!oyun || bitti || duraklat || yaris || hakBitti) return;
    const t = setInterval(() => {
      if (!document.hidden) setIlerleme((p) => (p ? { ...p, gecen: p.gecen + 1 } : p));
    }, 1000);
    return () => clearInterval(t);
  }, [oyun, bitti, duraklat, yaris, hakBitti]);
  // Maçta süre, iki oyuncu için aynı olan başlangıç anından hesaplanır ve sekme gizlense de işler
  const baslangicYerel = yarisB.baslangicYerel;
  useEffect(() => {
    if (!yaris || !oyun || bitti || baslangicYerel === null) return;
    const ayarla = () => setIlerleme((p) => (p ? { ...p, gecen: Math.max(0, Math.floor((Date.now() - baslangicYerel) / 1000)) } : p));
    ayarla();
    const t = setInterval(ayarla, 500);
    return () => clearInterval(t);
  }, [yaris, oyun, bitti, baslangicYerel]);

  const deger = (p: Ilerleme, i: number) => bulmaca[i] || p.girilen[i];

  const bitir = useCallback(async (p: Ilerleme) => {
    if (!oyun) return;
    if (oyun.oyunId < 0) {
      setSonuc({ bulmacaId: 0, seviye: oyun.seviye, sure: p.gecen, puan: 0, hata: p.hata, ipucu: p.ipucu, siralamada: false, sira: null, toplam: 0, oncekiEnIyi: null, rekor: false, seri: 0, cozulenSeviyede: 0 });
      sil(ilerlemeAnahtar(oyun.oyunId));
      return;
    }
    setGonderiliyor(true);
    try {
      const cevap = bulmaca.map((v, i) => v || p.girilen[i]).join('');
      const r = await fetch(`/api/oyun/${oyun.oyunId}/bitir`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cevap, sure: p.gecen, hata: p.hata, ipucu: p.ipucu, hamleler: p.hamleler ?? [], bastan: p.bastan === true, ipuclari: p.ipuclari ?? [] }),
      });
      const veri = await r.json();
      if (!r.ok) { setHataMesaji(veri.hata ?? 'Sonuç kaydedilemedi.'); return; }
      setSonuc(veri.sonuc);
      sil(ilerlemeAnahtar(oyun.oyunId));
    } catch {
      setHataMesaji('Sonuç gönderilemedi. Bağlantını kontrol edip "Tekrar gönder"e bas.');
    } finally {
      setGonderiliyor(false);
    }
  }, [oyun, bulmaca]);

  /** Kullanıcı işlemleri mevcut duruma uygulanır (React'in durum güncelleyicisinde yan etki olmasın diye) */
  const guncelle = (fn: (p: Ilerleme) => Ilerleme | null) => {
    if (!ilerleme) return;
    const yeni = fn(ilerleme);
    if (yeni) setIlerleme(yeni);
  };

  // Tahta doğru doldurulunca çözümü bir kez gönder
  const gonderilen = useRef<number | null>(null);
  useEffect(() => {
    if (!oyun || !ilerleme || sonuc || gonderilen.current === oyun.oyunId || !cozum.length) return;
    if (cozum.every((v, i) => (bulmaca[i] || ilerleme.girilen[i]) === v)) {
      gonderilen.current = oyun.oyunId;
      void bitir(ilerleme);
    }
  }, [oyun, ilerleme, sonuc, cozum, bulmaca, bitir]);

  const rakamGir = (v: number) => {
    if (!oyun || bitti || duraklat || bekliyor || hakBitti || ipucuAkis || secili < 0 || bulmaca[secili]) return;
    if (ilerleme?.ipuclari?.includes(secili) && ilerleme.girilen[secili] === cozum[secili]) return; // ipucuyla açılan hücre değişmez
    guncelle((p) => {
      const i = secili;
      if (notModu ? !!p.girilen[i] : p.girilen[i] === v) return null;
      gecmis.current.push({ i, deger: p.girilen[i], not: p.notlar[i] });
      const girilen = p.girilen.slice(), notlar = p.notlar.slice();
      let hata = p.hata;
      if (notModu) { notlar[i] ^= 1 << (v - 1); sesCal('not'); }
      else {
        girilen[i] = v; notlar[i] = 0;
        sonGiris.current = i;
        if (v !== cozum[i]) { hata++; sesCal('yanlis'); }
        else {
          for (const j of d.komsular[i]) notlar[j] &= ~(1 << (v - 1));
          sesCal(birimDalgasi(i, girilen));
        }
      }
      const hamleler = notModu ? p.hamleler : [...(p.hamleler ?? []), [Date.now(), i, v] as [number, number, number]];
      return { ...p, girilen, notlar, hata, hamleler };
    });
  };
  /** i hücresinin satırı, sütunu ya da kutusu doğru tamamlandıysa o birimlerin üzerinden dalga geçir */
  const birimDalgasi = (i: number, girilen: number[]): 'dogru' | 'birim' | 'bitti' => {
    const dogru = (k: number) => (bulmaca[k] || girilen[k]) === cozum[k];
    if (cozum.every((_, k) => dogru(k))) return 'bitti'; // bulmaca bitti: çözüm dalgası ayrıca oynar
    const adli: [string, number[]][] = [
      ['Satır', bulmaca.map((_, k) => k).filter((k) => d.satirOf[k] === d.satirOf[i])],
      ['Sütun', bulmaca.map((_, k) => k).filter((k) => d.sutunOf[k] === d.sutunOf[i])],
      ['Kutu', bulmaca.map((_, k) => k).filter((k) => d.kutuOf[k] === d.kutuOf[i])],
    ];
    const tamam = adli.filter(([, b]) => b.every(dogru));
    const birimler = tamam.map(([, b]) => b);
    if (!birimler.length) return 'dogru';
    const adlar = tamam.map(([a]) => a);
    const metin = adlar.length === 1 ? `${adlar[0]} tamamlandı!` : adlar.length === 2 ? `${adlar[0]} ve ${adlar[1].toLocaleLowerCase('tr')} tamamlandı!` : 'Satır, sütun ve kutu tamamlandı!';
    setTamamEtiket({ metin, anahtar: Date.now() });
    const gecikme = new Map<number, number>();
    const r0 = d.satirOf[i], c0 = d.sutunOf[i];
    for (const b of birimler) for (const k of b) gecikme.set(k, (Math.abs(d.satirOf[k] - r0) + Math.abs(d.sutunOf[k] - c0)) * 45);
    setDalga((x) => ({ gecikme, sayac: (x?.sayac ?? 0) + 1 }));
    return 'birim';
  };
  useEffect(() => {
    if (!dalga) return;
    const t = setTimeout(() => setDalga(null), 1100);
    return () => clearTimeout(t);
  }, [dalga]);
  const temizle = () => {
    if (bitti || bekliyor || secili < 0 || bulmaca[secili]) return;
    if (ilerleme?.ipuclari?.includes(secili) && ilerleme.girilen[secili] === cozum[secili]) return;
    guncelle((p) => {
      if (!p.girilen[secili] && !p.notlar[secili]) return null;
      gecmis.current.push({ i: secili, deger: p.girilen[secili], not: p.notlar[secili] });
      const girilen = p.girilen.slice(), notlar = p.notlar.slice();
      girilen[secili] = 0; notlar[secili] = 0;
      return { ...p, girilen, notlar };
    });
  };
  const bastan = () => {
    setIlerleme((x) => (x ? { ...x, girilen: x.girilen.map(() => 0), notlar: x.notlar.map(() => 0), ipuclari: [], hamleler: [...(x.hamleler ?? []), [Date.now(), -1, 0]] } : x));
    gecmis.current = []; setSecili(-1); setNotModu(false);
  };
  const geriAl = () => {
    const a = gecmis.current.pop();
    if (!a || bitti) return;
    setSecili(a.i);
    guncelle((p) => {
      const girilen = p.girilen.slice(), notlar = p.notlar.slice();
      girilen[a.i] = a.deger; notlar[a.i] = a.not;
      return { ...p, girilen, notlar };
    });
  };
  /** Açıklamalı ipucunu başlatır. Açılan ipucundan çıkış yok: kart ancak rakam yerleşince kapanır (hak o an harcanır) */
  const ipucuBaslat = (ekle = false, hedef = secili) => {
    if (!oyun || bitti || duraklat || yaris || hakBitti || !ilerleme) return;
    if (!ekle && ilerleme.ipucu >= ipucuSiniri) return;
    const plan = ipucuPlani(bulmaca, ilerleme.girilen, cozum, d, hedef);
    if (!plan) return;
    setIpucuAkis({ plan, adim: 0, ekle });
    guncelle((p) => ({ ...p, ipucuBekleyen: [plan.hucre, ekle] }));
  };
  // Yarıda bırakılmış ipucu (sayfa yenilendi, başka seviyeye gidip dönüldü, duraklatıldı): kart yeniden açılır
  const bekleyenIpucu = ilerleme?.ipucuBekleyen;
  useEffect(() => {
    if (!bekleyenIpucu || ipucuAkis || !oyun || bitti || duraklat || yaris || hakBitti || !ilerleme) return;
    const [h, ekle] = bekleyenIpucu;
    const plan = !bulmaca[h] && ilerleme.girilen[h] !== cozum[h] ? ipucuPlani(bulmaca, ilerleme.girilen, cozum, d, h) : null;
    if (plan) { setSecili(h); setIpucuAkis({ plan, adim: 0, ekle }); }
    else guncelle((p) => ({ ...p, ipucuBekleyen: undefined }));
  }, [bekleyenIpucu, ipucuAkis, oyun, bitti, duraklat, yaris, hakBitti]);
  /** İpucu kapandıktan hemen sonra aynı yere gelen tıklama (ör. Yeni oyun) yanlışlıkla sayılmasın */
  const ipucuKapanis = useRef(0);
  const ipucuVer = (ekle = false, hedef?: number) => {
    if (!oyun || bitti || duraklat || yaris || hakBitti || !ilerleme) return;
    if (!ekle && ilerleme.ipucu >= ipucuSiniri) return;
    let i = hedef ?? secili;
    if (i < 0 || bulmaca[i] || ilerleme.girilen[i] === cozum[i]) i = cozum.findIndex((v, k) => !bulmaca[k] && ilerleme.girilen[k] !== v);
    if (i < 0) return;
    setSecili(i);
    guncelle((p) => {
      gecmis.current.push({ i, deger: p.girilen[i], not: p.notlar[i] });
      const girilen = p.girilen.slice(), notlar = p.notlar.slice();
      girilen[i] = cozum[i]; notlar[i] = 0;
      for (const j of d.komsular[i]) notlar[j] &= ~(1 << (cozum[i] - 1));
      sonGiris.current = i;
      birimDalgasi(i, girilen);
      return { ...p, girilen, notlar, ipucuBekleyen: undefined, ipuclari: [...(p.ipuclari ?? []), i], ipucu: p.ipucu + 1, ekIpucu: (p.ekIpucu ?? 0) + (ekle ? 1 : 0), hamleler: [...(p.hamleler ?? []), [Date.now(), i, cozum[i]]] };
    });
  };
  /** Ödüllü reklam: izlenirse ödül verilir; reklam hiç gelmezse oyuncu cezalandırılmaz, hak yine verilir */
  const reklamlaHak = async (tur: 'hata' | 'ipucu') => {
    if (reklamda) return;
    setReklamda(true); setReklamMesaj(null);
    const s = await odulluReklamGoster();
    setReklamda(false);
    if (s === 'kapatildi') { setReklamMesaj('Hak kazanmak için reklamı sonuna kadar izlemelisin.'); return false; }
    if (s === 'odul') olayGonder('odullu');
    if (s === 'yok') setReklamMesaj('Şu an reklam bulunamadı; bu seferlik hakkın hediye.');
    if (tur === 'hata') guncelle((p) => ({ ...p, ekHata: (p.ekHata ?? 0) + 1 }));
    else ipucuBaslat(true);
    return true;
  };

  // Klavye
  useEffect(() => {
    const dinle = (e: KeyboardEvent) => {
      if (!oyun || bitti || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.ctrlKey || e.metaKey) return;
      const n = d.n;
      if (ipucuAkis) return; // açılan ipucundan çıkış yok
      if (/^[1-9]$/.test(e.key) && Number(e.key) <= n) { rakamGir(Number(e.key)); e.preventDefault(); return; }
      const yon: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n };
      if (e.key in yon) {
        const s = Math.max(0, secili), y = s + yon[e.key];
        if (y >= 0 && y < n * n && !(Math.abs(yon[e.key]) === 1 && Math.floor(y / n) !== Math.floor(s / n))) setSecili(y);
        e.preventDefault();
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') { temizle(); e.preventDefault(); }
      else if (e.key === 'n' || e.key === 'N') setNotModu((x) => !x);
      else if (e.key === 'z' || e.key === 'Z') { geriAl(); e.preventDefault(); }
      else if ((e.key === 'p' || e.key === 'P') && !yaris && !devamSor) setDuraklat((x) => !x);
      else if (e.key === 'Escape') setOyunModu(false);
    };
    window.addEventListener('keydown', dinle);
    return () => window.removeEventListener('keydown', dinle);
  });

  const ui = SEVIYE_UI[seviye];
  const ipucuMetni = [
    null,
    ['Bir boş hücre seç', 'Seçtiğin hücrenin satırı, sütunu ve kutusu vurgulanır.'],
    ['Bir rakam tuşuna bas', `Her satır, sütun ve kalın çizgili kutuda 1–${d.n} rakamları birer kez olmalı.`],
    ['Emin değilsen Not modunu aç', 'Not modunda küçük aday rakamlar yazarsın. Yanlış girişler kırmızı görünür.'],
  ][ipucuAdimi];
  const ipucuKapat = () => { setIpucuAdimi(0); yaz(IPUCU_ANAHTAR, true); };

  const p = ilerleme;
  // Canlı puan: sunucu bitişte aynı hamle kaydından aynı puanı hesaplar
  const canli = useMemo(() => {
    if (!oyun || !ilerleme) return null;
    return canliPuan({ seviye: oyun.seviye, bulmaca: bulmaca.join(''), cozum: cozum.join(''), hamleler: (ilerleme.hamleler ?? []) as Hamle[], ipuclari: ilerleme.ipuclari });
  }, [oyun, ilerleme, bulmaca, cozum]);
  // Hata tepkisi: yanlış rakamın aynı satır/sütun/kutudaki eşleri (neden yanlış olduğunu gösterir)
  const cakismalar = useMemo(() => {
    const k = new Set<number>();
    if (!ilerleme || !oyun) return k;
    ilerleme.girilen.forEach((v, i) => {
      if (!v || bulmaca[i] || v === cozum[i]) return;
      for (const j of d.komsular[i]) if ((bulmaca[j] || ilerleme.girilen[j]) === v) k.add(j);
    });
    return k;
  }, [ilerleme, oyun, bulmaca, cozum, d]);
  // Bitişte hücrelerde gösterilecek puanlar
  const hucrePuanlari = useMemo(() => {
    const m = new Map<number, number>();
    for (const a of canli?.adimlar ?? []) if (a.tur === 'dogru') m.set(a.hucre, (m.get(a.hucre) ?? 0) + a.puan);
    return m;
  }, [canli]);
  useEffect(() => { setCanliHam(canli?.ham ?? 0); }, [canli]);
  const sonAdim = canli?.adimlar.length ? canli.adimlar.slice(-1)[0] : null;
  const sonAdimToplam = canli ? (() => { const a = canli.adimlar; if (!a.length) return 0; const h = a[a.length - 1].hucre; let t = 0; for (let k = a.length - 1; k >= 0 && a[k].hucre === h; k--) t += a[k].puan; return t; })() : 0;
  const sDeger = p && secili >= 0 ? deger(p, secili) : 0;
  const kalan = p ? bulmaca.filter((v, i) => !v && !p.girilen[i]).length : 0;

  return (
    <>
      <div className="oyun-cubuk">
        <div className="oyun-cubuk-ic">
          {(() => { const B = baslikH1 ? 'h1' : 'p'; return <B className="oyun-baslik">{oyun ? <><span className="uzun-yazi">Bulmaca </span>#{oyun.bulmacaId || '—'}</> : <span className="uzun-yazi">Bulmaca yükleniyor…</span>}</B>; })()}
          <span className={`rozet tek${yaris ? ' mac' : ''}`}>{mac ? <><span className="uzun-yazi">MAÇ · {mac.rakip}</span><span className="kisa-yazi">MAÇ</span></> : oda ? <><span className="uzun-yazi">ODA · {oda.kapasite} KİŞİ</span><span className="kisa-yazi">ODA</span></> : 'TEK BAŞINA'}</span>
          <span className="rozet">{ui.ad}</span>
          <SesDugmesi />
          <button type="button" className={`mod-btn${oyunModu ? ' acik' : ''}`} aria-pressed={oyunModu} aria-label={oyunModu ? 'Oyun modundan çık' : 'Oyun modu'} onClick={() => { setOyunModu((x) => !x); window.scrollTo({ top: 0 }); }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
            <span className="mod-yazi">{oyunModu ? 'Oyun modundan çık' : 'Oyun modu'}</span>
          </button>
          {yaris && !bitti && (
            <button type="button" className="mod-btn cik-btn" aria-label="Oyundan çık" onClick={() => setCikOnay(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg>
              <span className="mod-yazi">Oyundan çık</span>
            </button>
          )}
          <div className="sure-kutu">
            <div className="skor">
              {canli && (
                <span className="skor-puan" aria-live="polite" aria-label={`Puan ${canli.ham}`}>
                  <small aria-hidden="true">PUAN</small>
                  <b>{canli.ham.toLocaleString('tr-TR')}</b>
                  {sonAdim && sonAdimToplam !== 0 && (
                    <i key={canli.adimlar.length} className={`puan-ucan ${sonAdimToplam > 0 ? 'arti' : 'eksi'}${sonAdim.tur === 'birim' || sonAdim.tur === 'bitis' ? ' bonus' : ''}`} aria-hidden="true">
                      {sonAdimToplam > 0 ? '+' : ''}{sonAdimToplam}
                    </i>
                  )}
                </span>
              )}
              <span className="sure" role="timer" aria-label="Geçen süre">{sureMetni(p?.gecen ?? 0)}</span>
            </div>
            {!yaris && <button type="button" className="kare-btn" aria-label={duraklat ? 'Devam et' : 'Duraklat'} onClick={() => !bitti && !devamSor && setDuraklat((x) => !x)}>
              {duraklat
                ? <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                : <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>}
            </button>}
          </div>
        </div>
      </div>

      <main className="sayfa iki-sutun oyun-sayfa">
        {/* Geniş ekranda sol reklam sütunu; oyun iki yan sütunun ortasında kalır (Mini seviyelerde reklam yok) */}
        <aside className="yan-sol" aria-label="Reklam">
          {seviye !== 'mini4' && seviye !== 'mini6' && <Reklam yer="sol" uzun />}
        </aside>
        <section className="oyun-sol" aria-label="Sudoku">
          {hataMesaji && (
            <div className="uyari genislik" role="alert">
              {hataMesaji}{' '}
              {p && oyun && !sonuc && cozum.every((v, i) => (bulmaca[i] || p.girilen[i]) === v)
                ? <button type="button" className="ikincil-btn" style={{ minHeight: 36, marginLeft: 8 }} onClick={() => void bitir(p)}>Tekrar gönder</button>
                : !yaris && <button type="button" className="ikincil-btn" style={{ minHeight: 36, marginLeft: 8 }} onClick={yeniBulmaca}>Yeni bulmaca</button>}
            </div>
          )}

          {yaris && yarisB.hata && !sonuc && <p className="uyari genislik" role="status" style={{ margin: 0 }}>{yarisB.hata}</p>}
          {panel && mac && <MacSonucu durum={macB.durum} rakip={mac.rakip} />}
          {panel && oda && <OdaSonucKarti durum={odaB.durum} />}
          {panel && (oyun && oyun.oyunId < 0
            ? <YerelSonuc sonuc={panel} izgara={cozum.join('')} onSiradaki={yeniBulmaca} />
            : <SonucPaneli sonuc={panel} uye={uye} oyuncuAdi={oyuncuAdi} onSiradaki={yeniBulmaca} mac={yaris} izgara={cozum.join('')} />)}
          {!panel && oyun && oyun.oyunId < 0 && (
            <p className="cevrimdisi-not genislik oyun-genis" role="status">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" /><circle cx="12" cy="19" r="1.3" /><path d="M3 3l18 18" /></svg>
              İnternet yok: bu bulmaca cihazında üretildi, sıralamaya girmez.
            </p>
          )}

          {!yaris && (
            <nav className="zorluk genislik oyun-genis" aria-label="Seviyeler">
              <span className="zorluk-baslik">Seviye:</span>
              {(Object.keys(SEVIYELER) as SeviyeId[]).map((s) => (
                <Link key={s} href={`/oyna/${s}`} aria-current={s === seviye ? 'page' : undefined}>{SEVIYE_UI[s].ad}</Link>
              ))}
            </nav>
          )}

          {!panel && oyun && p && (
            <div className="genislik oyun-genis" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="durum">
                <span className="durum-sol">
                  <span>Hata: <b style={{ color: '#E07A10' }}>{p.hata}</b>{hataHakki !== null && <>/{hataSiniri}</>}</span>
                  {!yaris && <span>İpucu: <b>{p.ipucu}/{ipucuSiniri}</b></span>}
                </span>
                <span className="durum-sag">Kalan<span className="uzun-yazi"> hücre</span>: <b style={{ color: 'var(--mavi)' }}>{kalan}</b></span>
              </div>
              {mac && macB.durum?.rakip.ayrildi && (
                <p className="uyari" role="status" style={{ margin: 0 }}><strong>{mac.rakip}</strong> oyundan çıktı, maçı sen kazandın. İstersen bulmacayı bitir; süren bulmacanın sıralamasına girer.</p>
              )}
              {mac && macB.durum?.rakip.bitti && (
                <p className="uyari" role="status" style={{ margin: 0 }}><strong>{mac.rakip}</strong> bulmacayı {sureMetni(macB.durum.rakip.sure)} sürede bitirdi. Sen de bitir; süren bulmacanın sıralamasına girer.</p>
              )}
              {ipucuMetni && !yaris && (
                <div className="ipucu-balon" role="dialog" aria-labelledby="ipucu-baslik">
                  <Maskot hal={ipucuAdimi === 3 ? 'dusunuyor' : 'selam'} boyut={54} />
                  <span className="no">{ipucuAdimi}/3</span>
                  <div className="ipucu-metin" style={{ flex: '1 1 240px' }}><p className="b" id="ipucu-baslik">{ipucuMetni[0]}</p><p className="m">{ipucuMetni[1]}</p></div>
                  <div className="ipucu-dugmeler" style={{ display: 'flex', gap: 8 }}>
                    <button type="button" onClick={ipucuKapat} style={{ border: '1px solid #4E73A6', background: 'transparent', color: '#fff' }}>Geç</button>
                    <button type="button" onClick={() => (ipucuAdimi >= 3 ? ipucuKapat() : setIpucuAdimi(ipucuAdimi + 1))} style={{ border: 0, background: '#fff', color: 'var(--lacivert)', fontWeight: 600 }}>{ipucuAdimi >= 3 ? 'Anladım' : 'İleri'}</button>
                  </div>
                </div>
              )}
              <div className="oyun-duzen">
              <div className={`tahta-alani${duraklat || bekliyor || hakBitti ? ' duraklatildi' : ''}`}>
                {ipucuOnay && !hakBitti && (
                  <div className="hak-perde" role="dialog" aria-labelledby="ipucu-onay-b">
                    <div className="hak-kutu">
                      <Maskot hal="dusunuyor" boyut={64} />
                      <h2 id="ipucu-onay-b">1 ipucu daha ister misin?</h2>
                      <p>Kısa bir reklam izle, 1 ipucu kazan.{(p.ekIpucu ?? 0) === 0 ? ' Bu bulmacada 2 kez ekleyebilirsin.' : ''}</p>
                      <button type="button" className="ana-btn" disabled={reklamda} onClick={async () => { if (await reklamlaHak('ipucu')) setIpucuOnay(false); }}>{reklamda ? 'Reklam açılıyor…' : 'Reklamı izle'}</button>
                      {reklamMesaj && <p role="status">{reklamMesaj}</p>}
                      <div className="hak-ikincil"><button type="button" className="ikincil-btn" onClick={() => setIpucuOnay(false)}>Vazgeç</button></div>
                    </div>
                  </div>
                )}
                {hakBitti && (
                  <div className="hak-perde" role="dialog" aria-labelledby="hak-baslik">
                    <div className="hak-kutu">
                      <Maskot hal="uzgun" boyut={72} />
                      <h2 id="hak-baslik">Hata hakkın bitti</h2>
                      {(p.ekHata ?? 0) < EK_HAK_SINIRI ? (
                        <>
                          <p>Kısa bir reklam izle, 1 hata hakkı kazan ve kaldığın yerden devam et.</p>
                          <button type="button" className="ana-btn" disabled={reklamda} onClick={() => void reklamlaHak('hata')}>{reklamda ? 'Reklam açılıyor…' : 'Reklam izle, devam et'}</button>
                        </>
                      ) : <p>Bu bulmacada reklamla alınabilecek ek hakları kullandın.</p>}
                      {reklamMesaj && <p role="status">{reklamMesaj}</p>}
                      <p style={{ fontSize: 12.5 }}>Baştan başlarsan bu bulmacayı yine çözebilirsin, ama çözüm sıralamaya girmez.</p>
                      <div className="hak-ikincil">
                        <button type="button" className="ikincil-btn" onClick={() => { bastan(); guncelle((x) => ({ ...x, hata: 0, ekHata: 0, bastan: true })); }}>Baştan başla</button>
                        <button type="button" className="ikincil-btn" onClick={yeniBulmaca}>Yeni bulmaca</button>
                      </div>
                    </div>
                  </div>
                )}
                <div className={`tahta n${d.n}${bitti ? ' cozuldu' : ''}${ipucuAkis ? ' ip-modu' : ''}${dokum ? ' puan-dokum' : ''}`} role="group" aria-label="Sudoku tahtası" style={{ gridTemplateColumns: `repeat(${d.n}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${d.n}, minmax(0, 1fr))` }}>
                  {bulmaca.map((_, i) => {
                    const v = deger(p, i);
                    const ipucuHucresi = !bulmaca[i] && !!v && v === cozum[i] && !!p.ipuclari?.includes(i);
                    const verilen = !!bulmaca[i] || ipucuHucresi; // ipucuyla açılan rakam verilen rakam gibi görünür
                    const yanlis = !verilen && !!v && v !== cozum[i];
                    const r = d.satirOf[i], c = d.sutunOf[i];
                    const bolge = secili >= 0 && i !== secili && (r === d.satirOf[secili] || c === d.sutunOf[secili] || d.kutuOf[i] === d.kutuOf[secili]);
                    const ipA = ipucuAkis ? ipucuAkis.plan.adimlar[ipucuAkis.adim] : null;
                    const ipHedef = !!ipA && i === ipucuAkis!.plan.hucre;
                    const sinif = ['hucre',
                      ipA ? (ipHedef ? 'ip-hedef' : ipA.engel?.includes(i) ? 'ip-engel' : ipA.vurgu.includes(i) ? 'ip-vurgu' : 'ip-sonuk') : '',
                      c === d.n - 1 ? 'son-sutun' : (c + 1) % d.kutuSutun === 0 ? 'kalin-sag' : '',
                      r === d.n - 1 ? 'son-satir' : (r + 1) % d.kutuSatir === 0 ? 'kalin-alt' : '',
                      verilen ? 'verilen' : '', i === secili ? 'secili' : bolge ? 'bolge' : '',
                      sDeger && i !== secili && v === sDeger ? 'ayni' : '', yanlis ? 'yanlis' : '', cakismalar.has(i) ? 'cakisma' : '',
                      dalga?.gecikme.has(i) ? (dalga.sayac % 2 ? 'tamamA' : 'tamamB') : ''].filter(Boolean).join(' ');
                    // Çözüm dalgası son yazılan hücreden yayılır; birim dalgası da kendi gecikmesini kullanır
                    const s0 = sonGiris.current >= 0 ? sonGiris.current : 0;
                    const g = bitti ? (Math.abs(r - d.satirOf[s0]) + Math.abs(c - d.sutunOf[s0])) * 40 : dalga?.gecikme.get(i);
                    return (
                      <button key={i} type="button" className={sinif} onClick={() => setSecili(i)} style={g !== undefined ? { ['--g' as string]: `${g}ms` } as React.CSSProperties : undefined}
                        aria-label={`Satır ${r + 1}, sütun ${c + 1}, ${v || (p.notlar[i] ? 'notlu' : 'boş')}${verilen ? ', verilen' : ''}${yanlis ? ', hatalı' : ''}`}>
                        {dokum && hucrePuanlari.has(i) ? <span className="dokum-cip" style={{ ['--s' as string]: `${(d.satirOf[i] + d.sutunOf[i]) * 55}ms` } as React.CSSProperties}>+{hucrePuanlari.get(i)}</span> : ipHedef && ipA?.hedefGoster ? <span className="d ip-onizleme">{ipucuAkis!.plan.rakam}</span> : v ? <span key={`${i}-${v}`} className={`d ${bulmaca[i] ? 'ilk' : yanlis ? 'salla' : 'pop'}`} style={bulmaca[i] ? { ['--i' as string]: i } as React.CSSProperties : undefined}>{v}</span> : p.notlar[i] ? (
                          <span className="notlar" style={{ gridTemplateColumns: `repeat(${d.kutuSutun}, 1fr)` }}>
                            {Array.from({ length: d.n }, (_, k) => <span key={k}>{p.notlar[i] & (1 << k) ? k + 1 : ''}</span>)}
                          </span>
                        ) : ''}
                      </button>
                    );
                  })}
                </div>
                {tamamEtiket && !dokum && <div key={tamamEtiket.anahtar} className="tamam-etiket" role="status">{tamamEtiket.metin}</div>}
                {dokum && sonuc && <div className="dokum-toplam" role="status"><small>Toplam puan</small><b>+{sonuc.puan.toLocaleString('tr-TR')}</b></div>}
                {bekliyor && (
                  <div className="perde" role="status" aria-live="polite"><div>
                    <p>{mac ? `${mac.rakip} ile maç` : `${odaB.durum?.oyuncular.length ?? oda?.kapasite} kişilik oda`}</p>
                    <span className="geri-sayim">{yarisB.durum ? yarisB.kalanSaniye : '…'}</span>
                    <p style={{ fontSize: 15, fontWeight: 600, marginTop: 10 }}>{yarisB.durum ? 'saniye sonra başlıyor' : 'Maç bilgisi alınıyor'}</p>
                  </div></div>
                )}
                {devamSor && (
                  <div className="hak-perde" role="dialog" aria-labelledby="devam-b">
                    <div className="hak-kutu">
                      <Maskot hal="selam" boyut={64} />
                      <h2 id="devam-b">{devamSor.dolu > 0 ? 'Yarım kalan bir bulmacan var' : 'Bu bulmacaya devam mı, yenisi mi?'}</h2>
                      <p>{ui.ad} #{devamSor.bulmacaId}{devamSor.dolu > 0 ? ` · ${devamSor.dolu} hücre doldurdun` : ''} · {sureMetni(devamSor.sure)}</p>
                      {canli && canli.ham > 0 && <p className="devam-not">Bu bulmacada <b>{canli.ham.toLocaleString('tr-TR')} puanın</b> var. Puan yalnızca bulmacayı bitirince yazılır; yeni bulmacaya geçersen bu puan sayılmaz.</p>}
                      <button type="button" className="ana-btn" onClick={() => { setDevamSor(null); setDuraklat(false); }}>Kaldığım yerden devam et</button>
                      <div className="hak-ikincil"><button type="button" className="ikincil-btn" onClick={yeniBulmaca}>Yeni bulmaca başlat</button></div>
                    </div>
                  </div>
                )}
                {cikOnay && !bitti && (
                  <div className="hak-perde" role="dialog" aria-labelledby="cik-b">
                    <div className="hak-kutu">
                      <Maskot hal="dusunuyor" boyut={64} />
                      <h2 id="cik-b">Oyundan çıkmak istiyor musun?</h2>
                      <p>{mac ? `Çıkarsan maçı ${mac.rakip} kazanmış sayılır.` : 'Çıkarsan odanın sıralamasında en sona yazılırsın; diğerleri oynamaya devam eder.'}</p>
                      <button type="button" className="ana-btn" disabled={cikiliyor} onClick={() => setCikOnay(false)}>Oynamaya devam et</button>
                      <div className="hak-ikincil"><button type="button" className="ikincil-btn" disabled={cikiliyor} onClick={() => void oyundanCik()}>{cikiliyor ? 'Çıkılıyor…' : 'Evet, oyundan çık'}</button></div>
                    </div>
                  </div>
                )}
                {duraklat && !devamSor && (
                  <div className="perde"><div><p>Oyun duraklatıldı</p><button type="button" className="ana-btn" onClick={() => setDuraklat(false)}>Devam et</button></div></div>
                )}
              </div>
              {/* İpucu kapandıktan hemen sonra aynı yere gelen tıklama (Yeni oyun, rakam tuşu) yok sayılır */}
              <div className="kontrol" onClickCapture={(e) => { if (!ipucuAkis && Date.now() - ipucuKapanis.current < 900) { e.preventDefault(); e.stopPropagation(); } }}>
                {ipucuAkis && (() => {
                  const { plan, adim } = ipucuAkis;
                  const a = plan.adimlar[adim], son = adim === plan.adimlar.length - 1;
                  return (
                    <div className="ip-kart" role="dialog" aria-labelledby="ip-baslik" aria-live="polite">
                      <div className="ip-ust">
                        <span className="ip-etiket">İpucu · Adım {adim + 1}/{plan.adimlar.length}</span>
                      </div>
                      <div className="ip-maskot" aria-hidden="true"><Maskot boyut={78} hal={son ? 'mutlu' : 'dusunuyor'} /></div>
                      <div className="ip-balon">
                        <h3 id="ip-baslik">{a.baslik}</h3>
                        <p>{kalinParcala(a.metin).map((x, k) => (x.kalin ? <b key={k}>{x.metin}</b> : <span key={k}>{x.metin}</span>))}</p>
                      </div>
                      <span className="ip-noktalar" aria-hidden="true">{plan.adimlar.map((_, k) => <i key={k} className={k === adim ? 'acik' : k < adim ? 'gecti' : ''} />)}</span>
                      <div className="ip-alt">
                        <button type="button" className="ip-ok ip-geri" aria-label="Önceki adım" disabled={adim === 0} onClick={() => setIpucuAkis({ ...ipucuAkis, adim: adim - 1 })}>←</button>
                        {son
                          ? <button type="button" className="ip-ok ip-uygula" aria-label="Rakamı yerleştir" onClick={() => { const { plan: pl, ekle } = ipucuAkis; ipucuKapanis.current = Date.now(); setIpucuAkis(null); setSecili(pl.hucre); ipucuVer(ekle, pl.hucre); }}>Yerleştir <span aria-hidden="true">✓</span></button>
                          : <button type="button" className="ip-ok ip-ileri" aria-label="Sonraki adım" onClick={() => setIpucuAkis({ ...ipucuAkis, adim: adim + 1 })}>Devam <span aria-hidden="true">→</span></button>}
                      </div>
                    </div>
                  );
                })()}
                <div className="kontrol-panel">
                <div className="araclar">
                  <button type="button" onClick={geriAl} aria-label="Geri al">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H5V3" /><path d="M5.6 7A8 8 0 1 1 4 12" /></svg>
                    <span>Geri al</span>
                  </button>
                  <button type="button" onClick={temizle} aria-label="Sil">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 21-4-4a2 2 0 0 1 0-2.8L13.2 4a2 2 0 0 1 2.8 0l4 4a2 2 0 0 1 0 2.8L10 21" /><path d="M7 21h14" /><path d="m9 8 7 7" /></svg>
                    <span>Sil</span>
                  </button>
                  <button type="button" className={notModu ? 'acik' : ''} aria-pressed={notModu} aria-label="Not modu" onClick={() => setNotModu((x) => !x)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5Z" /><path d="m15 5 4 4" /></svg>
                    <span className="not-yazi">Not <i className="anahtar" aria-hidden="true"><i /></i></span>
                  </button>
                  {!yaris && (() => {
                    const kalan = ipucuSiniri - (p?.ipucu ?? 0);
                    const reklamla = sinirli && kalan <= 0 && (p?.ekIpucu ?? 0) < EK_HAK_SINIRI;
                    return (
                      <button type="button" className={`ipucu-tus${reklamla ? ' ekle' : ''}`} onClick={() => (reklamla ? (setReklamMesaj(null), setIpucuOnay(true)) : ipucuBaslat())} disabled={kalan <= 0 && !reklamla}
                        aria-label={reklamla ? 'İpucu ekle' : `İpucu, ${Math.max(0, kalan)} hakkın kaldı`}>
                        <span className="ipucu-maskot" aria-hidden="true"><Maskot boyut={34} hal={kalan > 0 || reklamla ? 'mutlu' : 'dusunuyor'} kirp /></span>
                        <span className="ipucu-yazi"><b>{reklamla ? 'İpucu ekle' : 'İpucu'}</b>
                          <small className="ipucu-hak" aria-hidden="true">{reklamla ? 'Kısa bir reklamla' : <>{Array.from({ length: ipucuSiniri }, (_, k) => <i key={k} className={k < Math.max(0, kalan) ? 'dolu' : undefined} />)}<span>{Math.max(0, kalan)} hak</span></>}</small>
                        </span>
                        <em className="sayac" aria-hidden="true">{reklamla ? '+' : Math.max(0, kalan)}</em>
                      </button>
                    );
                  })()}
                </div>
                <div className="rakamlar" role="group" aria-label="Rakam seç" style={{ ['--n' as string]: d.n, ['--k' as string]: d.n === 4 ? 2 : 3 } as React.CSSProperties}>
                  {Array.from({ length: d.n }, (_, k) => {
                    const v = k + 1;
                    let yerlesen = 0;
                    for (let i = 0; i < cozum.length; i++) if (deger(p, i) === v && cozum[i] === v) yerlesen++;
                    const kalanRakam = d.n - yerlesen;
                    return (
                      <button key={v} type="button" className={`rakam${kalanRakam ? '' : ' bitti'}${secili >= 0 && deger(p, secili) === v ? ' etkin' : ''}`} disabled={kalanRakam === 0}
                        aria-label={kalanRakam ? `${v}, ${kalanRakam} tane kaldı` : `${v}, hepsi yerleşti`} onClick={() => rakamGir(v)}>
                        {kalanRakam
                          ? <><b>{v}</b><small>{kalanRakam}</small><span className="rakam-cizgi" aria-hidden="true"><i style={{ width: `${(yerlesen / d.n) * 100}%` }} /></span></>
                          : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
                      </button>
                    );
                  })}
                </div>
                </div>
                {!yaris && <div className="yeni-oyun-sarma"><YeniOyunMenusu seviye={seviye} onAyniSeviye={() => {
                  // Aynı seviyede Yeni oyun: her zaman sor, devam mı yeni mi (yarıda bırakılan bulmacanın puanı yazılmaz)
                  const dolu = p.girilen.filter((x, i) => x > 0 && !bulmaca[i]).length;
                  if (!bitti) { setDevamSor({ bulmacaId: oyun.bulmacaId, dolu, sure: p.gecen }); setDuraklat(true); }
                  else yeniBulmaca();
                }} onBastan={bastan} /></div>}
                {!yaris && <KareTezahurat oyunId={oyun.oyunId} dogru={dogruSayisi} toplam={bulmaca.filter((v) => !v).length} durdu={duraklat || bitti} />}
              </div>
              </div>
              {gonderiliyor && <p className="bilgi" role="status">Çözümün kontrol ediliyor…</p>}
            </div>
          )}

          {/* Yüklenirken tahtanın yeri ayrılır: alttaki içerik kaymasın (CLS) */}
          {!sonuc && !oyun && !hataMesaji && <div className="genislik oyun-genis oyun-iskelet"><div className="oyun-iskelet-tahta"><p className="bilgi" role="status">Bulmaca hazırlanıyor…</p></div></div>}
          {/* Tahtanın altında yatay reklam: düğmelerden yeterince uzakta, yanlışlıkla tıklanmasın (Mini seviyelerde yok) */}
          {seviye !== 'mini4' && seviye !== 'mini6' && <div className="oyun-alt-reklam genislik oyun-genis"><Reklam yer="icerik" /></div>}
        </section>

        <aside className="yan-sutun">
          {oda && <OdaKarti durum={odaB.durum} benimDogru={dogruSayisi} benimPuan={canliHam} bitti={bitti} />}
          {mac && <RakipKarti durum={macB.durum} rakip={mac.rakip} benimDogru={dogruSayisi} benimHata={p?.hata ?? 0} bitti={bitti} />}
          {!yaris && <section className="kart" aria-labelledby="bilgi-b">
            <h2 id="bilgi-b">Bu seviyede sen</h2>
            <dl className="ist">
              <div><dt>Çözülen</dt><dd>{ozet.cozulen + (sonuc ? 1 : 0)}</dd></div>
              <div><dt>En iyi süre</dt><dd>{sureMetni(sonuc ? Math.min(ozet.enIyi ?? sonuc.sure, sonuc.sure) : ozet.enIyi)}</dd></div>
            </dl>
          </section>}
          {/* Çocuklara yönelik Mini seviyelerde reklam yok */}
          {seviye !== 'mini4' && seviye !== 'mini6' && <Reklam yer="yan" uzun />}
        </aside>
      </main>
    </>
  );
}

function SonucPaneli({ sonuc, uye, oyuncuAdi, onSiradaki, mac = false, izgara }: { sonuc: BittiSonucu; uye: boolean; oyuncuAdi: string; onSiradaki: () => void; mac?: boolean; izgara: string }) {
  const puan = useSayac(sonuc.puan);
  const birinci = sonuc.sira === 1 && sonuc.toplam >= 3;
  const ui = SEVIYE_UI[sonuc.seviye];
  const paylasMetni = `MaviSudoku'da ${ui.ad} bir bulmacayı ${sureMetni(sonuc.sure)} sürede çözdüm. Sen geçebilir misin?`;
  const paylasUrl = typeof window !== 'undefined' ? `${window.location.origin}/bulmaca/${sonuc.bulmacaId}` : '';
  const kutla = sonuc.rekor || birinci || seriDonumu(sonuc.seri) || !!sonuc.yeniRozetler?.length;
  const baslik = mac ? 'Bulmacayı çözdün' : birinci ? 'Bu bulmacada birincisin!' : sonuc.rekor ? 'Yeni kişisel rekor!' : 'Tebrikler, çözdün!';
  return (
    <section className="sonuc genislik oyun-genis" aria-labelledby="tebrik">
      {/* Birincilik ancak en az 3 kişinin çözdüğü bulmacada kutlanır; yoksa yeni sitede her çözüm "birinci" olurdu */}
      {kutla && <Konfeti />}
      <div className="sonuc-zemin" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => <span key={i} style={{ ['--i' as string]: i } as React.CSSProperties}>{(i * 7) % 9 + 1}</span>)}
      </div>
      <div className="sonuc-sahne">
        <div className="sonuc-sol">
          <div className="sonuc-maskot"><Maskot hal="kutlama" boyut={112} /></div>
          <div className="sonuc-tahta"><MiniIzgara bulmaca={izgara} boyut={220} canli /></div>
          <div className="sonuc-ust">
            <span>{ui.ad}</span>
            <span>{sonuc.cozulenSeviyede}. çözüm</span>
            {sonuc.rekor && <span className="rekor">Rekor</span>}
          </div>
        </div>
        <div className="sonuc-sag">
          <h2 id="tebrik">{baslik}</h2>
          {seriDonumu(sonuc.seri) && <span className="seri-donum"><span className="alev" aria-hidden="true">🔥</span>{sonuc.seri} günlük seri! Böyle devam.</span>}
          {!!sonuc.yeniRozetler?.length && (
            <Link href="/profil#rozetler" className="yeni-rozet" aria-label={`Yeni rozet: ${sonuc.yeniRozetler.map((r) => r.ad).join(', ')}`}>
              <span className="yr-simgeler" aria-hidden="true">{sonuc.yeniRozetler.map((r) => <span key={r.id}>{r.simge}</span>)}</span>
              <span><b>Yeni rozet{sonuc.yeniRozetler.length > 1 ? 'ler' : ''}!</b> {sonuc.yeniRozetler.map((r) => r.ad).join(', ')}</span>
            </Link>
          )}
          <div className="sonuc-ozet">
            <div className="sonuc-buyuk">
              <small>Süre</small>
              <strong>{sureMetni(sonuc.sure)}</strong>
              <em>{sonuc.oncekiEnIyi ? `Önceki en iyin ${sureMetni(sonuc.oncekiEnIyi)}` : 'Bu seviyedeki ilk çözümün'}</em>
            </div>
            <div className="sonuc-buyuk puanli">
              <small>Kazandığın puan</small>
              <strong>+{sayi(puan)}</strong>
              <em>{sonuc.hata} hata · {sonuc.ipucu ? `${sonuc.ipucu} ipucu` : 'ipucu yok'} · {sonuc.seri} gün seri</em>
              <Link href="/siralama#puan" className="puan-nasil">Puan nasıl hesaplanır?</Link>
            </div>
          </div>
          {sonuc.siralamada
            ? <SiralamaTablosu kazanilan={sonuc.puan} bulmacaSira={sonuc.sira} bulmacaToplam={sonuc.toplam} bulmacaId={sonuc.bulmacaId} />
            : <p className="uyari" style={{ margin: 0 }}>{sonuc.siralamaDisi === 'bastan' ? 'Hata hakkın bittiğinde baştan başladığın için bu çözüm sıralamaya alınmadı. Yeni bir bulmacada şansını dene!' : 'Bu çözüm sıralama denetiminden geçmedi (süre ya da girişler olağan dışı hızlı), bu yüzden skor sıralamaya alınmadı.'}</p>}
        </div>
      </div>
      {!uye && (
        <div className="beyaz-kutu">
          <span style={{ flex: '1 1 260px' }}><strong>{oyuncuAdi || 'Misafir'}</strong> olarak oynuyorsun. Bu skoru ve serini kaybetmemek için ücretsiz kayıt ol.</span>
          <Link className="btn-mavi" style={{ minHeight: 48 }} href="/kayit">Skorumu kaydet</Link>
        </div>
      )}
      <div className="sonuc-btnlar">
        {mac ? <Link className="ana-btn" href="/arkadas">Yeni maç</Link> : (
          <>
            <button type="button" className="ana-btn" onClick={onSiradaki}>Sıradaki bulmaca</button>
            <YeniOyunMenusu seviye={sonuc.seviye} onAyniSeviye={onSiradaki} koyu />
          </>
        )}
        <Link className="koyu-btn" href={`/bulmaca/${sonuc.bulmacaId}`}>{uye ? 'Sıralama ve yorumlar' : 'Sıralamayı gör'}</Link>
        {!mac && <HikayePaylas bulmacaId={sonuc.bulmacaId} />}
        <a className="koyu-btn" href={`https://wa.me/?text=${encodeURIComponent(`${paylasMetni} ${paylasUrl}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => olayGonder('paylas-wa')}>WhatsApp'ta paylaş</a>
      </div>
      <InstagramBaglanti tur="kucuk" />
    </section>
  );
}

/** Ses ve titreşimi açıp kapatır (varsayılan kapalı) */
function SesDugmesi() {
  const [acik, setAcik] = useState(false);
  useEffect(() => { setAcik(sesAcikMi()); }, []);
  return (
    <button type="button" className={`kare-btn ses-btn${acik ? ' acik' : ''}`} aria-pressed={acik} aria-label={acik ? 'Ses ve titreşim açık' : 'Ses ve titreşim kapalı'} title={acik ? 'Sesi kapat' : 'Ses ve titreşimi aç'}
      onClick={() => { const y = !acik; setAcik(y); sesAyarla(y); if (y) sesCal('dogru'); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />{acik ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}</svg>
    </button>
  );
}

function YerelSonuc({ sonuc, izgara, onSiradaki }: { sonuc: BittiSonucu; izgara: string; onSiradaki: () => void }) {
  return (
    <section className="sonuc genislik oyun-genis" aria-labelledby="tebrik">
      <div className="sonuc-sahne">
        <div className="sonuc-sol">
          <div className="sonuc-maskot"><Maskot hal="kutlama" boyut={112} /></div>
          <div className="sonuc-tahta"><MiniIzgara bulmaca={izgara} boyut={220} canli /></div>
        </div>
        <div className="sonuc-sag">
          <h2 id="tebrik">Tebrikler, çözdün!</h2>
          <div className="sonuc-ozet">
            <div className="sonuc-buyuk"><small>Süre</small><strong>{sureMetni(sonuc.sure)}</strong><em>{SEVIYE_UI[sonuc.seviye].ad}</em></div>
            <div className="sonuc-buyuk"><small>Hata · ipucu</small><strong>{sonuc.hata} · {sonuc.ipucu}</strong><em>Çevrimdışı oyun</em></div>
          </div>
          <p className="uyari" style={{ margin: 0 }}>Bu bulmaca internet yokken cihazında üretildi; puan ve sıralamaya girmez. Bağlanınca oynadıkların yine sıralamaya girer.</p>
        </div>
      </div>
      <div className="sonuc-btnlar">
        <button type="button" className="ana-btn" onClick={onSiradaki}>Sıradaki bulmaca</button>
        <YeniOyunMenusu seviye={sonuc.seviye} onAyniSeviye={onSiradaki} koyu />
      </div>
    </section>
  );
}

function Cubuk({ dogru, toplam, rakip = false, etiket }: { dogru: number; toplam: number; rakip?: boolean; etiket: string }) {
  const yuzde = toplam ? Math.round((dogru / toplam) * 100) : 0;
  return (
    <div className={`rakip-cubuk${rakip ? ' rakip' : ''}`} role="progressbar" aria-label={etiket} aria-valuemin={0} aria-valuemax={100} aria-valuenow={yuzde}>
      <span style={{ width: `${yuzde}%` }} />
    </div>
  );
}

function RakipKarti({ durum, rakip, benimDogru, benimHata, bitti }: { durum: MacDurumu | null; rakip: string; benimDogru: number; benimHata: number; bitti: boolean }) {
  const toplam = durum?.bosHucre ?? 0;
  const r = durum?.rakip;
  return (
    <section className="kart" aria-labelledby="rakip-b" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h2 id="rakip-b" style={{ margin: 0 }}>Maç durumu</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><strong>Sen</strong><span>{bitti ? 'Bitirdin' : `${benimDogru}/${toplam} · ${benimHata} hata`}</span></div>
        <Cubuk dogru={bitti ? toplam : benimDogru} toplam={toplam} etiket="Senin ilerlemen" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><strong>{rakip}</strong><span>{r?.bitti ? `Bitirdi · ${sureMetni(r.sure)}` : r?.ayrildi ? 'Oyundan çıktı' : `${r?.dogru ?? 0}/${toplam} · ${r?.hata ?? 0} hata`}</span></div>
        <Cubuk dogru={r?.dogru ?? 0} toplam={toplam} rakip etiket={`${rakip} ilerlemesi`} />
      </div>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--soluk)' }}>Doğru yerleştirilen hücreler sayılır. Maçta ipucu ve duraklatma yoktur.</p>
    </section>
  );
}

function MacSonucu({ durum, rakip }: { durum: MacDurumu | null; rakip: string }) {
  const s = durum?.ben.bitti ? durum.sonuc : null;
  const baslik = s === 'kazandin' ? 'Kazandın! 🏆' : s === 'kaybettin' ? `${rakip} önce bitirdi` : 'Sonuç hesaplanıyor…';
  const alt = s === 'kazandin'
    ? (durum!.rakip.bitti ? `${rakip} ${sureMetni(durum!.rakip.sure)} sürede bitirdi.` : durum!.rakip.ayrildi ? `${rakip} oyundan çıktı.` : `${rakip} hâlâ çözüyor.`)
    : s === 'kaybettin' ? `${rakip} ${sureMetni(durum!.rakip.sure)} sürede bitirdi. Rövanş ister misin?` : '';
  return (
    <section className={`kart genislik`} role="status" aria-live="polite" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', borderColor: s === 'kazandin' ? '#5BC48A' : undefined, borderWidth: 2 }}>
      <div>
        <strong style={{ display: 'block', fontSize: 24, fontWeight: 700, color: 'var(--lacivert)' }}>{baslik}</strong>
        {alt && <span style={{ fontSize: 14, color: 'var(--soluk)' }}>{alt}</span>}
      </div>
      {durum && <div style={{ flex: '1 1 100%' }}><MacSiralamasi d={durum} /></div>}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {(s === 'kazandin' || s === 'kaybettin') && <HikayePaylas macId={durum!.id} />}
        <Link className="btn-mavi" style={{ minHeight: 46, padding: '0 20px' }} href={`/arkadas?rakip=${encodeURIComponent(rakip)}&seviye=${durum?.seviye ?? ''}&gonder=1`}>Rövanş</Link>
      </div>
    </section>
  );
}

/** Sayının 0'dan (ters için toplamdan) hedefe ~0,7 sn'de yükselmesi; hareketi azalt açıksa doğrudan hedef */
function useSayac(hedef: number, ters = false): number {
  const [deger, setDeger] = useState(hedef);
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || hedef <= 1) { setDeger(hedef); return; }
    const bas = performance.now(), sure = 700, baslangic = ters ? Math.max(hedef * 3, hedef + 20) : 0;
    let id = 0;
    const adim = (t: number) => {
      const x = Math.min(1, (t - bas) / sure), e = 1 - (1 - x) ** 3;
      setDeger(Math.round(baslangic + (hedef - baslangic) * e));
      if (x < 1) id = requestAnimationFrame(adim);
    };
    id = requestAnimationFrame(adim);
    return () => cancelAnimationFrame(id);
  }, [hedef, ters]);
  return deger;
}

/** Odada canlı sıralama: herkesin ilerlemesi ve puanı (bitirenler kesin puanla) */
function OdaKarti({ durum, benimDogru, benimPuan, bitti }: { durum: OdaDurumu | null; benimDogru: number; benimPuan: number; bitti: boolean }) {
  const toplam = durum?.bosHucre ?? 0;
  const liste = (durum?.oyuncular ?? []).map((o) => (o.ben && !o.bitti ? { ...o, dogru: benimDogru, canliPuan: benimPuan, bitti: bitti || o.bitti } : o));
  const sirali = [...liste].sort((a, b) => Number(b.bitti) - Number(a.bitti) || Number(a.ayrildi) - Number(b.ayrildi) || (b.bitti && a.bitti ? (b.puan ?? 0) - (a.puan ?? 0) : b.canliPuan - a.canliPuan));
  return (
    <section className="kart oda-karti" aria-labelledby="oda-b">
      <h2 id="oda-b" style={{ margin: 0 }}>Oda sıralaması</h2>
      <ol className="oda-liste">
        {sirali.map((o, i) => (
          <li key={o.ad} className={[o.ben ? 'ben' : '', o.ayrildi ? 'cikti' : ''].filter(Boolean).join(' ') || undefined}>
            <span className="oda-sira">{i + 1}</span>
            <div className="oda-orta">
              <div className="oda-ust"><strong>{o.ben ? 'Sen' : o.ad}</strong><span>{o.bitti ? `Bitirdi${o.sure != null ? ` · ${sureMetni(o.sure)}` : ''}` : o.ayrildi ? 'Oyundan çıktı' : `${o.dogru}/${toplam}`}</span></div>
              <Cubuk dogru={o.bitti ? toplam : o.dogru} toplam={toplam} rakip={!o.ben} etiket={`${o.ad} ilerlemesi`} />
            </div>
            <b className="oda-puan">{(o.bitti && o.puan != null ? o.puan : o.canliPuan).toLocaleString('tr-TR')}</b>
          </li>
        ))}
      </ol>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--soluk)' }}>Kazananı puan belirler: hız, hata ve doğru rakamlar. Bitirmeyenin puanı geçici görünür. Odada ipucu ve duraklatma yoktur.</p>
    </section>
  );
}

function OdaSonucKarti({ durum }: { durum: OdaDurumu | null }) {
  const ben = durum?.oyuncular.find((o) => o.ben);
  const herkes = durum?.bitti;
  const baslik = !ben ? 'Sonuç hesaplanıyor…' : herkes ? (ben.sira === 1 ? 'Odada birincisin! 🏆' : `Odada ${ben.sira}. oldun`) : 'Bitirdin! Diğerleri hâlâ çözüyor…';
  return (
    <section className="kart genislik" role="status" aria-live="polite" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', borderColor: herkes && ben?.sira === 1 ? '#5BC48A' : undefined, borderWidth: 2 }}>
      <div>
        <strong style={{ display: 'block', fontSize: 24, fontWeight: 700, color: 'var(--lacivert)' }}>{baslik}</strong>
        {ben?.puan != null && <span style={{ fontSize: 14, color: 'var(--soluk)' }}>Puanın: {ben.puan.toLocaleString('tr-TR')}{herkes ? '' : ' · sıralama herkes bitince kesinleşir'}</span>}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {durum && herkes && ben && <HikayePaylas odaKod={durum.kod} />}
        {durum && <Link className="ana-btn" href={`/oda/${durum.kod}`}>Oda sonuçları</Link>}
      </div>
      {durum && <div className="oda-sonuc-siralama" style={{ flex: '1 1 100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}><OdaSiralamasi d={durum} /></div>}
    </section>
  );
}
