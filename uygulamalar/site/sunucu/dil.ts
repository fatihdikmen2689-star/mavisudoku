/** Sunucu bileşenlerinde sayfanın dili: proxy.ts yabancı adreslerde x-dil başlığını koyar */
import { headers } from 'next/headers';
import { cache } from 'react';
import { acikDilMi, type Dil } from '../lib/dil/ayar.ts';
import { cevirici, type Cevirici } from '../lib/dil/cevir.ts';
import { sozluk } from '../lib/dil/sozluk/index.ts';

export const dilAl = cache(async (): Promise<Dil> => {
  const d = (await headers()).get('x-dil');
  return acikDilMi(d) ? d : 'tr';
});

/** const ç = await cevirmen(); ç('Türkçe metin') */
export const cevirmen = async (): Promise<Cevirici> => cevirici(sozluk(await dilAl()));
