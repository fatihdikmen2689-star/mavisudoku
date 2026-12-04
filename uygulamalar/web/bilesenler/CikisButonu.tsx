'use client';
import { useState } from 'react';

export function CikisButonu() {
  const [bekle, setBekle] = useState(false);
  return (
    <button type="button" className="btn-cizgi cikis-btn" aria-label="Çıkış yap" title="Çıkış yap" disabled={bekle} onClick={async () => {
      setBekle(true);
      await fetch('/api/cikis', { method: 'POST' }).catch(() => null);
      window.location.href = '/';
    }}>
      <svg className="cikis-simge" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg>
      <span className="cikis-yazi">Çıkış</span>
    </button>
  );
}
