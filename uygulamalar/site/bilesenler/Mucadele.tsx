'use client';
import { useEffect, useState } from 'react';
import { KisiAdi, Avatar } from './Kisi.tsx';
import { amblemTuru } from './Amblem.tsx';
import { GALIBIYET_MADALYALARI, OZEL_BASARILAR, madalyaBul, enYuksekMadalya, type Madalya } from '../lib/madalya.ts';
import type { MucadeleSatiri } from '../sunucu/mucadele.ts';

type Ben = (MucadeleSatiri & { sonraki: { ad: string; simge: string; kalan: number } | null }) | null;

const tarih = (iso: string) => new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
const yuzde = (g: number, m: number) => (m > 0 ? `%${Math.round((g / m) * 100)}` : '');

/** İsmin yanında en yüksek galibiyet madalyası (yoksa hiçbir şey) */
export function MadalyaRozeti({ idler }: { idler: readonly string[] }) {
  const m = enYuksekMadalya(idler);
  return m ? <span className="madalya-rozet" title={`${m.ad} madalya`} aria-label={`${m.ad} madalya`}>{m.simge}</span> : null;
}

/** Mücadele sıralaması: bütün zamanlarda en çok karşılaşma kazananlar */
export function MucadeleTablosu({ limit = 50 }: { limit?: number }) {
  const [v, setV] = useState<{ satirlar: MucadeleSatiri[]; ben: Ben; toplam: number } | null>(null);
  useEffect(() => {
    let iptal = false;
    fetch(`/api/mucadele?limit=${limit}`, { cache: 'no-store' }).then((x) => x.json())
      .then((x) => { if (!iptal) setV(x); })
      .catch(() => { if (!iptal) setV({ satirlar: [], ben: null, toplam: 0 }); });
    return () => { iptal = true; };
  }, [limit]);
  const satir = (s: MucadeleSatiri, sonraki?: Ben) => (
    <li key={`${s.sira}-${s.rumuz}`} className={`muc-satir${s.ben ? ' ben' : ''}`}>
      <span className="sayi muc-sira">{s.sira || '–'}</span>
      <Avatar rumuz={s.rumuz || '?'} renk={s.ben ? '#0066D6' : s.renk} tur={amblemTuru(s.unvan, s.rozet)} boyut={36} />
      <span className="muc-ad">
        <span className="muc-isim">
          <span className="muc-isim-yazi">{s.ben ? (s.rumuz ? `Sen · ${s.rumuz}` : 'Sen') : <KisiAdi rumuz={s.rumuz} />}</span>
          {s.madalyalar.length > 0 && (
            <span className="muc-madalyalar" aria-label="Madalyalar">
              {s.madalyalar.map((id) => { const m = madalyaBul(id); return m ? <span key={id} title={m.ad}>{m.simge}</span> : null; })}
            </span>
          )}
        </span>
        <span className="kucuk">{sonraki?.sonraki ? <b className="muc-kalan">{sonraki.sonraki.ad} madalyaya {sonraki.sonraki.kalan} galibiyet kaldı</b> : `${s.mac} maç${s.mac ? ` · ${yuzde(s.galibiyet, s.mac)} kazanma` : ''}`}</span>
      </span>
      <span className="muc-sag"><b className="sayi">{s.galibiyet}</b><span className="kucuk">galibiyet</span></span>
    </li>
  );
  if (!v) return <p className="kucuk" style={{ padding: '12px 10px' }}>Yükleniyor…</p>;
  return (
    <div>
      <div className="muc-ust">
        <span aria-hidden="true">🏅</span>
        <div><b>En çok karşılaşma kazananlar</b><p className="kucuk">Arkadaşınla Oyna odalarında. 10, 50 ve 100 galibiyette madalya kazanırsın.</p></div>
      </div>
      {!v.satirlar.length ? <p className="kucuk" style={{ padding: '12px 10px' }}>Henüz karşılaşma kazanan yok. İlk galibiyet senin olsun.</p> : (
        <ol className="muc-liste">
          {v.satirlar.map((s) => satir(s, s.ben ? v.ben : null))}
          {v.ben && !v.satirlar.some((s) => s.ben) && <>{v.ben.sira > 0 && <li aria-hidden="true" className="muc-ara">···</li>}{satir(v.ben, v.ben)}</>}
        </ol>
      )}
      {v.toplam > 0 && <p className="kucuk" style={{ padding: '10px 10px 0' }}>{v.toplam.toLocaleString('tr-TR')} oyuncu · Sıra galibiyete göre, eşitlikte daha az maç oynayan üstte.</p>}
    </div>
  );
}

