/** Puanlamanın kısa açıklaması (sıralama sayfası). Hesap: paketler/motor/src/puan.ts */
export function PuanAciklama() {
  return (
    <details className="puan-aciklama" id="puan">
      <summary>Puan nasıl hesaplanır?</summary>
      <div>
        <p><b>Hızlı çöz, az hata yap, ipucu kullanma.</b> Puanın oyun boyunca canlı artar; en kısa sürede, en az hata ve ipucuyla çözen en yüksek puanı alır.</p>
        <ul>
          <li><b>Her doğru rakam</b> puan getirir; ne kadar çabuk bulursan o kadar çok (hedef hızın 2 katına kadar; yavaş olsan da en az yarısı). Duraklattığın süre sayılmaz.</li>
          <li><b>Satır, sütun ya da kutu tamamlayınca</b> bonus, <b>bulmacayı bitirince</b> büyük bir bitiş bonusu kazanırsın.</li>
          <li><b>Hata</b> küçük bir ceza yer (bir doğru hücrenin dörtte biri); <b>ipucuyla açılan hücre</b> puan getirmez, yarım hücre kadar da ceza yer. Puan hiçbir zaman sıfırın altına inmez. Mini 4×4 ve 6×6'da ceza yoktur.</li>
          <li><b>Zor seviyeler</b> daha çok puan getirir: Ekstrem'de bir rakam, Kolay'dakinin 15 katı değerindedir.</li>
        </ul>
        <p className="kucuk">Oyun bitince her hücrenin kazandırdığı puanı tahtada görürsün. Aynı puanda daha kısa süren öne geçer. İnsan dışı hızdaki çözümler sıralamaya girmez.</p>
      </div>
    </details>
  );
}
