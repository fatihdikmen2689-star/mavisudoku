'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useYerel } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni, gunAnahtari } from '../lib/tarih.ts';
import type { SeviyeId } from '@mavisudoku/motor';
import { istatistikOku } from '../lib/kayit.ts';
import type { ProfilDetay } from '../sunucu/profil.ts';
import { UNVANLAR, unvanBul, unvanIlerleme, unvanSirasi } from '../lib/unvan.ts';
import { useArkadaslar, GelenIstekler } from './Arkadaslar.tsx';
import { Avatar, kisiAc, profilYolu } from './Kisi.tsx';
import { Amblem, CerceveliAvatar, amblemTuru } from './Amblem.tsx';
import { MadalyaRafi, MadalyaRozeti } from './Mucadele.tsx';

const RENKLER = ['#0066D6', '#5B5FE0', '#0E9F8A', '#E0782B', '#D6336C', '#1D1D1F'];
const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const kisaTarih = (iso: string) => { const t = new Date(iso); return `${t.getDate()} ${AYLAR[t.getMonth()]}`; };
const UZUN_AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const kisaPuan = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} milyon` : n >= 1000 ? `${Math.round(n / 1000)} bin` : String(n));
const YENI_GUN = 7;
const yeniMi = (iso?: string) => !!iso && new Date(iso).getTime() > Date.now() - YENI_GUN * 86400_000;

interface Ben { oyuncu: { rumuz: string; google: boolean; eposta?: string | null } | null; uyelik?: string; ozet?: { cozulen: number; puan: number; seviyeler: { seviye: SeviyeId; cozulen: number; enIyi: number }[] }; detay?: ProfilDetay; googleAcik?: boolean }

const GOOGLE_HATA: Record<string, string> = { iptal: 'Google ile giriş iptal edildi.', genel: 'Google ile giriş tamamlanamadı. Tekrar dene.', kapali: 'Google ile giriş şu an kapalı.' };

export function Profil({ hataKodu }: { hataKodu?: string }) {
  const ç = useÇ();
  const yerelAdr = useYerel();
  const [ben, setBen] = useState<Ben | null>(null);
  const [rumuz, setRumuz] = useState('');
  const [duzenle, setDuzenle] = useState(false);
  const [mesaj, setMesaj] = useState(hataKodu ? GOOGLE_HATA[hataKodu] ?? GOOGLE_HATA.genel : '');
  const yukle = () => fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x: Ben) => { setBen(x); setRumuz(x.oyuncu?.rumuz ?? ''); });
  useEffect(() => { void yukle(); }, []);
  const kaydet = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/profil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rumuz }) }).then((x) => x.json());
    setMesaj(r.hata ?? ç('Rumuzun güncellendi.'));
    if (!r.hata) { setDuzenle(false); void yukle(); }
  };
  const [renkAc, setRenkAc] = useState(false);
  const renkSec = async (renk: string) => {
    setRenkAc(false);
    setBen((b) => (b?.detay ? { ...b, detay: { ...b.detay, renk } } : b));
    await fetch('/api/profil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ renk }) }).catch(() => {});
  };
  const cikis = async () => { await fetch('/api/cikis', { method: 'POST' }); location.href = yerelAdr('/'); };
  const sil = async () => {
    if (!window.confirm(ç('Hesabın, puanların ve sıralamadaki bütün sonuçların kalıcı olarak silinsin mi? Bu işlem geri alınamaz.'))) return;
    await fetch('/api/profil', { method: 'DELETE' });
    try { Object.keys(localStorage).filter((k) => k.startsWith('ms:')).forEach((k) => localStorage.removeItem(k)); } catch { /* yok */ }
    location.href = yerelAdr('/');
  };
  if (!ben) return <p className="kucuk"><Ç>Yükleniyor…</Ç></p>;
  const o = ben.oyuncu;
  const dt = ben.detay;
  // Seri sunucudan gelir (her cihazda aynı); bu cihazdaki kayıt daha uzunsa onu gösteririz
  // (Hesapta cihaz günleri de sayılır; burada yalnızca bugün ya da dün süren cihaz serisine bakılır)
  const yerel = istatistikOku();
  const yerelSeri = yerel.sonGun === gunAnahtari() || yerel.sonGun === gunAnahtari(new Date(Date.now() - 86400000)) ? yerel.seri : 0;
  const seri = Math.max(dt?.seri.simdi ?? 0, yerelSeri);

  if (!o) {
    return (
      <div className="profil">
        <section className="kart profil-kimlik">
          <i className="profil-avatar" aria-hidden="true">?</i>
          <div><h2 className="h3"><Ç>Henüz oyuncu değilsin</Ç></h2><p className="kucuk"><Ç>İlk bulmacanı bitirince sana bir rumuz verilir.</Ç></p></div>
        </section>
        <div className="dugmeler" style={{ gap: 12 }}>
          <Link href="/gunluk-sudoku-oyna" className="dugme"><Ç>Günün sudokusunu çöz</Ç></Link>
          {ben.googleAcik !== false && <Link href="/giris" className="dugme dugme-gri"><Ç>Google ile gir</Ç></Link>}
        </div>
        {mesaj && <p role="status" className="kucuk"><Ç>{mesaj}</Ç></p>}
      </div>
    );
  }

  const unvan = unvanBul(dt?.puan ?? ben.ozet?.puan ?? 0, dt?.unvan);
  const puan = dt?.puan ?? ben.ozet?.puan ?? 0;
  const ilerle = unvanIlerleme(puan, unvan);
  const cozulen = ben.ozet?.cozulen ?? 0;
  const ortalama = cozulen > 0 ? puan / cozulen : 9000;
  const kacBulmaca = ilerle.sonraki ? Math.max(1, Math.ceil(ilerle.kalan / ortalama)) : 0;
  const enCok = [...(ben.ozet?.seviyeler ?? [])].sort((a, b) => b.cozulen - a.cozulen)[0];
  const uye = !!(o.google || o.eposta);
  const yol = profilYolu(o.rumuz);
  const paylas = async () => {
    const url = `${location.origin}${yol}`;
    const metin = ç('MaviSudoku\'da {0} oldum{1}. Benimle yarışır mısın?', ç(unvan.ad), dt?.genelSira ? ç(', genel sırada {0}.yim', dt.genelSira) : '');
    if (navigator.share) { try { await navigator.share({ title: ç('{0} · MaviSudoku', o.rumuz), text: metin, url }); return; } catch { return; } }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${metin} ${url}`)}`, '_blank', 'noopener');
  };
  const uyelikT = ben.uyelik ? new Date(ben.uyelik) : null;

  return (
    <div className="profil profil-genis">
      <section className="kart profil-kahraman pg-kahraman">
        <div className="profil-avatar-kap">
          <button type="button" className="profil-avatar profil-avatar-cerceve" onClick={() => setRenkAc((x) => !x)} aria-label={ç('Profil rengini değiştir')} aria-expanded={renkAc}><CerceveliAvatar harf={o.rumuz.slice(0, 1).toLocaleUpperCase('tr')} renk={dt?.renk ?? '#0066D6'} tur={amblemTuru(unvan.id, dt?.siraRozeti?.rozet.id)} boyut={72} /><span className="profil-avatar-kalem" aria-hidden="true">✎</span></button>
          {renkAc && (
            <div className="renk-secici" role="group" aria-label={ç('Profil rengi')}>
              {RENKLER.map((rk) => <button key={rk} type="button" style={{ background: rk }} aria-label={`Renk ${rk}`} aria-pressed={dt?.renk === rk} onClick={() => void renkSec(rk)} />)}
            </div>
          )}
        </div>
        {duzenle ? (
          <form className="profil-duzen" onSubmit={kaydet}>
            <input value={rumuz} onChange={(e) => setRumuz(e.target.value)} minLength={3} maxLength={20} autoComplete="nickname" aria-label="Rumuz" autoFocus />
            <button type="submit" className="dugme dugme-kucuk"><Ç>Kaydet</Ç></button>
            <button type="button" className="profil-bag" onClick={() => { setDuzenle(false); setRumuz(o.rumuz); }}><Ç>Vazgeç</Ç></button>
          </form>
        ) : (
          <div className="profil-kahraman-metin">
            <h2 className="h3 profil-ad">{o.rumuz}{dt && <MadalyaRozeti idler={dt.madalyalar.map((m) => m.id)} />}</h2>
            <div className="profil-haplar">
              <span className="hap" style={{ background: unvan.renk, paddingLeft: 7 }}><Amblem tur={amblemTuru(unvan.id)} boyut={16} /><Ç>{unvan.ad}</Ç></span>
              {dt?.siraRozeti && <span className="hap hap-acik" style={{ paddingLeft: 7 }}><Amblem tur={amblemTuru(null, dt.siraRozeti.rozet.id)} boyut={16} /><Ç>{dt.siraRozeti.rozet.ad}</Ç> · #{dt.siraRozeti.sira}</span>}
            </div>
            <p className="kucuk">
              {uyelikT ? ç('{0} {1}\'ten beri oyuncu · ', ç(UZUN_AY[uyelikT.getMonth()]), uyelikT.getFullYear()) : ''}
              {o.eposta ?? (o.google ? ç('Google hesabın bağlı') : ç('Bu cihazda kayıtlı'))} · <button type="button" className="profil-bag" onClick={() => setDuzenle(true)}><Ç>Rumuzu değiştir</Ç></button>
            </p>
          </div>
        )}
      </section>
      {mesaj && <p role="status" className="kucuk pg-mesaj" style={{ marginTop: -4 }}><Ç>{mesaj}</Ç></p>}

      <section className="kart profil-kart pg-unvan">
        {ilerle.sonraki ? (
          <>
            <p className="profil-etiket turuncu"><Ç>Sonraki unvan</Ç></p>
            <p className="profil-sonraki"><Amblem tur={amblemTuru(ilerle.sonraki.id)} boyut={20} /> <Ç>{ilerle.sonraki.ad}</Ç><Ç>&apos;ye</Ç> {ilerle.kalan.toLocaleString('tr-TR')} puan</p>
            <p className="kucuk"><Ç>Senin ortalamanla yaklaşık</Ç> <Ç>{kacBulmaca}</Ç> <Ç>bulmaca daha.</Ç></p>
            <div className="unvan-cubuk" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(ilerle.oran * 100)} aria-label={ç('Sonraki unvana ilerleme')}><i style={{ width: `${Math.max(3, ilerle.oran * 100)}%` }} /></div>
            <div className="unvan-uclar kucuk"><span><Ç>{unvan.ad}</Ç> · {kisaPuan(unvan.esik)}</span><span>{kisaPuan(ilerle.sonraki.esik)} · <Ç>{ilerle.sonraki.ad}</Ç></span></div>
          </>
        ) : (
          <>
            <p className="profil-etiket turuncu"><Ç>En yüksek unvan</Ç></p>
            <p className="profil-sonraki"><Amblem tur="efsane" boyut={20} /> <Ç>Efsanesin. Bu unvan hiç gitmez.</Ç></p>
          </>
        )}
      </section>

      <div className="profil-eylemler">
        <button type="button" className="dugme" onClick={() => void paylas()}><Ç>Profilimi paylaş</Ç></button>
        {uye ? <Link href="/arkadaslar" className="dugme dugme-cizgi"><Ç>+ Arkadaş ekle</Ç></Link> : <Link href="/giris?kayit=1" className="dugme dugme-cizgi"><Ç>+ Arkadaş ekle</Ç></Link>}
      </div>

      <dl className="profil-sayilar profil-sayilar-2">
        <div><dt><Ç>Toplam puan</Ç></dt><dd>{puan.toLocaleString('tr-TR')}</dd><small><Ç>Tüm zamanlar</Ç></small></div>
        <div><dt><Ç>Genel sıra</Ç></dt><dd className="mavi-yazi">{dt?.genelSira ? `#${dt.genelSira}` : '–'}</dd><small>{dt?.siraRozeti ? <><Amblem tur={amblemTuru(null, dt.siraRozeti.rozet.id)} boyut={13} /> <Ç>{dt.siraRozeti.rozet.ad}</Ç></> : dt?.genelSira ? ç('İlk 100 için puan topla') : ç('Bir bulmaca çöz')}</small></div>
        <div><dt><Ç>Çözülen</Ç></dt><dd>{cozulen.toLocaleString('tr-TR')}</dd><small>bulmaca</small></div>
        <div><dt>{enCok ? ç('En iyi süre') : ç('Günlük seri')}</dt><dd>{enCok ? sureMetni(enCok.enIyi) : ç('{0} gün', seri)}</dd><small>{enCok ? SEVIYE[enCok.seviye]?.ad : ç('Günün sudokusu')}</small></div>
      </dl>

      {dt && <SeriKarti seri={seri} enUzun={dt.seri.enUzun} gunler={[...dt.seri.gunler, ...yerel.gunler]} />}

      {dt && <Mucadeleler oda={dt.oda} />}

      {dt && <MadalyaRafi madalyalar={dt.madalyalar} mac={dt.mac} ben />}

      {dt && <Rozetler dt={dt} />}

      {uye && <ArkadaslarKarti />}

      <section className="kart profil-kart pg-yol" aria-labelledby="yol-b">
        <div className="profil-baslik"><h3 id="yol-b" className="profil-etiket mavi"><Ç>Unvan yolu</Ç></h3><span className="kucuk"><Ç>Kazandığın unvan hiç gitmez</Ç></span></div>
        <ol className="unvan-yolu">
          {UNVANLAR.map((u) => {
            const s = unvanSirasi(u.id) - unvanSirasi(unvan.id);
            return (
              <li key={u.id} className={s < 0 ? 'gecti' : s === 0 ? 'simdi' : 'gelecek'}>
                <span className="unvan-daire" aria-hidden="true"><Amblem tur={amblemTuru(u.id)} boyut={26} /></span>
                <b><Ç>{u.ad}</Ç></b><small>{u.esik ? kisaPuan(u.esik) : '0'}</small>
              </li>
            );
          })}
        </ol>
      </section>

      {ben.ozet && ben.ozet.seviyeler.length > 0 && (
        <section className="kart profil-seviyeler pg-sure">
          <h3><Ç>En iyi süreler</Ç></h3>
          <ul>{ben.ozet.seviyeler.map((sv) => <li key={sv.seviye}><span>{SEVIYE[sv.seviye]?.ad ?? sv.seviye}</span><span className="kucuk"><Ç>{sv.cozulen}</Ç> bulmaca</span><b className="sayi">{sureMetni(sv.enIyi)}</b></li>)}</ul>
        </section>
      )}

      {dt && dt.son.length > 0 && (
        <section className="kart profil-seviyeler pg-son" aria-labelledby="son-b">
          <h3 id="son-b"><Ç>Son çözümler</Ç></h3>
          <ul>{dt.son.map((x, i) => <li key={i}><span>{SEVIYE[x.seviye]?.ad ?? x.seviye}{x.gunluk ? ç(' · günün sudokusu') : ''}</span><span className="kucuk">{kisaTarih(x.tarih)} · {x.puan.toLocaleString('tr-TR')} p</span><b className="sayi">{sureMetni(x.sure)}</b></li>)}</ul>
        </section>
      )}

      {!uye && (
        <section className="kart profil-google">
          <div><b><Ç>Hesabını kaydet</Ç></b><p className="kucuk"><Ç>E-postanla ya da Google ile kaydol; puanın, unvanın ve serin her cihazda seninle gelir. Arkadaş eklemek de kayıtla açılır.</Ç></p></div>
          <Link href="/giris?kayit=1" className="dugme dugme-kucuk"><Ç>Ücretsiz kaydol</Ç></Link>
        </section>
      )}

      <div className="profil-alt">
        <Link href="/sudoku-siralamasi" className="profil-bag"><Ç>Sıralamaya git</Ç></Link>
        <button type="button" className="profil-bag" onClick={cikis}><Ç>Çıkış yap</Ç></button>
        <button type="button" className="profil-bag kirmizi" onClick={sil}><Ç>Hesabımı sil</Ç></button>
      </div>
    </div>
  );
}

