'use client';
import { Ç, useÇ, useYerel } from './Dil.tsx';
/** İsme dokununca açılan alt sayfa: Profili görüntüle, Mücadeleye davet et, Arkadaş olarak ekle, Engelle · Bildir */
import { useEffect, useRef, useState } from 'react';
import { Bag as Link } from './Dil.tsx';
import type { KisiOzeti, Durum } from '../sunucu/arkadas.ts';
import { CerceveliAvatar, UnvanSatiri, amblemTuru, type AmblemTuru } from './Amblem.tsx';

export const DURUM_AD: Record<Durum, string> = { cevrimici: 'çevrimiçi', oyunda: 'oyunda', cevrimdisi: 'çevrimdışı' };
export const profilYolu = (rumuz: string) => `/oyuncu/${encodeURIComponent(rumuz)}`;
const DAVET_SEVIYE: [string, string][] = [['kolay', 'Kolay'], ['orta', 'Orta'], ['zor', 'Zor'], ['uzman', 'Uzman']];
const NEDENLER: [string, string][] = [['rumuz', 'Uygunsuz rumuz'], ['taciz', 'Rahatsız edici davranış'], ['hile', 'Hile şüphesi'], ['diger', 'Başka bir sebep']];

/** Menüyü aç. davet: doğrudan seviye seçimiyle açılır */
export const kisiAc = (rumuz: string, davet = false) => window.dispatchEvent(new CustomEvent('ms:kisi', { detail: { rumuz, davet } }));
/** Arkadaşlık ya da engel değişince listeleri tazelemek için */
export const kisiDegisti = () => window.dispatchEvent(new Event('ms:kisi-degisti'));

export function KisiAdi({ rumuz, children, className = '' }: { rumuz: string; children?: React.ReactNode; className?: string }) {
  return <button type="button" className={`kisi-adi ${className}`} onClick={(e) => { e.stopPropagation(); kisiAc(rumuz); }}>{children ?? rumuz}</button>;
}

export async function arkadasIslem(islem: string, rumuz: string, ek: Record<string, unknown> = {}): Promise<{ hata?: string; iliski?: KisiOzeti['iliski']; kod?: string }> {
  const r = await fetch('/api/arkadas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem, rumuz, ...ek }) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı kurulamadı. Tekrar dene.' }));
  if (!r.hata) kisiDegisti();
  return r;
}

/** Profil fotoğrafı. tur verilirse unvan/İlk 100 çerçevesi ve amblemiyle çizilir (durum noktası sağ üstte). */
export function Avatar({ rumuz, renk, durum, boyut = 44, tur }: { rumuz: string; renk: string; durum?: Durum; boyut?: number; tur?: AmblemTuru }) {
  if (tur) return <CerceveliAvatar harf={rumuz.slice(0, 1).toLocaleUpperCase('tr')} renk={renk} tur={tur} boyut={boyut} durum={durum} />;
  return (
    <i className="kisi-avatar" style={{ background: renk, width: boyut, height: boyut, fontSize: boyut * 0.42 }} aria-hidden="true">
      {rumuz.slice(0, 1).toLocaleUpperCase('tr')}
      {durum && <b className={`kisi-nokta ${durum}`} />}
    </i>
  );
}

