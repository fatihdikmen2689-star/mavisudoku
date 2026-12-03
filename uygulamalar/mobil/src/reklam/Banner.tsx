import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { BIRIM } from './ayar.ts';
import { reklamHazirMi, reklamDinle } from './durum.ts';
import { kisiselReklam, tercihDinle } from './tercih.ts';

/** Ekranın altına sabitlenen uyarlanabilir şerit reklam. Onay yoksa hiçbir şey göstermez. */
export function Banner() {
  const [hazir, setHazir] = useState(reklamHazirMi());
  const [hata, setHata] = useState(false);
  const [kisisel, setKisisel] = useState(kisiselReklam());
  useEffect(() => reklamDinle(setHazir), []);
  useEffect(() => tercihDinle(setKisisel), []);
  if (!hazir || hata) return null;
  return (
    <View style={{ alignItems: 'center', backgroundColor: '#fff' }} accessibilityLabel="Reklam">
      <BannerAd key={kisisel ? 'k' : 'n'} unitId={BIRIM.banner} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} requestOptions={{ requestNonPersonalizedAdsOnly: !kisisel }} onAdFailedToLoad={() => setHata(true)} />
    </View>
  );
}
