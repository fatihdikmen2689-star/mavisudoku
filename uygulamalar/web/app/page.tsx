import Link from 'next/link';
import { Maskot } from '../bilesenler/Maskot.tsx';
import { SeviyeSimgesi } from '../bilesenler/SeviyeSimgesi.tsx';
import { Reklam } from '../bilesenler/Reklam.tsx';
import { SEVIYE_SIRASI, SEVIYELER } from '@mavisudoku/motor';
import { UstMenu } from '../bilesenler/UstMenu.tsx';
import { MiniIzgara } from '../bilesenler/MiniIzgara.tsx';
import { HosGeldin } from '../bilesenler/Kutlama.tsx';
import { mevcutOyuncu } from '../sunucu/istek.ts';
import { veritabani } from '../sunucu/db.ts';
import { oyuncuOzeti, gununBulmacasi, bulmacaBilgisi, bulmacaSiralamasi } from '../sunucu/oyun.ts';
import { aylikSampiyon } from '../sunucu/mucadele.ts';
import { HikayePaylas } from '../bilesenler/HikayePaylas.tsx';
import { sureMetni, sayi, SEVIYE_UI, TARIH_BICIMI } from '../lib/bicim.ts';
import type { Metadata } from 'next';
import { ANA_SAYFA_SSS, anaSayfaVerisi, ldMetni } from '../lib/seo.ts';

export const metadata: Metadata = {
  title: { absolute: 'Sudoku (su doku) oyna: ücretsiz online sudoku · MaviSudoku' },
  description: 'Ücretsiz online sudoku (su doku) oyna ve çöz. Kolay, orta, zor ve uzman seviyede her gün yeni sudoku; çocuklar için 4×4 ve 6×6 mini sudoku, arkadaşlarınla canlı sudoku yarışı. Üyelik gerekmez.',
  alternates: { canonical: '/' },
};

export const dynamic = 'force-dynamic';