export function KisiMenusu() {
  const ç = useÇ();
  const yerel = useYerel();
  const dlg = useRef<HTMLDialogElement>(null);
  const [k, setK] = useState<KisiOzeti | null>(null);
  const [benUye, setBenUye] = useState(false);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [mod, setMod] = useState<'ana' | 'davet' | 'bildir' | 'engel'>('ana');
  const [mesaj, setMesaj] = useState('');
  const [mesgul, setMesgul] = useState(false);

  useEffect(() => {
    const ac = async (e: Event) => {
      const { rumuz, davet } = (e as CustomEvent<{ rumuz: string; davet?: boolean }>).detail;
      setK(null); setMesaj(''); setMod(davet ? 'davet' : 'ana'); setYukleniyor(true);
      if (!dlg.current?.open) dlg.current?.showModal();
      const r = await fetch(`/api/arkadas?kisi=${encodeURIComponent(rumuz)}`, { cache: 'no-store' }).then((x) => x.json()).catch(() => null);
      setYukleniyor(false);
      if (!r?.kisi) { setMesaj(ç('Bu oyuncu bulunamadı.')); return; }
      setK(r.kisi); setBenUye(!!r.benUye);
    };
    window.addEventListener('ms:kisi', ac);
    return () => window.removeEventListener('ms:kisi', ac);
  }, []);

  const kapat = () => dlg.current?.close();
  const islem = async (ad: string, ek: Record<string, unknown> = {}, basari = '') => {
    if (!k) return;
    setMesgul(true);
    const r = await arkadasIslem(ad, k.rumuz, ek);
    setMesgul(false);
    if (r.hata) { setMesaj(r.hata); return; }
    if (r.kod) { location.href = yerel(`/arkadasinla-sudoku-oyna/${r.kod}`); return; }
    if (r.iliski) setK({ ...k, iliski: r.iliski });
    setMesaj(basari); setMod('ana');
  };

  const ben = k?.iliski === 'ben';
  const kTur = k ? amblemTuru(k.unvan.id, k.rozet?.id) : 'caylak';
  const altSatir = k && <UnvanSatiri tur={kTur} yazi={[k.rozet?.ad, k.unvan.ad, k.durum && DURUM_AD[k.durum]].filter(Boolean).join(' · ')} />;
  const kayitIste = !ben && k && !benUye;
  const karsiMisafir = !ben && k && !k.uye;

  return (
    <dialog ref={dlg} className="kisi-sayfa" aria-label="Oyuncu" onClick={(e) => { if (e.target === dlg.current) kapat(); }}>
      <div className="kisi-sayfa-ic">
        <i className="kisi-tutamak" aria-hidden="true" />
        {yukleniyor && <p className="kucuk" style={{ padding: '24px 0' }}><Ç>Yükleniyor…</Ç></p>}
        {k && (
          <>
            <div className="kisi-ust">
              <Avatar rumuz={k.rumuz} renk={k.renk} durum={k.durum} boyut={56} tur={kTur} />
              <div style={{ minWidth: 0 }}>
                <b className="kisi-ad">{k.rumuz}</b>
                <span className="kucuk"><Ç>{altSatir}</Ç></span>
              </div>
            </div>

            {mod === 'ana' && (
              <div className="kisi-secenekler">
                <Link href={ben ? '/profil' : profilYolu(k.rumuz)} className="kisi-secenek" onClick={kapat}>
                  <i aria-hidden="true">👤</i><span><b><Ç>Profili görüntüle</Ç></b><small><Ç>Unvan, rozetler</Ç>{ben ? '' : ç(', aranızdaki skor')}</small></span>
                </Link>
                {!ben && k.iliski !== 'engelledin' && (
                  <button type="button" className="kisi-secenek" disabled={!!kayitIste || !!karsiMisafir} onClick={() => setMod('davet')}>
                    <i aria-hidden="true">⚔️</i><span><b><Ç>Mücadeleye davet et</Ç></b><small>{karsiMisafir ? ç('Henüz kayıtlı değil. Oda bağlantısını paylaşabilirsin') : ç('Oda açılır, davet bildirim olarak gider')}</small></span>
                  </button>
                )}
                {!ben && k.iliski !== 'engelledin' && <ArkadasSecenegi k={k} mesgul={mesgul} kapali={!!kayitIste || !!karsiMisafir} islem={islem} />}
                {kayitIste && <p className="kisi-not"><Ç>Arkadaş eklemek ve davet göndermek için</Ç> <Link href="/giris?kayit=1"><Ç>ücretsiz kaydol</Ç></Link>.</p>}
                {k.iliski === 'engelledin' && (
                  <button type="button" className="kisi-secenek" disabled={mesgul} onClick={() => void islem('engelKaldir', {}, ç('Engel kaldırıldı.'))}>
                    <i aria-hidden="true">🔓</i><span><b><Ç>Engeli kaldır</Ç></b><small><Ç>Bu oyuncuyu engelledin</Ç></small></span>
                  </button>
                )}
                {!ben && benUye && (
                  <div className="kisi-alt">
                    {k.iliski !== 'engelledin' && <button type="button" className="kirmizi" onClick={() => setMod('engel')}><Ç>Engelle</Ç></button>}
                    {k.iliski !== 'engelledin' && <span aria-hidden="true">·</span>}
                    <button type="button" onClick={() => setMod('bildir')}><Ç>Bildir</Ç></button>
                  </div>
                )}
              </div>
            )}

            {mod === 'davet' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} <Ç>ile hangi seviyede yarışalım?</Ç></p>
                <div className="kisi-seviyeler">
                  {DAVET_SEVIYE.map(([id, ad]) => <button key={id} type="button" className="dugme dugme-gri" disabled={mesgul || !!kayitIste} onClick={() => void islem('davet', { seviye: id })}><Ç>{ad}</Ç></button>)}
                </div>
                <p className="kisi-not"><Ç>İki kişilik oda açılır,</Ç> {k.rumuz} <Ç>bildirimden katılır. İlk bitiren kazanır.</Ç></p>
                <button type="button" className="profil-bag" onClick={() => setMod('ana')}><Ç>Geri</Ç></button>
              </div>
            )}

            {mod === 'engel' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} <Ç>engellensin mi?</Ç></p>
                <p className="kisi-not"><Ç>Arkadaşlığınız biter. Sana istek ve davet gönderemez, seni aramada bulamaz. Bunu ona bildirmeyiz.</Ç></p>
                <div className="kisi-seviyeler">
                  <button type="button" className="dugme" style={{ background: 'var(--kirmizi)' }} disabled={mesgul} onClick={() => void islem('engelle', {}, `${k.rumuz} engellendi.`)}><Ç>Engelle</Ç></button>
                  <button type="button" className="dugme dugme-gri" onClick={() => setMod('ana')}><Ç>Vazgeç</Ç></button>
                </div>
              </div>
            )}

            {mod === 'bildir' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} <Ç>neden bildiriliyor?</Ç></p>
                {NEDENLER.map(([id, ad]) => <button key={id} type="button" className="kisi-secenek kisi-neden" disabled={mesgul} onClick={() => void islem('bildir', { neden: id }, ç('Teşekkürler, bildirimini aldık.'))}><Ç>{ad}</Ç></button>)}
                <button type="button" className="profil-bag" onClick={() => setMod('ana')}><Ç>Geri</Ç></button>
              </div>
            )}
          </>
        )}
        {mesaj && <p role="status" className="kisi-mesaj"><Ç>{mesaj}</Ç></p>}
        <button type="button" className="kisi-kapat" onClick={kapat} aria-label="Kapat">×</button>
      </div>
    </dialog>
  );
}

