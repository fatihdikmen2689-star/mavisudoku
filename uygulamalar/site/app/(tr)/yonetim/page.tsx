import type { Metadata } from 'next';
import Link from 'next/link';
import { yoneticiMi, yonetimAcik, panelVerisi, type Panel } from '../../../sunucu/yonetim.ts';
import { YonetimGiris, Cikis, Islem } from '../../../bilesenler/Yonetim.tsx';
import { SEVIYE, seviyeMi } from '../../../lib/seviye.ts';
import { sureMetni } from '../../../lib/tarih.ts';

export const metadata: Metadata = { title: 'Yönetim', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const sayi = (n: number) => n.toLocaleString('tr-TR');
const zaman = (iso: string) => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
const svAd = (s: string) => (seviyeMi(s) ? SEVIYE[s].ad : s);

/** Basit çubuk grafik (sunucuda SVG) */
function Cubuk({ veri, renk = '#0066D6', yukseklik = 140, etiketHer = 5 }: { veri: { etiket: string; deger: number }[]; renk?: string; yukseklik?: number; etiketHer?: number }) {
  const W = 680, H = yukseklik, ust = 18, alt = 20, en = Math.max(1, ...veri.map((v) => v.deger));
  const g = W / veri.length;
  return (
    <svg viewBox={`0 0 ${W} ${H + ust + alt}`} width="100%" role="img" aria-label="Grafik" style={{ display: 'block' }}>
      <line x1="0" x2={W} y1={H + ust} y2={H + ust} stroke="#E5E5EA" />
      {veri.map((v, i) => {
        const h = (v.deger / en) * H, x = i * g + g * 0.15, w = g * 0.7;
        return (
          <g key={i}>
            <title>{`${v.etiket}: ${sayi(v.deger)}`}</title>
            <rect x={x} y={H + ust - h} width={w} height={Math.max(h, v.deger ? 2 : 0)} rx={Math.min(4, w / 2)} fill={renk} />
            {v.deger === en && en > 0 && <text x={x + w / 2} y={H + ust - h - 5} textAnchor="middle" fontSize="11" fill="#6E6E73">{sayi(v.deger)}</text>}
            {i % etiketHer === 0 && <text x={x + w / 2} y={H + ust + 15} textAnchor="middle" fontSize="11" fill="#86868B">{v.etiket}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function Kutu({ ad, deger, alt }: { ad: string; deger: number | string; alt?: string }) {
  return <div className="yon-kutu"><span>{ad}</span><b>{typeof deger === 'number' ? sayi(deger) : deger}</b>{alt && <small>{alt}</small>}</div>;
}

function Grafik({ baslik, children, sag }: { baslik: string; children: React.ReactNode; sag?: React.ReactNode }) {
  return <section className="kart yon-kart"><div className="yon-kart-bas"><h2>{baslik}</h2>{sag}</div>{children}</section>;
}

export default async function Yonetim({ searchParams }: { searchParams: Promise<{ ara?: string }> }) {
  if (!(await yoneticiMi())) return <main className="kap" style={{ padding: '72px 22px 120px' }}><YonetimGiris kapali={!yonetimAcik()} /></main>;
  const { ara = '' } = await searchParams;
  const p: Panel = await panelVerisi(ara);
  const o = p.ozet;
  const kisa = (gun: string) => gun.slice(8) + '.' + gun.slice(5, 7);
  return (
    <main className="kap-genis yon" style={{ padding: '40px 28px 96px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
        <div><p className="ust-baslik" style={{ fontSize: 14, marginBottom: 2 }}>MaviSudoku</p><h1 className="h1">Yönetim paneli</h1></div>
        <div className="dugmeler" style={{ gap: 10 }}><Link href="/yonetim" className="dugme dugme-gri dugme-kucuk">Yenile</Link><Cikis /></div>
      </header>

      <div className="yon-kutular">
        <Kutu ad="Sayfa görüntüleme · bugün" deger={o.sayfaBugun} alt={`7 gün ${sayi(o.sayfa7)} · 30 gün ${sayi(o.sayfa30)}`} />
        <Kutu ad="Başlatılan oyun · bugün" deger={o.baslaBugun} alt={`7 gün ${sayi(o.basla7)}`} />
        <Kutu ad="Çözülen bulmaca · bugün" deger={o.cozumBugun} alt={`7 gün ${sayi(o.cozum7)} · toplam ${sayi(o.cozum)}`} />
        <Kutu ad="Günün sudokusunu çözen" deger={o.gunlukBugun} alt="bugün" />
        <Kutu ad="Oyuncu" deger={o.oyuncu} alt={`son 24 sa +${sayi(o.oyuncu24)} · 7 gün +${sayi(o.oyuncu7)}`} />
        <Kutu ad="Aktif oyuncu" deger={o.aktif24} alt={`24 saat · 7 gün ${sayi(o.aktif7)}`} />
        <Kutu ad="Arkadaş odası" deger={o.oda24} alt={`24 saat · şu an ${o.odaSimdi} oda, ${o.odadaSimdi} kişi · toplam ${sayi(o.oda)}`} />
        <Kutu ad="PDF indirme · bugün" deger={o.pdfBugun} alt={`7 gün ${sayi(o.pdf7)} · 30 gün ${sayi(o.pdf30)}`} />
        <Kutu ad="Google bağlı" deger={o.google} alt={o.oyuncu ? `oyuncuların %${Math.round((o.google / o.oyuncu) * 100)}` : ''} />
        <Kutu ad="Tamamlama oranı" deger={o.basla7 ? `%${Math.round((o.cozum7 / o.basla7) * 100)}` : '—'} alt="7 gün: çözülen / başlatılan" />
      </div>

      <div className="yon-izgara">
        <Grafik baslik="Sayfa görüntüleme · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.sayfa }))} /></Grafik>
        <Grafik baslik="Çözülen bulmaca · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.cozum }))} renk="#1D1D1F" /></Grafik>
        <Grafik baslik="Başlatılan oyun · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.basla }))} renk="#5895E2" /></Grafik>
        <Grafik baslik="Yeni oyuncu · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.yeni }))} renk="#2B7BDC" /></Grafik>
        <Grafik baslik="Saatlere göre sayfa görüntüleme · 30 gün"><Cubuk veri={p.saatler.map((s) => ({ etiket: String(s.saat), deger: s.sayfa }))} etiketHer={3} renk="#84B1EB" /></Grafik>
        <Grafik baslik="Saatlere göre çözüm · 30 gün"><Cubuk veri={p.saatler.map((s) => ({ etiket: String(s.saat), deger: s.cozum }))} etiketHer={3} renk="#0B3F86" /></Grafik>
      </div>

      <Grafik baslik="Seviyeler">
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Seviye</th><th>Başlatılan (7g)</th><th>Çözülen (7g)</th><th>Tamamlama</th><th>Toplam çözüm</th><th>Ort. süre</th><th>Ort. hata</th><th>Ort. ipucu</th><th>Ort. puan</th></tr></thead>
          <tbody>{p.seviyeler.map((s) => (
            <tr key={s.seviye}><td>{svAd(s.seviye)}</td><td>{sayi(s.basla7)}</td><td>{sayi(s.cozum7)}</td><td>{s.basla7 ? `%${Math.round((s.cozum7 / s.basla7) * 100)}` : '—'}</td><td>{sayi(s.cozumTum)}</td><td>{s.cozumTum ? sureMetni(s.ortSure) : '—'}</td><td>{s.ortHata}</td><td>{s.ortIpucu}</td><td>{s.ortPuan}</td></tr>
          ))}</tbody>
        </table></div>
      </Grafik>

      <div className="yon-izgara">
        <Grafik baslik="En çok görüntülenen sayfalar · 7 gün">
          <table className="yon-tablo"><tbody>{p.sayfalar.length ? p.sayfalar.map((s) => <tr key={s.yol}><td><a href={s.yol} target="_blank" rel="noreferrer">{s.yol}</a></td><td style={{ textAlign: 'right' }}>{sayi(s.sayi)}</td></tr>) : <tr><td className="kucuk">Henüz veri yok.</td></tr>}</tbody></table>
        </Grafik>
        <Grafik baslik="PDF indirmeleri · 30 gün">
          <table className="yon-tablo"><tbody>{p.pdfler.length ? p.pdfler.map((s) => <tr key={s.tur}><td>{s.tur.startsWith('cocuk-') ? `Çocuk ${s.tur.slice(6)}×${s.tur.slice(6)}` : svAd(s.tur)}</td><td style={{ textAlign: 'right' }}>{sayi(s.sayi)}</td></tr>) : <tr><td className="kucuk">Henüz veri yok.</td></tr>}</tbody></table>
        </Grafik>
      </div>

      <Grafik baslik="Son çözümler">
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Zaman</th><th>Oyuncu</th><th>Bulmaca</th><th>Seviye</th><th>Süre</th><th>Hata</th><th>İpucu</th><th>Puan</th><th /></tr></thead>
          <tbody>{p.sonCozumler.length ? p.sonCozumler.map((s) => (
            <tr key={s.id}><td>{zaman(s.zaman)}</td><td>{s.rumuz}</td><td className="kucuk">{s.kimlik}</td><td>{svAd(s.seviye)}</td><td>{sureMetni(s.sure)}</td><td>{s.hata}</td><td>{s.ipucu}</td><td><b>{s.puan}</b></td>
              <td><Islem islem="sonucSil" id={s.id} etiket="Sil" onay={`${s.rumuz} adlı oyuncunun bu sonucu silinsin mi? Sıralamadan çıkar.`} /></td></tr>
          )) : <tr><td colSpan={9} className="kucuk">Henüz çözüm yok.</td></tr>}</tbody>
        </table></div>
      </Grafik>

      <Grafik baslik="Oyuncular" sag={
        <form action="/yonetim" style={{ display: 'flex', gap: 8 }}>
          <input name="ara" defaultValue={ara} placeholder="Rumuz ara" className="yon-ara" />
          <button type="submit" className="dugme dugme-gri dugme-kucuk">Ara</button>
        </form>
      }>
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Rumuz</th><th>Puan</th><th>Çözülen</th><th>Google</th><th>Katılım</th><th>Son görülme</th><th /></tr></thead>
          <tbody>{p.oyuncular.length ? p.oyuncular.map((u) => (
            <tr key={u.id}><td><b>{u.rumuz}</b></td><td>{sayi(u.puan)}</td><td>{u.cozulen}</td><td>{u.google ? 'Evet' : '—'}</td><td>{zaman(u.olusturma)}</td><td>{zaman(u.son)}</td>
              <td style={{ whiteSpace: 'nowrap' }}><Islem islem="rumuz" id={u.id} rumuz={u.rumuz} etiket="Rumuz değiştir" /> <Islem islem="oyuncuSil" id={u.id} etiket="Sil" onay={`${u.rumuz} ve bütün sonuçları kalıcı olarak silinsin mi?`} /></td></tr>
          )) : <tr><td colSpan={7} className="kucuk">Oyuncu bulunamadı.</td></tr>}</tbody>
        </table></div>
      </Grafik>

      <Grafik baslik="Son arkadaş odaları">
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Kod</th><th>Seviye</th><th>Kişi</th><th>Bitiren</th><th>Durum</th><th>Kuruldu</th></tr></thead>
          <tbody>{p.odalar.length ? p.odalar.map((d) => (
            <tr key={d.kod}><td><b className="sayi">{d.kod}</b></td><td>{svAd(d.seviye)}</td><td>{d.uye} / {d.kapasite}</td><td>{d.biten}</td><td>{d.baslangic ? (d.biten ? 'Bitti' : 'Oynanıyor') : 'Bekleme salonu'}</td><td>{zaman(d.olusturma)}</td></tr>
          )) : <tr><td colSpan={6} className="kucuk">Henüz oda yok.</td></tr>}</tbody>
        </table></div>
      </Grafik>
      <p className="kucuk" style={{ marginTop: 18 }}>Sayfa, oyun başlatma ve PDF sayaçları anonimdir; kişi bilgisi tutulmaz. Saatler Türkiye saatidir.</p>
    </main>
  );
}
