import Link from 'next/link';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { Reklam } from '../../bilesenler/Reklam.tsx';
import { Podyum } from '../../bilesenler/Podyum.tsx';
import { PuanAciklama } from '../../bilesenler/PuanAciklama.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { genelSiralama, donemMi, type Donem } from '../../sunucu/siralama.ts';
import { seriHesapla } from '../../sunucu/oyun.ts';
import { sayi } from '../../lib/bicim.ts';
import { mucadeleSiralama, GUNLUK_RAKIP_SINIRI, type MucadeleDonemi } from '../../sunucu/mucadele.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Sudoku sıralaması: en iyi oyuncular', description: 'MaviSudoku sudoku sıralaması: en çok puan toplayan oyuncular ve en çok mücadele kazananlar.', alternates: { canonical: '/siralama' } };

const SEKME: Record<Donem, string> = { gun: 'Bugün', hafta: 'Bu hafta', tum: 'Tüm zamanlar' };
const MSEKME: Record<MucadeleDonemi, string> = { ay: 'Bu ay', 'gecen-ay': 'Geçen ay', tum: 'Tüm zamanlar' };

export default async function Siralama({ searchParams }: { searchParams: Promise<{ donem?: string; ay?: string }> }) {
  const sp = await searchParams;
  if (sp.donem === 'mucadele') return <MucadeleSayfasi ay={sp.ay} />;
  const d = sp.donem;
  const donem: Donem = donemMi(d) ? d : 'hafta';
  const oyuncu = await mevcutOyuncu();
  const db = await veritabani();
  const [liste, seri] = await Promise.all([genelSiralama(db, donem, oyuncu), oyuncu ? seriHesapla(db, oyuncu) : Promise.resolve(0)]);
  const ust = liste.filter((s) => s.sira <= 100);
  const ben = liste.find((s) => s.benim && s.sira > 100);
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="siralama" seri={seri} />
      <main className="sayfa iki-sutun">
        <div className="ana-sutun">
          <header>
            <Maskot hal="mutlu" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 8px', fontSize: 34, fontWeight: 700, color: 'var(--lacivert)' }}>Genel sıralama</h1>
            <p style={{ margin: 0, fontSize: 16, color: '#3B4A60' }}>Sıralamaya giren her çözümün puanı toplanır. En kısa sürede, en az hata ve ipucuyla çözen en çok puanı alır.</p>
          </header>
          <PuanAciklama />
          <nav className="sekmeler" aria-label="Dönem" style={{ maxWidth: 480 }}>
            {(Object.keys(SEKME) as Donem[]).map((k) => <Link key={k} href={`/siralama?donem=${k}`} aria-current={k === donem ? 'page' : undefined}>{SEKME[k]}</Link>)}
            <Link href="/siralama?donem=mucadele">Mücadele</Link>
          </nav>
          <Podyum baslik={`${SEKME[donem]} ilk üç`} ilkUc={ust.slice(0, 3).map((s) => ({ ad: s.ad, deger: `${sayi(s.puan)} puan`, ben: s.benim }))} />
          <section className="kart" aria-label={`${SEKME[donem]} sıralaması`}>
            {ust.length === 0 ? <p className="bos-durum"><Maskot hal="dusunuyor" boyut={56} />Bu dönemde henüz kimse puan almadı. <Link href="/gunluk" style={{ fontWeight: 600 }}>İlk sen ol!</Link></p> : (
              <div className="tablo-kutu">
                <table className="tablo uyumlu">
                  <thead><tr><th scope="col">Sıra</th><th scope="col">Oyuncu</th><th scope="col" className="tel-gizle">Yaş</th><th scope="col">Çözülen</th><th scope="col">Puan</th></tr></thead>
                  <tbody>
                    {[...ust, ...(ben ? [ben] : [])].map((s) => (
                      <tr key={s.sira} className={s.benim ? 'ben' : undefined}>
                        <td style={{ fontWeight: 700, color: s.sira <= 3 ? '#8A4300' : undefined }}>{s.sira}</td>
                        <td style={{ fontWeight: 600 }}>{s.ad}{s.misafir && <> <span className="etiket">Misafir</span></>}{s.benim && <> <span className="etiket" style={{ background: 'var(--acik)', color: 'var(--mavi)' }}>Sen</span></>}</td>
                        <td className="tel-gizle" style={{ color: 'var(--soluk)' }}>{s.yas ?? '—'}</td>
                        <td>{sayi(s.cozulen)}</td>
                        <td style={{ fontWeight: 700, color: 'var(--mavi)' }}>{sayi(s.puan)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--soluk)' }}>Günler ve haftalar Türkiye saatine göre başlar; hafta pazartesi başlar. Oyuncular ad soyadıyla ya da rumuzuyla görünmeyi kendileri seçer.</p>
          </section>
          <Reklam yer="icerik" />
        </div>
        <aside className="yan-sutun">
          <section className="kart">
            <h2>Sıralamaya gir</h2>
            <p className="kart-alt">Her çözüm puan getirir; seri de motivasyon.</p>
            <Link className="ana-btn yan-btn" href="/gunluk"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>Günün sudokusu</Link>
          </section>
          <Reklam yer="yan" uzun />
        </aside>
      </main>
    </>
  );
}

/** En çok mücadele (arkadaşla maç) kazananlar: herkese açık, aylık */
async function MucadeleSayfasi({ ay }: { ay?: string }) {
  const donem: MucadeleDonemi = ay === 'gecen-ay' || ay === 'tum' ? ay : 'ay';
  const oyuncu = await mevcutOyuncu();
  const db = await veritabani();
  const [liste, seri] = await Promise.all([mucadeleSiralama(db, donem, oyuncu, 100), oyuncu ? seriHesapla(db, oyuncu) : Promise.resolve(0)]);
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="siralama" seri={seri} />
      <main className="sayfa iki-sutun">
        <div className="ana-sutun">
          <header>
            <Maskot hal="kutlama" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 8px', fontSize: 34, fontWeight: 700, color: 'var(--lacivert)' }}>Mücadele sıralaması</h1>
            <p style={{ margin: 0, fontSize: 16, color: '#3B4A60' }}>Arkadaşla Oyna maçlarında en çok kazananlar. Her ayın birincisi o ayın mücadele şampiyonu olur.</p>
          </header>
          <nav className="sekmeler" aria-label="Sıralama türü" style={{ maxWidth: 560 }}>
            {(Object.keys(SEKME) as Donem[]).map((k) => <Link key={k} href={`/siralama?donem=${k}`}>{SEKME[k]}</Link>)}
            <Link href="/siralama?donem=mucadele" aria-current="page">Mücadele</Link>
          </nav>
          <nav className="alt-sekmeler" aria-label="Dönem">
            {(Object.keys(MSEKME) as MucadeleDonemi[]).map((k) => <Link key={k} href={`/siralama?donem=mucadele&ay=${k}`} aria-current={k === donem ? 'page' : undefined}>{MSEKME[k]}</Link>)}
          </nav>
          <Podyum baslik={`Mücadele ilk üç, ${MSEKME[donem]}`} ilkUc={liste.slice(0, 3).map((s) => ({ ad: s.rumuz, deger: `${sayi(s.galibiyet)} galibiyet`, ben: s.ben }))} />
          <section className="kart" aria-label={`Mücadele sıralaması, ${MSEKME[donem]}`}>
            {liste.length === 0 ? <p className="bos-durum"><Maskot hal="dusunuyor" boyut={56} />Bu dönemde henüz mücadele kazanan yok. <Link href="/arkadas" style={{ fontWeight: 600 }}>İlk sen kazan!</Link></p> : (
              <div className="tablo-kutu">
                <table className="tablo uyumlu">
                  <thead><tr><th scope="col">Sıra</th><th scope="col">Oyuncu</th><th scope="col">Galibiyet</th><th scope="col">Maç</th></tr></thead>
                  <tbody>
                    {liste.map((s) => (
                      <tr key={s.sira} className={s.ben ? 'ben' : undefined}>
                        <td style={{ fontWeight: 700, color: s.sira <= 3 ? '#8A4300' : undefined }}>{s.sira === 1 && donem !== 'tum' ? '🏆' : s.sira}</td>
                        <td style={{ fontWeight: 600 }}>{s.rumuz}{s.ben && <> <span className="etiket" style={{ background: 'var(--acik)', color: 'var(--mavi)' }}>Sen</span></>}</td>
                        <td style={{ fontWeight: 700, color: 'var(--mavi)' }}>{sayi(s.galibiyet)}</td>
                        <td style={{ color: 'var(--soluk)' }}>{sayi(s.mac)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--soluk)' }}>Adil olsun diye aynı rakibe karşı bir günde en fazla {GUNLUK_RAKIP_SINIRI} galibiyet sayılır; hızı insan dışı görünen çözümler sayılmaz. Eşitlikte daha az maçla kazanan öne geçer. Aylar Türkiye saatine göre başlar. Oyuncular rumuzuyla görünür.</p>
          </section>
          <Reklam yer="icerik" />
        </div>
        <aside className="yan-sutun">
          <section className="kart">
            <h2>Şampiyon ol</h2>
            <p className="kart-alt">Rastgele bir rakiple eşleş ya da arkadaşını davet et.</p>
            <Link className="ana-btn yan-btn" href="/arkadas">Arkadaşla oyna</Link>
          </section>
          <Reklam yer="yan" uzun />
        </aside>
      </main>
    </>
  );
}
