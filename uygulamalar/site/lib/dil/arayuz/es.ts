/** Arayüz metinleri: İspanyolca */
import type { Arayuz } from './tr.ts';

export const ES: Arayuz = {
  genel: {
    icerigeGec: 'Ir al contenido', anaSayfa: 'Inicio', logoEtiket: 'MaviSudoku, inicio', anaMenu: 'Menú principal', mobilMenu: 'Menú móvil',
    menuyuAc: 'Abrir menú', konum: 'Estás aquí', yukleniyor: 'Cargando…', yasal: 'Legal', hakSakli: 'Todos los derechos reservados.',
    instagram: (h) => `Instagram de MaviSudoku (@${h})`, oyna: 'Jugar ›', dilSec: 'Idioma',
  },
  seviye: {
    mini4: { ad: 'Mini 4×4', teknik: 'Barrido', sure: 'Niños', aciklama: 'Solo del 1 al 4. Para niños y para quien juega por primera vez.' },
    mini6: { ad: 'Mini 6×6', teknik: 'Barrido, candidato único', sure: 'Niños', aciklama: 'Números del 1 al 6. El paso siguiente al 4×4.' },
    kolay: { ad: 'Fácil', teknik: 'Barrido, candidato único', sure: '~6 min', aciklama: 'Para principiantes. Se resuelve sin anotar.' },
    orta: { ad: 'Medio', teknik: 'Único oculto', sure: '~10 min', aciklama: 'Únicos ocultos y alguna anotación.' },
    zor: { ad: 'Difícil', teknik: 'Marcado, pareja desnuda', sure: '~15 min', aciklama: 'Hace falta marcar candidatos y parejas.' },
    uzman: { ad: 'Experto', teknik: 'Parejas y tríos ocultos', sure: '~22 min', aciklama: 'Para jugadores con experiencia.' },
    usta: { ad: 'Maestro', teknik: 'X-Wing, XY-Wing', sure: '~30 min', aciklama: 'Requiere técnicas avanzadas.' },
    ekstrem: { ad: 'Extremo', teknik: 'Cadenas y más', sure: '40 min +', aciklama: 'Los más difíciles, donde las técnicas no bastan.' },
  },
  oyun: {
    hata: 'Errores', puan: 'Puntos', sure: 'Tiempo', seviye: 'Nivel', devamEt: 'Continuar', duraklat: 'Pausa', duraklatildi: 'En pausa',
    cikBaslik: '¿Salir de la partida?', cikMetin: 'Si sales, quedarás último en la clasificación y los demás seguirán jugando.',
    oynamayaDevam: 'Seguir jugando', evetCik: 'Sí, salir', oyundanCik: 'Salir de la partida',
    hakBitti: 'Te quedaste sin errores', hakBittiMetin: (n) => `Has cometido ${n} errores. Puedes ver un anuncio corto para ganar 1 oportunidad más o empezar el sudoku de nuevo.`,
    reklamAciliyor: 'Abriendo anuncio…', reklamIzle: 'Ver anuncio, +1', bastanBasla: 'Empezar de nuevo',
    yeniOyun: 'Nueva partida', geriAl: 'Deshacer', sil: 'Borrar', not: 'Notas', ipucu: 'Pista', acik: 'SÍ', kapali: 'NO',
    devam: 'Siguiente', yerlestir: (r) => `Poner ${r}`, kapat: 'Cerrar', kalan: 'Quedan',
    klavye: (n) => `Teclado: 1–${n} números, flechas para moverte, N notas, H pista, ⌫ borrar, Ctrl+Z deshacer. Tu progreso se guarda en este dispositivo.`,
    cozdun: '¡Resuelto!', sira: (s, t) => [`${s}.º`, ` puesto · ${t} jugadores · `] as const,
    hataIpucu: (h, i) => `${h} errores · ${i} pistas`, enIyi: (s) => ` · Tu mejor tiempo ${s}`,
    yeniBulmaca: 'Nuevo sudoku', odaSiralamasi: 'Clasificación de la sala',
    hucre: (r, c) => `fila ${r}, columna ${c}`, bos: 'vacía', notlar: 'notas', yanlis: 'incorrecto', tusNot: 'nota',
    bulmacaBasligi: (no) => `Sudoku n.º ${no}`,
  },
  ipucu: {
    sonBos: 'Última celda vacía', tekAday: 'Candidato único', gizliTekli: 'Único oculto', ipucu: 'Pista',
    birimAdi: ['esta fila', 'esta columna', 'esta caja'], birimYonelme: ['esta fila', 'esta columna', 'esta caja'],
    son1: (b) => `Veamos **${b}**`,
    son2: (v) => `Solo queda una celda vacía y el **${v}** es el único número que puede ir en ella`,
    tek1: 'Miremos la **fila, la columna y la caja** de esta celda',
    tek2: (x, v) => `Ya están ${x}. El **único número posible aquí es el ${v}**`,
    gizli1: (y, v) => `Miremos ${y}: ¿dónde puede ir el **${v}**?`,
    gizli2: (v) => `Las demás celdas vacías ya tienen un ${v} en su fila, columna o caja. **El ${v} solo puede ir aquí**`,
    ac: (v) => `Aquí hace falta una técnica avanzada. Te descubrimos esta celda: **${v}**`,
  },
  canli: { seri: 'Racha', gun: (n) => `${n} ${n === 1 ? 'día' : 'días'}`, puan: 'Puntos', enIyi: 'Mejor', sonYedi: 'Últimos siete días' },
  siralama: {
    donem: { gun: 'Hoy', hafta: 'Esta semana', tum: 'Histórico' }, donemEtiket: 'Periodo', sen: ' (tú)',
    bulmaca: (n) => `${n} sudokus`, kimseYok: 'Hoy nadie lo ha resuelto todavía. Sé el primero.', sonucYok: 'Aún no hay resultados.',
    oyuncu: (n) => `${n} jugadores`, girisYap: 'Entrar', kaydol: 'Registro', ucretsizKaydol: 'Regístrate gratis', profil: (r) => `Perfil: ${r}`,
  },
  cerez: {
    baslik: 'Cookies. ', metin: 'Usamos las cookies necesarias para que la web funcione. Si lo permites, mostraremos anuncios según tus intereses. ',
    politika: 'Política de cookies', gerekli: 'Solo necesarias', tumu: 'Aceptar todas', tercihler: 'Preferencias de cookies',
  },
  sss: { baslik: 'Preguntas frecuentes.', alt: 'Lo esencial para empezar a jugar y resolver mejor.', diger: (n) => `Más preguntas (${n})`, dahaAz: 'Mostrar menos', iletisim: 'Contacto', nasil: 'Cómo jugar al sudoku' },
  pdf: {
    seviye: 'Nivel', boyut: 'Tamaño', buyuk: 'Grande 9×9', adet: 'Número de sudokus', indir: 'Descargar PDF', baska: 'Otros sudokus',
    basladi: 'Descarga iniciada.', a4: 'Preparado para papel A4. Las soluciones están en la última página.',
  },
  reklam: { alan: 'Espacio publicitario', etiket: 'Publicidad' },
  menu: { gunluk: 'Diario', kurallar: 'Reglas', ogren: 'Técnicas', yazdir: 'Imprimir', cocuk: 'Niños' },
  alt: {
    not: 'El sudoku es un pasatiempo de lógica: colocas los números del 1 al 9 en una cuadrícula de 9×9 sin repetirlos en ninguna fila, columna ni caja. En MaviSudoku cada sudoku tiene una única solución, todos son gratis y no hace falta registrarse.',
    oyna: 'Jugar', ogren: 'Aprender', yazdir: 'Imprimir', diller: 'Idiomas', gunluk: 'Sudoku diario', nasil: 'Cómo jugar al sudoku', kurallar: 'Reglas del sudoku',
    teknikler: 'Técnicas de sudoku', ipuclari: 'Trucos para resolver sudoku', pdf: 'Sudoku para imprimir', cocuk: 'Sudoku para niños', gizlilik: 'Privacidad', cerezler: 'Cookies',
    seviyeSudoku: (ad) => `Sudoku ${ad.toLowerCase()}`,
  },
};
