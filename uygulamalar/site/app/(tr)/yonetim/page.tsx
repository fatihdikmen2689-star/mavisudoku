import type { Metadata } from 'next';
import Link from 'next/link';
import {
  yoneticiAl, yonetimAcik, yetkili, panelVerisi, toplulukVerisi, oyuncuListesi, oyuncuDetay, odaListesi, odaDetay, uyariVerisi, hizliSonuclar,
  kayitListesi, yoneticiListesi, SAYFA_BOY, type Yonetici, type OyuncuFiltre, type OdaFiltre,
} from '../../../sunucu/yonetim.ts';
import { YonetimGiris, Cikis, Islem, RolSec, YoneticiEkle } from '../../../bilesenler/Yonetim.tsx';
import { ROL_AD, ROLLER, YETKILER } from '../../../lib/yonetim-rol.ts';
import { SEVIYE, seviyeMi } from '../../../lib/seviye.ts';
import { sureMetni } from '../../../lib/tarih.ts';

export const metadata: Metadata = { title: 'Yönetim', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const sayi = (n: number) => n.toLocaleString('tr-TR');
const TZ = 'Europe/Istanbul';
const zaman = (iso: string) => new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
const gunAy = (iso: string) => new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, day: 'numeric', month: 'short' }).format(new Date(iso));
const saat = (iso: string) => new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
const svAd = (s: string) => (seviyeMi(s) ? SEVIYE[s].ad : s);
const once = (iso: string) => {
  const dk = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (dk < 2) return 'şimdi';
  if (dk < 60) return `${dk} dk önce`;
  if (dk < 24 * 60) return `${Math.round(dk / 60)} sa önce`;
  const g = Math.round(dk / 1440);
  return g === 1 ? 'dün' : g < 30 ? `${g} gün önce` : gunAy(iso);
};
const RENKLER = ['#0066D6', '#1E8E3E', '#B25E09', '#7B4FD6', '#D70015', '#0B3F86', '#0E7C86', '#9C2F7A'];
const renk = (s: string) => RENKLER[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % RENKLER.length];
const Avatar = ({ ad, buyuk }: { ad: string; buyuk?: boolean }) => <span className={`ynt-av${buyuk ? ' ynt-av-b' : ''}`} style={{ background: renk(ad) }}>{ad.slice(0, 1).toLocaleUpperCase('tr')}</span>;

