/** İspanyolca yazılar: Türkçe taktik ve rehber yazılarının çevirisi (kimlikler Türkçe adreslerdir) */
import type { Yazi } from './tip.ts';

export const ES_YAZILAR: Record<string, Yazi> = {
  'sudoku-nasil-oynanir': {
    baslik: 'Cómo jugar al sudoku: reglas y un ejemplo resuelto paso a paso',
    seoBaslik: 'Cómo jugar al sudoku: reglas y ejemplo paso a paso',
    kisaAd: 'Guía para empezar',
    seviye: 'kolay',
    ozet: 'Las reglas del sudoku, un ejemplo resuelto paso a paso, las primeras jugadas y tres hábitos para no atascarte.',
    giris: 'Para jugar al sudoku no hace falta saber matemáticas. Aquí los números son solo nueve símbolos distintos: no hay sumas ni restas, solo lógica.',
    bolumler: [
      { baslik: 'Una sola regla', paragraflar: [
        'En una cuadrícula de 9×9, cada fila, cada columna y cada caja de 3×3 separada por líneas gruesas debe contener los números del 1 al 9 una sola vez. Al principio vienen algunos números puestos; el resto los colocas tú.',
        'Un buen sudoku tiene una única solución. Todos los sudokus de MaviSudoku se comprueban para que así sea, de modo que nunca tendrás que adivinar: cada número se puede encontrar con lógica.',
      ] },
      { baslik: 'La primera jugada: el barrido', paragraflar: [
        'Elige un número, por ejemplo el 5. Mira los 5 que ya están en la cuadrícula e imagina una línea por su fila y por su columna. Después céntrate en una caja: si solo queda una casilla vacía que esas líneas no tapan, el 5 va ahí.',
        'A esto se le llama barrido, y la mayoría de los sudokus fáciles se resuelven solo con él. Recorrer los números del 1 al 9 en orden es un buen hábito.',
      ], sekil: 'gizliTekli', sekilAciklama: 'Los 5 en azul oscuro tapan dos filas y dos columnas de la caja superior izquierda. En la caja solo queda un hueco para el 5.' },
      { baslik: 'Ejemplo paso a paso: resolvamos una casilla', paragraflar: [
        'En la cuadrícula de abajo, fíjate en la casilla vacía del centro. Mira primero su fila: están el 1, el 3 y el 9. Luego su columna: el 2 y el 6. Por último su caja: el 4, el 5 y el 8. Has descartado ocho números para esa casilla.',
        'Si cuentas del 1 al 9, solo queda uno: el 7. Cuando en una casilla solo cabe un número, lo escribes con total seguridad. Resolver un sudoku es repetir con paciencia estas pequeñas eliminaciones.',
      ], sekil: 'tekAday', sekilAciklama: 'En la fila de la casilla central están el 1, el 3 y el 9; en su columna, el 2 y el 6; en su caja, el 4, el 5 y el 8. Solo queda el 7.' },
      { baslik: 'Cómo resolver un sudoku: resumen en cuatro pasos', numarali: true, liste: [
        'Elige un número y recorre la cuadrícula: ¿hay un único sitio para ese número en alguna caja?',
        'Mira las casillas vacías de las filas, columnas y cajas más llenas y descarta hasta que quede un solo número.',
        'Anota los candidatos en las casillas de las que no estés seguro.',
        'Después de cada número nuevo, vuelve a recorrer el tablero; la solución suele avanzar en cadena.',
      ] },
      { baslik: 'Para niños y principiantes: primero el 4×4', paragraflar: [
        'Si la cuadrícula de 9×9 te impone, empieza con el [sudoku 4×4](seviye:mini4). La regla es la misma, pero solo se usan los números del 1 al 4 y se termina en unos minutos. Es el mejor comienzo para los niños de primaria; después se pasa al [6×6](seviye:mini6) y de ahí al [nivel fácil](seviye:kolay).',
      ], not: 'En MaviSudoku puedes jugar gratis a los niveles Mini 4×4 y Mini 6×6 y [descargar fichas para imprimir](yazdir) en PDF.' },
      { baslik: 'Tres hábitos para no atascarte', numarali: true, liste: [
        'Mira primero las filas, columnas y cajas más llenas. Pocos huecos significan pocas posibilidades.',
        'No escribas ningún número del que no estés seguro. Si ves dos opciones para una casilla, usa el modo notas (tecla N o botón Notas).',
        'Después de cada número nuevo, vuelve a mirar su fila, su columna y su caja. Una colocación suele abrir la siguiente.',
      ] },
      { baslik: '¿Qué aprender después?', paragraflar: ['Cuando el barrido no baste, el siguiente paso es encontrar el [candidato único](yazi:tek-aday) de una casilla. Después vienen el [único oculto](yazi:gizli-tekli), los candidatos bloqueados y las parejas. Ese orden es justo el camino de Fácil a Difícil.'] },
    ],
  },
  'tek-aday': {
    baslik: 'Candidato único: resolver mirando una casilla',
    kisaAd: 'Candidato único',
    seviye: 'kolay',
    ozet: 'Lee a la vez la fila, la columna y la caja de una casilla; si solo queda un número posible, la casilla está resuelta.',
    giris: 'En el barrido eliges un número y le buscas sitio. Con el candidato único haces lo contrario: eliges una casilla y cuentas qué números no pueden ir en ella.',
    bolumler: [
      { baslik: '¿Cómo se hace?', paragraflar: [
        'Elige una casilla vacía. Reúne todos los números de su fila, su columna y su caja. Si en total ves ocho números distintos, el noveno que falta es el de esa casilla.',
        'En el ejemplo, la zona azul son todas las casillas que “ve” la casilla central. En la fila están el 1, el 3 y el 9; en la columna, el 2 y el 6; en la caja, el 4, el 5 y el 8. Se ven ocho números; falta el 7.',
      ], sekil: 'tekAday', sekilAciklama: 'En la fila de la casilla central están el 1, el 3 y el 9; en su columna, el 2 y el 6; en su caja, el 4, el 5 y el 8. Solo queda el 7.' },
      { baslik: '¿Dónde buscar?', liste: [
        'En casillas concurridas por los tres lados: donde se cruzan una fila llena y una columna llena.',
        'Junto a la casilla donde acabas de poner un número. Cada número nuevo quita un candidato a las casillas de alrededor.',
      ], not: 'La opción de resaltar números iguales ayuda a ver el candidato único: al seleccionar una casilla llena, se marcan todas las copias de ese número en la cuadrícula.' },
    ],
  },
  'gizli-tekli': {
    baslik: 'Único oculto: el método paso a paso',
    kisaAd: 'Único oculto',
    seviye: 'orta',
    ozet: 'Aunque una casilla tenga varios candidatos, si un número solo cabe en un sitio dentro de una caja, va ahí.',
    giris: 'A veces parece que en una casilla podrían ir 3 o 4 números distintos. Aun así, su respuesta es segura, porque a un número no le queda otro sitio en la caja.',
    bolumler: [
      { baslik: 'La idea', paragraflar: ['Cada caja, cada fila y cada columna tiene que contener todos los números del 1 al 9. Si un número solo puede ir en una casilla de esa unidad, la respuesta es ese número aunque la casilla tenga otros candidatos. Por eso se llama “oculto”: no se ve mirando la casilla, sino mirando dónde puede ir el número.'] },
      { baslik: 'Ejemplo', paragraflar: ['¿Dónde puede ir el 5 en la caja superior izquierda? Los 5 en azul oscuro tapan la segunda y la tercera fila, y la primera y la segunda columna. De las casillas vacías de la caja solo queda libre la de arriba a la derecha; el 5 va ahí.'], sekil: 'gizliTekli', sekilAciklama: 'Los 5 en azul oscuro tapan dos filas y dos columnas de la caja superior izquierda. En la caja solo queda un hueco para el 5.' },
      { baslik: 'Paso a paso', numarali: true, liste: [
        'Elige un número y una caja.',
        'Prolonga sobre la caja las filas y columnas de ese mismo número que están fuera de ella.',
        'Cuenta las casillas vacías que no quedan tapadas. Si solo queda una, escribe el número.',
        'Hazte la misma pregunta con filas y columnas: “¿dónde puede ir el 7 en esta fila?”.',
      ], not: 'En la mayoría de los sudokus de nivel medio la jugada clave es un único oculto. Cuando no encuentres un candidato único, hazte esta pregunta número por número.' },
    ],
  },
  isaretleme: {
    baslik: 'Candidatos bloqueados: eliminar candidatos de una fila',
    kisaAd: 'Candidatos bloqueados',
    seviye: 'zor',
    ozet: 'Si un número solo cabe en una fila (o columna) dentro de una caja, se puede eliminar del resto de esa fila.',
    giris: 'En el nivel difícil aumentan los momentos en los que no puedes colocar un número directamente. Ahí entran en juego las notas, y el objetivo pasa a ser eliminar candidatos más que escribir números.',
    bolumler: [
      { baslik: 'La regla', paragraflar: ['Si dentro de una caja todos los candidatos de un número están en la misma fila, ese número tiene que ir en esa fila dentro de la caja. Por tanto, no puede ir en las casillas de esa fila que están fuera de la caja, y puedes borrar allí sus candidatos. Con las columnas pasa lo mismo.'] },
      { baslik: 'Ejemplo', paragraflar: ['En la caja central, las filas de arriba y de abajo están llenas, así que el 6 solo puede ir en una de las tres casillas de la fila del medio. Aún no sabemos en cuál, pero es seguro que el 6 de esa fila estará en esta caja. Por eso se borra el candidato 6 de las casillas de la izquierda y de la derecha de la fila: en la de la izquierda solo queda el 2 y en la de la derecha solo el 8.'], sekil: 'isaretleme', sekilAciklama: 'En la caja central el 6 solo puede ir en la fila del medio. Por tanto, se borra el candidato 6 de las casillas de esa fila que están fuera de la caja.' },
      { baslik: 'También funciona al revés', paragraflar: ['Si en una fila los candidatos de un número están todos dentro de una misma caja, ese número se borra de las otras filas de la caja. Usar las dos direcciones juntas suele desatascar los sudokus difíciles.'] },
    ],
  },
  'ciplak-cift': {
    baslik: 'Parejas desnudas: dos casillas, dos números',
    kisaAd: 'Parejas desnudas',
    seviye: 'zor',
    ozet: 'Si dos casillas de la misma unidad tienen los mismos dos candidatos, esos números se eliminan del resto de la unidad.',
    giris: 'Si llevas las notas ordenadas, ver las parejas es fácil. Las parejas son la forma más habitual de eliminar varios candidatos de golpe.',
    bolumler: [
      { baslik: '¿Por qué funciona?', paragraflar: ['Si en una fila dos casillas solo admiten el 2 y el 7, una será el 2 y la otra el 7. Aunque no sepamos cuál es cuál, el 2 y el 7 están reservados para esas dos casillas. Ninguna otra casilla de la fila puede ser 2 o 7.'], sekil: 'ciplakCift', sekilAciklama: 'En dos casillas solo puede haber un 2 y un 7. Esos dos números quedan reservados para ellas; se borran del resto de la fila y aparecen el 4 y el 9.' },
      { baslik: '¿Qué ha pasado en el ejemplo?', paragraflar: ['Los candidatos de las casillas en azul oscuro son {2, 7}. Tras la eliminación, en la casilla del medio solo queda el 4 y en la de la derecha solo el 9. Gracias a una pareja se resuelven dos casillas a la vez.'] },
      { baslik: 'Técnicas parecidas', liste: [
        'Trío desnudo: si tres casillas tienen en total solo tres candidatos distintos (por ejemplo {1,4}, {1,8}, {4,8}), funciona la misma lógica.',
        'Pareja oculta: si dos números solo pueden ir en las mismas dos casillas de una unidad, se borran los demás candidatos de esas dos casillas.',
      ], not: 'En el nivel experto hacen falta los tríos y en el nivel maestro patrones como el X-Wing. Es difícil llegar a ellos sin ver las parejas con soltura.' },
    ],
  },
  'x-wing': {
    baslik: 'X-Wing: la técnica para los sudokus más difíciles',
    kisaAd: 'X-Wing',
    seviye: 'usta',
    ozet: 'Si en dos filas un número solo puede ir en las mismas dos columnas, se elimina del resto de esas columnas.',
    giris: 'El X-Wing debe su nombre al rectángulo que forman sus cuatro esquinas. Se centra en un solo número, así que olvidarte de los demás números mientras lo buscas te lo pone más fácil.',
    bolumler: [
      { baslik: 'El patrón', paragraflar: [
        'Piensa en dos filas. En las dos, el 3 solo puede ir en dos casillas, y esas casillas están en las mismas dos columnas. Si el 3 de la primera fila está en la columna de la izquierda, el de la segunda tiene que estar en la de la derecha, o al revés. En ambos casos, los 3 de esas dos columnas quedan reservados para esas dos filas.',
        'Resultado: se borran todos los candidatos 3 de esas dos columnas en las demás filas.',
      ], sekil: 'xWing', sekilAciklama: 'En dos filas el 3 solo puede ir en las mismas dos columnas (esquinas en azul oscuro). Los 3 de esas columnas quedan reservados para esas filas; se borra el 3 del resto de las columnas.' },
      { baslik: '¿Cómo se encuentra?', numarali: true, liste: [
        'Elige un número y mira solo sus candidatos.',
        'Busca las filas en las que ese número tiene exactamente dos candidatos.',
        'Si dos de esas filas tienen sus candidatos en las mismas columnas, has encontrado un X-Wing.',
        'Haz la misma búsqueda por columnas; entonces borrarás en las filas.',
      ] },
      { baslik: 'Un paso más', paragraflar: ['La misma idea funciona con tres filas y tres columnas; se llama Swordfish. Los sudokus de nivel extremo a veces exigen cadenas de este tipo.'] },
    ],
  },
  'sudoku-ipuclari': {
    baslik: 'Trucos para resolver sudoku: 10 consejos para ir más rápido',
    seoBaslik: 'Trucos para resolver sudoku: 10 consejos',
    kisaAd: 'Trucos de sudoku',
    seviye: 'orta',
    ozet: 'Del barrido a las notas: diez hábitos que acortan tu tiempo y reducen tus errores.',
    giris: 'Quien resuelve rápido no es más listo; mira la cuadrícula en otro orden. Estos hábitos acortan tu tiempo y reducen la probabilidad de escribir un número equivocado.',
    bolumler: [
      { baslik: 'Al empezar', numarali: true, liste: [
        'Empieza por el número que más veces aparece. Si en la cuadrícula hay siete 4, el sitio de los dos que faltan suele encontrarse en segundos.',
        'Recorre los números del 1 al 9 en orden. Mirar al azar hace que te saltes una caja o un número.',
        'Céntrate primero en las filas, columnas y cajas más llenas. Si siete de nueve casillas están ocupadas, solo quedan dos posibilidades.',
      ] },
      { baslik: 'Mientras resuelves', numarali: true, liste: [
        'Después de cada número nuevo, vuelve a mirar su fila, su columna y su caja. Una colocación suele abrir otra.',
        'Si ves dos candidatos en una casilla, no adivines: anótalos. En MaviSudoku el modo notas se activa con la tecla N o con el botón Notas.',
        'Mantén las notas al día. Cuando coloques un número, bórralo de las notas de su fila, columna y caja; las notas viejas engañan.',
        'Mira los tramos de tres casillas. Si en una caja un número solo puede ir en casillas de la misma fila, puedes eliminarlo del resto de esa fila. Es la técnica de los [candidatos bloqueados](yazi:isaretleme).',
      ] },
      { baslik: 'Cuando te atascas', numarali: true, liste: [
        'Cambia de punto de vista. Si mirabas filas, pasa a columnas; si mirabas casillas, pasa a números.',
        'Busca parejas de candidatos. Si en dos casillas de la misma fila solo quedan el 3 y el 7, ninguna otra casilla de esa fila puede ser 3 o 7.',
        'Tómate un descanso corto. Al volver a la cuadrícula unos minutos después, a menudo ves enseguida el número que se te escapaba.',
      ] },
      { baslik: '¿Velocidad o precisión?', paragraflar: [
        'En la clasificación cuenta el tiempo, pero un número mal escrito te cuesta un error y te lleva por mal camino. No escribir lo que no tienes claro siempre es más rápido a la larga.',
        'Resolver cada día el [sudoku del día](gunluk) es la forma más fácil de asentar estos hábitos. Tu tiempo entra en la clasificación diaria y ves tu progreso día a día.',
      ] },
    ],
  },
  'cocuklar-icin-sudoku': {
    baslik: 'Sudoku para niños: guía para empezar según la edad',
    kisaAd: 'Sudoku para niños',
    seviye: 'mini4',
    ozet: 'Cómo empezar con el 4×4 y llegar al 9×9: qué cuadrícula según la edad y consejos para padres y profesores.',
    giris: 'Aunque usa números, el sudoku no es un juego de matemáticas: es un juego de orden y lógica. Por eso hasta un niño que aún no sabe sumar puede empezar sin problema con una cuadrícula pequeña.',
    bolumler: [
      { baslik: '¿Qué cuadrícula según la edad?', paragraflar: ['Cada niño va a su ritmo; las edades de abajo son solo un punto de partida aproximado. Lo importante es que el niño disfrute pronto y a menudo de terminar un sudoku.'], liste: [
        '5–7 años: [sudoku 4×4](seviye:mini4). Solo están el 1, el 2, el 3 y el 4: cuatro filas, cuatro columnas y cuatro cajas pequeñas.',
        '7–9 años: [sudoku 6×6](seviye:mini6). Seis números y cajas de 2×3. Cualquier niño que termine el 4×4 con facilidad está preparado.',
        'A partir de 9 años: [sudoku fácil de 9×9](seviye:kolay). Los sudokus con casillas grandes y muchos números de partida son ideales para el primer paso.',
      ] },
      { baslik: 'Resolved juntos el primero', paragraflar: [
        'Explicad la regla en una frase: en cada fila, en cada columna y en cada caja, cada número una sola vez. Después leed juntos una fila: ¿qué números hay y cuál falta?',
        'Para los más pequeños funciona usar colores o pegatinas de animales en lugar de números. La lógica es la misma; solo cambian los símbolos.',
      ] },
      { baslik: 'Consejos para padres y profesores', liste: [
        'Que sea corto. Uno o dos sudokus valen más que diez hechos sin ganas.',
        'No castiguéis el error. Preguntar “¿hay dos 3 en esta fila?” enseña más que dar la respuesta.',
        'El papel es tan bueno como la pantalla. Los [sudokus para imprimir](yazdir) sirven en clase, de viaje y los días en que queréis limitar las pantallas.',
        'Haced visible el logro. Guardar los sudokus terminados en una carpeta motiva mucho.',
      ] },
      { baslik: '¿Por dónde empezar?', paragraflar: ['En MaviSudoku podéis jugar a los niveles Mini 4×4 y Mini 6×6 gratis y sin registro. Si preferís el papel, en la página de [sudokus para imprimir](yazdir) podéis descargar PDF con soluciones.'], not: 'Si tu hijo ya termina el 4×4 en pocos minutos, es hora de pasar al 6×6.' },
    ],
  },
  'zor-sudoku-nasil-cozulur': {
    baslik: 'Cómo resolver un sudoku difícil: el método paso a paso cuando te atascas',
    seoBaslik: 'Cómo resolver un sudoku difícil: método paso a paso',
    kisaAd: 'Sudoku difícil',
    seviye: 'zor',
    ozet: '¿Atascado en un sudoku difícil? Un método en cinco pasos, de las notas al X-Wing, para avanzar solo con lógica y sin adivinar ni un número.',
    giris: 'Para resolver un sudoku difícil no hace falta suerte, sino método. Cuando ya no ves ningún número a simple vista, el sudoku no se ha vuelto imposible: simplemente toca cambiar de estrategia y empezar a trabajar con candidatos. Este es el orden que conviene seguir cada vez que te atascas.',
    bolumler: [
      { baslik: '¿Por qué te atascas en un sudoku difícil?', paragraflar: [
        'En los niveles Fácil y Medio casi siempre hay alguna casilla que se resuelve con un barrido rápido. En un [sudoku difícil](seviye:zor) llega un momento en que no queda ninguna jugada evidente. No es que falte información: está escondida entre los candidatos.',
        'Por eso el objetivo cambia. Ya no se trata de buscar dónde escribir un número, sino de **eliminar candidatos** hasta que alguna casilla se quede con uno solo. Cada eliminación, por pequeña que sea, te acerca a la siguiente colocación. Con este cambio de mentalidad, los sudokus difíciles dejan de parecer un muro.',
      ] },
      { baslik: 'Paso 1: anota todos los candidatos', paragraflar: [
        'Antes de buscar técnicas, rellena las notas de todas las casillas vacías. En MaviSudoku se activa el modo notas con la tecla N o con el botón Notas, y puedes escribir varios números pequeños en cada casilla.',
        'Un truco para hacerlo rápido y sin fallos: trabaja número por número, no casilla por casilla. Toma el 1, recorre las cajas y anótalo en cada casilla donde todavía pueda ir; después haz lo mismo con el 2, y así hasta el 9. Así es mucho más difícil que se te escape un candidato.',
        'Y después de cada número que coloques, actualiza las notas de su fila, su columna y su caja. MaviSudoku borra automáticamente las notas de ese número cuando escribes el número correcto, pero las eliminaciones que haces tú con las técnicas tienes que apuntarlas a mano.',
      ] },
      { baslik: 'Pasos 2 y 3: candidato único y único oculto', paragraflar: [
        'Con las notas completas, repasa primero las casillas que solo tienen un candidato: es el [candidato único](yazi:tek-aday), y en cuanto lo ves, la casilla está resuelta. Mira sobre todo junto a la última casilla que hayas rellenado, porque cada número nuevo quita candidatos alrededor.',
        'Después cambia de pregunta: en lugar de “¿qué número va en esta casilla?”, pregúntate “¿dónde puede ir el 4 en esta fila?”. Si un número solo cabe en una casilla de una fila, columna o caja, va ahí aunque esa casilla tenga más candidatos. Es el [único oculto](yazi:gizli-tekli), y suele ser la jugada que más se pasa por alto.',
      ] },
      { baslik: 'Pasos 4 y 5: candidatos bloqueados, parejas y X-Wing', paragraflar: [
        'Si con lo anterior no avanzas, llega el turno de las técnicas de eliminación. Empieza por los [candidatos bloqueados](yazi:isaretleme): si dentro de una caja un número solo puede ir en una fila, puedes borrarlo del resto de esa fila fuera de la caja.',
        'Después busca [parejas desnudas](yazi:ciplak-cift): dos casillas de la misma unidad con los mismos dos candidatos. Esos dos números quedan reservados para ellas y se borran del resto de la unidad. La versión “oculta” funciona al revés: si dos números solo pueden ir en las mismas dos casillas, borras los demás candidatos de esas casillas.',
        'En los niveles Experto y Maestro a veces ni eso basta. Entonces fíjate en un solo número y busca un [X-Wing](yazi:x-wing): dos filas en las que ese número solo puede ir en las mismas dos columnas.',
      ], sekil: 'ciplakCift', sekilAciklama: 'En dos casillas solo puede haber un 2 y un 7. Esos dos números quedan reservados para ellas; se borran del resto de la fila y aparecen el 4 y el 9.' },
      { baslik: '¿Hay que adivinar en un sudoku difícil?', paragraflar: [
        'No. Todos los sudokus de MaviSudoku tienen una única solución y se pueden resolver solo con lógica, también en los niveles más altos. Probar un número “a ver qué pasa” puede funcionar alguna vez, pero si te equivocas tendrás que deshacer muchas jugadas y no aprenderás nada para el siguiente sudoku.',
        'Si de verdad no ves nada, usa el botón **Pista**. No te da un número al azar: primero te señala en qué fila, columna o caja mirar y después te explica con qué técnica se resuelve esa casilla. Así entiendes el razonamiento y la próxima vez lo verás tú solo. Eso sí, cada pista resta un poco de puntuación.',
      ] },
      { baslik: 'Errores frecuentes al resolver sudokus difíciles', liste: [
        '**Notas incompletas.** Si falta un candidato en una casilla, cualquier pareja o X-Wing que encuentres puede ser falso.',
        '**Notas viejas.** Olvidar borrar un candidato después de una eliminación te hace ver patrones que no existen.',
        '**Saltarse una unidad.** Al comprobar una casilla, revisa siempre las tres: su fila, su columna y su caja. Muchas veces el número que se te escapa está en la caja.',
        '**Mirar siempre igual.** Si llevas un rato revisando filas, pasa a las columnas o a buscar un número concreto. Cambiar de punto de vista desbloquea más que insistir.',
        '**Ir con prisa.** Un número escrito sin estar seguro cuesta un error y puede estropear el resto del sudoku.',
      ] },
      { baslik: 'Plan de práctica: de Medio a Maestro', numarali: true, liste: [
        'Resuelve sudokus de [nivel medio](seviye:orta) usando siempre notas, aunque no las necesites. Así automatizas el paso 1.',
        'Pasa al [nivel difícil](seviye:zor) y busca a propósito candidatos bloqueados y parejas en cada partida.',
        'Cuando los difíciles te salgan sin pistas, prueba el [nivel experto](seviye:uzman), donde aparecen los tríos y las parejas ocultas.',
        'Por último, ponte a prueba con el [nivel maestro](seviye:usta) y caza tu primer X-Wing.',
      ], not: 'Si prefieres practicar con lápiz, puedes [descargar sudokus difíciles para imprimir](yazdir) con sus soluciones, y cada día tienes un nuevo reto en el [sudoku del día](gunluk).' },
    ],
  },
  'sudoku-faydalari': {
    baslik: 'Beneficios del sudoku: ¿es bueno para el cerebro?',
    seoBaslik: 'Beneficios del sudoku: ¿es bueno para el cerebro?',
    kisaAd: 'Beneficios del sudoku',
    seviye: 'kolay',
    ozet: 'Qué dice de verdad la ciencia sobre el sudoku y la mente, qué habilidades entrena y cómo aprovecharlo a cualquier edad, sin falsas promesas.',
    giris: 'Los beneficios del sudoku son una de las preguntas más repetidas sobre este pasatiempo: ¿de verdad ayuda a la memoria? ¿Es bueno para el cerebro? Aquí te contamos lo que dice la investigación, lo que no dice y cómo sacarle partido sin caer en promesas exageradas.',
    bolumler: [
      { baslik: '¿El sudoku es bueno para el cerebro? Lo que dice la investigación', paragraflar: [
        'Uno de los estudios más citados lo publicaron en 2019 investigadores de la Universidad de Exeter y del King’s College de Londres en la revista International Journal of Geriatric Psychiatry. Forma parte del estudio PROTECT y analizó a 19.078 personas de entre 50 y 93 años.',
        'El resultado: quienes resolvían con más frecuencia pasatiempos numéricos como el sudoku obtenían mejores resultados en pruebas de atención, razonamiento y memoria. Es una conclusión interesante, sobre todo por el gran número de participantes.',
        'Además, encaja con algo que muchos aficionados notan por sí mismos: después de un sudoku la mente se siente activa y concentrada. Pero antes de sacar conclusiones, hay que entender bien qué tipo de resultado es este.',
      ] },
      { baslik: 'Relación no es causa: lo que el estudio no dice', paragraflar: [
        'Conviene leer el dato con cuidado. El estudio encontró una **relación**, no una relación de causa y efecto. Puede que el sudoku ayude a mantener la mente en forma, pero también puede ser que a las personas con mejor memoria y atención simplemente les guste más resolver sudokus.',
        'Los propios investigadores no afirman que los pasatiempos prevengan la demencia. Así que desconfía de quien te prometa que un sudoku al día te protegerá de enfermedades: eso no está demostrado.',
      ] },
      { baslik: 'Qué habilidades entrena el sudoku', paragraflar: ['Lo que sí está claro es qué pone en marcha cada partida. Para resolver un sudoku tienes que usar, a la vez, varias capacidades:'], liste: [
        '**Memoria de trabajo:** recordar qué números faltan en una fila mientras miras su columna y su caja.',
        '**Atención selectiva:** centrarte en un solo número o en una sola caja e ignorar el resto de la cuadrícula.',
        '**Razonamiento lógico:** sacar conclusiones seguras del tipo “si aquí no puede ir, tiene que ir allí”.',
        '**Paciencia:** avanzar paso a paso en lugar de buscar la respuesta de golpe.',
        '**Tolerancia al error:** equivocarte, revisar qué ha fallado y seguir sin frustrarte.',
      ], not: 'Ninguna de estas capacidades es exclusiva del sudoku, pero la cuadrícula las combina de forma muy ordenada: hay una meta clara, sabes cuándo has terminado y cada error tiene una explicación. Esa sensación de cerrar un problema por completo es parte de lo que hace que tantas personas vuelvan a él cada día.' },
      { baslik: 'Sudoku para niños, adultos y mayores', liste: [
        '**Niños:** el [sudoku para niños](cocuk) empieza con cuadrículas pequeñas de [4×4](seviye:mini4) y [6×6](seviye:mini6). Les enseña a seguir una regla, a concentrarse y a no rendirse al primer error, sin necesidad de saber matemáticas.',
        '**Adultos:** un sudoku corto es una buena pausa para despejar la cabeza entre tareas, mucho más tranquila que pasar el rato deslizando el dedo por el móvil.',
        '**Mayores:** es un ejercicio mental que se puede hacer a diario y cuya dificultad se ajusta fácilmente. Si cansa leer en pantalla, los [sudokus para imprimir](yazdir) permiten jugar en papel, y los PDF para niños incluyen un 9×9 con casillas grandes.',
      ] },
      { baslik: 'Cómo sacarle más partido al sudoku', numarali: true, liste: [
        'Juega un poco cada día. Unos minutos diarios valen más que una tarde entera una vez al mes; el [sudoku del día](gunluk) es una forma sencilla de crear el hábito.',
        'Sube la dificultad poco a poco. Si un nivel te resulta demasiado fácil, pasa al siguiente; si te frustra, vuelve un paso atrás. El reto debe exigir esfuerzo, no agobiar.',
        'No adivines. Buscar el razonamiento que lleva a cada número es justo lo que hace trabajar la mente. Si te atascas, la Pista te explica la técnica en lugar de darte la respuesta.',
        'Varía. Aprende técnicas nuevas, alterna pantalla y papel o prueba otros niveles para que no se convierta en algo mecánico.',
      ] },
      { baslik: '¿Por dónde empezar?', paragraflar: [
        'Si nunca has jugado, lee primero [cómo jugar al sudoku](yazi:sudoku-nasil-oynanir): en cinco minutos tendrás la regla y las primeras jugadas. Después empieza por el [nivel fácil](seviye:kolay) y deja que el progreso llegue solo.',
        'Lo más importante es que lo disfrutes. Un pasatiempo que se hace por obligación se abandona pronto; uno que divierte se mantiene durante años. Y cuando te apetezca un reto mayor, la guía sobre [cómo resolver un sudoku difícil](yazi:zor-sudoku-nasil-cozulur) te acompaña paso a paso.',
      ], not: 'El sudoku es un juego mental entretenido, no un tratamiento ni un consejo médico. Si te preocupan tu memoria o tu atención, o las de alguien cercano, consulta a un médico.' },
    ],
  },
  'sudoku-tarihi': {
    baslik: 'Historia del sudoku: su origen, qué significa y cómo conquistó el mundo',
    seoBaslik: 'Historia del sudoku: origen y qué significa sudoku',
    kisaAd: 'Historia del sudoku',
    seviye: 'kolay',
    ozet: 'De los cuadrados latinos de Euler al boom de 2005: el origen del sudoku, qué significa su nombre japonés y sus curiosidades matemáticas.',
    giris: 'La historia del sudoku es más larga y más viajera de lo que parece: tiene raíces en Suiza, Francia, Estados Unidos y Japón, y se hizo famoso en todo el mundo gracias a un periódico británico. Te contamos de dónde viene, qué significa su nombre y algunos datos curiosos.',
    bolumler: [
      { baslik: '¿Qué significa sudoku?', paragraflar: [
        '“Sudoku” es una palabra japonesa. Es la abreviatura de “Sūji wa dokushin ni kagiru”, que viene a significar “los números deben estar solos”, es decir, cada número una sola vez. De ahí salen sus dos partes: **su**, número, y **doku**, solo o único. En japonés se escribe 数独.',
        'El nombre resume la regla del juego: en cada fila, en cada columna y en cada caja de 3×3, los números del 1 al 9 aparecen una única vez. Si quieres repasarla con un ejemplo, mira [cómo jugar al sudoku](yazi:sudoku-nasil-oynanir).',
      ] },
      { baslik: 'Antes del sudoku: Euler y los cuadrados latinos', paragraflar: [
        'En el siglo XVIII, el matemático suizo Leonhard Euler estudió los llamados **cuadrados latinos**: cuadrículas en las que cada símbolo aparece una sola vez en cada fila y en cada columna. El sudoku es, en el fondo, un cuadrado latino al que se le añade una regla más: la de las cajas de 3×3.',
        'A finales del siglo XIX, algunos periódicos franceses publicaron pasatiempos numéricos basados en los cuadrados mágicos que se parecían bastante al sudoku. Pero no eran todavía el sudoku que conocemos hoy.',
        'Euler no pensaba en un pasatiempo, sino en un problema matemático. Aun así, la idea de fondo es la misma que usas cada vez que buscas el número que falta en una fila: ningún símbolo puede repetirse.',
      ] },
      { baslik: 'El origen del sudoku: Number Place (1979)', paragraflar: [
        'El sudoku moderno apareció en Estados Unidos en 1979, en la revista Dell Pencil Puzzles and Word Games, con el nombre de **Number Place**. Su creador suele identificarse con Howard Garns, un arquitecto jubilado.',
        'El nombre en inglés lo dice todo: se trataba de colocar cada número en su sitio. Y la regla ya era la de hoy: una cuadrícula de 9×9 dividida en cajas de 3×3 en la que cada número aparece una sola vez por fila, columna y caja.',
        'Garns murió en 1989, así que nunca llegó a ver cómo su pasatiempo daba la vuelta al mundo.',
      ] },
      { baslik: 'Japón le pone nombre: Nikoli y Maki Kaji', paragraflar: [
        'En 1984, la editorial japonesa Nikoli publicó el pasatiempo en Japón con el nombre de “Sūji wa dokushin ni kagiru”, que con el tiempo se acortó a “Sudoku”. Al fundador de Nikoli, Maki Kaji, se le conoce como “el padre del sudoku”; murió en 2021.',
        'Nikoli también popularizó dos reglas que hoy consideramos parte de un buen sudoku: que tenga **una única solución** y que los números de partida estén colocados de forma **simétrica**.',
      ] },
      { baslik: 'Wayne Gould y el boom mundial', paragraflar: [
        'Wayne Gould, un juez neozelandés jubilado que vivía en Hong Kong, descubrió el sudoku en 1997 durante un viaje a Tokio. Le gustó tanto que escribió un programa informático capaz de crear sudokus.',
        'Gracias a él, el diario londinense The Times empezó a publicar sudokus el 12 de noviembre de 2004. Otros periódicos lo siguieron enseguida y en 2005 el sudoku se convirtió en un fenómeno mundial.',
        'La fiebre fue tal que en marzo de 2006 se celebró en Lucca (Italia) el primer Campeonato Mundial de Sudoku. Lo ganó la checa Jana Tylová.',
      ] },
      { baslik: 'Curiosidades matemáticas del sudoku', tablo: { basliklar: ['Dato', 'Detalle'], satirlar: [
        ['Cuadrículas de 9×9 válidas', '6.670.903.752.021.072.936.960 (Felgenhauer y Jarvis, 2005)'],
        ['Mínimo de números de partida', '17 para que la solución sea única'],
        ['¿Quién lo demostró?', 'Gary McGuire y su equipo, por ordenador, en 2012'],
      ] }, paragraflar: [
        'Hay más de seis mil seiscientos trillones de sudokus completos distintos, así que no hay peligro de que se acaben. Y aunque se han encontrado muchos sudokus con 17 números de partida, en 2012 se demostró que con 16 es imposible que la solución sea única.',
        'Para hacerse una idea del tamaño de esa cifra: si resolvieras un sudoku distinto cada segundo, no terminarías ni en miles de millones de años.',
      ] },
      { baslik: 'El sudoku hoy', paragraflar: [
        'Hoy el sudoku es uno de los pasatiempos más jugados del mundo, en papel, en el móvil y en el ordenador. En MaviSudoku puedes resolver cada día el [sudoku del día](gunluk) y comparar tu tiempo con el de otros jugadores, elegir entre ocho niveles, del [fácil](seviye:kolay) al [extremo](seviye:ekstrem), o [descargar sudokus para imprimir](yazdir) si prefieres el lápiz.',
        'Parte de su éxito está en la sencillez: no hace falta saber idiomas ni matemáticas, la regla cabe en una frase y una misma cuadrícula puede ir de muy fácil a endiabladamente difícil. Por eso lo disfrutan niños, estudiantes y jubilados de todo el mundo.',
        'Y si quieres que los más pequeños de casa sigan la tradición, el [sudoku para niños](cocuk) empieza con cuadrículas de 4×4 y 6×6.',
      ] },
    ],
  },
};
