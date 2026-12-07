import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Duzen } from '@mavisudoku/motor';
import { R, Y } from '../lib/tema.ts';

/** İpucu anlatımı sırasında tahta boyaması (web ile aynı): bakılan hücreler aydınlanır, engel rakamlar mavi rozet, hedef turuncu halka */
export interface IpucuBoya { hedef: number; rakam: number; hedefGoster: boolean; vurgu: number[]; engel: number[] }

export interface TahtaProps {
  d: Duzen; boyut: number; bulmaca: number[]; girilen: number[]; notlar: number[]; cozum: number[];
  secili: number; hataGoster: boolean; ayniVurgula: boolean; kapali?: boolean; onSec: (i: number) => void;
  /** Yanlış rakamın satır/sütun/kutudaki eşleri */
  cakisma?: Set<number>;
  /** İpucuyla açılan hücreler (verilen rakam renginde görünür) */
  ipuclari?: number[];
  ipucu?: IpucuBoya | null;
}

const HATA_ZEMIN = '#FFE8D1', HATA_YAZI = '#9A4A05', CAKISMA_ZEMIN = '#FFF3E3';
const KULLANICI = '#2F7BF5';

/** Sudoku tahtası: kalın çizgiler kutuları ayırır, seçili hücrenin satır/sütun/kutusu vurgulanır */
export const Tahta = memo(function Tahta({ d, boyut, bulmaca, girilen, notlar, cozum, secili, hataGoster, ayniVurgula, kapali, onSec, cakisma, ipuclari, ipucu }: TahtaProps) {
  const n = d.n;
  const h = (boyut - 6) / n;
  const sDeger = secili >= 0 ? bulmaca[secili] || girilen[secili] : 0;
  const yazi = h * (n === 9 ? 0.55 : 0.5);
  return (
    <View style={[s.tahta, { width: boyut, height: boyut }]} accessibilityLabel="Sudoku tahtası">
      {Array.from({ length: n * n }, (_, i) => {
        const r = d.satirOf[i], c = d.sutunOf[i];
        const v = bulmaca[i] || girilen[i];
        const verilen = !!bulmaca[i];
        const ipucuHucresi = !verilen && !!ipuclari?.includes(i) && v === cozum[i];
        const yanlis = !verilen && !!v && v !== cozum[i] && hataGoster;
        const bolge = secili >= 0 && i !== secili && (r === d.satirOf[secili] || c === d.sutunOf[secili] || d.kutuOf[i] === d.kutuOf[secili]);
        const ayni = ayniVurgula && !!sDeger && i !== secili && v === sDeger;
        let zemin: string = i === secili ? R.secili : yanlis ? HATA_ZEMIN : cakisma?.has(i) ? CAKISMA_ZEMIN : ayni ? R.ayni : bolge ? R.bolge : '#fff';
        let renk: string = yanlis ? HATA_YAZI : verilen || ipucuHucresi ? R.lacivert : KULLANICI;
        let cizgi: string = R.cizgi2;
        let rozet = false, hedef = false;
        if (ipucu) {
          hedef = i === ipucu.hedef;
          rozet = !hedef && ipucu.engel.includes(i);
          const vurgu = !hedef && !rozet && ipucu.vurgu.includes(i);
          zemin = hedef ? '#FFF7EE' : rozet ? '#EEF4FF' : vurgu ? '#fff' : '#1E3558';
          renk = hedef || rozet || vurgu ? (rozet ? '#fff' : R.lacivert) : '#6E86A8';
          if (!hedef && !rozet && !vurgu) cizgi = '#2C4770';
        }
        const kalinSag = (c + 1) % d.kutuSutun === 0, kalinAlt = (r + 1) % d.kutuSatir === 0;
        return (
          <Pressable key={i} onPress={() => onSec(i)} accessibilityRole="button" disabled={!!ipucu}
            accessibilityLabel={`Satır ${r + 1}, sütun ${c + 1}, ${kapali ? 'gizli' : v || (notlar[i] ? 'notlu' : 'boş')}${verilen ? ', verilen' : ''}${yanlis ? ', hatalı' : ''}`}
            style={{
              position: 'absolute', left: 3 + c * h, top: 3 + r * h, width: h, height: h, backgroundColor: zemin,
              borderRightWidth: c === n - 1 ? 0 : kalinSag ? 2 : StyleSheet.hairlineWidth * 2,
              borderBottomWidth: r === n - 1 ? 0 : kalinAlt ? 2 : StyleSheet.hairlineWidth * 2,
              borderRightColor: kalinSag ? R.lacivert : cizgi,
              borderBottomColor: kalinAlt ? R.lacivert : cizgi,
              alignItems: 'center', justifyContent: 'center',
            }}>
            {hedef && <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderWidth: 3, borderColor: R.turuncu }]} />}
            {kapali ? null : hedef && ipucu?.hedefGoster ? (
              <Text style={{ fontSize: yazi, fontFamily: Y.yari, color: R.turuncuGolge }}>{ipucu.rakam}</Text>
            ) : v ? (
              rozet ? (
                <View style={{ width: h * 0.74, height: h * 0.74, borderRadius: h, backgroundColor: R.maviAcik, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: yazi * 0.9, fontFamily: Y.kalin, color: '#fff' }}>{v}</Text>
                </View>
              ) : <Text style={{ fontSize: yazi, fontFamily: verilen || ipucuHucresi ? Y.yari : Y.orta, color: renk }}>{v}</Text>
            ) : notlar[i] && !ipucu ? (
              <View style={{ width: h - 4, height: h - 4, flexDirection: 'row', flexWrap: 'wrap' }}>
                {Array.from({ length: n }, (_, k) => (
                  <Text key={k} style={{ width: (h - 4) / d.kutuSutun, height: (h - 4) / d.kutuSatir, textAlign: 'center', fontSize: h / (n === 9 ? 4.2 : 3.6), lineHeight: (h - 4) / d.kutuSatir, color: R.soluk, fontFamily: Y.orta }}>
                    {notlar[i] & (1 << k) ? k + 1 : ''}
                  </Text>
                ))}
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
});

const s = StyleSheet.create({
  tahta: { backgroundColor: R.lacivert, borderRadius: 10, position: 'relative', overflow: 'hidden' },
});