/** Sıralama sayfasının yanında: madalyalar ve nasıl kazanılır */
export function MadalyaRehberi() {
  const satir = (m: Madalya) => (
    <li key={m.id}><span className="muc-rehber-simge" aria-hidden="true">{m.simge}</span><span><b>{m.ad}</b><span className="kucuk">{m.esik ? `${m.esik} galibiyet` : m.aciklama}</span></span></li>
  );
  return (
    <>
      <section className="kart sira-puan muc-rehber">
        <h2>🏅 Mücadele madalyaları</h2>
        <p className="kucuk">Karşılaşma kazandıkça gelir, hiç silinmez.</p>
        <ul>{GALIBIYET_MADALYALARI.map(satir)}</ul>
      </section>
      <section className="kart sira-puan muc-rehber">
        <h2>Özel başarılar</h2>
        <p className="kucuk">Her biri bir kez kazanılır.</p>
        <ul>{OZEL_BASARILAR.map(satir)}</ul>
      </section>
    </>
  );
}

/** Profilde madalya rafı: kazanılanlar tarihiyle, kazanılmayanlar soluk, bir sonraki galibiyet madalyasına ilerleme */
export function MadalyaRafi({ madalyalar, mac, ben = false }: { madalyalar: { id: string; zaman: string }[]; mac: { galibiyet: number; mac: number }; ben?: boolean }) {
  if (!ben && !madalyalar.length && !mac.mac) return null;
  const bul = (id: string) => madalyalar.find((m) => m.id === id);
  const sonraki = GALIBIYET_MADALYALARI.find((m) => !bul(m.id));
  return (
    <>
      <section className="kart madalya-raf pg-madalya" aria-labelledby="madalya-raf-b">
        <h2 id="madalya-raf-b">Mücadele madalyaları</h2>
        <p className="kucuk">{mac.mac ? `${mac.mac} karşılaşmada ${mac.galibiyet} galibiyet. ` : ''}Karşılaşma kazandıkça gelir, hiç silinmez.</p>
        <ul className="madalya-raf-izgara">
          {GALIBIYET_MADALYALARI.map((m) => {
            const k = bul(m.id);
            return (
              <li key={m.id} className={k ? 'alindi' : 'yok'}>
                <span className="madalya-raf-simge" aria-hidden="true">{m.simge}</span>
                <b>{m.ad}</b>
                <span className="kucuk">{m.esik} galibiyet</span>
                {k ? <span className="madalya-raf-tarih">✓ {tarih(k.zaman)}</span>
                  : m === sonraki ? <span className="madalya-raf-ilerleme"><i><i style={{ width: `${Math.min(100, (mac.galibiyet / (m.esik ?? 1)) * 100)}%` }} /></i><span className="sayi">{mac.galibiyet} / {m.esik}</span></span>
                  : null}
              </li>
            );
          })}
        </ul>
      </section>
      <section className="kart madalya-raf pg-ozel" aria-labelledby="ozel-basari-b">
        <h2 id="ozel-basari-b">Özel başarılar</h2>
        <p className="kucuk">Her biri bir kez kazanılır.</p>
        <ul className="ozel-basari-liste">
          {OZEL_BASARILAR.map((m) => {
            const k = bul(m.id);
            return (
              <li key={m.id} className={k ? 'alindi' : 'yok'}>
                <span className="ozel-basari-simge" aria-hidden="true">{m.simge}</span>
                <span className="ozel-basari-metin"><b>{m.ad}</b><span className="kucuk">{m.aciklama}</span></span>
                <span className="ozel-basari-durum" aria-label={k ? `Kazanıldı: ${tarih(k.zaman)}` : 'Henüz kazanılmadı'}>{k ? '✓' : '🔒'}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
