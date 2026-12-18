'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Yanit = { hata?: string; tamam?: boolean; baglanti?: string };
const gonder = (govde: object): Promise<Yanit> => fetch('/api/yonetim', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));

/** Davet ya da yeni giriş bağlantısını göster (bir kez görünür; panel sahibi kendisi iletir) */
const baglantiGoster = (b: string, ad?: string) =>
  window.prompt(`${ad ? ad + ' için ' : ''}giriş bağlantısı hazır. Kopyalayıp kendisine ilet. 7 gün geçerli, tek kullanımlık; bu pencere kapanınca bir daha gösterilmez.`, window.location.origin + b);

export function YonetimGiris({ ortakKapali }: { ortakKapali: boolean }) {
  const router = useRouter();
  const [ad, setAd] = useState('');
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  const gir = async (e: React.FormEvent) => {
    e.preventDefault();
    setBekle(true);
    const r = await gonder({ islem: 'giris', ad, sifre });
    setBekle(false);
    if (r.hata) setHata(r.hata); else router.refresh();
  };
  return (
    <form onSubmit={gir} className="kart ynt-giris">
      <div className="ynt-logo"><span className="ynt-logo-simge" aria-hidden /><span><b>MaviSudoku</b><small>Yönetim</small></span></div>
      <label className="alan">Kullanıcı adı<input value={ad} onChange={(e) => setAd(e.target.value)} autoComplete="username" autoFocus placeholder={ortakKapali ? '' : 'Ortak şifreyle giriyorsan boş bırak'} /></label>
      <label className="alan">Şifre<input type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} autoComplete="current-password" /></label>
      <button type="submit" className="dugme" disabled={bekle}>Giriş</button>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
      <p className="kucuk">Panele eklenen yöneticiler, panel sahibinden aldıkları bağlantıyla kendi şifrelerini belirler.</p>
    </form>
  );
}

export function DavetKabul({ jeton, ad }: { jeton: string; ad: string }) {
  const router = useRouter();
  const [s1, setS1] = useState('');
  const [s2, setS2] = useState('');
  const [hata, setHata] = useState('');
  const kaydet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (s1 !== s2) return setHata('İki şifre aynı değil.');
    const r = await gonder({ islem: 'davetKabul', jeton, sifre: s1 });
    if (r.hata) setHata(r.hata); else router.replace('/yonetim');
  };
  return (
    <form onSubmit={kaydet} className="kart ynt-giris">
      <div className="ynt-logo"><span className="ynt-logo-simge" aria-hidden /><span><b>MaviSudoku</b><small>Yönetim</small></span></div>
      <p>Merhaba <b>{ad}</b>, panele girmek için şifreni belirle. Sonraki girişlerde kullanıcı adın ve bu şifreyle gireceksin.</p>
      <label className="alan">Yeni şifre (en az 10 karakter)<input type="password" value={s1} onChange={(e) => setS1(e.target.value)} autoComplete="new-password" autoFocus /></label>
      <label className="alan">Şifre tekrar<input type="password" value={s2} onChange={(e) => setS2(e.target.value)} autoComplete="new-password" /></label>
      <button type="submit" className="dugme">Şifreyi kaydet ve gir</button>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
    </form>
  );
}