function Mucadeleler({ oda }: { oda: ProfilDetay['oda'] }) {
  const v = useArkadaslar();
  const rakipler = v?.rakipler ?? [];
  const oran = oda.oynanan ? Math.round((oda.kazanilan / oda.oynanan) * 100) : 0;
  return (
    <section className="kart profil-kart pg-muc" aria-labelledby="muc-b">
      <div className="profil-baslik"><h3 id="muc-b" className="profil-etiket kirmizi-yazi"><Ç>Mücadeleler</Ç></h3><span className="kucuk"><Ç>Arkadaşlarınla oynadıkların</Ç></span></div>
      {oda.oynanan === 0 ? (
        <p className="kucuk"><Ç>Henüz bir odada yarışmadın.</Ç> <Link href="/arkadasinla-sudoku-oyna"><Ç>Arkadaşınla oyna</Ç></Link> <Ç>ya da bir isme dokunup davet et.</Ç></p>
      ) : (
        <>
          <div className="muc-kutular">
            <div><b><Ç>{oda.oynanan}</Ç></b><small><Ç>oynadın</Ç></small></div>
            <div><b className="yesil-yazi"><Ç>{oda.kazanilan}</Ç></b><small><Ç>kazandın</Ç></small></div>
            <div><b className="mavi-yazi">%<Ç>{oran}</Ç></b><small>kazanma</small></div>
          </div>
          {rakipler.length > 0 && (
            <>
              <p className="muc-alt"><Ç>Kime karşı</Ç></p>
              <ul className="rakip-liste">
                {rakipler.map((r) => (
                  <li key={r.rumuz}>
                    <button type="button" className="arkadas-kisi" onClick={() => kisiAc(r.rumuz)}><Avatar rumuz={r.rumuz} renk={r.renk} boyut={24} /><span>{r.rumuz}</span></button>
                    <span className="kucuk">sen <b className={r.sen > r.o ? 'yesil-yazi' : r.sen < r.o ? 'kirmizi-yazi' : ''}><Ç>{r.sen}</Ç> – <Ç>{r.o}</Ç></b></span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  );
}

function Rozetler({ dt }: { dt: ProfilDetay }) {
  const ç = useÇ();
  const kazanilan = dt.rozetler.filter((x) => x.var);
  const sonKazanilan = [...kazanilan].sort((a, b) => (dt.zamanlar[`rozet:${b.id}`] ?? '').localeCompare(dt.zamanlar[`rozet:${a.id}`] ?? ''))[0];
  const [secili, setSecili] = useState<string | null>(null);
  const r = dt.rozetler.find((x) => x.id === (secili ?? sonKazanilan?.id)) ?? null;
  const zaman = r ? dt.zamanlar[`rozet:${r.id}`] : undefined;
  const zamanMetni = zaman && new Date(zaman).getTime() > 0 ? ç('{0} {1}\'da kazandın.', new Date(zaman).getDate(), ç(AYLAR[new Date(zaman).getMonth()])) : ç('Kazandın.');
  return (
    <section className="kart profil-kart pg-rozet" aria-labelledby="rozet-b">
      <div className="profil-baslik"><h3 id="rozet-b" className="profil-etiket mor"><Ç>Rozetler</Ç></h3><span className="kucuk"><Ç>{kazanilan.length}</Ç> / <Ç>{dt.rozetler.length}</Ç></span></div>
      <ul className="rozet-izgara">
        {dt.rozetler.map((x) => (
          <li key={x.id} className={`${x.var ? 'var' : ''} ${r?.id === x.id ? 'secili' : ''}`}>
            <button type="button" onClick={() => setSecili(x.id)} aria-pressed={r?.id === x.id}>
              <span className="rozet-simge" aria-hidden="true"><Ç>{x.simge}</Ç></span>
              {x.var && yeniMi(dt.zamanlar[`rozet:${x.id}`]) && <em className="rozet-yeni"><Ç>Yeni</Ç></em>}
              <b><Ç>{x.ad}</Ç></b>
              {!x.var && x.ilerleme && <small><Ç>{x.ilerleme}</Ç></small>}
            </button>
          </li>
        ))}
      </ul>
      {r && (
        <div className="rozet-detay">
          <span aria-hidden="true"><Ç>{r.simge}</Ç></span>
          <div><b><Ç>{r.ad}</Ç></b><p className="kucuk"><Ç>{r.aciklama}</Ç>. {r.var ? zamanMetni : r.ilerleme ? ç('Şu an {0}.', r.ilerleme) : ç('Henüz kazanmadın.')}</p></div>
        </div>
      )}
    </section>
  );
}

function ArkadaslarKarti() {
  const v = useArkadaslar();
  if (!v) return null;
  return (
    <section className="kart profil-kart pg-ark" aria-labelledby="ark-b">
      <div className="profil-baslik"><h3 id="ark-b" className="profil-etiket yesil-yazi"><Ç>Arkadaşların</Ç></h3><Link href="/arkadaslar" className="kucuk mavi-yazi"><Ç>Tümünü gör ›</Ç></Link></div>
      <GelenIstekler gelen={v.gelen} />
      {v.arkadaslar.length > 0 ? (
        <ul className="arkadas-yuvarlak">
          {v.arkadaslar.slice(0, 5).map((a) => (
            <li key={a.rumuz}><button type="button" onClick={() => kisiAc(a.rumuz)}><Avatar rumuz={a.rumuz} renk={a.renk} durum={a.durum} boyut={52} tur={amblemTuru(a.unvan?.id, a.rozet?.id)} /><span>{a.rumuz}</span></button></li>
          ))}
        </ul>
      ) : (
        <p className="kucuk"><Ç>Henüz arkadaşın yok. Sıralamada bir isme dokun ya da kullanıcı adıyla ara.</Ç></p>
      )}
      <div className="profil-eylemler">
        <Link href="/arkadaslar" className="dugme dugme-cizgi"><Ç>+ Arkadaş ekle</Ç></Link>
        <Link href="/arkadaslar" className="dugme dugme-cizgi"><Ç>Mücadeleye davet et</Ç></Link>
      </div>
    </section>
  );
}

/** Profildeki "Serin" kartı: son 7 gün, bir hafta hedefi ve günün sudokusuna geçiş */
function SeriKarti({ seri, enUzun, gunler }: { seri: number; enUzun: number; gunler: string[] }) {
  const ç = useÇ();
  const cozulen = new Set(gunler);
  const bugun = gunAnahtari();
  const gunAdi = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', weekday: 'short' });
  const hafta = Array.from({ length: 7 }, (_, k) => {
    const t = new Date(Date.now() - (6 - k) * 86400000);
    const anahtar = gunAnahtari(t);
    return { anahtar, ad: k === 6 ? ç('Bugün') : gunAdi.format(t).replace('.', ''), dolu: cozulen.has(anahtar) };
  });
  const bugunTamam = cozulen.has(bugun);
  const enUzunGun = Math.max(enUzun, seri);
  const hedef = Math.min(seri, 7);
  const rozetVar = enUzun >= 7;
  return (
    <section className="kart seri-karti pg-seri" aria-labelledby="seri-b">
      <div className="profil-baslik">
        <h3 id="seri-b"><span aria-hidden="true">🔥</span> {seri ? ç('Serin: {0} gün', seri) : ç('Serin yok')}</h3>
        {enUzunGun > 0 && <span className="kucuk"><Ç>En uzun</Ç> <Ç>{enUzunGun}</Ç> <Ç>gün</Ç></span>}
      </div>
      <ol className="seri-hafta" aria-label={ç('Son yedi günde {0} gün günün sudokusunu çözdün', hafta.filter((g) => g.dolu).length)}>
        {hafta.map((g, k) => (
          <li key={g.anahtar} className={`${g.dolu ? 'dolu' : ''}${k === 6 ? ' bugun' : ''}`} title={g.anahtar}>
            <i aria-hidden="true">{g.dolu && <svg viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</i>
            <span><Ç>{g.ad}</Ç></span>
          </li>
        ))}
      </ol>
      {seri > 0 && (
        <div className="seri-hedef">
          <div className="seri-hedef-yazi">
            <span><span aria-hidden="true">🏅</span> {seri >= 7 ? ç('Bir hafta tamam, {0} gün üst üste', seri) : rozetVar ? ç('Yeni bir haftaya {0} gün kaldı', 7 - seri) : ç('Bir hafta rozetine {0} gün kaldı', 7 - seri)}</span>
            <span className="kucuk"><Ç>{hedef}</Ç> / 7</span>
          </div>
          <div className="seri-cubuk" role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={hedef}><i style={{ width: `${(hedef / 7) * 100}%` }} /></div>
        </div>
      )}
      {seri === 0 && <p className="seri-davet"><Ç>Günün sudokusunu her gün çöz, serin büyüsün.</Ç></p>}
      {bugunTamam ? (
        <p className="seri-tamam"><span aria-hidden="true">✓</span> <Ç>Bugün tamam. Yarın yeni bulmaca gelir.</Ç></p>
      ) : (
        <>
          <Link href="/gunluk-sudoku-oyna" className="dugme seri-dugme">{seri ? ç('Günün sudokusunu çöz') : ç('Seriye bugün başla')}</Link>
          {seri > 0 && <p className="seri-not kucuk"><Ç>Bugün çözersen serin</Ç> {seri + 1} <Ç>gün olur.</Ç></p>}
        </>
      )}
    </section>
  );
}
