import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { OyunEkrani } from '../../../bilesenler/OyunEkrani.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { macDurumu } from '../../../sunucu/mac.ts';
import { OyunHatasi } from '../../../sunucu/oyun.ts';
import { HikayePaylas } from '../../../bilesenler/HikayePaylas.tsx';
import { Maskot } from '../../../bilesenler/Maskot.tsx';
import { MacSiralamasi } from '../../../bilesenler/MacSiralamasi.tsx';
import { SEVIYE_UI } from '../../../lib/bicim.ts';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Maç', robots: { index: false } };

const MESAJ = { bekliyor: 'Arkadaşın daveti henüz kabul etmedi.', reddedildi: 'Davet reddedildi.', iptal: 'Davet iptal edildi.', 'suresi-doldu': 'Davetin süresi doldu.', basladi: 'Maç bulunamadı.' } as const;

export default async function MacSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const oyuncu = await mevcutOyuncu();
  if (oyuncu?.tip !== 'uye') redirect('/giris');
  let d;
  try {
    d = await macDurumu(await veritabani(), oyuncu, id);
  } catch (e) {
    if (e instanceof OyunHatasi && e.durum === 404) notFound();
    throw e;
  }
  if (d.durum !== 'basladi' || !d.bulmacaId) {
    return (
      <>
        <UstMenu oyuncu={oyuncu} aktif="arkadas" serit={false} />
        <main className="sayfa"><section className="kart" style={{ maxWidth: 560, margin: '30px auto', textAlign: 'center', padding: 36 }}>
          <h1 style={{ margin: '0 0 10px', fontSize: 26, fontWeight: 700, color: 'var(--lacivert)' }}>{MESAJ[d.durum]}</h1>
          <Link className="ana-btn" href="/arkadas">Arkadaşla oyna sayfasına dön</Link>
        </section></main>
      </>
    );
  }
  // Bitmiş maç (ya da benim bitirdiğim maç) tekrar açılınca: oyun değil sonuç kartı
  if (d.ben.bitti || d.ben.ayrildi || d.bitti) {
    const k = d.sonuc === 'kazandin';
    return (
      <>
        <UstMenu oyuncu={oyuncu} aktif="arkadas" serit={false} />
        <main className="sayfa"><section className="kart" style={{ maxWidth: 560, margin: '30px auto', textAlign: 'center', padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Maskot hal={k ? 'kutlama' : 'dusunuyor'} boyut={84} />
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: 'var(--lacivert)' }}>{d.ben.ayrildi ? 'Maçtan çıktın' : k ? `${d.rakip.rumuz} ile maçı kazandın! 🏆` : d.sonuc === 'kaybettin' ? `${d.rakip.rumuz} önce bitirdi` : 'Maç sona erdi'}</h1>
          <p style={{ margin: 0, color: 'var(--soluk)' }}>{SEVIYE_UI[d.seviye].ad}</p>
          <MacSiralamasi d={d} />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            {(k || d.sonuc === 'kaybettin') && !d.ben.ayrildi && <HikayePaylas macId={d.id} />}
            <Link className="ana-btn" href={`/arkadas?rakip=${encodeURIComponent(d.rakip.rumuz)}&seviye=${d.seviye}&gonder=1`}>Rövanş</Link>
            <Link className="ikincil-btn" href="/arkadas" style={{ minHeight: 56 }}>Arkadaşla oyna</Link>
          </div>
        </section></main>
      </>
    );
  }
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="arkadas" serit={false} />
      <OyunEkrani seviye={d.seviye} bulmacaId={d.bulmacaId} ozet={{ cozulen: 0, enIyi: null }} uye mac={{ id: d.id, rakip: d.rakip.rumuz }} />
    </>
  );
}