type Bolum = 'genel' | 'oyuncular' | 'sikayetler' | 'hatalar' | 'sonuclar' | 'odalar' | 'ziyaret' | 'kayit' | 'yoneticiler';
const IKON: Record<Bolum, string> = {
  genel: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  oyuncular: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  sikayetler: 'M5 21V4h11l-1.5 4L16 12H5',
  hatalar: 'M12 3l10 17H2zM12 10v4M12 17h.01',
  sonuclar: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  odalar: 'M4 5h16v11H9l-5 4z',
  ziyaret: 'M3 20h18M4 16l5-5 4 4 7-8',
  kayit: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  yoneticiler: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
};
const Ikon = ({ b }: { b: Bolum }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={IKON[b]} /></svg>;

type Ara = { b?: string; q?: string; ara?: string; f?: string; o?: string; k?: string; s?: string };

export default async function Yonetim({ searchParams }: { searchParams: Promise<Ara> }) {
  const y = await yoneticiAl();
  if (!y) return <main className="kap" style={{ padding: '72px 22px 120px' }}><YonetimGiris ortakKapali={!yonetimAcik()} /></main>;
  const a = await searchParams;
  let b: Bolum = (['genel', 'oyuncular', 'sikayetler', 'hatalar', 'sonuclar', 'odalar', 'ziyaret', 'kayit', 'yoneticiler'] as Bolum[]).find((x) => x === a.b) ?? 'genel';
  // Üstteki arama: oda kodu ise odaya, değilse oyunculara
  const q = (a.q ?? '').trim();
  let odaKod = a.k ?? '', oyuncuAra = a.ara ?? '';
  if (q) { if (/^[a-z0-9]{4,6}$/i.test(q) && (await odaDetay(q.toUpperCase()))) { b = 'odalar'; odaKod = q.toUpperCase(); } else { b = 'oyuncular'; oyuncuAra = q; } }
  if (b === 'kayit' && !yetkili(y, 'kayit')) b = 'genel';
  const u = await uyariVerisi();

  const MENU: { grup?: string; b: Bolum; ad: string; rozet?: number; gizli?: boolean }[] = [
    { b: 'genel', ad: 'Genel bakış' },
    { b: 'oyuncular', ad: 'Oyuncular' },
    { b: 'sikayetler', ad: 'Şikâyetler', rozet: u.sikayetAcik },
    { b: 'hatalar', ad: 'Hata bildirimleri', rozet: u.hataAcik },
    { b: 'sonuclar', ad: 'Sonuçlar ve sıralama', rozet: u.hizli24 },
    { b: 'odalar', ad: 'Odalar ve sohbet', rozet: u.filtre24 },
    { grup: 'Veri', b: 'ziyaret', ad: 'Ziyaret ve indirmeler' },
    { grup: 'Yönetim', b: 'kayit', ad: 'İşlem kaydı', gizli: !yetkili(y, 'kayit') },
    { b: 'yoneticiler', ad: 'Yöneticiler ve yetkiler' },
  ];

  return (
    <div className="ynt">
      <aside className="ynt-yan">
        <Link href="/yonetim" className="ynt-logo"><span className="ynt-logo-simge" aria-hidden /><span><b>MaviSudoku</b><small>Yönetim</small></span></Link>
        <nav className="ynt-menu" aria-label="Yönetim menüsü">
          {MENU.filter((m) => !m.gizli).map((m) => (
            <div key={m.b} className="ynt-menu-oge">
              {m.grup && <p className="ynt-menu-grup">{m.grup}</p>}
              <Link href={`/yonetim?b=${m.b}`} className={m.b === b ? 'ynt-menu-bag secili' : 'ynt-menu-bag'} aria-current={m.b === b ? 'page' : undefined}>
                <Ikon b={m.b} /><span>{m.ad}</span>{!!m.rozet && <em>{m.rozet}</em>}
              </Link>
            </div>
          ))}
        </nav>
        <div className="ynt-ben">
          <Avatar ad={y.ad} />
          <span><b>{y.ad}</b><small>{ROL_AD[y.rol]} · {y.ortak ? 'ortak şifreyle' : 'kişisel hesap'}</small></span>
          <Cikis />
        </div>
      </aside>
      <main className="ynt-ana">
        {b === 'genel' && <Genel u={u} />}
        {b === 'oyuncular' && <Oyuncular y={y} filtre={(a.f as OyuncuFiltre) || 'tumu'} ara={oyuncuAra} sayfa={Math.max(0, Number(a.s) || 0)} secili={a.o} />}
        {b === 'sikayetler' && <Sikayetler y={y} />}
        {b === 'hatalar' && <Hatalar y={y} />}
        {b === 'sonuclar' && <Sonuclar y={y} />}
        {b === 'odalar' && <Odalar y={y} filtre={(a.f as OdaFiltre) || 'acik'} kod={odaKod} />}
        {b === 'ziyaret' && <Ziyaret />}
        {b === 'kayit' && <Kayit />}
        {b === 'yoneticiler' && <Yoneticiler y={y} />}
      </main>
    </div>
  );
}

function Baslik({ baslik, alt, arama = true }: { baslik: string; alt?: string; arama?: boolean }) {
  return (
    <header className="ynt-bas">
      <div><h1>{baslik}</h1>{alt && <p>{alt}</p>}</div>
      <div className="ynt-bas-sag">
        {arama && <form action="/yonetim" className="ynt-arama" role="search">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input name="q" placeholder="Oyuncu ya da oda kodu ara" aria-label="Oyuncu ya da oda kodu ara" />
        </form>}
        <Link href="" className="ynt-kucuk-dugme">Yenile</Link>
      </div>
    </header>
  );
}

const Kart = ({ baslik, sag, children, sinif = '' }: { baslik?: React.ReactNode; sag?: React.ReactNode; children: React.ReactNode; sinif?: string }) => (
  <section className={`ynt-kart ${sinif}`}>{(baslik || sag) && <div className="ynt-kart-bas">{baslik && <h2>{baslik}</h2>}{sag}</div>}{children}</section>
);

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

/** Ziyaret çubukları ve çözülen bulmaca çizgisi (çizgi kendi ölçeğinde) */
function Birlesik({ veri }: { veri: { etiket: string; cubuk: number; cizgi: number }[] }) {
  const W = 680, H = 200, ust = 14, alt = 22, ec = Math.max(1, ...veri.map((v) => v.cubuk)), el = Math.max(1, ...veri.map((v) => v.cizgi));
  const g = W / veri.length;
  const nokta = veri.map((v, i) => `${i * g + g / 2},${H + ust - (v.cizgi / el) * H * 0.9}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H + ust + alt}`} width="100%" role="img" aria-label="Ziyaret ve çözülen bulmaca grafiği" style={{ display: 'block' }}>
      {[0.25, 0.5, 0.75, 1].map((k) => <line key={k} x1="0" x2={W} y1={H + ust - k * H} y2={H + ust - k * H} stroke="#F0F0F3" />)}
      <line x1="0" x2={W} y1={H + ust} y2={H + ust} stroke="#E5E5EA" />
      {veri.map((v, i) => {
        const h = (v.cubuk / ec) * H, x = i * g + g * 0.18, w = g * 0.64, son = i === veri.length - 1;
        return (
          <g key={i}>
            <title>{`${v.etiket}: ${sayi(v.cubuk)} görüntüleme, ${sayi(v.cizgi)} çözüm`}</title>
            <rect x={x} y={H + ust - h} width={w} height={Math.max(h, v.cubuk ? 2 : 0)} rx={Math.min(3, w / 2)} fill={son ? '#0066D6' : '#C9DCF8'} />
            {i % 5 === 0 && <text x={x + w / 2} y={H + ust + 16} textAnchor="middle" fontSize="11" fill="#86868B">{v.etiket}</text>}
          </g>
        );
      })}
      <polyline points={nokta} fill="none" stroke="#0066D6" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function Kivrim({ veri }: { veri: number[] }) {
  const W = 110, H = 36, en = Math.max(1, ...veri), mn = Math.min(...veri), ar = Math.max(1, en - mn);
  const p = veri.map((v, i) => `${(i / Math.max(1, veri.length - 1)) * W},${H - ((v - mn) / ar) * (H - 4) - 2}`).join(' ');
  return <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden><polyline points={p} fill="none" stroke="#0066D6" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
}

/* ===================== Genel bakış ===================== */
async function Genel({ u }: { u: Awaited<ReturnType<typeof uyariVerisi>> }) {
  const [p, t] = await Promise.all([panelVerisi(), toplulukVerisi()]);
  const o = p.ozet, son14 = p.gunluk.slice(-14), dun = p.gunluk[p.gunluk.length - 2];
  const kisa = (gun: string) => gun.slice(8) + '.' + gun.slice(5, 7);
  const bugun = new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const uyarilar = [
    { n: u.hizli24, var: `${u.hizli24} sonuç çok hızlı görünüyor`, yok: 'Şüpheli hızlı sonuç yok', alt: 'Son 24 saat · seviye ortalamasının dörtte birinden kısa', bag: '/yonetim?b=sonuclar#hizli', dugme: 'İncele' },
    { n: u.filtre24, var: `${u.filtre24} sohbet mesajı filtreye takıldı`, yok: 'Filtreye takılan mesaj yok', alt: 'Son 24 saat · gönderilmedi', bag: u.filtreOda ? `/yonetim?b=odalar&f=filtre&k=${u.filtreOda}` : '/yonetim?b=odalar&f=filtre', dugme: 'Göster' },
    { n: u.sikayetAcik, var: `${u.sikayetAcik} açık şikâyet var`, yok: 'Açık şikâyet yok', alt: 'Oyuncuların bildirdiği', bag: '/yonetim?b=sikayetler', dugme: 'Aç' },
  ];
  const kutular = [
    { ad: 'Ziyaret · bugün', d: o.sayfaBugun, sag: `dün ${sayi(dun?.sayfa ?? 0)}`, seri: son14.map((g) => g.sayfa), alt: `7 gün ${sayi(o.sayfa7)}` },
    { ad: 'Aktif oyuncu', d: o.aktif24, sag: 'son 24 saat', seri: son14.map((g) => g.cozum), alt: `7 gün ${sayi(o.aktif7)}` },
    { ad: 'Çözülen bulmaca · bugün', d: o.cozumBugun, sag: `dün ${sayi(dun?.cozum ?? 0)}`, seri: son14.map((g) => g.cozum), alt: `7 gün ${sayi(o.cozum7)}` },
    { ad: 'Yeni oyuncu · 24 saat', d: o.oyuncu24, sag: `toplam ${sayi(o.oyuncu)}`, seri: son14.map((g) => g.yeni), alt: `7 gün ${sayi(o.oyuncu7)}` },
  ];
  return (
    <>
      <Baslik baslik="Genel bakış" alt={`${bugun} · Türkiye saati`} />
      <div className="ynt-uyarilar">
        {uyarilar.map((x) => (
          <Link key={x.var} href={x.bag} className="ynt-uyari">
            <span className={x.n ? 'ynt-nokta turuncu' : 'ynt-nokta yesil'} />
            <span><b>{x.n ? x.var : x.yok}</b><small>{x.alt}</small></span>
            {!!x.n && <em>{x.dugme} ›</em>}
          </Link>
        ))}
      </div>
      <div className="ynt-kpi">
        {kutular.map((k) => (
          <div key={k.ad} className="ynt-kart ynt-kpi-k">
            <div className="ynt-kpi-ust"><span>{k.ad}</span><small>{k.sag}</small></div>
            <div className="ynt-kpi-orta"><b>{sayi(k.d)}</b><Kivrim veri={k.seri} /></div>
            <small className="ynt-kpi-alt">{k.alt}</small>
          </div>
        ))}
      </div>
      <div className="ynt-izgara ynt-izgara-2-1">
        <Kart baslik="Ziyaret ve çözülen bulmaca" sag={<span className="ynt-soluk">Son 30 gün</span>}>
          <p className="ynt-lejant"><i className="kare" /> Sayfa görüntüleme <i className="cizgi" /> Çözülen bulmaca</p>
          <Birlesik veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), cubuk: g.sayfa, cizgi: g.cozum }))} />
        </Kart>
        <Kart baslik="Şu an sitede" sag={<span className="ynt-canli">Canlı <i /></span>}>
          <div className="ynt-iki-sayi"><p><b>{sayi(t.ozet.cevrimici)}</b> çevrimiçi</p><p><b>{sayi(o.odaSimdi)}</b> açık oda · {sayi(o.odadaSimdi)} kişi</p></div>
          <table className="ynt-tablo ynt-tablo-sik"><tbody>{t.canli.length ? t.canli.slice(0, 6).map((d) => (
            <tr key={d.kod}><td><Link href={`/yonetim?b=odalar&k=${d.kod}`} className="ynt-kod">{d.kod}</Link></td><td>{svAd(d.seviye)}</td><td className="ynt-soluk">{d.oyuncular.split(', ').length} kişi</td>
              <td><span className={d.tur === 'mac' ? 'ynt-durum mavi' : 'ynt-durum gri'}>{d.tur === 'mac' ? 'Oynanıyor' : 'Rakip bekliyor'}</span></td></tr>
          )) : <tr><td className="ynt-soluk">Şu an süren maç ya da bekleyen masa yok.</td></tr>}</tbody></table>
          <Link href="/yonetim?b=odalar" className="ynt-alt-bag">Odalar ve sohbet sayfasında aç ›</Link>
        </Kart>
      </div>
      <div className="ynt-izgara">
        <Kart baslik="Seviyelere göre tamamlama" sag={<span className="ynt-soluk">Son 7 gün · çözülen / başlatılan</span>}>
          <div className="ynt-cubuklar">{p.seviyeler.map((s) => {
            const yuzde = s.basla7 ? Math.min(100, Math.round((s.cozum7 / s.basla7) * 100)) : 0;
            return <div key={s.seviye} className="ynt-cubuk-satir"><span>{svAd(s.seviye)}</span><i><b style={{ width: `${yuzde}%` }} /></i><em>{s.basla7 ? `%${yuzde}` : '—'}</em></div>;
          })}</div>
        </Kart>
        <Kart baslik="En çok görüntülenen sayfalar" sag={<Link href="/yonetim?b=ziyaret" className="ynt-bag">Tümü ›</Link>}>
          <table className="ynt-tablo"><tbody>{p.sayfalar.length ? p.sayfalar.slice(0, 6).map((s) => (
            <tr key={s.yol}><td className="ynt-soluk">{s.yol}</td><td className="sag"><b>{sayi(s.sayi)}</b></td></tr>
          )) : <tr><td className="ynt-soluk">Henüz veri yok.</td></tr>}</tbody></table>
        </Kart>
      </div>
    </>
  );
}

