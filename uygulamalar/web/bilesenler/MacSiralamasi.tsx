/** Bire bir maçın sıralaması: kazanan üstte; süre, hata ve puan (çıkan/bitirmeyen ayrıca belirtilir) */
import type { MacDurumu, MacTarafi } from '../sunucu/mac.ts';
import { sureMetni } from '../lib/bicim.ts';

export function MacSiralamasi({ d }: { d: MacDurumu }) {
  const ben = { ...d.ben, sen: true }, rakip = { ...d.rakip, sen: false };
  const satirlar = d.sonuc === 'kaybettin' ? [rakip, ben] : [ben, rakip];
  const durum = (t: MacTarafi) => t.bitti ? `${sureMetni(t.sure)} · ${t.hata} hata` : t.ayrildi ? 'Oyundan çıktı' : d.bitti ? 'Bitirmedi' : `Çözüyor · ${t.dogru}/${d.bosHucre}`;
  const kesin = d.sonuc === 'kazandin' || d.sonuc === 'kaybettin';
  return (
    <ol className="oda-liste genis" aria-label="Maç sıralaması" style={{ maxWidth: 460 }}>
      {satirlar.map((t, i) => (
        <li key={t.rumuz} className={[t.sen ? 'ben' : '', t.ayrildi ? 'cikti' : ''].filter(Boolean).join(' ') || undefined}>
          <span className="oda-sira">{kesin ? i + 1 : '–'}</span>
          <div className="oda-orta"><div className="oda-ust"><strong>{t.sen ? `${t.rumuz} (sen)` : t.rumuz}</strong><span>{durum(t)}</span></div></div>
          <b className="oda-puan">{t.bitti && t.puan != null ? t.puan.toLocaleString('tr-TR') : '—'}</b>
        </li>
      ))}
    </ol>
  );
}
