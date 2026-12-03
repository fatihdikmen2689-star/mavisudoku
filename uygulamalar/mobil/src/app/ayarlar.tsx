/** Ayarlar: kişiselleştirilmiş reklam tercihi ve yasal metinler */
import { useEffect, useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { R, Y } from '../lib/tema.ts';
import { Baslik, Kart, Yazi } from '../bilesenler/ortak.tsx';
import { kisiselReklam, kisiselReklamAyarla, tercihiYukle } from '../reklam/tercih.ts';
import { gizlilikTercihleriniAc } from '../reklam/Baslatici';

const BAGLANTILAR = [
  ['Gizlilik politikası ve KVKK aydınlatma metni', '/gizlilik'],
  ['Çerez politikası', '/cerezler'],
  ['Kullanım koşulları', '/kullanim-kosullari'],
  ['İletişim', '/iletisim'],
] as const;

export default function Ayarlar() {
  const [kisisel, setKisisel] = useState(kisiselReklam());
  useEffect(() => { void tercihiYukle().then(setKisisel); }, []);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
      <Kart>
        <Baslik>Reklam tercihleri</Baslik>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={{ fontFamily: Y.yari, fontSize: 15, color: R.lacivert }}>Kişiselleştirilmiş reklamlar</Text>
            <Yazi style={{ color: R.soluk, fontSize: 13, lineHeight: 19 }}>
              Açarsan Google, cihazının reklam kimliğini kullanarak ilgi alanlarına göre reklam gösterebilir. Kapalıyken yalnızca kişiselleştirilmemiş reklam gösterilir. Mini seviyelerde hiç reklam yoktur.
            </Yazi>
          </View>
          <Switch value={kisisel} accessibilityLabel="Kişiselleştirilmiş reklamlar"
            onValueChange={(v) => { setKisisel(v); void kisiselReklamAyarla(v); }}
            trackColor={{ true: R.maviAcik, false: '#C9D6E8' }} thumbColor={Platform.OS === 'android' ? '#fff' : undefined} />
        </View>
        <Pressable accessibilityRole="button" onPress={() => void gizlilikTercihleriniAc()}>
          <Text style={{ fontFamily: Y.yari, color: R.mavi, paddingVertical: 6 }}>Google onay ayarlarını aç</Text>
        </Pressable>
      </Kart>
      <Kart>
        <Baslik>Yasal metinler</Baslik>
        {BAGLANTILAR.map(([ad, yol]) => (
          <Pressable key={yol} accessibilityRole="link" onPress={() => void Linking.openURL(`https://mavisudoku.com${yol}`)} style={{ paddingVertical: 10 }}>
            <Text style={{ fontFamily: Y.yari, color: R.mavi, fontSize: 15 }}>{ad}</Text>
          </Pressable>
        ))}
      </Kart>
    </ScrollView>
  );
}
