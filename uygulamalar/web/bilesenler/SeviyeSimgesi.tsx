/** Seviyenin ızgara boyunu gösteren küçük simge: 4×4, 6×6 ya da 9×9 kutu çizgileri */
export function SeviyeSimgesi({ n }: { n: number }) {
  const kS = n === 9 ? 3 : 2, kW = n === 4 ? 2 : 3, h = 36 / n;
  const ince: string[] = [], kalin: string[] = [];
  for (let i = 1; i < n; i++) {
    const p = (2 + i * h).toFixed(2);
    (i % kW === 0 ? kalin : ince).push(`M${p} 2V38`);
    (i % kS === 0 ? kalin : ince).push(`M2 ${p}H38`);
  }
  return (
    <span className="sk-simge" aria-hidden="true">
      <svg viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" rx="6" /><path className="i" d={ince.join('')} /><path className="k" d={kalin.join('')} /></svg>
      <span>{n}×{n}</span>
    </span>
  );
}
