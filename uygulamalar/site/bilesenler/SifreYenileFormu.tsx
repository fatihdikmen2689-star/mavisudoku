'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
import { useState } from 'react';
import { Bag as Link } from './Dil.tsx';

export function SifreYenileFormu({ jeton }: { jeton: string }) {
  const ç = useÇ();
  const yerel = useYerel();
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  if (!jeton) return <p className="kucuk"><Ç>Bağlantı eksik.</Ç> <Link href="/giris?unuttum=1"><Ç>Yeni bağlantı iste</Ç></Link>.</p>;
  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    setBekle(true); setHata('');
    const r = await fetch('/api/hesap', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'yenile', jeton, sifre }) }).then((x) => x.json()).catch(() => ({ hata: ç('Bağlantı sorunu, tekrar dene.') }));
    setBekle(false);
    if (r.hata) setHata(r.hata); else location.href = yerel('/profil');
  };
  return (
    <form className="kart giris-kart giris-form" onSubmit={gonder}>
      <label className="alan"><Ç>Yeni şifre</Ç>
        <input type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} required minLength={8} autoComplete="new-password" />
        <small className="kucuk"><Ç>En az 8 karakter.</Ç></small>
      </label>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)', fontSize: 14 }}><Ç>{hata}</Ç> {hata.includes(ç('süresi')) && <Link href="/giris?unuttum=1"><Ç>Yeni bağlantı iste</Ç></Link>}</p>}
      <button type="submit" className="dugme giris-dugme" disabled={bekle}>{bekle ? 'Bekle…' : ç('Şifreyi kaydet')}</button>
    </form>
  );
}