export function Cikis() {
  const router = useRouter();
  return (
    <button type="button" className="ynt-cikis" title="Çıkış" aria-label="Çıkış" onClick={async () => { await gonder({ islem: 'cikis' }); router.refresh(); }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" /></svg>
    </button>
  );
}

type IslemAd = 'sonucSil' | 'oyuncuSil' | 'rumuz' | 'sikayetKapat' | 'sikayetAc' | 'hataKapat' | 'hataAc' | 'sustur' | 'susturKaldir' | 'odaKapat' | 'yoneticiRol' | 'yoneticiDavet' | 'yoneticiKaldir';

/**
 * Tek tık işlem. onay: önce sorulur. rumuz: yeni rumuz istenir. silOnay: kalıcı silme için rumuzun yazılması istenir.
 * Başarılıysa sayfa yenilenir; bağlantı dönerse gösterilir.
 */
export function Islem({ islem, id, etiket, onay, rumuz, silOnay, ek, sinif = 'ynt-bag', ad }: {
  islem: IslemAd; id: string | number; etiket: React.ReactNode; onay?: string; rumuz?: string; silOnay?: string; ek?: Record<string, string>; sinif?: string; ad?: string;
}) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const calis = async () => {
    let veri: Record<string, unknown> = { ...ek };
    if (islem === 'rumuz') {
      const yeni = window.prompt('Yeni rumuz (eski ad işlem kaydına yazılır)', rumuz ?? '');
      if (!yeni || yeni === rumuz) return;
      veri = { ...veri, rumuz: yeni };
    } else if (silOnay) {
      const y = window.prompt(`${silOnay} kalıcı olarak silinecek: bütün sonuçları, arkadaşlıkları ve odaları da gider. Geri alınamaz.\n\nOnaylamak için rumuzu aynen yaz: ${silOnay}`);
      if (y === null) return;
      if (y.trim() !== silOnay) return window.alert('Rumuz eşleşmedi, hiçbir şey silinmedi.');
      veri = { ...veri, onay: y.trim() };
    } else if (onay && !window.confirm(onay)) return;
    setBekle(true);
    const r = await gonder({ islem, id, ...veri });
    setBekle(false);
    if (r.hata) return window.alert(r.hata);
    if (r.baglanti) baglantiGoster(r.baglanti, ad);
    router.refresh();
  };
  return <button type="button" className={sinif} onClick={calis} disabled={bekle}>{etiket}</button>;
}

export function RolSec({ id, rol, ad }: { id: number; rol: string; ad: string }) {
  const router = useRouter();
  const [deger, setDeger] = useState(rol);
  return (
    <select className="ynt-sec" value={deger} aria-label={`${ad} rolü`} onChange={async (e) => {
      const yeni = e.target.value;
      if (!window.confirm(`${ad} adlı yöneticinin rolü değişsin mi?`)) return;
      setDeger(yeni);
      const r = await gonder({ islem: 'yoneticiRol', id, rol: yeni });
      if (r.hata) { window.alert(r.hata); setDeger(rol); }
      router.refresh();
    }}>
      <option value="yonetici">Yönetici</option><option value="moderator">Moderatör</option><option value="izleyici">İzleyici</option>
    </select>
  );
}

export function YoneticiEkle() {
  const router = useRouter();
  const [acik, setAcik] = useState(false);
  const [ad, setAd] = useState('');
  const [rol, setRol] = useState('moderator');
  const [hata, setHata] = useState('');
  if (!acik) return <button type="button" className="dugme ynt-ekle" onClick={() => setAcik(true)}>+ Yönetici ekle</button>;
  return (
    <form className="ynt-ekle-form" onSubmit={async (e) => {
      e.preventDefault();
      const r = await gonder({ islem: 'yoneticiEkle', ad, rol });
      if (r.hata) return setHata(r.hata);
      if (r.baglanti) baglantiGoster(r.baglanti, ad);
      setAcik(false); setAd(''); setHata('');
      router.refresh();
    }}>
      <label className="alan">Kullanıcı adı<input value={ad} onChange={(e) => setAd(e.target.value)} autoFocus placeholder="örn. ayse_ogretmen" /></label>
      <label className="alan">Rol<select className="ynt-sec" value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="yonetici">Yönetici</option><option value="moderator">Moderatör</option><option value="izleyici">İzleyici</option></select></label>
      <div className="dugmeler" style={{ gap: 8 }}><button type="submit" className="dugme dugme-kucuk">Ekle ve bağlantı oluştur</button><button type="button" className="dugme dugme-gri dugme-kucuk" onClick={() => setAcik(false)}>Vazgeç</button></div>
      {hata && <p role="alert" style={{ color: 'var(--kirmizi)' }}>{hata}</p>}
      <p className="kucuk">Eklenen kişiye bir giriş bağlantısı oluşur. Bağlantıyı sen iletirsin; o kişi kendi şifresini belirler.</p>
    </form>
  );
}
