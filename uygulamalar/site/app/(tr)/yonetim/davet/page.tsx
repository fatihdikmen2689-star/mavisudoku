import type { Metadata } from 'next';
import { davetBilgi } from '../../../../sunucu/yonetim.ts';
import { DavetKabul } from '../../../../bilesenler/Yonetim.tsx';

export const metadata: Metadata = { title: 'Yönetim daveti', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function DavetSayfasi({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t = '' } = await searchParams;
  const bilgi = await davetBilgi(String(t)).catch(() => null);
  return (
    <main className="kap" style={{ padding: '72px 22px 120px' }}>
      {bilgi ? (
        <DavetKabul jeton={String(t)} ad={bilgi.ad} />
      ) : (
        <div className="kart ynt-giris">
          <h1 style={{ fontSize: 22 }}>Bu davet bağlantısı geçersiz</h1>
          <p className="ynt-soluk">Bağlantının süresi dolmuş ya da daha önce kullanılmış olabilir. Paneli yöneten kişiden yeni bir davet bağlantısı iste.</p>
        </div>
      )}
    </main>
  );
}
