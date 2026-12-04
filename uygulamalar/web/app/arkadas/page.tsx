import Link from 'next/link';
import { Maskot } from '../../bilesenler/Maskot.tsx';
import { Reklam } from '../../bilesenler/Reklam.tsx';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { ArkadasPaneli } from '../../bilesenler/ArkadasPaneli.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { macListesi } from '../../sunucu/mac.ts';
import { mucadeleSiralama } from '../../sunucu/mucadele.ts';
import { seriHesapla } from '../../sunucu/oyun.ts';
import { SEVIYE_SIRASI, type SeviyeId } from '@mavisudoku/motor';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Arkadaşınla oyna', description: 'Rastgele bir rakiple eşleş ya da arkadaşını davet et; aynı sudokuyu aynı anda çözün. İlk bitiren kazanır.' };

export default async function Arkadas({ searchParams }: { searchParams: Promise<{ rakip?: string; seviye?: string; gonder?: string }> }) {
  const oyuncu = await mevcutOyuncu();
  const db = await veritabani();
  const uye = oyuncu?.tip === 'uye';
  const sp = await searchParams;
  const rakip = sp.rakip;
  const liderler = await mucadeleSiralama(db, 'ay', oyuncu, 5);
  const ayAdi = new Intl.DateTimeFormat('tr-TR', { month: 'long', timeZone: 'Europe/Istanbul' }).format(new Date());
  const sv = SEVIYE_SIRASI.includes(sp.seviye as SeviyeId) ? (sp.seviye as SeviyeId) : undefined;
  return (
    <>
      <UstMenu oyuncu={oyuncu} aktif="arkadas" seri={uye ? await seriHesapla(db, oyuncu) : 0} />
      <main className="sayfa iki-sutun">
        <div className="ana-sutun">
          <header>
            <Maskot hal="selam" boyut={72} className="baslik-maskot" />
            <h1 style={{ margin: '6px 0 8px', fontSize: 34, fontWeight: 700, color: 'var(--lacivert)' }}>Arkadaşınla oyna</h1>
            <p style={{ margin: 0, fontSize: 17, color: '#3B4A60' }}>Aynı bulmaca, aynı an, iki ekran. Kim önce çözecek?</p>
          </header>
          {uye ? <ArkadasPaneli ilk={await macListesi(db, oyuncu)} rakip={typeof rakip === 'string' ? rakip.slice(0, 20) : undefined} seviye={sv} gonder={sp.gonder === '1'} /> : (
            <section className="kart" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Bu bölüm üyelere özel</h2>
              <p style={{ margin: 0, color: '#3B4A60' }}>Arkadaşını rumuzuyla davet edebilmen ve arkadaşının seni bulabilmesi için ücretsiz bir hesap gerekiyor.{oyuncu ? ` ${oyuncu.ad} olarak çözdüğün bulmacalar hesabına aktarılır.` : ''}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link className="ana-btn" href="/kayit">Ücretsiz kayıt ol</Link>
                <Link className="ikincil-btn" href="/giris" style={{ minHeight: 56 }}>Giriş yap</Link>
              </div>
            </section>
          )}
        </div>
        <aside className="yan-sutun">
          <section className="kart" aria-labelledby="lider-b">
            <h2 id="lider-b">Mücadele sıralaması</h2>
            <p className="kart-alt">{ayAdi.charAt(0).toLocaleUpperCase('tr')}{ayAdi.slice(1)} ayının en çok kazananları. Ay sonunda birinci şampiyon olur.</p>
            {liderler.length === 0 ? (
              <p className="bos-durum" style={{ margin: 0 }}><Maskot hal="dusunuyor" boyut={48} />Bu ay henüz kazanan yok. İlk galibiyet senin olsun!</p>
            ) : (
              <ol className="lider-liste">
                {liderler.map((l) => (
                  <li key={l.sira} className={l.ben ? 'ben' : undefined}>
                    <span className={`lider-sira s${l.sira}`} aria-label={`${l.sira}.`}>{l.sira === 1 ? '👑' : l.sira === 2 ? '🥈' : l.sira === 3 ? '🥉' : l.sira}</span>
                    <span className="lider-ad">{l.rumuz}{l.ben && <em> (sen)</em>}</span>
                    <span className="lider-deger"><b>{l.galibiyet}</b> galibiyet</span>
                  </li>
                ))}
              </ol>
            )}
            <Link href="/siralama?donem=mucadele" style={{ display: 'inline-block', marginTop: 12, fontSize: 14, fontWeight: 600 }}>Tüm mücadele sıralaması →</Link>
          </section>
          <section className="kart">
            <h2>Nasıl oynanır?</h2>
            <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14.5, lineHeight: 1.55 }}>
              <li>Rastgele bir rakip bul, çevrimiçi listesinden birini davet et ya da arkadaşının rumuzunu yaz.</li>
              <li>Davet 10 dakika geçerlidir; rastgele eşleşmede maç hemen başlar.</li>
              <li>5 saniyelik geri sayımdan sonra ikiniz de aynı bulmacayı çözmeye başlarsınız.</li>
              <li>İlk doğru çözen kazanır. Maçta ipucu ve duraklatma yoktur.</li>
              <li>Süren, bulmacanın genel sıralamasına da girer.</li>
              <li>Listede yalnızca rumuzun görünür. 18 yaş altı üyeler varsayılan olarak listede görünmez; dilersen listeden çıkabilir, istemediğin birini engelleyebilirsin.</li>
            </ol>
          </section>
          <Reklam yer="yan" uzun />
        </aside>
      </main>
    </>
  );
}
