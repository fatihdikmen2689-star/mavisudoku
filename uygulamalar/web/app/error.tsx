'use client';
/** Sayfa çökerse: hatayı bildir, Kare'yle nazik bir mesaj ve "tekrar dene" göster */
import { useEffect } from 'react';
import Link from 'next/link';
import { Maskot } from '../bilesenler/Maskot.tsx';
import { hataBildir } from '../bilesenler/HataDinleyici.tsx';

export default function Hata({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { hataBildir(error.message || 'Sayfa hatası', `${error.digest ?? ''}\n${error.stack ?? ''}`); }, [error]);
  return (
    <main className="sayfa">
      <section className="kart" style={{ maxWidth: 520, margin: '40px auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
        <Maskot hal="uzgun" boyut={110} />
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--lacivert)' }}>Bir şeyler ters gitti</h1>
        <p style={{ margin: 0, color: 'var(--soluk)' }}>Sorunu kaydettik, en kısa sürede bakacağız. Yarım kalan bulmacan cihazında duruyor.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="ana-btn" onClick={reset}>Tekrar dene</button>
          <Link className="ikincil-btn" href="/">Ana sayfa</Link>
        </div>
      </section>
    </main>
  );
}
