/** Oda: bekleme salonu (koltuklar, paylaş, katıl, başlat) ve sonuç (puana göre podyum). Oyun başlayınca oyun ekranına geçer. */
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { api, ApiHatasi } from '../../lib/api.ts';
import { useOda, odaAdresi } from '../../lib/oda.ts';
import { useOturum } from '../../lib/oturum.tsx';
import { SEVIYE_UI, sayi, sureMetni } from '../../lib/bicim.ts';
import { R, Y } from '../../lib/tema.ts';
import type { OdaDurumu } from '../../lib/tipler.ts';
import { Dugme, Kart, Uyari, Yazi, Yukleniyor } from '../../bilesenler/ortak.tsx';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { LaciZemin } from '../../bilesenler/LaciZemin.tsx';

export default function OdaEkrani() {
  const { kod: k } = useLocalSearchParams<{ kod: string }>();
  const kod = String(k ?? '').toUpperCase();
  const { oyuncu } = useOturum();
  const oda = useOda(oyuncu ? kod : undefined);
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<string | null>(null);
  const d = oda.durum;
  const ben = d?.oyuncular.find((o) => o.ben);

  // Oyun başladı ve odadayım: oyun ekranına geç
  useEffect(() => {
    if (d && d.durum === 'basladi' && d.bulmacaId && ben && !ben.bitti && !d.bitti) router.replace(`/oyna/${d.seviye}?bulmaca=${d.bulmacaId}&oda=${d.kod}`);
  }, [d, ben]);

  const islem = async (islem: 'katil' | 'baslat' | 'kapat') => {
    setBekle(true); setMesaj(null);
    try {
      const v = await api<OdaDurumu>(`/api/oda/${kod}`, { govde: { islem } });
      oda.setDurum(v);
      if (islem === 'kapat' && !v.kurucuyum) router.replace('/arkadas');
    } catch (e) { setMesaj(e instanceof ApiHatasi ? e.message : 'İşlem yapılamadı.'); } finally { setBekle(false); }
  };
  const davet = () => void Share.share({ message: `MaviSudoku'da ${d ? SEVIYE_UI[d.seviye].ad : ''} sudoku odası kurdum, gel birlikte çözelim! Oda kodu: ${kod} ${odaAdresi(kod)}` }).catch(() => undefined);

  if (!d) return (<><Stack.Screen options={{ title: `Oda ${kod}` }} />{oda.hata ? <View style={{ padding: 16 }}><Uyari metin={oda.hata} /></View> : <Yukleniyor metin="Oda açılıyor…" />}</>);

  if (d.durum === 'iptal') {
    return (
      <ScrollView contentContainerStyle={s.sayfa}>
        <Stack.Screen options={{ title: 'Oda kapandı' }} />
        <Kart style={s.kart}>
          <Maskot hal="dusunuyor" boyut={72} />
          <Text style={s.baslik}>Bu oda kapandı</Text>
          <Yazi style={s.alt}>Kurucu odayı kapattı ya da uzun süre başlatılmadı.</Yazi>
          <Dugme metin="Yeni oda kur" onPress={() => router.replace('/arkadas')} style={{ alignSelf: 'stretch' }} />
        </Kart>
      </ScrollView>
    );
  }

  if (d.durum === 'basladi') {
    const bitti = d.bitti;
    const ilkUc = d.oyuncular.slice(0, 3);
    return (
      <ScrollView contentContainerStyle={s.sayfa}>
        <Stack.Screen options={{ title: 'Oda sonuçları' }} />
        <Kart style={s.kart}>
          <Maskot hal={bitti && ben?.sira === 1 ? 'kutlama' : bitti ? 'mutlu' : 'dusunuyor'} boyut={76} />
          <Text accessibilityRole="header" style={s.baslik}>{!ben ? 'Bu odada oyun başladı' : bitti ? (ben.sira === 1 ? 'Odada birincisin! 🏆' : `Odada ${ben.sira}. oldun`) : 'Bitirdin! Diğerleri hâlâ çözüyor…'}</Text>
          <Yazi style={s.alt}>{SEVIYE_UI[d.seviye].ad} · {d.oyuncular.length} kişi · kazananı puan belirler{bitti ? '' : ' · sıralama herkes bitince kesinleşir'}</Yazi>
          {bitti && ilkUc.length >= 2 && (
            <View style={s.podyum}>
              {[ilkUc[1], ilkUc[0], ilkUc[2]].filter(Boolean).map((o) => (
                <View key={o.ad} style={{ flex: 1, alignItems: 'center', gap: 3 }}>
                  <Text numberOfLines={1} style={s.podAd}>{o.ben ? 'Sen' : o.ad}</Text>
                  <Text style={s.podPuan}>{sayi(o.puan ?? 0)}</Text>
                  <View style={[s.basamak, { height: o.sira === 1 ? 92 : o.sira === 2 ? 70 : 52, backgroundColor: o.sira === 1 ? '#E0A515' : o.sira === 3 ? '#C9895A' : undefined, overflow: 'hidden' }]}>
                    {o.sira === 2 && <LaciZemin yaricap={0} />}
                    <Text style={s.basamakYazi}>{o.sira}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
          <View style={{ alignSelf: 'stretch', gap: 8 }}>
            {d.oyuncular.map((o) => (
              <View key={o.ad} style={[s.satir, o.ben && s.satirBen]}>
                <View style={[s.sira, o.sira === 1 && { backgroundColor: '#F5B82E' }, o.sira === 2 && { backgroundColor: '#C9D3E0' }, o.sira === 3 && { backgroundColor: '#E3A877' }]}><Text style={s.siraYazi}>{o.sira}</Text></View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text numberOfLines={1} style={s.satirAd}>{o.ben ? `${o.ad} (sen)` : o.ad}</Text>
                  <Text style={s.satirAlt}>{o.bitti ? `${sureMetni(o.sure ?? 0)} · ${o.hata} hata` : bitti ? 'Bitirmedi' : `Çözüyor · ${o.dogru}/${d.bosHucre}`}</Text>
                </View>
                <Text style={s.satirPuan}>{o.bitti ? sayi(o.puan ?? 0) : '—'}</Text>
              </View>
            ))}
          </View>
          <Dugme metin="Yeni oda kur" onPress={() => router.replace('/arkadas')} style={{ alignSelf: 'stretch' }} />
          <Dugme tur="ikincil" metin="Ana sayfa" onPress={() => router.replace('/')} style={{ alignSelf: 'stretch' }} kucuk />
        </Kart>
      </ScrollView>
    );
  }

  const bos = d.kapasite - d.oyuncular.length;
  return (
    <ScrollView contentContainerStyle={s.sayfa}>
      <Stack.Screen options={{ title: 'Sudoku odası' }} />
      <Kart style={s.kart}>
        <Maskot hal="selam" boyut={68} />
        <Text accessibilityRole="header" style={s.baslik}>{SEVIYE_UI[d.seviye].ad} sudoku odası</Text>
        <Yazi style={s.alt}>{d.oyuncular.length}/{d.kapasite} kişi · oda dolunca ya da kurucu başlatınca oyun başlar · kazananı puan belirler</Yazi>
        <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel={`Oda kodu ${d.kod}`}>
          {d.kod.split('').map((h, i) => <View key={i} style={s.kodHarf}><LaciZemin yaricap={10} /><Text style={s.kodYazi}>{h}</Text></View>)}
        </View>
        <View style={{ alignSelf: 'stretch', gap: 8 }}>
          {d.oyuncular.map((o) => (
            <View key={o.ad} style={[s.koltuk, o.ben && s.satirBen]}>
              <View style={s.avatar}><Text style={s.avatarYazi}>{o.ad.charAt(0).toUpperCase()}</Text></View>
              <Text numberOfLines={1} style={[s.satirAd, { flex: 1 }]}>{o.ben ? `${o.ad} (sen)` : o.ad}</Text>
              {o.kurucu && <Text style={s.cip}>Kurucu</Text>}
              {o.misafir && <Text style={s.cip}>Misafir</Text>}
            </View>
          ))}
          {Array.from({ length: bos }, (_, i) => (
            <View key={`b${i}`} style={[s.koltuk, s.koltukBos]}><View style={[s.avatar, { backgroundColor: '#DCE5F1' }]}><Text style={[s.avatarYazi, { color: '#7A889C' }]}>?</Text></View><Text style={[s.satirAlt, { flex: 1 }]}>Bekleniyor…</Text></View>
          ))}
        </View>
        {mesaj && <Uyari metin={mesaj} />}
        {ben ? (
          <View style={{ alignSelf: 'stretch', gap: 8 }}>
            <Dugme metin="Arkadaşlarını davet et" onPress={davet} />
            {d.kurucuyum && <Dugme tur="mavi" metin={d.oyuncular.length < 2 ? 'En az 2 kişi gerekli' : `${d.oyuncular.length} kişiyle şimdi başlat`} devre={bekle || d.oyuncular.length < 2} onPress={() => void islem('baslat')} />}
            <Dugme tur="ikincil" kucuk metin={d.kurucuyum ? 'Odayı kapat' : 'Odadan ayrıl'} devre={bekle} onPress={() => void islem('kapat')} />
          </View>
        ) : (
          <View style={{ alignSelf: 'stretch', gap: 8 }}>
            <Dugme metin={bos <= 0 ? 'Oda dolu' : 'Odaya katıl'} devre={bekle || bos <= 0} onPress={() => void islem('katil')} />
            <Pressable onPress={() => router.replace('/arkadas')} style={{ alignItems: 'center', padding: 8 }}><Text style={{ fontFamily: Y.orta, color: R.mavi }}>Vazgeç</Text></Pressable>
          </View>
        )}
        <Yazi style={[s.alt, { fontSize: 12.5 }]}>Odada ipucu ve duraklatma yoktur. Herkes aynı bulmacayı 5 saniyelik geri sayımdan sonra aynı anda çözer.</Yazi>
      </Kart>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  sayfa: { padding: 16, gap: 14 },
  kart: { alignItems: 'center', gap: 12, paddingVertical: 22 },
  baslik: { fontFamily: Y.kalin, fontSize: 22, color: R.lacivert, textAlign: 'center' },
  alt: { color: R.soluk, textAlign: 'center' },
  kodHarf: { width: 40, height: 50, borderRadius: 10, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  kodYazi: { fontFamily: Y.kalin, fontSize: 24, color: '#fff' },
  koltuk: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 14, backgroundColor: R.acik },
  koltukBos: { backgroundColor: '#F7F9FC', borderWidth: 1, borderStyle: 'dashed', borderColor: '#C9D6E8' },
  avatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: R.maviAcik, alignItems: 'center', justifyContent: 'center' },
  avatarYazi: { fontFamily: Y.kalin, color: '#fff', fontSize: 15 },
  cip: { fontFamily: Y.yari, fontSize: 11, color: R.soluk, backgroundColor: '#fff', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, backgroundColor: '#F7F9FC' },
  satirBen: { backgroundColor: R.acik, borderWidth: 2, borderColor: R.maviAcik },
  sira: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#DCE5F1', alignItems: 'center', justifyContent: 'center' },
  siraYazi: { fontFamily: Y.kalin, fontSize: 13, color: R.lacivert },
  satirAd: { fontFamily: Y.kalin, fontSize: 15, color: R.lacivert },
  satirAlt: { fontFamily: Y.normal, fontSize: 13, color: R.soluk },
  satirPuan: { fontFamily: Y.kalin, fontSize: 18, color: R.mavi, fontVariant: ['tabular-nums'] },
  podyum: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, alignSelf: 'stretch', paddingHorizontal: 10 },
  podAd: { fontFamily: Y.kalin, fontSize: 14, color: R.lacivert, maxWidth: '100%' },
  podPuan: { fontFamily: Y.kalin, fontSize: 13, color: R.mavi },
  basamak: { alignSelf: 'stretch', borderTopLeftRadius: 12, borderTopRightRadius: 12, borderBottomLeftRadius: 4, borderBottomRightRadius: 4, alignItems: 'center', justifyContent: 'center' },
  basamakYazi: { fontFamily: Y.kalin, fontSize: 26, color: '#fff' },
});
