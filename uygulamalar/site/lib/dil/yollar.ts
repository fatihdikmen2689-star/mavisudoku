/**
 * Her dilin kendi dilinde adresleri ve hreflang eşleştirmesi.
 * Türkçe sayfalar kökte ve eski adreslerinde kalır; diğer diller /es, /en … altında.
 */
import { SEVIYE_SIRASI, oynaYolu, type SeviyeId } from '../seviye.ts';
import { ACIK_DILLER, DIL, type Dil, type YabanciDil } from './ayar.ts';

/** Bir sayfanın dilden bağımsız kimliği */
export type Sayfa =
  | { tur: 'ana' }
  | { tur: 'seviye'; seviye: SeviyeId }
  | { tur: 'gunluk' }
  | { tur: 'kurallar' }
  | { tur: 'ogren' }
  /** Taktik ya da rehber yazısı; id Türkçe adresteki kısa addır (tek-aday, x-wing …) */
  | { tur: 'yazi'; id: string }
  | { tur: 'yazdir' }
  | { tur: 'cocuk' }
  | { tur: 'gizlilik' }
  | { tur: 'cerezler' }
  /** Sitene ekle: günün sudokusu kutusunun kodu */
  | { tur: 'ekle' }
  /** Numaralı bulmaca (paylaşılabilir, dizine eklenmez) */
  | { tur: 'bulmaca'; no: number };

interface YolTablosu {
  seviye: Record<SeviyeId, string>;
  gunluk: string; kurallar: string; ogren: string; yazdir: string; cocuk: string; gizlilik: string; cerezler: string; bulmaca: string; ekle: string;
  /** Yazı kimliği → dil içindeki adres (ogren altında ya da kendi başına) */
  yazi: Record<string, string>;
}

