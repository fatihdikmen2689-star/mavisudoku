import Link from 'next/link';
import { UstMenu } from './UstMenu.tsx';
import { mevcutOyuncu } from '../sunucu/istek.ts';
import { SON_GUNCELLEME, eksikBilgiVar } from '../lib/yasal.ts';

/** Yasal metin sayfalarının ortak düzeni: başlık, güncelleme tarihi, içindekiler ve metin */
export async function YasalSayfa({ baslik, ozet, bolumler, children }: {
  baslik: string; ozet: string; bolumler: { id: string; ad: string }[]; children: React.ReactNode;
}) {
  return (
    <>
      <UstMenu oyuncu={await mevcutOyuncu()} />
      <main className="sayfa">
        <article className="makale yasal" style={{ margin: '0 auto', maxWidth: 820 }}>
          <h1>{baslik}</h1>
          <p className="giris-metni">{ozet}</p>
          <p style={{ fontSize: 14, color: 'var(--soluk)', margin: '0 0 18px' }}>Son güncelleme: {SON_GUNCELLEME}</p>
          {eksikBilgiVar() && (
            <p className="uyari" role="note">Bu metin yayına alınmadan önce veri sorumlusunun adı ve adresi eklenecek.</p>
          )}
          <nav aria-label="İçindekiler" className="kart" style={{ margin: '0 0 24px' }}>
            <strong style={{ display: 'block', marginBottom: 6, color: 'var(--lacivert)' }}>İçindekiler</strong>
            <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 4 }}>
              {bolumler.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.ad}</a></li>)}
            </ol>
          </nav>
          {children}
          <p style={{ marginTop: 32, fontSize: 14, color: 'var(--soluk)' }}>
            Diğer metinler: <Link href="/gizlilik">Gizlilik ve KVKK aydınlatma metni</Link> · <Link href="/cerezler">Çerez politikası</Link> · <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
          </p>
        </article>
      </main>
    </>
  );
}
