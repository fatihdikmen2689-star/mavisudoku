/**
 * Kare — MaviSudoku maskotu (web'deki SVG'nin aynısı, react-native-svg ile).
 * Hareket: hafif nefes; kutlamada zıplama; mutluyken dans; arada göz kırpar. "Hareketi azalt" açıksa durur.
 */
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

export type MaskotHali = 'selam' | 'mutlu' | 'kutlama' | 'dusunuyor' | 'uzgun';
const KOYU = '#0B2545';

export function Maskot({ hal = 'mutlu', boyut = 110 }: { hal?: MaskotHali; boyut?: number }) {
  const deger = useRef(new Animated.Value(0)).current;
  const [kirp, setKirp] = useState(false);
  useEffect(() => {
    let dongu: Animated.CompositeAnimation | null = null;
    let iptal = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((azalt) => {
      if (azalt || iptal) return;
      const sure = hal === 'kutlama' ? 450 : hal === 'mutlu' ? 500 : 1600;
      dongu = Animated.loop(Animated.sequence([
        Animated.timing(deger, { toValue: 1, duration: sure, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(deger, { toValue: 0, duration: sure, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]));
      dongu.start();
    });
    const t = setInterval(() => { setKirp(true); setTimeout(() => setKirp(false), 140); }, 4200);
    return () => { iptal = true; dongu?.stop(); clearInterval(t); };
  }, [hal, deger]);

  const donusum = hal === 'kutlama'
    ? [{ translateY: deger.interpolate({ inputRange: [0, 1], outputRange: [0, -boyut * 0.1] }) }]
    : hal === 'mutlu'
      ? [{ rotate: deger.interpolate({ inputRange: [0, 1], outputRange: ['-5deg', '5deg'] }) }]
      : [{ translateY: deger.interpolate({ inputRange: [0, 1], outputRange: [0, -boyut * 0.02] }) }];
  const yukari = hal === 'kutlama';
  const dus = hal === 'dusunuyor';
  return (
    <Animated.View style={{ width: boyut, height: boyut * 1.1, transform: donusum }} accessibilityLabel="MaviSudoku maskotu Kare" accessible>
      <Svg viewBox="0 0 120 132" width={boyut} height={boyut * 1.1}>
        <Ellipse cx="60" cy="124" rx="34" ry="5" fill={KOYU} opacity={0.14} />
        <Ellipse cx="44" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        <Ellipse cx="76" cy="110" rx="10" ry="6" fill="#1D5FD1" />
        <Path d={yukari ? 'M22 60 Q8 46 12 30' : 'M22 70 Q9 78 13 92'} stroke="#2F7BF5" strokeWidth={9} strokeLinecap="round" fill="none" />
        <Path d={yukari || hal === 'selam' ? 'M98 60 Q112 46 108 30' : dus ? 'M98 72 Q106 80 84 84' : 'M98 70 Q111 78 107 92'} stroke="#2F7BF5" strokeWidth={9} strokeLinecap="round" fill="none" />
        <Rect x="18" y="18" width="84" height="90" rx="26" fill="#2F7BF5" />
        <Rect x="18" y="62" width="84" height="46" rx="26" fill="#2A6FE0" />
        <Rect x="18" y="18" width="84" height="60" rx="26" fill="#3485FA" />
        <Path d="M46 24V102M74 24V102M24 47H96M24 78H96" stroke="#fff" strokeOpacity={0.16} strokeWidth={2} />
        <Ellipse cx="34" cy="74" rx="7" ry="4.5" fill="#FF9DB4" opacity={0.75} />
        <Ellipse cx="86" cy="74" rx="7" ry="4.5" fill="#FF9DB4" opacity={0.75} />
        {kirp ? (
          <G><Path d="M35 56h20M65 56h20" stroke={KOYU} strokeWidth={3.5} strokeLinecap="round" /></G>
        ) : (
          <G>
            <Ellipse cx="45" cy="55" rx="11" ry="13" fill="#fff" />
            <Ellipse cx="75" cy="55" rx="11" ry="13" fill="#fff" />
            <Circle cx={dus ? 49 : 46} cy={dus ? 50 : 57} r={dus ? 6 : 6.5} fill={KOYU} />
            <Circle cx={dus ? 79 : 76} cy={dus ? 50 : 57} r={dus ? 6 : 6.5} fill={KOYU} />
            <Circle cx={dus ? 51 : 48} cy={dus ? 48 : 54} r={2.2} fill="#fff" />
            <Circle cx={dus ? 81 : 78} cy={dus ? 48 : 54} r={2.2} fill="#fff" />
          </G>
        )}
        {hal === 'uzgun' && <Path d="M35 40 L52 44 M85 40 L68 44" stroke={KOYU} strokeWidth={3} strokeLinecap="round" />}
        {hal === 'kutlama' ? (
          <G><Path d="M48 73 Q60 92 72 73 Z" fill={KOYU} /><Path d="M53 82 Q60 88 67 82 Q60 79 53 82 Z" fill="#FF7E95" /></G>
        ) : (
          <Path d={hal === 'uzgun' ? 'M51 82 Q60 75 69 82' : dus ? 'M54 79 Q60 77 67 80' : 'M49 74 Q60 85 71 74'} stroke={KOYU} strokeWidth={3.5} strokeLinecap="round" fill="none" />
        )}
        {hal === 'kutlama' && (
          <G fill="#FFC93D">
            <Path d="M10 14l2.4 5 5.4.7-4 3.7 1 5.3-4.8-2.6-4.8 2.6 1-5.3-4-3.7 5.4-.7z" />
            <Path d="M108 8l2 4.2 4.6.6-3.4 3.1.9 4.5-4.1-2.2-4.1 2.2.9-4.5-3.4-3.1 4.6-.6z" />
            <Circle cx="114" cy="40" r="3" /><Circle cx="6" cy="44" r="2.5" />
          </G>
        )}
        {dus && <G fill="#fff" stroke="#C9D6E8" strokeWidth={1.5}><Circle cx="104" cy="22" r="4" /><Circle cx="112" cy="12" r="6" /></G>}
      </Svg>
    </Animated.View>
  );
}