/* ===================== Oyuncular ===================== */
const FILTRELER: [OyuncuFiltre, string][] = [['tumu', 'Tümü'], ['cevrimici', 'Şu an çevrimiçi'], ['google', 'Google bağlı'], ['yeni', 'Yeni katılanlar'], ['susturulmus', 'Susturulmuş'], ['sikayetli', 'Şikâyetli']];
const HESAP = { google: 'Google ile', eposta: 'e-posta ile kayıtlı', misafir: 'misafir (kayıtsız)' } as const;

async function Oyuncular({ y, filtre, ara, sayfa, secili }: { y: Yonetici; filtre: OyuncuFiltre; ara: string; sayfa: number; secili?: string }) {
  const f = FILTRELER.some(([k]) => k === filtre) ? filtre : 'tumu';
  const [l, d] = await Promise.all([oyuncuListesi(f, ara, sayfa), secili ? oyuncuDetay(secili) : null]);
  const bag = (ek: Record<string, string | number>) => '/yonetim?' + new URLSearchParams({ b: 'oyuncular', ...(f !== 'tumu' && { f }), ...(ara && { ara }), ...Object.fromEntries(Object.entries(ek).map(([k, v]) => [k, String(v)])) }).toString();
  return (
    <>
      <Baslik baslik="Oyuncular" alt={`${sayi(l.tum)} oyuncu · son 7 günde ${sayi(l.yeni7)} yeni`} />
      <div className="ynt-izgara ynt-izgara-ana">
        <Kart>
          <div className="ynt-cipler">
            {FILTRELER.map(([k, ad]) => <Link key={k} href={'/yonetim?' + new URLSearchParams({ b: 'oyuncular', ...(k !== 'tumu' && { f: k }), ...(ara && { ara }) })} className={k === f ? 'ynt-cip secili' : 'ynt-cip'}>{ad}</Link>)}
            {ara && <Link href={'/yonetim?b=oyuncular' + (f !== 'tumu' ? `&f=${f}` : '')} className="ynt-cip ynt-cip-ara">“{ara}” ✕</Link>}
          </div>
          <div className="ynt-tablo-kap"><table className="ynt-tablo ynt-tablo-satir">
            <thead><tr><th>Rumuz</th><th>Puan</th><th>Çözülen</th><th>Katılım</th><th>Son görülme</th><th>Durum</th></tr></thead>
            <tbody>{l.satirlar.length ? l.satirlar.map((o) => (
              <tr key={o.id} className={o.id === secili ? 'secili' : ''}>
                <td><Link href={bag({ s: sayfa, o: o.id })} className="ynt-kisi"><Avatar ad={o.rumuz} /><b>{o.rumuz}</b></Link></td>
                <td>{sayi(o.puan)}</td><td>{sayi(o.cozulen)}</td><td>{gunAy(o.olusturma)}</td><td>{once(o.son)}</td>
                <td>{o.susturma ? <span className="ynt-durum kirmizi">Susturuldu</span> : o.sikayet ? <span className="ynt-durum turuncu">{o.sikayet} şikâyet</span>
                  : o.durum === 'oyunda' ? <span className="ynt-durum mavi">Oyunda</span> : o.durum === 'cevrimici' ? <span className="ynt-durum yesil">Çevrimiçi</span> : <span className="ynt-soluk">—</span>}</td>
              </tr>
            )) : <tr><td colSpan={6} className="ynt-soluk">Oyuncu bulunamadı.</td></tr>}</tbody>
          </table></div>
          <div className="ynt-sayfalama">
            <span className="ynt-soluk">{l.toplam ? `${sayfa * SAYFA_BOY + 1}–${Math.min(l.toplam, (sayfa + 1) * SAYFA_BOY)} / ${sayi(l.toplam)}` : '0'}</span>
            <span>{sayfa > 0 && <Link href={bag({ s: sayfa - 1 })} className="ynt-kucuk-dugme">‹ Önceki</Link>} {(sayfa + 1) * SAYFA_BOY < l.toplam && <Link href={bag({ s: sayfa + 1 })} className="ynt-kucuk-dugme">Sonraki ›</Link>}</span>
          </div>
        </Kart>
        {d ? <OyuncuKart y={y} d={d} /> : <Kart sinif="ynt-bos"><p className="ynt-soluk">Ayrıntıları ve işlemleri görmek için listeden bir oyuncu seç.</p></Kart>}
      </div>
    </>
  );
}

