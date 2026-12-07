/** Arkadaşlarınla oyna: kaç kişiyle oynamak istediğini seç (2–6), oda kur; ya da oda koduyla katıl */
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';
import { api, ApiHatasi } from '../lib/api.ts';
import { SEVIYE_UI } from '../lib/bicim.ts';
import { R, Y } from '../lib/tema.ts';
import { Baslik, Dugme, Kart, Uyari, Yazi } from '../bilesenler/ortak.tsx';
import { Maskot } from '../bilesenler/Maskot.tsx';
import { LaciZemin } from '../bilesenler/LaciZemin.tsx';

export default function Arkadas() {
  const [kisi, setKisi] = useState(4);
  const [seviye, setSeviye] = useState<SeviyeId>('kolay');
  const [kod, setKod] = useState('');
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<string | null>(null);
  const temiz = kod.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const kur = async () => {
    setBekle(true); setMesaj(null);
    try { const v = await api<{ kod: string }>('/api/oda', { govde: { seviye, kapasite: kisi } }); router.replace(`/oda/${v.kod}`); }
    catch (e) { setMesaj(e instanceof ApiHatasi ? e.message : 'Oda kurulamadı.'); setBekle(false); }
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Maskot hal="selam" boyut={72} />
        <Baslik style={{ textAlign: 'center' }}>Arkadaşlarınla oyna</Baslik>
        <Yazi style={{ color: R.soluk, textAlign: 'center' }}>Aynı bulmacayı aynı anda çözün, en yüksek puanı alan kazansın. Bağlantıyı paylaş; üye olmayanlar da katılabilir.</Yazi>
      </View>
      <Kart style={{ gap: 14 }}>
        <Text style={s.etiket}>Kaç kişiyle oynamak istersin?</Text>
        <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="radiogroup">
          {[2, 3, 4, 5, 6].map((n) => (
            <Pressable key={n} accessibilityRole="radio" accessibilityState={{ checked: kisi === n }} onPress={() => setKisi(n)} style={[s.kisi, kisi === n && s.kisiSecili]}>
              {kisi === n && <LaciZemin yaricap={14} />}
              <Text style={[s.kisiSayi, kisi === n && { color: '#fff' }]}>{n}</Text>
              <Text style={[s.kisiAlt, kisi === n && { color: '#9FC2FF' }]}>kişi</Text>
            </Pressable>
          ))}
        </View>
        <Text style={s.etiket}>Seviye</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {SEVIYE_SIRASI.map((sv) => (
            <Pressable key={sv} accessibilityRole="radio" accessibilityState={{ checked: seviye === sv }} onPress={() => setSeviye(sv)} style={[s.sv, seviye === sv && { backgroundColor: R.mavi }]}>
              <Text style={[s.svYazi, seviye === sv && { color: '#fff' }]}>{SEVIYE_UI[sv].ad}</Text>
            </Pressable>
          ))}
        </View>
        {mesaj && <Uyari metin={mesaj} />}
        <Dugme metin={bekle ? 'Oda kuruluyor…' : `${kisi} kişilik oda kur`} devre={bekle} onPress={() => void kur()} />
        <View style={s.ayrac} />
        <Text style={s.etiket}>Oda kodun mu var?</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput value={kod} onChangeText={setKod} placeholder="ÖRN. K7M2QX" autoCapitalize="characters" autoCorrect={false} maxLength={8}
            accessibilityLabel="Oda kodu" style={s.kod} placeholderTextColor="#8A97AA" onSubmitEditing={() => temiz.length === 6 && router.push(`/oda/${temiz}`)} />
          <Dugme tur="ikincil" metin="Katıl" devre={temiz.length !== 6} onPress={() => router.push(`/oda/${temiz}`)} kucuk />
        </View>
      </Kart>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  etiket: { fontFamily: Y.kalin, fontSize: 14, color: R.lacivert },
  kisi: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 14, backgroundColor: R.acik, borderWidth: 1, borderColor: '#C9DBF5', overflow: 'hidden' },
  kisiSecili: { borderColor: R.lacivert },
  kisiSayi: { fontFamily: Y.kalin, fontSize: 24, color: R.lacivert },
  kisiAlt: { fontFamily: Y.yari, fontSize: 12, color: R.soluk },
  sv: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#F2F6FC' },
  svYazi: { fontFamily: Y.yari, fontSize: 14, color: R.lacivert },
  ayrac: { height: 1, backgroundColor: '#E4EBF5' },
  kod: { flex: 1, minWidth: 0, width: 0, minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: '#C9DBF5', paddingHorizontal: 14, fontFamily: Y.kalin, fontSize: 17, letterSpacing: 2, color: R.lacivert, backgroundColor: '#fff' },
});
