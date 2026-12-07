import Link from 'next/link';
import { Maskot } from './Maskot.tsx';
import { redirect } from 'next/navigation';
import { UstMenu } from './UstMenu.tsx';
import { KayitFormu, GirisFormu, GoogleDugmesi } from './HesapFormlari.tsx';
import { googleAyarli, GOOGLE_HATALARI } from '../sunucu/google.ts';
import { mevcutOyuncu } from '../sunucu/istek.ts';
import { veritabani } from '../sunucu/db.ts';
import { oyuncuOzeti } from '../sunucu/oyun.ts';
import { buYil } from '../sunucu/kimlik.ts';

export async function HesapSayfasi({ sekme, googleHata }: { sekme: 'kayit' | 'giris'; googleHata?: string }) {
  const oyuncu = await mevcutOyuncu();
  if (oyuncu?.tip === 'uye') redirect('/');
  const ozet = await oyuncuOzeti(await veritabani(), oyuncu);
  const cozulen = Object.values(ozet.seviyeler).reduce((t, s) => t + (s?.cozulen ?? 0), 0);
  const misafirAdi = oyuncu?.tip === 'misafir' ? oyuncu.ad : null;
  return (
    <>
      <UstMenu oyuncu={oyuncu} serit={false} />
      <main className="sayfa iki-sutun" style={{ gap: 32 }}>
        <section style={{ flex: '1 1 300px', paddingTop: 12 }}>
          <Maskot hal="selam" boyut={72} className="baslik-maskot" />
          <h1 style={{ margin: '0 0 14px', fontSize: 34, lineHeight: 1.15, fontWeight: 700, color: 'var(--lacivert)' }}>Skorların kaybolmasın.</h1>
          <ul style={{ listStyle: 'none', margin: '0 0 22px', padding: 0, display: 'flex', flexDirection: 'column', gap: 14, fontSize: 16 }}>
            {['Serin ve istatistiklerin her cihazda seninle', 'Bulmacalara yorum yaz, taktiğini paylaş', 'Sıralamada ad soyadınla ya da rumuzunla görün', 'Arkadaşlarını davet et, maç yap'].map((m) => (
              <li key={m} style={{ display: 'flex', gap: 12 }}><span style={{ width: 28, height: 28, flex: 'none', borderRadius: '50%', background: 'var(--mavi)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 14 }} aria-hidden="true">✓</span>{m}</li>
            ))}
          </ul>
          {misafirAdi && cozulen > 0 && <div style={{ padding: '14px 16px', borderRadius: 14, background: '#FFF6EC', border: '1px solid #F5D2AE', fontSize: 14, color: '#5A2E00' }}><strong>{misafirAdi}</strong> olarak çözdüğün {cozulen} bulmaca{ozet.seri ? ` ve ${ozet.seri} günlük serin` : ''} hesabına aktarılacak.</div>}
        </section>
        <section className="kart" style={{ flex: '1 1 440px', padding: 28 }} aria-label="Hesap formu">
          <nav className="sekmeler" aria-label="Kayıt veya giriş">
            <Link href="/kayit" aria-current={sekme === 'kayit' ? 'page' : undefined}>Kayıt ol</Link>
            <Link href="/giris" aria-current={sekme === 'giris' ? 'page' : undefined}>Giriş yap</Link>
          </nav>
          {googleHata && Object.hasOwn(GOOGLE_HATALARI, googleHata) && <p className="uyari" role="alert" style={{ margin: '0 0 14px' }}>{GOOGLE_HATALARI[googleHata]}</p>}
          {googleAyarli() && <GoogleDugmesi metin={sekme === 'kayit' ? 'Google ile kayıt ol' : 'Google ile giriş yap'} />}
          {sekme === 'kayit' ? <KayitFormu misafirAdi={misafirAdi} yil={buYil()} /> : <GirisFormu misafirAdi={misafirAdi} />}
        </section>
      </main>
    </>
  );
}
