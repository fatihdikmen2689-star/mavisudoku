'use client';
/** İsme dokununca açılan alt sayfa: Profili görüntüle, Mücadeleye davet et, Arkadaş olarak ekle, Engelle · Bildir */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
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
      if (!r?.kisi) { setMesaj('Bu oyuncu bulunamadı.'); return; }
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
    if (r.kod) { location.href = `/arkadasinla-sudoku-oyna/${r.kod}`; return; }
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
        {yukleniyor && <p className="kucuk" style={{ padding: '24px 0' }}>Yükleniyor…</p>}
        {k && (
          <>
            <div className="kisi-ust">
              <Avatar rumuz={k.rumuz} renk={k.renk} durum={k.durum} boyut={56} tur={kTur} />
              <div style={{ minWidth: 0 }}>
                <b className="kisi-ad">{k.rumuz}</b>
                <span className="kucuk">{altSatir}</span>
              </div>
            </div>

            {mod === 'ana' && (
              <div className="kisi-secenekler">
                <Link href={ben ? '/profil' : profilYolu(k.rumuz)} className="kisi-secenek" onClick={kapat}>
                  <i aria-hidden="true">👤</i><span><b>Profili görüntüle</b><small>Unvan, rozetler{ben ? '' : ', aranızdaki skor'}</small></span>
                </Link>
                {!ben && k.iliski !== 'engelledin' && (
                  <button type="button" className="kisi-secenek" disabled={!!kayitIste || !!karsiMisafir} onClick={() => setMod('davet')}>
                    <i aria-hidden="true">⚔️</i><span><b>Mücadeleye davet et</b><small>{karsiMisafir ? 'Henüz kayıtlı değil. Oda bağlantısını paylaşabilirsin' : 'Oda açılır, davet bildirim olarak gider'}</small></span>
                  </button>
                )}
                {!ben && k.iliski !== 'engelledin' && <ArkadasSecenegi k={k} mesgul={mesgul} kapali={!!kayitIste || !!karsiMisafir} islem={islem} />}
                {kayitIste && <p className="kisi-not">Arkadaş eklemek ve davet göndermek için <Link href="/giris?kayit=1">ücretsiz kaydol</Link>.</p>}
                {k.iliski === 'engelledin' && (
                  <button type="button" className="kisi-secenek" disabled={mesgul} onClick={() => void islem('engelKaldir', {}, 'Engel kaldırıldı.')}>
                    <i aria-hidden="true">🔓</i><span><b>Engeli kaldır</b><small>Bu oyuncuyu engelledin</small></span>
                  </button>
                )}
                {!ben && benUye && (
                  <div className="kisi-alt">
                    {k.iliski !== 'engelledin' && <button type="button" className="kirmizi" onClick={() => setMod('engel')}>Engelle</button>}
                    {k.iliski !== 'engelledin' && <span aria-hidden="true">·</span>}
                    <button type="button" onClick={() => setMod('bildir')}>Bildir</button>
                  </div>
                )}
              </div>
            )}

            {mod === 'davet' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} ile hangi seviyede yarışalım?</p>
                <div className="kisi-seviyeler">
                  {DAVET_SEVIYE.map(([id, ad]) => <button key={id} type="button" className="dugme dugme-gri" disabled={mesgul || !!kayitIste} onClick={() => void islem('davet', { seviye: id })}>{ad}</button>)}
                </div>
                <p className="kisi-not">İki kişilik oda açılır, {k.rumuz} bildirimden katılır. İlk bitiren kazanır.</p>
                <button type="button" className="profil-bag" onClick={() => setMod('ana')}>Geri</button>
              </div>
            )}

            {mod === 'engel' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} engellensin mi?</p>
                <p className="kisi-not">Arkadaşlığınız biter. Sana istek ve davet gönderemez, seni aramada bulamaz. Bunu ona bildirmeyiz.</p>
                <div className="kisi-seviyeler">
                  <button type="button" className="dugme" style={{ background: 'var(--kirmizi)' }} disabled={mesgul} onClick={() => void islem('engelle', {}, `${k.rumuz} engellendi.`)}>Engelle</button>
                  <button type="button" className="dugme dugme-gri" onClick={() => setMod('ana')}>Vazgeç</button>
                </div>
              </div>
            )}

            {mod === 'bildir' && (
              <div className="kisi-secenekler">
                <p className="kisi-soru">{k.rumuz} neden bildiriliyor?</p>
                {NEDENLER.map(([id, ad]) => <button key={id} type="button" className="kisi-secenek kisi-neden" disabled={mesgul} onClick={() => void islem('bildir', { neden: id }, 'Teşekkürler, bildirimini aldık.')}>{ad}</button>)}
                <button type="button" className="profil-bag" onClick={() => setMod('ana')}>Geri</button>
              </div>
            )}
          </>
        )}
        {mesaj && <p role="status" className="kisi-mesaj">{mesaj}</p>}
        <button type="button" className="kisi-kapat" onClick={kapat} aria-label="Kapat">×</button>
      </div>
    </dialog>
  );
}

function ArkadasSecenegi({ k, mesgul, kapali, islem }: { k: KisiOzeti; mesgul: boolean; kapali: boolean; islem: (ad: string, ek?: Record<string, unknown>, basari?: string) => Promise<void> }) {
  if (k.iliski === 'arkadas') {
    return (
      <div className="kisi-secenek kisi-durum">
        <i aria-hidden="true">✓</i><span><b>Arkadaşsınız</b><small><button type="button" className="profil-bag kirmizi" disabled={mesgul} onClick={() => { if (window.confirm(`${k.rumuz} arkadaş listenden çıkarılsın mı?`)) void islem('sil', {}, 'Arkadaşlıktan çıkarıldı.'); }}>Arkadaşlıktan çıkar</button></small></span>
      </div>
    );
  }
  if (k.iliski === 'gonderildi') {
    return (
      <button type="button" className="kisi-secenek" disabled={mesgul} onClick={() => void islem('sil', {}, 'İstek geri alındı.')}>
        <i aria-hidden="true">⏳</i><span><b>İstek gönderildi</b><small>Geri almak için dokun</small></span>
      </button>
    );
  }
  if (k.iliski === 'geldi') {
    return (
      <button type="button" className="kisi-secenek vurgu" disabled={mesgul} onClick={() => void islem('yanitla', { kabul: true }, 'Artık arkadaşsınız.')}>
        <i aria-hidden="true">🤝</i><span><b>İsteği kabul et</b><small>{k.rumuz} arkadaşın olmak istiyor</small></span>
      </button>
    );
  }
  return (
    <button type="button" className="kisi-secenek" disabled={mesgul || kapali} onClick={() => void islem('istek', {}, 'Arkadaşlık isteği gönderildi.')}>
      <i aria-hidden="true">➕</i><span><b>Arkadaş olarak ekle</b><small>Kabul ederse arkadaş olursunuz</small></span>
    </button>
  );
}
