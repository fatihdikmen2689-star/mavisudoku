import Link from 'next/link';
import { Maskot } from '../../../bilesenler/Maskot.tsx';
import { Reklam } from '../../../bilesenler/Reklam.tsx';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../../bilesenler/UstMenu.tsx';
import { MiniIzgara } from '../../../bilesenler/MiniIzgara.tsx';
import { GeriSayim } from '../../../bilesenler/GeriSayim.tsx';
import { YorumFormu } from '../../../bilesenler/YorumFormu.tsx';
import { mevcutOyuncu } from '../../../sunucu/istek.ts';
import { veritabani } from '../../../sunucu/db.ts';
import { bulmacaBilgisi, bulmacaSiralamasi, oyunDurumu, seriHesapla } from '../../../sunucu/oyun.ts';
import { yorumlar } from '../../../sunucu/yorum.ts';
import { sureMetni, sayi, SEVIYE_UI } from '../../../lib/bicim.ts';

export const dynamic = 'force-dynamic';

const kimlikNo = async (params: Promise<{ id: string }>) => {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const id = await kimlikNo(params);
  if (!id) return {};
  const b = await bulmacaBilgisi(await veritabani(), id);
  return b ? { title: `Bulmaca #${b.id} · ${SEVIYE_UI[b.seviye].ad} sudoku`, description: `${SEVIYE_UI[b.seviye].ad} seviyede sudoku. ${b.cozulme} kişi çözdü. Sıralamada yerini gör, taktiğini yorumlarda paylaş.`, alternates: { canonical: `/bulmaca/${b.id}` } } : {};
}

const tarihMetni = (iso: string) => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

