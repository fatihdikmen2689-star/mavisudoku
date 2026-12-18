/** İzleme: hâlâ çözen oyuncunun tahtası, salt okunur. Verilenler koyu, girilenler mavi, yanlışlar kırmızı.
 *  yanlis: tahtayla aynı uzunlukta, yanlış hücrelerde '1' (çözüm istemciye gitmeden işaretlemek için). */
export function IzleTahta({ tahta, bulmaca, yanlis, buyuk }: { tahta: string; bulmaca: string; yanlis: string | null; buyuk?: boolean }) {
  const n = Math.round(Math.sqrt(bulmaca.length));
  const [kr, kc] = n === 9 ? [3, 3] : n === 6 ? [2, 3] : [2, 2];
  return (
    <div className={buyuk ? 'izle-tahta buyuk' : 'izle-tahta'} style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden="true">
      {[...bulmaca].map((b, i) => {
        const r = Math.floor(i / n), c = i % n, v = b !== '0' ? b : tahta[i] && tahta[i] !== '0' ? tahta[i] : '';
        const k = b !== '0' ? 'verilen' : !v ? '' : yanlis?.[i] === '1' ? 'yanlis' : 'dogru';
        return <span key={i} className={k} style={{ borderRightWidth: c % kc === kc - 1 && c < n - 1 ? 2 : undefined, borderBottomWidth: r % kr === kr - 1 && r < n - 1 ? 2 : undefined }}>{v}</span>;
      })}
    </div>
  );
}

/** Çözüm elindeyse (oda içi izleme) yanlış hücre maskesi */
export const yanlisMaskesi = (bulmaca: string, cozum: string, tahta: string) =>
  [...bulmaca].map((b, i) => (b === '0' && tahta[i] && tahta[i] !== '0' && tahta[i] !== cozum[i] ? '1' : '0')).join('');

/** Göz simgesi (izleme) */
export function GozSimge({ boyut = 18 }: { boyut?: number }) {
  return <svg width={boyut} height={boyut} viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>;
}
