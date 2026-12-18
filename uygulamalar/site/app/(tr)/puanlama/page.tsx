import Link from 'next/link';
import type { Metadata } from 'next';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { SEVIYE, SEVIYE_SIRASI } from '../../../lib/seviye.ts';
import { TABAN, HEDEF_SURE, HATA_HAKKI, IPUCU_HAKKI, puanHesapla } from '../../../lib/puan.ts';

export const metadata: Metadata = {
  title: 'Puanlama: sudoku puanı nasıl hesaplanır?',
  description: 'MaviSudoku’da puan seviyeye, süreye, hata ve ipucu sayısına göre hesaplanır. Seviye puanları, hedef süreler, hız bonusu ve örnek hesaplar.',
  alternates: { canonical: '/puanlama' },
};

const dk = (sn: number) => `${(sn / 60).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} dk`;
const sayi = (n: number) => n.toLocaleString('tr-TR');

export default function Puanlama() {
  const ornek = (s: 'kolay' | 'zor', sure: number, hata: number, ipucu: number) => puanHesapla(s, sure, hata, ipucu);
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Puanlama', '/puanlama']]} baslik="Puanlama."
        aciklama="Her çözdüğün bulmaca puan kazandırır. Puanın dört şeye bağlı: seviye, süre, hata ve ipucu." />
      <article className="makale">
        <h2 style={{ marginTop: 0 }}>Kısaca</h2>
        <ul>
          <li><strong>Seviye:</strong> Zor bulmaca daha çok puan verir. Her seviye bir öncekinden yaklaşık %20-25 fazladır.</li>
          <li><strong>Süre:</strong> Hedef süreden hızlı bitirirsen puanın artar (en fazla 1,5 katı), yavaş bitirirsen azalır (en az 0,6 katı).</li>
          <li><strong>Hata:</strong> Her yanlış rakam, seviye puanının %8’i kadar düşürür.</li>
          <li><strong>İpucu:</strong> Her ipucu, seviye puanının %12’si kadar düşürür.</li>
          <li>Ne olursa olsun bulmacayı bitirirsen seviye puanının en az %20’sini alırsın.</li>
        </ul>

        <h2>Seviye puanları ve hedef süreler</h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Seviye</th><th>Seviye puanı</th><th>Hedef süre</th><th>Hata cezası</th><th>İpucu cezası</th></tr></thead>
            <tbody>
              {SEVIYE_SIRASI.map((s) => (
                <tr key={s}><td>{SEVIYE[s].ad}</td><td>{sayi(TABAN[s])}</td><td>{dk(HEDEF_SURE[s])}</td><td>−{sayi(Math.round(TABAN[s] * 0.08))}</td><td>−{sayi(Math.round(TABAN[s] * 0.12))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Hedef süre, ortalama bir oyuncunun o seviyeyi bitirme süresidir. Tam hedef sürede bitirirsen seviye puanını olduğu gibi alırsın.</p>

        <h2>Hesap nasıl yapılır?</h2>
        <p><strong>Puan = seviye puanı × süre çarpanı − hata cezası − ipucu cezası</strong></p>
        <p>Süre çarpanı, hedef sürenin senin süren bölümüdür. Örneğin Kolay’ın hedefi 6 dakika; 4 dakikada bitirirsen çarpan 6 ÷ 4 = 1,5 olur. Çarpan 1,5’ten büyük, 0,6’dan küçük olamaz.</p>

        <h2>Örnekler</h2>
        <ul>
          <li>Kolay, 4 dakika, hatasız ve ipucusuz: <strong>{sayi(ornek('kolay', 240, 0, 0))} puan</strong></li>
          <li>Kolay, 6 dakika, 1 hata: <strong>{sayi(ornek('kolay', 360, 1, 0))} puan</strong></li>
          <li>Kolay, 12 dakika, 2 hata ve 1 ipucu: <strong>{sayi(ornek('kolay', 720, 2, 1))} puan</strong></li>
          <li>Zor, 12 dakika, hatasız: <strong>{sayi(ornek('zor', 720, 0, 0))} puan</strong></li>
          <li>Zor, 20 dakika, 1 ipucu: <strong>{sayi(ornek('zor', 1200, 0, 1))} puan</strong></li>
        </ul>

        <h2>Haklar</h2>
        <p>Her bulmacada {HATA_HAKKI('kolay')} hata ve {IPUCU_HAKKI('kolay')} ipucu hakkın var; Mini 4×4 ve 6×6’da bu sayı {HATA_HAKKI('mini4')}. Hakların bitince kısa bir reklam izleyerek bir hak daha alabilirsin. Reklamla alınan haklar da normal hata ve ipucu gibi puandan düşer.</p>

        <h2>Sıralama</h2>
        <ul>
          <li><strong>Bugün:</strong> Günün sudokusunda en yüksek puanı alanlar.</li>
          <li><strong>Bu hafta ve tüm zamanlar:</strong> Çözdüğün bütün bulmacaların toplam puanı.</li>
          <li>Her bulmacada yalnızca <strong>ilk çözümün</strong> sayılır; aynı bulmacayı tekrar çözmek puanı artırmaz.</li>
          <li>Oyun sırasında üstte görünen puan bir tahmindir: o ana kadarki süre, hata ve ipucuna göre, doldurduğun hücre oranında artar. Kesin puan bulmacayı bitirince hesaplanır.</li>
        </ul>
        <p style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}><Link href="/sudoku-siralamasi" className="bag">Sıralamaya bak</Link><Link href="/gunluk-sudoku-oyna" className="bag">Günün sudokusunu çöz</Link></p>
      </article>
    </main>
  );
}
