'use client';
import { useState } from 'react';
import Link from 'next/link';

export function SifreYenileFormu({ jeton }: { jeton: string }) {
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  if (!jeton) return <p className="kucuk">Bağlantı eksik. <Link href="/giris?unuttum=1">Yeni bağlantı iste</Link>.</p>;
  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    setBekle(true); setHata('');
    const r = await fetch('/api/hesap', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'yenile', jeton, sifre }) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı sorunu, tekrar dene.' }));
    setBekle(false);
    if (r.hata) setHata(r.hata); else location.href = '/profil';
  };
  return (
    <form className="kart giris-kart giris-form" onSubmit={gonder}>
      <label className="alan">Yeni şifre
        <input type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} required minLength={8} autoComplete="new-password" />
        <small className="kucuk">En az 8 karakter.</small>
      </label>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', fontSize: 14 }}>{hata} {hata.includes('süresi') && <Link href="/giris?unuttum=1">Yeni bağlantı iste</Link>}</p>}
      <button type="submit" className="dugme giris-dugme" disabled={bekle}>{bekle ? 'Bekle…' : 'Şifreyi kaydet'}</button>
    </form>
  );
}
