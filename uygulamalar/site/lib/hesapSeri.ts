'use client';
/** Hesaba bağlı günlük seri (tarayıcı tarafı). Giriş yapılmışsa bu cihazın günleri hesaba eklenir, hesabın serisi döner; misafirde null. */
import type { SeriOzeti } from '../sunucu/seri.ts';
import { istatistikOku } from './kayit.ts';

export type { SeriOzeti };

let bekleyen: Promise<SeriOzeti | null> | null = null;

export function hesapSerisi(): Promise<SeriOzeti | null> {
  if (!bekleyen) {
    bekleyen = fetch('/api/seri', { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ gunler: istatistikOku().gunler }) })
      .then((x) => (x.ok ? x.json() : { seri: null }))
      .then((x: { seri: SeriOzeti | null }) => x.seri ?? null)
      .catch(() => null);
    // Aynı sayfadaki parçalar tek istek paylaşır; sonraki bakışta yeniden sorulur
    bekleyen.finally(() => setTimeout(() => { bekleyen = null; }, 5000));
  }
  return bekleyen;
}
