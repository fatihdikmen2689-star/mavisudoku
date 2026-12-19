/**
 * Her dilin kendi dilinde adresleri ve hreflang eşleştirmesi.
 * Türkçe sayfalar kökte ve eski adreslerinde kalır; diğer diller /es, /en … altında.
 */
import { SEVIYE_SIRASI, oynaYolu, type SeviyeId } from '../seviye.ts';
import { ACIK_DILLER, DIL, type Dil, type YabanciDil } from './ayar.ts';
import ADRESLER from './sozluk/adresler.json' with { type: 'json' };

/** Çevrilmiş blog yazılarının o dildeki adresleri: dil → Türkçe slug → yerel slug */
const BLOG_ADRES = ADRESLER as Partial<Record<YabanciDil, Record<string, string>>>;
export const blogCevrildiMi = (dil: YabanciDil, slug: string) => !!BLOG_ADRES[dil]?.[slug];
export const cevrilenBloglar = (dil: YabanciDil) => Object.keys(BLOG_ADRES[dil] ?? {});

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
  /** Numaralı bulmaca (paylaşılabilir, dizine eklenmez) */
  | { tur: 'bulmaca'; no: number }
  /** Türkçe sayfanın her dilde aynısı (arkadaşla oyna, kazık, sıralama …); alt: alt adres (oda kodu, rumuz) */
  | { tur: 'ek'; id: EkId; alt?: string }
  /** Seviye seviye yazdırılabilir PDF sayfası; slug Türkçe adresteki (kolay-sudoku-pdf …) */
  | { tur: 'pdf'; slug: string }
  /** Blog yazısı; slug Türkçe adresteki. O dilde yalnız çevrildiyse vardır (lib/dil/sozluk/adresler.json) */
  | { tur: 'blog'; slug: string };

/** PDF sayfalarının adresleri (yazdır sayfasının altında: /en/printable-sudoku/easy-sudoku-pdf) */
const PDF: Record<YabanciDil, Record<string, string>> = {
  en: { 'kolay-sudoku-pdf': 'easy-sudoku-pdf', 'orta-sudoku-pdf': 'medium-sudoku-pdf', 'zor-sudoku-pdf': 'hard-sudoku-pdf', 'uzman-sudoku-pdf': 'expert-sudoku-pdf', 'cok-zor-sudoku-pdf': 'very-hard-sudoku-pdf' },
  es: { 'kolay-sudoku-pdf': 'sudoku-facil-pdf', 'orta-sudoku-pdf': 'sudoku-medio-pdf', 'zor-sudoku-pdf': 'sudoku-dificil-pdf', 'uzman-sudoku-pdf': 'sudoku-experto-pdf', 'cok-zor-sudoku-pdf': 'sudoku-muy-dificil-pdf' },
  pt: { 'kolay-sudoku-pdf': 'sudoku-facil-pdf', 'orta-sudoku-pdf': 'sudoku-medio-pdf', 'zor-sudoku-pdf': 'sudoku-dificil-pdf', 'uzman-sudoku-pdf': 'sudoku-especialista-pdf', 'cok-zor-sudoku-pdf': 'sudoku-muito-dificil-pdf' },
  it: { 'kolay-sudoku-pdf': 'sudoku-facile-pdf', 'orta-sudoku-pdf': 'sudoku-medio-pdf', 'zor-sudoku-pdf': 'sudoku-difficile-pdf', 'uzman-sudoku-pdf': 'sudoku-esperto-pdf', 'cok-zor-sudoku-pdf': 'sudoku-molto-difficile-pdf' },
  de: { 'kolay-sudoku-pdf': 'sudoku-leicht-pdf', 'orta-sudoku-pdf': 'sudoku-mittel-pdf', 'zor-sudoku-pdf': 'sudoku-schwer-pdf', 'uzman-sudoku-pdf': 'sudoku-experte-pdf', 'cok-zor-sudoku-pdf': 'sudoku-sehr-schwer-pdf' },
  fr: { 'kolay-sudoku-pdf': 'sudoku-facile-pdf', 'orta-sudoku-pdf': 'sudoku-moyen-pdf', 'zor-sudoku-pdf': 'sudoku-difficile-pdf', 'uzman-sudoku-pdf': 'sudoku-expert-pdf', 'cok-zor-sudoku-pdf': 'sudoku-tres-difficile-pdf' },
};
export const PDF_SLUGLARI = Object.keys(PDF.en);

