import Link from 'next/link';
import { SON_GUNCELLEME, eksikBilgiVar } from '../lib/icerik/yasal.ts';
import { ldMetni, yolVerisi } from '../lib/icerik/seo.ts';

/** Yasal metin sayfalarının ortak düzeni */
export function YasalSayfa({ baslik, ozet, bolumler, adres, children }: { baslik: string; ozet: string; bolumler: { id: string; ad: string }[]; adres?: string; children: React.ReactNode }) {
  return (
    <main className="kap-dar" style={{ padding: '64px 22px 96px' }}>
      <article className="makale">
        <h1 className="h1" style={{ color: 'var(--metin)' }}>{baslik}</h1>
        <p className="giris-metni" style={{ marginTop: 14 }}>{ozet}</p>
        <p className="kucuk" style={{ marginBottom: 18 }}>Son güncelleme: {SON_GUNCELLEME}</p>
        {eksikBilgiVar() && <p className="uyari" role="note" style={{ marginBottom: 18 }}>Bu metin yayına alınmadan önce veri sorumlusunun adı ve adresi eklenecek.</p>}
        <nav aria-label="İçindekiler" className="icindekiler">
          <b>İçindekiler</b>
          <ol>{bolumler.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.ad}</a></li>)}</ol>
        </nav>
        {children}
        <p className="kucuk" style={{ marginTop: 32 }}>
          Diğer metinler: <Link href="/gizlilik">Gizlilik ve KVKK</Link> · <Link href="/cerezler">Çerez politikası</Link> · <Link href="/kullanim-kosullari">Kullanım koşulları</Link>
        </p>
      </article>
      {adres && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], [baslik, adres]])) }} />}
    </main>
  );
}
