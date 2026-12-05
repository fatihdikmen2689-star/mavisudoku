'use client';
/** Açık <details> menülerini dışarı tıklanınca, Esc'e basılınca ya da bir bağlantı seçilince kapatır */
import { useEffect } from 'react';

export function AcilirKapat() {
  useEffect(() => {
    const kapat = (haric?: Node | null) => document.querySelectorAll<HTMLDetailsElement>('details.daha-fazla[open], details.alt-daha[open]')
      .forEach((d) => { if (!haric || !d.contains(haric)) d.open = false; });
    const tik = (e: PointerEvent) => {
      const h = e.target as HTMLElement;
      // Listedeki bağlantıya dokunuş: menü tıklama gerçekleşmeden kapanırsa dokunuş alttaki öğeye geçer; kapatma tıklamadan sonra yapılır
      if (h.closest('.daha-liste a, .alt-daha-liste a')) return;
      kapat(h);
    };
    const tikla = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('.daha-liste a, .alt-daha-liste a')) setTimeout(() => kapat(), 0); };
    const tus = (e: KeyboardEvent) => { if (e.key === 'Escape') kapat(); };
    document.addEventListener('pointerdown', tik);
    document.addEventListener('click', tikla);
    document.addEventListener('keydown', tus);
    return () => { document.removeEventListener('pointerdown', tik); document.removeEventListener('click', tikla); document.removeEventListener('keydown', tus); };
  }, []);
  return null;
}