/** Her dilde Türkçesiyle aynı çizilen ek sayfalar ve Türkçe adresleri */
export const EK_TR = {
  arkadas: '/arkadasinla-sudoku-oyna', kazik: '/kazik-sudoku-oyna', siralama: '/sudoku-siralamasi', puanlama: '/puanlama',
  cozucu: '/sudoku-cozucu', ornekler: '/sudoku-ornekleri', seviyeler: '/sudoku-seviyeleri', kitap: '/sudoku-kitabi',
  hakkimizda: '/hakkimizda', iletisim: '/iletisim', kosullar: '/kullanim-kosullari', blog: '/sudoku-blog',
  giris: '/giris', profil: '/profil', arkadaslar: '/arkadaslar', sifre: '/sifre-yenile', oyuncu: '/oyuncu',
  okul: '/okul-oncesi-sudoku', sinif1: '/1-sinif-sudoku', sinif2: '/2-sinif-sudoku', sinif3: '/3-sinif-sudoku',
  ekle: '/sitene-sudoku-ekle',
} as const;
export type EkId = keyof typeof EK_TR;
/** Arama motoruna verilmeyen (hesaba bağlı) ek sayfalar */
const EK_DIZINSIZ: EkId[] = ['giris', 'profil', 'arkadaslar', 'sifre', 'oyuncu'];
/** Alt adresi olan ek sayfalar (oda kodu, rumuz) */
const EK_ALTLI: EkId[] = ['arkadas', 'oyuncu'];

