/**
 * Oyun ekranı. Bulmaca sunucudan gelir (her bulmaca oyuncuya bir kez); ilerleme cihazda saklanır,
 * bitince çözüm sunucuda doğrulanıp sıralamaya yazılır. Uygulama arka plana atılınca süre durur.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, AppState, Pressable, ScrollView, Share, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { duzen, metindenIzgara, SEVIYE_SIRASI, IPUCU_HAKKI, canliPuan, ipucuPlani, type SeviyeId, type Hamle, type IpucuPlani, kayitliSureyiOnar, SURE_SURUMU } from '@mavisudoku/motor';
import { api, ApiHatasi } from '../../lib/api.ts';
import { oku, yaz, sil } from '../../lib/depo.ts';
import { useOturum } from '../../lib/oturum.tsx';
import { sureMetni, sayi, SEVIYE_UI } from '../../lib/bicim.ts';
import { R, Y } from '../../lib/tema.ts';
import type { BittiSonucu, VerilenOyun, OdaDurumu } from '../../lib/tipler.ts';
import { Tahta } from '../../bilesenler/Tahta.tsx';
import { KontrolPaneli, IpucuKarti } from '../../bilesenler/KontrolPaneli.tsx';
import { useOda } from '../../lib/oda.ts';
import { Dugme, Uyari, Yazi, Yukleniyor } from '../../bilesenler/ortak.tsx';
import { Banner } from '../../reklam/Banner';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { MiniIzgara } from '../../bilesenler/MiniIzgara.tsx';
import { KareTezahurat, SiralamaTablosu, YeniOyunSecici } from '../../bilesenler/Kutlama.tsx';
import { gecisHazirla, bulmacaBitti, siradakiyeGecerken } from '../../reklam/gecis';

interface Adim { i: number; deger: number; not: number }
/** hamleler: [zaman (ms), hücre, rakam] — sunucu sıralamaya almadan önce zamanlamanın insana uygunluğuna bakar */
interface Ilerleme { girilen: number[]; notlar: number[]; hata: number; ipucu: number; gecen: number; sv?: number; hamleler?: [number, number, number][]; ipuclari?: number[]; bastan?: boolean;
  /** Açılmış ama yerleştirilmemiş ipucu: uygulama kapanıp açılsa da kart yeniden açılır, hak mutlaka harcanır */
  ipucuBekleyen?: number }
const anahtar = (oyunId: number) => `ms.oyun.${oyunId}`;

/** Sunucunun karıştırdığı çözümü açar (web ile aynı işlem) */
const cozumAc = (k: string, a: number) => [...k].map((c, i) => Number(String.fromCharCode(c.charCodeAt(0) ^ (((a * 31 + i * 17) % 23) + 1))));