function OyuncuKart({ y, d }: { y: Yonetici; d: NonNullable<Awaited<ReturnType<typeof oyuncuDetay>>> }) {
  return (
    <Kart sinif="ynt-detay">
      <div className="ynt-detay-bas"><Avatar ad={d.rumuz} buyuk /><span><b>{d.rumuz}</b><small>{gunAy(d.olusturma)} tarihinde katıldı · {HESAP[d.hesap]} · son görülme {once(d.son)}</small></span></div>
      {d.susturma && <p className="ynt-not kirmizi"><b>Sohbette susturuldu</b>{new Date(d.susturma).getFullYear() > 2100 ? 'Süresiz.' : `${zaman(d.susturma)} tarihine kadar. Oynamaya devam edebilir.`}</p>}
      {d.hizli > 0 && <p className="ynt-not turuncu"><b>{d.hizli} sonuç ortalamadan çok hızlı</b>Seviye ortalamasının dörtte birinden kısa. Aşağıda turuncu görünüyor; karar senin, otomatik bir şey yapılmaz.</p>}
      {d.sikayetler.length > 0 && <p className="ynt-not turuncu"><b>{d.sikayetler.length} açık şikâyet</b>{d.sikayetler.map((k) => `${k.neden} (${k.sikayetci ?? 'silinmiş hesap'}, ${gunAy(k.zaman)})`).join(' · ')} <Link href="/yonetim?b=sikayetler">Şikâyetler ›</Link></p>}
      <div className="ynt-mini-kutular">
        <div><span>Puan</span><b>{sayi(d.puan)}</b></div><div><span>Çözülen</span><b>{sayi(d.cozulen)}</b></div>
        <div><span>Sıralama</span><b>{d.sira ? `#${sayi(d.sira)}` : '—'}</b></div><div><span>Hata ort.</span><b>{d.ortHata.toLocaleString('tr-TR')}</b></div>
      </div>
      <div className="ynt-unvan-satir">
        <span className="ynt-durum mavi">{d.unvan}</span>
        {d.siraRozeti && <span className="ynt-durum turuncu">{d.siraRozeti}</span>}
        {d.rozetler.map((r) => <span key={r} className="ynt-durum gri">{r}</span>)}
      </div>
      <div className="ynt-kart-bas"><h3>Son çözümler</h3>{yetkili(y, 'sonuc') && <span className="ynt-soluk">Çıkar: sıralamadan çıkarır</span>}</div>
      <table className="ynt-tablo ynt-tablo-sik"><tbody>{d.cozumler.length ? d.cozumler.map((c) => (
        <tr key={c.id} className={c.hizli ? 'turuncu' : ''}><td><b>{svAd(c.seviye)}</b></td><td className={c.hizli ? 'ynt-turuncu-y' : ''}>{sureMetni(c.sure)}{c.yarim && ' · yarım'}</td><td className="ynt-soluk">{c.hata} hata</td><td className="ynt-soluk">{zaman(c.zaman)}</td>
          <td className="sag">{yetkili(y, 'sonuc') && <Islem islem="sonucSil" id={c.id} etiket="Çıkar" sinif={c.hizli ? 'ynt-bag kirmizi' : 'ynt-bag'} onay={`${d.rumuz} adlı oyuncunun ${svAd(c.seviye)} sonucu (${sureMetni(c.sure)}) sıralamadan çıkarılsın mı? Sonuç silinir.`} />}</td></tr>
      )) : <tr><td className="ynt-soluk">Henüz çözümü yok.</td></tr>}</tbody></table>
      <h3 className="ynt-alt-baslik">İşlemler</h3>
      <div className="ynt-islemler">
        {yetkili(y, 'rumuz') && <Islem islem="rumuz" id={d.id} rumuz={d.rumuz} sinif="ynt-islem-k" etiket={<><b>Rumuzu değiştir</b><small>Uygunsuz bir ad için. Eski ad işlem kaydına yazılır.</small></>} />}
        {yetkili(y, 'sustur') && (d.susturma
          ? <Islem islem="susturKaldir" id={d.id} sinif="ynt-islem-k" etiket={<><b>Susturmayı kaldır</b><small>Sohbette yeniden yazabilir.</small></>} />
          : <div className="ynt-islem-k ynt-islem-grup"><b>Sohbette sustur</b><small>Oda sohbetine yazamaz, oynamaya devam eder.</small>
            <span>{([['24s', '24 saat'], ['7g', '7 gün'], ['suresiz', 'Süresiz']] as const).map(([k, ad]) => <Islem key={k} islem="sustur" id={d.id} ek={{ sure: k }} etiket={ad} sinif="ynt-cip" onay={`${d.rumuz} sohbette ${ad.toLocaleLowerCase('tr')} susturulsun mu?`} />)}</span></div>)}
        {yetkili(y, 'hesapSil') && <Islem islem="oyuncuSil" id={d.id} silOnay={d.rumuz} sinif="ynt-islem-k tehlike" etiket={<><b>Hesabı sil</b><small>Geri alınamaz. Onay için rumuzu yazman istenir.</small></>} />}
        {!yetkili(y, 'rumuz') && <p className="ynt-soluk">{ROL_AD[y.rol]} rolüyle yalnızca görüntüleyebilirsin.</p>}
      </div>
    </Kart>
  );
}

