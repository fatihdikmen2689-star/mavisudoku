/** İspanyolca gizlilik ve çerez metinleri: Türkçe metindeki uygulamaların AB GDPR çerçevesinde anlatımı */
import type { Icerik } from './tip.ts';
import { VERI_SORUMLUSU as V } from '../../icerik/yasal.ts';

const sorumlu = [V.ad || 'MaviSudoku', V.adres ? `dirección: ${V.adres} (Turquía)` : ''].filter(Boolean).join(', ');

export const ES_YASAL: Pick<Icerik, 'gizlilik' | 'cerezler'> = {
  gizlilik: {
    baslik: 'Política de privacidad',
    aciklama: 'Qué datos personales trata MaviSudoku, con qué finalidad y base jurídica, con quién los comparte, cuánto tiempo los conserva y cómo ejercer tus derechos según el RGPD.',
    h1: 'Política de privacidad',
    ozet: 'Te explicamos qué datos tratamos cuando usas MaviSudoku, por qué y cómo, conforme al Reglamento General de Protección de Datos (RGPD).',
    bolumler: [
      { id: 'resumen', baslik: 'En resumen', liste: [
        'Puedes jugar sin registrarte. No pedimos nombre, teléfono ni fecha de nacimiento. Si te registras con correo, solo guardamos **tu dirección de correo** y un resumen irreversible de tu contraseña; no te enviamos publicidad ni boletines.',
        'Con tu primer sudoku recibes un **apodo** aleatorio y un identificador de jugador guardado en tu navegador; con ellos funcionan la clasificación y las salas de juego.',
        'Si eliges “Continuar con Google”, solo recibimos de Google el número de identificación fijo de tu cuenta. **No recibimos tu correo ni tu nombre.**',
        'Las estadísticas, como las visitas a páginas, las guardamos en nuestro sistema solo como totales diarios. También usamos Google Analytics; sus cookies solo se escriben si eliges “Aceptar todo”.',
        'No vendemos tus datos. Puedes borrar tu cuenta cuando quieras desde la página de perfil.',
      ] },
      { id: 'responsable', baslik: 'Responsable del tratamiento', paragraflar: [`Responsable: **${sorumlu}**. Para cualquier consulta sobre protección de datos: **${V.kvkkEposta}**.`] },
      { id: 'datos', baslik: 'Datos que tratamos', tablo: { basliklar: ['Dato', 'Cuándo'], satirlar: [
        ['**Datos de jugador:** identificador aleatorio, apodo, resumen de la clave de sesión (no la clave), fecha de creación y de última visita', 'Al terminar tu primer sudoku, entrar en una sala o elegir un apodo'],
        ['**Correo y resumen de la contraseña** (nunca la contraseña; se resume con scrypt y sal), y el resumen de un enlace de un solo uso válido 1 hora si pides restablecerla', 'Solo si te registras con correo y contraseña o pides restablecerla'],
        ['**Número de identificación de Google** (solo el llamado “sub”, fijo para tu cuenta)', 'Solo si eliges “Continuar con Google”'],
        ['**Resultados:** número de sudoku, nivel, tiempo, errores, pistas, puntos y fecha', 'Al terminar un sudoku'],
        ['**Salas de juego con amigos:** código de sala, participación, casillas rellenadas, tiempo final, mensajes del chat de la sala y reacciones con emoji', 'Al entrar en una sala o escribir en ella'],
        ['**Datos técnicos:** dirección IP, navegador, hora y dirección de la petición', 'En cada petición, en los registros del servidor del proveedor de alojamiento, para evitar abusos'],
      ] }, paragraflar: ['Las cifras de páginas vistas, partidas empezadas y PDF descargados se guardan solo como totales diarios, sin relacionarlas con ninguna persona; no son datos personales.'] },
      { id: 'finalidades', baslik: 'Finalidades y bases jurídicas', tablo: { basliklar: ['Finalidad', 'Base jurídica (art. 6 RGPD)'], satirlar: [
        ['Ofrecer el juego, guardar resultados, calcular puntos y clasificaciones, hacer funcionar las salas, continuar con el mismo jugador en varios dispositivos, iniciar sesión y enviar el correo para restablecer la contraseña', 'Ejecución del servicio que solicitas (art. 6.1.b)'],
        ['Evitar trampas y abusos, cambiar apodos inapropiados y proteger la seguridad del sitio', 'Interés legítimo (art. 6.1.f)'],
        ['Cumplir obligaciones legales (por ejemplo, requerimientos de autoridades)', 'Obligación legal (art. 6.1.c)'],
        ['Publicidad personalizada y estadísticas con cookies', 'Consentimiento (art. 6.1.a): solo si eliges “Aceptar todo” en el aviso de cookies'],
      ] } },
      { id: 'dispositivo', baslik: 'Datos guardados en tu dispositivo', paragraflar: ['Tus sudokus a medias, tus mejores tiempos y tu racha se guardan en el almacenamiento local de tu navegador (localStorage) y no se nos envían; solo se envía el resultado de los sudokus que terminas. Las cookies que usamos están en la [política de cookies](cerezler).'] },
      { id: 'destinatarios', baslik: 'Con quién compartimos datos', liste: [
        '**Proveedores de alojamiento y base de datos:** el sitio funciona en Railway y los datos se guardan en una base de datos PostgreSQL ofrecida a través de Vercel. Sus servidores pueden estar fuera del Espacio Económico Europeo; las transferencias se hacen solo en la medida necesaria para prestar el servicio y con las garantías que exige el RGPD (como las cláusulas contractuales tipo).',
        '**Servicio de envío de correo (Resend o Hostinger):** solo para enviarte el correo de restablecimiento de contraseña.',
        '**Google:** para iniciar sesión si eliges “Continuar con Google”; para los servicios de publicidad de Google si se muestran anuncios (personalizados solo con tu consentimiento); y para las estadísticas de Google Analytics (cookies solo con tu consentimiento).',
        '**Autoridades públicas:** solo cuando la ley lo exija.',
      ], paragraflar: ['No vendemos ni alquilamos tus datos a terceros con fines comerciales.'] },
      { id: 'visible', baslik: 'Información visible para todos', paragraflar: ['En las clasificaciones y en las salas solo se ven tu **apodo**, tus puntos y tu tiempo; lo que escribes en el chat de una sala lo ven los jugadores de esa sala. En el chat se bloquean enlaces, teléfonos, correos y cuentas de redes sociales. Te recomendamos no usar tu nombre real como apodo.'] },
      { id: 'menores', baslik: 'Menores', paragraflar: ['Los niveles Mini 4×4 y 6×6 y las páginas para imprimir están pensados para niños y en ellas no se muestran anuncios. Para jugar no pedimos edad, nombre ni datos de contacto; el registro con correo es opcional y recomendamos que los menores de 16 años lo hagan con el conocimiento de sus padres o tutores.'] },
      { id: 'conservacion', baslik: 'Conservación y borrado', liste: [
        'Los datos de jugador y los resultados se conservan hasta que borres tu cuenta o hasta que detectemos que no se ha usado en 2 años.',
        'Con **“Borrar mi cuenta”** en la página de perfil se borran para siempre tu apodo, tu correo, el resumen de tu contraseña, tu vínculo con Google y todos tus resultados.',
        'Las salas de juego se borran automáticamente a los 7 días, junto con sus mensajes.',
        'Los registros del servidor se conservan durante el plazo del proveedor de alojamiento (normalmente unas semanas).',
      ] },
      { id: 'seguridad', baslik: 'Seguridad', paragraflar: ['Las conexiones están cifradas (HTTPS). De tu clave de sesión solo guardamos un resumen. El acceso a la base de datos está limitado a personas autorizadas.'] },
      { id: 'derechos', baslik: 'Tus derechos', paragraflar: [
        'Según el RGPD puedes ejercer tus derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición, y retirar tu consentimiento en cualquier momento sin que ello afecte a lo tratado antes.',
        `Escríbenos a **${V.kvkkEposta}**; para identificarte basta con indicar tu apodo. Respondemos gratis en un plazo máximo de un mes. Si no estás conforme, puedes reclamar ante la autoridad de control de tu país (en España, la Agencia Española de Protección de Datos).`,
      ] },
      { id: 'cambios', baslik: 'Cambios', paragraflar: ['Cuando actualicemos este texto cambiaremos la fecha de “Última actualización”. Anunciaremos en el sitio los cambios importantes.'] },
    ],
  },
  cerezler: {
    baslik: 'Política de cookies',
    aciklama: 'Las cookies y el almacenamiento del navegador que usa MaviSudoku: para qué sirven, cuánto duran y cómo cambiar tu elección.',
    h1: 'Política de cookies',
    ozet: 'Usamos unas pocas cookies necesarias para que el sitio funcione. Las de publicidad y estadísticas solo se usan si lo aceptas.',
    bolumler: [
      { id: 'que-son', baslik: '¿Qué es una cookie?', paragraflar: ['Una cookie es un pequeño archivo de texto que un sitio guarda en tu navegador. Sirve para reconocerte, recordar tus preferencias o proteger la seguridad.'] },
      { id: 'necesarias', baslik: 'Cookies necesarias', paragraflar: ['Sin estas cookies el sitio no funciona bien; no dependen de tu consentimiento.'], tablo: { basliklar: ['Cookie', 'Finalidad', 'Duración'], satirlar: [
        ['ms_oyuncu', 'Tu identificador de jugador: reconoce que tus resultados y puntos son tuyos', '400 días'],
        ['ms_cerez', 'Recuerda tu elección sobre cookies', '180 días'],
        ['ms_google_durum', 'Evita peticiones falsas al iniciar sesión con Google (solo durante el inicio de sesión)', '10 minutos'],
        ['ms_yonetim', 'Sesión del panel, solo para los administradores del sitio', '12 horas'],
      ] } },
      { id: 'almacenamiento', baslik: 'Almacenamiento del navegador', paragraflar: ['Los sudokus a medias, los mejores tiempos y la racha diaria se guardan en el almacenamiento local de tu navegador (localStorage, registros que empiezan por “ms:”). No se nos envían; puedes borrarlos eliminando los datos del navegador.'] },
      { id: 'publicidad', baslik: 'Cookies de publicidad', paragraflar: ['El sitio se financia con anuncios. Cuando se muestran, los servicios de publicidad de Google pueden usar cookies. Si eliges **“Aceptar todo”**, los anuncios se personalizan según tus intereses; si eliges **“Solo necesarias”**, se piden anuncios no personalizados. Hasta que elijas no se pide ningún anuncio. En las páginas para niños no hay anuncios.'] },
      { id: 'estadisticas', baslik: 'Estadísticas (Google Analytics)', paragraflar: ['Usamos Google Analytics para entender cómo se usa el sitio (qué páginas se abren, desde qué país o ciudad y con qué dispositivo, en datos agregados). Si eliges **“Aceptar todo”**, Google Analytics usa las cookies _ga y _ga_* (hasta 2 años). Si eliges **“Solo necesarias”** o aún no has elegido, no se escribe ninguna cookie y a Google solo llegan señales de recuento sin cookies ni identificadores. Con estos datos no te identificamos ni los vendemos para publicidad.'] },
      { id: 'eleccion', baslik: 'Cambiar tu elección', paragraflar: ['Puedes cambiar tu elección cuando quieras con este botón o con el enlace “Cookies” al pie de cada página.'], tercihDugmesi: true },
    ],
  },
};
