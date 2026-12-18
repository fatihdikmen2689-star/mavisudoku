/**
 * Açıklamalı ipucu: tahtadaki duruma göre en kolay mantıklı adımı bulur ve iki adımda anlatır.
 * Sıra: son boş hücre → tek aday → gizli tekli → (hiçbiri yoksa) doğrudan aç.
 * Yanlış girilmiş rakamlar boş sayılır. Yeri oyun belirler: aynı kolaylıktaki adaylardan biri rastgele seçilir.
 */
import type { Duzen } from './izgara.ts';

export interface IpucuAdimi { baslik: string; metin: string; vurgu: number[]; engel?: number[]; hedefGoster?: boolean }
export interface IpucuPlani { hucre: number; rakam: number; teknik: 'son' | 'tek' | 'gizli' | 'ac'; adimlar: IpucuAdimi[] }

/** İpucu metinleri; site başka dillerde kendi kalıbını verir (varsayılan Türkçe) */
export interface IpucuMetinleri {
  sonBos: string; tekAday: string; gizliTekli: string; ipucu: string;
  birimAdi: readonly string[]; birimYonelme: readonly string[];
  son1: (birim: string) => string; son2: (v: number) => string;
  tek1: string; tek2: (varOlan: string, v: number) => string;
  gizli1: (yon: string, v: number) => string; gizli2: (v: number) => string;
  ac: (v: number) => string;
}

export const IPUCU_TURKCE: IpucuMetinleri = {
  sonBos: 'Son Boş Hücre', tekAday: 'Tek Aday', gizliTekli: 'Gizli Tekli', ipucu: 'İpucu',
  birimAdi: ['satırı', 'sütunu', 'kutuyu'], birimYonelme: ['satıra', 'sütuna', 'kutuya'],
  son1: (b) => `Haydi **bu ${b}** inceleyelim`,
  son2: (v) => `Sadece bir boş hücre kaldı ve **${v}**, bu hücreye yerleştirilebilecek tek sayıdır`,
  tek1: 'Bu hücrenin **satırına, sütununa ve kutusuna** bakalım',
  tek2: (x, v) => `${x} zaten var. Bu hücreye gelebilecek **tek rakam ${v}**`,
  gizli1: (y, v) => `Bu ${y} bakalım: **${v}** nereye gelebilir?`,
  gizli2: (v) => `Diğer boş hücrelerin satırında, sütununda ya da kutusunda zaten ${v} var. **${v} yalnızca bu hücreye** gelebilir`,
  ac: (v) => `Burada ileri bir teknik gerekiyor. Bu hücreyi senin için açalım: **${v}**`,
};

export function ipucuPlani(bulmaca: number[], girilen: number[], cozum: number[], d: Duzen, _secili = -1, rastgele: () => number = Math.random, m: IpucuMetinleri = IPUCU_TURKCE): IpucuPlani | null {
  const sec1 = <T,>(a: T[]): T => a[Math.floor(rastgele() * a.length)];
  const n = d.n;
  const deger = bulmaca.map((v, i) => v || (girilen[i] === cozum[i] ? girilen[i] : 0));
  const bosMu = (i: number) => !deger[i];
  const bos = deger.map((_, i) => i).filter(bosMu);
  if (!bos.length) return null;
  const birimTuru = (k: number) => (k < n ? 0 : k < 2 * n ? 1 : 2); // birimler: satırlar, sütunlar, kutular
  const adaylar = (i: number) => {
    const var_ = new Set(d.komsular[i].map((j) => deger[j]).filter(Boolean));
    return Array.from({ length: n }, (_, k) => k + 1).filter((v) => !var_.has(v));
  };

  // 1) Son boş hücre: bir birimde tek boşluk
  const sonAdaylari: { i: number; k: number }[] = [];
  d.birimler.forEach((b, k) => { const bb = b.filter(bosMu); if (bb.length === 1) sonAdaylari.push({ i: bb[0], k }); });
  if (sonAdaylari.length) {
    const sec = sec1(sonAdaylari);
    const t = birimTuru(sec.k), v = cozum[sec.i];
    return {
      hucre: sec.i, rakam: v, teknik: 'son',
      adimlar: [
        { baslik: m.sonBos, metin: m.son1(m.birimAdi[t]), vurgu: d.birimler[sec.k] },
        { baslik: m.sonBos, metin: m.son2(v), vurgu: d.birimler[sec.k], hedefGoster: true },
      ],
    };
  }

  // 2) Tek aday: hücreye tek bir rakam gelebiliyor
  const tekler = bos.filter((i) => { const a = adaylar(i); return a.length === 1 && a[0] === cozum[i]; });
  if (tekler.length) {
    const i = sec1(tekler);
    const a = adaylar(i);
    {
      const komsu = d.komsular[i];
      const varOlan = [...new Set(komsu.map((j) => deger[j]).filter(Boolean))].sort((x, y) => x - y);
      return {
        hucre: i, rakam: a[0], teknik: 'tek',
        adimlar: [
          { baslik: m.tekAday, metin: m.tek1, vurgu: [i, ...komsu] },
          { baslik: m.tekAday, metin: m.tek2(varOlan.join(', '), a[0]), vurgu: [i, ...komsu.filter((j) => deger[j])], hedefGoster: true },
        ],
      };
    }
  }

  // 3) Gizli tekli: bir birimde bir rakam tek bir hücreye gelebiliyor (önce kutular)
  const sira = [...d.birimler.keys()].sort((a, b) => (birimTuru(b) === 2 ? 1 : 0) - (birimTuru(a) === 2 ? 1 : 0));
  const bulunan: { i: number; k: number; v: number }[] = [];
  for (const k of sira) {
    const b = d.birimler[k];
    for (let v = 1; v <= n; v++) {
      if (b.some((j) => deger[j] === v)) continue;
      const yer = b.filter((j) => bosMu(j) && adaylar(j).includes(v));
      if (yer.length === 1 && cozum[yer[0]] === v) bulunan.push({ i: yer[0], k, v });
    }
  }
  if (bulunan.length) {
    const sec = sec1(bulunan);
    const t = birimTuru(sec.k), b = d.birimler[sec.k];
    // Diğer boş hücreleri engelleyen (aynı rakamı içeren) hücreler
    const engel = new Set<number>();
    for (const j of b) if (bosMu(j) && j !== sec.i) { const e = d.komsular[j].find((x) => deger[x] === sec.v); if (e !== undefined) engel.add(e); }
    return {
      hucre: sec.i, rakam: sec.v, teknik: 'gizli',
      adimlar: [
        { baslik: m.gizliTekli, metin: m.gizli1(m.birimYonelme[t], sec.v), vurgu: b, engel: [...engel] },
        { baslik: m.gizliTekli, metin: m.gizli2(sec.v), vurgu: b, engel: [...engel], hedefGoster: true },
      ],
    };
  }

  // 4) İleri teknik gerekiyor: hücreyi doğrudan aç
  const i = sec1(bos);
  return {
    hucre: i, rakam: cozum[i], teknik: 'ac',
    adimlar: [{ baslik: m.ipucu, metin: m.ac(cozum[i]), vurgu: [i], hedefGoster: true }],
  };
}

/** **kalın** işaretli metni parçalara ayırır */
export function kalinParcala(m: string): { metin: string; kalin: boolean }[] {
  return m.split('**').map((metin, k) => ({ metin, kalin: k % 2 === 1 })).filter((p) => p.metin);
}