export default async function AnaSayfa() {
  const db = await veritabani();
  const oyuncu = await mevcutOyuncu();
  const ozet = await oyuncuOzeti(db, oyuncu);
  const gunlukId = await gununBulmacasi(db);
  const gunluk = (await bulmacaBilgisi(db, gunlukId))!;
  const enHizlilar = (await bulmacaSiralamasi(db, gunlukId, oyuncu, 5));
  const sampiyon = await aylikSampiyon(db, oyuncu);
  const sonSeviye = ozet.yarim?.seviye ?? 'kolay';

  return (
    <>
      <UstMenu oyuncu={oyuncu} seri={ozet.seri} aktif="ana" />
      {oyuncu?.tip === 'uye' && <HosGeldin ad={oyuncu.rumuz} seri={ozet.seri} />}
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <section className="gunluk-pano" aria-labelledby="hero-baslik">
          <div className="gp-sol">
            <p className="gp-tarih">{TARIH_BICIMI.format(new Date()).toLocaleUpperCase('tr')}</p>
            <h1 id="hero-baslik"><span className="gp-h1-ust">Ücretsiz online sudoku oyna<span className="gorunmez">: </span></span>Günün Sudokusu</h1>
            <div className="gp-rozetler">
              <span className="rozet">{SEVIYE_UI[gunluk.seviye].ad}</span>
              <span><strong>{sayi(gunluk.cozulme)}</strong> kişi çözdü</span>
              <span>Rekor <strong>{sureMetni(gunluk.rekor)}</strong></span>
            </div>
            <p className="gp-yazi">Herkese aynı bulmaca. Çöz, süreni bugünün sıralamasında gör; her gün yeni bir tane.</p>
            <div className="gp-dugmeler">
              <Link className="ana-btn" href={`/bulmaca/${gunlukId}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                Günün sudokusunu çöz
              </Link>
              <Link className="gp-ikincil" href={`/oyna/${sonSeviye}`}>Hemen oyna · {SEVIYE_UI[sonSeviye].ad}</Link>
            </div>
          </div>
          <Link className="gp-sag" href={`/bulmaca/${gunlukId}`} aria-label={`Günün sudokusu: ${SEVIYE_UI[gunluk.seviye].ad}`}>
            <Maskot hal="selam" boyut={84} className="gp-maskot" />
            <div className="gp-tahta"><MiniIzgara bulmaca={gunluk.bulmaca} boyut={280} koyu canli /></div>
          </Link>
        </section>

        {ozet.yarim && (
          <Link className="devam-serit" href={`/oyna/${ozet.yarim.seviye}`}>
            <span className="ds-ikon"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
            <span className="ds-metin"><strong>Kaldığın yerden devam et</strong><span>{SEVIYE_UI[ozet.yarim.seviye].ad} · Bulmaca #{ozet.yarim.bulmacaId} · {gecenZaman(ozet.yarim.acilis)} başladın</span></span>
            <span className="ds-ok" aria-hidden="true">→</span>
          </Link>
        )}

        {sampiyon && (
          <div className={`sampiyon-serit${sampiyon.ben && sampiyon.gecenAy ? ' ben' : ''}`}>
            <span className="ss-kupa" aria-hidden="true">🏆</span>
            <Link href="/siralama?donem=mucadele" className="ss-metin">
              {sampiyon.ben && sampiyon.gecenAy
                ? <><strong>Tebrikler! {sampiyon.ay} ayının mücadele şampiyonu sensin</strong><span>{sampiyon.galibiyet} galibiyet · Mücadele sıralamasını gör</span></>
                : <><strong>{sampiyon.ay} {sampiyon.gecenAy ? 'mücadele şampiyonu' : 'ayının lideri'}: {sampiyon.rumuz}</strong><span>{sampiyon.galibiyet} galibiyet · {sampiyon.gecenAy ? 'Bu ay sen kazan' : 'Ay sonunda şampiyon olur'} →</span></>}
            </Link>
            {sampiyon.ben && sampiyon.gecenAy && <HikayePaylas sampiyon />}
          </div>
        )}


        <section id="seviyeler" aria-labelledby="seviye-baslik">
          <h2 id="seviye-baslik" style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 700, color: 'var(--lacivert)' }}>Seviyeni seç</h2>
          <div className="seviye-izgara">
            {SEVIYE_SIRASI.map((s, k) => {
              const o = ozet.seviyeler[s], sv = SEVIYELER[s];
              const devam = ozet.yarim?.seviye === s;
              return (
                <Link key={s} className={`seviye-kart${devam ? ' devam-ediyor' : ''}`} href={`/oyna/${s}`} style={{ ['--sira' as string]: k, ['--renk' as string]: SEVIYE_UI[s].renk } as React.CSSProperties}>
                  <span className="sk-ust">
                    <SeviyeSimgesi n={sv.boyut} />
                    <span className="yo-cubuk" aria-label={`Zorluk ${k + 1}/8`}>{Array.from({ length: 8 }, (_, i) => <i key={i} className={i <= k ? 'dolu' : ''} />)}</span>
                  </span>
                  <b>{SEVIYE_UI[s].ad}</b>
                  <small className="sk-aciklama">{SEVIYE_UI[s].aciklama}</small>
                  <span className="sk-bilgi">
                    {o ? <><em>{sayi(o.cozulen)} çözüm</em><em>En iyi {sureMetni(o.enIyi)}</em></> : <em>~{Math.round(sv.hedefSaniye / 60)} dk</em>}
                    {devam && <em className="sk-devam">Yarım bulmacan var</em>}
                  </span>
                  <span className="sk-oyna">{devam ? 'Devam et' : 'Oyna'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                </Link>
              );
            })}
          </div>
        </section>

        <Link className="yazdir-kart" href="/yazdirilabilir">
          <span className="yk-sayfa" aria-hidden="true">
            <svg viewBox="0 0 60 78"><rect x="1" y="1" width="58" height="76" rx="5" /><g className="yk-izgara"><rect x="10" y="14" width="40" height="40" /><path d="M20 14v40M30 14v40M40 14v40M10 24h40M10 34h40M10 44h40" /></g><path className="yk-satir" d="M10 62h28M10 68h18" /></svg>
          </span>
          <span className="yk-metin">
            <strong>Yazdırılabilir sudoku</strong>
            <span>Çocuğun için 4×4, 6×6 ve büyük kutulu 9×9 bulmacaları PDF olarak indir, kağıtta çöz. Cevap anahtarı son sayfada.</span>
          </span>
          <span className="yk-dugme">PDF hazırla</span>
        </Link>

        <Reklam yer="icerik" />

        <section style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
          <div className="kart" style={{ flex: '1 1 380px' }}>
            <h2>Bugünün en hızlıları</h2>
            <p className="kart-alt">Günün sudokusu · {SEVIYE_UI[gunluk.seviye].ad}</p>
            {enHizlilar.length ? (
              <ol className="liste-hizli">
                {enHizlilar.map((s) => (
                  <li key={s.sira} className={[s.sira === 1 ? 'ilk' : '', s.benim ? 'ben' : ''].join(' ')}>
                    <span className="no">{s.sira}</span>
                    <span className="ad">{s.ad}{s.misafir && <> <span className="etiket">Misafir</span></>}</span>
                    <span className="sure-yazi">{sureMetni(s.sure)}</span>
                  </li>
                ))}
              </ol>
            ) : <p style={{ margin: 0, color: 'var(--soluk)' }}>Bugün henüz kimse çözmedi. İlk sen ol!</p>}
            <Link href={`/bulmaca/${gunlukId}`} style={{ display: 'inline-block', marginTop: 12, fontWeight: 600, fontSize: 14, padding: '8px 0' }}>Sıralama ve yorumlar</Link>
          </div>
          <div className="kart" style={{ flex: '1 1 380px' }}>
            <h2>Sudoku öğren</h2>
            <p className="kart-alt">Takıldığın yerde işine yarayacak taktikler</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[['Sudoku nasıl oynanır? Kurallar ve örnek çözüm', 'Kolay', 'sudoku-nasil-oynanir'], ['Gizli tekli yöntemi adım adım', 'Orta', 'gizli-tekli'], ['X-Wing tekniği ile zor bulmacaları aç', 'Usta', 'x-wing']].map(([b, s, slug]) => (
                <li key={b}><Link href={`/taktikler/${slug}`} style={{ display: 'block', padding: '12px 14px', borderRadius: 12, background: 'var(--zemin)', color: 'var(--lacivert)' }}><strong style={{ display: 'block' }}>{b}</strong><span style={{ fontSize: 13, color: 'var(--soluk)' }}>{s}</span></Link></li>
              ))}
            </ul>
          </div>
        </section>
        <section className="kart" aria-labelledby="tanitim-baslik">
          <h2 id="tanitim-baslik">Ücretsiz online sudoku oyna ve çöz</h2>
          <p>"Su doku oyna" diye aratıp geldiysen doğru yerdesin: doğru yazımı bitişik "sudoku" ve burada ücretsiz oynayabilirsin. MaviSudoku ücretsiz bir online sudoku oyunu: üye olmadan, tarayıcından hemen sudoku oynayabilirsin; bilgisayarda da telefonda da çalışır, uygulama indirmen gerekmez. <Link href="/oyna/kolay">Kolay sudoku</Link> ile başla, <Link href="/oyna/orta">orta</Link> ve <Link href="/oyna/zor">zor sudoku</Link> ile devam et; kendine güveniyorsan <Link href="/oyna/uzman">uzman</Link>, <Link href="/oyna/usta">usta</Link> ve <Link href="/oyna/ekstrem">ekstrem sudoku</Link> seni bekliyor. Her bulmacanın tek bir çözümü var, yani tahmin etmeden yalnızca mantıkla çözülür.</p>
          <p>Çocuklar için <Link href="/oyna/mini4">4×4 sudoku</Link> ve <Link href="/oyna/mini6">6×6 sudoku</Link> var (<Link href="/1-sinif-sudoku">1. sınıf</Link>, <Link href="/2-sinif-sudoku">2. sınıf</Link>, <Link href="/3-sinif-sudoku">3. sınıf</Link> için ayrı sayfalar da hazır); sınıfta ya da evde kullanmak için <Link href="/yazdirilabilir">yazdırılabilir sudoku PDF</Link> sayfalarını cevap anahtarıyla indirebilirsin. Yeni başlıyorsan <Link href="/taktikler/sudoku-nasil-oynanir">sudoku nasıl oynanır</Link> rehberine, takıldığın yerde <Link href="/taktikler/sudoku-cozme-yontemleri">sudoku çözme yöntemlerine</Link> göz at. Gazetedeki bulmacada takıldıysan <Link href="/sudoku-cozucu">sudoku çözücü</Link> her adımı açıklayarak yardım eder. Farklı bir meydan okuma istersen kafes toplamlarıyla çözülen <Link href="/kazik-sudoku">kazık sudoku</Link> (killer sudoku) oyna.</p>
          <p>Sekiz seviyede, her biri tek çözümlü sudoku bulmacaları seni bekliyor. Seviyelerin farkını görmek istersen <Link href="/sudoku-ornekleri">çözümlü sudoku örneklerine</Link> bak, sudokunun ne olduğunu ve nereden çıktığını merak ediyorsan <Link href="/taktikler/sudoku-tarihi">sudoku nedir</Link> yazısını oku.</p>
        </section>
        <section className="kart sss" aria-labelledby="sss-baslik">
          <h2 id="sss-baslik">Sık sorulan sorular</h2>
          {ANA_SAYFA_SSS.map((x) => (
            <details key={x.s}>
              <summary><h3>{x.s}</h3></summary>
              <p>{x.c}</p>
            </details>
          ))}
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldMetni(anaSayfaVerisi(ANA_SAYFA_SSS)) }} />
      </main>
    </>
  );
}

/** "12 dakika önce", "3 saat önce", "dün" gibi */
function gecenZaman(iso: string): string {
  const dk = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (dk < 60) return `${dk} dakika önce`;
  const sa = Math.round(dk / 60);
  if (sa < 24) return `${sa} saat önce`;
  const gun = Math.round(sa / 24);
  return gun === 1 ? 'dün' : `${gun} gün önce`;
}