export default async function BulmacaSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const id = await kimlikNo(params);
  if (!id) notFound();
  const db = await veritabani();
  const b = await bulmacaBilgisi(db, id);
  if (!b) notFound();
  const oyuncu = await mevcutOyuncu();
  const [siralama, yorumListesi, durum, seri] = await Promise.all([
    bulmacaSiralamasi(db, id, oyuncu), yorumlar(db, id, oyuncu), oyunDurumu(db, oyuncu, id), oyuncu ? seriHesapla(db, oyuncu) : Promise.resolve(0),
  ]);
  const ui = SEVIYE_UI[b.seviye];
  const cocuk = b.seviye === 'mini4' || b.seviye === 'mini6'; // çocuklara yönelik: reklam yok
  const takvim = b.gunlukTarih ? (() => {
    const t = new Date(b.gunlukTarih + 'T12:00:00');
    const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('tr-TR', o).format(t);
    return { ay: f({ month: 'long' }).toLocaleUpperCase('tr'), gun: f({ day: 'numeric' }), hafta: f({ weekday: 'long' }) };
  })() : null;
  const gunluk = b.gunlukTarih ? new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(b.gunlukTarih + 'T12:00:00')) : null;

  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif={gunluk ? 'gunluk' : null} seri={seri} serit={false} />
      <main className="sayfa iki-sutun">
        <div className="ana-sutun">
          <nav aria-label="Konum" style={{ fontSize: 14, color: 'var(--soluk)' }}><Link href="/">Ana sayfa</Link> › <Link href={`/oyna/${b.seviye}`}>{ui.ad}</Link> › Bulmaca #{b.id}</nav>
          <section className={`gunluk-pano bulmaca-pano${gunluk ? ' gunun-pano' : ''}`} aria-labelledby="bulmaca-baslik">
            <div className="gp-sol">
              <div className="gp-baslik">
                {takvim && (
                  <div className="takvim" aria-hidden="true">
                    <span className="tk-ay">{takvim.ay}</span>
                    <b className="tk-gun">{takvim.gun}</b>
                    <span className="tk-hafta">{takvim.hafta}</span>
                  </div>
                )}
                <div>
                <p className="gp-tarih">{gunluk ? 'HERKESE AYNI BULMACA · BUGÜN' : `${ui.ad.toLocaleUpperCase('tr')} SUDOKU`}</p>
                <h1 id="bulmaca-baslik">{gunluk ? 'Günün Sudokusu' : `Bulmaca #${b.id}`}</h1>
                </div>
              </div>
              <div className="gp-rozetler">
                <span className="rozet">{ui.ad}</span>
                {gunluk && <span>#{b.id}</span>}
                <span><strong>{sayi(b.cozulme)}</strong> kişi çözdü</span>
                <span>Ortalama <strong>{sureMetni(b.ortalamaSure)}</strong></span>
                <span>Rekor <strong>{sureMetni(b.rekor)}</strong></span>
                <span><strong>{b.yorumSayisi}</strong> yorum</span>
              </div>
              {gunluk && <p className="gp-yazi">Bugün herkes bu bulmacayı çözüyor. Süreni gör, sıralamada yerini al. <GeriSayim /></p>}
              <div className="gp-dugmeler">
                {durum === 'bitti' ? (
                  <>
                    <span className="gp-cozuldu">✓ Bu bulmacayı çözdün</span>
                    <Link className="gp-ikincil" href={`/oyna/${b.seviye}`}>Sıradaki {ui.ad} bulmaca →</Link>
                  </>
                ) : (
                  <Link className="ana-btn" href={`/oyna/${b.seviye}?bulmaca=${b.id}`}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                    {durum === 'yarim' ? 'Kaldığın yerden devam et' : 'Çözmeye başla'}
                  </Link>
                )}
              </div>
              {durum !== 'bitti' && <p className="gp-not">{durum === 'yarim' ? 'Bu bulmacayı açmıştın; süren kaldığı yerden sayılır.' : 'Sıralamaya yalnızca ilk denemen girer.'}</p>}
            </div>
            <div className="gp-sag" aria-hidden="true">
              {gunluk
                ? <Maskot hal={durum === 'bitti' ? 'kutlama' : 'mutlu'} aksesuar={durum === 'bitti' ? 'tac' : 'dedektif'} kol={durum === 'bitti' ? undefined : 'sag'} boyut={104} className="gp-maskot gp-dedektif" />
                : <Maskot hal={durum === 'bitti' ? 'kutlama' : 'selam'} boyut={84} className="gp-maskot" />}
              <div className="gp-tahta"><MiniIzgara bulmaca={b.bulmaca} boyut={260} koyu canli /></div>
            </div>
          </section>

          <section className="kart" aria-labelledby="siralama-b">
            <h2 id="siralama-b">Bu bulmacanın sıralaması</h2>
            {siralama.length ? (
              <div className="tablo-kutu">
                <table className="tablo uyumlu">
                  <thead><tr><th scope="col">Sıra</th><th scope="col">Oyuncu</th><th scope="col" className="tel-gizle">Yaş</th><th scope="col">Süre</th><th scope="col" className="tel-gizle">Hata</th><th scope="col">Puan</th></tr></thead>
                  <tbody>
                    {siralama.map((s) => (
                      <tr key={s.sira} className={s.benim ? 'ben' : undefined}>
                        <td style={{ fontWeight: 700, color: s.sira === 1 ? '#8A4300' : undefined }}>{s.sira}</td>
                        <td style={{ fontWeight: 600 }}>{s.ad}{s.misafir && <> <span className="etiket">Misafir</span></>}{s.benim && <> <span className="etiket" style={{ background: 'var(--acik)', color: 'var(--mavi)' }}>Sen</span></>}</td>
                        <td className="tel-gizle" style={{ color: 'var(--soluk)' }}>{s.yas ?? '—'}</td>
                        <td className="sure-yazi">{sureMetni(s.sure)}</td>
                        <td className="tel-gizle">{s.hata}</td>
                        <td style={{ fontWeight: 700, color: 'var(--mavi)' }}>{sayi(s.puan)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="bos-durum"><Maskot hal="selam" boyut={56} />Henüz kimse çözmedi. İlk sıraya sen yerleş!</p>}
            <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--soluk)' }}>Oyuncular sıralamada ad soyadıyla ya da rumuzuyla görünmeyi kendileri seçer. Yaş yalnızca izin verilirse görünür. Üye olmayanlar misafir adıyla sıralamaya girer.</p>
          </section>

          {!cocuk && <Reklam yer="icerik" />}

          <section className="kart" aria-labelledby="yorum-b" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 id="yorum-b" style={{ margin: 0 }}>Yorumlar <span style={{ fontSize: 15, color: 'var(--soluk)' }}>· {b.yorumSayisi}</span></h2>
            {oyuncu?.tip === 'uye' && durum === 'bitti' ? (
              <YorumFormu bulmacaId={b.id} />
            ) : (
              <div style={{ border: '1px dashed #B8C7DB', borderRadius: 14, padding: 16, background: '#FAFCFF', fontSize: 14, color: '#3B4A60' }}>
                {oyuncu?.tip === 'uye'
                  ? 'Yorum yazmak için önce bu bulmacayı bitir. Böylece çözüm ipuçları sadece bitirenler arasında kalır.'
                  : <>Yorum yazmak için bu bulmacayı bitirmiş ve <Link href="/kayit" style={{ fontWeight: 600 }}>üye</Link> olmalısın. Böylece çözüm ipuçları sadece bitirenler arasında kalır.</>}
              </div>
            )}
            {yorumListesi.length === 0 && <p style={{ margin: 0, color: 'var(--soluk)' }}>Henüz yorum yok.</p>}
            {yorumListesi.map((y) => (
              <article key={y.id} className="yorum">
                <span className="av" aria-hidden="true">{y.ad.charAt(0).toLocaleUpperCase('tr')}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14 }}><strong>{y.ad}</strong> <span style={{ color: 'var(--soluk)' }}>· {y.sure ? `Çözdü · ${sureMetni(y.sure)}` : 'Çözdü'} · {tarihMetni(y.tarih)}</span>{y.durum === 'onay-bekliyor' && <> <span className="etiket">Onay bekliyor</span></>}</p>
                  <p style={{ fontSize: 15, lineHeight: 1.55, marginTop: 4, whiteSpace: 'pre-wrap' }}>{y.metin}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
        <aside className="yan-sutun">
          <section className="kart">
            <h2>Daha fazla {ui.ad}</h2>
            <p className="kart-alt">Her seferinde daha önce açmadığın bir bulmaca gelir.</p>
            <Link className="ikincil-btn" href={`/oyna/${b.seviye}`} style={{ width: '100%' }}>Yeni {ui.ad} bulmaca</Link>
          </section>
          {!cocuk && <Reklam yer="yan" uzun />}
        </aside>
      </main>
    </>
  );
}
