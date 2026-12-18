/** Bilgisayarda oyun panelinde klavye kısayolları kartı (telefonda gizli).
 *  Yalnızca oyunun gerçekten tanıdığı tuşları gösterir; ipucu tuşu olmayan oyunlarda (Kazık) H satırı çıkmaz. */
export function KlavyeKart({ n = 9, ipucu = true }: { n?: number; ipucu?: boolean }) {
  const satirlar: [string[], string][] = [
    [[`1–${n}`], 'Rakam yaz'],
    [['← ↑ ↓ →'], 'Hücre seç'],
    [['N'], 'Not aç/kapat'],
    [['⌫'], 'Sil'],
    ...(ipucu ? ([[['H'], 'İpucu']] as [string[], string][]) : []),
    [['Ctrl', 'Z'], 'Geri al'],
  ];
  return (
    <div className="klavye-kart" aria-label="Klavye kısayolları">
      <span className="klavye-kart-bas">Klavye kısayolları</span>
      <ul>
        {satirlar.map(([tuslar, ne]) => (
          <li key={ne}>
            <span className="klavye-tuslar">{tuslar.map((t) => <kbd key={t}>{t}</kbd>)}</span>
            <span>{ne}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
