import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { Maskot } from '../../../bilesenler/Maskot.tsx';
import { KayitFormu } from '../../../bilesenler/HesapFormlari.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { buYil } from '../../../sunucu/kimlik.ts';
import { bekleyenBul, rumuzOner, GOOGLE_KAYIT_CEREZ } from '../../../sunucu/google.ts';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Son adım', robots: { index: false } };

/** Google ile gelen yeni kişi: doğum yılı ve onaylar (yasal olarak gerekli); geri kalanı Google'dan dolu gelir */
export default async function GoogleKayit() {
  const oyuncu = await mevcutOyuncu();
  if (oyuncu?.tip === 'uye') redirect('/');
  const db = await veritabani();
  const b = await bekleyenBul(db, (await cookies()).get(GOOGLE_KAYIT_CEREZ)?.value);
  if (!b) redirect('/giris');
  const rumuz = await rumuzOner(db, b.ad, b.soyad, b.eposta);
  return (
    <>
      <UstMenu oyuncu={oyuncu} serit={false} />
      <main className="sayfa" style={{ maxWidth: 560, margin: '0 auto' }}>
        <section className="kart" style={{ padding: 28 }} aria-label="Google ile kayıt">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <Maskot hal="selam" boyut={56} />
            <div>
              <h1 style={{ margin: 0, fontSize: 26, color: 'var(--lacivert)' }}>Son bir adım</h1>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--soluk)' }}>Google hesabın: <strong>{b.eposta}</strong></p>
            </div>
          </div>
          <KayitFormu misafirAdi={oyuncu?.tip === 'misafir' ? oyuncu.ad : null} yil={buYil()} google={{ ad: b.ad, soyad: b.soyad, rumuz }} />
        </section>
      </main>
    </>
  );
}
