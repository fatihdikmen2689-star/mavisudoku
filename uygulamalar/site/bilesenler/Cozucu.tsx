'use client';
import { Ç, useÇ, Bag as Link } from './Dil.tsx';
import { useMemo, useState, type KeyboardEvent } from 'react';
import { coz, cozumSay, cakismaVarMi, doluSayisi, duzen, ipucuPlani, kalinParcala, zorlukAnalizi, seviyeBelirle, bulmacaUret, TEKNIK_ADI, type Boyut, type IpucuPlani, type Teknik } from '@mavisudoku/motor';
import { SEVIYE } from '../lib/seviye.ts';

const ornek = (n: Boyut): string =>
  n === 9 ? '000070602000500004014009050000052063006000500950310000020400730300001000709020000'
    : bulmacaUret(n === 6 ? 'mini6' : 'mini4', 2026)?.bulmaca ?? '';
const bos = (n: Boyut) => Array<number>(n * n).fill(0);

type Durum = { tur: 'bos' } | { tur: 'hata'; metin: string } | { tur: 'hazir'; cozum: number[]; coklu: boolean };

/** Bulmacayı gir; adım adım açıklamalı ya da tek seferde çözüm. Her şey tarayıcıda çalışır. */
export function Cozucu() {
  const ç = useÇ();
  const [n, setN] = useState<Boyut>(9);
  const [verilen, setVerilen] = useState<number[]>(() => bos(9));
  const [acilan, setAcilan] = useState<number[]>(() => bos(9));
  const [secili, setSecili] = useState(0);
  const [plan, setPlan] = useState<IpucuPlani | null>(null);
  const [adimSayisi, setAdimSayisi] = useState(0);
  const d = duzen(n);

  const durum: Durum = useMemo(() => {
    if (doluSayisi(verilen) === 0) return { tur: 'bos' };
    if (cakismaVarMi(verilen)) return { tur: 'hata', metin: ç('Aynı satırda, sütunda ya da kutuda tekrar eden bir rakam var. Kırmızı hücrelere bak.') };
    const sayi = cozumSay(verilen, 2);
    if (sayi === 0) return { tur: 'hata', metin: ç('Bu bulmacanın çözümü yok. Rakamları yeniden kontrol et.') };
    const c = coz(verilen);
    return c ? { tur: 'hazir', cozum: c, coklu: sayi > 1 } : { tur: 'hata', metin: ç('Bu bulmacanın çözümü yok.') };
  }, [verilen]);

  const zorluk = useMemo(() => {
    if (durum.tur !== 'hazir' || durum.coklu || n !== 9) return null;
    const a = zorlukAnalizi(verilen);
    return { seviye: SEVIYE[seviyeBelirle(a)].ad, teknikler: (Object.keys(a.kullanilan) as Teknik[]).map((t) => TEKNIK_ADI[t]) };
  }, [durum, verilen, n]);

  const cakisan = useMemo(() => {
    const s = new Set<number>();
    for (const b of d.birimler) for (const i of b) for (const j of b) if (i < j && verilen[i] && verilen[i] === verilen[j]) { s.add(i); s.add(j); }
    return s;
  }, [verilen, d]);

  const sifirla = (yeniN: Boyut, metin?: string) => {
    setN(yeniN); setVerilen(metin ? [...metin].map(Number) : bos(yeniN)); setAcilan(bos(yeniN));
    setPlan(null); setAdimSayisi(0); setSecili(0);
  };
  const yaz = (i: number, v: number) => {
    setVerilen((g) => { const k = [...g]; k[i] = v; return k; });
    setAcilan(bos(n)); setPlan(null); setAdimSayisi(0);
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
    setPlan(simdi.every(Boolean) ? null : ipucuPlani(simdi, bos(n), durum.cozum, d, -1, () => 0));
  };
  const hepsiniCoz = () => {
    if (durum.tur !== 'hazir') return;
    setAcilan(durum.cozum.map((v, i) => (verilen[i] ? 0 : v))); setPlan(null);
  };

  const vurgu = new Set(plan ? plan.adimlar.flatMap((a) => a.vurgu) : []);
  const engel = new Set(plan ? plan.adimlar.flatMap((a) => a.engel ?? []) : []);

  return (
    <div className="oyun">
      <div className="oyun-tahta">
        <div className="tahta" data-n={n} style={{ ['--n' as string]: n }} tabIndex={0} onKeyDown={tusla} aria-label={ç('Sudoku ızgarası: bir hücre seç ve rakam yaz')}>
          {mevcut.map((v, i) => {
            const r = d.satirOf[i], c = d.sutunOf[i];
            const sinif = ['hucre',
              (c + 1) % d.kutuSutun === 0 && c < n - 1 ? 'sk' : '', (r + 1) % d.kutuSatir === 0 && r < n - 1 ? 'ak' : '',
              c === n - 1 ? 'sonS' : '', r === n - 1 ? 'sonA' : '',
              cakisan.has(i) ? ç('yanlis ipucu-engel') : plan?.hucre === i ? 'ipucu-hedef' : engel.has(i) ? 'ipucu-engel' : vurgu.has(i) ? 'ipucu-vurgu' : '',
              !verilen[i] && acilan[i] ? 'girilen' : '',
              i === secili && !plan ? 'secili' : ''].filter(Boolean).join(' ');
            return <button key={i} type="button" tabIndex={-1} className={sinif} onClick={() => setSecili(i)} aria-label={ç('Satır {0}, sütun {1}{2}', r + 1, c + 1, v ? `: ${v}` : ç(', boş'))}>{plan?.hucre === i ? '?' : v || ''}</button>;
          })}
        </div>
      </div>
      <div className="oyun-panel">
        <div className="dugmeler" style={{ gap: 8 }}>
          <div className="secenek-grup" role="group" aria-label={ç('Izgara boyutu')}>
            {([9, 6, 4] as const).map((b) => (
              <button key={b} type="button" onClick={() => sifirla(b)} aria-pressed={b === n} className={`dugme ${b === n ? 'dugme-koyu' : 'dugme-gri'}`} style={{ padding: '8px 16px', fontSize: 15 }}><Ç>{b}</Ç>×<Ç>{b}</Ç></button>
            ))}
          </div>
          <button type="button" className="dugme dugme-gri" style={{ padding: '8px 16px', fontSize: 15 }} onClick={() => sifirla(n, ornek(n) || undefined)}><Ç>Örnek yükle</Ç></button>
          <button type="button" className="dugme dugme-gri" style={{ padding: '8px 16px', fontSize: 15 }} onClick={() => sifirla(n)}><Ç>Temizle</Ç></button>
        </div>
        <div className="tuslar" data-n={n}>
          {Array.from({ length: n }, (_, k) => <button key={k} type="button" className="tus" onClick={() => yaz(secili, k + 1)}>{k + 1}</button>)}
        </div>
        <div className="dugmeler" style={{ gap: 10 }}>
          <button type="button" className="dugme" disabled={durum.tur !== 'hazir' || bitti} onClick={sonrakiAdim} style={{ opacity: durum.tur !== 'hazir' || bitti ? 0.4 : 1 }}>{plan ? ç('Uygula, sonraki adım') : ç('Adım adım çöz')}</button>
          <button type="button" className="dugme dugme-gri" disabled={durum.tur !== 'hazir' || bitti} onClick={hepsiniCoz}><Ç>Tümünü çöz</Ç></button>
          <button type="button" className="dugme dugme-gri" onClick={() => yaz(secili, 0)}><Ç>Sil</Ç></button>
        </div>
        <div role="status" style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--koyu-gri)' }}>
          {durum.tur === 'bos' && <p><Ç>Bulmacadaki rakamları gir: bir hücreye dokun, rakamı yaz. Ya da “Örnek yükle” ile dene.</Ç></p>}
          {durum.tur === 'hata' && <p style={{ color: 'var(--kirmizi)' }}><Ç>{durum.metin}</Ç></p>}
          {durum.tur === 'hazir' && durum.coklu && <p className="uyari"><Ç>Bu bulmacanın birden fazla çözümü var; gerçek bir sudokuda tek çözüm olur. Gösterilen çözümlerden yalnızca biri.</Ç></p>}
          {durum.tur === 'hazir' && !durum.coklu && !zorluk && !plan && !bitti && adimSayisi === 0 && <p><Ç>Bulmaca hazır. “Adım adım çöz” ile başla ya da cevabı tek seferde gör.</Ç></p>}
          {zorluk && !plan && !bitti && <p><strong style={{ color: 'var(--metin)' }}>Zorluk: <Ç>{zorluk.seviye}</Ç>.</strong>{zorluk.teknikler.length ? ç(' Gereken teknikler: {0}.', zorluk.teknikler.join(', ')) : ''}</p>}
          {plan && (
            <div className="ipucu-kutu">
              <b className="bas"><Ç>{plan.adimlar[0].baslik}</Ç></b>
              {plan.adimlar.map((a, k) => <p key={k}>{kalinParcala(a.metin).map((x, j) => (x.kalin ? <strong key={j}><Ç>{x.metin}</Ç></strong> : <span key={j}><Ç>{x.metin}</Ç></span>))}</p>)}
            </div>
          )}
          {adimSayisi > 0 && !bitti && <p className="kucuk" style={{ marginTop: 8 }}><Ç>{adimSayisi}</Ç> <Ç>adım uygulandı.</Ç></p>}
          {bitti && <p style={{ color: 'var(--metin)', fontWeight: 600 }}><Ç>Çözüldü. Benzer bulmacaları</Ç> <Link href="/orta-sudoku-oyna"><Ç>ekranda çözmeyi</Ç></Link> dene.</p>}
        </div>
      </div>
    </div>
  );
}
