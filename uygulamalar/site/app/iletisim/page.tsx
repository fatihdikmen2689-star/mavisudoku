import type { Metadata } from 'next';
import { SayfaBasi } from '../../bilesenler/Bolumler.tsx';
import { VERI_SORUMLUSU as V, sorumluAdi } from '../../lib/icerik/yasal.ts';

export const metadata: Metadata = { title: 'İletişim', description: 'MaviSudoku ile iletişim: genel sorular, öneriler, oyun sorunları ve kişisel veri başvuruları.', alternates: { canonical: '/iletisim' } };

const KANALLAR = [
  { baslik: 'Genel sorular, öneriler ve iş birliği', eposta: V.iletisimEposta },
  { baslik: 'Oyun sorunları', eposta: V.destekEposta, not: 'Sorunun yaşandığı sayfanın adresini ve bulmaca numarasını yazarsanız daha hızlı yardımcı olabiliriz.' },
  { baslik: 'Kişisel veriler (KVKK başvuruları)', eposta: V.kvkkEposta },
];

export default function Iletisim() {
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['İletişim', '/iletisim']]} baslik="İletişim" aciklama="Size en kısa sürede dönmeye çalışırız. Konuya göre doğru adrese yazmanız işleri hızlandırır." />
      <div style={{ display: 'grid', gap: 12 }}>
        {KANALLAR.map((k) => (
          <section key={k.eposta} className="kart" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-.015em' }}>{k.baslik}</h2>
            <p style={{ marginTop: 6 }}><a href={`mailto:${k.eposta}`} style={{ fontSize: 17 }}>{k.eposta}</a></p>
            {k.not && <p className="kucuk" style={{ marginTop: 6 }}>{k.not}</p>}
          </section>
        ))}
      </div>
      <section className="makale" style={{ marginTop: 40 }}>
        <h2>Veri sorumlusu</h2>
        <p>{sorumluAdi()}{V.adres ? <><br />{V.adres}</> : null}{V.mersis ? <><br />MERSİS: {V.mersis}</> : null}{V.kep ? <><br />KEP: {V.kep}</> : null}</p>
      </section>
    </main>
  );
}
