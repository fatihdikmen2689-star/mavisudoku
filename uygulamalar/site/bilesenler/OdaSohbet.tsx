'use client';
import { useEffect, useRef, useState } from 'react';

interface Mesaj { id: number; rumuz: string; metin: string; ben: boolean }
const HAZIR = ['Merhaba! 👋', 'Hazırım', 'İyi şanslar! 🍀', 'Hadi başlayalım', 'Bir dakika bekleyin', 'Tebrikler! 🎉', 'Güzel yarıştı', 'Rövanş? 🔁'];

/** Oda sohbeti: mesaj listesi, hazır mesajlar, (izin varsa) serbest yazı ve sessize alma.
 *  kapat verilirse başlıkta kapatma düğmesi çıkar (oyun sırasında açılır sohbet penceresi).
 *  sohbetiKapat verilirse başlıkta "Sohbeti kapat" düğmesi çıkar: bu odada yeni mesaj bildirimi ve sayısı gelmez.
 *  gonderildi verilirse mesaj gidince çağrılır (oyun sırasındaki açılır pencere kendiliğinden kapanır).
 *  izleyici: bitirmiş oyuncu, diğerleri hâlâ çözüyor; sayı ve yer tarifi sunucuda engellenir, burada hatırlatılır. */
export function OdaSohbet({ kod, mesajlar, mod, yazabilir, yenile, kapat, izleyici = false, sinif = '', sohbetiKapat, not, gonderildi, baslikNot }: { kod: string; mesajlar: Mesaj[]; mod: 'serbest' | 'hazir'; yazabilir: boolean; yenile: () => void; kapat?: () => void; izleyici?: boolean; sinif?: string; sohbetiKapat?: () => void; not?: string; gonderildi?: () => void; baslikNot?: string }) {
  const [metin, setMetin] = useState('');
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  const [sessiz, setSessiz] = useState<string[]>([]);
  const liste = useRef<HTMLDivElement>(null);
  const gorunen = mesajlar.filter((m) => m.ben || !sessiz.includes(m.rumuz));
  const sonId = gorunen.at(-1)?.id;
  useEffect(() => { const l = liste.current; if (l) l.scrollTop = l.scrollHeight; }, [sonId]);

  const gonder = async (yazi: string) => {
    if (!yazi.trim() || bekle) return;
    setBekle(true); setHata('');
    const r = await fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'mesaj', metin: yazi }) }).then((x) => x.json()).catch(() => ({ hata: 'Bağlantı hatası.' }));
    setBekle(false);
    if (r.hata) { setHata(r.hata); return; }
    setMetin(''); yenile(); gonderildi?.();
  };

  return (
    <section className={`kart sohbet ${sinif}`} aria-labelledby={`sohbet-${kod}${kapat ? '-p' : ''}`}>
      <div className="sohbet-ust">
        <h2 id={`sohbet-${kod}${kapat ? '-p' : ''}`} style={{ fontSize: 19, fontWeight: 600 }}>Sohbet</h2>
        <span className="kucuk">{baslikNot ?? (izleyici ? 'Diğerleri çözüyor · sayı ya da yer tarif edilemez' : mod === 'hazir' ? 'Bu odada hazır mesajlar' : 'Nazik ol · numara ve bağlantı paylaşılmaz')}</span>
        {sohbetiKapat && <button type="button" className="sohbet-bildirim" onClick={sohbetiKapat} title="Bu odada yeni mesaj bildirimi ve sayısı gelmez. Sohbet düğmesine dokunup yeniden açabilirsin.">Sohbeti kapat</button>}
        {kapat && <button type="button" className="sohbet-kapat" onClick={kapat} aria-label="Pencereyi kapat">✕</button>}
      </div>
      <div className="sohbet-liste" ref={liste} aria-live="polite">
        {gorunen.length === 0 && <p className="kucuk" style={{ margin: 'auto', textAlign: 'center' }}>Henüz mesaj yok. İlk selamı sen ver.</p>}
        {gorunen.map((m) => (
          <div key={m.id} className={`balon${m.ben ? ' ben' : ''}`}>
            {!m.ben && <span className="balon-ad">{m.rumuz}<button type="button" onClick={() => setSessiz((s) => [...s, m.rumuz])} aria-label={`${m.rumuz} adlı oyuncuyu sessize al`} title="Sessize al">🔇</button></span>}
            <span className="balon-metin">{m.metin}</span>
          </div>
        ))}
      </div>
      {not && <p className="sohbet-not" role="status">{not}</p>}
      {sessiz.length > 0 && <p className="kucuk" style={{ margin: '6px 0 0' }}>Sessizde: {sessiz.join(', ')} · <button type="button" className="sohbet-bag" onClick={() => setSessiz([])}>Geri aç</button></p>}
      {yazabilir ? (
        <>
          <div className="sohbet-hazir">
            {HAZIR.map((h) => <button key={h} type="button" onClick={() => void gonder(h)} disabled={bekle}>{h}</button>)}
          </div>
          {mod === 'serbest' && (
            <form className="sohbet-form" onSubmit={(e) => { e.preventDefault(); void gonder(metin); }}>
              <input value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 120))} placeholder="Bir şey yaz…" aria-label="Mesaj" maxLength={120} autoComplete="off" enterKeyHint="send" />
              <button type="submit" className="dugme" disabled={bekle || !metin.trim()}>Gönder</button>
            </form>
          )}
          {gonderildi && <p className="kucuk sohbet-ipucu">Gönderince pencere kendiliğinden kapanır</p>}
          {hata && <p className="kucuk" role="alert" style={{ color: 'var(--kirmizi)', margin: '8px 0 0' }}>{hata}</p>}
        </>
      ) : <p className="kucuk" style={{ margin: '10px 0 0' }}>Oyun sürerken sohbet kapalı. Bitirince yazabilirsin.</p>}
    </section>
  );
}