const TABLO: Record<YabanciDil, YolTablosu> = {
  es: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-facil', orta: 'sudoku-medio', zor: 'sudoku-dificil', uzman: 'sudoku-experto', usta: 'sudoku-maestro', ekstrem: 'sudoku-extremo' },
    gunluk: 'sudoku-diario', kurallar: 'reglas-del-sudoku', ogren: 'tecnicas-sudoku', yazdir: 'sudoku-para-imprimir', cocuk: 'sudoku-para-ninos',
    gizlilik: 'privacidad', cerezler: 'cookies', bulmaca: 'partida', ekle: 'sudoku-para-tu-web',
    yazi: {
      'sudoku-nasil-oynanir': 'como-jugar-sudoku',
      'tek-aday': 'tecnicas-sudoku/candidato-unico',
      'gizli-tekli': 'tecnicas-sudoku/unico-oculto',
      isaretleme: 'tecnicas-sudoku/candidatos-bloqueados',
      'ciplak-cift': 'tecnicas-sudoku/pares-desnudos',
      'x-wing': 'tecnicas-sudoku/x-wing',
      'sudoku-ipuclari': 'tecnicas-sudoku/trucos-para-resolver-sudoku',
      'zor-sudoku-nasil-cozulur': 'tecnicas-sudoku/como-resolver-sudoku-dificil',
      'sudoku-faydalari': 'beneficios-del-sudoku',
      'sudoku-tarihi': 'historia-del-sudoku',
    },
  },
  en: {
    seviye: { mini4: '4x4-sudoku', mini6: '6x6-sudoku', kolay: 'easy-sudoku', orta: 'medium-sudoku', zor: 'hard-sudoku', uzman: 'expert-sudoku', usta: 'master-sudoku', ekstrem: 'extreme-sudoku' },
    gunluk: 'daily-sudoku', kurallar: 'sudoku-rules', ogren: 'sudoku-strategies', yazdir: 'printable-sudoku', cocuk: 'sudoku-for-kids',
    gizlilik: 'privacy', cerezler: 'cookies', bulmaca: 'puzzle', ekle: 'sudoku-widget',
    yazi: {
      'sudoku-nasil-oynanir': 'how-to-play-sudoku',
      'tek-aday': 'sudoku-strategies/naked-single',
      'gizli-tekli': 'sudoku-strategies/hidden-single',
      isaretleme: 'sudoku-strategies/pointing-pairs',
      'ciplak-cift': 'sudoku-strategies/naked-pairs',
      'x-wing': 'sudoku-strategies/x-wing',
      'sudoku-ipuclari': 'sudoku-strategies/sudoku-tips',
      'zor-sudoku-nasil-cozulur': 'sudoku-strategies/how-to-solve-hard-sudoku',
      'sudoku-faydalari': 'benefits-of-sudoku',
      'sudoku-tarihi': 'history-of-sudoku',
    },
  },
  pt: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-facil', orta: 'sudoku-medio', zor: 'sudoku-dificil', uzman: 'sudoku-especialista', usta: 'sudoku-mestre', ekstrem: 'sudoku-extremo' },
    gunluk: 'sudoku-diario', kurallar: 'regras-do-sudoku', ogren: 'tecnicas-de-sudoku', yazdir: 'sudoku-para-imprimir', cocuk: 'sudoku-para-criancas',
    gizlilik: 'privacidade', cerezler: 'cookies', bulmaca: 'jogo', ekle: 'sudoku-para-seu-site',
    yazi: {
      'sudoku-nasil-oynanir': 'como-jogar-sudoku',
      'tek-aday': 'tecnicas-de-sudoku/candidato-unico',
      'gizli-tekli': 'tecnicas-de-sudoku/unico-escondido',
      isaretleme: 'tecnicas-de-sudoku/candidatos-bloqueados',
      'ciplak-cift': 'tecnicas-de-sudoku/pares-nus',
      'x-wing': 'tecnicas-de-sudoku/x-wing',
      'sudoku-ipuclari': 'tecnicas-de-sudoku/dicas-de-sudoku',
      'zor-sudoku-nasil-cozulur': 'tecnicas-de-sudoku/como-resolver-sudoku-dificil',
      'sudoku-faydalari': 'beneficios-do-sudoku',
      'sudoku-tarihi': 'historia-do-sudoku',
    },
  },
  it: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-facile', orta: 'sudoku-medio', zor: 'sudoku-difficile', uzman: 'sudoku-esperto', usta: 'sudoku-maestro', ekstrem: 'sudoku-diabolico' },
    gunluk: 'sudoku-del-giorno', kurallar: 'regole-del-sudoku', ogren: 'tecniche-sudoku', yazdir: 'sudoku-da-stampare', cocuk: 'sudoku-per-bambini',
    gizlilik: 'privacy', cerezler: 'cookie', bulmaca: 'partita', ekle: 'sudoku-per-il-tuo-sito',
    yazi: {
      'sudoku-nasil-oynanir': 'come-si-gioca-a-sudoku',
      'tek-aday': 'tecniche-sudoku/candidato-unico',
      'gizli-tekli': 'tecniche-sudoku/singolo-nascosto',
      isaretleme: 'tecniche-sudoku/candidati-bloccati',
      'ciplak-cift': 'tecniche-sudoku/coppie-nude',
      'x-wing': 'tecniche-sudoku/x-wing',
      'sudoku-ipuclari': 'tecniche-sudoku/trucchi-sudoku',
      'zor-sudoku-nasil-cozulur': 'tecniche-sudoku/come-risolvere-sudoku-difficili',
      'sudoku-faydalari': 'benefici-del-sudoku',
      'sudoku-tarihi': 'storia-del-sudoku',
    },
  },
  de: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-leicht', orta: 'sudoku-mittel', zor: 'sudoku-schwer', uzman: 'sudoku-experte', usta: 'sudoku-meister', ekstrem: 'sudoku-extrem' },
    gunluk: 'sudoku-des-tages', kurallar: 'sudoku-regeln', ogren: 'sudoku-strategien', yazdir: 'sudoku-zum-ausdrucken', cocuk: 'sudoku-fuer-kinder',
    gizlilik: 'datenschutz', cerezler: 'cookies', bulmaca: 'raetsel', ekle: 'sudoku-fuer-deine-webseite',
    yazi: {
      'sudoku-nasil-oynanir': 'sudoku-spielanleitung',
      'tek-aday': 'sudoku-strategien/nackter-einer',
      'gizli-tekli': 'sudoku-strategien/versteckter-einer',
      isaretleme: 'sudoku-strategien/block-linie-interaktion',
      'ciplak-cift': 'sudoku-strategien/nackte-paare',
      'x-wing': 'sudoku-strategien/x-wing',
      'sudoku-ipuclari': 'sudoku-strategien/sudoku-tipps',
      'zor-sudoku-nasil-cozulur': 'sudoku-strategien/schwere-sudokus-loesen',
      'sudoku-faydalari': 'sudoku-gehirnjogging',
      'sudoku-tarihi': 'geschichte-des-sudoku',
    },
  },
  fr: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-facile', orta: 'sudoku-moyen', zor: 'sudoku-difficile', uzman: 'sudoku-expert', usta: 'sudoku-maitre', ekstrem: 'sudoku-diabolique' },
    gunluk: 'sudoku-du-jour', kurallar: 'regles-du-sudoku', ogren: 'techniques-sudoku', yazdir: 'sudoku-a-imprimer', cocuk: 'sudoku-pour-enfants',
    gizlilik: 'confidentialite', cerezler: 'cookies', bulmaca: 'grille', ekle: 'sudoku-pour-votre-site',
    yazi: {
      'sudoku-nasil-oynanir': 'comment-jouer-au-sudoku',
      'tek-aday': 'techniques-sudoku/singleton-nu',
      'gizli-tekli': 'techniques-sudoku/singleton-cache',
      isaretleme: 'techniques-sudoku/candidats-bloques',
      'ciplak-cift': 'techniques-sudoku/paires-nues',
      'x-wing': 'techniques-sudoku/x-wing',
      'sudoku-ipuclari': 'techniques-sudoku/astuces-sudoku',
      'zor-sudoku-nasil-cozulur': 'techniques-sudoku/resoudre-sudoku-difficile',
      'sudoku-faydalari': 'bienfaits-du-sudoku',
      'sudoku-tarihi': 'histoire-du-sudoku',
    },
  },
};