const EK: Record<YabanciDil, Record<EkId, string>> = {
  en: { arkadas: 'play-sudoku-with-friends', kazik: 'killer-sudoku', siralama: 'sudoku-leaderboard', puanlama: 'sudoku-scoring', cozucu: 'sudoku-solver', ornekler: 'sudoku-examples', seviyeler: 'sudoku-levels', kitap: 'sudoku-book', hakkimizda: 'about', iletisim: 'contact', kosullar: 'terms', giris: 'login', profil: 'profile', arkadaslar: 'friends', sifre: 'reset-password', oyuncu: 'player', blog: 'sudoku-blog', okul: 'preschool-sudoku', sinif1: '1st-grade-sudoku', sinif2: '2nd-grade-sudoku', sinif3: '3rd-grade-sudoku', ekle: 'sudoku-widget' },
  es: { arkadas: 'jugar-sudoku-con-amigos', kazik: 'sudoku-killer', siralama: 'clasificacion-sudoku', puanlama: 'puntuacion-sudoku', cozucu: 'resolver-sudoku', ornekler: 'ejemplos-de-sudoku', seviyeler: 'niveles-de-sudoku', kitap: 'libro-de-sudoku', hakkimizda: 'sobre-nosotros', iletisim: 'contacto', kosullar: 'terminos', giris: 'iniciar-sesion', profil: 'perfil', arkadaslar: 'amigos', sifre: 'restablecer-contrasena', oyuncu: 'jugador', blog: 'blog-de-sudoku', okul: 'sudoku-infantil', sinif1: 'sudoku-primero-de-primaria', sinif2: 'sudoku-segundo-de-primaria', sinif3: 'sudoku-tercero-de-primaria', ekle: 'sudoku-para-tu-web' },
  pt: { arkadas: 'jogar-sudoku-com-amigos', kazik: 'sudoku-killer', siralama: 'ranking-sudoku', puanlama: 'pontuacao-sudoku', cozucu: 'resolver-sudoku', ornekler: 'exemplos-de-sudoku', seviyeler: 'niveis-de-sudoku', kitap: 'livro-de-sudoku', hakkimizda: 'sobre-nos', iletisim: 'contato', kosullar: 'termos', giris: 'entrar', profil: 'perfil', arkadaslar: 'amigos', sifre: 'redefinir-senha', oyuncu: 'jogador', blog: 'blog-de-sudoku', okul: 'sudoku-educacao-infantil', sinif1: 'sudoku-1-ano', sinif2: 'sudoku-2-ano', sinif3: 'sudoku-3-ano', ekle: 'sudoku-para-seu-site' },
  it: { arkadas: 'giocare-a-sudoku-con-amici', kazik: 'killer-sudoku', siralama: 'classifica-sudoku', puanlama: 'punteggio-sudoku', cozucu: 'risolutore-sudoku', ornekler: 'esempi-di-sudoku', seviyeler: 'livelli-sudoku', kitap: 'libro-di-sudoku', hakkimizda: 'chi-siamo', iletisim: 'contatti', kosullar: 'termini', giris: 'accedi', profil: 'profilo', arkadaslar: 'amici', sifre: 'reimposta-password', oyuncu: 'giocatore', blog: 'blog-sudoku', okul: 'sudoku-scuola-dell-infanzia', sinif1: 'sudoku-prima-elementare', sinif2: 'sudoku-seconda-elementare', sinif3: 'sudoku-terza-elementare', ekle: 'sudoku-per-il-tuo-sito' },
  de: { arkadas: 'sudoku-mit-freunden-spielen', kazik: 'killer-sudoku', siralama: 'sudoku-rangliste', puanlama: 'sudoku-punkte', cozucu: 'sudoku-loeser', ornekler: 'sudoku-beispiele', seviyeler: 'sudoku-schwierigkeitsgrade', kitap: 'sudoku-buch', hakkimizda: 'ueber-uns', iletisim: 'kontakt', kosullar: 'nutzungsbedingungen', giris: 'anmelden', profil: 'profil', arkadaslar: 'freunde', sifre: 'passwort-zuruecksetzen', oyuncu: 'spieler', blog: 'sudoku-blog', okul: 'sudoku-vorschule', sinif1: 'sudoku-1-klasse', sinif2: 'sudoku-2-klasse', sinif3: 'sudoku-3-klasse', ekle: 'sudoku-fuer-deine-webseite' },
  fr: { arkadas: 'jouer-au-sudoku-entre-amis', kazik: 'killer-sudoku', siralama: 'classement-sudoku', puanlama: 'score-sudoku', cozucu: 'solveur-sudoku', ornekler: 'exemples-de-sudoku', seviyeler: 'niveaux-de-sudoku', kitap: 'livre-de-sudoku', hakkimizda: 'a-propos', iletisim: 'contact', kosullar: 'conditions-utilisation', giris: 'connexion', profil: 'profil', arkadaslar: 'amis', sifre: 'reinitialiser-mot-de-passe', oyuncu: 'joueur', blog: 'blog-sudoku', okul: 'sudoku-maternelle', sinif1: 'sudoku-cp', sinif2: 'sudoku-ce1', sinif3: 'sudoku-ce2', ekle: 'sudoku-pour-votre-site' },
};

interface YolTablosu {
  seviye: Record<SeviyeId, string>;
  gunluk: string; kurallar: string; ogren: string; yazdir: string; cocuk: string; gizlilik: string; cerezler: string; bulmaca: string;
  /** Yazı kimliği → dil içindeki adres (ogren altında ya da kendi başına) */
  yazi: Record<string, string>;
}

