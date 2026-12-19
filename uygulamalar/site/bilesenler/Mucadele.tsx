'use client';
import { Ç, useÇ } from './Dil.tsx';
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
  return m ? <span className="madalya-rozet" title={`${m.ad} madalya`} aria-label={`${m.ad} madalya`}><Ç>{m.simge}</Ç></span> : null;
}

/** Mücadele sıralaması: bütün zamanlarda en çok karşılaşma kazananlar */
export function MucadeleTablosu({ limit = 50 }: { limit?: number }) {
  const ç = useÇ();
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
          <span className="muc-isim-yazi">{s.ben ? (s.rumuz ? ç('Sen · {0}', s.rumuz) : 'Sen') : <KisiAdi rumuz={s.rumuz} />}</span>
          {s.madalyalar.length > 0 && (
            <span className="muc-madalyalar" aria-label="Madalyalar">
              {s.madalyalar.map((id) => { const m = madalyaBul(id); return m ? <span key={id} title={m.ad}><Ç>{m.simge}</Ç></span> : null; })}
            </span>
          )}
        </span>
        <span className="kucuk">{sonraki?.sonraki ? <b className="muc-kalan"><Ç>{sonraki.sonraki.ad}</Ç> madalyaya <Ç>{sonraki.sonraki.kalan}</Ç> <Ç>galibiyet kaldı</Ç></b> : ç('{0} maç{1}', s.mac, s.mac ? ` · ${yuzde(s.galibiyet, s.mac)} kazanma` : '')}</span>
      </span>
      <span className="muc-sag"><b className="sayi"><Ç>{s.galibiyet}</Ç></b><span className="kucuk">galibiyet</span></span>
    </li>
  );
  if (!v) return <p className="kucuk" style={{ padding: '12px 10px' }}><Ç>Yükleniyor…</Ç></p>;
  return (
    <div>
      <div className="muc-ust">
        <span aria-hidden="true">🏅</span>
        <div><b><Ç>En çok karşılaşma kazananlar</Ç></b><p className="kucuk"><Ç>Arkadaşınla Oyna odalarında. 10, 50 ve 100 galibiyette madalya kazanırsın.</Ç></p></div>
      </div>
      {!v.satirlar.length ? <p className="kucuk" style={{ padding: '12px 10px' }}><Ç>Henüz karşılaşma kazanan yok. İlk galibiyet senin olsun.</Ç></p> : (
        <ol className="muc-liste">
          {v.satirlar.map((s) => satir(s, s.ben ? v.ben : null))}
          {v.ben && !v.satirlar.some((s) => s.ben) && <>{v.ben.sira > 0 && <li aria-hidden="true" className="muc-ara">···</li>}{satir(v.ben, v.ben)}</>}
        </ol>
      )}
      {v.toplam > 0 && <p className="kucuk" style={{ padding: '10px 10px 0' }}>{v.toplam.toLocaleString('tr-TR')} <Ç>oyuncu · Sıra galibiyete göre, eşitlikte daha az maç oynayan üstte.</Ç></p>}
    </div>
  );
}

/** Sıralama sayfasının yanında: madalyalar ve nasıl kazanılır */
export function MadalyaRehberi() {
  const satir = (m: Madalya) => (
    <li key={m.id}><span className="muc-rehber-simge" aria-hidden="true"><Ç>{m.simge}</Ç></span><span><b><Ç>{m.ad}</Ç></b><span className="kucuk">{m.esik ? `${m.esik} galibiyet` : m.aciklama}</span></span></li>
  );
  return (
    <>
      <section className="kart sira-puan muc-rehber">
        <h2><Ç>🏅 Mücadele madalyaları</Ç></h2>
        <p className="kucuk"><Ç>Karşılaşma kazandıkça gelir, hiç silinmez.</Ç></p>
        <ul>{GALIBIYET_MADALYALARI.map(satir)}</ul>
      </section>
      <section className="kart sira-puan muc-rehber">
        <h2><Ç>Özel başarılar</Ç></h2>
        <p className="kucuk"><Ç>Her biri bir kez kazanılır.</Ç></p>
        <ul>{OZEL_BASARILAR.map(satir)}</ul>
      </section>
    </>
  );
}

/** Profilde madalya rafı: kazanılanlar tarihiyle, kazanılmayanlar soluk, bir sonraki galibiyet madalyasına ilerleme */
export function MadalyaRafi({ madalyalar, mac, ben = false }: { madalyalar: { id: string; zaman: string }[]; mac: { galibiyet: number; mac: number }; ben?: boolean }) {
  const ç = useÇ();
  if (!ben && !madalyalar.length && !mac.mac) return null;
  const bul = (id: string) => madalyalar.find((m) => m.id === id);
  const sonraki = GALIBIYET_MADALYALARI.find((m) => !bul(m.id));
  return (
    <>
      <section className="kart madalya-raf pg-madalya" aria-labelledby="madalya-raf-b">
        <h2 id="madalya-raf-b"><Ç>Mücadele madalyaları</Ç></h2>
        <p className="kucuk">{mac.mac ? ç('{0} karşılaşmada {1} galibiyet. ', mac.mac, mac.galibiyet) : ''}<Ç>Karşılaşma kazandıkça gelir, hiç silinmez.</Ç></p>
        <ul className="madalya-raf-izgara">
          {GALIBIYET_MADALYALARI.map((m) => {
            const k = bul(m.id);
            return (
              <li key={m.id} className={k ? 'alindi' : 'yok'}>
                <span className="madalya-raf-simge" aria-hidden="true"><Ç>{m.simge}</Ç></span>
                <b><Ç>{m.ad}</Ç></b>
                <span className="kucuk"><Ç>{m.esik}</Ç> galibiyet</span>
                {k ? <span className="madalya-raf-tarih">✓ {tarih(k.zaman)}</span>
                  : m === sonraki ? <span className="madalya-raf-ilerleme"><i><i style={{ width: `${Math.min(100, (mac.galibiyet / (m.esik ?? 1)) * 100)}%` }} /></i><span className="sayi"><Ç>{mac.galibiyet}</Ç> / <Ç>{m.esik}</Ç></span></span>
                  : null}
              </li>
            );
          })}
        </ul>
      </section>
      <section className="kart madalya-raf pg-ozel" aria-labelledby="ozel-basari-b">
        <h2 id="ozel-basari-b"><Ç>Özel başarılar</Ç></h2>
        <p className="kucuk"><Ç>Her biri bir kez kazanılır.</Ç></p>
        <ul className="ozel-basari-liste">
          {OZEL_BASARILAR.map((m) => {
            const k = bul(m.id);
            return (
              <li key={m.id} className={k ? 'alindi' : 'yok'}>
                <span className="ozel-basari-simge" aria-hidden="true"><Ç>{m.simge}</Ç></span>
                <span className="ozel-basari-metin"><b><Ç>{m.ad}</Ç></b><span className="kucuk"><Ç>{m.aciklama}</Ç></span></span>
                <span className="ozel-basari-durum" aria-label={k ? ç('Kazanıldı: {0}', tarih(k.zaman)) : ç('Henüz kazanılmadı')}>{k ? '✓' : '🔒'}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
