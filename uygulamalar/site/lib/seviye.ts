/** Seviyelerin sitede görünen bilgileri ve bulmaca numaralandırma */
import { SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';

export { SEVIYE_SIRASI };
export type { SeviyeId };

export interface SeviyeBilgi {
  ad: string;
  /** Kısa teknik açıklaması */
  teknik: string;
  /** Ortalama süre etiketi */
  sure: string;
  aciklama: string;
  cocuk: boolean;
}

export const SEVIYE: Record<SeviyeId, SeviyeBilgi> = {
  mini4: { ad: 'Mini 4×4', teknik: 'Tarama', sure: 'Çocuklar', aciklama: 'Yalnızca 1–4. Çocuklar ve ilk kez deneyenler için.', cocuk: true },
  mini6: { ad: 'Mini 6×6', teknik: 'Tarama, tek aday', sure: 'Çocuklar', aciklama: '1–6 rakamları. 4×4’ten sonraki adım.', cocuk: true },
  kolay: { ad: 'Kolay', teknik: 'Tarama, tek aday', sure: '~6 dk', aciklama: 'Yeni başlayanlar için. Not almadan çözülür.', cocuk: false },
  orta: { ad: 'Orta', teknik: 'Gizli tekli', sure: '~10 dk', aciklama: 'Gizli tekliler ve biraz not.', cocuk: false },
  zor: { ad: 'Zor', teknik: 'İşaretleme, çıplak çift', sure: '~15 dk', aciklama: 'İşaretleme ve aday çiftleri gerekir.', cocuk: false },
  uzman: { ad: 'Uzman', teknik: 'Gizli çift ve üçlüler', sure: '~22 dk', aciklama: 'Deneyimli oyuncular için.', cocuk: false },
  usta: { ad: 'Usta', teknik: 'X-Wing, XY-Wing', sure: '~30 dk', aciklama: 'İleri teknikler gerekir.', cocuk: false },
  ekstrem: { ad: 'Ekstrem', teknik: 'Zincirler ve ötesi', sure: '40 dk +', aciklama: 'Tekniklerin yetmediği en zorlar.', cocuk: false },
};

export const seviyeMi = (s: unknown): s is SeviyeId => typeof s === 'string' && (SEVIYE_SIRASI as string[]).includes(s);

/**
 * Bulmaca numarası → seviye. Her numara tek bir bulmacaya karşılık gelir ve paylaşılabilir:
 * /bulmaca/318 herkes için aynı bulmacadır. Seviye numaranın 8'e bölümünden kalanla belirlenir.
 */
export const noSeviyesi = (no: number): SeviyeId => SEVIYE_SIRASI[((no % 8) + 8) % 8];

/** Verilen seviyede rastgele bir bulmaca numarası (1 000–999 999 arası) */
export function rastgeleNo(seviye: SeviyeId, rastgele: () => number = Math.random): number {
  const k = SEVIYE_SIRASI.indexOf(seviye);
  const taban = 125 + Math.floor(rastgele() * 124_000);
  return taban * 8 + k;
}

/** Numaradan kararlı tohum */
export const noTohumu = (no: number): number => (Math.imul(no ^ 0x5bd1e995, 2654435761) >>> 0) ^ 0x2f6b;

/** Seviyenin oyun sayfası adresi: kolay → /kolay-sudoku-oyna, mini4 → /4x4-sudoku-oyna */
export const oynaYolu = (seviye: SeviyeId): string =>
  `/${seviye === 'mini4' ? '4x4' : seviye === 'mini6' ? '6x6' : seviye}-sudoku-oyna`;

/** Adres parçasından seviye: "kolay-sudoku-oyna" → kolay; eşleşmezse null */
export const yoldanSeviye = (parca: string): SeviyeId | null =>
  SEVIYE_SIRASI.find((s) => oynaYolu(s) === `/${parca}`) ?? null;
