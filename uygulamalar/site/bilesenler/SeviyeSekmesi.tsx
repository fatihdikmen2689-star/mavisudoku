import Link from 'next/link';
import { SEVIYE, SEVIYE_SIRASI, type SeviyeId } from '../lib/seviye.ts';

export function SeviyeSekmesi({ aktif }: { aktif?: SeviyeId }) {
  return (
    <nav aria-label="Seviye" className="seviye-sekme">
      {SEVIYE_SIRASI.map((s) => (
        <Link key={s} href={`/oyna/${s}`} aria-current={s === aktif ? 'page' : undefined}>{SEVIYE[s].ad}</Link>
      ))}
    </nav>
  );
}
