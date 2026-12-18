import Link from 'next/link';

export default function Bulunamadi() {
  return (
    <main className="kap ortali" style={{ padding: '120px 22px 140px' }}>
      <p className="ust-baslik">404</p>
      <h1 className="dev" style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}>Bu kare boş.</h1>
      <p className="alt-metin" style={{ margin: '16px auto 0', maxWidth: 520 }}>Aradığın sayfayı bulamadık. Belki taşındı, belki hiç yoktu.</p>
      <div className="dugmeler" style={{ marginTop: 32 }}>
        <Link href="/" className="dugme">Ana sayfa</Link>
        <Link href="/gunluk-sudoku-oyna" className="bag">Günün sudokusu</Link>
      </div>
    </main>
  );
}
