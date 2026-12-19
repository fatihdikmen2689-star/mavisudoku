/** Sayfaların gerçek içerik tarihleri (git'ten üretilen tablodan). Bilinmiyorsa undefined. */
import { KAYNAK_TARIHLERI } from './sayfa-tarihleri.ts';

const tarihler = (kaynaklar: string[], i: 0 | 1) => kaynaklar.map((k) => KAYNAK_TARIHLERI[k]?.[i]).filter((x): x is string => !!x).sort();

/** Kaynakların en son değiştiği an (site haritası lastmod, makale dateModified) */
export const sonDegisiklik = (...kaynaklar: string[]): string | undefined => tarihler(kaynaklar, 1).at(-1);

/** Kaynakların ilk yayın anı (makale datePublished) */
export const ilkYayin = (...kaynaklar: string[]): string | undefined => tarihler(kaynaklar, 0)[0];

/** Yabancı dil sayfa türünün kaynak dosyaları */
export function dilKaynaklari(dil: string, tur: string, trYolu?: string | null): string[] {
  const s = (ad: string) => `app/(dunya)/_sayfalar/${ad}.tsx`;
  const ana = `lib/dil/icerik/${dil}.ts`;
  const sozluk = `lib/dil/sozluk/${dil}.json`;
  // Türkçesiyle aynı çizilen sayfalar: Türkçe sayfa klasörü + dilin sözlüğü
  const tr = trYolu ? (trYolu === '/' ? 'app/(tr)/page.tsx' : `app/(tr)/${trYolu.split('/')[1]}`) : null;
  switch (tur) {
    case 'ana': return ['app/(tr)/page.tsx', ana, sozluk];
    case 'seviye': return ['app/(tr)/_seviye', ana, sozluk];
    case 'gunluk': case 'yazdir': case 'ek': case 'pdf': case 'bulmaca': case 'blog': return [...(tr ? [tr] : []), sozluk];
    case 'kurallar': return [s('Kurallar'), ana];
    case 'ogren': return [s('Ogren'), ana, `lib/dil/icerik/${dil}-yazilar.ts`];
    case 'yazi': return [s('Ogren'), `lib/dil/icerik/${dil}-yazilar.ts`];
    case 'cocuk': return [s('Ogren'), ana, `lib/dil/icerik/${dil}-yazilar.ts`];
    case 'gizlilik': case 'cerezler': return [s('Yasal'), `lib/dil/icerik/${dil}-yasal.ts`];
    default: return [];
  }
}
