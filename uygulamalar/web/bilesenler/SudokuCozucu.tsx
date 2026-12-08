'use client';
import { useMemo, useState, type KeyboardEvent } from 'react';
import { coz, cozumSay, cakismaVarMi, doluSayisi, duzen, ipucuPlani, kalinParcala, zorlukAnalizi, seviyeBelirle, bulmacaUret, TEKNIK_ADI, type Boyut, type IpucuPlani, type Teknik } from '@mavisudoku/motor';

const SEVIYE_AD: Record<string, string> = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor', uzman: 'Uzman', usta: 'Usta', ekstrem: 'Ekstrem' };
/** Örnekler: 9×9 için havuzdan bir Zor bulmaca, mini boyutlar için üretici */
const ornek = (n: Boyut): string =>
  n === 9 ? '000070602000500004014009050000052063006000500950310000020400730300001000709020000'
    : bulmacaUret(n === 6 ? 'mini6' : 'mini4', 2026)?.bulmaca ?? '';
const bosIzgara = (n: Boyut) => Array<number>(n * n).fill(0);

type Durum =
  | { tur: 'bos' }
  | { tur: 'hata'; metin: string }
  | { tur: 'hazir'; cozum: number[]; coklu: boolean };

/** Bulmacayı gir; adım adım açıklamalı çözüm ya da tam çözüm. Her şey tarayıcıda çalışır. */
export function SudokuCozucu() {
  const [n, setN] = useState<Boyut>(9);
  const [verilen, setVerilen] = useState<number[]>(() => bosIzgara(9));
  const [acilan, setAcilan] = useState<number[]>(() => bosIzgara(9));
  const [secili, setSecili] = useState(0);
  const [plan, setPlan] = useState<IpucuPlani | null>(null);
  const [adimSayisi, setAdimSayisi] = useState(0);
  const d = duzen(n);

  const durum: Durum = useMemo(() => {
    if (doluSayisi(verilen) === 0) return { tur: 'bos' };
    if (cakismaVarMi(verilen)) return { tur: 'hata', metin: 'Aynı satırda, sütunda ya da kutuda tekrar eden bir rakam var. Kırmızı hücreleri kontrol et.' };
    const sayi = cozumSay(verilen, 2);
    if (sayi === 0) return { tur: 'hata', metin: 'Bu bulmacanın çözümü yok. Rakamları yeniden kontrol et.' };
    const c = coz(verilen);
    return c ? { tur: 'hazir', cozum: c, coklu: sayi > 1 } : { tur: 'hata', metin: 'Bu bulmacanın çözümü yok.' };
  }, [verilen]);

  const zorluk = useMemo(() => {
    if (durum.tur !== 'hazir' || durum.coklu || n !== 9) return null;
    const a = zorlukAnalizi(verilen);
    return { seviye: SEVIYE_AD[seviyeBelirle(a)], teknikler: (Object.keys(a.kullanilan) as Teknik[]).map((t) => TEKNIK_ADI[t]) };
  }, [durum, verilen, n]);

  const cakisan = useMemo(() => {
    const s = new Set<number>();
    for (const b of d.birimler) for (const i of b) for (const j of b) if (i < j && verilen[i] && verilen[i] === verilen[j]) { s.add(i); s.add(j); }
    return s;
  }, [verilen, d]);

  const sifirla = (yeniN: Boyut, metin?: string) => {
    setN(yeniN);
    setVerilen(metin ? [...metin].map(Number) : bosIzgara(yeniN));
    setAcilan(bosIzgara(yeniN));
    setPlan(null); setAdimSayisi(0); setSecili(0);
  };
  const yaz = (i: number, v: number) => {
    setVerilen((g) => { const k = [...g]; k[i] = v; return k; });
    setAcilan(bosIzgara(n)); setPlan(null); setAdimSayisi(0);
  };
  const tusla = (e: KeyboardEvent) => {
    const r = Math.floor(secili / n), c = secili % n;
    if (/^[1-9]$/.test(e.key) && Number(e.key) <= n) { yaz(secili, Number(e.key)); if (secili < n * n - 1) setSecili(secili + 1); }
    else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') yaz(secili, 0);
    else if (e.key === 'ArrowRight') setSecili(r * n + Math.min(n - 1, c + 1));
    else if (e.key === 'ArrowLeft') setSecili(r * n + Math.max(0, c - 1));
    else if (e.key === 'ArrowDown') setSecili(Math.min(n - 1, r + 1) * n + c);
    else if (e.key === 'ArrowUp') setSecili(Math.max(0, r - 1) * n + c);
    else return;
    e.preventDefault();
  };

  const mevcut = verilen.map((v, i) => v || acilan[i]);
  const bitti = durum.tur === 'hazir' && mevcut.every(Boolean);
  const sonrakiAdim = () => {
    if (durum.tur !== 'hazir') return;
    let ac = acilan;
    if (plan) { ac = [...acilan]; ac[plan.hucre] = plan.rakam; setAcilan(ac); setAdimSayisi((x) => x + 1); }
    const simdi = verilen.map((v, i) => v || ac[i]);
    setPlan(simdi.every(Boolean) ? null : ipucuPlani(simdi, bosIzgara(n), durum.cozum, d, -1, () => 0));
  };
  const hepsiniCoz = () => {
    if (durum.tur !== 'hazir') return;
    setAcilan(durum.cozum.map((v, i) => (verilen[i] ? 0 : v))); setPlan(null);
  };

  const vurgu = new Set(plan ? plan.adimlar.flatMap((a) => a.vurgu) : []);
  const engel = new Set(plan ? plan.adimlar.flatMap((a) => a.engel ?? []) : []);
  const kenar = n === 9 ? 3 : 2, kenarSutun = n === 4 ? 2 : 3;

  return (
    <div className="cozucu">
      <div className="cozucu-ust">
        <div role="group" aria-label="Izgara boyutu" className="cozucu-boyut">
          {([9, 6, 4] as const).map((b) => <button key={b} type="button" className={b === n ? 'secik' : ''} aria-pressed={b === n} onClick={() => sifirla(b)}>{b}×{b}</button>)}
        </div>
        <button type="button" className="ikincil-btn kucuk" onClick={() => sifirla(n, ornek(n) || undefined)}>Örnek yükle</button>
        <button type="button" className="ikincil-btn kucuk" onClick={() => sifirla(n)}>Temizle</button>
      </div>
      <div className="cozucu-govde">
        <div className={`tahta n${n}`} style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} tabIndex={0} onKeyDown={tusla} aria-label="Sudoku ızgarası: bir hücre seç ve rakam yaz">
          {mevcut.map((v, i) => {
            const r = Math.floor(i / n), c = i % n;
            const sinif = ['hucre',
              verilen[i] ? 'verilen' : '',
              (c + 1) % kenarSutun === 0 && c < n - 1 ? 'kalin-sag' : '', (r + 1) % kenar === 0 && r < n - 1 ? 'kalin-alt' : '',
              c === n - 1 ? 'son-sutun' : '', r === n - 1 ? 'son-satir' : '',
              cakisan.has(i) ? 'yanlis' : plan?.hucre === i ? 'hedef' : engel.has(i) ? 'engel' : vurgu.has(i) ? 'bolge' : '',
              i === secili ? 'secili' : ''].filter(Boolean).join(' ');
            return <button key={i} type="button" className={sinif} onClick={() => setSecili(i)} aria-label={`Satır ${r + 1}, sütun ${c + 1}${v ? `: ${v}` : ', boş'}`}>{plan?.hucre === i ? '?' : v || ''}</button>;
          })}
        </div>
        <div className="cozucu-yan">
          <div className="cozucu-tus" aria-label="Rakam tuşları">
            {Array.from({ length: n }, (_, k) => <button key={k} type="button" onClick={() => yaz(secili, k + 1)}>{k + 1}</button>)}
            <button type="button" onClick={() => yaz(secili, 0)} aria-label="Sil">⌫</button>
          </div>
          <div className="cozucu-dugmeler">
            <button type="button" className="ana-btn" disabled={durum.tur !== 'hazir' || bitti} onClick={sonrakiAdim}>{plan ? 'Uygula ve sonraki adım' : 'Adım adım çöz'}</button>
            <button type="button" className="ikincil-btn" disabled={durum.tur !== 'hazir' || bitti} onClick={hepsiniCoz}>Tümünü çöz</button>
          </div>
          <div className="cozucu-bilgi" role="status">
            {durum.tur === 'bos' && <p>Bulmacadaki rakamları gir: bir hücreye dokun, rakamı yaz. Ya da &quot;Örnek yükle&quot; ile dene.</p>}
            {durum.tur === 'hata' && <p className="hata">{durum.metin}</p>}
            {durum.tur === 'hazir' && durum.coklu && <p className="uyari">Bu bulmacanın birden fazla çözümü var; gerçek bir sudokuda tek çözüm olur. Gösterilen çözümlerden yalnızca biri.</p>}
            {durum.tur === 'hazir' && !durum.coklu && !zorluk && !plan && !bitti && adimSayisi === 0 && <p>Bulmaca hazır. &quot;Adım adım çöz&quot; ile başla ya da cevabı tek seferde gör.</p>}
            {zorluk && !plan && !bitti && <p><strong>Zorluk: {zorluk.seviye}.</strong>{zorluk.teknikler.length ? ` Gereken teknikler: ${zorluk.teknikler.join(', ')}.` : ''}</p>}
            {plan && (
              <div className="cozucu-adim">
                <strong>{plan.adimlar[0].baslik}</strong>
                {plan.adimlar.map((a, k) => <p key={k}>{kalinParcala(a.metin).map((x, j) => (x.kalin ? <b key={j}>{x.metin}</b> : <span key={j}>{x.metin}</span>))}</p>)}
              </div>
            )}
            {adimSayisi > 0 && !bitti && <p className="kucuk-yazi">{adimSayisi} adım uygulandı.</p>}
            {bitti && <p className="basari">Çözüldü! 🎉 Benzer bulmacaları <a href="/oyna/orta">ekranda çözmeyi</a> dene.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
