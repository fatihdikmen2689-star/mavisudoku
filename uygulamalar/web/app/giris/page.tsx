import { HesapSayfasi } from '../../bilesenler/HesapSayfasi.tsx';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Giriş yap' };
export default async function Giris({ searchParams }: { searchParams: Promise<{ google?: string | string[] }> }) {
  const g = (await searchParams).google;
  return <HesapSayfasi sekme="giris" googleHata={typeof g === 'string' ? g : undefined} />;
}
