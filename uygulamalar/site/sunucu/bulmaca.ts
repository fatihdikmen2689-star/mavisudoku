/** Sunucuda bulmaca üretimi. Üretim tohumludur: aynı numara her zaman aynı bulmacayı verir. */
import { bulmacaUret, SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';
import { noSeviyesi, noTohumu } from '../lib/seviye.ts';
import { gunAnahtari, gunNo, gununSeviyesi, gununTohumu } from '../lib/tarih.ts';

export interface OyunBulmacasi {
  /** Kayıt ve paylaşım anahtarı: "no:318" ya da "gun:2026-12-12" */
  kimlik: string;
  baslik: string;
  seviye: SeviyeId;
  bulmaca: string;
  cozum: string;
  no: number;
}

const onbellek = new Map<string, OyunBulmacasi>();
const sakla = (b: OyunBulmacasi) => {
  if (onbellek.size > 500) onbellek.clear();
  onbellek.set(b.kimlik, b);
  return b;
};

export function numaraliBulmaca(no: number): OyunBulmacasi | null {
  const kimlik = `no:${no}`;
  const var_ = onbellek.get(kimlik);
  if (var_) return var_;
  const seviye = noSeviyesi(no);
  const b = bulmacaUret(seviye, noTohumu(no));
  if (!b) return null;
  return sakla({ kimlik, baslik: `Bulmaca #${no}`, seviye, bulmaca: b.bulmaca, cozum: b.cozum, no });
}

export function gununBulmacasi(anahtar = gunAnahtari()): OyunBulmacasi {
  const kimlik = `gun:${anahtar}`;
  const var_ = onbellek.get(kimlik);
  if (var_) return var_;
  const seviye = gununSeviyesi(anahtar);
  const b = bulmacaUret(seviye, gununTohumu(anahtar));
  if (!b) throw new Error('Günün bulmacası üretilemedi');
  const no = gunNo(anahtar);
  return sakla({ kimlik, baslik: `Günün sudokusu #${no}`, seviye, bulmaca: b.bulmaca, cozum: b.cozum, no });
}

/** Seviye sayfasının ilk bulmacası: her gün her seviye için yeni */
export function seviyeninGunlukBulmacasi(seviye: SeviyeId, anahtar = gunAnahtari()): OyunBulmacasi {
  const k = ['mini4', 'mini6', 'kolay', 'orta', 'zor', 'uzman', 'usta', 'ekstrem'].indexOf(seviye);
  const no = (gunNo(anahtar) * 131 + 977) * 8 + k;
  const b = numaraliBulmaca(no);
  if (!b) throw new Error('Bulmaca üretilemedi');
  return b;
}

/** Günün sudokusu çözülünce açılan yeni bulmaca: günün seviyesinde, seviye sayfalarının bulmacalarından farklı */
export function gununSonrakiBulmacasi(anahtar = gunAnahtari()): OyunBulmacasi {
  const no = (gunNo(anahtar) * 131 + 978) * 8 + SEVIYE_SIRASI.indexOf(gununSeviyesi(anahtar));
  const b = numaraliBulmaca(no);
  if (!b) throw new Error('Bulmaca üretilemedi');
  return b;
}