/* ===================== Şikâyetler ===================== */
async function Sikayetler({ y }: { y: Yonetici }) {
  const t = await toplulukVerisi();
  const to = t.ozet, yetki = yetkili(y, 'sikayet');
  return (
    <>
      <Baslik baslik="Şikâyetler" alt={`${sayi(to.sikayetAcik)} açık · son 7 günde ${sayi(to.sikayet7)} · ${sayi(to.engel)} engelleme`} />
      <Kart>
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Zaman</th><th>Şikâyet edilen</th><th>Sebep</th><th>Şikâyet eden</th><th>Bu kişiye açık</th><th>Durum</th><th /></tr></thead>
          <tbody>{t.sikayetler.length ? t.sikayetler.map((k) => (
            <tr key={k.id} style={k.kapandi ? { opacity: 0.55 } : undefined}><td>{zaman(k.zaman)}</td>
              <td><Link href={`/yonetim?b=oyuncular&o=${encodeURIComponent(k.hedefId)}`} className="ynt-kisi"><Avatar ad={k.hedef} /><b>{k.hedef}</b></Link></td>
              <td>{k.neden}</td><td>{k.sikayetci ?? '(silinmiş hesap)'}</td><td>{k.hedefAcik}</td>
              <td>{k.kapandi ? <span className="ynt-soluk">Kapandı · {zaman(k.kapandi)}</span> : <span className="ynt-durum turuncu">Açık</span>}</td>
              <td className="sag">{yetki && (k.kapandi ? <Islem islem="sikayetAc" id={k.id} etiket="Yeniden aç" /> : <Islem islem="sikayetKapat" id={k.id} etiket="İncelendi, kapat" />)}</td></tr>
          )) : <tr><td colSpan={7} className="ynt-soluk">Henüz şikâyet yok.</td></tr>}</tbody>
        </table></div>
        <p className="ynt-soluk" style={{ marginTop: 12 }}>Oyuncuya işlem yapmak (rumuz, susturma, silme) için adına tıkla.</p>
      </Kart>
    </>
  );
}

/* ===================== Hata bildirimleri ===================== */
async function Hatalar({ y }: { y: Yonetici }) {
  const t = await toplulukVerisi();
  const to = t.ozet, yetki = yetkili(y, 'sikayet');
  return (
    <>
      <Baslik baslik="Hata bildirimleri" alt={`${sayi(to.hataAcik)} açık · son 7 günde ${sayi(to.hata7)} · bu ay kapatılan ${sayi(to.hataKapananAy)}`} />
      <Kart>
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Zaman</th><th>Konu</th><th>Ne oldu</th><th>Sayfa</th><th>Cihaz</th><th>Durum</th><th /></tr></thead>
          <tbody>{t.hatalar.length ? t.hatalar.map((h) => (
            <tr key={h.id} style={h.kapandi ? { opacity: 0.55 } : undefined}><td style={{ whiteSpace: 'nowrap' }}>{zaman(h.zaman)}</td><td style={{ whiteSpace: 'nowrap' }}><b>{h.tur}</b></td>
              <td style={{ minWidth: 260, whiteSpace: 'pre-wrap' }}>{h.metin}</td><td><a href={h.sayfa} target="_blank" rel="noopener">{h.sayfa}</a></td><td className="ynt-soluk">{h.cihaz}</td>
              <td>{h.kapandi ? <span className="ynt-soluk">Kapandı · {zaman(h.kapandi)}</span> : <span className="ynt-durum turuncu">Açık</span>}</td>
              <td className="sag">{yetki && (h.kapandi ? <Islem islem="hataAc" id={h.id} etiket="Yeniden aç" /> : <Islem islem="hataKapat" id={h.id} etiket="Çözüldü, kapat" />)}</td></tr>
          )) : <tr><td colSpan={7} className="ynt-soluk">Henüz hata bildirimi yok.</td></tr>}</tbody>
        </table></div>
        <p className="ynt-soluk" style={{ marginTop: 12 }}>Bildirimler anonimdir: kimin gönderdiği ve IP adresi tutulmaz.</p>
      </Kart>
    </>
  );
}

