/**
 * Kutlama parçaları: %25/%50/%75 tezahüratı, sıralama tablosu ve seviye seçici (web'dekilerin uygulama sürümü).
 */
import { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SEVIYE_SIRASI, SEVIYELER, type SeviyeId } from '@mavisudoku/motor';
import { api } from '../lib/api.ts';
import { oku, yaz } from '../lib/depo.ts';
import { SEVIYE_UI, sayi } from '../lib/bicim.ts';
import { R, Y } from '../lib/tema.ts';
import { Maskot, type MaskotHali } from './Maskot.tsx';

const ESIKLER: { yuzde: number; hal: MaskotHali; sozler: string[] }[] = [
  { yuzde: 25, hal: 'selam', sozler: ['Güzel başlangıç!', 'Isındın bile!', 'Çeyreği bitti, devam!'] },
  { yuzde: 50, hal: 'kutlama', sozler: ['Yarısı tamam!', 'Yarı yoldasın, harikasın!', 'Tam ortadasın, böyle devam!'] },
  { yuzde: 75, hal: 'mutlu', sozler: ['Son düzlük!', 'Az kaldı, odaklan!', 'Bitişe çok yakınsın!'] },
];
const SESSIZ = 'ms.kare-sessiz';
/** Açık zeminde lacivert, koyu zeminde beyaz yazı */
const yaziRengi = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6 ? R.lacivert : '#fff'; };

