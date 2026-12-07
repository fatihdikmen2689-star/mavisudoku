'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { hosGeldinIsaretle } from './Kutlama.tsx';

type Hatalar = Partial<Record<string, string>>;

async function gonder(url: string, govde: object): Promise<{ ok: boolean; veri: { hata?: string; alan?: string; aktarilan?: number } }> {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) });
    return { ok: r.ok, veri: await r.json() };
  } catch {
    return { ok: false, veri: { hata: 'Bağlantı sorunu. Tekrar dene.' } };
  }
}

/** google verilirse: Google ile gelen kişinin son adımı (e-posta ve şifre yok, ad ve rumuz dolu gelir) */
export function KayitFormu({ misafirAdi, yil, google }: { misafirAdi: string | null; yil: number; google?: { ad: string; soyad: string; rumuz: string } }) {
  const [f, setF] = useState({ ad: google?.ad ?? '', soyad: google?.soyad ?? '', rumuz: google?.rumuz ?? '', eposta: '', sifre: '', dogumYili: '', gorunen: 'rumuz', yasGoster: false, aktar: true, kvkk: false, pazarlama: false, veliOnay: false });
  const [hatalar, setHatalar] = useState<Hatalar>({});
  const [genel, setGenel] = useState<string | null>(null);
  const [rumuzDurum, setRumuzDurum] = useState<{ musait: boolean; neden?: string } | null>(null);
  const [bekle, setBekle] = useState(false);
  const yas = f.dogumYili ? yil - Number(f.dogumYili) : null;

  useEffect(() => {
    const r = f.rumuz.trim().toLowerCase();
    if (r.length < 3) { setRumuzDurum(null); return; }
    const t = setTimeout(async () => {
      try { setRumuzDurum(await (await fetch(`/api/rumuz?ad=${encodeURIComponent(r)}`)).json()); } catch { /* yok say */ }
    }, 350);
    return () => clearTimeout(t);
  }, [f.rumuz]);

  const degis = (alan: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = e.target instanceof HTMLInputElement && e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setF({ ...f, [alan]: v });
    setHatalar({ ...hatalar, [alan]: undefined });
  };

  const gonderForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const h: Hatalar = {};
    if (!f.ad.trim()) h.ad = 'Adını yaz.';
    if (!f.soyad.trim()) h.soyad = 'Soyadını yaz.';
    if (!google && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.eposta.trim())) h.eposta = 'Geçerli bir e-posta adresi yaz.';
    if (!google && f.sifre.length < 8) h.sifre = 'Şifre en az 8 karakter olmalı.';
    if (!f.dogumYili) h.dogumYili = 'Doğum yılını seç.';
    if (f.rumuz.trim().length < 3) h.rumuz = 'Rumuz en az 3 karakter olmalı.';
    if (!f.kvkk) h.kvkk = 'Devam etmek için onaylamalısın.';
    if (yas !== null && yas >= 13 && yas < 18 && !f.veliOnay) h.veliOnay = '18 yaşından küçükler velilerinin onayıyla üye olabilir.';
    setHatalar(h);
    if (Object.keys(h).length) return;
    setBekle(true);
    setGenel(null);
    const { eposta, sifre, ...ortak } = f;
    const { ok, veri } = google
      ? await gonder('/api/google/tamamla', { ...ortak, dogumYili: Number(f.dogumYili), rumuz: f.rumuz.trim().toLowerCase() })
      : await gonder('/api/kayit', { ...ortak, eposta, sifre, dogumYili: Number(f.dogumYili), rumuz: f.rumuz.trim().toLowerCase() });
    setBekle(false);
    if (ok) { hosGeldinIsaretle('kayit', veri.aktarilan ?? 0); window.location.href = '/'; return; }
    if (veri.alan) setHatalar({ [veri.alan]: veri.hata });
    else setGenel(veri.hata ?? 'Kayıt tamamlanamadı.');
  };

  const giris = (ad: keyof typeof f, etiket: string, tip = 'text', ek: object = {}) => (
    <div className="alan">
      <label htmlFor={`k-${ad}`}>{etiket}</label>
      <input id={`k-${ad}`} type={tip} value={String(f[ad])} onChange={degis(ad)} aria-invalid={!!hatalar[ad]} aria-describedby={hatalar[ad] ? `k-${ad}-h` : undefined} {...ek} />
      {hatalar[ad] && <p className="hata" id={`k-${ad}-h`}>{hatalar[ad]}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={gonderForm} noValidate>
      <div className="ikili">{giris('ad', 'Ad', 'text', { autoComplete: 'given-name' })}{giris('soyad', 'Soyad', 'text', { autoComplete: 'family-name' })}</div>
      <div className="alan">
        <label htmlFor="k-rumuz">Rumuz (kullanıcı adı)</label>
        <input id="k-rumuz" type="text" value={f.rumuz} onChange={degis('rumuz')} autoComplete="username" autoCapitalize="none" spellCheck={false} aria-invalid={!!hatalar.rumuz || rumuzDurum?.musait === false} />
        {hatalar.rumuz ? <p className="hata">{hatalar.rumuz}</p>
          : rumuzDurum ? <p className={rumuzDurum.musait ? 'iyi' : 'hata'}>{rumuzDurum.musait ? '✓ Bu rumuz kullanılabilir · Arkadaşların seni bununla bulur' : rumuzDurum.neden}</p>
          : <p className="ipucu">Küçük harf, rakam, nokta ve alt çizgi; 3–20 karakter.</p>}
      </div>
      {!google && giris('eposta', 'E-posta', 'email', { autoComplete: 'email', inputMode: 'email' })}
      <div className="ikili">
        {!google && giris('sifre', 'Şifre', 'password', { autoComplete: 'new-password', placeholder: 'En az 8 karakter' })}
        <div className="alan">
          <label htmlFor="k-yil">Doğum yılı</label>
          <select id="k-yil" value={f.dogumYili} onChange={degis('dogumYili')} aria-invalid={!!hatalar.dogumYili}>
            <option value="">Seç</option>
            {Array.from({ length: 98 }, (_, i) => yil - 5 - i).map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          {hatalar.dogumYili && <p className="hata">{hatalar.dogumYili}</p>}
        </div>
      </div>
      <p style={{ margin: '-6px 0 0', fontSize: 12, color: 'var(--soluk)' }}>13 yaşından küçükler üye olamaz, misafir olarak oynayabilir. 18 yaşından küçüklerin adı ve yaşı sıralamada gösterilmez.</p>
      {yas !== null && yas >= 13 && (
        <fieldset className="kutu">
          <legend>Sıralamada nasıl görünmek istersin?</legend>
          <label className="onay"><input type="radio" name="gorunen" checked={f.gorunen === 'rumuz' || yas < 18} onChange={() => setF({ ...f, gorunen: 'rumuz' })} />Rumuzumla{f.rumuz ? ` (${f.rumuz.trim().toLowerCase()})` : ''}</label>
          <label className="onay"><input type="radio" name="gorunen" disabled={yas < 18} checked={f.gorunen === 'adsoyad' && yas >= 18} onChange={() => setF({ ...f, gorunen: 'adsoyad' })} />Adım soyadımla{f.ad ? ` (${f.ad} ${f.soyad})` : ''}{yas < 18 ? ' · 18 yaş ve üzeri' : ''}</label>
          {yas >= 18 && <label className="onay" style={{ borderTop: '1px solid #E4EBF5', marginTop: 6, paddingTop: 6 }}><input type="checkbox" checked={f.yasGoster} onChange={degis('yasGoster')} />Yaşım sıralamada görünsün</label>}
        </fieldset>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {misafirAdi && <label className="onay"><input type="checkbox" checked={f.aktar} onChange={degis('aktar')} /><span><strong>{misafirAdi}</strong> olarak çözdüklerimi hesabıma aktar</span></label>}
        {yas !== null && yas >= 13 && yas < 18 && (
          <>
            <label className="onay"><input type="checkbox" checked={f.veliOnay} onChange={degis('veliOnay')} aria-invalid={!!hatalar.veliOnay} /><span>Velimin (annem, babam ya da yasal vasimin) bilgisi ve onayıyla üye oluyorum. <span style={{ color: 'var(--kirmizi)' }}>(18 yaşından küçükler için zorunlu)</span></span></label>
            {hatalar.veliOnay && <p className="alan" style={{ margin: 0 }}><span className="hata" style={{ display: 'block' }}>{hatalar.veliOnay}</span></p>}
          </>
        )}
        <label className="onay"><input type="checkbox" checked={f.kvkk} onChange={degis('kvkk')} aria-invalid={!!hatalar.kvkk} /><span><Link href="/kullanim-kosullari" style={{ fontWeight: 600 }}>Kullanım koşullarını</Link> kabul ediyorum ve <Link href="/gizlilik" style={{ fontWeight: 600 }}>KVKK aydınlatma metnini</Link> okudum, <Link href="/cerezler" style={{ fontWeight: 600 }}>çerez politikasından</Link> haberdarım. <span style={{ color: 'var(--kirmizi)' }}>(zorunlu)</span></span></label>
        {hatalar.kvkk && <p className="alan" style={{ margin: 0 }}><span className="hata" style={{ display: 'block' }}>{hatalar.kvkk}</span></p>}
        <label className="onay"><input type="checkbox" checked={f.pazarlama} onChange={degis('pazarlama')} /><span>MaviSudoku'nun turnuva, yenilik ve kampanya duyurularını içeren ticari elektronik iletileri e-posta adresime göndermesine onay veriyorum. Onayımı dilediğim zaman profilimden ya da e-postalardaki bağlantıdan geri alabilirim. <span style={{ color: 'var(--soluk)' }}>(isteğe bağlı)</span></span></label>
      </div>
      {genel && <p className="uyari" role="alert" style={{ margin: 0 }}>{genel}</p>}
      <button type="submit" className="tam-btn" disabled={bekle}>{bekle ? 'Hesabın oluşturuluyor…' : google ? 'Tamamla ve oyna' : 'Hesabımı oluştur'}</button>
    </form>
  );
}

export function GirisFormu({ misafirAdi }: { misafirAdi: string | null }) {
  const [kimlik, setKimlik] = useState('');
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState<string | null>(null);
  const [bekle, setBekle] = useState(false);
  return (
    <form className="form" noValidate onSubmit={async (e) => {
      e.preventDefault();
      if (!kimlik.trim() || !sifre) { setHata('E-posta/rumuz ve şifreni yaz.'); return; }
      setBekle(true);
      const { ok, veri } = await gonder('/api/giris', { kimlik, sifre });
      setBekle(false);
      if (ok) { hosGeldinIsaretle('giris', veri.aktarilan ?? 0); window.location.href = '/'; }
      else setHata(veri.hata ?? 'Giriş yapılamadı.');
    }}>
      <div className="alan"><label htmlFor="g-kimlik">E-posta veya rumuz</label><input id="g-kimlik" type="text" autoComplete="username" autoCapitalize="none" value={kimlik} onChange={(e) => { setKimlik(e.target.value); setHata(null); }} /></div>
      <div className="alan"><label htmlFor="g-sifre">Şifre</label><input id="g-sifre" type="password" autoComplete="current-password" value={sifre} onChange={(e) => { setSifre(e.target.value); setHata(null); }} /></div>
      {hata && <p className="uyari" role="alert" style={{ margin: 0 }}>{hata}</p>}
      <button type="submit" className="tam-btn" disabled={bekle}>{bekle ? 'Giriş yapılıyor…' : 'Giriş yap'}</button>
      {misafirAdi && <p style={{ margin: 0, fontSize: 13, color: 'var(--soluk)', textAlign: 'center' }}>Giriş yapınca <strong>{misafirAdi}</strong> olarak çözdüklerin hesabına eklenir.</p>}
      <p style={{ margin: 0, fontSize: 14, textAlign: 'center' }}><Link href="/sifremi-unuttum" style={{ fontWeight: 600 }}>Şifremi unuttum</Link></p>
    </form>
  );
}

/** Google ile tek tıkla giriş ya da kayıt. Google ayarlı değilse hiç gösterilmez. */
export function GoogleDugmesi({ metin = 'Google ile devam et' }: { metin?: string }) {
  return (
    <>
      <a href="/api/google" className="google-btn">
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {metin}
      </a>
      <div className="veya" role="separator"><span>veya</span></div>
    </>
  );
}