/* ===================== Sonuçlar ve sıralama ===================== */
async function Sonuclar({ y }: { y: Yonetici }) {
  const [p, t, h] = await Promise.all([panelVerisi(), toplulukVerisi(), hizliSonuclar()]);
  const yetki = yetkili(y, 'sonuc');
  return (
    <>
      <Baslik baslik="Sonuçlar ve sıralama" alt={`Bugün ${sayi(p.ozet.cozumBugun)} çözüm · 7 günde ${sayi(p.ozet.cozum7)} · toplam ${sayi(p.ozet.cozum)}`} />
      <Kart baslik={<span id="hizli">Çok hızlı sonuçlar · 7 gün</span>} sag={<span className="ynt-soluk">Seviye ortalamasının dörtte birinden kısa. Otomatik bir şey yapılmaz.</span>}>
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Zaman</th><th>Oyuncu</th><th>Seviye</th><th>Süre</th><th>Seviye ortalaması</th><th /></tr></thead>
          <tbody>{h.length ? h.map((s) => (
            <tr key={s.id}><td>{zaman(s.zaman)}</td><td><Link href={`/yonetim?b=oyuncular&o=${encodeURIComponent(s.oyuncuId)}`} className="ynt-kisi"><Avatar ad={s.rumuz} /><b>{s.rumuz}</b></Link></td><td>{svAd(s.seviye)}</td>
              <td className="ynt-turuncu-y">{sureMetni(s.sure)}</td><td>{sureMetni(s.ort)}</td>
              <td className="sag">{yetki && <Islem islem="sonucSil" id={s.id} etiket="Çıkar" sinif="ynt-bag kirmizi" onay={`${s.rumuz} adlı oyuncunun bu sonucu sıralamadan çıkarılsın mı? Sonuç silinir.`} />}</td></tr>
          )) : <tr><td colSpan={6} className="ynt-soluk">Şüpheli hızlı sonuç yok.</td></tr>}</tbody>
        </table></div>
      </Kart>
      <Kart baslik="Son çözümler">
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Zaman</th><th>Oyuncu</th><th>Bulmaca</th><th>Seviye</th><th>Süre</th><th>Hata</th><th>İpucu</th><th>Puan</th><th /></tr></thead>
          <tbody>{p.sonCozumler.length ? p.sonCozumler.map((s) => (
            <tr key={s.id}><td>{zaman(s.zaman)}</td><td><b>{s.rumuz}</b></td><td className="ynt-soluk">{s.kimlik}</td><td>{svAd(s.seviye)}</td><td>{sureMetni(s.sure)}</td><td>{s.hata}</td><td>{s.ipucu}</td><td><b>{s.puan}</b>{s.yarim && <span className="ynt-soluk"> · yarım</span>}</td>
              <td className="sag">{yetki && <Islem islem="sonucSil" id={s.id} etiket="Çıkar" onay={`${s.rumuz} adlı oyuncunun bu sonucu sıralamadan çıkarılsın mı? Sonuç silinir.`} />}</td></tr>
          )) : <tr><td colSpan={9} className="ynt-soluk">Henüz çözüm yok.</td></tr>}</tbody>
        </table></div>
      </Kart>
      <Kart baslik="Seviyeler">
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Seviye</th><th>Başlatılan (7g)</th><th>Çözülen (7g)</th><th>Tamamlama</th><th>Toplam çözüm</th><th>Ort. süre</th><th>Ort. hata</th><th>Ort. ipucu</th><th>Ort. puan</th></tr></thead>
          <tbody>{p.seviyeler.map((s) => (
            <tr key={s.seviye}><td>{svAd(s.seviye)}</td><td>{sayi(s.basla7)}</td><td>{sayi(s.cozum7)}</td><td>{s.basla7 ? `%${Math.round((s.cozum7 / s.basla7) * 100)}` : '—'}</td><td>{sayi(s.cozumTum)}</td><td>{s.cozumTum ? sureMetni(s.ortSure) : '—'}</td><td>{s.ortHata}</td><td>{s.ortIpucu}</td><td>{s.ortPuan}</td></tr>
          ))}</tbody>
        </table></div>
      </Kart>
      <div className="ynt-izgara ynt-izgara-3">
        <Kart baslik="Unvanlar">
          <table className="ynt-tablo"><tbody>{t.unvanlar.map((u) => <tr key={u.id}><td>{u.simge} {u.ad}</td><td className="sag">{sayi(u.sayi)}</td></tr>)}</tbody></table>
          <p className="ynt-soluk" style={{ marginTop: 10 }}>Toplam puana göre; kazanılan unvan puan düşse de kalır.</p>
        </Kart>
        <Kart baslik="Sıralama rozetleri · ilk 10">
          <table className="ynt-tablo"><tbody>{t.siralama.length ? t.siralama.map((r) => <tr key={r.sira}><td>{r.sira}.</td><td><b>{r.rumuz}</b></td><td className="sag">{r.rozet}</td></tr>) : <tr><td className="ynt-soluk">Henüz hesaplanmadı. Sıralama sayfası açılınca günde bir kez hesaplanır.</td></tr>}</tbody></table>
        </Kart>
        <Kart baslik="Başarı rozetleri">
          <table className="ynt-tablo"><tbody>{t.rozetler.length ? t.rozetler.map((r) => <tr key={r.kod}><td>{r.simge} {r.ad}</td><td className="sag">{sayi(r.sayi)}</td></tr>) : <tr><td className="ynt-soluk">Henüz kazanılan rozet yok.</td></tr>}</tbody></table>
        </Kart>
      </div>
    </>
  );
}

/* ===================== Odalar ve sohbet ===================== */
const ODA_DURUM = { oynaniyor: ['Oynanıyor', 'mavi'], bekliyor: ['Bekleme salonu', 'gri'], bitti: ['Bitti', 'yesil'], kapandi: ['Kimse kalmadı', 'gri'] } as const;

async function Odalar({ y, filtre, kod }: { y: Yonetici; filtre: OdaFiltre; kod: string }) {
  const f: OdaFiltre = (['acik', 'bugun', 'filtre'] as const).includes(filtre) ? filtre : 'acik';
  const [l, d, t] = await Promise.all([odaListesi(f, ''), kod ? odaDetay(kod.toUpperCase()) : null, toplulukVerisi()]);
  const bag = (k: string) => `/yonetim?b=odalar${f !== 'acik' ? `&f=${f}` : ''}&k=${k}`;
  return (
    <>
      <Baslik baslik="Odalar ve sohbet" alt={`Şu an ${sayi(l.sayi.acik)} açık oda, odalarda ${sayi(l.odadaKisi)} kişi · son 24 saatte ${sayi(l.sayi.bugun)} oda · Rakip Bul masası ${sayi(t.ozet.eslesme24)}`} />
      <div className="ynt-izgara ynt-izgara-1-2">
        <Kart sinif="ynt-oda-liste">
          <div className="ynt-cipler">
            {([['acik', `Açık ${l.sayi.acik}`], ['bugun', `Bugün ${l.sayi.bugun}`], ['filtre', `Filtreye takılan ${l.sayi.filtre}`]] as const).map(([k, ad]) => (
              <Link key={k} href={`/yonetim?b=odalar${k !== 'acik' ? `&f=${k}` : ''}`} className={`ynt-cip${k === f ? ' secili' : ''}${k === 'filtre' && l.sayi.filtre ? ' turuncu' : ''}`}>{ad}</Link>))}
          </div>
          {l.odalar.length ? l.odalar.map((o) => (
            <Link key={o.kod} href={bag(o.kod)} className={`ynt-oda${d?.kod === o.kod ? ' secili' : ''}`}>
              <span className="ynt-oda-ust"><b>{o.kod}</b><span className="ynt-soluk">{svAd(o.seviye)} · {o.eslesme ? 'Rakip Bul' : `${o.kapasite} kişilik`}</span>{o.filtre > 0 && <em>{o.filtre}</em>}</span>
              <span className="ynt-soluk"><i className={`ynt-nokta ${ODA_DURUM[o.durum][1]}`} /> {ODA_DURUM[o.durum][0]} · {o.uye} kişi · {once(o.baslangic ?? o.olusturma)}</span>
            </Link>
          )) : <p className="ynt-soluk" style={{ padding: '12px 4px' }}>{f === 'acik' ? 'Şu an açık oda yok.' : f === 'filtre' ? 'Filtreye takılan mesaj olan oda yok.' : 'Son 24 saatte oda kurulmadı.'}</p>}
        </Kart>
        {d ? <OdaKart y={y} d={d} /> : <Kart sinif="ynt-bos"><p className="ynt-soluk">Oyuncuları ve sohbeti görmek için bir oda seç. Odalar 7 gün sonra silinir.</p></Kart>}
      </div>
    </>
  );
}

