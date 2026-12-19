import { Ç } from '../../../bilesenler/Dil.tsx';
import { yerelMeta } from '../../../sunucu/meta.ts';
import { cevirmen } from '../../../sunucu/dil.ts';
import type { Metadata } from 'next';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../../lib/icerik/yasal.ts';
import { INSTAGRAM, INSTAGRAM_ADRESI } from '../../../lib/icerik/seo.ts';

export const generateMetadata = () => yerelMeta({ title: 'İletişim', description: 'MaviSudoku ile iletişim: genel sorular, öneriler, oyun sorunları ve kişisel veri başvuruları.', alternates: { canonical: '/iletisim' } }, '/iletisim');

const KANALLAR = [
  { baslik: 'Genel sorular, öneriler ve iş birliği', eposta: V.iletisimEposta },
  { baslik: 'Oyun sorunları', eposta: V.destekEposta, not: 'Sorunun yaşandığı sayfanın adresini ve bulmaca numarasını yazarsanız daha hızlı yardımcı olabiliriz.' },
  { baslik: 'Kişisel veriler (KVKK başvuruları)', eposta: V.kvkkEposta },
];

export default async function Iletisim() {
  const ç = await cevirmen();
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], [ç('İletişim'), '/iletisim']]} baslik={ç('İletişim')} aciklama={ç('Size en kısa sürede dönmeye çalışırız. Konuya göre doğru adrese yazmanız işleri hızlandırır.')} />
      <div style={{ display: 'grid', gap: 12 }}>
        {KANALLAR.map((k) => (
          <section key={k.baslik} className="kart" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-.015em' }}><Ç>{k.baslik}</Ç></h2>
            <p style={{ marginTop: 6 }}><a href={`mailto:${k.eposta}`} style={{ fontSize: 17 }}><Ç>{k.eposta}</Ç></a></p>
            {k.not && <p className="kucuk" style={{ marginTop: 6 }}><Ç>{k.not}</Ç></p>}
          </section>
        ))}
        {INSTAGRAM_ADRESI && (
          <section className="kart" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-.015em' }}>Instagram</h2>
            <p style={{ marginTop: 6 }}><a href={INSTAGRAM_ADRESI} target="_blank" rel="noopener" style={{ fontSize: 17 }}>@<Ç>{INSTAGRAM}</Ç></a></p>
            <p className="kucuk" style={{ marginTop: 6 }}><Ç>Günün bulmacaları, ipuçları ve yenilikler için bizi takip edin; mesajla da ulaşabilirsiniz.</Ç></p>
          </section>
        )}
      </div>
      <section className="makale" style={{ marginTop: 40 }}>
        <h2><Ç>Veri sorumlusu</Ç></h2>
        <p>{sorumluAdi()}{V.adres ? <><br /><Ç>{V.adres}</Ç></> : null}{V.mersis ? <><br /><Ç>MERSİS:</Ç> <Ç>{V.mersis}</Ç></> : null}{V.kep ? <><br />KEP: <Ç>{V.kep}</Ç></> : null}</p>
      </section>
    </main>
  );
}
