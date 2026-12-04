import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { ozetGetir, yoneticiMi } from '../../sunucu/olcum.ts';
import { sayi } from '../../lib/bicim.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Yönetim', robots: { index: false, follow: false } };

/** Yalnızca YONETICILER ortam değişkenindeki rumuzlar görür; diğerlerine sayfa yokmuş gibi davranır */
export default async function Yonetim() {
  const o = await mevcutOyuncu();
  if (o?.tip !== 'uye' || !yoneticiMi(o.rumuz)) notFound();
  const db = await veritabani();
  const { gunler, sayfalar } = await ozetGetir(db, 14);
  const [t] = await db.sorgu<{ uye: number; misafir: number; cozulen: number; mac: number }>(
    `SELECT (SELECT count(*) FROM kullanicilar)::int AS uye, (SELECT count(*) FROM misafirler)::int AS misafir,
            (SELECT count(*) FROM oyunlar WHERE bitis IS NOT NULL)::int AS cozulen, (SELECT count(*) FROM maclar WHERE durum = 'basladi')::int AS mac`);
  const top = gunler.reduce((a, g) => ({ ziyaretci: a.ziyaretci + g.ziyaretci, basla: a.basla + g.oyunBasla, bitir: a.bitir + g.oyunBitir, kayit: a.kayit + g.kayit }), { ziyaretci: 0, basla: 0, bitir: 0, kayit: 0 });
  const oran = (a: number, b: number) => (b ? `%${Math.round((a / b) * 100)}` : '—');
  return (
    <>
      <UstMenu oyuncu={o} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <header>
          <h1 style={{ margin: '0 0 6px', fontSize: 30, color: 'var(--lacivert)' }}>Yönetim paneli</h1>
          <p style={{ margin: 0, color: 'var(--soluk)' }}>Son 14 gün. Çerezsiz ölçüm: kişiler izlenmez, yalnızca günlük sayılar tutulur.</p>
        </header>
        <section className="kart">
          <h2>Genel</h2>
          <dl className="ist" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            <div><dt>Üye</dt><dd>{sayi(t.uye)}</dd></div>
            <div><dt>Misafir</dt><dd>{sayi(t.misafir)}</dd></div>
            <div><dt>Çözülen bulmaca</dt><dd>{sayi(t.cozulen)}</dd></div>
            <div><dt>Oynanan maç</dt><dd>{sayi(t.mac)}</dd></div>
            <div><dt>14 gün ziyaretçi</dt><dd>{sayi(top.ziyaretci)}</dd></div>
            <div><dt>Bitirme oranı</dt><dd>{oran(top.bitir, top.basla)}</dd></div>
            <div><dt>Ziyaretçi → kayıt</dt><dd>{oran(top.kayit, top.ziyaretci)}</dd></div>
          </dl>
        </section>
        <section className="kart">
          <h2>Günlere göre</h2>
          <div className="tablo-kutu">
            <table className="tablo">
              <thead><tr><th scope="col">Gün</th><th scope="col">Ziyaretçi</th><th scope="col">Sayfa</th><th scope="col">Oyun açılan</th><th scope="col">Çözülen</th><th scope="col">Kayıt</th><th scope="col">Maç</th><th scope="col">PDF</th><th scope="col">Paylaşım</th></tr></thead>
              <tbody>
                {gunler.map((g) => (
                  <tr key={g.gun}><td style={{ fontWeight: 600 }}>{g.gun}</td><td>{sayi(g.ziyaretci)}</td><td>{sayi(g.sayfa)}</td><td>{sayi(g.oyunBasla)}</td><td>{sayi(g.oyunBitir)}</td><td>{sayi(g.kayit)}</td><td>{sayi(g.mac)}</td><td>{sayi(g.pdf)}</td><td>{sayi(g.paylasim)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="kart">
          <h2>En çok görüntülenen sayfalar</h2>
          {sayfalar.length === 0 ? <p className="kart-alt">Henüz veri yok.</p> : (
            <div className="tablo-kutu"><table className="tablo"><thead><tr><th scope="col">Sayfa</th><th scope="col">Görüntülenme</th></tr></thead>
              <tbody>{sayfalar.map((s) => <tr key={s.yol}><td>{s.yol}</td><td>{sayi(s.sayi)}</td></tr>)}</tbody></table></div>
          )}
        </section>
      </main>
    </>
  );
}
