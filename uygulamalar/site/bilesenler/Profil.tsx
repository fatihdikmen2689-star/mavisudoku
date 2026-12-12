'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { SeviyeId } from '@mavisudoku/motor';
import { istatistikOku } from '../lib/kayit.ts';

interface Ben { oyuncu: { rumuz: string; google: boolean; eposta?: string | null } | null; ozet?: { cozulen: number; puan: number; seviyeler: { seviye: SeviyeId; cozulen: number; enIyi: number }[] }; googleAcik?: boolean }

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
  const cikis = async () => { await fetch('/api/cikis', { method: 'POST' }); location.href = '/'; };
  const sil = async () => {
    if (!window.confirm('Hesabın, puanların ve sıralamadaki bütün sonuçların kalıcı olarak silinsin mi? Bu işlem geri alınamaz.')) return;
    await fetch('/api/profil', { method: 'DELETE' });
    try { Object.keys(localStorage).filter((k) => k.startsWith('ms:')).forEach((k) => localStorage.removeItem(k)); } catch { /* yok */ }
    location.href = '/';
  };
  if (!ben) return <p className="kucuk">Yükleniyor…</p>;
  const o = ben.oyuncu;
  const seri = istatistikOku().seri;

  if (!o) {
    return (
      <div className="profil">
        <section className="kart profil-kimlik">
          <i className="profil-avatar" aria-hidden="true">?</i>
          <div><h2 className="h3">Henüz oyuncu değilsin</h2><p className="kucuk">İlk bulmacanı bitirince sana bir rumuz verilir.</p></div>
        </section>
        <div className="dugmeler" style={{ gap: 12 }}>
          <Link href="/gunluk" className="dugme">Günün sudokusunu çöz</Link>
          {ben.googleAcik !== false && <Link href="/giris" className="dugme dugme-gri">Google ile gir</Link>}
        </div>
        {mesaj && <p role="status" className="kucuk">{mesaj}</p>}
      </div>
    );
  }

  return (
    <div className="profil">
      <section className="kart profil-kimlik">
        <i className="profil-avatar" aria-hidden="true">{o.rumuz.slice(0, 1).toLocaleUpperCase('tr')}</i>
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
        <div><dt>Günlük seri</dt><dd>{seri} gün</dd></div>
      </dl>

      {ben.ozet && ben.ozet.seviyeler.length > 0 && (
        <section className="kart profil-seviyeler">
          <h3>En iyi süreler</h3>
          <ul>{ben.ozet.seviyeler.map((sv) => <li key={sv.seviye}><span>{SEVIYE[sv.seviye]?.ad ?? sv.seviye}</span><span className="kucuk">{sv.cozulen} bulmaca</span><b className="sayi">{sureMetni(sv.enIyi)}</b></li>)}</ul>
        </section>
      )}

      {!o.google && !o.eposta && (
        <section className="kart profil-google">
          <div><b>Hesabını kaydet</b><p className="kucuk">E-postanla ya da Google ile kaydol; puanın ve serin her cihazda seninle gelir.</p></div>
          <Link href="/giris?kayit=1" className="dugme dugme-kucuk">Ücretsiz kaydol</Link>
        </section>
      )}

      <div className="profil-alt">
        <Link href="/siralama" className="profil-bag">Sıralamaya git</Link>
        <button type="button" className="profil-bag" onClick={cikis}>Çıkış yap</button>
        <button type="button" className="profil-bag kirmizi" onClick={sil}>Hesabımı sil</button>
      </div>
    </div>
  );
}
