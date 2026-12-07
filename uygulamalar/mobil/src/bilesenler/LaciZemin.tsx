/** Web'deki üst menü ve kontrol paneliyle aynı zemin: sol üstten mavi ışıltı + lacivert geçiş (SVG ile) */
import { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

export function LaciZemin({ yaricap = 22 }: { yaricap?: number }) {
  // Her kullanımın kendi gradyan kimliği: web'de gizli ekrandaki aynı kimlikli tanım çizilemez
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#123A75" /><Stop offset="0.5" stopColor="#0E2F5E" /><Stop offset="1" stopColor="#0B2545" />
        </LinearGradient>
        <RadialGradient id={`r${id}`} cx="0.1" cy="0" rx="0.9" ry="0.7" fx="0.1" fy="0">
          <Stop offset="0" stopColor="#2F7BF5" stopOpacity="0.55" /><Stop offset="0.65" stopColor="#2F7BF5" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" rx={yaricap} fill={`url(#g${id})`} />
      <Rect x="0" y="0" width="100%" height="100%" rx={yaricap} fill={`url(#r${id})`} />
    </Svg>
  );
}
