'use client';
import { Ç, useÇ } from './Dil.tsx';
import { useEffect, useRef, useState } from 'react';

interface Mesaj { id: number; rumuz: string; metin: string; ben: boolean }
const HAZIR = ['Merhaba! 👋', 'Hazırım', 'İyi şanslar! 🍀', 'Hadi başlayalım', 'Bir dakika bekleyin', 'Tebrikler! 🎉', 'Güzel yarıştı', 'Rövanş? 🔁'];

/** Oda sohbeti: mesaj listesi, hazır mesajlar, (izin varsa) serbest yazı ve sessize alma.
 *  kapat verilirse başlıkta kapatma düğmesi çıkar (oyun sırasında açılır sohbet penceresi).
 *  sohbetiKapat verilirse başlıkta "Sohbeti kapat" düğmesi çıkar: bu odada yeni mesaj bildirimi ve sayısı gelmez.
 *  gonderildi verilirse mesaj gidince çağrılır (oyun sırasındaki açılır pencere kendiliğinden kapanır).
 *  izleyici: bitirmiş oyuncu, diğerleri hâlâ çözüyor; sayı ve yer tarifi sunucuda engellenir, burada hatırlatılır. */
export function OdaSohbet({ kod, mesajlar, mod, yazabilir, yenile, kapat, izleyici = false, sinif = '', sohbetiKapat, not, gonderildi, baslikNot }: { kod: string; mesajlar: Mesaj[]; mod: 'serbest' | 'hazir'; yazabilir: boolean; yenile: () => void; kapat?: () => void; izleyici?: boolean; sinif?: string; sohbetiKapat?: () => void; not?: string; gonderildi?: () => void; baslikNot?: string }) {
  const ç = useÇ();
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
    const r = await fetch(`/api/oda/${kod}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ islem: 'mesaj', metin: yazi }) }).then((x) => x.json()).catch(() => ({ hata: ç('Bağlantı hatası.') }));
    setBekle(false);
    if (r.hata) { setHata(r.hata); return; }
    setMetin(''); yenile(); gonderildi?.();
  };

  return (
    <section className={`kart sohbet ${sinif}`} aria-labelledby={`sohbet-${kod}${kapat ? '-p' : ''}`}>
      <div className="sohbet-ust">
        <h2 id={`sohbet-${kod}${kapat ? '-p' : ''}`} style={{ fontSize: 19, fontWeight: 600 }}><Ç>Sohbet</Ç></h2>
        <span className="kucuk">{baslikNot ?? (izleyici ? ç('Diğerleri çözüyor · sayı ya da yer tarif edilemez') : mod === 'hazir' ? ç('Bu odada hazır mesajlar') : ç('Nazik ol · numara ve bağlantı paylaşılmaz'))}</span>
        {sohbetiKapat && <button type="button" className="sohbet-bildirim" onClick={sohbetiKapat} title={ç('Bu odada yeni mesaj bildirimi ve sayısı gelmez. Sohbet düğmesine dokunup yeniden açabilirsin.')}><Ç>Sohbeti kapat</Ç></button>}
        {kapat && <button type="button" className="sohbet-kapat" onClick={kapat} aria-label={ç('Pencereyi kapat')}>✕</button>}
      </div>
      <div className="sohbet-liste" ref={liste} aria-live="polite">
        {gorunen.length === 0 && <p className="kucuk" style={{ margin: 'auto', textAlign: 'center' }}><Ç>Henüz mesaj yok. İlk selamı sen ver.</Ç></p>}
        {gorunen.map((m) => (
          <div key={m.id} className={`balon${m.ben ? ' ben' : ''}`}>
            {!m.ben && <span className="balon-ad">{m.rumuz}<button type="button" onClick={() => setSessiz((s) => [...s, m.rumuz])} aria-label={ç('{0} adlı oyuncuyu sessize al', m.rumuz)} title={ç('Sessize al')}>🔇</button></span>}
            <span className="balon-metin"><Ç>{m.metin}</Ç></span>
          </div>
        ))}
      </div>
      {not && <p className="sohbet-not" role="status"><Ç>{not}</Ç></p>}
      {sessiz.length > 0 && <p className="kucuk" style={{ margin: '6px 0 0' }}>Sessizde: {sessiz.join(', ')} · <button type="button" className="sohbet-bag" onClick={() => setSessiz([])}><Ç>Geri aç</Ç></button></p>}
      {yazabilir ? (
        <>
          <div className="sohbet-hazir">
            {HAZIR.map((h) => <button key={h} type="button" onClick={() => void gonder(h)} disabled={bekle}><Ç>{h}</Ç></button>)}
          </div>
          {mod === 'serbest' && (
            <form className="sohbet-form" onSubmit={(e) => { e.preventDefault(); void gonder(metin); }}>
              <input value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 120))} placeholder={ç('Bir şey yaz…')} aria-label="Mesaj" maxLength={120} autoComplete="off" enterKeyHint="send" />
              <button type="submit" className="dugme" disabled={bekle || !metin.trim()}><Ç>Gönder</Ç></button>
            </form>
          )}
          {gonderildi && <p className="kucuk sohbet-ipucu"><Ç>Gönderince pencere kendiliğinden kapanır</Ç></p>}
          {hata && <p className="kucuk" role="alert" style={{ color: 'var(--kirmizi)', margin: '8px 0 0' }}><Ç>{hata}</Ç></p>}
        </>
      ) : <p className="kucuk" style={{ margin: '10px 0 0' }}><Ç>Oyun sürerken sohbet kapalı. Bitirince yazabilirsin.</Ç></p>}
    </section>
  );
}