/** Her eşik bulmaca başına bir kez, ~3 sn; açılışta geçilmiş eşikler sessiz; "Sustur" kalıcı */
export function KareTezahurat({ oyunId, dogru, toplam, durdu }: { oyunId: number; dogru: number; toplam: number; durdu: boolean }) {
  const gecilen = useRef<{ oyunId: number; e: Set<number> } | null>(null);
  const [goster, setGoster] = useState<{ hal: MaskotHali; soz: string } | null>(null);
  const [sessiz, setSessiz] = useState(true);
  const gorun = useRef(new Animated.Value(0)).current;
  useEffect(() => { void oku<boolean>(SESSIZ).then((x) => setSessiz(!!x)); }, []);
  useEffect(() => {
    if (!toplam) return;
    const y = (dogru / toplam) * 100;
    if (gecilen.current?.oyunId !== oyunId) { gecilen.current = { oyunId, e: new Set(ESIKLER.filter((e) => y >= e.yuzde).map((e) => e.yuzde)) }; return; }
    const yeni = ESIKLER.filter((e) => y >= e.yuzde && !gecilen.current!.e.has(e.yuzde)).pop();
    if (!yeni) return;
    ESIKLER.forEach((e) => { if (y >= e.yuzde) gecilen.current!.e.add(e.yuzde); });
    if (sessiz || durdu || y >= 100) return;
    setGoster({ hal: yeni.hal, soz: yeni.sozler[Math.floor(Math.random() * yeni.sozler.length)] });
  }, [dogru, toplam, oyunId, sessiz, durdu]);
  useEffect(() => {
    if (!goster) return;
    gorun.setValue(0);
    Animated.sequence([
      Animated.spring(gorun, { toValue: 1, useNativeDriver: true, friction: 6 }),
      Animated.delay(2400),
      Animated.timing(gorun, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start(() => setGoster(null));
  }, [goster, gorun]);
  if (!goster) return null;
  return (
    <Animated.View accessibilityLiveRegion="polite" style={[st.tezahurat, { opacity: gorun, transform: [{ scale: gorun.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }]}>
      <View style={st.balon}>
        <Text style={st.balonYazi}>{goster.soz}</Text>
        <Pressable hitSlop={8} onPress={() => { setGoster(null); setSessiz(true); void yaz(SESSIZ, true); }}><Text style={st.sustur}>Sustur</Text></Pressable>
      </View>
      <Maskot hal={goster.hal} boyut={46} />
    </Animated.View>
  );
}

type Donem = 'gun' | 'hafta' | 'tum';
interface Satir { ad: string; puan: number; onceki: number; sira: number; oncekiSira: number | null; yeni: boolean; donem: Donem }

/** Sonuç ekranındaki sıralama tablosu: bu bulmaca, bugün, bu hafta, tüm zamanlar */
export function SiralamaTablosu({ kazanilan, bulmacaSira, bulmacaToplam, bulmacaId }: { kazanilan: number; bulmacaSira: number | null; bulmacaToplam: number; bulmacaId: number }) {
  const [satirlar, setSatirlar] = useState<Satir[] | null>(null);
  useEffect(() => {
    let iptal = false;
    void Promise.all(([['gun', 'Bugün'], ['hafta', 'Bu hafta'], ['tum', 'Tüm zamanlar']] as [Donem, string][]).map(async ([donem, ad]): Promise<Satir | null> => {
      try {
        const { liste } = await api<{ liste: { sira: number; puan: number; benim: boolean }[] }>(`/api/siralama?donem=${donem}`, { yontem: 'GET' });
        const ben = liste.find((x) => x.benim);
        if (!ben) return null;
        const onceki = Math.max(0, ben.puan - kazanilan), yeni = onceki === 0;
        const digerleri = liste.filter((x) => !x.benim), ustte = digerleri.filter((x) => x.puan > onceki).length;
        return { ad, donem, puan: ben.puan, onceki, sira: ben.sira, yeni, oncekiSira: yeni || (digerleri.length >= 100 && ustte >= 100) ? null : ustte + 1 };
      } catch { return null; }
    })).then((x) => { if (!iptal) setSatirlar(x.filter((y): y is Satir => !!y)); });
    return () => { iptal = true; };
  }, [kazanilan]);
  return (
    <View style={{ gap: 6 }}>
      {bulmacaSira !== null && (
        <Pressable style={st.satir} onPress={() => router.push(`/bulmaca/${bulmacaId}`)}>
          <Text style={st.satirAd}>Bu bulmaca</Text>
          <Text style={st.satirPuan}>{bulmacaToplam} kişi çözdü</Text>
          <Text style={st.satirSira}>{bulmacaSira}.</Text>
        </Pressable>
      )}
      {satirlar?.map((s, i) => <DonemSatiri key={s.donem} s={s} sira={i} />)}
    </View>
  );
}

function DonemSatiri({ s, sira }: { s: Satir; sira: number }) {
  const g = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(g, { toValue: 1, duration: 380, delay: 150 + sira * 140, useNativeDriver: true }).start(); }, [g, sira]);
  const fark = s.oncekiSira !== null ? s.oncekiSira - s.sira : 0;
  return (
    <Animated.View style={{ opacity: g, transform: [{ translateX: g.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }}>
      <Pressable style={[st.satir, (fark > 0 || s.yeni) && st.yukseldi]} onPress={() => router.push('/siralama')}>
        <Text style={st.satirAd}>{s.ad}</Text>
        <Text style={st.satirPuan}><Text style={st.artis}> +{s.puan - s.onceki} </Text>  {sayi(s.puan)} puan</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <Text style={st.satirSira}>{sayi(s.sira)}.</Text>
          {fark > 0 && <Text style={st.yukselis}>▲{fark}</Text>}
          {s.yeni && <Text style={st.yukselis}>yeni</Text>}
        </View>
      </Pressable>
    </Animated.View>
  );
}

/** "Yeni oyun": seviye listesi açılır, seçilen seviyede hemen yeni bulmaca */
export function YeniOyunSecici({ seviye, onAyniSeviye, onBastan, koyu }: { seviye: SeviyeId; onAyniSeviye: () => void; onBastan?: () => void; koyu?: boolean }) {
  const [acik, setAcik] = useState(false);
  return (
    <>
      <Pressable accessibilityRole="button" onPress={() => setAcik(true)} style={({ pressed }) => [st.yoDugme, koyu && { backgroundColor: '#fff' }, pressed && { opacity: 0.8 }]}>
        <Text style={[st.yoDugmeYazi, koyu && { color: R.lacivert }]}>Yeni oyun</Text>
      </Pressable>
      <Modal visible={acik} transparent animationType="slide" onRequestClose={() => setAcik(false)}>
        <Pressable style={st.perde} onPress={() => setAcik(false)} accessibilityLabel="Kapat" />
        <View style={st.sayfa}>
          <Text style={st.sayfaBaslik}>Hangi seviye?</Text>
          <Text style={{ fontFamily: Y.normal, color: R.soluk, marginBottom: 6 }}>Yarım kalan bulmacan kaydedilir.</Text>
          {SEVIYE_SIRASI.map((s, i) => (
            <Pressable key={s} accessibilityRole="button" style={({ pressed }) => [st.oge, s === seviye && { backgroundColor: R.acik }, pressed && { backgroundColor: R.acik }]}
              onPress={() => { setAcik(false); if (s === seviye) onAyniSeviye(); else router.replace(`/oyna/${s}?sor=1`); }}>
              <View style={[st.ogeRenk, { backgroundColor: SEVIYE_UI[s].renk }]}><Text style={[st.ogeRenkYazi, { color: yaziRengi(SEVIYE_UI[s].renk) }]}>{SEVIYELER[s].boyut}×{SEVIYELER[s].boyut}</Text></View>
              <Text style={st.ogeAd}>{SEVIYE_UI[s].ad}{s === seviye ? '  · şu an' : ''}</Text>
              <View style={{ flexDirection: 'row', gap: 2, alignItems: 'flex-end' }}>{Array.from({ length: 8 }, (_, k) => <View key={k} style={[st.cubuk, k <= i && { backgroundColor: R.maviAcik }]} />)}</View>
              <Text style={st.ogeSure}>~{Math.round(SEVIYELER[s].hedefSaniye / 60)} dk</Text>
            </Pressable>
          ))}
          {onBastan && (
            <Pressable style={st.bastan} onPress={() => { setAcik(false); onBastan(); }}><Text style={{ fontFamily: Y.orta, color: R.lacivert }}>Bu bulmacayı baştan başla</Text></Pressable>
          )}
        </View>
      </Modal>
    </>
  );
}

const st = StyleSheet.create({
  tezahurat: { position: 'absolute', right: 0, top: -14, flexDirection: 'row', alignItems: 'center', gap: 4, zIndex: 5 },
  balon: { backgroundColor: '#fff', borderRadius: 14, borderTopRightRadius: 4, paddingVertical: 7, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: R.cizgi, shadowColor: R.lacivert, shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 4 },
  balonYazi: { fontFamily: Y.kalin, fontSize: 14, color: R.lacivert },
  sustur: { fontFamily: Y.orta, fontSize: 11.5, color: R.soluk, textDecorationLine: 'underline' },
  satir: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.08)' },
  yukseldi: { borderLeftWidth: 3, borderLeftColor: '#6FE3A2' },
  satirAd: { fontFamily: Y.yari, color: '#fff', fontSize: 15, flex: 1 },
  satirPuan: { fontFamily: Y.normal, color: '#C9DBF5', fontSize: 13 },
  artis: { fontFamily: Y.kalin, color: R.lacivert, backgroundColor: '#8FD3FF', fontSize: 11 },
  satirSira: { fontFamily: Y.kalin, color: '#fff', fontSize: 20, fontVariant: ['tabular-nums'] },
  yukselis: { fontFamily: Y.kalin, fontSize: 11, color: '#063D21', backgroundColor: '#6FE3A2', borderRadius: 999, paddingHorizontal: 6, paddingVertical: 1, overflow: 'hidden' },
  yoDugme: { minHeight: 50, borderRadius: 14, backgroundColor: R.mavi, alignItems: 'center', justifyContent: 'center' },
  yoDugmeYazi: { fontFamily: Y.yari, fontSize: 16, color: '#fff' },
  perde: { flex: 1, backgroundColor: 'rgba(11,37,69,0.45)' },
  sayfa: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18, paddingBottom: 34, gap: 2 },
  sayfaBaslik: { fontFamily: Y.kalin, fontSize: 19, color: R.lacivert },
  oge: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 9, paddingHorizontal: 8, borderRadius: 12 },
  ogeRenk: { width: 44, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  ogeRenkYazi: { fontFamily: Y.kalin, fontSize: 11 },
  ogeAd: { flex: 1, fontFamily: Y.orta, fontSize: 15, color: R.lacivert },
  cubuk: { width: 4, height: 12, borderRadius: 2, backgroundColor: '#DCE6F3' },
  ogeSure: { width: 44, textAlign: 'right', fontFamily: Y.normal, fontSize: 12, color: R.soluk },
  bastan: { marginTop: 8, minHeight: 46, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: R.cizgi2, alignItems: 'center', justifyContent: 'center', backgroundColor: R.zemin },
});
