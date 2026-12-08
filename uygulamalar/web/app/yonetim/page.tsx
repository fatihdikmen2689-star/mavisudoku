import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { ozetGetir, yoneticiMi } from '../../sunucu/olcum.ts';
import { trafik, haftalik, huni, seviyeAnalizi, baglilik, anlik } from '../../sunucu/analiz.ts';
import { CizgiGrafik, Dagilim, Degisim } from '../../bilesenler/YonetimGrafik.tsx';
import { uyeAra, sonYorumlar, sonCozumler, sonHatalar, islemGunlugu } from '../../sunucu/yonetim.ts';
import { YonetimDugmesi } from '../../bilesenler/YonetimDugmesi.tsx';
import Link from 'next/link';
import type { Veritabani } from '../../sunucu/db.ts';
import { SEVIYE_UI, sureMetni, sayi } from '../../lib/bicim.ts';
import type { SeviyeId } from '@mavisudoku/motor';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Yönetim', robots: { index: false, follow: false } };

const BOLUMLER = { ozet: 'Özet', trafik: 'Trafik', analiz: 'Oyun analizi', uyeler: 'Üyeler', yorumlar: 'Yorumlar', cozumler: 'Çözümler', hatalar: 'Hatalar', gunluk: 'İşlem günlüğü' } as const;
type Bolum = keyof typeof BOLUMLER;
const tarih = (iso: string | null) => (iso ? new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso)) : '—');

/** Yalnızca YONETICILER ortam değişkenindeki rumuzlar görür; diğerlerine sayfa yokmuş gibi davranır */
export default async function Yonetim({ searchParams }: { searchParams: Promise<{ bolum?: string; q?: string; gun?: string }> }) {
  const o = await mevcutOyuncu();
  if (o?.tip !== 'uye' || !yoneticiMi(o.rumuz)) notFound();
  const sp = await searchParams;
  const bolum: Bolum = (sp.bolum && sp.bolum in BOLUMLER ? sp.bolum : 'ozet') as Bolum;
  const db = await veritabani();
  const gun = [7, 30, 90].includes(Number(sp.gun)) ? Number(sp.gun) : 30;
  return (
    <>
      <UstMenu oyuncu={o} />
      <main className="sayfa" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <header>
          <h1 style={{ margin: '0 0 6px', fontSize: 30, color: 'var(--lacivert)' }}>Yönetim paneli</h1>
          <p style={{ margin: 0, color: 'var(--soluk)' }}>Bütün işlemler geri alınabilir ve işlem günlüğüne yazılır.</p>
        </header>
        <nav className="alt-sekmeler" aria-label="Bölümler">
          {(Object.keys(BOLUMLER) as Bolum[]).map((b) => <Link key={b} href={`/yonetim?bolum=${b}`} aria-current={b === bolum ? 'page' : undefined}>{BOLUMLER[b]}</Link>)}
        </nav>
        {bolum === 'ozet' && <Ozet db={db} />}
        {bolum === 'trafik' && <Trafik db={db} gun={gun} />}
        {bolum === 'analiz' && <Analiz db={db} gun={gun} />}
        {bolum === 'uyeler' && <Uyeler db={db} q={sp.q ?? ''} benId={o.id} />}
        {bolum === 'yorumlar' && <Yorumlar db={db} />}
        {bolum === 'cozumler' && <Cozumler db={db} />}
        {bolum === 'hatalar' && <Hatalar db={db} />}
        {bolum === 'gunluk' && <Gunluk db={db} />}
      </main>
    </>
  );
}

