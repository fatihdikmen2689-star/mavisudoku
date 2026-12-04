'use client';
import { useEffect, useState } from 'react';

/** Türkiye saatiyle gece yarısına (yeni günün sudokusuna) kalan süre */
function kalan(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  const gecen = Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second);
  const k = 86400 - gecen;
  const iki = (n: number) => String(n).padStart(2, '0');
  return `${iki(Math.floor(k / 3600))}:${iki(Math.floor((k % 3600) / 60))}:${iki(k % 60)}`;
}

export function GeriSayim() {
  const [m, setM] = useState<string | null>(null);
  useEffect(() => { setM(kalan()); const t = setInterval(() => setM(kalan()), 1000); return () => clearInterval(t); }, []);
  return <span className="geri-sayim" aria-live="off"><span aria-hidden="true">⏳</span> Yeni bulmaca <b>{m ?? '--:--:--'}</b> sonra</span>;
}
