/** İspanyolca içerik paketi (İspanya ve Latin Amerika için tarafsız İspanyolca) */
import type { Icerik } from './tip.ts';
import { ES_YAZILAR } from './es-yazilar.ts';
import { ES_YASAL } from './es-yasal.ts';

export const ES_ICERIK: Icerik = {
  site: {
    baslik: 'Sudoku online gratis: juega al sudoku · MaviSudoku',
    aciklama: 'Juega al sudoku online gratis: un sudoku nuevo cada día, 8 niveles de fácil a extremo, pistas explicadas y modo notas. Sin registro, en el móvil y en el ordenador.',
    anahtar: ['sudoku', 'sudoku online', 'sudoku gratis', 'sudoku online gratis', 'jugar sudoku', 'jugar al sudoku', 'juegos de sudoku', 'sudoku fácil', 'sudoku medio', 'sudoku difícil', 'sudoku experto', 'sudoku muy difícil', 'sudoku extremo', 'sudoku diario', 'sudoku del día', 'sudoku para imprimir', 'sudoku pdf', 'sudoku para niños', 'sudoku 4x4', 'sudoku 6x6', 'reglas del sudoku', 'cómo jugar sudoku', 'cómo resolver un sudoku', 'técnicas de sudoku', 'trucos para resolver sudoku'],
    sonGuncelleme: '18 de diciembre de 2026',
  },

  ana: {
    baslik: 'Sudoku online gratis: jugar al sudoku · MaviSudoku',
    aciklama: 'Juega al sudoku online gratis: 8 niveles de fácil a extremo, un sudoku diario nuevo, pistas explicadas y modo notas. Sin registro ni descargas.',
    h1: 'Sudoku online gratis',
    alt: 'Juega al sudoku sin registro: de fácil a extremo, con un sudoku nuevo cada día.',
    gunlukEtiket: 'Sudoku del día',
    gunlukOyna: 'Juega el sudoku del día',
    bento: {
      etiket: 'Más sudokus', herkesAyni: 'el mismo sudoku para todos', yeniOnce: 'Nuevo en ', yeniSonra: '', hemenCoz: 'Resolver ahora',
      cocukUst: '4×4 y 6×6', cocukBas: 'Sudoku para niños', cocukM: 'Cuadrículas pequeñas para aprender jugando, sin anuncios.', cocukDugme: 'Empezar',
      zorUst: 'Para expertos', zorBas: 'Sudoku difícil', zorM: 'Experto, Maestro y Extremo: sudokus que exigen técnicas avanzadas.', zorBag: 'Probar ›',
      siraUst: 'Clasificación',
      ogrenUst: 'Aprende', ogrenBas: 'Técnicas de sudoku', ornekBas: 'Candidato único', ornekM: 'Si a una caja le falta un solo número, su casilla está clara.', tumYontemler: 'Todas las técnicas ›',
      yazdirUst: 'Imprimir', yazdirBas: 'Sudoku en PDF', yazdirM: 'Con soluciones, en A4. Para niños, 4×4 y 6×6.', yazdirDugme: 'Crear PDF',
    },
    nasilUst: 'Para principiantes',
    nasilBaslik: 'Cómo jugar al sudoku',
    nasilMetin: 'Solo hay una regla: en la cuadrícula de 9×9, cada fila, cada columna y cada caja de 3×3 contiene los números del 1 al 9 una sola vez. No hace falta saber matemáticas ni adivinar; solo lógica.',
    kurallar: [
      { b: 'Cada fila', m: 'Los números del 1 al 9 aparecen una vez en cada fila horizontal.' },
      { b: 'Cada columna', m: 'Un mismo número no puede repetirse en una columna vertical.' },
      { b: 'Cada caja de 3×3', m: 'En cada una de las nueve cajas de borde grueso, del 1 al 9 una vez.' },
    ],
    kurallarBag: 'Reglas del sudoku',
    ornekBag: 'Ejemplo resuelto paso a paso',
    siraBaslik: 'Los mejores de hoy',
    siraMetin: 'Quienes resolvieron el sudoku del día con más puntos. La puntuación depende del nivel, del tiempo y del número de errores y pistas.',
    senDe: 'Resuélvelo tú también',
    nedirBaslik: '¿Qué es el sudoku?',
    nedir: [
      'El sudoku es un pasatiempo de lógica en el que colocas números en una cuadrícula de 9×9 siguiendo una regla sencilla. Su nombre es japonés y viene a significar “cada número, una sola vez”.',
      'Cada sudoku de MaviSudoku se genera con nuestro propio motor, tiene una única solución y se resuelve sin adivinar. Mientras juegas puedes anotar candidatos, pedir una pista que te explica qué técnica usar y, si prefieres el papel, [descargar sudokus para imprimir](yazdir). Para los más pequeños hay [sudoku 4×4](seviye:mini4) y [sudoku 6×6](seviye:mini6).',
    ],
    yazilar: [
      { hedef: 'yazi:sudoku-nasil-oynanir', b: 'Cómo jugar al sudoku', m: 'Reglas y un ejemplo paso a paso' },
      { hedef: 'ogren', b: 'Técnicas de sudoku', m: 'Candidato único, único oculto, X-Wing' },
      { hedef: 'yazi:sudoku-ipuclari', b: 'Trucos para resolver sudoku', m: '10 consejos para ir más rápido' },
      { hedef: 'cocuk', b: 'Sudoku para niños', m: 'Qué cuadrícula elegir según la edad' },
    ],
    tumYazilar: 'Todas las técnicas',
    sss: [
      { s: '¿Qué es el sudoku?', c: 'El sudoku es un pasatiempo de lógica que consiste en colocar los números del 1 al 9 en una cuadrícula de 9×9 de forma que cada fila, cada columna y cada caja de 3×3 los contenga una sola vez. No requiere matemáticas: los números son solo símbolos. Su nombre es japonés.' },
      { s: '¿MaviSudoku es gratis?', c: 'Sí. Todos los sudokus, los ocho niveles, el sudoku del día y los PDF para imprimir son gratis. Puedes jugar sin registrarte; tu progreso y tus mejores tiempos se guardan en este dispositivo.' },
      { s: '¿Cómo se juega al sudoku?', c: 'En la cuadrícula de 9×9, cada fila, cada columna y cada caja de 3×3 debe contener los números del 1 al 9 una sola vez. A partir de los números que ya están puestos, rellenas las casillas vacías con lógica; nunca hace falta adivinar.' },
      { s: '¿Cómo se resuelve un sudoku?', c: 'Primero recorres filas, columnas y cajas buscando el único sitio posible para un número. Cuando eso no basta, anotas los candidatos de cada casilla y los vas descartando. En los sudokus difíciles se usan técnicas como los candidatos bloqueados, las parejas desnudas o el X-Wing; ninguna exige adivinar.' },
      { s: '¿Qué niveles hay?', c: 'Para niños y principiantes hay Mini 4×4 y Mini 6×6; después vienen Fácil, Medio, Difícil, Experto, Maestro y Extremo: ocho niveles en total. Cada sudoku tiene una única solución.' },
      { s: '¿Qué es el sudoku del día?', c: 'Cada día todo el mundo resuelve el mismo sudoku. Cambia a medianoche (hora de España): al principio de la semana es más fácil y el fin de semana más difícil. Cuantos más días seguidos lo resuelvas, más larga será tu racha.' },
      { s: '¿Se puede jugar al sudoku en el móvil?', c: 'Sí. MaviSudoku funciona en el navegador del móvil, la tableta y el ordenador, sin descargar ninguna aplicación. Escribes los números con las teclas de abajo o, en el ordenador, con el teclado. Si dejas un sudoku a medias, continúa donde lo dejaste.' },
      { s: '¿El sudoku es bueno para el cerebro?', c: 'El sudoku exige concentrarse, avanzar paso a paso con lógica y tener paciencia, por eso mucha gente lo resuelve como ejercicio mental diario. Aun así, es un juego para divertirse y no sustituye ningún tratamiento ni consejo médico.' },
      { s: '¿Puedo imprimir los sudokus?', c: 'Sí. Puedes descargar gratis en PDF sudokus de 9×9 de nivel fácil, medio, difícil, experto y maestro, y para niños sudokus de 4×4, 6×6 y 9×9 con casillas grandes, todos con sus soluciones.' },
      { s: '¿Hace falta registrarse?', c: 'No. Puedes jugar todos los niveles sin cuenta. Para aparecer en la clasificación se te asigna un apodo aleatorio; no pedimos tu nombre ni tu correo.' },
    ],
    sonBaslik: '¿Otro sudoku?',
    sonDugme: 'Sudoku del día',
    sonBag: 'Jugar un sudoku medio',
  },

  seviye: {
    mini4: {
      baslik: 'Sudoku 4x4 para niños: mini sudoku online gratis',
      aciklama: 'Sudoku 4x4 para niños y para quien juega por primera vez: solo números del 1 al 4 y partidas de pocos minutos. Gratis, sin registro y sin anuncios.',
      h1: 'Sudoku 4×4 (mini sudoku para niños)',
      paragraflar: [
        'El sudoku 4×4 es el mejor comienzo para los niños que prueban el sudoku por primera vez. En la cuadrícula solo hay los números 1, 2, 3 y 4; cada fila, cada columna y cada caja de 2×2 los contiene una vez. Una partida suele durar unos minutos.',
        'Los niños de infantil y de primer curso de primaria aprenden la regla en el primer sudoku. Cuando el 4×4 les resulte fácil, pueden pasar al [sudoku 6×6](seviye:mini6). En los niveles mini no hay prisa: el niño puede pensar con calma.',
      ],
      baglantilar: [['Sudoku para niños', 'cocuk', 'Guía por edades'], ['Cómo jugar al sudoku', 'yazi:sudoku-nasil-oynanir', 'Paso a paso'], ['Sudoku 4×4 para imprimir', 'yazdir', 'Con soluciones, A4']],
      ek: [
        { baslik: '¿Para quién es el sudoku 4×4?', paragraflar: ['Es ideal para niños de 5 a 7 años. Como la cuadrícula es pequeña, el niño ve todo el tablero a la vez y entiende la regla enseguida.', 'También es la forma más rápida de explicar el sudoku a un adulto que nunca ha jugado.'] },
        { baslik: 'Sudoku 4×4 paso a paso con tu hijo', numarali: true, liste: ['Decid juntos la regla: en cada fila, en cada columna y en cada caja pequeña están el 1, el 2, el 3 y el 4 una sola vez.', 'Buscad una fila con tres números. Contad cuál falta y escribidlo.', 'Haced lo mismo con las columnas y las cajas. Muchos sudokus 4×4 se terminan solo así.', 'Si os atascáis, elegid un número y preguntad: “¿este número ya está en esta fila?”.'] },
        { baslik: 'Preguntas frecuentes sobre el sudoku 4×4', liste: ['¿Para qué edad es? Normalmente para niños de 5 a 7 años; cualquier niño que reconozca los números puede probarlo.', '¿Qué pasa si se equivoca? En los niveles mini hay 5 errores y 5 pistas, así que puede probar y aprender sin agobios.', '¿Qué viene después? Cuando resuelva el 4×4 con facilidad, pasad al sudoku 6×6.'] },
      ],
    },
    mini6: {
      baslik: 'Sudoku 6x6 para niños: juega online gratis',
      aciklama: 'Sudoku 6x6 con números del 1 al 6 y cajas de 2×3: el paso siguiente al 4×4 para niños. Juega online gratis, sin registro y sin anuncios.',
      h1: 'Sudoku 6×6 para niños',
      paragraflar: [
        'En el sudoku 6×6 se usan los números del 1 al 6 y las cajas son de 2×3. Es el paso siguiente para los niños que ya resuelven el 4×4 sin problema, ideal para segundo y tercero de primaria.',
        'Las reglas son las mismas que en el sudoku de 9×9, así que es la forma más sencilla de aprender a recorrer filas y columnas antes de pasar al [sudoku fácil](seviye:kolay).',
      ],
      baglantilar: [['Sudoku para niños', 'cocuk', 'Guía por edades'], ['Candidato único', 'yazi:tek-aday', 'Paso a paso'], ['Sudoku 6×6 para imprimir', 'yazdir', 'Con soluciones, A4']],
      ek: [
        { baslik: '¿Para quién es el sudoku 6×6?', paragraflar: ['Para niños de unos 7 a 9 años que ya dominan el 4×4. Cada caja tiene dos filas y tres columnas; esa pequeña diferencia ayuda a pensar por separado en filas, columnas y cajas.'] },
        { baslik: 'Cómo resolver un sudoku 6×6', numarali: true, liste: ['Busca filas, columnas o cajas con cinco números y escribe el que falta.', 'Elige un número, por ejemplo el 1, y mira dónde está ya. Si en una caja solo queda un sitio posible para el 1, ponlo ahí.', 'Repite lo mismo con cada número del 2 al 6.', 'Después de cada número nuevo, vuelve a mirar su fila, su columna y su caja: puede que otra casilla se haya vuelto fácil.'] },
      ],
    },
    kolay: {
      baslik: 'Sudoku fácil online gratis para principiantes',
      aciklama: 'Sudoku fácil para principiantes: un sudoku nuevo cada día, pistas explicadas y modo notas. Juega online gratis y sin registro.',
      h1: 'Sudoku fácil',
      paragraflar: [
        'Los sudokus fáciles están pensados para principiantes: traen muchos números ya puestos y cada paso se encuentra recorriendo filas y columnas o buscando el candidato único. Se resuelven sin anotar, en pocos minutos.',
        'Si estás aprendiendo, lee primero [cómo jugar al sudoku](yazi:sudoku-nasil-oynanir). Cuando el nivel fácil te resulte cómodo, pasa al [sudoku medio](seviye:orta), donde aparece el único oculto.',
      ],
      baglantilar: [['Cómo jugar al sudoku', 'yazi:sudoku-nasil-oynanir', 'Paso a paso'], ['Candidato único', 'yazi:tek-aday', 'Paso a paso'], ['Sudoku fácil para imprimir', 'yazdir', 'Con soluciones, A4']],
      ek: [
        { baslik: '¿Para quién es el sudoku fácil?', paragraflar: ['Para quien juega por primera vez en una cuadrícula de 9×9, para quien vuelve al sudoku después de mucho tiempo y para quien busca una pausa corta. Los niños que ya resuelven los mini 4×4 y 6×6 también pueden dar el salto al nivel fácil.', 'En este nivel nunca hace falta adivinar. Cada sudoku tiene una única solución y cada número se encuentra con lógica.'] },
        { baslik: 'Cómo resolver un sudoku fácil paso a paso', numarali: true, liste: ['Empieza por la fila, columna o caja más llena: con pocas casillas vacías la respuesta aparece antes.', 'Elige un número, por ejemplo el 1, y recorre el tablero. Mira en qué filas y columnas ya está; si en una caja solo queda una casilla posible, colócalo.', 'Repite el recorrido con cada número del 2 al 9. La mayoría de los sudokus fáciles se terminan solo con esto.', 'Si te atascas, céntrate en una casilla vacía: ¿qué números hay en su fila, su columna y su caja? Si solo queda uno posible, esa es la respuesta.', 'Cada número nuevo abre el camino a otros: vuelve a mirar su fila, su columna y su caja.'] },
        { baslik: 'Tiempo, errores y puntos', paragraflar: ['En MaviSudoku el tiempo objetivo de un sudoku fácil es de 6 minutos. Si terminas por debajo, ganas más puntos; pero sin prisas, porque cada error y cada pista restan un poco. En el nivel fácil tienes 3 errores y 3 pistas.', 'Cuando termines los sudokus fáciles en menos de 6 minutos y sin errores, es hora de pasar al nivel medio.'] },
      ],
    },
    orta: {
      baslik: 'Sudoku medio online gratis',
      aciklama: 'Sudoku de dificultad media: requiere únicos ocultos y alguna anotación. Juega online gratis y compara tu tiempo en la clasificación.',
      h1: 'Sudoku medio',
      paragraflar: [
        'En el nivel medio hay menos números de partida y ya no basta con mirar una casilla: muchas veces la jugada clave es un único oculto, es decir, un número que solo cabe en un sitio dentro de una caja, fila o columna.',
        'Usa las notas para apuntar candidatos cuando dudes entre dos números. Si este nivel te resulta fácil, prueba el [sudoku difícil](seviye:zor).',
      ],
      baglantilar: [['Único oculto', 'yazi:gizli-tekli', 'Paso a paso'], ['Trucos para resolver sudoku', 'yazi:sudoku-ipuclari', '10 consejos'], ['Sudoku medio para imprimir', 'yazdir', 'Con soluciones, A4']],
      ek: [
        { baslik: 'Cómo avanzar en un sudoku medio', numarali: true, liste: ['Recorre los números del 1 al 9 caja por caja: ¿dónde puede ir cada uno?', 'Cuando un número solo tenga un sitio posible en una caja, fila o columna, escríbelo aunque esa casilla tenga otros candidatos.', 'Anota los candidatos de las casillas con dos o tres opciones y actualízalos después de cada número nuevo.'] },
      ],
    },
    zor: {
      baslik: 'Sudoku difícil online gratis',
      aciklama: 'Sudokus difíciles que requieren candidatos bloqueados y parejas desnudas. Juega online gratis y entra entre los más rápidos.',
      h1: 'Sudoku difícil',
      paragraflar: [
        'Un sudoku difícil no se resuelve solo colocando números: hay momentos en los que hay que eliminar candidatos. Las dos técnicas más útiles en este nivel son los candidatos bloqueados y las parejas desnudas.',
        'Mantén tus notas al día; un candidato olvidado puede llevarte por un camino equivocado. Si te atascas, la pista te señala primero dónde mirar y después por qué.',
      ],
      baglantilar: [['Candidatos bloqueados', 'yazi:isaretleme', 'Paso a paso'], ['Parejas desnudas', 'yazi:ciplak-cift', 'Paso a paso'], ['Sudoku difícil para imprimir', 'yazdir', 'Con soluciones, A4']],
      ek: [
        { baslik: '¿Cuándo pasar al nivel difícil?', paragraflar: ['Cuando resuelvas los sudokus de nivel medio sin pistas y te sientas cómodo anotando candidatos. En MaviSudoku un sudoku difícil da aproximadamente 1,5 veces más puntos que uno fácil.'] },
      ],
    },
    uzman: {
      baslik: 'Sudoku experto online gratis',
      aciklama: 'Sudoku de nivel experto: parejas y tríos ocultos para jugadores con experiencia. Sudokus online gratis con una única solución.',
      h1: 'Sudoku experto',
      paragraflar: [
        'El nivel experto es para quien ya domina las parejas desnudas y los candidatos bloqueados. Aquí aparecen los tríos y las parejas ocultas, y las notas ordenadas son imprescindibles.',
        'Cada sudoku tiene una única solución y se puede resolver sin adivinar, aunque a veces cueste encontrar el siguiente paso.',
      ],
      baglantilar: [['Parejas desnudas', 'yazi:ciplak-cift', 'Paso a paso'], ['Técnicas de sudoku', 'ogren', 'Todas las técnicas'], ['Sudoku experto para imprimir', 'yazdir', 'Con soluciones, A4']],
    },
    usta: {
      baslik: 'Sudoku maestro: sudoku muy difícil online',
      aciklama: 'Sudoku muy difícil de nivel maestro: requiere X-Wing, XY-Wing y Swordfish. Gratis online, cada sudoku con una única solución.',
      h1: 'Sudoku maestro (muy difícil)',
      paragraflar: [
        'El nivel maestro reúne sudokus muy difíciles en los que las técnicas básicas no bastan. Necesitarás patrones como el X-Wing, el XY-Wing o el Swordfish para eliminar candidatos.',
        'Tómatelo con calma: anota todos los candidatos y busca patrones con un solo número a la vez.',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Paso a paso'], ['Técnicas de sudoku', 'ogren', 'Todas las técnicas'], ['Sudoku maestro para imprimir', 'yazdir', 'Con soluciones, A4']],
    },
    ekstrem: {
      baslik: 'Sudoku extremo: los sudokus más difíciles',
      aciklama: 'Sudoku extremo: los sudokus más difíciles, donde las técnicas conocidas no bastan. Ponte a prueba y mira tu récord en la clasificación. Gratis online.',
      h1: 'Sudoku extremo',
      paragraflar: [
        'Los sudokus extremos son los más difíciles de MaviSudoku. A menudo exigen cadenas de razonamiento largas y varias técnicas avanzadas combinadas.',
        'Siguen teniendo una única solución y no hace falta adivinar, pero cada paso puede costar varios minutos. Si te parecen demasiado, vuelve al [nivel maestro](seviye:usta).',
      ],
      baglantilar: [['X-Wing', 'yazi:x-wing', 'Paso a paso'], ['Trucos para resolver sudoku', 'yazi:sudoku-ipuclari', '10 consejos'], ['Técnicas de sudoku', 'ogren', 'Todas las técnicas']],
    },
  },
  seviyeOrtak: {
    nasil: (ad) => `Cómo se resuelve el nivel ${ad}`,
    rehberler: (ad) => `Guías para el nivel ${ad}`,
    kurallar: 'Reglas del sudoku',
    gunluk: 'Sudoku del día',
  },

  gunluk: {
    baslik: 'Sudoku diario: un sudoku nuevo cada día',
    aciklama: 'Sudoku diario gratis: todos resuelven el mismo sudoku del día, que cambia cada medianoche. Juega online sin registro y alarga tu racha.',
    h1: 'Sudoku del día',
    yeniBulmacaya: 'Nuevo sudoku en',
    siraBaslik: 'Clasificación de hoy',
    seriMetin: 'Cada día que resuelves el sudoku del día tu racha crece. Si te saltas un día, vuelve a empezar.',
    nedirBaslik: '¿Qué es el sudoku del día?',
    nedir: ['Es un único sudoku que todo el mundo resuelve ese día. Cambia cada medianoche (hora de España). Tiene una sola solución y se resuelve sin adivinar, solo con lógica.'],
    gunlerBaslik: '¿Qué dificultad tiene cada día?',
    gunlerMetin: 'Al principio de la semana es más fácil y se complica hacia el fin de semana:',
    gunler: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    seriUst: 'Tu racha', siraUst: 'Clasificación', bugun: 'Hoy', nasilDugme: 'Cómo jugar al sudoku',
    son: 'Si el sudoku de hoy te parece fácil o difícil, abre uno nuevo del nivel que prefieras: [fácil](seviye:kolay), [medio](seviye:orta), [difícil](seviye:zor) o [experto](seviye:uzman).',
  },

  kurallar: {
    baslik: 'Reglas del sudoku: cómo se juega',
    aciklama: 'Reglas del sudoku: cada fila, columna y caja de 3×3 contiene los números del 1 al 9 una vez. Reglas del sudoku 4×4 y 6×6, pistas y errores.',
    h1: 'Reglas del sudoku',
    ozet: 'Solo hay una regla: cada fila, cada columna y cada caja de borde grueso contiene los números una sola vez.',
    sekiller: ['Fila: del 1 al 9 una vez', 'Columna: del 1 al 9 una vez', 'Caja: del 1 al 9 una vez'],
    bolumler: [
      { baslik: 'Sudoku de 9×9', paragraflar: ['La cuadrícula tiene 9 filas, 9 columnas y 9 cajas de 3×3. En cada una de ellas están los números del 1 al 9 exactamente una vez. Abajo tienes una cuadrícula resuelta con una fila, una columna y una caja marcadas.'] },
      { baslik: 'No hace falta adivinar', paragraflar: ['Un buen sudoku tiene una única solución y se llega a ella solo con lógica. Todos los sudokus de MaviSudoku se generan así: nunca tendrás que adivinar y volver atrás. Tampoco hacen falta matemáticas; los números son solo nueve símbolos distintos.'] },
      { baslik: 'Mini sudoku (4×4 y 6×6)', paragraflar: ['La regla es la misma, solo cambia la cantidad de números. En el [sudoku 4×4](seviye:mini4) se usan los números del 1 al 4 y cajas de 2×2; en el [sudoku 6×6](seviye:mini6), del 1 al 6 y cajas de 2×3. Son ideales para niños y principiantes, y también los puedes [descargar para imprimir](yazdir).'] },
      { baslik: 'Cómo se juega en MaviSudoku', liste: [
        '**Errores y pistas:** en cada sudoku tienes 3 errores y 3 pistas; en los mini 4×4 y 6×6, 5 de cada. Si se te acaban, puedes ver un anuncio corto para ganar 1 más.',
        '**Puntos:** dependen del nivel y del tiempo. Si terminas antes del tiempo objetivo, ganas más; cada error y cada pista restan un poco. Un sudoku difícil da aproximadamente 1,5 veces más puntos que uno fácil.',
        '**Pista:** no te da la respuesta directamente; primero te dice en qué fila, columna o caja mirar y después por qué va ese número.',
        '**Modo notas:** puedes escribir varios candidatos en una casilla. Al poner el número correcto, las notas de ese número en su fila, columna y caja se borran solas.',
        '**Guardado:** el sudoku que dejes a medias se guarda en este dispositivo y continúa donde lo dejaste.',
      ] },
      { paragraflar: ['Para aprender a resolverlos, echa un vistazo a las [técnicas de sudoku](ogren).'] },
    ],
    dugme: 'Empieza con un sudoku fácil',
  },

  ogren: {
    kisaAd: 'Técnicas de sudoku',
    baslik: 'Técnicas de sudoku: cómo resolver un sudoku',
    aciklama: 'Cómo resolver un sudoku paso a paso: candidato único, único oculto, candidatos bloqueados, parejas desnudas y X-Wing, con cuadrículas de ejemplo.',
    h1: '¿Cómo se resuelve un sudoku?',
    ozet: 'De Fácil a Maestro, una técnica en cada paso. Si las lees en orden, aprenderás cada método justo cuando tu nivel lo necesite.',
    teknikler: 'Técnicas',
    rehberBaslik: 'Guías.',
    kurallarKart: { b: 'Reglas del sudoku', m: 'La regla, un ejemplo y los errores más comunes.' },
    deneBaslik: 'Ahora pruébalo.', deneMetin: 'Aplica lo que has leído en un sudoku fácil.', deneDugme: 'Jugar un sudoku fácil',
  },

  yazilar: ES_YAZILAR,
  yaziOrtak: {
    rehber: 'Guía',
    teknik: (s) => `Técnica de nivel ${s}`,
    simdiDene: 'Pruébalo ahora.',
    simdiMetin: (s) => `Resuelve un sudoku de nivel ${s}; si te atascas, la pista te mostrará esta técnica.`,
    oyna: (s) => `Jugar nivel ${s}`,
    siradakiYazi: 'Siguiente artículo',
    siradakiTeknik: 'Siguiente técnica',
  },

  yazdir: {
    baslik: 'Sudoku para imprimir gratis: sudokus en PDF',
    aciklama: 'Descarga sudokus para imprimir gratis en PDF: fácil, medio, difícil, experto y maestro, y sudokus para niños de 4×4 y 6×6. Con soluciones y nuevos cada día.',
    h1: 'Sudokus para imprimir en PDF.',
    ozet: 'Descarga e imprime sudokus en PDF. Gratis y sin registro. Cada sudoku tiene una única solución y las soluciones van al final de cada PDF.',
    cocukUst: 'Para niños',
    cocukBaslik: '4×4, 6×6 y 9×9 grande',
    cocukMetin: 'Con línea para el nombre y la fecha, de fácil a difícil, y la página para colorear de Kübi.',
    seviyeUst: '9×9 · todas las edades',
    seviyeBaslik: 'De Fácil a Maestro',
    seviyeMetin: '4 sudokus por página y espacio para apuntar el tiempo.',
    bugun: 'De los PDF de hoy',
    kolay: '9×9 Fácil',
    kagit: 'Fácil · Página 1', yenilenir: 'Nuevos cada día',
    bolumler: [
      { baslik: 'Un libro de sudokus gratis en PDF', paragraflar: ['Los sudokus se renuevan cada día y con el botón “Otros sudokus” puedes descargar tantas series distintas como quieras. Llévalos de viaje, a la sala de espera o a clase sin comprar un libro de sudokus. Si te atascas en papel, echa un vistazo a las [técnicas de sudoku](ogren).'] },
      { baslik: 'Para padres y profesores', liste: [
        'En el primer sudoku, decid juntos la regla: “en cada fila, en cada columna y en cada caja gruesa, cada número una vez”.',
        'Cuando se atasque, preguntar qué número falta enseña más que darle la respuesta.',
        'Usar lápiz y goma quita el miedo a equivocarse.',
        'Cuando el 4×4 le resulte fácil, pasad al 6×6 y, después, al 9×9 con casillas grandes. En pantalla también están el [Mini 4×4](seviye:mini4) y el [Mini 6×6](seviye:mini6).',
      ] },
    ],
  },

  cocuk: {
    baslik: 'Sudoku para niños: 4×4, 6×6 y para imprimir',
    aciklama: 'Sudoku para niños por edades: empieza con el 4×4, pasa al 6×6 y luego al 9×9 fácil. Juega online gratis, sin anuncios, o imprime fichas con soluciones.',
    yazi: ES_YAZILAR['cocuklar-icin-sudoku'],
    oynaBaslik: 'Juega ahora',
    oynaMetin: 'Los niveles para niños no tienen anuncios y el tiempo no penaliza.',
  },

  ...ES_YASAL,
  yasal: { sonGuncelleme: 'Última actualización', icindekiler: 'Índice', diger: 'Otros textos' },
  bulmaca: { baslik: (no) => `Sudoku n.º ${no}`, aciklama: 'Sudoku online gratis con una única solución.', ekstrem: 'Tiene una única solución, pero las técnicas conocidas no bastan en algún momento: tendrás que construir cadenas de candidatos.' },
  bulunamadi: { h1: 'Esta casilla está vacía.', metin: 'No encontramos la página que buscas. Quizá se ha movido o nunca existió.', ana: 'Inicio', gunluk: 'Sudoku del día' },
};