export default function OyunEkrani() {
  const p = useLocalSearchParams<{ seviye: string; bulmaca?: string; sor?: string; oda?: string }>();
  /** Çok oyunculu oda: ortak başlangıç, ipucu ve duraklatma yok */
  const odaKod = p.oda && /^[A-Z2-9]{6}$/.test(String(p.oda).toUpperCase()) ? String(p.oda).toUpperCase() : undefined;
  const yaris = !!odaKod;
  const seviye = (SEVIYE_SIRASI as string[]).includes(p.seviye) ? (p.seviye as SeviyeId) : 'kolay';
  const istenen = Number(p.bulmaca) > 0 ? Number(p.bulmaca) : undefined;
  const { oyuncu } = useOturum();
  const { width } = useWindowDimensions();
  const [oyun, setOyun] = useState<VerilenOyun | null>(null);
  const [ilerleme, setIlerleme] = useState<Ilerleme | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const [secili, setSecili] = useState(-1);
  const [notModu, setNotModu] = useState(false);
  const [duraklat, setDuraklat] = useState(false);
  const [sonuc, setSonuc] = useState<BittiSonucu | null>(null);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [ipucuAkis, setIpucuAkis] = useState<{ plan: IpucuPlani; adim: number } | null>(null);
  /** "Yeni oyun"da: yarım bulmacaya devam mı, yeni mi */
  const [devamSor, setDevamSor] = useState<{ bulmacaId: number; dolu: number; sure: number } | null>(null);
  const gecmis = useRef<Adim[]>([]);
  const gonderilen = useRef<number | null>(null);
  const cocuk = seviye === 'mini4' || seviye === 'mini6';

  const yukle = useCallback(async (yeni: boolean, sorulsun = false) => {
    setHata(null); setSonuc(null); setOyun(null); setIlerleme(null); setIpucuAkis(null); setDevamSor(null); gecmis.current = [];
    try {
      const v = await api<{ oyun: VerilenOyun }>('/api/oyna', { govde: { seviye, bulmacaId: yeni ? undefined : istenen, yeni } });
      const o = v.oyun, n = o.bulmaca.length;
      const kayitliHam = await oku<Ilerleme>(anahtar(o.oyunId));
      // Eski sayaç hatasıyla 60:00'a dayanmış kayıtlı süre hamlelerden yeniden hesaplanır
      const kayitli = kayitliHam ? { ...kayitliHam, gecen: kayitliSureyiOnar(kayitliHam.gecen, kayitliHam.hamleler, kayitliHam.sv), sv: SURE_SURUMU } : kayitliHam;
      // Kayıtlı oyuna dönüşte hız saati sıfırlanır (-2 işareti; aradaki süre hız puanını düşürmez)
      setIlerleme(kayitli && kayitli.girilen.length === n ? (kayitli.hamleler?.length ? { ...kayitli, hamleler: [...kayitli.hamleler, [Date.now(), -2, 0]] } : kayitli)
        : { girilen: Array(n).fill(0), notlar: Array(n).fill(0), hata: 0, ipucu: 0, gecen: 0, sv: SURE_SURUMU });
      setOyun(o);
      setSecili(metindenIzgara(o.bulmaca).findIndex((x) => !x));
      setDuraklat(false); setNotModu(false);
      // Başka seviyeden "Yeni oyun" ile gelindiyse ve yarım bulmaca varsa sor
      const dolu = kayitli?.girilen.filter((v) => v > 0).length ?? 0;
      const sure = kayitli?.gecen ?? 0;
      if (sorulsun && !yeni && o.devam && (dolu > 0 || sure >= 20)) { setDevamSor({ bulmacaId: o.bulmacaId, dolu, sure }); setDuraklat(true); }
      if (!cocuk && !yaris) gecisHazirla();
    } catch (e) {
      setHata(e instanceof ApiHatasi ? e.message : 'Bulmaca yüklenemedi.');
    }
  }, [seviye, istenen, cocuk, yaris]);

  const ilkSor = p.sor === '1';
  useEffect(() => { if (oyuncu) void yukle(false, ilkSor); }, [oyuncu, yukle, ilkSor]);

  const bulmaca = useMemo(() => (oyun ? metindenIzgara(oyun.bulmaca) : []), [oyun]);
  const cozum = useMemo(() => (oyun ? cozumAc(oyun.cozumK, oyun.oyunId) : []), [oyun]);
  const d = useMemo(() => duzen((oyun ? Math.round(Math.sqrt(oyun.bulmaca.length)) : 9) as 4 | 6 | 9), [oyun]);
  const bitti = !!sonuc;

  // İlerlemeyi sakla
  useEffect(() => { if (oyun && ilerleme && !bitti) void yaz(anahtar(oyun.oyunId), ilerleme); }, [oyun, ilerleme, bitti]);

  // Süre: duraklatınca ya da uygulama arka plandayken durur
  const [onPlanda, setOnPlanda] = useState(AppState.currentState === 'active');
  useEffect(() => {
    const a = AppState.addEventListener('change', (s) => { setOnPlanda(s === 'active'); if (s !== 'active' && !yaris) setDuraklat(true); });
    return () => a.remove();
  }, [yaris]);
  // Hız puanı duraklatılan / arka plandaki süreyi saymasın: oyuna dönüşte "saat sıfırla" işareti
  const oncekiDurdu = useRef(false);
  useEffect(() => {
    const durdu = duraklat || !onPlanda;
    if (oncekiDurdu.current && !durdu) setIlerleme((x) => (x && (x.hamleler?.length ?? 0) > 0 ? { ...x, hamleler: [...(x.hamleler ?? []), [Date.now(), -2, 0]] } : x));
    oncekiDurdu.current = durdu;
  }, [duraklat, onPlanda]);
  useEffect(() => {
    if (!oyun || bitti || duraklat || !onPlanda || yaris) return;
    const t = setInterval(() => setIlerleme((x) => (x ? { ...x, gecen: x.gecen + 1 } : x)), 1000);
    return () => clearInterval(t);
  }, [oyun, bitti, duraklat, onPlanda]);

  const bitir = useCallback(async (x: Ilerleme) => {
    if (!oyun) return;
    setGonderiliyor(true);
    try {
      const cevap = bulmaca.map((v, i) => v || x.girilen[i]).join('');
      const v = await api<{ sonuc: BittiSonucu }>(`/api/oyun/${oyun.oyunId}/bitir`, { govde: { cevap, sure: x.gecen, hata: x.hata, ipucu: x.ipucu, hamleler: x.hamleler ?? [], ipuclari: x.ipuclari ?? [], bastan: x.bastan === true } });
      setSonuc(v.sonuc);
      void sil(anahtar(oyun.oyunId));
      if (!yaris) bulmacaBitti(cocuk);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    } catch (e) {
      setHata(e instanceof ApiHatasi ? e.message : 'Sonuç gönderilemedi.');
      gonderilen.current = null;
    } finally {
      setGonderiliyor(false);
    }
  }, [oyun, bulmaca, cocuk, yaris]);

  // Tahta doğru dolunca bir kez gönder
  useEffect(() => {
    if (!oyun || !ilerleme || sonuc || gonderilen.current === oyun.oyunId || !cozum.length) return;
    if (cozum.every((v, i) => (bulmaca[i] || ilerleme.girilen[i]) === v)) { gonderilen.current = oyun.oyunId; void bitir(ilerleme); }
  }, [oyun, ilerleme, sonuc, cozum, bulmaca, bitir]);

  const guncelle = (f: (x: Ilerleme) => Ilerleme | null) => { if (!ilerleme) return; const y = f(ilerleme); if (y) setIlerleme(y); };

  const rakamGir = (v: number) => {
    if (!oyun || bitti || duraklat || ipucuAkis || secili < 0 || bulmaca[secili]) return;
    if (ilerleme?.ipuclari?.includes(secili) && ilerleme.girilen[secili] === cozum[secili]) return; // ipucuyla açılan hücre değişmez
    guncelle((x) => {
      const i = secili;
      if (notModu ? !!x.girilen[i] : x.girilen[i] === v) return null;
      gecmis.current.push({ i, deger: x.girilen[i], not: x.notlar[i] });
      const girilen = x.girilen.slice(), notlar = x.notlar.slice();
      let h = x.hata;
      if (notModu) notlar[i] ^= 1 << (v - 1);
      else {
        girilen[i] = v; notlar[i] = 0;
        if (v !== cozum[i]) { h++; void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => undefined); }
        else for (const j of d.komsular[i]) notlar[j] &= ~(1 << (v - 1));
      }
      const hamleler = notModu ? x.hamleler : [...(x.hamleler ?? []), [Date.now(), i, v] as [number, number, number]];
      return { ...x, girilen, notlar, hata: h, hamleler };
    });
  };
  const temizle = () => {
    if (bitti || duraklat || ipucuAkis || secili < 0 || bulmaca[secili]) return;
    if (ilerleme?.ipuclari?.includes(secili) && ilerleme.girilen[secili] === cozum[secili]) return;
    guncelle((x) => {
      if (!x.girilen[secili] && !x.notlar[secili]) return null;
      gecmis.current.push({ i: secili, deger: x.girilen[secili], not: x.notlar[secili] });
      const girilen = x.girilen.slice(), notlar = x.notlar.slice();
      girilen[secili] = 0; notlar[secili] = 0;
      return { ...x, girilen, notlar };
    });
  };
  const geriAl = () => {
    const a = gecmis.current.pop();
    if (!a || bitti || duraklat) return;
    setSecili(a.i);
    guncelle((x) => { const girilen = x.girilen.slice(), notlar = x.notlar.slice(); girilen[a.i] = a.deger; notlar[a.i] = a.not; return { ...x, girilen, notlar }; });
  };
  const bastan = () => {
    // Baştan başla: sunucu bu çözümü sıralamaya almaz (-1 işareti + bastan)
    guncelle((x) => ({ ...x, girilen: x.girilen.map(() => 0), notlar: x.notlar.map(() => 0), ipuclari: [], bastan: true, hamleler: [...(x.hamleler ?? []), [Date.now(), -1, 0]] }));
    gecmis.current = []; setNotModu(false); setSecili(bulmaca.findIndex((v) => !v));
  };
  const ipucuSiniri = IPUCU_HAKKI[seviye];
  const ipucuBaslat = () => {
    if (!oyun || bitti || duraklat || yaris || !ilerleme || ilerleme.ipucu >= ipucuSiniri) return;
    const plan = ipucuPlani(bulmaca, ilerleme.girilen, cozum, d, secili);
    if (!plan) return;
    setIpucuAkis({ plan, adim: 0 });
    guncelle((x) => ({ ...x, ipucuBekleyen: plan.hucre }));
  };
  // Yarıda kalan ipucu (uygulama kapandı, sayfadan çıkıldı): kart yeniden açılır; açılan ipucundan çıkış yok
  const bekleyenIpucu = ilerleme?.ipucuBekleyen;
  useEffect(() => {
    if (bekleyenIpucu === undefined || ipucuAkis || !oyun || bitti || duraklat || yaris || !ilerleme) return;
    const h = bekleyenIpucu;
    const plan = !bulmaca[h] && ilerleme.girilen[h] !== cozum[h] ? ipucuPlani(bulmaca, ilerleme.girilen, cozum, d, h) : null;
    if (plan) { setSecili(h); setIpucuAkis({ plan, adim: 0 }); }
    else guncelle((x) => ({ ...x, ipucuBekleyen: undefined }));
  }, [bekleyenIpucu, ipucuAkis, oyun, bitti, duraklat, yaris]);
  const ipucuVer = (hedef: number) => {
    if (!oyun || bitti || !ilerleme || ilerleme.ipucu >= ipucuSiniri) return;
    let i = hedef;
    if (i < 0 || bulmaca[i] || ilerleme.girilen[i] === cozum[i]) i = cozum.findIndex((v, k) => !bulmaca[k] && ilerleme.girilen[k] !== v);
    if (i < 0) return;
    setSecili(i);
    guncelle((x) => {
      gecmis.current.push({ i, deger: x.girilen[i], not: x.notlar[i] });
      const girilen = x.girilen.slice(), notlar = x.notlar.slice();
      girilen[i] = cozum[i]; notlar[i] = 0;
      for (const j of d.komsular[i]) notlar[j] &= ~(1 << (cozum[i] - 1));
      return { ...x, girilen, notlar, ipucuBekleyen: undefined, ipucu: x.ipucu + 1, ipuclari: [...(x.ipuclari ?? []), i], hamleler: [...(x.hamleler ?? []), [Date.now(), i, cozum[i]] as [number, number, number]] };
    });
  };

  // Canlı puan (sunucuyla aynı hesap) ve son adımın puanı (uçan +/-)
  const canli = useMemo(() => (oyun && ilerleme
    ? canliPuan({ seviye: oyun.seviye, bulmaca: bulmaca.join(''), cozum: cozum.join(''), hamleler: (ilerleme.hamleler ?? []) as Hamle[], ipuclari: ilerleme.ipuclari })
    : null), [oyun, ilerleme, bulmaca, cozum]);
  const sonAdim = canli?.adimlar.length ? canli.adimlar[canli.adimlar.length - 1] : null;
  const ucan = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!sonAdim || !sonAdim.puan) return;
    ucan.setValue(0);
    Animated.timing(ucan, { toValue: 1, duration: 1100, useNativeDriver: true }).start();
  }, [canli?.adimlar.length, sonAdim, ucan]);
  // Yanlış rakamın satır/sütun/kutudaki eşleri
  const cakismalar = useMemo(() => {
    const k = new Set<number>();
    if (!ilerleme || !oyun) return k;
    ilerleme.girilen.forEach((v, i) => {
      if (!v || bulmaca[i] || v === cozum[i]) return;
      for (const j of d.komsular[i]) if ((bulmaca[j] || ilerleme.girilen[j]) === v) k.add(j);
    });
    return k;
  }, [ilerleme, oyun, bulmaca, cozum, d]);

  const ui = SEVIYE_UI[seviye];
  const boyut = Math.min(width - 24, 520);
  const x = ilerleme;
  const kalan = x ? bulmaca.filter((v, i) => !v && !x.girilen[i]).length : 0;
  const dogruSayisi = x ? bulmaca.filter((v, i) => !v && x.girilen[i] === cozum[i]).length : 0;
  const oda = useOda(odaKod, dogruSayisi, x?.hata ?? 0, canli?.ham ?? 0);
  const bekliyor = yaris && !oda.basladi;
  // Odada süre ortak başlangıç anından sayılır; duraklatılamaz
  const odaBaslangic = oda.baslangic;
  useEffect(() => {
    if (!yaris || !oyun || bitti || odaBaslangic === null) return;
    const t = setInterval(() => setIlerleme((v) => (v ? { ...v, gecen: Math.max(0, Math.floor((Date.now() - odaBaslangic) / 1000)) } : v)), 500);
    return () => clearInterval(t);
  }, [yaris, oyun, bitti, odaBaslangic]);

  const ipA = ipucuAkis ? ipucuAkis.plan.adimlar[ipucuAkis.adim] : null;
  const ipBoya = ipucuAkis && ipA ? { hedef: ipucuAkis.plan.hucre, rakam: ipucuAkis.plan.rakam, hedefGoster: !!ipA.hedefGoster, vurgu: ipA.vurgu, engel: ipA.engel ?? [] } : null;
  const rakamlar = Array.from({ length: d.n }, (_, k) => {
    let yerlesen = 0;
    if (x) for (let i = 0; i < cozum.length; i++) if ((bulmaca[i] || x.girilen[i]) === k + 1 && cozum[i] === k + 1) yerlesen++;
    return { v: k + 1, yerlesen };
  });
  const yeniOyunIste = () => {
    if (!oyun || !x) return;
    const dolu = x.girilen.filter((v, i) => v > 0 && !bulmaca[i]).length;
    setDevamSor({ bulmacaId: oyun.bulmacaId, dolu, sure: x.gecen }); setDuraklat(true);
  };
  const delta = sonAdim?.puan ?? 0;

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{
        title: oyun ? `${ui.ad} #${oyun.bulmacaId}` : ui.ad,
        headerRight: () => (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={s.skor}>
              <Text accessibilityRole="timer" style={s.sure}>{sureMetni(x?.gecen ?? 0)}</Text>
              <Text style={s.skorPuan} accessibilityLabel={`Puan ${canli?.ham ?? 0}`}><Text style={s.skorEtiket}>PUAN </Text>{sayi(canli?.ham ?? 0)}</Text>
            </View>
            {!bitti && oyun && !yaris && (
              <Pressable accessibilityRole="button" accessibilityLabel={duraklat ? 'Devam et' : 'Duraklat'} onPress={() => { if (!devamSor) setDuraklat((v) => !v); }} hitSlop={10} style={s.kareDugme}>
                <Text style={{ color: '#fff', fontFamily: Y.kalin, fontSize: 14 }}>{duraklat ? '▶' : 'II'}</Text>
              </Pressable>
            )}
          </View>
        ),
      }} />
      <ScrollView contentContainerStyle={{ padding: 12, gap: 12, alignItems: 'center' }}>
        {hata && (
          <View style={{ width: boyut, gap: 8 }}>
            <Uyari metin={hata} />
            {x && oyun && !sonuc && cozum.every((v, i) => (bulmaca[i] || x.girilen[i]) === v)
              ? <Dugme tur="ikincil" metin="Tekrar gönder" onPress={() => { gonderilen.current = oyun.oyunId; void bitir(x); }} />
              : <Dugme tur="ikincil" metin="Yeni bulmaca" onPress={() => void yukle(true)} />}
          </View>
        )}
        {sonuc && odaKod && <OdaBitti kod={odaKod} puan={sonuc.puan} sure={sonuc.sure} genislik={boyut} durum={oda.durum} />}
        {sonuc && !odaKod && <SonucPaneli sonuc={sonuc} uye={oyuncu?.tip === 'uye'} ad={oyuncu?.ad ?? ''} genislik={boyut} izgara={cozum.join('')}
          onSiradaki={() => { siradakiyeGecerken(); void yukle(true); }} />}
        {!sonuc && oyun && x && (
          <>
            <View style={[s.durum, { width: boyut }]}>
              <KareTezahurat oyunId={oyun.oyunId} dogru={dogruSayisi} toplam={bulmaca.filter((v) => !v).length} durdu={duraklat || bitti} />
              <View style={{ flexDirection: 'row', gap: 14 }}>
                <Yazi style={s.durumYazi}>Hata <Text style={{ color: '#E07A10', fontFamily: Y.kalin }}>{x.hata}</Text></Yazi>
                {!yaris && <Yazi style={s.durumYazi}>İpucu <Text style={{ fontFamily: Y.kalin }}>{x.ipucu}/{ipucuSiniri}</Text></Yazi>}
              </View>
              {delta !== 0 && (
                <Animated.Text pointerEvents="none" style={[s.ucan, { color: delta > 0 ? (sonAdim?.tur === 'birim' || sonAdim?.tur === 'bitis' ? '#B07A00' : '#14804A') : '#C2661A',
                  opacity: ucan.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }), transform: [{ translateY: ucan.interpolate({ inputRange: [0, 1], outputRange: [6, -16] }) }] }]}>
                  {delta > 0 ? '+' : ''}{sayi(delta)}
                </Animated.Text>
              )}
              <Yazi style={s.durumYazi}>Kalan <Text style={{ color: R.mavi, fontFamily: Y.kalin }}>{kalan}</Text></Yazi>
            </View>
            <View>
              <Tahta d={d} boyut={boyut} bulmaca={bulmaca} girilen={x.girilen} notlar={x.notlar} cozum={cozum} secili={ipucuAkis ? -1 : secili}
                hataGoster ayniVurgula kapali={(duraklat && !devamSor) || bekliyor} onSec={setSecili} cakisma={ipucuAkis ? undefined : cakismalar} ipuclari={x.ipuclari} ipucu={ipBoya} />
              {bekliyor && (
                <View style={[StyleSheet.absoluteFill, s.perde]}>
                  <Yazi style={{ fontFamily: Y.kalin, fontSize: 18, color: R.lacivert }}>{oda.durum?.oyuncular.length ?? ''} kişilik oda</Yazi>
                  <Text style={{ fontFamily: Y.kalin, fontSize: 72, color: R.mavi }}>{oda.durum ? oda.kalanSaniye : '…'}</Text>
                  <Yazi style={{ fontFamily: Y.yari, color: R.soluk }}>{oda.durum ? 'saniye sonra başlıyor' : 'Oda bilgisi alınıyor'}</Yazi>
                </View>
              )}
              {duraklat && !devamSor && (
                <View style={[StyleSheet.absoluteFill, s.perde]}>
                  <Yazi style={{ fontFamily: Y.kalin, fontSize: 20, color: R.lacivert }}>Oyun duraklatıldı</Yazi>
                  <Dugme metin="Devam et" onPress={() => setDuraklat(false)} />
                </View>
              )}
              {devamSor && (
                <View style={[StyleSheet.absoluteFill, s.perde, { padding: 18 }]} accessibilityViewIsModal>
                  <View style={s.soruKutu}>
                    <Maskot hal="selam" boyut={60} />
                    <Text accessibilityRole="header" style={s.soruBaslik}>{devamSor.dolu > 0 ? 'Yarım kalan bir bulmacan var' : 'Bu bulmacaya devam mı, yenisi mi?'}</Text>
                    <Yazi style={{ color: R.soluk, textAlign: 'center' }}>{ui.ad} #{devamSor.bulmacaId}{devamSor.dolu > 0 ? ` · ${devamSor.dolu} hücre doldurdun` : ''} · {sureMetni(devamSor.sure)}</Yazi>
                    {(canli?.ham ?? 0) > 0 && <Text style={s.soruNot}>Bu bulmacada <Text style={{ fontFamily: Y.kalin }}>{sayi(canli!.ham)} puanın</Text> var. Puan yalnızca bulmacayı bitirince yazılır; yeni bulmacaya geçersen bu puan sayılmaz.</Text>}
                    <Dugme metin="Kaldığım yerden devam et" onPress={() => { setDevamSor(null); setDuraklat(false); }} style={{ alignSelf: 'stretch' }} />
                    <Dugme tur="ikincil" metin="Yeni bulmaca başlat" onPress={() => void yukle(true)} style={{ alignSelf: 'stretch' }} kucuk />
                  </View>
                </View>
              )}
            </View>
            {ipucuAkis ? (
              <IpucuKarti genislik={boyut} plan={ipucuAkis.plan} adim={ipucuAkis.adim}
                onGeri={() => setIpucuAkis({ ...ipucuAkis, adim: ipucuAkis.adim - 1 })}
                onIleri={() => setIpucuAkis({ ...ipucuAkis, adim: ipucuAkis.adim + 1 })}
                onYerlestir={() => { const h = ipucuAkis.plan.hucre; setIpucuAkis(null); ipucuVer(h); }} />
            ) : (
              <KontrolPaneli genislik={boyut} n={d.n} rakamlar={rakamlar} etkin={secili >= 0 ? bulmaca[secili] || x.girilen[secili] : 0} notModu={notModu}
                ipucuKalan={Math.max(0, ipucuSiniri - x.ipucu)} ipucuVar={x.ipucu < ipucuSiniri && !duraklat} ipucuYok={yaris}
                onRakam={rakamGir} onGeriAl={geriAl} onSil={temizle} onNot={() => setNotModu((v) => !v)} onIpucu={ipucuBaslat} />
            )}
            {odaKod ? <OdaSiralama genislik={boyut} durum={oda.durum} benimDogru={dogruSayisi} benimPuan={canli?.ham ?? 0} />
              : <View style={{ width: boyut }}><YeniOyunSecici seviye={seviye} onAyniSeviye={yeniOyunIste} onBastan={bastan} /></View>}
            {oda.hata && <View style={{ width: boyut }}><Uyari metin={oda.hata} /></View>}
            {gonderiliyor && <Yazi style={{ color: R.soluk }}>Çözümün kontrol ediliyor…</Yazi>}
          </>
        )}
        {!oyun && !hata && !sonuc && <Yukleniyor metin="Bulmaca hazırlanıyor…" />}
      </ScrollView>
      {!cocuk && !yaris && <Banner />}
    </View>
  );
}

