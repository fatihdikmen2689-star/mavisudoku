import type { Metadata } from 'next';
import Link from 'next/link';
import { yoneticiMi, yonetimAcik, panelVerisi, toplulukVerisi, type Panel, type Topluluk } from '../../../sunucu/yonetim.ts';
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
  const [p, t]: [Panel, Topluluk] = await Promise.all([panelVerisi(ara), toplulukVerisi()]);
  const o = p.ozet, to = t.ozet;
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

      <h2 className="yon-bolum">Topluluk</h2>
      <div className="yon-kutular">
        <Kutu ad="Şu an çevrimiçi" deger={to.cevrimici} alt={`${sayi(to.oyunda)} kişi bulmaca açık`} />
        <Kutu ad="Kayıtlı üye" deger={to.uye} alt={`Google ${sayi(o.google)} · e-posta ${sayi(to.eposta)} · misafir ${sayi(to.misafir)}`} />
        <Kutu ad="Arkadaşlık" deger={to.arkadaslik} alt={`bekleyen istek ${sayi(to.bekleyen)} · 24 sa yeni ${sayi(to.istek24)}`} />
        <Kutu ad="Açık şikâyet" deger={to.sikayetAcik} alt={`7 gün ${sayi(to.sikayet7)} · engelleme ${sayi(to.engel)}`} />
        <Kutu ad="Açık hata bildirimi" deger={to.hataAcik} alt={`7 gün ${sayi(to.hata7)} · bu ay kapatılan ${sayi(to.hataKapananAy)}`} />
        <Kutu ad="Mücadele daveti · 24 sa" deger={to.davet24} alt={`Rakip Bul masası ${sayi(to.eslesme24)} · yarım bırakılan (7g) ${sayi(to.yarim7)}`} />
      </div>

      <Grafik baslik="Şikâyetler" sag={<span className="kucuk">{to.sikayetAcik ? `${sayi(to.sikayetAcik)} açık` : 'Açık şikâyet yok'}</span>}>
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Zaman</th><th>Şikâyet edilen</th><th>Sebep</th><th>Şikâyet eden</th><th>Bu kişiye açık</th><th>Durum</th><th /></tr></thead>
          <tbody>{t.sikayetler.length ? t.sikayetler.map((k) => (
            <tr key={k.id} style={k.kapandi ? { opacity: 0.55 } : undefined}><td>{zaman(k.zaman)}</td><td><b>{k.hedef}</b></td><td>{k.neden}</td><td>{k.sikayetci ?? '(silinmiş)'}</td><td>{k.hedefAcik}</td>
              <td>{k.kapandi ? `Kapandı · ${zaman(k.kapandi)}` : 'Açık'}</td>
              <td style={{ whiteSpace: 'nowrap' }}>{k.kapandi
                ? <Islem islem="sikayetAc" id={k.id} etiket="Yeniden aç" />
                : <><Islem islem="sikayetKapat" id={k.id} etiket="İncelendi, kapat" /> <Islem islem="rumuz" id={k.hedefId} rumuz={k.hedef} etiket="Rumuz değiştir" /> <Islem islem="oyuncuSil" id={k.hedefId} etiket="Oyuncuyu sil" onay={`${k.hedef} ve bütün sonuçları kalıcı olarak silinsin mi? Geri alınamaz.`} /></>}</td></tr>
          )) : <tr><td colSpan={7} className="kucuk">Henüz şikâyet yok.</td></tr>}</tbody>
        </table></div>
      </Grafik>

      <Grafik baslik="Hata bildirimleri" sag={<span className="kucuk">{to.hataAcik ? `${sayi(to.hataAcik)} açık` : 'Açık bildirim yok'}</span>}>
        <div className="yon-tablo-kap"><table className="yon-tablo">
          <thead><tr><th>Zaman</th><th>Konu</th><th>Ne oldu</th><th>Sayfa</th><th>Cihaz</th><th>Durum</th><th /></tr></thead>
          <tbody>{t.hatalar.length ? t.hatalar.map((h) => (
            <tr key={h.id} style={h.kapandi ? { opacity: 0.55 } : undefined}><td style={{ whiteSpace: 'nowrap' }}>{zaman(h.zaman)}</td><td style={{ whiteSpace: 'nowrap' }}><b>{h.tur}</b></td>
              <td style={{ minWidth: 260, whiteSpace: 'pre-wrap' }}>{h.metin}</td><td><a href={h.sayfa} target="_blank" rel="noopener">{h.sayfa}</a></td><td style={{ whiteSpace: 'nowrap' }}>{h.cihaz}</td>
              <td style={{ whiteSpace: 'nowrap' }}>{h.kapandi ? `Kapandı · ${zaman(h.kapandi)}` : 'Açık'}</td>
              <td style={{ whiteSpace: 'nowrap' }}>{h.kapandi ? <Islem islem="hataAc" id={h.id} etiket="Yeniden aç" /> : <Islem islem="hataKapat" id={h.id} etiket="Çözüldü, kapat" />}</td></tr>
          )) : <tr><td colSpan={7} className="kucuk">Henüz hata bildirimi yok.</td></tr>}</tbody>
        </table></div>
      </Grafik>

      <div className="yon-izgara">
        <Grafik baslik="Şu an açık masalar ve süren maçlar">
          <div className="yon-tablo-kap"><table className="yon-tablo">
            <thead><tr><th>Kod</th><th>Tür</th><th>Seviye</th><th>Oyuncular</th><th>Başladı</th></tr></thead>
            <tbody>{t.canli.length ? t.canli.map((d) => (
              <tr key={d.kod}><td><b className="sayi">{d.kod}</b></td><td>{d.tur === 'masa' ? 'Rakip bekliyor' : d.eslesme ? 'Rakip Bul maçı' : 'Oda / davet maçı'}</td><td>{svAd(d.seviye)}</td><td>{d.oyuncular}</td><td>{zaman(d.zaman)}</td></tr>
            )) : <tr><td colSpan={5} className="kucuk">Şu an açık masa ya da süren maç yok.</td></tr>}</tbody>
          </table></div>
        </Grafik>
        <Grafik baslik="Unvanlar">
          <table className="yon-tablo"><tbody>{t.unvanlar.map((u) => <tr key={u.id}><td>{u.simge} {u.ad}</td><td style={{ textAlign: 'right' }}>{sayi(u.sayi)} oyuncu</td></tr>)}</tbody></table>
          <p className="kucuk" style={{ marginTop: 10 }}>Toplam puana göre; kazanılan unvan puan düşse de kalır.</p>
        </Grafik>
      </div>

      <div className="yon-izgara">
        <Grafik baslik="Sıralama rozetleri · ilk 10">
          <table className="yon-tablo"><tbody>{t.siralama.length ? t.siralama.map((r) => <tr key={r.sira}><td>{r.sira}.</td><td><b>{r.rumuz}</b></td><td style={{ textAlign: 'right' }}>{r.rozet}</td></tr>) : <tr><td className="kucuk">Henüz hesaplanmadı. Sıralama sayfası açılınca günde bir kez hesaplanır.</td></tr>}</tbody></table>
        </Grafik>
        <Grafik baslik="Başarı rozetleri">
          <table className="yon-tablo"><tbody>{t.rozetler.length ? t.rozetler.map((r) => <tr key={r.kod}><td>{r.simge} {r.ad}</td><td style={{ textAlign: 'right' }}>{sayi(r.sayi)} oyuncu</td></tr>) : <tr><td className="kucuk">Henüz kazanılan rozet yok.</td></tr>}</tbody></table>
        </Grafik>
      </div>

      <Grafik baslik="En çok arkadaşı olanlar">
        <table className="yon-tablo"><tbody>{t.enCokArkadas.length ? t.enCokArkadas.map((a) => <tr key={a.rumuz}><td><b>{a.rumuz}</b></td><td style={{ textAlign: 'right' }}>{sayi(a.sayi)} arkadaş</td></tr>) : <tr><td className="kucuk">Henüz arkadaşlık yok.</td></tr>}</tbody></table>
      </Grafik>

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
            <tr key={s.id}><td>{zaman(s.zaman)}</td><td>{s.rumuz}</td><td className="kucuk">{s.kimlik}</td><td>{svAd(s.seviye)}</td><td>{sureMetni(s.sure)}</td><td>{s.hata}</td><td>{s.ipucu}</td><td><b>{s.puan}</b>{s.yarim && <span className="kucuk"> · yarım</span>}</td>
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
          <thead><tr><th>Rumuz</th><th>Puan</th><th>Çözülen</th><th>Hesap</th><th>Durum</th><th>Arkadaş</th><th>Açık şikâyet</th><th>Katılım</th><th>Son görülme</th><th /></tr></thead>
          <tbody>{p.oyuncular.length ? p.oyuncular.map((u) => (
            <tr key={u.id}><td><b>{u.rumuz}</b></td><td>{sayi(u.puan)}</td><td>{u.cozulen}</td><td>{u.hesap === 'google' ? 'Google' : u.hesap === 'eposta' ? 'E-posta' : 'Misafir'}</td><td>{u.durum === 'oyunda' ? 'Oyunda' : u.durum === 'cevrimici' ? 'Çevrimiçi' : '—'}</td><td>{u.arkadas || '—'}</td><td>{u.sikayet ? <b style={{ color: 'var(--kirmizi)' }}>{u.sikayet}</b> : '—'}</td><td>{zaman(u.olusturma)}</td><td>{zaman(u.son)}</td>
              <td style={{ whiteSpace: 'nowrap' }}><Islem islem="rumuz" id={u.id} rumuz={u.rumuz} etiket="Rumuz değiştir" /> <Islem islem="oyuncuSil" id={u.id} etiket="Sil" onay={`${u.rumuz} ve bütün sonuçları kalıcı olarak silinsin mi?`} /></td></tr>
          )) : <tr><td colSpan={10} className="kucuk">Oyuncu bulunamadı.</td></tr>}</tbody>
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
