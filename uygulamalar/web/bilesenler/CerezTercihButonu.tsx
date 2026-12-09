'use client';
import { useCeviri } from './DilSaglayici.tsx';

/** Alt bilgideki "Çerez tercihlerim": bandı yeniden açar, böylece onay her zaman geri alınabilir */
export function CerezTercihButonu() {
  const { t } = useCeviri();
  return <button type="button" className="metin-btn" onClick={() => window.dispatchEvent(new Event('ms-cerez-tercih'))}>{t.alt.cerezTercihleri}</button>;
}
