'use client';
import { Ç, useÇ, useYerel, useDil } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { Bag as Link } from './Dil.tsx';

const HATA: Record<string, string> = { iptal: 'Google ile giriş iptal edildi.', genel: 'Google ile giriş tamamlanamadı. Tekrar dene.', kapali: 'Google ile giriş şu an kapalı.' };

export function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

type Mod = 'giris' | 'kayit' | 'unuttum';
/** Sıfırlama e-postası gönderilebiliyor mu? (Resend anahtarı eklenince Railway'de NEXT_PUBLIC_POSTA_HAZIR=1 yapılır) */
const POSTA_HAZIR = process.env.NEXT_PUBLIC_POSTA_HAZIR === '1';

export function GirisKarti({ hataKodu, ilkMod = 'giris' }: { hataKodu?: string; ilkMod?: Mod }) {
  const ç = useÇ();
  const dil = useDil();
  const yerel = useYerel();
  const [ben, setBen] = useState<{ rumuz: string; google: boolean; eposta?: string | null } | null | undefined>(undefined);
  const [mod, setMod] = useState<Mod>(ilkMod);
  const [eposta, setEposta] = useState('');
  const [sifre, setSifre] = useState('');
  const [goster, setGoster] = useState(false);
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<{ tur: 'hata' | 'bilgi'; metin: string } | null>(hataKodu ? { tur: 'hata', metin: HATA[hataKodu] ?? HATA.genel } : null);
  useEffect(() => { fetch('/api/ben', { cache: 'no-store' }).then((x) => x.json()).then((x) => setBen(x.oyuncu ?? null)).catch(() => setBen(null)); }, []);

  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    setBekle(true); setMesaj(null);
    const r = await fetch('/api/hesap', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: mod, eposta, sifre, dil }) }).then((x) => x.json()).catch(() => ({ hata: ç('Bağlantı sorunu, tekrar dene.') }));
    setBekle(false);
    if (r.hata) { setMesaj({ tur: 'hata', metin: r.hata }); return; }
    if (mod === 'unuttum') { setMesaj({ tur: 'bilgi', metin: ç('Bu e-postayla bir hesap varsa, şifre sıfırlama bağlantısı gönderdik. Gelen kutunu (ve gereksiz klasörünü) kontrol et.') }); return; }
    location.href = yerel('/profil');
  };
  const degistir = (m: Mod) => { setMod(m); setMesaj(null); };

  if (ben && (ben.google || ben.eposta)) {
    return (
      <div className="kart giris-kart">
        <h2 className="h3"><Ç>Giriş yaptın.</Ç></h2>
        <p className="kucuk" style={{ fontSize: 16 }}><b style={{ color: 'var(--metin)' }}>{ben.rumuz}</b> <Ç>olarak oynuyorsun.</Ç></p>
        <Link href="/profil" className="dugme giris-dugme"><Ç>Profilime git</Ç></Link>
      </div>
    );
  }

  return (
    <div className="kart giris-kart">
      {mod !== 'unuttum' && (
        <div className="giris-sekme" role="tablist" aria-label={ç('Giriş ya da kayıt')}>
          <button type="button" role="tab" aria-selected={mod === 'giris'} onClick={() => degistir('giris')}><Ç>Giriş yap</Ç></button>
          <button type="button" role="tab" aria-selected={mod === 'kayit'} onClick={() => degistir('kayit')}><Ç>Kaydol</Ç></button>
        </div>
      )}
      {mod === 'unuttum' && <div><h2 className="h3"><Ç>Şifreni mi unuttun?</Ç></h2><p className="kucuk" style={{ fontSize: 15, marginTop: 6 }}>{POSTA_HAZIR ? ç('E-postanı yaz, sıfırlama bağlantısı gönderelim.') : <><Ç>Hesabına kayıtlı e-posta adresinden</Ç> <a href="mailto:iletisim@mavisudoku.com?subject=%C5%9Eifre%20s%C4%B1f%C4%B1rlama"><Ç>iletisim@mavisudoku.com</Ç></a> <Ç>adresine yaz, şifreni sıfırlamana yardımcı olalım.</Ç></>}</p></div>}
      {mod === 'unuttum' && !POSTA_HAZIR && <button type="button" className="profil-bag" style={{ fontSize: 14, justifySelf: 'center', marginTop: 16 }} onClick={() => degistir('giris')}><Ç>Girişe dön</Ç></button>}

      {(mod !== 'unuttum' || POSTA_HAZIR) && <form className="giris-form" onSubmit={gonder}>
        <label className="alan">E-posta
          <input type="email" value={eposta} onChange={(e) => setEposta(e.target.value)} required autoComplete="email" inputMode="email" />
        </label>
        {mod !== 'unuttum' && (
          <label className="alan"><Ç>Şifre</Ç>
            <span className="sifre-kutu">
              <input type={goster ? 'text' : 'password'} value={sifre} onChange={(e) => setSifre(e.target.value)} required minLength={mod === 'kayit' ? 8 : 1} autoComplete={mod === 'kayit' ? 'new-password' : 'current-password'} />
              <button type="button" onClick={() => setGoster((g) => !g)}>{goster ? 'Gizle' : ç('Göster')}</button>
            </span>
            {mod === 'kayit' && <small className="kucuk"><Ç>En az 8 karakter.</Ç></small>}
          </label>
        )}
        {mesaj && <p role={mesaj.tur === 'hata' ? 'alert' : 'status'} style={{ fontSize: 14, color: mesaj.tur === 'hata' ? 'var(--kirmizi)' : 'var(--yesil, #1F8A3B)' }}><Ç>{mesaj.metin}</Ç></p>}
        <button type="submit" className="dugme giris-dugme" disabled={bekle}>
          {bekle ? 'Bekle…' : mod === 'giris' ? ç('Giriş yap') : mod === 'kayit' ? ç('Ücretsiz kaydol') : ç('Bağlantı gönder')}
        </button>
        {mod === 'giris' && <button type="button" className="profil-bag" style={{ fontSize: 14, justifySelf: 'center' }} onClick={() => degistir('unuttum')}><Ç>Şifremi unuttum</Ç></button>}
        {mod === 'unuttum' && <button type="button" className="profil-bag" style={{ fontSize: 14, justifySelf: 'center' }} onClick={() => degistir('giris')}><Ç>Girişe dön</Ç></button>}
      </form>}

      {mod !== 'unuttum' && (
        <>
          <div className="giris-ayrac"><span><Ç>ya da</Ç></span></div>
          <a href={dil === 'tr' ? '/api/google' : `/api/google?dil=${dil}`} className="giris-google"><GoogleG /><Ç>Google ile devam et</Ç></a>
          <Link href="/" className="profil-bag" style={{ fontSize: 14, textAlign: 'center' }}><Ç>Üye olmadan oyna</Ç></Link>
          {ben && <p className="kucuk" style={{ fontSize: 13, textAlign: 'center' }}><Ç>Şu an</Ç> <b style={{ color: 'var(--metin)' }}>{ben.rumuz}</b> <Ç>olarak oynuyorsun. Kaydolursan puanların bu hesaba geçer.</Ç></p>}
        </>
      )}
    </div>
  );
}