const TABLO: Record<YabanciDil, YolTablosu> = {
  es: {
    seviye: { mini4: 'sudoku-4x4', mini6: 'sudoku-6x6', kolay: 'sudoku-facil', orta: 'sudoku-medio', zor: 'sudoku-dificil', uzman: 'sudoku-experto', usta: 'sudoku-maestro', ekstrem: 'sudoku-extremo' },
    gunluk: 'sudoku-diario', kurallar: 'reglas-del-sudoku', ogren: 'tecnicas-sudoku', yazdir: 'sudoku-para-imprimir', cocuk: 'sudoku-para-ninos',
    gizlilik: 'privacidad', cerezler: 'cookies', bulmaca: 'partida',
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
    gizlilik: 'privacy', cerezler: 'cookies', bulmaca: 'puzzle',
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
    gizlilik: 'privacidade', cerezler: 'cookies', bulmaca: 'jogo',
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
    gizlilik: 'privacy', cerezler: 'cookie', bulmaca: 'partita',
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
    gizlilik: 'datenschutz', cerezler: 'cookies', bulmaca: 'raetsel',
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
    gizlilik: 'confidentialite', cerezler: 'cookies', bulmaca: 'grille',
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
    case 'bulmaca': return `/bulmaca/${s.no}`;
    case 'ek': return EK_TR[s.id] + (s.alt ? `/${s.alt}` : '');
    case 'pdf': return `/yazdirilabilir/${s.slug}`;
    case 'blog': return `/blog/${s.slug}`;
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
    case 'ek': return `${kok}/${EK[dil][s.id]}${s.alt ? `/${s.alt}` : ''}`;
    case 'pdf': return PDF[dil][s.slug] ? `${kok}/${t.yazdir}/${PDF[dil][s.slug]}` : null;
    case 'blog': return BLOG_ADRES[dil]?.[s.slug] ? `${kok}/${EK[dil].blog}/${BLOG_ADRES[dil]![s.slug]}` : null;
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
  for (const tur of ['gunluk', 'kurallar', 'ogren', 'yazdir', 'cocuk', 'gizlilik', 'cerezler'] as const) if (t[tur] === p) return { tur };
  const yazi = Object.entries(t.yazi).find(([, y]) => y === p);
  if (yazi) return { tur: 'yazi', id: yazi[0] };
  if (parcalar.length === 2 && parcalar[0] === t.bulmaca && /^\d{1,7}$/.test(parcalar[1])) return { tur: 'bulmaca', no: Number(parcalar[1]) };
  if (parcalar.length === 2 && parcalar[0] === t.yazdir) {
    const pdf = Object.entries(PDF[dil]).find(([, y]) => y === parcalar[1]);
    if (pdf) return { tur: 'pdf', slug: pdf[0] };
  }
  if (parcalar.length === 2 && parcalar[0] === EK[dil].blog) {
    const b = Object.entries(BLOG_ADRES[dil] ?? {}).find(([, y]) => y === parcalar[1]);
    return b ? { tur: 'blog', slug: b[0] } : null;
  }
  const ek = (Object.keys(EK_TR) as EkId[]).find((id) => EK[dil][id] === parcalar[0]);
  if (ek) {
    if (parcalar.length === 1) return ek === 'oyuncu' ? null : { tur: 'ek', id: ek };
    if (EK_ALTLI.includes(ek) && parcalar.length <= 3 && parcalar.slice(1).every((x) => /^[\p{L}\p{N}_.-]{1,40}$/u.test(x))) return { tur: 'ek', id: ek, alt: parcalar.slice(1).join('/') };
  }
  return null;
}

/** Türkçe adres → sayfa (bağlantıları ve dil seçiciyi yerelleştirmek için). Karşılığı olmayan sayfa için null. */
export function trSayfaBul(yolAdi: string): Sayfa | null {
  const p = yolAdi.replace(/\/+$/, '') || '/';
  if (p === '/') return { tur: 'ana' };
  const sv = SEVIYE_SIRASI.find((x) => oynaYolu(x) === p);
  if (sv) return { tur: 'seviye', seviye: sv };
  const sabit: Record<string, Sayfa> = { '/gunluk-sudoku-oyna': { tur: 'gunluk' }, '/sudoku-kurallari': { tur: 'kurallar' }, '/sudoku-taktikleri': { tur: 'ogren' }, '/yazdirilabilir-sudoku': { tur: 'yazdir' }, '/sudoku-taktikleri/cocuklar-icin-sudoku': { tur: 'cocuk' }, '/gizlilik': { tur: 'gizlilik' }, '/cerezler': { tur: 'cerezler' } };
  if (sabit[p]) return sabit[p];
  let m = p.match(/^\/bulmaca\/(\d{1,7})$/);
  if (m) return { tur: 'bulmaca', no: Number(m[1]) };
  m = p.match(/^\/yazdirilabilir\/([a-z0-9-]+)$/);
  if (m && PDF_SLUGLARI.includes(m[1])) return { tur: 'pdf', slug: m[1] };
  m = p.match(/^\/blog\/([a-z0-9-]+)$/);
  if (m) return { tur: 'blog', slug: m[1] };
  m = p.match(/^\/sudoku-taktikleri\/([a-z0-9-]+)$/);
  if (m) return { tur: 'yazi', id: m[1] };
  for (const id of Object.keys(EK_TR) as EkId[]) {
    if (p === EK_TR[id]) return id === 'oyuncu' ? null : { tur: 'ek', id };
    if (EK_ALTLI.includes(id) && p.startsWith(EK_TR[id] + '/')) return { tur: 'ek', id, alt: p.slice(EK_TR[id].length + 1) };
  }
  return null;
}

/** Yabancı dilde, Türkçe sayfanın aynısı çizilen sayfa mı (proxy bunları Türkçe rotaya yönlendirir) */
export const ortakMi = (s: Sayfa) => s.tur === 'ana' || s.tur === 'seviye' || s.tur === 'gunluk' || s.tur === 'yazdir' || s.tur === 'bulmaca' || s.tur === 'ek' || s.tur === 'pdf' || s.tur === 'blog';

/** Türkçe bağlantıyı dile çevirir (sorgu ve # korunur); o dilde karşılığı yoksa Türkçe adres kalır */
export function yerelAdres(dil: Dil, href: string): string {
  if (dil === 'tr' || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/api/')) return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  const s = trSayfaBul(m[1]);
  // Yazının o dilde karşılığı yoksa (ör. sudoku-cozme-yontemleri) o dilin teknikler sayfasına gider
  const y = s ? (yolu(dil, s) ?? (s.tur === 'yazi' ? yolu(dil, { tur: 'ogren' }) : null)) : null;
  return y ? y + m[2] : href;
}

/** Yabancı dildeki adresin Türkçe karşılığı (aktif menü, oda sayfası tanıma); karşılığı yoksa adres olduğu gibi kalır */
export function trKarsiligi(yolAdi: string): string {
  const p = yolAdi.split('/').filter(Boolean);
  if (!p.length || !(ACIK_DILLER as readonly string[]).includes(p[0])) return yolAdi;
  const s = sayfaBul(p[0] as YabanciDil, p.slice(1));
  return (s && yolu('tr', s)) ?? yolAdi;
}

/** Dizine eklenen sayfalar (site haritası ve statik üretim) */
export function dilSayfalari(dil: YabanciDil, yazilar: string[]): Sayfa[] {
  return [
    { tur: 'ana' },
    ...SEVIYE_SIRASI.map((seviye): Sayfa => ({ tur: 'seviye', seviye })),
    { tur: 'gunluk' }, { tur: 'kurallar' }, { tur: 'ogren' }, { tur: 'yazdir' }, { tur: 'cocuk' },
    ...yazilar.filter((id) => TABLO[dil].yazi[id]).map((id): Sayfa => ({ tur: 'yazi', id })),
    { tur: 'gizlilik' }, { tur: 'cerezler' },
    ...PDF_SLUGLARI.map((slug): Sayfa => ({ tur: 'pdf', slug })),
    ...cevrilenBloglar(dil).map((slug): Sayfa => ({ tur: 'blog', slug })),
    ...(Object.keys(EK_TR) as EkId[]).filter((id) => !EK_DIZINSIZ.includes(id)).map((id): Sayfa => ({ tur: 'ek', id })),
  ];
}

/** Bu yazı kimliği yabancı dillerde var mı (Türkçe yazılardaki hreflang için) */
export const yaziCevrildiMi = (id: string) => ACIK_DILLER.some((d) => !!TABLO[d].yazi[id]);

/**
 * hreflang: sayfanın açık olan bütün dillerdeki karşılıkları.
 * Next.js metadata.alternates.languages biçiminde. Yalnız Türkçe varsa boş döner.
 */
export function dilAlternatifleri(s: Sayfa, yazilar?: Partial<Record<Dil, string[]>>): Record<string, string> {
  if (s.tur === 'bulmaca' || (s.tur === 'ek' && (s.alt || EK_DIZINSIZ.includes(s.id))) || !ACIK_DILLER.length) return {};
  const sonuc: Record<string, string> = { [DIL.tr.hreflang]: trYolu(s) };
  for (const d of ACIK_DILLER) {
    if (s.tur === 'yazi' && yazilar?.[d] && !yazilar[d]!.includes(s.id)) continue;
    const y = yolu(d, s);
    if (y) sonuc[DIL[d].hreflang] = y;
  }
  if (Object.keys(sonuc).length < 2) return {};
  // Varsayılan: İngilizce
  sonuc['x-default'] = (ACIK_DILLER.includes('en') ? yolu('en', s) : null) ?? trYolu(s);
  return sonuc;
}
