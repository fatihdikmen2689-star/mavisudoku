/** Durağan sudoku ızgarası (önizleme, örnek, makale şekli). Sunucuda çizilir. */
export function MiniIzgara({ bulmaca, cozum, vurgu = [], hedef = [], boyutPx, etiket, yaziBoyu }: {
  bulmaca: string;
  /** Verilirse boş hücrelere mavi çözüm rakamları yazılır */
  cozum?: string;
  vurgu?: number[];
  hedef?: number[];
  boyutPx?: number;
  etiket?: string;
  yaziBoyu?: string;
}) {
  const n = Math.round(Math.sqrt(bulmaca.length));
  const kh = n === 9 ? 3 : 2, kg = n === 4 ? 2 : 3;
  const v = new Set(vurgu), h = new Set(hedef);
  return (
    <div className="mini-izgara" role="img" aria-label={etiket ?? `${n}×${n} sudoku`}
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, maxWidth: boyutPx, fontSize: yaziBoyu ?? (n === 9 ? 'clamp(10px, 2.2vw, 20px)' : 'clamp(14px, 3vw, 26px)') }}>
      {[...bulmaca].map((c, i) => {
        const r = Math.floor(i / n), s = i % n;
        const sinif = [
          (s + 1) % kg === 0 && s < n - 1 ? 'sk' : '', (r + 1) % kh === 0 && r < n - 1 ? 'ak' : '',
          s === n - 1 ? 'sonS' : '', r === n - 1 ? 'sonA' : '',
          h.has(i) ? 'hedef' : v.has(i) ? 'vurgu' : '',
          c === '0' && cozum ? 'cozum' : '',
        ].filter(Boolean).join(' ');
        const deger = c !== '0' ? c : cozum ? cozum[i] : '';
        return <span key={i} className={sinif}>{deger}</span>;
      })}
    </div>
  );
}