function ArkadasSecenegi({ k, mesgul, kapali, islem }: { k: KisiOzeti; mesgul: boolean; kapali: boolean; islem: (ad: string, ek?: Record<string, unknown>, basari?: string) => Promise<void> }) {
  const ç = useÇ();
  if (k.iliski === 'arkadas') {
    return (
      <div className="kisi-secenek kisi-durum">
        <i aria-hidden="true">✓</i><span><b><Ç>Arkadaşsınız</Ç></b><small><button type="button" className="profil-bag kirmizi" disabled={mesgul} onClick={() => { if (window.confirm(ç('{0} arkadaş listenden çıkarılsın mı?', k.rumuz))) void islem('sil', {}, ç('Arkadaşlıktan çıkarıldı.')); }}><Ç>Arkadaşlıktan çıkar</Ç></button></small></span>
      </div>
    );
  }
  if (k.iliski === 'gonderildi') {
    return (
      <button type="button" className="kisi-secenek" disabled={mesgul} onClick={() => void islem('sil', {}, ç('İstek geri alındı.'))}>
        <i aria-hidden="true">⏳</i><span><b><Ç>İstek gönderildi</Ç></b><small><Ç>Geri almak için dokun</Ç></small></span>
      </button>
    );
  }
  if (k.iliski === 'geldi') {
    return (
      <button type="button" className="kisi-secenek vurgu" disabled={mesgul} onClick={() => void islem('yanitla', { kabul: true }, ç('Artık arkadaşsınız.'))}>
        <i aria-hidden="true">🤝</i><span><b><Ç>İsteği kabul et</Ç></b><small>{k.rumuz} <Ç>arkadaşın olmak istiyor</Ç></small></span>
      </button>
    );
  }
  return (
    <button type="button" className="kisi-secenek" disabled={mesgul || kapali} onClick={() => void islem('istek', {}, ç('Arkadaşlık isteği gönderildi.'))}>
      <i aria-hidden="true">➕</i><span><b><Ç>Arkadaş olarak ekle</Ç></b><small><Ç>Kabul ederse arkadaş olursunuz</Ç></small></span>
    </button>
  );
}
