/**
 * Yabancı dil sayfalarının içerik paketi. Her dil (es, en, pt …) bu biçimi doldurur.
 * Metin içinde bağlantı: [görünen yazı](hedef), kalın: **yazı**.
 * hedef: ana, gunluk, kurallar, ogren, yazdir, cocuk, gizlilik, cerezler, seviye:<id>, yazi:<id>
 */
import type { SeviyeId } from '@mavisudoku/motor';
import type { SekilId } from '../../icerik/sekiller.ts';

export type Metin = string;
export type Hedef = string;

export interface Bolum {
  baslik?: string;
  /** Yasal sayfalarda içindekiler bağlantısı */
  id?: string;
  paragraflar?: Metin[];
  liste?: Metin[];
  numarali?: boolean;
  tablo?: { basliklar: string[]; satirlar: Metin[][] };
  sekil?: SekilId;
  /** Şeklin altındaki açıklama (Türkçe aslının çevirisi) */
  sekilAciklama?: string;
  not?: Metin;
  /** Çerez sayfasında tercih düğmesi */
  tercihDugmesi?: boolean;
}

export interface Yazi {
  baslik: string;
  seoBaslik?: string;
  kisaAd: string;
  seviye: SeviyeId;
  ozet: string;
  giris: string;
  bolumler: Bolum[];
}

export interface Meta { baslik: string; aciklama: string }

export interface Icerik {
  site: { baslik: string; aciklama: string; anahtar: string[]; sonGuncelleme: string };
  ana: Meta & {
    h1: string; alt: string; gunlukEtiket: string;
    kisayol: { ust: string; b: string; m: string; hedef: Hedef }[];
    yeniBulmacaya: string;
    nasilBaslik: string; nasilMetin: string;
    kurallar: { b: string; m: string }[];
    kurallarBag: string; ornekBag: string;
    siraBaslik: string; siraMetin: string; senDe: string;
    nedirBaslik: string; nedir: Metin[];
    yazilar: { hedef: Hedef; b: string; m: string }[];
    tumYazilar: string;
    sss: { s: string; c: string }[];
    sonBaslik: string; sonDugme: string; sonBag: string;
  };
  seviye: Record<SeviyeId, Meta & { h1: string; paragraflar: Metin[]; baglantilar: [string, Hedef, string][]; ek?: Bolum[] }>;
  seviyeOrtak: { nasil: (ad: string) => string; rehberler: (ad: string) => string; kurallar: string; gunluk: string };
  gunluk: Meta & {
    h1: string; yeniBulmacaya: string; siraBaslik: string; seriBaslik: string; seriMetin: string;
    nedirBaslik: string; nedir: Metin[]; gunlerBaslik: string; gunlerMetin: string; gunSutun: string; seviyeSutun: string;
    /** Pazartesi'den Pazar'a */
    gunler: string[]; son: Metin;
  };
  kurallar: Meta & { h1: string; ozet: string; bolumler: Bolum[]; sekiller: [string, string, string]; dugme: string };
  ogren: Meta & { h1: string; ozet: string; teknikler: string; rehberBaslik: string; kurallarKart: { b: string; m: string } };
  /** Türkçe yazı kimliği → çeviri */
  yazilar: Record<string, Yazi>;
  yaziOrtak: { rehber: string; teknik: (seviye: string) => string; simdiDene: string; simdiMetin: (seviye: string) => string; oyna: (seviye: string) => string; siradakiYazi: string; siradakiTeknik: string };
  yazdir: Meta & {
    h1: string; ozet: string; cocukUst: string; cocukBaslik: string; cocukMetin: string;
    seviyeUst: string; seviyeBaslik: string; seviyeMetin: string; bugun: string; kolay: string;
    bolumler: Bolum[];
  };
  cocuk: Meta & { yazi: Yazi; oynaBaslik: string; oynaMetin: string };
  gizlilik: Meta & { h1: string; ozet: string; bolumler: Bolum[] };
  cerezler: Meta & { h1: string; ozet: string; bolumler: Bolum[] };
  yasal: { sonGuncelleme: string; icindekiler: string; diger: string };
  bulmaca: { baslik: (no: number) => string; aciklama: string };
  bulunamadi: { h1: string; metin: string; ana: string; gunluk: string };
}
