/** İsteğin dili (sunucu bileşenleri): proxy, adresin dil önekini x-ms-dil başlığına yazar */
import { headers } from 'next/headers';
import { dilMi, etkinMi, VARSAYILAN_DIL, type Dil } from '../lib/dil.ts';

export async function istekDili(): Promise<Dil> {
  try {
    const d = (await headers()).get('x-ms-dil');
    return dilMi(d) && etkinMi(d) ? d : VARSAYILAN_DIL;
  } catch {
    return VARSAYILAN_DIL; // istek dışı (derleme) bağlam
  }
}