function OdaKart({ y, d }: { y: Yonetici; d: NonNullable<Awaited<ReturnType<typeof odaDetay>>> }) {
  const sustur = yetkili(y, 'sustur');
  return (
    <Kart sinif="ynt-detay">
      <div className="ynt-kart-bas">
        <h2 className="ynt-oda-ad">Oda {d.kod} <span className={`ynt-durum ${ODA_DURUM[d.durum][1]}`}>{ODA_DURUM[d.durum][0]}</span></h2>
        {yetkili(y, 'oda') && d.durum !== 'bitti' && <Islem islem="odaKapat" id={d.kod} etiket="Odayı kapat" sinif="ynt-kucuk-dugme kirmizi" onay={`${d.kod} odası kapatılsın mı? Oyun biter, odaya yeniden girilemez.`} />}
      </div>
      <p className="ynt-soluk">{svAd(d.seviye)} · {d.eslesme ? 'Rakip Bul maçı' : `${d.kapasite} kişilik`} · kuran {d.kuran}{d.baslangic ? ` · ${saat(d.baslangic)}'te başladı` : ''} · {d.sohbet === 'hazir' ? 'yalnızca hazır mesajlar' : 'serbest sohbet'}</p>
      <h3 className="ynt-alt-baslik">Oyuncular</h3>
      <table className="ynt-tablo ynt-tablo-sik"><tbody>{d.oyuncular.map((o) => (
        <tr key={o.id}><td><Link href={`/yonetim?b=oyuncular&o=${encodeURIComponent(o.id)}`} className="ynt-kisi"><Avatar ad={o.rumuz} /><b>{o.rumuz}</b></Link></td>
          <td className="ynt-soluk">{o.dolu} hücre · {o.hata} hata</td>
          <td>{o.bitti ? <span className="ynt-durum yesil">Bitirdi</span> : o.ayrildi ? <span className="ynt-soluk">Ayrıldı</span> : o.cevrimici ? <span className="ynt-durum mavi">Oynuyor</span> : <span className="ynt-soluk">Bağlı değil</span>}</td>
          <td className="sag">{o.susturma ? <span className="ynt-durum kirmizi">Susturuldu</span> : sustur && <Islem islem="sustur" id={o.id} ek={{ sure: '24s' }} etiket="24 saat sustur" onay={`${o.rumuz} sohbette 24 saat susturulsun mu? Oynamaya devam eder.`} />}</td></tr>
      ))}</tbody></table>
      <div className="ynt-kart-bas" style={{ marginTop: 18 }}><h3>Sohbet</h3><span className="ynt-soluk">Filtreye takılanların metni saklanmaz ve oyunculara gitmez; yalnızca türü burada görünür.</span></div>
      <div className="ynt-sohbet">{d.akis.length ? d.akis.map((m, i) => (
        <div key={i} className={m.tur === 'filtre' ? 'ynt-mesaj filtre' : 'ynt-mesaj'}><b>{m.rumuz}</b><span>{m.tur === 'filtre' ? `[filtreye takıldı: ${m.metin}]` : m.metin}</span><small>{saat(m.zaman)}</small></div>
      )) : <p className="ynt-soluk">Bu odada sohbet yok.</p>}</div>
      {d.filtreKisi.map((f) => <p key={f.rumuz} className="ynt-not gri"><b>{f.rumuz} bu odada {f.sayi} kez filtreye takıldı.</b>Susturmak istersen oyuncular listesinden yapabilirsin. Karar senin; otomatik bir şey yapılmaz.</p>)}
    </Kart>
  );
}

/* ===================== Ziyaret ve indirmeler ===================== */
async function Ziyaret() {
  const p = await panelVerisi();
  const o = p.ozet, kisa = (gun: string) => gun.slice(8) + '.' + gun.slice(5, 7);
  return (
    <>
      <Baslik baslik="Ziyaret ve indirmeler" alt={`Bugün ${sayi(o.sayfaBugun)} sayfa görüntüleme · 7 gün ${sayi(o.sayfa7)} · 30 gün ${sayi(o.sayfa30)}`} arama={false} />
      <div className="ynt-kpi">
        <div className="ynt-kart ynt-kpi-k"><div className="ynt-kpi-ust"><span>Başlatılan oyun · bugün</span></div><div className="ynt-kpi-orta"><b>{sayi(o.baslaBugun)}</b></div><small className="ynt-kpi-alt">7 gün {sayi(o.basla7)}</small></div>
        <div className="ynt-kart ynt-kpi-k"><div className="ynt-kpi-ust"><span>Tamamlama oranı</span></div><div className="ynt-kpi-orta"><b>{o.basla7 ? `%${Math.round((o.cozum7 / o.basla7) * 100)}` : '—'}</b></div><small className="ynt-kpi-alt">7 gün: çözülen / başlatılan</small></div>
        <div className="ynt-kart ynt-kpi-k"><div className="ynt-kpi-ust"><span>PDF indirme · bugün</span></div><div className="ynt-kpi-orta"><b>{sayi(o.pdfBugun)}</b></div><small className="ynt-kpi-alt">7 gün {sayi(o.pdf7)} · 30 gün {sayi(o.pdf30)}</small></div>
        <div className="ynt-kart ynt-kpi-k"><div className="ynt-kpi-ust"><span>Günün sudokusunu çözen</span></div><div className="ynt-kpi-orta"><b>{sayi(o.gunlukBugun)}</b></div><small className="ynt-kpi-alt">bugün</small></div>
      </div>
      <div className="ynt-izgara">
        <Kart baslik="Sayfa görüntüleme · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.sayfa }))} /></Kart>
        <Kart baslik="Çözülen bulmaca · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.cozum }))} renk="#1D1D1F" /></Kart>
        <Kart baslik="Başlatılan oyun · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.basla }))} renk="#5895E2" /></Kart>
        <Kart baslik="Yeni oyuncu · 30 gün"><Cubuk veri={p.gunluk.map((g) => ({ etiket: kisa(g.gun), deger: g.yeni }))} renk="#2B7BDC" /></Kart>
        <Kart baslik="Saatlere göre sayfa görüntüleme · 30 gün"><Cubuk veri={p.saatler.map((s) => ({ etiket: String(s.saat), deger: s.sayfa }))} etiketHer={3} renk="#84B1EB" /></Kart>
        <Kart baslik="Saatlere göre çözüm · 30 gün"><Cubuk veri={p.saatler.map((s) => ({ etiket: String(s.saat), deger: s.cozum }))} etiketHer={3} renk="#0B3F86" /></Kart>
        <Kart baslik="En çok görüntülenen sayfalar · 7 gün">
          <table className="ynt-tablo"><tbody>{p.sayfalar.length ? p.sayfalar.map((s) => <tr key={s.yol}><td><a href={s.yol} target="_blank" rel="noreferrer">{s.yol}</a></td><td className="sag">{sayi(s.sayi)}</td></tr>) : <tr><td className="ynt-soluk">Henüz veri yok.</td></tr>}</tbody></table>
        </Kart>
        <Kart baslik="PDF indirmeleri · 30 gün">
          <table className="ynt-tablo"><tbody>{p.pdfler.length ? p.pdfler.map((s) => <tr key={s.tur}><td>{s.tur.startsWith('cocuk-') ? `Çocuk ${s.tur.slice(6)}×${s.tur.slice(6)}` : svAd(s.tur)}</td><td className="sag">{sayi(s.sayi)}</td></tr>) : <tr><td className="ynt-soluk">Henüz veri yok.</td></tr>}</tbody></table>
        </Kart>
      </div>
      <p className="ynt-soluk">Sayfa, oyun başlatma ve PDF sayaçları anonimdir; kişi bilgisi tutulmaz. Saatler Türkiye saatidir.</p>
    </>
  );
}

