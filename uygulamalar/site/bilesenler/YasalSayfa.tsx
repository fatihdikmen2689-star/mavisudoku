import { Ç } from './Dil.tsx';
import { cevirmen } from '../sunucu/dil.ts';
import { Bag as Link } from './Dil.tsx';
import { SON_GUNCELLEME, eksikBilgiVar } from '../lib/icerik/yasal.ts';
import { ldMetni, yolVerisi } from '../lib/icerik/seo.ts';

/** Yasal metin sayfalarının ortak düzeni */
export async function YasalSayfa({ baslik, ozet, bolumler, adres, children }: { baslik: string; ozet: string; bolumler: { id: string; ad: string }[]; adres?: string; children: React.ReactNode }) {
  const ç = await cevirmen();
  return (
    <main className="kap-dar" style={{ padding: '64px 22px 96px' }}>
      <article className="makale">
        <h1 className="h1" style={{ color: 'var(--metin)' }}><Ç>{baslik}</Ç></h1>
        <p className="giris-metni" style={{ marginTop: 14 }}><Ç>{ozet}</Ç></p>
        <p className="kucuk" style={{ marginBottom: 18 }}><Ç>Son güncelleme:</Ç> <Ç>{SON_GUNCELLEME}</Ç></p>
        {eksikBilgiVar() && <p className="uyari" role="note" style={{ marginBottom: 18 }}><Ç>Bu metin yayına alınmadan önce veri sorumlusunun adı ve adresi eklenecek.</Ç></p>}
        <nav aria-label={ç('İçindekiler')} className="icindekiler">
          <b><Ç>İçindekiler</Ç></b>
          <ol>{bolumler.map((b) => <li key={b.id}><a href={`#${b.id}`}><Ç>{b.ad}</Ç></a></li>)}</ol>
        </nav>
        {children}
        <p className="kucuk" style={{ marginTop: 32 }}>
          <Ç>Diğer metinler:</Ç> <Link href="/gizlilik"><Ç>Gizlilik ve KVKK</Ç></Link> · <Link href="/cerezler"><Ç>Çerez politikası</Ç></Link> · <Link href="/kullanim-kosullari"><Ç>Kullanım koşulları</Ç></Link>
        </p>
      </article>
      {adres && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(yolVerisi([['MaviSudoku', '/'], [baslik, adres]])) }} />}
    </main>
  );
}
