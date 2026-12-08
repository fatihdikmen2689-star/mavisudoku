import Link from 'next/link';
import type { Metadata } from 'next';
import { SEVIYE_SIRASI, SEVIYELER } from '@mavisudoku/motor';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { SeviyeSimgesi } from '../../bilesenler/SeviyeSimgesi.tsx';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { oyuncuOzeti } from '../../sunucu/oyun.ts';
import { SEVIYE_UI, sureMetni, sayi } from '../../lib/bicim.ts';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Sudoku seviyeleri: kolaydan ekstreme',
  description: 'Mini 4×4 ve 6×6\'dan Ekstrem\'e sekiz sudoku seviyesi. Her seviyenin zorluğu, tahmini süresi ve hangi taktikleri gerektirdiği.',
  alternates: { canonical: '/seviyeler' },
};

/** Sekiz seviyenin ayrıntılı tanıtımı; oyuncunun kendi istatistikleriyle */
export default async function Seviyeler() {
  const oyuncu = await mevcutOyuncu();
  const ozet = await oyuncuOzeti(await veritabani(), oyuncu);
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="seviyeler" seri={ozet.seri} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <header className="kart seviyeler-ust">
          <Maskot hal="dusunuyor" boyut={72} className="baslik-maskot" />
          <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700, color: 'var(--lacivert)' }}>Sudoku seviyeleri</h1>
          <p style={{ margin: '8px 0 0', color: 'var(--soluk)', maxWidth: 640 }}>
            Mini seviyeler çocuklar ve ilk kez deneyenler için; Kolay'dan Ekstrem'e her adımda daha ileri taktikler gerekir.
            Her seviyede daha önce çözmediğin bir bulmaca gelir.
          </p>
        </header>
        <div className="seviye-liste">
          {SEVIYE_SIRASI.map((s, k) => {
            const sv = SEVIYELER[s], ui = SEVIYE_UI[s], o = ozet.seviyeler[s];
            const mini = s === 'mini4' || s === 'mini6';
            return (
              <article key={s} className="seviye-satir" style={{ ['--renk' as string]: ui.renk } as React.CSSProperties}>
                <SeviyeSimgesi n={sv.boyut} />
                <div className="ss-govde">
                  <div className="ss-ust">
                    <h2>{ui.ad}</h2>
                    <span className="yo-cubuk" aria-label={`Zorluk ${k + 1}/8`}>{Array.from({ length: 8 }, (_, i) => <i key={i} className={i <= k ? 'dolu' : ''} />)}</span>
                  </div>
                  <p>{ui.aciklama}</p>
                  <div className="sk-bilgi">
                    <em>{sv.boyut}×{sv.boyut}</em>
                    <em>~{Math.round(sv.hedefSaniye / 60)} dk</em>
                    {o ? <><em>{sayi(o.cozulen)} çözümün</em><em>En iyin {sureMetni(o.enIyi)}</em></> : <em>Henüz çözmedin</em>}
                  </div>
                </div>
                <div className="ss-dugmeler">
                  <Link className="ana-btn" href={`/oyna/${s}`}>Oyna</Link>
                  {(mini || s === 'kolay') && <Link className="ikincil-btn" href="/yazdirilabilir">Yazdır</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
