import { yerelMeta } from '../../../sunucu/meta.ts';
import { Ç } from '../../../bilesenler/Dil.tsx';
import { cevirmen } from '../../../sunucu/dil.ts';
import { Bag as Link } from '../../../bilesenler/Dil.tsx';
import type { Metadata } from 'next';
import { SayfaBasi } from '../../../bilesenler/Bolumler.tsx';
import { SEVIYE, SEVIYE_SIRASI } from '../../../lib/seviye.ts';
import { TABAN, HEDEF_SURE, HATA_HAKKI, IPUCU_HAKKI, puanHesapla } from '../../../lib/puan.ts';

export const generateMetadata = () => yerelMeta({
  title: 'Puanlama: sudoku puanı nasıl hesaplanır?',
  description: 'MaviSudoku’da puan seviyeye, süreye, hata ve ipucu sayısına göre hesaplanır. Seviye puanları, hedef süreler, hız bonusu ve örnek hesaplar.',
  alternates: { canonical: '/puanlama' },
}, '/puanlama');

const dk = (sn: number) => `${(sn / 60).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} dk`;
const sayi = (n: number) => n.toLocaleString('tr-TR');

export default async function Puanlama() {
  const ç = await cevirmen();
  const ornek = (s: 'kolay' | 'zor', sure: number, hata: number, ipucu: number) => puanHesapla(s, sure, hata, ipucu);
  return (
    <main className="kap-dar" style={{ paddingBottom: 96 }}>
      <SayfaBasi yol={[['MaviSudoku', '/'], ['Puanlama', '/puanlama']]} baslik="Puanlama."
        aciklama={ç('Her çözdüğün bulmaca puan kazandırır. Puanın dört şeye bağlı: seviye, süre, hata ve ipucu.')} />
      <article className="makale">
        <h2 style={{ marginTop: 0 }}><Ç>Kısaca</Ç></h2>
        <ul>
          <li><strong>Seviye:</strong> <Ç>Zor bulmaca daha çok puan verir. Her seviye bir öncekinden yaklaşık %20-25 fazladır.</Ç></li>
          <li><strong><Ç>Süre:</Ç></strong> <Ç>Hedef süreden hızlı bitirirsen puanın artar (en fazla 1,5 katı), yavaş bitirirsen azalır (en az 0,6 katı).</Ç></li>
          <li><strong>Hata:</strong> <Ç>Her yanlış rakam, seviye puanının %8’i kadar düşürür.</Ç></li>
          <li><strong><Ç>İpucu:</Ç></strong> <Ç>Her ipucu, seviye puanının %12’si kadar düşürür.</Ç></li>
          <li><Ç>Ne olursa olsun bulmacayı bitirirsen seviye puanının en az %20’sini alırsın.</Ç></li>
        </ul>

        <h2><Ç>Seviye puanları ve hedef süreler</Ç></h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th><Ç>Seviye</Ç></th><th><Ç>Seviye puanı</Ç></th><th><Ç>Hedef süre</Ç></th><th><Ç>Hata cezası</Ç></th><th><Ç>İpucu cezası</Ç></th></tr></thead>
            <tbody>
              {SEVIYE_SIRASI.map((s) => (
                <tr key={s}><td><Ç>{SEVIYE[s].ad}</Ç></td><td>{sayi(TABAN[s])}</td><td>{dk(HEDEF_SURE[s])}</td><td>−{sayi(Math.round(TABAN[s] * 0.08))}</td><td>−{sayi(Math.round(TABAN[s] * 0.12))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><Ç>Hedef süre, ortalama bir oyuncunun o seviyeyi bitirme süresidir. Tam hedef sürede bitirirsen seviye puanını olduğu gibi alırsın.</Ç></p>

        <h2><Ç>Hesap nasıl yapılır?</Ç></h2>
        <p><strong><Ç>Puan = seviye puanı × süre çarpanı − hata cezası − ipucu cezası</Ç></strong></p>
        <p><Ç>Süre çarpanı, hedef sürenin senin süren bölümüdür. Örneğin Kolay’ın hedefi 6 dakika; 4 dakikada bitirirsen çarpan 6 ÷ 4 = 1,5 olur. Çarpan 1,5’ten büyük, 0,6’dan küçük olamaz.</Ç></p>

        <h2><Ç>Örnekler</Ç></h2>
        <ul>
          <li><Ç>Kolay, 4 dakika, hatasız ve ipucusuz:</Ç> <strong>{sayi(ornek('kolay', 240, 0, 0))} puan</strong></li>
          <li><Ç>Kolay, 6 dakika, 1 hata:</Ç> <strong>{sayi(ornek('kolay', 360, 1, 0))} puan</strong></li>
          <li><Ç>Kolay, 12 dakika, 2 hata ve 1 ipucu:</Ç> <strong>{sayi(ornek('kolay', 720, 2, 1))} puan</strong></li>
          <li><Ç>Zor, 12 dakika, hatasız:</Ç> <strong>{sayi(ornek('zor', 720, 0, 0))} puan</strong></li>
          <li><Ç>Zor, 20 dakika, 1 ipucu:</Ç> <strong>{sayi(ornek('zor', 1200, 0, 1))} puan</strong></li>
        </ul>

        <h2><Ç>Haklar</Ç></h2>
        <p><Ç>Her bulmacada</Ç> {HATA_HAKKI('kolay')} <Ç>hata ve</Ç> {IPUCU_HAKKI('kolay')} <Ç>ipucu hakkın var; Mini 4×4 ve 6×6’da bu sayı</Ç> {HATA_HAKKI('mini4')}<Ç>. Hakların bitince kısa bir reklam izleyerek bir hak daha alabilirsin. Reklamla alınan haklar da normal hata ve ipucu gibi puandan düşer.</Ç></p>

        <h2><Ç>Sıralama</Ç></h2>
        <ul>
          <li><strong><Ç>Bugün:</Ç></strong> <Ç>Günün sudokusunda en yüksek puanı alanlar.</Ç></li>
          <li><strong><Ç>Bu hafta ve tüm zamanlar:</Ç></strong> <Ç>Çözdüğün bütün bulmacaların toplam puanı.</Ç></li>
          <li><Ç>Her bulmacada yalnızca</Ç> <strong><Ç>ilk çözümün</Ç></strong> <Ç>sayılır; aynı bulmacayı tekrar çözmek puanı artırmaz.</Ç></li>
          <li><Ç>Oyun sırasında üstte görünen puan bir tahmindir: o ana kadarki süre, hata ve ipucuna göre, doldurduğun hücre oranında artar. Kesin puan bulmacayı bitirince hesaplanır.</Ç></li>
        </ul>
        <p style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}><Link href="/sudoku-siralamasi" className="bag"><Ç>Sıralamaya bak</Ç></Link><Link href="/gunluk-sudoku-oyna" className="bag"><Ç>Günün sudokusunu çöz</Ç></Link></p>
      </article>
    </main>
  );
}