async function Ozet({ db }: { db: Veritabani }) {
  const { gunler, sayfalar } = await ozetGetir(db, 14);
  const [t] = await db.sorgu<{ uye: number; misafir: number; cozulen: number; mac: number }>(
    `SELECT (SELECT count(*) FROM kullanicilar)::int AS uye, (SELECT count(*) FROM misafirler)::int AS misafir,
            (SELECT count(*) FROM oyunlar WHERE bitis IS NOT NULL)::int AS cozulen, (SELECT count(*) FROM maclar WHERE durum = 'basladi')::int AS mac`);
  const top = gunler.reduce((a, g) => ({ ziyaretci: a.ziyaretci + g.ziyaretci, basla: a.basla + g.oyunBasla, bitir: a.bitir + g.oyunBitir, kayit: a.kayit + g.kayit }), { ziyaretci: 0, basla: 0, bitir: 0, kayit: 0 });
  const oran = (a: number, b: number) => (b ? `%${Math.round((a / b) * 100)}` : '—');
  const [otuz, an] = await Promise.all([ozetGetir(db, 30), anlik(db)]);
  const g30 = [...otuz.gunler].reverse();
  const hf = haftalik(gunler);
  return (
    <>
        <section className="kart">
          <h2>Şu an</h2>
          <dl className="ist" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            <div><dt>Çevrimiçi üye</dt><dd>{sayi(an.cevrimiciUye)}</dd></div>
            <div><dt>Son 15 dk oyun açan</dt><dd>{sayi(an.sonOnBesDk)}</dd></div>
            <div><dt>Süren maç</dt><dd>{sayi(an.aktifMac)}</dd></div>
            <div><dt>Süren oda</dt><dd>{sayi(an.aktifOda)}</dd></div>
            <div><dt>Bekleyen oda</dt><dd>{sayi(an.bekleyenOda)}</dd></div>
          </dl>
        </section>
        <section className="kart">
          <h2>Bu hafta (geçen haftaya göre)</h2>
          <dl className="ist" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            <div><dt>Ziyaretçi</dt><dd>{sayi(hf.bu.ziyaretci)}</dd><Degisim bu={hf.bu.ziyaretci} gecen={hf.gecen.ziyaretci} /></div>
            <div><dt>Sayfa görüntüleme</dt><dd>{sayi(hf.bu.sayfa)}</dd><Degisim bu={hf.bu.sayfa} gecen={hf.gecen.sayfa} /></div>
            <div><dt>Açılan oyun</dt><dd>{sayi(hf.bu.oyun)}</dd><Degisim bu={hf.bu.oyun} gecen={hf.gecen.oyun} /></div>
            <div><dt>Çözülen</dt><dd>{sayi(hf.bu.cozulen)}</dd><Degisim bu={hf.bu.cozulen} gecen={hf.gecen.cozulen} /></div>
            <div><dt>Yeni üye</dt><dd>{sayi(hf.bu.kayit)}</dd><Degisim bu={hf.bu.kayit} gecen={hf.gecen.kayit} /></div>
          </dl>
        </section>
        <section className="kart">
          <h2>Son 30 gün</h2>
          <CizgiGrafik etiketler={g30.map((g) => g.gun)} seriler={[
            { ad: 'Ziyaretçi', renk: '#2F7BF5', degerler: g30.map((g) => g.ziyaretci) },
            { ad: 'Açılan oyun', renk: '#F28C28', degerler: g30.map((g) => g.oyunBasla) },
            { ad: 'Çözülen', renk: '#146C43', degerler: g30.map((g) => g.oyunBitir) },
            { ad: 'Yeni üye', renk: '#8A4FD1', degerler: g30.map((g) => g.kayit) },
          ]} />
        </section>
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
    </>
  );
}

async function Uyeler({ db, q, benId }: { db: Veritabani; q: string; benId: number }) {
  const liste = await uyeAra(db, q);
  return (
    <section className="kart">
      <h2>Üyeler</h2>
      <form className="ark-ekle" action="/yonetim" style={{ margin: '6px 0 14px' }}>
        <input type="hidden" name="bolum" value="uyeler" />
        <label htmlFor="yq" className="gorunmez">Rumuz ya da e-posta</label>
        <input id="yq" name="q" defaultValue={q} placeholder="Rumuz ya da e-posta ara" />
        <button type="submit" className="ikincil-btn">Ara</button>
      </form>
      <div className="tablo-kutu"><table className="tablo">
        <thead><tr><th scope="col">Rumuz</th><th scope="col">E-posta</th><th scope="col">Yaş</th><th scope="col">Kayıt</th><th scope="col">Çözülen</th><th scope="col">Maç</th><th scope="col">Yorum</th><th scope="col">Son görülme</th><th scope="col">Durum</th></tr></thead>
        <tbody>{liste.map((u) => (
          <tr key={u.id} className={u.askida ? 'askida' : undefined}>
            <td style={{ fontWeight: 700 }}>{u.rumuz}</td><td>{u.eposta}</td><td>{u.yas}</td><td>{tarih(u.kayit)}</td><td>{sayi(u.cozulen)}</td><td>{sayi(u.mac)}</td><td>{sayi(u.yorum)}</td><td>{tarih(u.sonGorulme)}</td>
            <td>{u.id === benId ? <em>Sen</em> : u.askida
              ? <><span className="etiket" title={u.askidaNeden ?? ''}>Askıda</span> <YonetimDugmesi islem="askiyi-kaldir" id={u.id} etiket="Geri aç" onay={`${u.rumuz} hesabı yeniden açılsın mı?`} /></>
              : <YonetimDugmesi islem="askiya-al" id={u.id} etiket="Askıya al" tehlikeli neden onay={`${u.rumuz} askıya alınsın mı? Girişi kapanır, sıralamadan çıkar (geri alınabilir).`} />}</td>
          </tr>
        ))}</tbody>
      </table></div>
      {liste.length === 0 && <p className="kart-alt">Sonuç yok.</p>}
    </section>
  );
}

