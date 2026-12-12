'use client';
import { useRouter } from 'next/navigation';

/** Rastgele yeni kazık sudoku (numara tıklanınca seçilir) */
export function KazikYeni({ seviye }: { seviye: 'kolay' | 'zor' }) {
  const router = useRouter();
  const ac = () => {
    const t = Math.floor(Math.random() * 2 ** 31) + 1;
    router.push(`/kazik-sudoku?${new URLSearchParams({ ...(seviye === 'kolay' ? { seviye } : {}), b: String(t) })}`);
  };
  return <button type="button" onClick={ac} style={{ border: 0, cursor: 'pointer', background: 'none', color: 'var(--mavi)', fontSize: 14, padding: '8px 4px' }}>Yeni bulmaca ›</button>;
}
