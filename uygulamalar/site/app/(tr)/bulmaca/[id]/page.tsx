import { dilAl } from '../../../../sunucu/dil.ts';
import { yol } from '../../../../lib/dil/yollar.ts';
import { Ç } from '../../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../../sunucu/dil.ts';
import { Bag as Link } from '../../../../bilesenler/Dil.tsx';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SeviyeOyun } from '../../../../bilesenler/SeviyeOyun.tsx';
import { Reklam } from '../../../../bilesenler/Reklam.tsx';
import { SeviyeSekmesi } from '../../../../bilesenler/SeviyeSekmesi.tsx';
import { numaraliBulmaca } from '../../../../sunucu/bulmaca.ts';
import { SEVIYE, noSeviyesi, oynaYolu } from '../../../../lib/seviye.ts';

const noOku = (id: string) => (/^\d{1,7}$/.test(id) ? Number(id) : NaN);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const no = noOku((await params).id);
  if (!Number.isFinite(no)) return {};
  const ç = await cevirmen();
  const dil = await dilAl();
  const ad = ç(SEVIYE[noSeviyesi(no)].ad);
  return {
    title: ç('{0} sudoku #{1}', ad, no),
    description: ç('{0} seviye sudoku bulmacası #{1}. Ücretsiz online oyna; not modu ve açıklamalı ipucu ile.', ad, no),
    // Her numara ayrı bir sayfa: arama motorlarında seviye sayfası öne çıksın
    robots: { index: false, follow: true },
    alternates: { canonical: yol(dil, { tur: 'seviye', seviye: noSeviyesi(no) }) },
  };
}

export default async function BulmacaSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const ç = await cevirmen();
  const no = noOku((await params).id);
  if (!Number.isFinite(no)) notFound();
  const b = numaraliBulmaca(no);
  if (!b) notFound();
  const cocuk = SEVIYE[b.seviye].cocuk;
  return (
    <main className="kap-genis oyun-sayfa">
      <SeviyeSekmesi aktif={b.seviye} />
      <SeviyeOyun key={b.kimlik} ilk={b} adresle />
      {!cocuk && <Reklam yer="icerik" bicim="yatay" dis={{ marginTop: 72 }} />}
      <section style={{ marginTop: 64, maxWidth: 760 }}>
        <h1 className="h3"><Ç>{SEVIYE[b.seviye].ad}</Ç> <Ç>sudoku ·</Ç> <Ç>{b.baslik}</Ç></h1>
        <p className="orta-metin" style={{ marginTop: 10, fontSize: 17 }}><Ç>Bu bulmacanın bağlantısını paylaşırsan arkadaşın da aynı bulmacayı çözer.</Ç> {b.seviye === 'ekstrem' ? ç('Tek bir çözümü vardır; bilinen teknikler bir noktada yetmez, aday zincirleri kurman gerekir.') : ç('Tek bir çözümü vardır ve tahmin gerektirmez.')}</p>
        <p style={{ marginTop: 18 }}><Link href={oynaYolu(b.seviye)} className="bag"><Ç>{SEVIYE[b.seviye].ad}</Ç> <Ç>sudoku sayfası</Ç></Link></p>
      </section>
    </main>
  );
}
