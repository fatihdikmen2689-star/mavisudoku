'use client';
import { useÇ } from './Dil.tsx';
import { useEffect, useState } from 'react';
import { Reklam } from './Reklam.tsx';
import type { ReklamYeri } from '../lib/icerik/reklam.ts';

/**
 * Geniş ekranda (1280 px ve üstü) içeriğin yanında duran 160×600 dikey reklam.
 * Dar ekranda hiç yüklenmez; gizli bir reklam istenmesin diye ekran genişliği tutunca eklenir.
 */
export function ReklamRay({ yer }: { yer: ReklamYeri }) {
  const ç = useÇ();
  const [genis, setGenis] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(ç('(min-width: 1280px)'));
    const guncelle = () => setGenis(m.matches);
    guncelle();
    m.addEventListener('change', guncelle);
    return () => m.removeEventListener('change', guncelle);
  }, []);
  return <div className="ob-ray">{genis && <Reklam yer={yer} bicim="dikey" className="reklam-ray" />}</div>;
}