async function Yorumlar({ db }: { db: Veritabani }) {
  const liste = await sonYorumlar(db);
  return (
    <section className="kart">
      <h2>Son yorumlar</h2>
      {liste.length === 0 ? <p className="kart-alt">Henüz yorum yok.</p> : (
        <div className="tablo-kutu"><table className="tablo">
          <thead><tr><th scope="col">Tarih</th><th scope="col">Üye</th><th scope="col">Bulmaca</th><th scope="col">Yorum</th><th scope="col">Durum</th></tr></thead>
          <tbody>{liste.map((y) => (
            <tr key={y.id} className={y.durum === 'gizli' ? 'askida' : undefined}>
              <td>{tarih(y.tarih)}</td><td style={{ fontWeight: 600 }}>{y.rumuz}</td><td><Link href={`/bulmaca/${y.bulmacaId}`}>#{y.bulmacaId}</Link></td>
              <td style={{ maxWidth: 420, whiteSpace: 'normal' }}>{y.metin}</td>
              <td>{y.durum === 'gizli'
                ? <YonetimDugmesi islem="yorum-goster" id={y.id} etiket="Göster" onay="Yorum yeniden yayınlansın mı?" />
                : <YonetimDugmesi islem="yorum-gizle" id={y.id} etiket="Gizle" tehlikeli onay="Yorum gizlensin mi? (geri alınabilir)" />}</td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </section>
  );
}

async function Cozumler({ db }: { db: Veritabani }) {
  const [liste, disarida] = await Promise.all([sonCozumler(db), sonCozumler(db, 20, true)]);
  return (
    <>
    <CozumTablosu baslik="Sıralama dışında kalan son çözümler" aciklama="Hamle denetimi ya da baştan başlama yüzünden sıralamaya girmeyen çözümler. Haksız yere dışarıda kaldığını düşündüğünü sıralamaya alabilirsin." liste={disarida} />
    <CozumTablosu baslik="En yüksek puanlı çözümler" aciklama="Hileden şüphelendiğin çözümü sıralamadan çıkarabilirsin; puanı ve sırası bütün sıralamalardan düşer. Soluk satırlar sıralama dışındadır." liste={liste} />
    </>
  );
}

function CozumTablosu({ baslik, aciklama, liste }: { baslik: string; aciklama: string; liste: Awaited<ReturnType<typeof sonCozumler>> }) {
  return (
    <section className="kart">
      <h2>{baslik}</h2>
      <p className="kart-alt">{aciklama}</p>
      {liste.length === 0 ? <p className="kart-alt">Kayıt yok.</p> : (
      <div className="tablo-kutu"><table className="tablo">
        <thead><tr><th scope="col">Tarih</th><th scope="col">Oyuncu</th><th scope="col">Seviye</th><th scope="col">Süre</th><th scope="col">Hata</th><th scope="col">İpucu</th><th scope="col">Puan</th><th scope="col">Sıralama</th></tr></thead>
        <tbody>{liste.map((c) => (
          <tr key={c.id} className={!c.siralamada ? 'askida' : undefined}>
            <td>{tarih(c.tarih)}</td><td style={{ fontWeight: 600 }}>{c.oyuncu}{c.misafir && <> <span className="etiket">Misafir</span></>}</td>
            <td><Link href={`/bulmaca/${c.bulmacaId}`}>{SEVIYE_UI[c.seviye as SeviyeId]?.ad ?? c.seviye}</Link></td><td>{sureMetni(c.sure)}</td><td>{c.hata}</td><td>{c.ipucu}</td><td style={{ fontWeight: 700 }}>{sayi(c.puan)}</td>
            <td>{c.cikarildi
              ? <YonetimDugmesi islem="cozum-geri-al" id={c.id} etiket="Geri al" onay="Çözüm sıralamaya geri alınsın mı?" />
              : c.siralamada ? <YonetimDugmesi islem="cozum-cikar" id={c.id} etiket="Çıkar" tehlikeli onay="Bu çözüm sıralamadan çıkarılsın mı? (geri alınabilir)" />
              : <YonetimDugmesi islem="cozum-geri-al" id={c.id} etiket="Sıralamaya al" onay="Bu çözüm hamle denetimi ya da baştan başlama yüzünden sıralama dışında. Sıralamaya alınsın mı?" />}</td>
          </tr>
        ))}</tbody>
      </table></div>
      )}
    </section>
  );
}

async function Hatalar({ db }: { db: Veritabani }) {
  const liste = await sonHatalar(db);
  return (
    <section className="kart">
      <h2>Son hatalar</h2>
      {liste.length === 0 ? <p className="kart-alt">Kayıtlı hata yok. 🎉</p> : (
        <div className="tablo-kutu"><table className="tablo">
          <thead><tr><th scope="col">Son</th><th scope="col">Kaynak</th><th scope="col">Mesaj</th><th scope="col">Sayfa</th><th scope="col">Kez</th></tr></thead>
          <tbody>{liste.map((h, k) => <tr key={k}><td>{tarih(h.son)}</td><td>{h.kaynak}</td><td style={{ maxWidth: 420, whiteSpace: 'normal' }}>{h.mesaj}</td><td>{h.adres ?? '—'}</td><td>{h.sayi}</td></tr>)}</tbody>
        </table></div>
      )}
    </section>
  );
}

async function Gunluk({ db }: { db: Veritabani }) {
  const liste = await islemGunlugu(db);
  const AD: Record<string, string> = { 'askiya-al': 'Askıya aldı', 'askiyi-kaldir': 'Geri açtı', 'yorum-gizle': 'Yorumu gizledi', 'yorum-goster': 'Yorumu gösterdi', 'cozum-cikar': 'Çözümü çıkardı', 'cozum-geri-al': 'Çözümü geri aldı' };
  return (
    <section className="kart">
      <h2>İşlem günlüğü</h2>
      {liste.length === 0 ? <p className="kart-alt">Henüz işlem yok.</p> : (
        <div className="tablo-kutu"><table className="tablo">
          <thead><tr><th scope="col">Tarih</th><th scope="col">Yönetici</th><th scope="col">İşlem</th><th scope="col">Hedef</th><th scope="col">Not</th></tr></thead>
          <tbody>{liste.map((g, k) => <tr key={k}><td>{tarih(g.tarih)}</td><td>{g.yonetici ?? '—'}</td><td>{AD[g.islem] ?? g.islem}</td><td>{g.hedef}</td><td>{g.ayrinti ?? ''}</td></tr>)}</tbody>
        </table></div>
      )}
    </section>
  );
}

const KAYNAK_AD: Record<string, string> = {
  dogrudan: 'Doğrudan (adres, yer imi, WhatsApp vb.)', google: 'Google', bing: 'Bing', yandex: 'Yandex', duckduckgo: 'DuckDuckGo', 'arama-diger': 'Diğer arama motorları',
  instagram: 'Instagram', facebook: 'Facebook', x: 'X (Twitter)', whatsapp: 'WhatsApp', reddit: 'Reddit', donanimhaber: 'DonanımHaber', eksisozluk: 'Ekşi Sözlük',
  youtube: 'YouTube', tiktok: 'TikTok', 'yapay-zeka': 'Yapay zekâ (ChatGPT, Claude …)', producthunt: 'Product Hunt', uygulama: 'Android uygulaması',
};
const kaynakAdi = (k: string) => KAYNAK_AD[k] ?? (k.startsWith('site:') ? k.slice(5) : `Etiket: ${k}`);

function Donem({ bolum, gun }: { bolum: string; gun: number }) {
  return (
    <nav className="yg-donem" aria-label="Dönem">
      {[7, 30, 90].map((g) => <Link key={g} href={`/yonetim?bolum=${bolum}&gun=${g}`} aria-current={g === gun ? 'true' : undefined}>Son {g} gün</Link>)}
    </nav>
  );
}

async function Trafik({ db, gun }: { db: Veritabani; gun: number }) {
  const t = await trafik(db, gun);
  const arama = t.kaynaklar.filter((k) => ['google', 'bing', 'yandex', 'duckduckgo', 'arama-diger'].includes(k.ad)).reduce((a, k) => a + k.sayi, 0);
  const tel = t.cihazlar.filter((c) => c.ad.startsWith('telefon')).reduce((a, c) => a + c.sayi, 0);
  const yuzde = (a: number) => (t.ziyaret ? `%${Math.round((a / t.ziyaret) * 100)}` : '—');
  return (
    <>
      <Donem bolum="trafik" gun={gun} />
      <section className="kart">
        <h2>Ziyaretler</h2>
        <dl className="ist" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
          <div><dt>Ziyaret (giriş)</dt><dd>{sayi(t.ziyaret)}</dd></div>
          <div><dt>Arama motorlarından</dt><dd>{yuzde(arama)}</dd></div>
          <div><dt>Telefondan</dt><dd>{yuzde(tel)}</dd></div>
          <div><dt>Ziyaret başına sayfa</dt><dd>{t.ziyaret ? (t.gunler.reduce((a, g) => a + g.sayfa, 0) / t.ziyaret).toFixed(1) : '—'}</dd></div>
        </dl>
        <p className="kart-alt" style={{ marginTop: 10 }}>Kaynak, cihaz ve giriş sayfası 8 Aralık 2026&apos;dan itibaren ölçülüyor. Paylaştığın bağlantılara <code>?k=instagram</code>, <code>?k=whatsapp</code> gibi bir etiket eklersen o paylaşımdan gelenler ayrı görünür.</p>
      </section>
      <div className="yg-iki">
        <section className="kart"><h2>Kaynaklar</h2><Dagilim satirlar={t.kaynaklar} ad={kaynakAdi} /></section>
        <section className="kart"><h2>Cihazlar</h2><Dagilim satirlar={t.cihazlar} ad={(c) => c.replace('telefon', 'Telefon ·').replace('masaüstü', 'Bilgisayar ·').replace('tablet', 'Tablet ·').replace('ios', 'iPhone/iPad').replace('android', 'Android').replace('windows', 'Windows').replace('mac', 'Mac').replace('linux', 'Linux')} /></section>
      </div>
      <section className="kart"><h2>Giriş sayfaları</h2><p className="kart-alt">Ziyaretin başladığı sayfa: SEO için yapılan sayfaların ziyaretçi getirip getirmediği buradan görülür.</p><Dagilim satirlar={t.girisler} /></section>
      <section className="kart">
        <h2>Hangi kaynaktan hangi sayfaya</h2>
        {t.kaynakGiris.length === 0 ? <p className="kart-alt">Henüz veri yok.</p> : (
          <div className="tablo-kutu"><table className="tablo"><thead><tr><th scope="col">Kaynak</th><th scope="col">Giriş sayfası</th><th scope="col">Ziyaret</th></tr></thead>
            <tbody>{t.kaynakGiris.map((k) => <tr key={k.kaynak + k.sayfa}><td>{kaynakAdi(k.kaynak)}</td><td>{k.sayfa}</td><td>{sayi(k.sayi)}</td></tr>)}</tbody></table></div>
        )}
      </section>
    </>
  );
}

async function Analiz({ db, gun }: { db: Veritabani; gun: number }) {
  const [h, sv, b] = await Promise.all([huni(db, gun), seviyeAnalizi(db, gun), baglilik(db)]);
  const yuzde = (a: number, t: number) => (t ? `%${Math.round((a / t) * 100)}` : '—');
  const adimlar: [string, number][] = [['Ziyaretçi', h.ziyaretci], ['Oyun açan', h.oyunAcan], ['Bulmaca bitiren', h.bitiren], ['Yeni üye', h.yeniUye]];
  const sira = Object.keys(SEVIYE_UI) as SeviyeId[];
  return (
    <>
      <Donem bolum="analiz" gun={gun} />
      <section className="kart">
        <h2>Dönüşüm hunisi</h2>
        <p className="kart-alt">Kişi-gün bazında: aynı kişi iki farklı gün geldiyse iki kez sayılır.</p>
        <div className="yg-huni">
          {adimlar.map(([ad, n], i) => (
            <div key={ad} className="yg-huni-adim">
              <strong>{ad}</strong>
              <span className="yg-cubuk"><i style={{ width: `${h.ziyaretci ? Math.min(100, (n / h.ziyaretci) * 100) : 0}%` }} /></span>
              <span>{sayi(n)} {i > 0 && <small style={{ color: 'var(--soluk)' }}>({yuzde(n, adimlar[i - 1][1])} önceki adımdan)</small>}</span>
            </div>
          ))}
        </div>
        <p className="kart-alt" style={{ marginTop: 10 }}>Misafirken oynayıp sonra üye olan: <strong>{sayi(h.misafirdenUye)}</strong></p>
      </section>
      <section className="kart">
        <h2>Seviyelere göre</h2>
        <div className="tablo-kutu"><table className="tablo">
          <thead><tr><th scope="col">Seviye</th><th scope="col">Açılan</th><th scope="col">Bitirilen</th><th scope="col">Bitirme</th><th scope="col">Yarıda bırakılan</th><th scope="col">Medyan süre</th><th scope="col">Ort. hata</th><th scope="col">Ort. ipucu</th></tr></thead>
          <tbody>{sira.map((id) => { const r = sv.find((x) => x.seviye === id); return (
            <tr key={id}><td style={{ fontWeight: 600 }}>{SEVIYE_UI[id].ad}</td><td>{sayi(r?.basla ?? 0)}</td><td>{sayi(r?.bitir ?? 0)}</td><td>{yuzde(r?.bitir ?? 0, r?.basla ?? 0)}</td>
              <td>{r ? `${sayi(r.terk)} (${yuzde(r.terk, r.basla)})` : '—'}</td><td>{r?.medyanSure != null ? sureMetni(r.medyanSure) : '—'}</td><td>{r?.ortHata ?? '—'}</td><td>{r?.ortIpucu ?? '—'}</td></tr>); })}</tbody>
        </table></div>
        <p className="kart-alt" style={{ marginTop: 10 }}>Yarıda bırakılan: 1 günden uzun süredir açık kalan ve bitmeyen oyunlar. Bitirme oranı düşük, hata ve ipucu ortalaması yüksek bir seviye fazla zor olabilir.</p>
      </section>
      <section className="kart">
        <h2>Bağlılık</h2>
        <dl className="ist" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}>
          <div><dt>Son 24 saatte oynayan</dt><dd>{sayi(b.gunluk)}</dd></div>
          <div><dt>Son 7 günde oynayan</dt><dd>{sayi(b.haftalik)}</dd></div>
          <div><dt>Son 30 günde oynayan</dt><dd>{sayi(b.aylik)}</dd></div>
          <div><dt>Günlük / aylık (yapışkanlık)</dt><dd>{yuzde(b.gunluk, b.aylik)}</dd></div>
          <div><dt>Son 7 günde oynayan üye</dt><dd>{sayi(b.haftalikUye)}</dd></div>
          <div><dt>Kayıttan ertesi gün dönen</dt><dd>{yuzde(b.ertesiGun.donen, b.ertesiGun.taban)}</dd><small className="yg-degisim">{b.ertesiGun.donen} / {b.ertesiGun.taban} üye</small></div>
          <div><dt>1 hafta sonra hâlâ oynayan</dt><dd>{yuzde(b.birHafta.donen, b.birHafta.taban)}</dd><small className="yg-degisim">{b.birHafta.donen} / {b.birHafta.taban} üye</small></div>
          <div><dt>Son 3 günün hepsinde çözen üye</dt><dd>{sayi(b.seriUc)}</dd></div>
        </dl>
      </section>
    </>
  );
}
