'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SEVIYE } from '../lib/seviye.ts';
import { sureMetni } from '../lib/tarih.ts';
import type { SeviyeId } from '@mavisudoku/motor';

interface Ben { oyuncu: { rumuz: string; google: boolean } | null; ozet?: { cozulen: number; puan: number; seviyeler: { seviye: SeviyeId; cozulen: number; enIyi: number }[] }; googleAcik?: boolean }

const GOOGLE_HATA: Record<string, string> = { iptal: 'Google ile giriş iptal edildi.', genel: 'Google ile giriş tamamlanamadı. Tekrar dene.', kapali: 'Google ile giriş şu an kapalı.' };

export function Profil({ hataKodu }: { hataKodu?: string }) {
  const [ben, setBen] = useState<Ben | null>(null);
  const [rumuz, setRumuz] = useState('');
  const [mesaj, setMesaj] = useState(hataKodu ? GOOGLE_HATA[hataKodu] ?? GOOGLE_HATA.genel : '');
  const yukle = () => fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x: Ben) => { setBen(x); setRumuz(x.oyuncu?.rumuz ?? ''); });
  useEffect(() => { void yukle(); }, []);
  const kaydet = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/profil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rumuz }) }).then((x) => x.json());
    setMesaj(r.hata ?? 'Rumuzun güncellendi.');
    if (!r.hata) void yukle();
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
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 640 }}>
      <form className="kart" style={{ padding: 28, display: 'grid', gap: 14 }} onSubmit={kaydet}>
        <h2 className="h3">{o ? o.rumuz : 'Henüz oyuncu değilsin'}</h2>
        <p className="kucuk" style={{ fontSize: 15 }}>{o ? 'Sıralamada ve arkadaş odalarında bu rumuzla görünürsün.' : 'İlk bulmacanı bitirdiğinde sana otomatik bir rumuz verilir. İstersen şimdi seç.'}</p>
        <label className="alan">Rumuz
          <input value={rumuz} onChange={(e) => setRumuz(e.target.value)} minLength={3} maxLength={20} autoComplete="nickname" />
        </label>
        <div className="dugmeler" style={{ gap: 12 }}>
          <button type="submit" className="dugme">Kaydet</button>
          {mesaj && <span role="status" className="kucuk">{mesaj}</span>}
        </div>
      </form>
      {ben.ozet && (
        <div className="kart" style={{ padding: 28 }}>
          <dl className="oyun-durum" style={{ borderTop: 0, paddingTop: 0, maxWidth: 'none' }}>
            <div><dt>Toplam puan</dt><dd>{ben.ozet.puan.toLocaleString('tr-TR')}</dd></div>
            <div><dt>Çözülen</dt><dd>{ben.ozet.cozulen}</dd></div>
            <div><dt>Sıralama</dt><dd><Link href="/siralama">Gör</Link></dd></div>
          </dl>
          {ben.ozet.seviyeler.length > 0 && (
            <table style={{ width: '100%', marginTop: 18, fontSize: 15, borderCollapse: 'collapse' }}>
              <thead><tr style={{ color: 'var(--ikincil)', textAlign: 'left' }}><th style={{ fontWeight: 400, padding: '6px 0' }}>Seviye</th><th style={{ fontWeight: 400 }}>Çözülen</th><th style={{ fontWeight: 400 }}>En iyi süre</th></tr></thead>
              <tbody>{ben.ozet.seviyeler.map((s) => <tr key={s.seviye} style={{ borderTop: '1px solid var(--cizgi)' }}><td style={{ padding: '8px 0' }}>{SEVIYE[s.seviye]?.ad ?? s.seviye}</td><td>{s.cozulen}</td><td className="sayi">{sureMetni(s.enIyi)}</td></tr>)}</tbody>
            </table>
          )}
        </div>
      )}
      <div className="kart" style={{ padding: 28, display: 'grid', gap: 12 }}>
        <h2 style={{ fontSize: 19, fontWeight: 600 }}>Başka cihazda da oyna</h2>
        {o?.google
          ? <p className="kucuk" style={{ fontSize: 15 }}>Google hesabın bağlı. Başka bir cihazda “Google ile gir”e basınca aynı rumuz ve puanla devam edersin.</p>
          : <p className="kucuk" style={{ fontSize: 15 }}>Google hesabını bağlarsan telefonda ve bilgisayarda aynı rumuz ve puanla oynarsın. E-posta adresini saklamayız.</p>}
        {ben.googleAcik !== false && !o?.google && <Link href="/giris" className="dugme dugme-koyu" style={{ justifySelf: 'start' }}>Google ile gir</Link>}
        {o && <div className="dugmeler" style={{ gap: 20 }}>
          <button type="button" onClick={cikis} style={{ background: 'none', border: 0, padding: 0, color: 'var(--ikincil)', cursor: 'pointer' }}>Bu cihazda çıkış yap</button>
          <button type="button" onClick={sil} style={{ background: 'none', border: 0, padding: 0, color: 'var(--kirmizi)', cursor: 'pointer' }}>Hesabımı sil</button>
        </div>}
      </div>
    </div>
  );
}
