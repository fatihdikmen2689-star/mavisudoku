import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UstMenu } from '../../bilesenler/UstMenu.tsx';
import { mevcutOyuncu } from '../../sunucu/istek.ts';
import { veritabani } from '../../sunucu/db.ts';
import { ozetGetir, yoneticiMi } from '../../sunucu/olcum.ts';
import { uyeAra, sonYorumlar, sonCozumler, sonHatalar, islemGunlugu } from '../../sunucu/yonetim.ts';
import { YonetimDugmesi } from '../../bilesenler/YonetimDugmesi.tsx';
import Link from 'next/link';
import type { Veritabani } from '../../sunucu/db.ts';
import { SEVIYE_UI, sureMetni, sayi } from '../../lib/bicim.ts';
import type { SeviyeId } from '@mavisudoku/motor';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Yönetim', robots: { index: false, follow: false } };

const BOLUMLER = { ozet: 'Özet', uyeler: 'Üyeler', yorumlar: 'Yorumlar', cozumler: 'Çözümler', hatalar: 'Hatalar', gunluk: 'İşlem günlüğü' } as const;
type Bolum = keyof typeof BOLUMLER;
const tarih = (iso: string | null) => (iso ? new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso)) : '—');

/** Yalnızca YONETICILER ortam değişkenindeki rumuzlar görür; diğerlerine sayfa yokmuş gibi davranır */
export default async function Yonetim({ searchParams }: { searchParams: Promise<{ bolum?: string; q?: string }> }) {
  const o = await mevcutOyuncu();
  if (o?.tip !== 'uye' || !yoneticiMi(o.rumuz)) notFound();
  const sp = await searchParams;
  const bolum: Bolum = (sp.bolum && sp.bolum in BOLUMLER ? sp.bolum : 'ozet') as Bolum;
  const db = await veritabani();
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
  return (
    <>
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
  const liste = await sonCozumler(db);
  return (
    <section className="kart">
      <h2>En yüksek puanlı çözümler</h2>
      <p className="kart-alt">Hileden şüphelendiğin çözümü sıralamadan çıkarabilirsin; puanı ve sırası bütün sıralamalardan düşer.</p>
      <div className="tablo-kutu"><table className="tablo">
        <thead><tr><th scope="col">Tarih</th><th scope="col">Oyuncu</th><th scope="col">Seviye</th><th scope="col">Süre</th><th scope="col">Hata</th><th scope="col">İpucu</th><th scope="col">Puan</th><th scope="col">Sıralama</th></tr></thead>
        <tbody>{liste.map((c) => (
          <tr key={c.id} className={!c.siralamada ? 'askida' : undefined}>
            <td>{tarih(c.tarih)}</td><td style={{ fontWeight: 600 }}>{c.oyuncu}{c.misafir && <> <span className="etiket">Misafir</span></>}</td>
            <td><Link href={`/bulmaca/${c.bulmacaId}`}>{SEVIYE_UI[c.seviye as SeviyeId]?.ad ?? c.seviye}</Link></td><td>{sureMetni(c.sure)}</td><td>{c.hata}</td><td>{c.ipucu}</td><td style={{ fontWeight: 700 }}>{sayi(c.puan)}</td>
            <td>{c.cikarildi
              ? <YonetimDugmesi islem="cozum-geri-al" id={c.id} etiket="Geri al" onay="Çözüm sıralamaya geri alınsın mı?" />
              : c.siralamada ? <YonetimDugmesi islem="cozum-cikar" id={c.id} etiket="Çıkar" tehlikeli onay="Bu çözüm sıralamadan çıkarılsın mı? (geri alınabilir)" />
              : <span className="kart-alt" title="Hamle denetimi ya da baştan başlama nedeniyle">Dışarıda</span>}</td>
          </tr>
        ))}</tbody>
      </table></div>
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
