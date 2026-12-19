import { Ç } from '../../bilesenler/Dil.tsx';
import { Bag as Link } from '../../bilesenler/Dil.tsx';

export default function Bulunamadi() {
  return (
    <main className="kap ortali" style={{ padding: '120px 22px 140px' }}>
      <p className="ust-baslik">404</p>
      <h1 className="dev" style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}><Ç>Bu kare boş.</Ç></h1>
      <p className="alt-metin" style={{ margin: '16px auto 0', maxWidth: 520 }}><Ç>Aradığın sayfayı bulamadık. Belki taşındı, belki hiç yoktu.</Ç></p>
      <div className="dugmeler" style={{ marginTop: 32 }}>
        <Link href="/" className="dugme"><Ç>Ana sayfa</Ç></Link>
        <Link href="/gunluk-sudoku-oyna" className="bag"><Ç>Günün sudokusu</Ç></Link>
      </div>
    </main>
  );
}
