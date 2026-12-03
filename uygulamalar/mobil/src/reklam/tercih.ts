/**
 * Kişiselleştirilmiş reklam tercihi. Varsayılan KAPALI: kullanıcı Ayarlar ekranından açmadıkça
 * yalnızca kişiselleştirilmemiş reklam istenir (KVKK: reklam amaçlı kişiselleştirme açık rızaya dayanır).
 */
import { oku, yaz } from '../lib/depo.ts';

const ANAHTAR = 'ms.reklam.kisisel';
let kisisel = false;
const dinleyiciler = new Set<(v: boolean) => void>();

export const kisiselReklam = () => kisisel;
export async function tercihiYukle(): Promise<boolean> { kisisel = (await oku<boolean>(ANAHTAR)) === true; dinleyiciler.forEach((f) => f(kisisel)); return kisisel; }
export async function kisiselReklamAyarla(v: boolean): Promise<void> { kisisel = v; await yaz(ANAHTAR, v); dinleyiciler.forEach((f) => f(v)); }
export function tercihDinle(f: (v: boolean) => void): () => void { dinleyiciler.add(f); return () => { dinleyiciler.delete(f); }; }
