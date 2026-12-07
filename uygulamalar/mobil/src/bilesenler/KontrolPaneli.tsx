/**
 * Oyun kontrol paneli (web ile aynı dil): lacivert kart, araçlar (Geri al · Sil · Not anahtarı · maskotlu İpucu),
 * altında basılabilir beyaz rakam tuşları; her tuşun altındaki çizgi o rakamdan kaçının yerleştiğini gösterir.
 */
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { kalinParcala, type IpucuPlani } from '@mavisudoku/motor';
import { R, Y } from '../lib/tema.ts';
import { LaciZemin } from './LaciZemin.tsx';
import { Maskot } from './Maskot.tsx';

const ACIK = '#DCE8FF';
function Simge({ d }: { d: string }) {
  return <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor"><Path d={d} stroke={ACIK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}

export interface RakamDurumu { v: number; yerlesen: number }

export function KontrolPaneli({ genislik, n, rakamlar, etkin, notModu, ipucuKalan, ipucuVar, ipucuYok, onRakam, onGeriAl, onSil, onNot, onIpucu }: {
  genislik: number; n: number; rakamlar: RakamDurumu[]; etkin: number; notModu: boolean; ipucuKalan: number; ipucuVar: boolean; ipucuYok?: boolean;
  onRakam: (v: number) => void; onGeriAl: () => void; onSil: () => void; onNot: () => void; onIpucu: () => void;
}) {
  const ic = genislik - 16, bosluk = n === 9 ? 5 : 8;
  const tus = (ic - (n - 1) * bosluk) / n;
  return (
    <View style={[s.panel, { width: genislik }]}>
      <LaciZemin yaricap={18} />
      <View style={s.araclar}>
        <Arac etiket="Geri al" onPress={onGeriAl} simge="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
        <Arac etiket="Sil" onPress={onSil} simge="M20 20H8l-5-5 10-10 7 7-5 5M9 11l6 6" />
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: notModu }} accessibilityLabel="Not modu" onPress={onNot}
          style={({ pressed }) => [s.arac, notModu && s.aracAcik, pressed && { opacity: 0.8 }]}>
          <Simge d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Text style={s.aracYazi}>Not</Text>
            <View style={[s.anahtar, notModu && { backgroundColor: '#7FB2FF' }]}><View style={[s.anahtarTop, notModu && { transform: [{ translateX: 8 }] }]} /></View>
          </View>
        </Pressable>
        {!ipucuYok && <Pressable accessibilityRole="button" accessibilityLabel={`İpucu, ${ipucuKalan} hakkın kaldı`} disabled={!ipucuVar} onPress={onIpucu}
          style={({ pressed }) => [s.arac, s.ipucu, !ipucuVar && { opacity: 0.55 }, pressed && { transform: [{ translateY: 2 }] }]}>
          <View style={s.ipucuMaskot}><Maskot hal={ipucuVar ? 'mutlu' : 'dusunuyor'} boyut={26} /></View>
          <Text style={[s.aracYazi, { color: R.lacivert }]}>İpucu</Text>
          <View style={s.sayac}><Text style={s.sayacYazi}>{ipucuKalan}</Text></View>
        </Pressable>}
      </View>
      <View style={[s.rakamlar, { gap: bosluk }]}>
        {rakamlar.map(({ v, yerlesen }) => {
          const bitti = yerlesen >= n;
          return (
            <Pressable key={v} accessibilityRole="button" accessibilityLabel={bitti ? `${v}, hepsi yerleşti` : `${v}, ${n - yerlesen} tane kaldı`}
              disabled={bitti && !notModu} onPress={() => onRakam(v)}
              style={({ pressed }) => [s.rakam, { width: tus, height: n === 9 ? 54 : 62 }, etkin === v && s.rakamEtkin, bitti && s.rakamBitti, pressed && !bitti && { transform: [{ translateY: 2 }], shadowOffset: { width: 0, height: 1 } }]}>
              {bitti && !notModu ? <Text style={[s.rakamYazi, { color: '#7FB2FF', fontSize: 20 }]}>✓</Text> : (
                <>
                  <Text style={[s.rakamYazi, notModu && { color: R.soluk }, n !== 9 && { fontSize: 30 }]}>{v}</Text>
                  <View style={s.cizgi}><View style={[s.cizgiDolu, { width: `${(Math.min(yerlesen, n) / n) * 100}%` }]} /></View>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Arac({ etiket, onPress, simge }: { etiket: string; onPress: () => void; simge: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={etiket} onPress={onPress} style={({ pressed }) => [s.arac, pressed && { opacity: 0.8 }]}>
      <Simge d={simge} />
      <Text style={s.aracYazi}>{etiket}</Text>
    </Pressable>
  );
}

/** Açıklamalı ipucu kartı: maskot anlatır, adım adım; son adımda turuncu "Yerleştir" */
export function IpucuKarti({ genislik, plan, adim, onGeri, onIleri, onYerlestir, onKapat }: {
  genislik: number; plan: IpucuPlani; adim: number; onGeri: () => void; onIleri: () => void; onYerlestir: () => void; onKapat: () => void;
}) {
  const a = plan.adimlar[adim];
  const son = adim === plan.adimlar.length - 1;
  return (
    <View style={[s.panel, { width: genislik, padding: 12, gap: 10 }]} accessibilityLiveRegion="polite">
      <LaciZemin yaricap={18} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={s.etiket}><Text style={s.etiketYazi}>İpucu · Adım {adim + 1}/{plan.adimlar.length}</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel="İpucunu kapat" onPress={onKapat} hitSlop={8} style={s.kapat}><Text style={{ color: ACIK, fontSize: 20, lineHeight: 22 }}>×</Text></Pressable>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Maskot hal={son ? 'mutlu' : 'dusunuyor'} boyut={58} />
        <View style={s.balon}>
          <View style={s.balonUc} />
          <Text accessibilityRole="header" style={s.balonBaslik}>{a.baslik}</Text>
          <Text style={s.balonMetin}>{kalinParcala(a.metin).map((x, k) => <Text key={k} style={x.kalin ? { fontFamily: Y.kalin, color: R.mavi } : undefined}>{x.metin}</Text>)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
        {plan.adimlar.map((_, k) => <View key={k} style={[s.nokta, k === adim ? { width: 22, backgroundColor: '#fff' } : k < adim && { backgroundColor: '#7FB2FF' }]} />)}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Önceki adım" disabled={adim === 0} onPress={onGeri} style={[s.ok, s.geri, adim === 0 && { opacity: 0.35 }]}><Text style={{ color: '#fff', fontSize: 18 }}>←</Text></Pressable>
        {son
          ? <Pressable accessibilityRole="button" accessibilityLabel="Rakamı yerleştir" onPress={onYerlestir} style={({ pressed }) => [s.ok, s.uygula, pressed && { opacity: 0.9 }]}><Text style={[s.okYazi, { color: R.turuncuYazi }]}>Yerleştir ✓</Text></Pressable>
          : <Pressable accessibilityRole="button" accessibilityLabel="Sonraki adım" onPress={onIleri} style={({ pressed }) => [s.ok, s.ileri, pressed && { opacity: 0.9 }]}><Text style={[s.okYazi, { color: R.lacivert }]}>Devam →</Text></Pressable>}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  panel: { borderRadius: 18, padding: 8, gap: 6, overflow: 'hidden', shadowColor: '#0B2545', shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
  araclar: { flexDirection: 'row', gap: 6 },
  arac: { flex: 1, minHeight: 56, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', gap: 3 },
  aracAcik: { backgroundColor: 'rgba(127,178,255,0.22)', borderColor: '#7FB2FF', borderWidth: 2 },
  aracYazi: { fontFamily: Y.yari, fontSize: 12.5, color: ACIK },
  anahtar: { width: 20, height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center' },
  anahtarTop: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff', marginLeft: 2 },
  ipucu: { backgroundColor: '#F3F7FF', borderWidth: 0, shadowColor: '#8FA9CF', shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 0, height: 3 } },
  ipucuMaskot: { width: 28, height: 28, borderRadius: 9, backgroundColor: R.acik, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  sayac: { position: 'absolute', top: -6, right: 4, minWidth: 20, height: 20, borderRadius: 10, backgroundColor: R.turuncu, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  sayacYazi: { fontFamily: Y.kalin, fontSize: 11, color: R.turuncuYazi },
  rakamlar: { flexDirection: 'row' },
  rakam: { borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', shadowColor: '#8FA9CF', shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  rakamEtkin: { backgroundColor: R.acik, borderWidth: 3, borderColor: R.maviAcik },
  rakamBitti: { backgroundColor: 'rgba(255,255,255,0.06)', shadowOpacity: 0, elevation: 0 },
  rakamYazi: { fontFamily: Y.yari, fontSize: 25, color: R.mavi },
  cizgi: { position: 'absolute', left: '26%', right: '26%', bottom: 6, height: 3, borderRadius: 2, backgroundColor: '#DCE7F6', overflow: 'hidden' },
  cizgiDolu: { height: '100%', backgroundColor: R.maviAcik, borderRadius: 2 },
  etiket: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)' },
  etiketYazi: { fontFamily: Y.kalin, fontSize: 12.5, color: ACIK },
  kapat: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  balon: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 12, gap: 4 },
  balonUc: { position: 'absolute', left: -7, top: '50%', width: 14, height: 14, marginTop: -7, backgroundColor: '#fff', borderRadius: 3, transform: [{ rotate: '45deg' }] },
  balonBaslik: { fontFamily: Y.kalin, fontSize: 16, color: R.lacivert },
  balonMetin: { fontFamily: Y.normal, fontSize: 14, lineHeight: 20, color: '#3B4B63' },
  nokta: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.22)' },
  ok: { height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  geri: { width: 48, backgroundColor: 'rgba(255,255,255,0.1)' },
  ileri: { flex: 1, backgroundColor: '#fff', shadowColor: '#8FA9CF', shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 0, height: 3 } },
  uygula: { flex: 1, backgroundColor: R.turuncu, shadowColor: R.turuncuGolge, shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 0, height: 3 } },
  okYazi: { fontFamily: Y.kalin, fontSize: 16 },
});