/** Odada canlı sıralama: ilerleme ve puan (bitirenler kesin puanla) */
function OdaSiralama({ genislik, durum, benimDogru, benimPuan }: { genislik: number; durum: OdaDurumu | null; benimDogru: number; benimPuan: number }) {
  const toplam = durum?.bosHucre ?? 0;
  const liste = (durum?.oyuncular ?? []).map((o) => (o.ben && !o.bitti ? { ...o, dogru: benimDogru, canliPuan: benimPuan } : o));
  const sirali = [...liste].sort((a, b) => Number(b.bitti) - Number(a.bitti) || (b.bitti && a.bitti ? (b.puan ?? 0) - (a.puan ?? 0) : b.canliPuan - a.canliPuan));
  return (
    <View style={[s.odaKart, { width: genislik }]}>
      <Text accessibilityRole="header" style={{ fontFamily: Y.kalin, fontSize: 16, color: R.lacivert }}>Oda sıralaması</Text>
      {sirali.map((o, i) => (
        <View key={o.ad} style={[s.odaSatir, o.ben && { backgroundColor: R.acik, borderWidth: 2, borderColor: R.maviAcik }]}>
          <View style={[s.odaSira, i === 0 && { backgroundColor: '#F5B82E' }, i === 1 && { backgroundColor: '#C9D3E0' }, i === 2 && { backgroundColor: '#E3A877' }]}><Text style={{ fontFamily: Y.kalin, fontSize: 12, color: R.lacivert }}>{i + 1}</Text></View>
          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text numberOfLines={1} style={{ fontFamily: Y.kalin, fontSize: 13.5, color: R.lacivert, flexShrink: 1 }}>{o.ben ? 'Sen' : o.ad}</Text>
              <Text style={{ fontFamily: Y.normal, fontSize: 12.5, color: R.soluk }}>{o.bitti ? 'Bitirdi' : `${o.dogru}/${toplam}`}</Text>
            </View>
            <View style={s.odaCubuk}><View style={{ height: '100%', borderRadius: 3, backgroundColor: o.ben ? R.maviAcik : '#8FB8FF', width: `${toplam ? ((o.bitti ? toplam : o.dogru) / toplam) * 100 : 0}%` }} /></View>
          </View>
          <Text style={{ fontFamily: Y.kalin, fontSize: 16, color: R.mavi, minWidth: 44, textAlign: 'right', fontVariant: ['tabular-nums'] }}>{sayi(o.bitti && o.puan != null ? o.puan : o.canliPuan)}</Text>
        </View>
      ))}
      <Text style={{ fontFamily: Y.normal, fontSize: 12, color: R.soluk }}>Kazananı puan belirler. Odada ipucu ve duraklatma yoktur.</Text>
    </View>
  );
}

