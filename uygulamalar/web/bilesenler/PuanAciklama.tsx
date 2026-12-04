import { SEVIYELER, SEVIYE_SIRASI } from '@mavisudoku/motor';

/** Puanlamanın kısa açıklaması (sıralama sayfası) */
export function PuanAciklama() {
  return (
    <details className="puan-aciklama" id="puan">
      <summary>Puan nasıl hesaplanır?</summary>
      <div>
        <p><b>Hızlı çöz, az hata yap, ipucu kullanma.</b> En kısa sürede, en az hata ve ipucuyla çözen en yüksek puanı alır.</p>
        <ul>
          <li><b>Seviye puanı:</b> Zor seviyeler daha çok puan getirir ({SEVIYE_SIRASI.map((s) => `${SEVIYELER[s].ad} ${SEVIYELER[s].taban}`).join(' · ')}).</li>
          <li><b>Süre:</b> Seviyenin hedef süresinden hızlı çözersen puanın 2 katına kadar artar; yavaşsan yarısına kadar düşer.</li>
          <li><b>Hata:</b> Her hata seviye puanının %10'unu götürür.</li>
          <li><b>İpucu:</b> Her ipucu seviye puanının %15'ini götürür.</li>
        </ul>
        <p className="kucuk">En az seviye puanının %10'u kazanılır. Aynı puanda daha kısa süren öne geçer. İnsan dışı hızdaki çözümler sıralamaya girmez.</p>
      </div>
    </details>
  );
}
