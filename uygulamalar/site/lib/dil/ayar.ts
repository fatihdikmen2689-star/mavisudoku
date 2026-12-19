/**
 * Sitenin dilleri. Türkçe kökte (/), diğerleri kendi klasöründe (/es, /en …).
 * Her dilin saat dilimi günün sudokusunun hangi gün olduğunu ve sayaçları belirler.
 */
export const DILLER = ['tr', 'es', 'en', 'pt', 'it', 'de', 'fr'] as const;
export type Dil = (typeof DILLER)[number];
export type YabanciDil = Exclude<Dil, 'tr'>;
export const YABANCI_DILLER = DILLER.filter((d): d is YabanciDil => d !== 'tr');

/** Şu an yayında olan diller (çevirisi tamamlananlar). Sırayla açılır. */
export const ACIK_DILLER: YabanciDil[] = ['es', 'en', 'pt', 'it', 'de', 'fr'];

/** Dil seçicideki sıra: dünyada konuşan sayısına göre (İngilizce, İspanyolca, Fransızca, Portekizce, Almanca, Türkçe, İtalyanca) */
export const SECICI_SIRASI: Dil[] = ['en', 'es', 'fr', 'pt', 'de', 'tr', 'it'];

export interface DilBilgisi {
  /** <html lang> ve hreflang */
  hreflang: string;
  /** Intl biçimleri (sayı, tarih) */
  yerel: string;
  /** Open Graph */
  og: string;
  /** Günün sudokusunun değiştiği saat dilimi */
  tz: string;
  /** Dil seçicide görünen ad (kendi dilinde) */
  ad: string;
}

export const DIL: Record<Dil, DilBilgisi> = {
  tr: { hreflang: 'tr', yerel: 'tr-TR', og: 'tr_TR', tz: 'Europe/Istanbul', ad: 'Türkçe' },
  es: { hreflang: 'es', yerel: 'es-ES', og: 'es_ES', tz: 'Europe/Madrid', ad: 'Español' },
  en: { hreflang: 'en', yerel: 'en-US', og: 'en_US', tz: 'America/New_York', ad: 'English' },
  pt: { hreflang: 'pt-BR', yerel: 'pt-BR', og: 'pt_BR', tz: 'America/Sao_Paulo', ad: 'Português' },
  it: { hreflang: 'it', yerel: 'it-IT', og: 'it_IT', tz: 'Europe/Rome', ad: 'Italiano' },
  de: { hreflang: 'de', yerel: 'de-DE', og: 'de_DE', tz: 'Europe/Berlin', ad: 'Deutsch' },
  fr: { hreflang: 'fr', yerel: 'fr-FR', og: 'fr_FR', tz: 'Europe/Paris', ad: 'Français' },
};

export const dilMi = (x: unknown): x is Dil => typeof x === 'string' && (DILLER as readonly string[]).includes(x);
export const acikDilMi = (x: unknown): x is YabanciDil => typeof x === 'string' && (ACIK_DILLER as string[]).includes(x);