function OdaBitti({ kod, puan, sure, genislik, durum }: { kod: string; puan: number; sure: number; genislik: number; durum: OdaDurumu | null }) {
  const ben = durum?.oyuncular.find((o) => o.ben);
  return (
    <View style={[s.odaKart, { width: genislik, alignItems: 'center', paddingVertical: 20 }]}>
      <Maskot hal="kutlama" boyut={80} />
      <Text style={{ fontFamily: Y.kalin, fontSize: 22, color: R.lacivert, textAlign: 'center' }}>{durum?.bitti && ben?.sira ? (ben.sira === 1 ? 'Odada birincisin! 🏆' : `Odada ${ben.sira}. oldun`) : 'Bitirdin! Diğerleri hâlâ çözüyor…'}</Text>
      <Yazi style={{ color: R.soluk }}>Puanın {sayi(puan)} · {sureMetni(sure)}</Yazi>
      <Dugme metin="Oda sonuçları" onPress={() => router.replace(`/oda/${kod}`)} style={{ alignSelf: 'stretch' }} />
    </View>
  );
}

function SonucPaneli({ sonuc, uye, ad, genislik, izgara, onSiradaki }: { sonuc: BittiSonucu; uye: boolean; ad: string; genislik: number; izgara: string; onSiradaki: () => void }) {
  const ui = SEVIYE_UI[sonuc.seviye];
  const birinci = sonuc.sira === 1 && sonuc.toplam >= 3;
  const baslik = birinci ? 'Bu bulmacada birincisin!' : sonuc.rekor ? 'Yeni kişisel rekor!' : 'Tebrikler, çözdün!';
  const giris = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(giris, { toValue: 1, friction: 6, useNativeDriver: true }).start(); }, [giris]);
  return (
    <View style={[s.sonuc, { width: genislik }]}>
      <View style={s.isik} pointerEvents="none" />
      <View style={{ alignItems: 'center' }}>
        <Animated.View style={{ zIndex: 2, marginBottom: -26, transform: [{ scale: giris }] }}><Maskot hal="kutlama" boyut={96} /></Animated.View>
        <Animated.View style={[s.tahtaKart, { transform: [{ rotate: '-2.5deg' }, { scale: giris.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }] }]}>
          <MiniIzgara bulmaca={izgara} boyut={Math.min(200, genislik * 0.55)} />
        </Animated.View>
      </View>
      <Yazi style={{ color: '#C9DBF5', fontFamily: Y.orta, fontSize: 13, textAlign: 'center' }}>{ui.ad} · {sonuc.cozulenSeviyede}. çözüm</Yazi>
      <Text accessibilityRole="header" style={{ color: '#fff', fontFamily: Y.kalin, fontSize: 26, textAlign: 'center' }}>{baslik}</Text>
      <View style={s.kutular}>
        <Kutu baslik="Süre" deger={sureMetni(sonuc.sure)} alt={sonuc.oncekiEnIyi ? `Önceki en iyin ${sureMetni(sonuc.oncekiEnIyi)}` : 'Bu seviyede ilk çözümün'} />
        <Kutu baslik="Kazandığın puan" deger={`+${sayi(sonuc.puan)}`} alt={`${sonuc.hata} hata · ${sonuc.ipucu ? `${sonuc.ipucu} ipucu` : 'ipucu yok'} · ${sonuc.seri} gün seri`} turuncu />
      </View>
      {sonuc.siralamada
        ? <SiralamaTablosu kazanilan={sonuc.puan} bulmacaSira={sonuc.sira} bulmacaToplam={sonuc.toplam} bulmacaId={sonuc.bulmacaId} />
        : <Uyari metin="Bu çözüm sıralama denetiminden geçmedi (süre ya da girişler olağan dışı hızlı), bu yüzden skor sıralamaya alınmadı." />}
      {!uye && (
        <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, gap: 10 }}>
          <Yazi style={{ color: R.lacivert }}><Text style={{ fontFamily: Y.kalin }}>{ad || 'Misafir'}</Text> olarak oynuyorsun. Skorunu ve serini kaybetmemek için ücretsiz kayıt ol.</Yazi>
          <Dugme tur="mavi" metin="Skorumu kaydet" onPress={() => router.push('/kayit')} kucuk />
        </View>
      )}
      <Dugme metin="Sıradaki bulmaca" onPress={onSiradaki} />
      <YeniOyunSecici seviye={sonuc.seviye} onAyniSeviye={onSiradaki} koyu />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Dugme tur="koyu" metin="Sıralama" onPress={() => router.push(`/bulmaca/${sonuc.bulmacaId}`)} style={{ flex: 1 }} kucuk />
        <Dugme tur="koyu" metin="Paylaş" style={{ flex: 1 }} kucuk onPress={() => {
          void Share.share({ message: `MaviSudoku'da ${ui.ad} bir bulmacayı ${sureMetni(sonuc.sure)} sürede çözdüm. Sen geçebilir misin? https://mavisudoku.com/bulmaca/${sonuc.bulmacaId}` }).catch(() => undefined);
        }} />
      </View>
    </View>
  );
}