/* ===================== İşlem kaydı ===================== */
async function Kayit() {
  const k = await kayitListesi();
  return (
    <>
      <Baslik baslik="İşlem kaydı" alt="Panelde kim, ne zaman, kime ne yaptı · son 200 işlem" arama={false} />
      <Kart>
        <div className="ynt-tablo-kap"><table className="ynt-tablo">
          <thead><tr><th>Zaman</th><th>Kim</th><th>İşlem</th><th>Kime / neye</th><th>Ayrıntı</th></tr></thead>
          <tbody>{k.length ? k.map((x) => (
            <tr key={x.id}><td>{zaman(x.zaman)}</td><td><b>{x.kim}</b> <span className="ynt-soluk">{(ROL_AD as Record<string, string>)[x.rol] ?? x.rol}</span></td>
              <td>{x.islem === 'giris' ? 'Panele girdi' : x.islem === 'davetKabul' ? 'Daveti kabul etti' : x.islem}</td><td>{x.hedef ?? '—'}</td><td className="ynt-soluk">{x.ayrinti ?? ''}</td></tr>
          )) : <tr><td colSpan={5} className="ynt-soluk">Henüz işlem yok. Bundan sonra paneldeki her değişiklik buraya yazılır.</td></tr>}</tbody>
        </table></div>
      </Kart>
    </>
  );
}

/* ===================== Yöneticiler ve yetkiler ===================== */
async function Yoneticiler({ y }: { y: Yonetici }) {
  const liste = await yoneticiListesi();
  const sahip = yetkili(y, 'yoneticiler');
  return (
    <>
      <header className="ynt-bas">
        <div><h1>Yöneticiler ve yetkiler</h1><p>Kim panele girebilir, kim neyi yapabilir</p></div>
        {sahip && <YoneticiEkle />}
      </header>
      <div className="ynt-izgara ynt-izgara-2-1">
        <div>
          <Kart baslik="Yöneticiler">
            <div className="ynt-yon-satir"><Avatar ad="Sahip" /><span><b>Sahip</b><small>Ortak şifreyle (YONETIM_SIFRESI) girer</small></span><span className="ynt-rol-sabit">Sahip</span><span className="ynt-soluk">{y.ortak ? 'Sen' : ''}</span></div>
            {liste.map((x) => (
              <div key={x.id} className="ynt-yon-satir">
                <Avatar ad={x.ad} />
                <span><b>{x.ad}</b><small className={x.bekliyor ? 'ynt-turuncu-y' : ''}>{x.bekliyor ? (x.davetBitti ? 'Giriş bağlantısının süresi doldu, yeni bağlantı oluştur' : 'Bağlantı oluşturuldu, henüz şifresini belirlemedi') : `Kişisel hesap · ${x.sonGiris ? `son giriş ${once(x.sonGiris)}` : 'henüz girmedi'}`}</small></span>
                {sahip ? <RolSec id={x.id} rol={x.rol} ad={x.ad} /> : <span className="ynt-rol-sabit">{ROL_AD[x.rol]}</span>}
                <span className="ynt-yon-islem">{y.id === x.id ? <span className="ynt-soluk">Sen</span> : sahip && <>
                  <Islem islem="yoneticiDavet" id={x.id} ad={x.ad} etiket="Yeni bağlantı" onay={`${x.ad} için yeni giriş bağlantısı oluşturulsun mu? Açık oturumları kapanır; yeni bağlantıyla şifresini yeniden belirler.`} />
                  <Islem islem="yoneticiKaldir" id={x.id} etiket="Kaldır" sinif="ynt-bag kirmizi" onay={`${x.ad} panelden kaldırılsın mı? Bir daha giremez.`} /></>}</span>
              </div>
            ))}
            {!liste.length && <p className="ynt-soluk" style={{ marginTop: 8 }}>Henüz başka yönetici yok.{sahip ? ' “Yönetici ekle” ile ekleyebilirsin.' : ''}</p>}
          </Kart>
          <Kart baslik="Rollerin yetkileri" sag={<span className="ynt-soluk">Sahip rolü verilmez</span>}>
            <div className="ynt-tablo-kap"><table className="ynt-tablo ynt-matris">
              <thead><tr><th />{ROLLER.map((r) => <th key={r}>{ROL_AD[r]}</th>)}</tr></thead>
              <tbody>{YETKILER.map((k) => <tr key={k.id}><td>{k.ad}</td>{ROLLER.map((r) => <td key={r}>{k.roller.includes(r) ? <span className="ynt-tik" aria-label="var">✓</span> : <span className="ynt-soluk" aria-label="yok">—</span>}</td>)}</tr>)}</tbody>
            </table></div>
          </Kart>
        </div>
        <Kart baslik="Giriş ve güvenlik">
          <ul className="ynt-guvenlik">
            <li><b>Herkes kendi hesabıyla girer</b>Eklediğin kişi, senin ilettiğin tek kullanımlık bağlantıyla kendi şifresini belirler. Ortak şifre yalnızca Sahip içindir.</li>
            <li><b>Rol, yetkiyi belirler</b>Her işlem sunucuda rolüne göre denetlenir; yetkisi olmayan düğmeyi görmez.</li>
            <li><b>Silmeden önce ikinci onay</b>Hesap silmede rumuzu aynen yazmak gerekir. Tek tıkla kalıcı silme olmaz.</li>
            <li><b>Her işlem kayda geçer</b>Kim, ne zaman, kime ne yaptı İşlem kaydında görünür.</li>
            <li><b>Oturum 12 saat sürer</b>Bir yöneticiyi kaldırmak ya da ona yeni bağlantı oluşturmak açık oturumlarını hemen kapatır.</li>
            <li><b>Kişisel bilgi gizli kalır</b>E-posta adresleri panelde görünmez, yalnızca “e-posta ile kayıtlı” yazar.</li>
          </ul>
        </Kart>
      </div>
    </>
  );
}
