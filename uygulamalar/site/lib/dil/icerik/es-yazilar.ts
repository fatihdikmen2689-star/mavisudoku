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
};