/** Türkçe adresler (mevcut site) */
const trYolu = (s: Sayfa): string => {
  switch (s.tur) {
    case 'ana': return '/';
    case 'seviye': return oynaYolu(s.seviye);
    case 'gunluk': return '/gunluk-sudoku-oyna';
    case 'kurallar': return '/sudoku-kurallari';
    case 'ogren': return '/sudoku-taktikleri';
    case 'yazi': return `/sudoku-taktikleri/${s.id}`;
    case 'yazdir': return '/yazdirilabilir-sudoku';
    case 'cocuk': return '/sudoku-taktikleri/cocuklar-icin-sudoku';
    case 'gizlilik': return '/gizlilik';
    case 'cerezler': return '/cerezler';
    case 'ekle': return '/sitene-sudoku-ekle';
    case 'bulmaca': return `/bulmaca/${s.no}`;
  }
};

/** Sayfanın verilen dildeki adresi; o dilde yoksa null */
export function yolu(dil: Dil, s: Sayfa): string | null {
  if (dil === 'tr') return trYolu(s);
  const t = TABLO[dil];
  const kok = `/${dil}`;
  switch (s.tur) {
    case 'ana': return kok;
    case 'seviye': return `${kok}/${t.seviye[s.seviye]}`;
    case 'yazi': return t.yazi[s.id] ? `${kok}/${t.yazi[s.id]}` : null;
    case 'bulmaca': return `${kok}/${t.bulmaca}/${s.no}`;
    default: return `${kok}/${t[s.tur]}`;
  }
}

/** Bağlantı için: o dilde yoksa dilin ana sayfası */
export const yol = (dil: Dil, s: Sayfa): string => yolu(dil, s) ?? (dil === 'tr' ? '/' : `/${dil}`);

/** Yabancı dilde adres parçaları → sayfa. Bilinmeyen adres için null. */
export function sayfaBul(dil: YabanciDil, parcalar: string[]): Sayfa | null {
  const t = TABLO[dil];
  const p = parcalar.join('/');
  if (!p) return { tur: 'ana' };
  const sv = SEVIYE_SIRASI.find((s) => t.seviye[s] === p);
  if (sv) return { tur: 'seviye', seviye: sv };
  for (const tur of ['gunluk', 'kurallar', 'ogren', 'yazdir', 'cocuk', 'gizlilik', 'cerezler', 'ekle'] as const) if (t[tur] === p) return { tur };
  const yazi = Object.entries(t.yazi).find(([, y]) => y === p);
  if (yazi) return { tur: 'yazi', id: yazi[0] };
  if (parcalar.length === 2 && parcalar[0] === t.bulmaca && /^\d{1,7}$/.test(parcalar[1])) return { tur: 'bulmaca', no: Number(parcalar[1]) };
  return null;
}

/** Dizine eklenen sayfalar (site haritası ve statik üretim) */
export function dilSayfalari(dil: YabanciDil, yazilar: string[]): Sayfa[] {
  return [
    { tur: 'ana' },
    ...SEVIYE_SIRASI.map((seviye): Sayfa => ({ tur: 'seviye', seviye })),
    { tur: 'gunluk' }, { tur: 'kurallar' }, { tur: 'ogren' }, { tur: 'yazdir' }, { tur: 'cocuk' },
    ...yazilar.filter((id) => TABLO[dil].yazi[id]).map((id): Sayfa => ({ tur: 'yazi', id })),
    { tur: 'ekle' },
    { tur: 'gizlilik' }, { tur: 'cerezler' },
  ];
}

/** Bu yazı kimliği yabancı dillerde var mı (Türkçe yazılardaki hreflang için) */
export const yaziCevrildiMi = (id: string) => ACIK_DILLER.some((d) => !!TABLO[d].yazi[id]);

/**
 * hreflang: sayfanın açık olan bütün dillerdeki karşılıkları.
 * Next.js metadata.alternates.languages biçiminde. Yalnız Türkçe varsa boş döner.
 */
export function dilAlternatifleri(s: Sayfa, yazilar?: Partial<Record<Dil, string[]>>): Record<string, string> {
  if (s.tur === 'bulmaca' || !ACIK_DILLER.length) return {};
  const sonuc: Record<string, string> = { [DIL.tr.hreflang]: trYolu(s) };
  for (const d of ACIK_DILLER) {
    if (s.tur === 'yazi' && yazilar?.[d] && !yazilar[d]!.includes(s.id)) continue;
    const y = yolu(d, s);
    if (y) sonuc[DIL[d].hreflang] = y;
  }
  if (Object.keys(sonuc).length < 2) return {};
  // Varsayılan: İngilizce açıldıysa İngilizce, değilse Türkçe
  sonuc['x-default'] = (ACIK_DILLER.includes('en') ? yolu('en', s) : null) ?? trYolu(s);
  return sonuc;
}
