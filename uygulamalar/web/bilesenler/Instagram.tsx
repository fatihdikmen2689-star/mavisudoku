/**
 * Instagram bağlantıları. Kullanıcı adı NEXT_PUBLIC_INSTAGRAM ortam değişkeninden gelir (@ olmadan);
 * boşsa hiçbir yerde görünmez, böylece hesap açılmadan boş bağlantı oluşmaz.
 */
export const INSTAGRAM = (process.env.NEXT_PUBLIC_INSTAGRAM ?? '').trim().replace(/^@/, '');
export const instagramAdresi = () => `https://www.instagram.com/${encodeURIComponent(INSTAGRAM)}/`;

export function InstagramSimgesi({ boyut = 20 }: { boyut?: number }) {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** tur: 'alt' alt bilgi düğmesi, 'satir' sayfa içi satır, 'kucuk' sonuç ekranı bağlantısı */
export function InstagramBaglanti({ tur }: { tur: 'alt' | 'satir' | 'kucuk' }) {
  if (!INSTAGRAM) return null;
  const ortak = { href: instagramAdresi(), target: '_blank', rel: 'noopener noreferrer' } as const;
  if (tur === 'alt') return <a {...ortak} className="ig-alt" aria-label={`Instagram'da bizi takip et: @${INSTAGRAM}`}><InstagramSimgesi boyut={18} /><span>Bizi takip et</span></a>;
  if (tur === 'kucuk') return <a {...ortak} className="ig-kucuk"><InstagramSimgesi boyut={16} />@{INSTAGRAM}'u takip et</a>;
  return <a {...ortak} className="ig-satir"><span className="ig-rozet"><InstagramSimgesi boyut={22} /></span><span><strong>Instagram'da takip et</strong><span>@{INSTAGRAM} · yeni bulmacalar, ipuçları ve duyurular</span></span></a>;
}