function Kutu({ baslik, deger, alt, turuncu }: { baslik: string; deger: string; alt: string; turuncu?: boolean }) {
  return (
    <View style={s.kutu}>
      <Text style={{ color: '#9CB6DA', fontFamily: Y.orta, fontSize: 12 }}>{baslik}</Text>
      <Text style={{ color: turuncu ? '#FFC58F' : '#fff', fontFamily: Y.kalin, fontSize: 24, fontVariant: ['tabular-nums'] }}>{deger}</Text>
      <Text style={{ color: '#C9DBF5', fontFamily: Y.normal, fontSize: 12 }}>{alt}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  skor: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 10, backgroundColor: 'rgba(5,18,38,0.45)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  sure: { color: '#fff', fontFamily: Y.yari, fontSize: 16, lineHeight: 19, fontVariant: ['tabular-nums'] },
  skorPuan: { color: '#DCE8FF', fontFamily: Y.kalin, fontSize: 11.5, lineHeight: 14, fontVariant: ['tabular-nums'] },
  skorEtiket: { color: '#9FC2FF', fontSize: 9, letterSpacing: 0.5 },
  ucan: { position: 'absolute', left: '44%', top: -4, fontFamily: Y.kalin, fontSize: 15 },
  soruKutu: { backgroundColor: '#fff', borderRadius: 20, padding: 18, gap: 10, alignItems: 'center', alignSelf: 'stretch', shadowColor: R.lacivert, shadowOpacity: 0.25, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
  soruBaslik: { fontFamily: Y.kalin, fontSize: 19, color: R.lacivert, textAlign: 'center' },
  soruNot: { backgroundColor: '#FFF6E8', color: '#6B3A06', fontFamily: Y.normal, fontSize: 13.5, lineHeight: 19, borderRadius: 12, padding: 10, overflow: 'hidden' },
  kareDugme: { width: 34, height: 34, borderRadius: 9, backgroundColor: R.lacivert2, alignItems: 'center', justifyContent: 'center' },
  durum: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', zIndex: 5 },
  durumYazi: { color: R.soluk, fontSize: 14 },
  odaKart: { backgroundColor: '#fff', borderRadius: 18, padding: 14, gap: 8, borderWidth: 1, borderColor: R.cizgi },
  odaSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, borderRadius: 12, backgroundColor: '#F7F9FC' },
  odaSira: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#DCE5F1', alignItems: 'center', justifyContent: 'center' },
  odaCubuk: { height: 6, borderRadius: 3, backgroundColor: '#E4EBF5', overflow: 'hidden' },
  perde: { backgroundColor: 'rgba(243,247,252,0.94)', borderRadius: 10, alignItems: 'center', justifyContent: 'center', gap: 14 },
  sonuc: { backgroundColor: '#123A75', borderRadius: 22, padding: 18, gap: 12, overflow: 'hidden' },
  isik: { position: 'absolute', top: -120, left: -80, width: 320, height: 320, borderRadius: 160, backgroundColor: '#3E8BFF', opacity: 0.35 },
  tahtaKart: { backgroundColor: '#fff', borderRadius: 18, padding: 10, shadowColor: '#041024', shadowOpacity: 0.35, shadowRadius: 18, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  kutular: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  kutu: { flexBasis: '47%', flexGrow: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', borderRadius: 16, padding: 12, gap: 2 },
});
