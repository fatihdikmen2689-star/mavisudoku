/**
 * Türkçe metni dile çevirir. Sözlük, Türkçe metnin kendisiyle anahtarlanır (boşluklar tek boşluğa indirilir).
 * Değişken yerleri {0}, {1} … ile yazılır: ç('Yenisi {0} sonra', sure).
 * Sözlükte olmayan metin Türkçe kalır (test/sozluk.test.ts eksikleri bulur).
 */
export type Sozluk = Record<string, string>;
export const anahtar = (m: string) => m.replace(/\s+/g, ' ').trim();
export type Cevirici = (m: string, ...d: unknown[]) => string;

export function cevirici(s: Sozluk | null): Cevirici {
  return (m, ...d) => {
    if (typeof m !== 'string') return m;
    const k = anahtar(m);
    let t = (s && s[k]) ?? k;
    if (d.length) t = t.replace(/\{(\d+)\}/g, (x, i) => String(d[+i] ?? x));
    // Baştaki/sondaki boşluk korunur ("Yenisi " + sayaç)
    const bas = /^\s/.test(m) ? ' ' : '', son = /\s$/.test(m) && m.trim() ? ' ' : '';
    return bas + t + son;
  };
}
