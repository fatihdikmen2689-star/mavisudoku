'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { SeviyeId } from '@mavisudoku/motor';
import { istatistikOku } from '../lib/kayit.ts';
import type { ProfilDetay } from '../sunucu/profil.ts';

const RENKLER = ['#0066D6', '#5B5FE0', '#0E9F8A', '#E0782B', '#D6336C', '#1D1D1F'];
const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const kisaTarih = (iso: string) => { const t = new Date(iso); return `${t.getDate()} ${AYLAR[t.getMonth()]}`; };

interface Ben { oyuncu: { rumuz: string; google: boolean; eposta?: string | null } | null; ozet?: { cozulen: number; puan: number; seviyeler: { seviye: SeviyeId; cozulen: number; enIyi: number }[] }; detay?: ProfilDetay; googleAcik?: boolean }

const GOOGLE_HATA: Record<string, string> = { iptal: 'Google ile giriş iptal edildi.', genel: 'Google ile giriş tamamlanamadı. Tekrar dene.', kapali: 'Google ile giriş şu an kapalı.' };

export function Profil({ hataKodu }: { hataKodu?: string }) {
  const [ben, setBen] = useState<Ben | null>(null);
  const [rumuz, setRumuz] = useState('');
  const [duzenle, setDuzenle] = useState(false);
  const [mesaj, setMesaj] = useState(hataKodu ? GOOGLE_HATA[hataKodu] ?? GOOGLE_HATA.genel : '');
  const yukle = () => fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x: Ben) => { setBen(x); setRumuz(x.oyuncu?.rumuz ?? ''); });
  useEffect(() => { void yukle(); }, []);
  const kaydet = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/profil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rumuz }) }).then((x) => x.json());
    setMesaj(r.hata ?? 'Rumuzun güncellendi.');
    if (!r.hata) { setDuzenle(false); void yukle(); }
  };
  const [renkAc, setRenkAc] = useState(false);
  const renkSec = async (renk: string) => {
    setRenkAc(false);
    setBen((b) => (b?.detay ? { ...b, detay: { ...b.detay, renk } } : b));
    await fetch('/api/profil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ renk }) }).catch(() => {});
  };
  const cikis = async () => { await fetch('/api/cikis', { method: 'POST' }); location.href = '/'; };
  const sil = async () => {
    if (!window.confirm('Hesabın, puanların ve sıralamadaki bütün sonuçların kalıcı olarak silinsin mi? Bu işlem geri alınamaz.')) return;
    await fetch('/api/profil', { method: 'DELETE' });
    try { Object.keys(localStorage).filter((k) => k.startsWith('ms:')).forEach((k) => localStorage.removeItem(k)); } catch { /* yok */ }
    location.href = '/';
  };
  if (!ben) return <p className="kucuk">Yükleniyor…</p>;
  const o = ben.oyuncu;
  const dt = ben.detay;
  // Seri sunucudan gelir (her cihazda aynı); bu cihazdaki kayıt daha uzunsa onu gösteririz
  const seri = Math.max(dt?.seri.simdi ?? 0, istatistikOku().seri);

  if (!o) {
    return (
      <div className="profil">
        <section className="kart profil-kimlik">
          <i className="profil-avatar" aria-hidden="true">?</i>
          <div><h2 className="h3">Henüz oyuncu değilsin</h2><p className="kucuk">İlk bulmacanı bitirince sana bir rumuz verilir.</p></div>
        </section>
        <div className="dugmeler" style={{ gap: 12 }}>
          <Link href="/gunluk-sudoku-oyna" className="dugme">Günün sudokusunu çöz</Link>
          {ben.googleAcik !== false && <Link href="/giris" className="dugme dugme-gri">Google ile gir</Link>}
        </div>
        {mesaj && <p role="status" className="kucuk">{mesaj}</p>}
      </div>
    );
  }

  return (
    <div className="profil">
      <section className="kart profil-kimlik">
        <div className="profil-avatar-kap">
          <button type="button" className="profil-avatar" style={{ background: dt?.renk }} onClick={() => setRenkAc((x) => !x)} aria-label="Profil rengini değiştir" aria-expanded={renkAc}>{o.rumuz.slice(0, 1).toLocaleUpperCase('tr')}<span className="profil-avatar-kalem" aria-hidden="true">✎</span></button>
          {renkAc && (
            <div className="renk-secici" role="group" aria-label="Profil rengi">
              {RENKLER.map((rk) => <button key={rk} type="button" style={{ background: rk }} aria-label={`Renk ${rk}`} aria-pressed={dt?.renk === rk} onClick={() => void renkSec(rk)} />)}
            </div>
          )}
        </div>
        {duzenle ? (
          <form className="profil-duzen" onSubmit={kaydet}>
            <input value={rumuz} onChange={(e) => setRumuz(e.target.value)} minLength={3} maxLength={20} autoComplete="nickname" aria-label="Rumuz" autoFocus />
            <button type="submit" className="dugme dugme-kucuk">Kaydet</button>
            <button type="button" className="profil-bag" onClick={() => { setDuzenle(false); setRumuz(o.rumuz); }}>Vazgeç</button>
          </form>
        ) : (
          <div style={{ minWidth: 0 }}>
            <h2 className="h3 profil-ad">{o.rumuz}</h2>
            <p className="kucuk">{o.eposta ?? (o.google ? 'Google hesabın bağlı' : 'Bu cihazda kayıtlı')} · <button type="button" className="profil-bag" onClick={() => setDuzenle(true)}>Rumuzu değiştir</button></p>
          </div>
        )}
      </section>
      {mesaj && <p role="status" className="kucuk" style={{ marginTop: -4 }}>{mesaj}</p>}

      <dl className="profil-sayilar">
        <div><dt>Toplam puan</dt><dd>{(ben.ozet?.puan ?? 0).toLocaleString('tr-TR')}</dd></div>
        <div><dt>Çözülen</dt><dd>{ben.ozet?.cozulen ?? 0}</dd></div>
        <div><dt>Günlük seri</dt><dd>{seri} gün</dd>{dt && dt.seri.enUzun > seri && <small>En uzun {dt.seri.enUzun} gün</small>}</div>
        <div><dt>Oda galibiyeti</dt><dd>{dt?.oda.kazanilan ?? 0}</dd>{dt && dt.oda.oynanan > 0 && <small>{dt.oda.oynanan} odada</small>}</div>
      </dl>

      {dt && (
        <section className="kart profil-takvim" aria-labelledby="takvim-b">
          <div className="profil-baslik"><h3 id="takvim-b">Son 12 hafta</h3><span className="kucuk">{dt.takvim.reduce((t, g) => t + g.n, 0)} bulmaca</span></div>
          <div className="ptakvim" role="img" aria-label={`Son 12 haftada ${dt.takvim.filter((g) => g.n > 0).length} gün oynadın`}>
            {dt.takvim.map((g) => <i key={g.gun} title={`${g.gun}: ${g.n} bulmaca`} className={`t${Math.min(4, g.n)}`} />)}
          </div>
          <div className="ptakvim-anahtar kucuk"><span>Az</span>{[0, 1, 2, 3, 4].map((k) => <i key={k} className={`t${k}`} />)}<span>Çok</span></div>
        </section>
      )}

      {dt && (
        <section className="kart profil-rozetler" aria-labelledby="rozet-b">
          <div className="profil-baslik"><h3 id="rozet-b">Rozetler</h3><span className="kucuk">{dt.rozetler.filter((x) => x.var).length} / {dt.rozetler.length}</span></div>
          <ul>
            {dt.rozetler.map((x) => (
              <li key={x.id} className={x.var ? 'var' : ''} title={x.aciklama}>
                <span className="rozet-simge" aria-hidden="true">{x.simge}</span>
                <b>{x.ad}</b>
                <span className="kucuk">{x.var ? 'Kazandın' : x.aciklama}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ben.ozet && ben.ozet.seviyeler.length > 0 && (
        <section className="kart profil-seviyeler">
          <h3>En iyi süreler</h3>
          <ul>{ben.ozet.seviyeler.map((sv) => <li key={sv.seviye}><span>{SEVIYE[sv.seviye]?.ad ?? sv.seviye}</span><span className="kucuk">{sv.cozulen} bulmaca</span><b className="sayi">{sureMetni(sv.enIyi)}</b></li>)}</ul>
        </section>
      )}

      {dt && dt.son.length > 0 && (
        <section className="kart profil-seviyeler" aria-labelledby="son-b">
          <h3 id="son-b">Son çözümler</h3>
          <ul>{dt.son.map((x, i) => <li key={i}><span>{SEVIYE[x.seviye]?.ad ?? x.seviye}{x.gunluk ? ' · günün sudokusu' : ''}</span><span className="kucuk">{kisaTarih(x.tarih)} · {x.puan.toLocaleString('tr-TR')} p</span><b className="sayi">{sureMetni(x.sure)}</b></li>)}</ul>
        </section>
      )}

      {!o.google && !o.eposta && (
        <section className="kart profil-google">
          <div><b>Hesabını kaydet</b><p className="kucuk">E-postanla ya da Google ile kaydol; puanın ve serin her cihazda seninle gelir.</p></div>
          <Link href="/giris?kayit=1" className="dugme dugme-kucuk">Ücretsiz kaydol</Link>
        </section>
      )}

      <div className="profil-alt">
        <Link href="/sudoku-siralamasi" className="profil-bag">Sıralamaya git</Link>
        <button type="button" className="profil-bag" onClick={cikis}>Çıkış yap</button>
        <button type="button" className="profil-bag kirmizi" onClick={sil}>Hesabımı sil</button>
      </div>
    </div>
  );
}
