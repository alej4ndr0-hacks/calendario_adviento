/* =========================================================
   DATOS DEL CALENDARIO  ✏️  (este es el archivo que debes editar)
   ---------------------------------------------------------
   - Cambia el nombre, tu nombre y el año en CONFIG.
   - Cada día del 1 al 31 tiene su sorpresa en DIAS.
   - Tipos disponibles:
       "frase"     -> titulo, texto, firma (opcional)
       "versiculo" -> titulo, texto, cita, nota (opcional)
       "foto"      -> titulo, imagen (ruta, ej. "fotos/dia3.jpg"), texto
       "juego"     -> titulo, texto  (los minijuegos vendrán después)
       "carta"     -> titulo, texto (puede ser largo, usa \n\n para separar párrafos)
       "album"     -> titulo, fotos [{src o video, texto, mensaje}], firma; opcionales: fecha, lugar, recuerdo
       "galleta"   -> titulo, frases [{texto, numero, numeroTexto}], firma
       "cancion"   -> titulo, cancion, artista, audio, foto, cita, dedicatoria, porque, firma
       "vale"      -> titulo, vale, fecha, fechaTexto, hora, pistas [..], condiciones [..], firma
       "bienvenida"-> titulo, texto (párrafos separados con \n\n), sorpresas, firma, boton
   - Cualquier día puede tener  musica: "musica/archivo.mp3"  y sonará solo en esa puerta.
   - En los textos puedes escribir {nombre} y {remitente}: se cambian solos.
   ========================================================= */

const CONFIG = {
  nombre: "Thalia",            // 👉 el nombre de tu novia
  remitente: "Alejandro",           // 👉 tu nombre
  anio: 2026,
  titulo: "Feliz Navidad, mi amor",
  subtitulo: "He guardado un poquito de nosotros detrás de cada puerta",

  // true = todas las puertas se pueden abrir (para que tú pruebes).
  // También puedes probar abriendo la página con ?prueba  al final de la dirección,
  // o simular un día con ?fecha=2026-12-10
  modoPrueba: false,

  // 👉 tu WhatsApp con código de país, solo números (ej. 51987654321). Lo usa el día 9.
  whatsapp: "51960628167",
  musicaPortada: "musica/portada.mp3"
};

// Mensajes que salen si intenta abrir una puerta antes de su día.
// {dias} se reemplaza por los días que faltan y {fecha} por la fecha.
const MENSAJES_ESPERA = [
  "Paciencia, mi amor. Esta puerta se abre el {fecha}.",
  "¡Ey, curiosa! Todavía faltan {dias} para esta sorpresa.",
  "Lo bueno se hace esperar, igual que yo te esperé a ti. Vuelve el {fecha}.",
  "Esta puerta todavía está guardando su secreto. Faltan {dias}.",
  "No hagas trampa, preciosa. Nos vemos aquí el {fecha}."
];

const DIAS = [
  /* ---------- DÍA 1 · Carta de bienvenida ---------- */
  { dia: 1, tipo: "bienvenida",
    titulo: "31 días de sorpresas para ti",
    texto:
      "Mi amor, {nombre}:\n\n" +
      "Este diciembre quise regalarte algo distinto: un pedacito de mí para cada día del mes.\n\n" +
      "Detrás de cada puerta vas a encontrar algo pensado solo para ti: recuerdos nuestros, " +
      "canciones, palabras de Dios que me recuerdan lo valiosa que eres, vales para canjear conmigo " +
      "y hasta algunos juegos.\n\n" +
      "Solo hay una regla: una puerta por día. Nada de hacer trampa.\n\n" +
      "Que cada mañana de este mes tengas una razón más para sonreír. Que empiece la cuenta regresiva.",
    sorpresas: [
      { icono: "camara",  texto: "Recuerdos" },
      { icono: "libro",   texto: "Versículos" },
      { icono: "regalo",  texto: "Vales" },
      { icono: "mando",   texto: "Juegos" },
      { icono: "estrella", texto: "Y algo más..." }
    ],
    firma: "Con todo mi amor, {remitente}",
    boton: "Empezar diciembre",
    musica: "musica/dia1.mp3" },   // 🎵 suena solo al abrir esta puerta

  /* ---------- DÍA 2 · Álbum: desde nuestra primera cita ---------- */
  { dia: 2, tipo: "album",
    titulo: "Desde nuestra primera cita",
    firma: "Te quiero, {remitente}",
    // texto: lo que va escrito en la Polaroid (cortito)
    // mensaje: el mensaje romántico que sale debajo de la foto
    // video: en vez de src, pon video: "fotos/....mp4" (se reproduce solito y sin sonido)
    fotos: [
      { src: "fotos/dia2/01.jpg", texto: "Nuestra primera cita",
        mensaje: "Primero nos vimos en la universidad y después fuimos por una salchipapa. Nervios, risas y una mesita de madera: ahí empezó todo, y desde entonces no he querido soltar tu mano." },
      { src: "fotos/dia2/02.jpg", texto: "Segunda cita · Lambramani",
        mensaje: "En el parque Lambramani descubrí que tu mano encaja perfecto con la mía. Hasta mis zapatillas estaban felices de caminar a tu lado." },
      { src: "fotos/dia2/05.jpg", texto: "De tu mano",
        mensaje: "Podría quedarme horas así, sin decir nada, solo sintiendo que estás conmigo." },
      { src: "fotos/dia2/06.jpg", texto: "Sin soltarnos",
        mensaje: "Ese día entendí que no importa a dónde vayamos, mientras sea de tu mano." },
      { src: "fotos/dia2/04.jpg", texto: "Tú y yo",
        mensaje: "Mírate. Esa sonrisa tuya es mi lugar favorito de todo Arequipa." },
      { src: "fotos/dia2/03.jpg", texto: "Un besito",
        mensaje: "Si pudiera, guardaría este momento en un frasquito para abrirlo cada vez que te extraño." },
      { src: "fotos/dia2/08.jpg", texto: "Demon Slayer",
        mensaje: "Ni el mejor cazador de demonios tiene tanta suerte como yo: ver películas contigo y saber que mi corazón ya es tuyo." },
      { src: "fotos/dia2/12.jpg", texto: "Mi cumpleaños",
        mensaje: "Mi cumpleaños, y por primera vez llevé a una chica a mi casa. Pero no era cualquier chica: eras tú. El mejor regalo de ese día." },
      { src: "fotos/dia2/13.jpg", texto: "Mirador de Yanahuara",
        mensaje: "Con todo Arequipa de fondo, y yo solo podía mirarte a ti." },
      { video: "fotos/dia2/cometas.mp4", texto: "Volando cometas",
        mensaje: "Como esas cometas frente al Misti: contigo siento que vuelo alto, sin miedo a caer." },
      { src: "fotos/dia2/11.jpg", texto: "Restaurante vegano",
        mensaje: "Primero el restaurante vegano y después pochecitos y buñuelos, porque contigo hasta el postre se vuelve doble. Cualquier plan es perfecto si es a tu lado." },
      { src: "fotos/dia2/07.jpg", texto: "La boda de mi hermana",
        mensaje: "En la boda de mi hermana, entre tantas luces y tanto amor, yo solo podía pensar en que algún día quiero celebrar algo así contigo." },
      { src: "fotos/dia2/10.jpg", texto: "Plaza de Armas",
        mensaje: "Caminar contigo por la Plaza de Armas es mi paseo favorito. Arequipa se ve más bonita cuando estás tú." },
      { src: "fotos/dia2/09.jpg", texto: "San Valentín",
        mensaje: "El Día de los Enamorados te di un anillo, y con él una promesa: quiero todos mis días contigo." },
      { src: "fotos/dia2/15.jpg", texto: "Nuestra primera Navidad",
        mensaje: "Nuestra primera Navidad juntos, frente a ese árbol lleno de luces. Y ahora viene la segunda, juntitos otra vez. Gracias por hacer de cada diciembre algo mágico." },
      { src: "fotos/dia2/14.jpg", texto: "Y lo que nos falta",
        mensaje: "Y esto es solo el comienzo. Todavía nos faltan muchísimas fotos juntos." }
    ],
    musica: "musica/dia2.m4a" },

  /* ---------- DÍA 3 · Galleta de la fortuna ---------- */
  { dia: 3, tipo: "galleta",
    titulo: "Tu galleta de la fortuna",
    // 👉 una galleta por línea: la frase y su número de la suerte
    frases: [
      { texto: "Hoy alguien que te ama muchísimo está pensando en ti. Spoiler: soy yo, y no he dejado de hacerlo desde que desperté.",
        numero: "23", numeroTexto: "el día que cumplimos nuestros mesesitos" },
      { texto: "Confucio dijo: «La mujer más hermosa del mundo está leyendo esta galleta». Bueno, no lo dijo Confucio, lo digo yo. Pero es verdad.",
        numero: "14", numeroTexto: "el día en que nació la chica más bonita" },
      { texto: "Advertencia: esta galleta contiene un novio perdidamente enamorado de ti. Efectos secundarios: abrazos infinitos y besos sin aviso.",
        numero: "72519031", numeroTexto: "un número muy nuestro" },
      { texto: "Dios se tomó su tiempo cuando te hizo: tus ojos, tu risa, tu corazón… y le saliste perfecta.",
        numero: "2004", numeroTexto: "el año en que Dios mandó a mi persona favorita" },
      { texto: "Tu sonrisa es mi lugar favorito del mundo. Si algún día me pierdo, búscame ahí.",
        numero: "931280218", numeroTexto: "otro número que guardo en el corazón" },
      { texto: "Si tuviera que elegir otra vez entre todas las personas del mundo, te elegiría a ti. Una y mil veces más.",
        numero: "14/12/2004", numeroTexto: "tu cumpleaños, el día más bonito del calendario" },
      { texto: "Tu fortuna: todas las Navidades de tu vida las pasarás a mi lado. Y ya no puedo esperar a que llegue esta, para celebrarla juntitos, abrazaditos bajo las luces y sin soltarnos nunca.",
        numero: "∞", numeroTexto: "lo que voy a amarte" }
    ],
    musica: "musica/dia3.mp3",
    firma: "Con amor, {remitente}" },

  /* ---------- DÍA 4 · Nuestra canción (tocadiscos) ---------- */
  { dia: 4, tipo: "cancion",
    titulo: "Nuestra canción",
    cancion: "Heaven",
    artista: "Bryan Adams",
    audio: "musica/dia4.mp3",          // suena cuando ella toca el disco
    foto: "fotos/dia4/disco.jpg",      // la foto del centro del disco
    cita: "Baby, you're all that I want…",
    dedicatoria:
      "Cada vez que suena este coro pienso en ti, porque es verdad, mi amor: eres todo lo que quiero.\n\n" +
      "Cuando estás entre mis brazos siento que encontré el cielo, y ya no necesito buscar nada más. " +
      "Todo lo que alguna vez soñé lo tengo contigo.",
    porque: "Es nuestra canción porque cada palabra de su letra parece escrita para ti.",
    firma: "Tuyo siempre, {remitente}" },

  /* ---------- DÍA 5 · Vale por una cita sorpresa ---------- */
  { dia: 5, tipo: "vale",
    titulo: "Tienes una cita conmigo",
    vale: "Vale por una cita sorpresa",
    fecha: "2026-12-11",            // 👉 año-mes-día de la cita
    fechaTexto: "Viernes 11 de diciembre",
    hora: "4:00 p. m.",
    pistas: [
      "Ve con hambre. Mucha hambre.",
      "Es algo que nos encanta a los dos y que se come con las manos, sin vergüenza.",
      "Cocorocó… (no digo más)"
    ],
    condiciones: [
      "No válido sin un beso al llegar.",
      "La más bonita de la mesa elige las cremitas.",
      "Prohibido decir «no tengo hambre» y después robarme las papitas.",
      "Válido únicamente para la novia más linda del mundo: {nombre}."
    ],
    firma: "Te espero, {remitente}",
    musica: "musica/dia5.mp3",
    musicaBucle: true },

  { dia: 6, tipo: "espejo", titulo: "Toda tú eres hermosa",
    foto: "fotos/dia6/espejo.jpg",
    versiculo: "Toda tú eres hermosa, amada mía, y no hay mancha en ti.",
    cita: "Cantares 4:7",
    frase: "Así te ve Dios, y así te veo yo cada día.",
    mensaje: "Hace miles de años, Salomón escribió estas palabras para la mujer que amaba. Y cada vez que las leo, pienso en ti. Porque así es como te veo, {nombre}: hermosa por fuera, sí, pero sobre todo por dentro. Por tu corazón tan noble, por tu fe, por esa ternura con la que cuidas a los que amas.\n\nSi algún día un espejo te dice lo contrario, no le creas. Dios te formó con Sus propias manos, te pensó con calma y te hizo exactamente como eres. Y Él no se equivoca. Tú eres Su obra más bonita, y yo tengo el regalo inmenso de poder amarte.\n\nLa Biblia dice que el amor es paciente y bondadoso, que no busca lo suyo, que todo lo cree, todo lo espera y todo lo soporta. Le pido a Dios cada día que me enseñe a amarte así: como Cristo amó a Su iglesia, con paciencia, con ternura y dándolo todo.\n\nY que lo nuestro sea siempre ese cordón de tres dobleces que no se rompe: tú, yo, y Dios en el centro de todo.",
    firma: "Tuyo, por la gracia de Dios, {remitente}",
    musica: "musica/dia6.mp3", musicaBucle: true },

  { dia: 7, tipo: "trivia", titulo: "¿Cuánto me conoces?",
    intro: "10 preguntas sobre mí y sobre nosotros. Cada acierto a la primera suma un corazón. Si fallas, te doy otra oportunidad… pero no suma 😏",
    preguntas: [
      { pregunta: "¿Cuál es mi comida favorita?",
        opciones: ["Asado de chancho", "Salchipapa (aunque nos trae recuerdos)", "Pizza con piña", "Ensalada (jamás)"], correcta: 0,
        acierto: "¡Exacto! Un buen asado de chancho y tú al lado: mi plan perfecto." },
      { pregunta: "¿Qué fue lo primero que me gustó de ti?",
        opciones: ["Que me prestaste un lapicero", "Lo divertida que eres y la química tan bonita que tenemos", "Tus apuntes de la universidad", "Que siempre tenías snacks"], correcta: 1,
        acierto: "Desde el primer día me hiciste reír, y desde ahí ya no quise reírme con nadie más." },
      { pregunta: "¿Cuál es mi color favorito?",
        opciones: ["Rosado", "Amarillo pollito", "Negro", "Verde fosforescente"], correcta: 2,
        acierto: "Negro, como mi ropa de todos los días 😎 Pero tú le pones todos los colores a mi vida." },
      { pregunta: "¿Qué apodo te digo más?",
        opciones: ["Mi reina", "Bebé", "Compañera", "Amorcito"], correcta: 3,
        acierto: "Amorcito, porque eso eres: mi amorcito bonito." },
      { pregunta: "¿Cuál es mi anime favorito?",
        opciones: ["One Piece", "Demon Slayer (casi, ese lo vimos juntos)", "Naruto", "Pokémon"], correcta: 0,
        acierto: "¡One Piece! 🏴‍☠️ Aunque el tesoro más grande ya lo encontré: eres tú." },
      { pregunta: "¿Qué es lo que más me da miedo?",
        opciones: ["Las arañas", "Perder tu amor, que un día ya no sientas lo mismo por mí", "Quedarme sin internet", "Que se acabe el asado"], correcta: 1,
        acierto: "Es mi único miedo de verdad. Por eso te cuido tanto, y por eso voy a seguir enamorándote todos los días." },
      { pregunta: "¿Cuál es mi fruta favorita?",
        opciones: ["Plátano", "Piña", "Papaya", "Mango"], correcta: 3,
        acierto: "Mango 🥭 Dulce, como tú." },
      { pregunta: "¿A quién amo muchísimo y quién es el amor de mi vida?",
        opciones: ["¡A mí! 🙋‍♀️", "Panshito", "Al asado de chancho", "A Luffy"], correcta: 0,
        acierto: "¡Obvio que a ti! Esta no tenía forma de fallarla 💘" },
      { pregunta: "¿Qué día cumplimos un mesecito más?",
        opciones: ["El 14 de cada mes", "El 1 de cada mes", "El 23 de cada mes", "El 31 de cada mes"], correcta: 2,
        acierto: "El 23, el día más bonito de cada mes." },
      { pregunta: "¿Cuándo es mi cumpleaños?",
        opciones: ["14 de diciembre (ese es el tuyo 😜)", "2 de septiembre", "25 de diciembre", "23 de septiembre"], correcta: 1,
        acierto: "2 de septiembre. Anótalo bien, que ese día quiero mi abrazote 🎂" }
    ],
    fallos: ["¿Segura? 🤨 Inténtalo otra vez", "Mmm… me rompiste un poquito el corazón 💔 Otra vez", "Casi casi… ¡no! 😂 Prueba de nuevo", "Voy a hacer como que no vi eso 🙈", "Te lo dejo pasar porque eres linda 😌"],
    resultados: [
      { min: 10, titulo: "Experta en Alejandro 👑", texto: "¡Diez de diez! Me conoces mejor que nadie en el mundo. Ya no tengo secretos contigo, y no quiero tenerlos." },
      { min: 7, titulo: "Mi novia estrella ⭐", texto: "¡Casi perfecto! Me conoces muchísimo, y lo poquito que falta lo vamos a aprender juntos." },
      { min: 4, titulo: "Vas bien, amorcito 😏", texto: "Nada mal… pero creo que necesitamos más citas para estudiar. Yo encantado de darte clases." },
      { min: 0, titulo: "Clases particulares urgentes 😂", texto: "Uy, uy, uy… Te voy a dar clases particulares, con besitos incluidos por cada respuesta." }
    ],
    mensaje: "Al final no importa cuántas acertaste. Lo que yo quiero es que me sigas conociendo toda la vida: mis días buenos, mis días raros, mis manías y todo lo que todavía no sabes de mí. Y yo quiero seguir descubriéndote a ti, cada día un poquito más.",
    firma: "Tu amorcito, {remitente}",
    musica: "musica/dia7.mp3", musicaBucle: true },

  { dia: 8, tipo: "frasco", titulo: "Razones por las que te amo",
    razones: [
      "Te amo porque eres cariñosa, atenta y muy amorosa conmigo.",
      "Te amo porque siempre me apoyas en los momentos más complicados. Cuando siento incertidumbre, tú siempre estás ahí para darme ánimos.",
      "Te amo porque a tu lado siento que el tiempo se detiene, y cada vez que nos separamos te extraño muchísimo.",
      "Te amo porque poco a poco te volviste la dueña de mi corazón: lo llenaste de vida, de calor y de un amor infinito.",
      "Te amo porque no importa el lugar ni la hora: donde estás tú, todo se vuelve especial. Contigo todo es más divertido, y los momentos a tu lado son los más inolvidables y eternos.",
      "Te amo porque me acercas más a Dios. Por ti quiero ir a la iglesia y ser más creyente… y amo que quieras que me vuelva católico.",
      "Te amo porque eres una buena hija, atenta con tu familia y muy proactiva. Y amo que te guste cocinar, ¡porque cocinas riquísimo!",
      "Te amo porque, aun conociendo mi lado más patético y débil, te sigues quedando a mi lado y me sigues eligiendo.",
      "Te amo porque cuando te veo siento una paz hermosa. Amo lo hermosa que eres, lo perfecta que eres. Te amo tantísimo y me gustas demasiado.",
      "Te amo porque sacas lo mejor de mí. Contigo quiero ser mejor cada día, ser mejor persona, y nunca rendirme.",
      "Te amo porque siempre me escuchas y estás ahí para mí cuando más te necesito.",
      "Te amo porque eres el amor de mi vida, mi primer amor, mi mundo entero, mi razón de ser. Eres lo mejor que me ha pasado en la vida.",
      "Te amo porque nunca te rindes. Eres una leona, una luchadora, una guerrera, y siempre quieres ser la mejor. ¡Amo eso de ti!",
      "Te amo porque te preocupas por mí, por mi bienestar y por mi salud. Eres tan linda y tan atenta conmigo.",
      "Te amo porque eres mi rayo de luz cuando todo está oscuro, mi felicidad en los momentos de tristeza y mi paz en los momentos de angustia."
    ],
    final: "Estas son solo algunas de las razones por las que te amo. Hay muchísimas más, y no me alcanzaría un frasco, ni mil, para guardarlas todas. Así que prepárate, porque pienso pasarme la vida dándote una nueva cada día.",
    firma: "Te amo infinitamente, {remitente}",
    musica: "musica/dia8.mp3", musicaBucle: true },

  { dia: 9, tipo: "arbol", titulo: "Decora nuestro arbolito",
    intro: "Toca cada adorno para colgarlo en el árbol. Cuando pongas el último… pasa algo bonito ✨",
    tarjeta: "Vale por una tarde navideña contigo",
    tarjetaTexto: "Esta vez tú eliges el plan, mi amorcito {nombre}. Dime qué quieres hacer, qué día y a qué hora, y yo me encargo de todo lo demás.",
    pregunta: "¿Qué te gustaría hacer?",
    opciones: [
      { icono: "🎬", texto: "Ir al cine" },
      { icono: "☕", texto: "Ir a una cafetería" },
      { icono: "🥛", texto: "Ir por un ponchecito navideño" },
      { icono: "🎄", texto: "Ver el árbol de la Plaza de Armas" },
      { icono: "🛍️", texto: "Hacer pequeñas compras navideñas" }
    ],
    condiciones: [
      "Puedes elegir todas las opciones que quieras (sí, todas).",
      "Incluye abrazos ilimitados, fotitos juntos y un novio muy feliz.",
      "Válido solo para {nombre}. Intransferible y sin fecha de vencimiento."
    ],
    firma: "Tu elfo personal, {remitente}",
    musica: "musica/dia9.mp3", musicaBucle: true },

  { dia: 10, tipo: "memoria", titulo: "Encuentra nuestros recuerdos",
    intro: "Voltea las cartitas de dos en dos y encuentra las parejas, mi amorcito. Detrás de cada una hay un recuerdo nuestro 💕",
    pares: [
      { foto: "fotos/dia10/01.jpg", mensaje: "¡Nuestra primera cita, mi amorcito! Ese día, tomándote de la mano, supe que ya no quería soltarte nunca." },
      { foto: "fotos/dia10/03.jpg", mensaje: "Un besito tuyo, mi amor… y todo lo demás deja de importar." },
      { foto: "fotos/dia10/07.jpg", mensaje: "La boda de mi hermana: no podía dejar de mirarte de lo hermosa que estabas, mi princesa." },
      { foto: "fotos/dia10/09.jpg", mensaje: "Nuestro San Valentín y tu anillito: mi promesa de que siempre te voy a elegir a ti, mi amorcito." },
      { foto: "fotos/dia10/12.jpg", mensaje: "Mi cumpleaños: el mejor regalo de todos fue tenerte a mi lado, mi vida." },
      { foto: "fotos/dia10/15.jpg", mensaje: "Nuestra primera Navidad juntitos… y ahora vamos por la segunda, mi amor 🎄" }
    ],
    final: "¡Encontraste todos nuestros recuerdos, mi amorcito! Y así como en este juego, yo siempre voy a buscarte y siempre te voy a encontrar: en cada foto, en cada recuerdo y en cada día que todavía nos falta vivir juntitos.",
    firma: "Siempre tuyo, {remitente}",
    musica: "musica/dia10.mp3", musicaBucle: true },

  { dia: 11, tipo: "camara", titulo: "Mi favorita de ti",
    video: "fotos/dia11/videito.mp4",
    pie: "Mi favorita 💕",
    cita: "¡Hoy es nuestra cita, mi amorcito! 🍗 Te veo a las 4 p. m. 💕",
    citaFecha: "2026-12-11",
    mensaje: "Mi amorcito: de todas las fotos y videos que tengo de ti, este es mi favorito. Porque aquí eres tú, tal cual: natural, preciosa, con esa mirada que me desarma y esa sonrisita que me roba el corazón cada vez.\n\nLo veo una y otra vez, y siempre pienso lo mismo: no puedo creer que la chica más hermosa del mundo me haya elegido a mí.\n\nTe amo, {nombre}. Hoy, mañana y todos los días de mi vida.",
    firma: "Tu {remitente} ❤︎",
    musica: "musica/dia11.mp3", musicaBucle: true },

  { dia: 12, tipo: "pergamino", titulo: "Una carta para ti",
    saludo: "Mi vida hermosa:",
    parrafos: [
      "Aún me asombra lo veloz que el tiempo aprendió a volar desde que camina de tu mano. Lo nuestro no se cuenta en días, sino en sonrisas, en latidos compartidos, en instantes que guardo como tesoros eternos.",
      "¿Recuerdas cómo empezó todo? Fue el día en que me escribiste después de «hacerte hate» por no ayudarme a tiempo en el examen de inglés… amor, llegaste cuando todo ya había terminado, jajaja. Quién diría que de ese pequeño caos nacería el amor más grande que he conocido.",
      "Desde nuestras primeras conversaciones sentí una chispa distinta, algo que nunca antes había vivido. Tal vez algunos me llamen loco, pero yo sé lo que sentí: todo fluyó como si nuestras almas ya se conocieran desde otra vida. Hablar contigo iluminaba mis días más oscuros; fuiste la calma después de la tormenta, la luz exacta cuando más la necesitaba.",
      "Sin darme cuenta, comencé a extrañarte. Y llegó el momento en que me enamoré de ti sin haberte visto, sin besarte, sin tocarte. Me enamoré de tu esencia, de tu forma de ser, de tu verdad. Me enamoré de {nombre}. Fue el amor más puro, porque nació del alma antes que del cuerpo. Quería descubrir quién era la chica que entró en mi corazón sin permiso y decidió quedarse, creciendo hasta llenarlo por completo. Hoy lo digo sin miedo: soy más tuyo que mío.",
      "Y entonces llegó el día en que por fin te vi. Estaba nervioso, feliz, asustado, emocionado… un universo entero de sentimientos chocando dentro de mí. Pero bastó mirarte para saberlo: me enamoré otra vez. Todo explotó como un big bang, y de ahí nació un amor inmenso, fuerte y verdadero. No pude evitarlo y te robé un beso… tus labios fueron el paraíso: dulces, suaves, eternos. Tomarte de la mano y verte sonrojar es una de las imágenes más hermosas de mi vida.",
      "Caminábamos juntos, y cada beso era una promesa silenciosa: yo ya era tuyo, y mi corazón te pertenecía. Bajo la luna y las estrellas, solos tú y yo, sentí que reescribíamos el cielo. En ese instante entendí que siempre creí en la existencia de la mitad del alma… y que eras tú. Llegaste en el momento perfecto, en el tiempo exacto, y desde entonces solo quiero una cosa: pasar mi vida a tu lado.",
      "Nunca olvidaré el día en que, un poco loco y un poco romántico como soy, te pregunté con mi laptop: «¿Quieres ser mi novia?». Dijiste que sí, sin dudarlo. Con esa sola palabra comenzó nuestra historia, y ahí confirmé que estábamos destinados a encontrarnos.",
      "Pero esta carta también es para decirte algo que me nace del corazón, amorcito: gracias. Gracias por quedarte a mi lado en los momentos más complicados de estos últimos meses. Sé que me comporté como un tonto, que fui infantil e inmaduro contigo, y que no merecías nada de eso. Me duele haberte hecho pasar por esos días, y te pido perdón con toda mi alma. No va a volver a ocurrir.",
      "Pudiste irte, y aun así decidiste quedarte y darme una oportunidad más para redimirme. Eso jamás lo voy a olvidar, y te prometo que no te vas a arrepentir de esa decisión. Voy a seguir mejorando cada día, por ti y por nosotros, hasta convertirme en la mejor versión de mí mismo. Voy a ser más atento, más cariñoso y más maduro, y voy a cumplir cada una de mis promesas. Tal vez no soy el mejor con las palabras, amor, pero quiero que mis actos te lo demuestren todos los días.",
      "Hoy, aunque a veces estemos lejos y cerca al mismo tiempo, te extraño siempre. Pero sé que un día viviremos bajo un mismo techo, bajo la misma luna que fue testigo de nuestro amor, bajo el mismo cielo estrellado que nos vio entregarnos el alma. Algún día seremos esposos, tendremos nuestro hogar y nuestros hijos, y les contaremos cómo nació nuestro amor en un mundo donde amar parece olvidado. Porque nosotros somos amor verdadero.",
      "Te prometo caminar contigo en las buenas y en las malas, celebrar tus logros como si fueran míos y ayudarte a cumplir cada uno de tus sueños, porque tus metas también son mi felicidad.",
      "Gracias por existir, por amarme, por tenerme paciencia y por ser mi mundo entero. Te amo más que ayer y menos que mañana, con todo lo que soy y con todo lo que seré. Sigamos de la mano, mi {nombre} hermosa, escribiendo juntos los capítulos más bonitos de nuestra eterna historia.",
      "Te amo, mi vida. Mi amor, mi hogar, mi razón de vivir. 💖"
    ],
    firma: "Tuyo hoy y siempre, {remitente}",
    musica: "musica/dia12.mp3", musicaBucle: true },

  { dia: 13, tipo: "corona", titulo: "Mi reina",
    foto: "fotos/dia13/reina.jpg",
    intro: "Toca cada joyita de la corona, mi amorcito. Cada una guarda algo que Dios puso en ti 💎",
    joyas: [
      { color: "#e0245e", verso: "Su estima sobrepasa largamente a la de las piedras preciosas.", cita: "Proverbios 31:10",
        texto: "Así eres tú, mi amorcito: vales más que todos los tesoros del mundo, y yo tengo la dicha de tenerte." },
      { color: "#1fae7a", verso: "Fuerza y honor son su vestidura.", cita: "Proverbios 31:25",
        texto: "Eres una leona, una guerrera que nunca se rinde. Admiro tu fuerza todos los días, mi amor." },
      { color: "#2f6fe0", verso: "Abre su boca con sabiduría, y la ley de clemencia está en su lengua.", cita: "Proverbios 31:26",
        texto: "Siempre tienes una palabra bonita y sabia para mí, sobre todo cuando más la necesito. Gracias por eso, mi vida." },
      { color: "#9b4ddb", verso: "Considera los caminos de su casa, y no come el pan de balde.", cita: "Proverbios 31:27",
        texto: "Eres una hija maravillosa, atenta con tu familia y siempre proactiva… ¡y encima cocinas riquísimo, mi amorcito!" },
      { color: "#7fd6ff", verso: "La mujer que teme a Jehová, esa será alabada.", cita: "Proverbios 31:30",
        texto: "Tu fe es lo más hermoso de ti. Me acercas a Dios y me haces querer ser mejor cada día." }
    ],
    versiculo: "Muchas mujeres hicieron el bien; mas tú sobrepasas a todas.",
    citaFinal: "Proverbios 31:29",
    mensaje: "Mi reina hermosa: de todas las mujeres del mundo, Dios te puso a ti en mi camino. Y cada día confirmo que tú las sobrepasas a todas: en belleza, en fuerza, en bondad y en fe. Esta corona es tuya, porque para mí siempre vas a ser mi reina.",
    firma: "Tu súbdito más enamorado, {remitente} 👑",
    musica: "musica/dia13.mp3", musicaBucle: true },

  { dia: 14, tipo: "cumple", titulo: "¡Hoy es tu día!", edad: 22, musica: "musica/dia14.mp3", musicaBucle: true,
    deseo: "Pide un deseo, mi amorcito… y sopla tus 22 velitas 🎂",
    globos: [{"foto": "fotos/dia14/01.jpg", "deseo": "Que este nuevo año cumplas cada uno de tus sueños, mi amorcito."}, {"foto": "fotos/dia14/02.jpg", "deseo": "Que nunca te falte una razón para sonreír… y que yo sea muchas de ellas."}, {"foto": "fotos/dia14/03.jpg", "deseo": "Que Dios te llene de salud, de paz y de bendiciones cada día."}, {"foto": "fotos/dia14/04.jpg", "deseo": "Que sigas siendo esa guerrera que nunca se rinde, mi leona hermosa."}, {"foto": "fotos/dia14/05.jpg", "deseo": "Que todas tus metas se hagan realidad, una por una."}, {"foto": "fotos/dia14/06.jpg", "deseo": "Que este año esté lleno de risas, aventuras y momentos bonitos juntitos."}, {"foto": "fotos/dia14/07.jpg", "deseo": "Que nunca dudes de lo hermosa y especial que eres, mi reina."}, {"foto": "fotos/dia14/08.jpg", "deseo": "Que tu familia esté siempre sana y feliz a tu lado."}, {"foto": "fotos/dia14/09.jpg", "deseo": "Que cada día te sientas amada… porque lo eres, muchísimo."}, {"video": "fotos/dia14/video.mp4", "deseo": "Y que celebremos juntitos este y todos tus cumpleaños, mi amor 🎂"}],
    saludo: "Feliz cumpleaños, mi amorcito hermoso:",
    carta: [{"texto": "Hoy es el día más importante del año para mí. Hace 22 años, un 14 de diciembre, Dios decidió regalarle al mundo a la mujer más hermosa, dulce y valiente que he conocido… y años después me hizo el regalo más grande de mi vida: ponerte en mi camino."}, {"texto": "Por eso tu cumpleaños siempre va a ser mi festividad más importante, más que cualquier otra fecha del calendario. Porque celebrar tu vida es celebrar la razón de mi felicidad."}, {"verso": "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.", "cita": "Salmos 139:14", "nota": "Cada vez que te miro entiendo este versículo: eres una obra maravillosa de Dios."}, {"texto": "Te amo demasiado, mi vida. Te amo como dice la Biblia: con un amor paciente y bondadoso, que todo lo cree, todo lo espera y todo lo soporta. Un amor que no se cansa, que no se rinde y que crece un poquito más cada día que paso a tu lado."}, {"verso": "Ponme como un sello sobre tu corazón, como una marca sobre tu brazo; porque fuerte es como la muerte el amor.", "cita": "Cantares 8:6", "nota": "Así de fuerte es lo que siento por ti: estás sellada en mi corazón para siempre."}, {"texto": "Le pido a Dios que te proteja y te bendiga siempre; que te guarde en cada paso que des, que te llene de salud, de paz y de alegría, y que haga realidad cada sueño de tu corazón."}, {"verso": "Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.", "cita": "Números 6:24-26"}, {"texto": "Gracias por existir, por ser como eres y por dejarme amarte. Hoy y siempre voy a estar a tu lado, celebrando tu vida como el regalo más grande que Dios me ha dado. ¡Feliz cumpleaños, mi reina hermosa! Te amo con todo mi corazón."}],
    vales: [{"icono": "🤗", "texto": "Un abrazo de 10 minutos sin soltarte"}, {"icono": "💆‍♀️", "texto": "Un masajito en los hombros"}, {"icono": "🦶", "texto": "Un masajito en tus piecitos"}, {"icono": "😘", "texto": "Una lluvia de 100 besitos"}, {"icono": "💇‍♀️", "texto": "Peinarte el cabello mientras me cuentas tu día"}, {"icono": "📸", "texto": "Una sesión de fotos donde tú eres la modelo y yo tu fotógrafo"}, {"icono": "🎶", "texto": "Una canción cantada por mí, solo para ti"}, {"icono": "💌", "texto": "Una carta escrita a mano por mí"}, {"icono": "📵", "texto": "Una tarde entera escuchándote, sin mirar el celular"}, {"icono": "🚶‍♀️", "texto": "Una caminata de la mano a donde tú quieras"}],
    firma: "Con todo mi amor, hoy y siempre, {remitente}" },

  { dia: 15, tipo: "raspa", titulo: "Mitad de camino, mi amor",
    musica: "musica/dia15.mp3", musicaBucle: true,
    intro: "Ya vamos por la mitad de diciembre, mi amorcito… y hoy tienes un premio esperándote. Raspa la tarjeta con tu dedito ✨",
    foto: "fotos/dia15/foto.jpg",
    premioTitulo: "¡Ganaste una salida conmigo!",
    premioTexto: "Al lugar que tú quieras y el día que tú quieras, mi amor. Yo pongo los abrazos, los besitos y todo mi corazón 💕",
    pie: "Esta tarjeta siempre tiene premio, porque la que gana eres tú 💕",
    mensaje: "Mi amorcito {nombre}, ya llegamos a la mitad de diciembre y yo sigo enamorándome de ti como el primer día… o quizás más, porque cada día descubro algo nuevo en ti que me hace amarte un poquito más.\n\nEsta tarjeta estaba hecha para que siempre ganes, porque te mereces todo lo bonito de este mundo. Pero si te soy sincero, el verdadero ganador soy yo: Dios me dio el premio más grande cuando te puso en mi vida, y no lo cambiaría por nada.\n\nAsí que prepárate, mi reina, porque esta salida va a ser solo para ti: para tomarte de la mano, mirarte bonito, hacerte reír y llenarte de fotitos juntos. Gracias por caminar este diciembre a mi lado. Lo que falta del mes, y de la vida, lo quiero vivir contigo.",
    condiciones: [
      "Válido cualquier día, mi amor, y no se vence nunca.",
      "Incluye ir de la manito todo el camino y muchas fotitos juntos.",
      "Yo invito, tú solo trae esa sonrisa hermosa que me encanta.",
      "Se puede canjear otra vez si me lo pides con un besito 😘"
    ],
    botonCanjear: "Canjear mi salida 💌",
    mensajeWhatsApp: "¡Amorcito! 🎟️ Raspé mi tarjeta del día 15 y me gané una salida contigo 💕 ¿Cuándo nos vamos?",
    firma: "El hombre más afortunado del mundo por tenerte, {remitente}" },

  { dia: 16, tipo: "mapa", titulo: "El mapa de nuestra historia",
    musica: "musica/dia16.mp3", musicaBucle: true,
    intro: "Mi amorcito, este es el mapa de los lugares donde fuimos felices. Toca el corazoncito que late para ir a la primera parada 💕",
    lugares: [
      { x: 55, y: 332, icono: "🍟", nombre: "La universidad y la salchipapa", foto: "fotos/dia2/01.jpg", recuerdo: "Donde empezó todo",
        mensaje: "Aquí empezó nuestra historia, mi amorcito: primero en la universidad y después compartiendo una salchipapa. Yo estaba nerviosísimo, pero mi corazón ya sabía que eras tú." },
      { x: 160, y: 342, icono: "🌳", nombre: "Parque Lambramani", foto: "fotos/dia2/02.jpg", recuerdo: "Nuestra segunda cita",
        mensaje: "Caminando por el Parque Lambramani descubrí que tu mano encaja perfecto con la mía. Desde ese día, cualquier camino es bonito si lo recorro contigo, mi amor." },
      { x: 250, y: 316, icono: "🎬", nombre: "El cine", foto: "fotos/dia2/08.jpg", recuerdo: "Demon Slayer juntitos",
        mensaje: "La película estaba buenísima, pero te confieso que más de una vez te miré a ti en vez de la pantalla. Mi escena favorita siempre eres tú." },
      { x: 150, y: 280, icono: "🎂", nombre: "Mi casa, en mi cumpleaños", foto: "fotos/dia2/12.jpg", recuerdo: "El mejor regalo",
        mensaje: "Fue la primera vez que llevé a una chica a mi casa, y no era cualquier chica: eras tú, mi amorcito. No hubo regalo más bonito que tenerte ahí conmigo." },
      { x: 52, y: 236, icono: "🌄", nombre: "Mirador de Yanahuara", foto: "fotos/dia2/13.jpg", recuerdo: "Arequipa a nuestros pies",
        mensaje: "Con toda la ciudad de fondo y sus arcos de sillar, yo solo tenía ojos para ti. La vista más hermosa de Arequipa eres tú, mi reina." },
      { x: 98, y: 168, icono: "🪁", nombre: "Volando cometas", video: "fotos/dia2/cometas.mp4", recuerdo: "Uno de nuestros días más divertidos",
        mensaje: "¡Cómo nos reímos ese día! Corriendo, enredando los hilos y viendo las cometas bailar frente al Misti. Contigo me siento así, mi amorcito: libre, feliz y volando bien alto." },
      { x: 222, y: 214, icono: "⛲", nombre: "Plaza de Armas", foto: "fotos/dia2/10.jpg", recuerdo: "Nuestro paseo favorito",
        mensaje: "Pasear contigo por la Plaza de Armas, entre las luces y la Catedral, es de mis planes favoritos. Arequipa se pone más bonita cuando camino a tu lado." },
      { x: 238, y: 122, icono: "💍", nombre: "San Valentín", foto: "fotos/dia2/09.jpg", recuerdo: "El día del anillo",
        mensaje: "El Día de los Enamorados te di un anillo, y con él te entregué una promesa, mi amor: quiero seguir eligiéndote todos los días de mi vida." }
    ],
    final: { x: 160, y: 58, titulo: "Todos mis caminos me llevan a ti",
      mensaje: "Mi amor {nombre}, en este mapa están algunos de los lugares donde fuimos felices, pero el lugar más especial de todos no aparece en ningún mapa: es tu corazón. Ahí es donde quiero vivir siempre.\n\nNo importa si es una salchipapa, el Parque Lambramani, un cine o un cerro lleno de cometas: cualquier rincón de Arequipa se vuelve mi lugar favorito cuando estás tú. Y todavía nos faltan muchísimos lugares por descubrir juntitos.\n\nGracias por cada paseo, cada risa y cada recuerdo, mi amorcito. Que Dios siga guiando nuestros pasos, para que nuestro camino siempre sea el mismo." },
    firma: "Tu compañero de aventuras, hoy y siempre, {remitente}" },

  { dia: 17, tipo: "playlist", titulo: "Canciones que me recuerdan a ti",
    intro: "Mi amorcito, te grabé un casete con canciones que me hacen pensar en ti. Toca una y escúchala conmigo 🎧",
    etiqueta: "Para mi amorcito {nombre} ♡",
    canciones: [
      { titulo: "Atado a tu amor", artista: "Chayanne", audio: "musica/dia17/01.mp3",
        porque: "«Ponme como un sello sobre tu corazón» (Cantares 8:6). Así me siento contigo, mi amorcito: atado a ti, y feliz de no querer soltarme nunca." },
      { titulo: "A Thousand Years", artista: "John Michael Howell", audio: "musica/dia17/02.mp3",
        porque: "«El amor es paciente» (1 Corintios 13:4). Yo te habría esperado mil años, mi amor… y te volvería a elegir mil años más." },
      { titulo: "Burbujas de amor", artista: "Juan Luis Guerra", audio: "musica/dia17/03.mp3",
        porque: "Si pudiera, me volvería burbujita para quedarme pegadito a ti. Contigo hasta lo más simple se vuelve dulce y divertido, mi amorcito." },
      { titulo: "Tú", artista: "Noelia", audio: "musica/dia17/04.mp3",
        porque: "Como escribió Neruda: «te amo sin saber cómo, ni cuándo, ni de dónde». Así llegaste tú, mi amor, y desde entonces todo es tú." },
      { titulo: "Rewrite the Stars", artista: "James Arthur y Anne-Marie", audio: "musica/dia17/05.mp3",
        porque: "Si hiciera falta, reescribiría las estrellas para que todas terminen en tu nombre. Pero no hace falta: lo nuestro lo escribió Dios, y Él no se equivoca." },
      { titulo: "Heaven", artista: "Bryan Adams", audio: "musica/dia17/06.mp3",
        porque: "Con esta canción giró nuestro tocadiscos del día 4… porque contigo descubrí que un pedacito de cielo cabe en uno de tus abrazos, mi reina." },
      { titulo: "Locked Away", artista: "R. City feat. Adam Levine", audio: "musica/dia17/07.mp3",
        porque: "«Las muchas aguas no podrán apagar el amor» (Cantares 8:7). Aunque un día no tuviera nada, sé que te tendría a ti, y con eso me basta, mi amorcito." },
      { titulo: "Monalisa", artista: "Alkilados", audio: "musica/dia17/08.mp3",
        porque: "Ni Da Vinci pintó una sonrisa tan bonita como la tuya. Mi obra de arte favorita no está en un museo, mi amor: está a mi lado." },
      { titulo: "Solamente tú", artista: "Pablo Alborán", audio: "musica/dia17/09.mp3",
        porque: "Como dijo Bécquer: «¿Qué es poesía? Poesía… eres tú». Entre tanta gente en el mundo, mi corazón solo sabe decir tu nombre." },
      { titulo: "Home", artista: "Edith Whiskers", audio: "musica/dia17/10.mp3",
        porque: "Dicen que el hogar no es un lugar, sino una persona. El mío eres tú, mi amorcito: donde estés tú, ahí quiero estar yo." },
      { titulo: "Elements", artista: "John Michael Howell y ZVC", audio: "musica/dia17/11.mp3",
        porque: "«A dondequiera que tú fueres, iré yo» (Rut 1:16). Contigo todo encuentra su lugar, mi amor, como si el mundo entero se acomodara cuando estás cerca." },
      { titulo: "Just the Way You Are", artista: "Bruno Mars", audio: "musica/dia17/12.mp3",
        porque: "«Toda tú eres hermosa, amada mía, y en ti no hay mancha» (Cantares 4:7). No cambies nada, mi reina: te amo tal y como eres." }
    ],
    notaDespues: 3,
    finalTitulo: "Tú eres mi canción favorita",
    mensaje: "Mi amorcito {nombre}, cada una de estas canciones tiene un pedacito de ti. Algunas me hacen sonreír, otras me hacen extrañarte y otras me recuerdan lo afortunado que soy de tenerte.\n\nPero si tuviera que quedarme con una sola melodía para toda la vida, elegiría el sonido de tu risa. Esa es mi canción favorita, la que nunca me canso de escuchar.\n\nGracias por ponerle música a mis días, mi amor. Te seguiré dedicando canciones toda la vida.",
    firma: "Tu DJ enamorado, {remitente} 🎧" },

  { dia: 18, tipo: "diario", titulo: "La primera vez que te vi",
    musica: "musica/dia18.mp3", musicaBucle: true,
    intro: "Mi amorcito, hoy te dejo leer una página muy especial de mi diario. Toca el candadito para abrirlo 🔐",
    tapa: "Mi diario", tapaSub: "Lo que pensé la primera vez que te vi",
    paginas: [
      { titulo: "Antes de conocerte",
        parrafos: [
          "Querido diario:",
          "Hoy por fin voy a conocerla. A {nombre}, la chica con la que hablo todos los días por mensajes y que, sin haber visto nunca su sonrisa en persona, ya se robó mi corazón.",
          "Me enamoré primero de su forma de pensar, de su bondad y de su dulzura. Con ella las horas se pasan volando, y cuando no me escribe la extraño muchísimo.",
          "Hay algo que no le he contado a nadie: hace años soñé con una chica a la que no le podía ver la cara, pero a la que amaba con todo mi corazón. Cada vez que hablo con ella siento esa misma paz… y empiezo a creer que esa chica siempre fue ella."
        ] },
      { titulo: "El gran día",
        parrafos: [
          "Me preparé como nunca: mi mejor ropa, un buen baño, perfume… y hasta me peiné, que ya es mucho decir.",
          "Mi mamá fue la primera en saberlo. Me dio veinte soles para invitarle algo, y salí de casa sintiendo que llevaba la misión más importante de mi vida.",
          "Llegué a la universidad demasiado temprano, y eso fue un error: me dio tiempo para pensar tonterías. ¿Y si no le gusto? ¿Y si no estoy a su altura?",
          "Y entonces apareció. Diario, era muchísimo más hermosa de lo que había imaginado. Me quedé sin palabras, con el corazón queriendo salirse del pecho.",
          "Había hecho una promesa, y las promesas se cumplen: junté todo mi valor y le di nuestro primer beso. Por unos segundos, el mundo entero desapareció."
        ] },
      { titulo: "Esta noche",
        parrafos: [
          "Después caminamos de la mano, hablamos y nos reímos como si nos conociéramos de toda la vida.",
          "Ella quería ir a Lambramani, pero el presupuesto de este humilde enamorado solo alcanzaba para unas salchipapas. Y te juro, diario, que nunca unas salchipapas me supieron tan ricas.",
          "En el carro de regreso me quedé mirando por la ventana sin poder creerlo: la chica de mis mensajes, de mis pensamientos y de mis sueños… era real.",
          "Hoy me voy a dormir sonriendo, porque viví uno de los días más felices de mi vida. Y porque ya no tengo ninguna duda: estoy completamente enamorado de ella."
        ] }
    ],
    foto: "fotos/dia2/01.jpg", pieFoto: "Nuestra primera salida 🍟",
    cierreTitulo: "Y desde ese día…",
    mensaje: "Mi amorcito {nombre}, eso fue lo que pensé la primera vez que te vi. Y aunque ha pasado el tiempo, cada vez que te veo llegar siento exactamente lo mismo: los mismos nervios bonitos, la misma emoción y el mismo amor… solo que cada día un poquito más grande.\n\nGracias por convertir aquel sueño en mi realidad favorita, mi amor. Si pudiera volver a ese día, haría todo igualito, solo para volver a encontrarte.",
    firma: "El chico nervioso de los veinte soles, hoy y siempre tuyo, {remitente}" },

  { dia: 19, tipo: "trineo", titulo: "El trineo del amor",
    musica: "musica/dia19.mp3", musicaBucle: true,
    intro: "Mi amorcito, Santa dejó caer regalitos del cielo… ¡y algunos gatitos traviesos! Mueve el trineo con tu dedito y atrápalos todos 🛷✨",
    meta: 30,
    leyenda: [
      "😻 Panshito y Michu: +3",
      "💍 Anillitos de oro y ⌚ relojes dorados: +2",
      "💄 💅 🪞 🎀 👠 🎁 Cositas para mi reina: +1",
      "⚫ ¡Cuidado con los carboncitos!: −2",
      "Junta 30 puntos y gana un premio, mi amor 💕"
    ],
    premioTitulo: "¡Ganaste, mi amor! 🎉",
    foto: "fotos/dia2/03.jpg", pieFoto: "Mi premio favorito: tus besitos 💋",
    mensaje: "Mi amorcito {nombre}, atrapaste todos los regalitos, pero el regalo más grande ya lo tengo yo: tú. No necesito relojes de oro, porque cada minuto a tu lado ya vale más que cualquier tesoro.\n\nY esos anillitos dorados que caían del cielo… guárdalos en tu corazón, porque sueño con que algún día, si Dios quiere, uno de verdad brille en tu mano.\n\nGracias por llenar mi vida de color, de risas y de gatitos naranjas. Te amo con todo mi corazón, mi reina.",
    firma: "Tu Santa personal, {remitente} 🎅" },

  { dia: 20, tipo: "adviento", titulo: "Así es el amor",
    musica: "musica/dia20.mp3", musicaBucle: true,
    intro: "Mi amorcito, hoy es el cuarto domingo de Adviento. Enciende las velitas de nuestra corona, y cada una te contará cómo es el amor que Dios nos regaló 🕯️",
    cita: "1 Corintios 13:4-7",
    velas: [
      { verso: "El amor es sufrido, es benigno;", cita: "1 Corintios 13:4",
        frase: "Tu paciencia es un abrigo en mis inviernos, mi amor. Aunque a veces te hago enojar, tu corazón vuelve a la calma como el mar después de la tormenta, y juntos siempre encontramos el camino de regreso a nosotros." },
      { verso: "el amor no tiene envidia, el amor no es jactancioso, no se envanece; no hace nada indebido, no busca lo suyo;", cita: "1 Corintios 13:4-5",
        frase: "Me tratas con una ternura que a veces siento no merecer. En tus manos, hasta mis días grises se vuelven suaves. No competimos ni llevamos cuentas: somos el mejor team, tú y yo, de la mano de Dios." },
      { verso: "no se irrita, no guarda rencor;", cita: "1 Corintios 13:5",
        frase: "Me has perdonado más veces de las que puedo contar, y cada perdón tuyo fue una puerta abierta para volver a empezar. Tú no guardas rencor, mi vida: guardas esperanza. Y yo guardo para siempre la gratitud de que me sigas eligiendo." },
      { verso: "no se goza de la injusticia, mas se goza de la verdad.", cita: "1 Corintios 13:6",
        frase: "Y la verdad, mi reina, es esta: amo tu carácter fuerte, tus enojitos de reñegoncita y tu forma de ser tan tuya. No te quiero distinta; te quiero entera, con tu fuego y con tu dulzura, porque así te hizo Dios y así te amo yo." },
      { verso: "Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.", cita: "1 Corintios 13:7",
        frase: "Cuando mis inseguridades me hacen dudar, tú crees en mí. Cuando me caigo, me das ánimo para levantarme. Gracias a ti soy mejor novio y mejor persona cada día. Tu amor todo lo espera… y yo espero pasar toda mi vida a tu lado." }
    ],
    foto: "fotos/dia20/foto.jpg", pieFoto: "Mi mejor team, mi mejor todo 💋",
    oracion: "Señor, gracias por el amor que encendiste entre nosotros. Enséñanos a amarnos como Tú nos amas: con paciencia, con ternura y con perdón. Que nuestra luz nunca se apague y que Tú siempre estés en el centro de nuestra historia. Amén.",
    mensaje: "Mi amorcito {nombre}, en esta corona encendiste cinco velitas, pero tú enciendes mil luces en mí cada día. Contigo entendí que el amor del que habla la Biblia no es solo un versículo bonito: es la forma en que tú me amas.\n\n«Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor» (1 Corintios 13:13). Y mi mayor amor, mi vida, eres tú.",
    firma: "Tuyo, en este amor que Dios encendió, {remitente}" },

  { dia: 21, tipo: "solsticio", titulo: "Un día entero pensando en ti",
    musica: "musica/dia21.mp3", musicaBucle: true,
    intro: "Mi amorcito, hoy es el día más largo del año en Perú, el día con más luz… y aun así sus horas no me alcanzan para pensar en ti. Arrastra el sol y acompáñame en mi día ☀️",
    horas: [
      { hora: "6:00 a. m.", corta: "6 am", icono: "🌅",
        texto: "Abro los ojos y lo primero que aparece en mi mente eres tú. Antes que el sol, ya me ilumina la idea de escuchar tu voz y leer tu «buenos días, mi amor»." },
      { hora: "8:00 a. m.", corta: "8 am", icono: "☕",
        texto: "Mientras empieza el día me pregunto si ya desayunaste, si dormiste bien, si estás sonriendo. Quisiera estar ahí para servirte algo rico y robarte el primer besito de la mañana." },
      { hora: "11:00 a. m.", corta: "11 am", icono: "🛍️",
        texto: "Sueño con acompañarte a donde sea: a comprar tus cositas, a cargar tus bolsas mientras tú eliges, a caminar sin prisa. No me importa el lugar, mi amor; me importa ir de tu mano." },
      { hora: "1:00 p. m.", corta: "1 pm", icono: "☀️",
        texto: "El sol está en lo más alto, pero ni así brilla como tu carita. Extraño tu risa y esas palabras tuyas, «mi amor, te amo», que me arreglan cualquier día." },
      { hora: "4:00 p. m.", corta: "4 pm", icono: "✈️",
        texto: "En la tarde te imagino a mi lado y me lleno de planes: viajes, cenas, aventuras y fotitos; momentos que todavía no vivimos pero que ya sueño contigo. Quiero hacerlo absolutamente todo contigo." },
      { hora: "6:30 p. m.", corta: "6:30 pm", icono: "🌇",
        texto: "El cielo se pinta de rosa y dorado, y pienso en la suavidad de tu piel, en tus abrazos que me dan paz, en la dulzura de tus labios. No hay atardecer más bonito que el que veo en tus ojos." },
      { hora: "10:00 p. m.", corta: "10 pm", icono: "🌙",
        texto: "Antes de dormir le doy gracias a Dios por ti. Eres la mujer virtuosa de la que habla la Biblia, la más perfecta para mí. Me duermo feliz, loquito por ti, contando las horas para volver a verte." }
    ],
    mensaje: "Mi amorcito {nombre}, ya ni sé cómo explicarte todo lo que siento por ti. Estoy loquito, enamorado y feliz de que seas mi novia. De la mañana a la noche, cada minuto tiene un lugarcito para ti en mis pensamientos… y todo mi corazón es tuyo las 24 horas. Por eso, mañana quiero empezar el día consintiéndote:",
    valeTitulo: "Vale por un desayunito hecho por mí 🍳",
    video: "fotos/dia21/video.mp4",
    valeTexto: "Preparado con mis propias manos y todo mi amor. Incluye algo rico (no soy chef, pero le pondré muchísimo cariño 😅), un juguito o cafecito, besitos de postre y un novio feliz de consentirte, mi reina.",
    botonCanjear: "Canjear mi desayunito 💌",
    mensajeWhatsApp: "¡Amorcito! ☀️ Quiero canjear mi vale del día 21: un desayunito hecho por ti 🍳☕💕",
    firma: "Tu enamorado de las 24 horas, {remitente}" },

  { dia: 22, tipo: "puzzle", titulo: "Las piezas de nosotros",
    musica: "musica/dia22.mp3", musicaBucle: true,
    intro: "Mi amorcito, esta foto se rompió en pedacitos… ¿me ayudas a armarla? Toca dos piezas para cambiarlas de lugar 🧩",
    foto: "fotos/dia22/foto.jpg", pieFoto: "Frente a la Catedral, tú y yo 🤍",
    finalTitulo: "Tú completas mi vida",
    mensaje: "Mi amorcito {nombre}, cada pieza de este rompecabezas estaba fuera de su lugar hasta que tus manos la acomodaron. Así estaba mi vida antes de ti: llena de pedacitos sueltos que no sabían dónde encajar.\n\nY llegaste tú. Con tu sonrisa, tu ternura y tu fe, fuiste acomodando todo con paciencia, hasta que un día me miré y entendí que por fin todo tenía sentido. Tú eres la pieza que me faltaba, la que nadie más en el mundo podría reemplazar.\n\nEsta foto es frente a la Catedral, ese lugar donde un día, de tu mano, mi corazón se adelantó unas páginas de nuestra historia y soñó con un futuro contigo. Todavía lo sueño, mi amor: que un día Dios termine de armar nuestro rompecabezas frente a Su altar.\n\nHasta entonces, quiero seguir encajando contigo en cada abrazo, en cada beso y en cada día. Te amo con todo lo que soy.",
    firma: "Tu pieza perfecta, hoy y siempre, {remitente}" },

  { dia: 23, tipo: "sopa", titulo: "Palabras que te nombran",
    musica: "musica/dia23.mp3", musicaBucle: true,
    intro: "Mi amorcito, escondí aquí pedacitos de nosotros 🔤 Desliza el dedo sobre cada palabra (o toca la primera y la última letra) y descubre qué dicen las letras que sobran…",
    filas: ["MAAIPRINCESA", "PMCNOROAELPZ", "AOBOIGNTEAST", "NRUEALNYPMMO", "SCPRSELIABIR", "HIDAIIHOSRCA", "ITILACTTEAHB", "TOONLMPOEMUR", "OMIACOMETASA", "EESCHICLENMZ", "RRPROMESAIEO", "CATEDRALDIOS"],
    palabras: [
      { p: "MICHU", v: "Michu", e: "🐱", m: "Nuestro Michu, el gatito más consentido… casi tanto como tú, mi amor." },
      { p: "PANSHITO", v: "Panshito", e: "🐈", m: "Panshito y yo tenemos algo en común: los dos vivimos enamorados de ti." },
      { p: "AMORCITO", v: "Amorcito", e: "💕", m: "Te digo así porque eres el amor más dulce de mi vida, chiquito de nombre pero inmenso en mi corazón." },
      { p: "PRINCESA", v: "Princesa", e: "👑", m: "Princesa de Dios y de mi corazón. Siempre te voy a tratar como la hija del Rey que eres." },
      { p: "REINA", v: "Reina", e: "👸", m: "Mi reina, mi mayor orgullo es cuidarte y consentirte toda la vida." },
      { p: "ANILLO", v: "Anillo", e: "💍", m: "Un día habrá un anillo dorado en tu mano… y ese día seré el hombre más feliz del mundo." },
      { p: "TEAMO", v: "Te amo", e: "❤️", m: "Las dos palabras que más me gusta decirte, y que más me derrite escuchar de tu boquita." },
      { p: "CHICLE", v: "Chicle", e: "🍬", m: "Soy tu chicle, pegadito a ti para siempre. No pienso despegarme jamás." },
      { p: "SALCHIPAPA", v: "Salchipapa", e: "🍟", m: "Nuestra primera cita: solo me alcanzaba para salchipapas… y aun así fue la cena más perfecta de mi vida." },
      { p: "LAMBRAMANI", v: "Lambramani", e: "🌳", m: "El parque donde caminamos de la mano y el tiempo siempre se nos hacía cortito." },
      { p: "CATEDRAL", v: "Catedral", e: "⛪", m: "Donde entramos juntos a darle gracias a Dios por nosotros dos." },
      { p: "COMETAS", v: "Cometas", e: "🪁", m: "El día de las cometas me reí como nunca… y me enamoré de ti un poquito más." },
      { p: "EMOLIENTE", v: "Emoliente", e: "☕", m: "Un emoliente calientito con galletitas en invierno y tú a mi lado: no necesito nada más." },
      { p: "BESITO", v: "Besito", e: "😘", m: "Nuestro primer besito fue una promesa cumplida. Te debo millones más, mi amor." },
      { p: "ABRAZO", v: "Abrazo", e: "🤗", m: "En tus abrazos encontré la paz que mi corazón buscaba toda la vida." },
      { p: "DRAGON", v: "Dragón", e: "🐉", m: "Ver Cómo entrenar a tu dragón contigo fue cumplir un sueño de niño… y cumplirlo de tu mano." },
      { p: "DIOS", v: "Dios", e: "🙏", m: "Él te soñó para mí antes de que yo te conociera. Gracias, Señor, por ella." },
      { p: "PROMESA", v: "Promesa", e: "🤍", m: "Te prometo amarte, cuidarte y elegirte cada día de mi vida." }
    ],
    frase: "MI CORAZÓN ES TUYO PARA SIEMPRE",
    foto: "fotos/dia23/foto.jpg", pieFoto: "Mi lugar favorito: tu mejilla 😘",
    finalTitulo: "Mi corazón es tuyo",
    mensaje: "Mi amorcito {nombre}, escondí en esta sopa de letras pedacitos de nosotros: nuestros gatitos, tus apodos, los lugares donde fuimos felices y las promesas que guardo para ti. Y tú los encontraste uno por uno, como siempre encuentras la forma de llegar a lo más hondo de mí.\n\nPero las letras que sobraron, esas que parecían no tener sentido, guardaban lo más importante: mi corazón es tuyo. Lo fue desde antes de conocerte, desde aquel sueño en el que Dios ya me mostraba a la mujer que iba a amar.\n\nEn esta foto te estoy dando un besito en la mejilla con los ojos cerrados, porque así me siento contigo: en paz, en casa, sin miedo a nada. Ese es mi lugar favorito en todo el mundo.\n\nGracias por ser mi princesa, mi reina, mi todo. Entre millones de palabras, siempre te elegiría a ti.",
    firma: "Tuyo en cada letra, hoy y siempre, {remitente}" },

  { dia: 24, tipo: "nochebuena", titulo: "Nochebuena",
    musica: "musica/dia24.mp3", musicaBucle: true,
    subtitulo: "Nuestra segunda Navidad juntos ✨",
    intro: "Toca el sello, mi amorcito 💌", sello: "A ♥ T",
    saludo: "Mi amorcito {nombre}:",
    carta: "Esta noche, mientras el mundo entero espera el nacimiento de Jesús, yo quiero detenerme un momento solo para mirarte a ti y darle gracias a Dios. Esta es nuestra segunda Navidad juntos… y todavía me parece un milagro que me hayas elegido.\n\n¿Te acuerdas de cómo empezó todo? Éramos compañeros de clase, unos mensajitos que se volvieron semanas de conversaciones, y sin haberte visto en persona yo ya me había enamorado de tu corazón. Años antes había soñado con una muchacha a la que no le podía ver el rostro, pero a la que amaba con todo mi ser. Hoy sé que eras tú. Dios me mostró tu silueta mucho antes de mostrarme tu sonrisa.\n\nDespués llegó aquel día en la UNSA: yo peinadito, perfumado, con los veinte soles que me dio mi mamá y el corazón saliéndose del pecho. Llegué demasiado temprano de puro nervioso, y cuando por fin te vi, eras muchísimo más hermosa de lo que había imaginado. Te di nuestro primer beso, como me lo había prometido, caminamos de la mano y terminamos comiendo salchipapas. Esa noche regresé a casa mirando por la ventana, y me quedé dormido sonriendo.\n\nDesde entonces mi vida se llenó de momentos tuyos: la boda de mi hermana, cuando te presenté a mis papás; la tarde de las cometas en la que me reí como un niño; cuando vimos juntos Cómo entrenar a tu dragón y cumplí a tu lado un sueño de mi infancia; aquel día de invierno en que entramos a la Catedral, tomamos emoliente con galletitas y tú, con tu suerte de siempre, ganaste el sorteo. Hasta Panshito y Michu saben que en nuestra historia hay muchísimo amor.\n\nPero lo más bonito que me has regalado no se puede envolver: me acercaste a Dios. Esa tarjetita de catequesis que me diste la guardo como un tesoro, porque desde ahí empecé a buscarlo de verdad. Contigo aprendí que el amor es paciente y es bondadoso, porque así me amas tú: con paciencia cuando me equivoco, con ternura cuando me siento inseguro, perdonándome tantas veces que ya perdí la cuenta. Gracias por tu carácter fuerte, por no rendirte conmigo, por hacer de nosotros el mejor team. Gracias a ti soy mejor novio y mejor persona.\n\nEn Nochebuena celebramos que Dios se hizo pequeñito para estar cerca de nosotros. Y cada vez que me abrazas, entiendo un poquito ese misterio, porque en tus brazos encuentro una paz que no es de este mundo. Eres mi refugio, mi lugar seguro, mi hogar.\n\nLa primera Navidad contigo fue una sorpresa de Dios. Esta segunda es una certeza: quiero todas las que vienen. Sueño con armar nuestro propio arbolito en nuestra casa, con nuestros hijos corriendo a abrir sus regalos, con Panshito y Michu dormidos junto al nacimiento, y contigo a mi lado, ya viejitos, todavía tomados de la mano. Sueño con verte caminar hacia mí en el altar y prometerte frente a Dios lo que hoy ya te prometo en esta carta: amarte, cuidarte y elegirte todos los días de mi vida.\n\nAsí que esta noche, cuando den las doce y nos deseemos feliz Navidad, quiero que sepas que el mejor regalo que tengo ya lo tengo: eres tú. Gracias por existir, mi reina. Gracias por amarme así. Feliz Nochebuena, mi amor.",
    firma: "Tuyo, en esta y en todas nuestras Navidades, {remitente}",
    textoVideo: "Y como las palabras no me alcanzan… te grabé algo con todo mi corazón 🎥",
    video: "fotos/dia24/video.mp4", poster: "fotos/dia24/poster.jpg",
    pieVideo: "Dale play, mi amor, y sube el volumen 🤍" },

  { dia: 25, tipo: "navidad", titulo: "¡Feliz Navidad, mi amor!",
    musica: "musica/dia25.mp3", musicaBucle: true,
    subtitulo: "Debajo del arbolito hay algo para ti 🎄",
    intro: "Toca cada regalito para descubrir su pista 🎁",
    regalos: [
      { codigo: "23", e: "💞", pista: "El día de cada mes en que celebramos un mesesito más juntitos.",
        mensaje: "Cada mes, cuando llega ese día, le doy gracias a Dios porque sigues eligiéndome. Es mi número favorito del calendario, mi amorcito." },
      { codigo: "14", e: "🎂", pista: "El día en que el mundo se volvió más bonito porque naciste tú.",
        mensaje: "Ese día Dios hizo su obra más hermosa, y años después me la regaló a mí. Gracias por existir, mi reina." },
      { codigo: "12", e: "🎄", pista: "El mes en que naciste… el mismo mes de la Navidad.",
        mensaje: "No es casualidad que nacieras en diciembre: eres el regalo más lindo que me trajo la Navidad." },
      { codigo: "2004", e: "✨", pista: "El año en que Dios te envió al mundo, pensando en mí.",
        mensaje: "Desde ese año Él ya te estaba preparando para mí, y a mí para amarte. Te soñé mucho antes de conocerte, mi amor." }
    ],
    textoCandado: "Escribe los 4 números en orden para abrir el candado, mi amor 🔐",
    finalTitulo: "Tu regalo de verdad",
    revelacion: "Mi amorcito {nombre}, tu regalo de Navidad no está escondido en esta pantallita… está conmigo. Es una sorpresita que te voy a dar hoy mismo, en persona, con un abrazo bien fuerte. Así que prepárate, porque hoy te lo entrego con todo mi corazón 🎁💕",
    carta: "Feliz Navidad, mi amor. Hoy celebramos que Jesús nació para traer amor y esperanza al mundo, y yo celebro también que Dios me trajo a ti.\n\nEscondí en este candado los números que más quiero: el día en que cada mes celebramos un mesesito más de nosotros, y el día, el mes y el año en que naciste tú. Porque mi regalo más grande no lo tengo que abrir: eres tú, todos los días.\n\nGracias por esta segunda Navidad juntitos, por tu amor tan bonito, por tu paciencia y por acercarme a Dios. Que esta sea la primera de muchísimas Navidades más, hasta que seamos viejitos y sigamos abriendo regalos tomados de la mano.\n\nTe amo con todo mi corazón, mi reina. ¡Feliz Navidad!",
    firma: "Tu regalo para siempre, {remitente}",
    textoVideo: "Y antes de verte hoy… te dejé un mensajito 🎥",
    video: "fotos/dia25/video.mp4", poster: "fotos/dia25/poster.jpg",
    pieVideo: "Dale play, mi amor, y sube el volumen 🤍" },

  { dia: 26, tipo: "historia", titulo: "Nuestra Historia",
    musica: "musica/dia26.mp3", musicaBucle: true,
    subtitulo: "Cada recuerdo contigo es una razón más para amarte",
    intro: "Baja despacito, mi amor… y toca cualquier foto para verla en grande 💕",
    recuerdos: [
      { foto: "fotos/dia26/01.jpg", titulo: "Nuestras manos", frase: "Nuestras manos siempre encuentran la forma perfecta de encajar." },
      { foto: "fotos/dia26/02.jpg", titulo: "Un corazón de cine", frase: "Hasta frente a la pantalla, mi amor, todo en mí late por ti." },
      { foto: "fotos/dia26/03.jpg", titulo: "Citas inolvidables", frase: "Contigo, hasta los días más simples se sienten como una aventura." },
      { foto: "fotos/dia26/04.jpg", titulo: "Como niños", frase: "A tu lado vuelvo a ser un niño feliz. Contigo cualquier lugar se vuelve mágico, mi amorcito." },
      { foto: "fotos/dia26/05.jpg", titulo: "Atardeceres", frase: "En cada atardecer contigo encuentro un motivo nuevo para quererte." },
      { foto: "fotos/dia26/06.jpg", titulo: "Risas compartidas", frase: "Reír a tu lado es mi lugar favorito del mundo… y nuestro gatito opina lo mismo." },
      { foto: "fotos/dia26/07.jpg", titulo: "Marquitas de amor", frase: "Tus besitos se quedaron pintados en mi mejilla, y tu risa grabada en mi corazón." },
      { foto: "fotos/dia26/08.jpg", titulo: "Después de Spider-Man", frase: "Salimos de ver Spider-Man y el verdadero superpoder lo tienes tú: con un besito me robas el corazón, mi amor." },
      { foto: "fotos/dia26/09.jpg", titulo: "Flores para mi reina", frase: "Ninguna flor es tan hermosa como tu sonrisa cuando te sorprendo, mi princesa." },
      { foto: "fotos/dia26/10.jpg", titulo: "Siempre team", frase: "Hasta entrenando somos equipo: te cuido, te abrazo y te admiro en cada paso." },
      { foto: "fotos/dia26/11.jpg", titulo: "Orgullo mutuo", frase: "Siempre celebraremos nuestros logros juntos, porque somos un equipo unido." },
      { foto: "fotos/dia26/12.jpg", titulo: "Días especiales", frase: "Gracias por estar en los momentos más especiales, como en la boda de mi hermana. Ver que te das un tiempito para compartir conmigo me enamora cada día muchísimo más." },
      { foto: "fotos/dia26/13.jpg", titulo: "Noche de Halloween", frase: "Esa noche fuimos la pareja más linda de la fiesta. Contigo hasta bailar se siente como un sueño.", video: "fotos/dia26/13.mp4" },
      { foto: "fotos/dia26/14.jpg", titulo: "Nuestra ciudad", frase: "Caminar nuestra ciudad de tu mano la hace sentir distinta cada vez." },
      { foto: "fotos/dia26/15.jpg", titulo: "Reflejo de amor", frase: "Hasta el espejo lo sabe: en cada reflejo, mi corazón te tiene a ti." },
      { foto: "fotos/dia26/16.jpg", titulo: "Abrazo eterno", frase: "En tus abrazos el mundo se detiene y solo existimos tú y yo." },
      { foto: "fotos/dia26/17.jpg", titulo: "Noches contigo", frase: "Las noches más bonitas son las que paso con tu carita junto a la mía." },
      { foto: "fotos/dia26/18.jpg", titulo: "Mi lugar favorito", frase: "Besar tu mejilla es volver a casa, mi amor." },
      { foto: "fotos/dia26/19.jpg", titulo: "Mi reina", frase: "Eres la mujer más hermosa que Dios pudo crear, y tengo la dicha de llamarte mía." },
      { foto: "fotos/dia26/20.jpg", titulo: "Navidad juntos", frase: "Las luces de diciembre nunca brillaron tanto como cuando estoy contigo." },
      { foto: "fotos/dia26/21.jpg", titulo: "Nuestro anillo", frase: "Prometiste quedarte, y yo prometí no dejarte ir jamás." },
      { foto: "fotos/dia26/22.jpg", titulo: "Nuestra promesa", frase: "Ese día no solo te di un anillo: te prometí toda una vida a tu lado. Feliz para siempre, mi amor.", destacada: true }
    ],
    cierre: "Y así, entre risas, citas, abrazos y una promesa hecha de corazón, seguimos escribiendo juntos esta historia, mi amorcito.\n\nGracias por cada recuerdo colgado en este tendal y por todos los que todavía nos faltan. Gracias por ser mi persona favorita, hoy y siempre.",
    firma: "Con todo mi amor, {remitente}" },

  { dia: 27, tipo: "cordon", titulo: "Un cordón de tres hilos",
    musica: "musica/dia27.mp3", musicaBucle: true,
    subtitulo: "Tú, yo… y Dios en el centro 🙏",
    intro: "Toca «Trenzar», mi amor, y en cada vuelta Dios te dirá lo hermosa que eres 💛",
    versos: [
      { verso: "He aquí que tú eres hermosa, amiga mía; he aquí eres bella; tus ojos son como palomas.", cita: "Cantares 1:15",
        texto: "Cada vez que me miras, mi amorcito, entiendo por qué Dios escribió versos así. Tus ojitos son mi paz." },
      { verso: "Prendiste mi corazón, hermana, esposa mía; has apresado mi corazón con uno de tus ojos.", cita: "Cantares 4:9",
        texto: "Bastó una mirada tuya para que mi corazón dejara de ser mío. Desde entonces es todito tuyo." },
      { verso: "Como el lirio entre los espinos, así es mi amiga entre las doncellas.", cita: "Cantares 2:2",
        texto: "Entre todas las mujeres del mundo, tú brillas distinto, mi reina. Eres mi flor más bonita." },
      { verso: "Muéstrame tu rostro, hazme oír tu voz; porque dulce es la voz tuya, y hermoso tu aspecto.", cita: "Cantares 2:14",
        texto: "Tu voz es mi canción favorita y tu carita es lo primero que quiero ver cada día de mi vida." },
      { verso: "Mas una es la paloma mía, la perfecta mía.", cita: "Cantares 6:9",
        texto: "Una sola, mi amor: tú. Perfecta para mí, hecha por Dios con todo Su cariño. No te cambiaría por nada." }
    ],
    versiculo: "Y si alguno prevaleciere contra uno, dos le resistirán; y cordón de tres dobleces no se rompe pronto.",
    citaFinal: "Eclesiastés 4:12",
    foto: "fotos/dia27/foto.jpg", pieFoto: "Frente a Su casa, de tu mano 💛",
    mensaje: "Mi amorcito {nombre}, esta trenza somos nosotros: tu hilo, el mío y el de Dios en el centro, sosteniéndolo todo. Tú me acercaste a Él, con tu fe, con tu paciencia y con aquella tarjetita de catequesis que guardo como un tesoro.\n\nPor eso sé que lo nuestro es fuerte. No porque nunca vayamos a tener días difíciles, sino porque no estamos solos: Dios nos trenzó juntos, y lo que Él une no se rompe.\n\nEres hermosa, mi reina. Hermosa por fuera y perfecta para mí por dentro. Sueño con el día en que, frente a Su altar, te prometa lo que hoy te digo aquí: que quiero ser tu hilo para siempre.",
    firma: "Trenzado a ti y a Dios, hoy y siempre, {remitente}" },

  { dia: 28, tipo: "meamas", titulo: "Una preguntita…",
    musica: "musica/dia28.mp3", musicaBucle: true,
    pregunta: "¿Me amas, mi amorcito?",
    intro: "Piénsalo bien antes de responder 😏",
    frasesNo: [
      "¿Segura? 🥺",
      "Uy, se te resbaló el dedito, ¿no? 😅",
      "Piénsalo bien, mi amor…",
      "Panshito está mirando… y está triste 😿",
      "Michu dice que te equivocaste de botón 🐱",
      "Ni con salchipapas me vas a convencer de que es un no 🍟",
      "Soy tu chicle, no me puedes despegar tan fácil 😜",
      "Ese botón está roto, prueba el otro 💖",
      "Mi corazoncito no aguanta más 💔",
      "Dios te hizo para mí, ¿vas a contradecirlo? 🙏",
      "Ya, ya… el Sí te está esperando 👉"
    ],
    stickers: [
      { desde: 3, video: "fotos/dia28/cara.mp4", texto: "Yo viendo que intentas tocar el No 😳" },
      { desde: 7, video: "fotos/dia28/platano.mp4", texto: "Hasta el plátano está en shock 🍌" }
    ],
    rendirse: 12, fraseRendirse: "Ya ni el botón del No quiere decirte que no 😌💕",
    fraseSi: "¡Lo sabía, lo sabía! 💖",
    finalTitulo: "¡Yo también te amo!",
    finalSub: "Más que a nada en este mundo 🥰",
    fotoPrincipal: "fotos/dia28/fin.jpg", piePrincipal: "Así de felices nos haces, mi amor 💋",
    videoBeso: "fotos/dia28/besito.mp4", posterBeso: "fotos/dia28/besito.jpg", pieBeso: "Besitos y risas 😘",
    foto2: "fotos/dia28/plaza.jpg", pie2: "Mi lugar favorito: a tu lado",
    foto3: "fotos/dia28/feliz.jpg", pie3: "Yo cuando me dices que sí 😱",
    contratoTitulo: "Contrato oficial de amor 📜",
    contrato: [
      "Ella dijo que sí, así que ya no hay devoluciones.",
      "Él se compromete a darle besitos ilimitados, abrazos sin horario y salchipapas cuando quiera.",
      "Ella se compromete a seguir siendo su chicle para siempre.",
      "Este contrato no vence nunca, ni en esta vida ni en la otra."
    ],
    mensaje: "Mi amorcito {nombre}, ya sabía la respuesta, pero me encanta escucharla una y otra vez. Gracias por elegirme cada día, por reírte conmigo de las tonterías más grandes y por hacer de cada momento juntos algo que quiero guardar para siempre.\n\nYo también te amo, con todo mi corazón, con mis caras raras, con mis besitos y con todo lo que soy. Y si algún día me preguntas a mí, ya sabes que mi botón del No ni siquiera existe 💖",
    firma: "Tuyo, sin botón de No, {remitente}" },

  { dia: 29, tipo: "reina", titulo: "Hoy mandas tú, mi reina",
    musica: "musica/dia29.mp3", musicaBucle: true,
    foto: "fotos/dia29/reina.jpg",
    subtitulo: "Elige todo lo que quieras, mi amor. Yo solo obedezco 😌👑",
    categorias: [{"icono": "🥗", "corto": "Comida", "pregunta": "¿Qué se le antoja hoy a mi reina?", "opciones": [{"e": "🥑", "t": "Bowl de quinua", "d": "con pollito, palta y verduras"}, {"e": "🐟", "t": "Ceviche fresquito", "d": "con camote y mucho limón"}, {"e": "🍣", "t": "Poke bowl", "d": "salmón, arroz y edamame"}, {"e": "🍗", "t": "Pollito a la plancha", "d": "con ensalada de la casa"}, {"e": "🌯", "t": "Wrap integral", "d": "de pollo y verduritas"}, {"e": "🍳", "t": "Brunch fit", "d": "avena, fruta y huevitos"}]}, {"icono": "🥤", "corto": "Bebida", "pregunta": "¿Y para tomar, mi amor?", "opciones": [{"e": "🥬", "t": "Jugo verde detox", "d": "piña, pepino y espinaca"}, {"e": "🍓", "t": "Batido de fresa", "d": "con avena y plátano"}, {"e": "☕", "t": "Emoliente calientito", "d": "como aquel día de invierno"}, {"e": "🥥", "t": "Agua de coco", "d": "bien heladita"}, {"e": "🍋", "t": "Limonada con hierbabuena", "d": "sin azúcar, puro frescor"}, {"e": "🍇", "t": "Chicha morada", "d": "natural y sin azúcar"}]}, {"icono": "🌄", "corto": "Plan", "pregunta": "¿A dónde quiere ir mi reina?", "opciones": [{"e": "🏖️", "t": "Un día de playita", "d": "sol, arena y tú en Mollendo"}, {"e": "🏊", "t": "Tarde de piscina", "d": "chapuzones y abrazos mojaditos"}, {"e": "🌋", "t": "Mirador de Yanahuara", "d": "con el Misti de fondo"}, {"e": "🏛️", "t": "Monasterio de Santa Catalina", "d": "fotos entre calles de colores"}, {"e": "🌿", "t": "Molino de Sabandía", "d": "campiña, aire puro y picnic"}, {"e": "🦅", "t": "Viaje al Colca", "d": "ver cóndores de tu mano"}, {"e": "🚴", "t": "Bici por la campiña", "d": "pedaleando juntitos"}, {"e": "🍽️", "t": "Restaurante saludable", "d": "uno nuevo que tú elijas"}]}, {"icono": "👑", "corto": "Capricho", "pregunta": "Y un capricho real, porque te lo mereces:", "opciones": [{"e": "📸", "t": "Fotos ilimitadas", "d": "yo soy tu fotógrafo oficial"}, {"e": "💆", "t": "Masajito de 20 minutos", "d": "para mi reina cansadita"}, {"e": "👜", "t": "Yo cargo tu cartera", "d": "todo el día, sin quejarme"}, {"e": "🎶", "t": "Tú eliges la música", "d": "todo el camino, sin protestar"}, {"e": "🌹", "t": "Flores sorpresa", "d": "porque sí, porque te amo"}, {"e": "😘", "t": "Besitos a pedido", "d": "cada vez que los pidas"}]}],
    decretoTitulo: "Lo que mi reina ordene",
    decretoIntro: "Por decreto real, {nombre} ha decidido que su día perfecto será así:",
    validez: "Válido para siempre: lo canjeas cuando tú quieras, mi reina ✨",
    firmaVale: "Tu súbdito fiel, {remitente}",
    mensaje: "Mi amorcito {nombre}, hoy no hay discusión: tú mandas y yo obedezco feliz. Porque cuidarnos juntos, ir al gym de la mano y comer sanito también es una forma de amarnos, de querer muchos años más el uno al lado del otro.\n\nGuarda este decreto como un tesoro y úsalo el día que tú quieras. Ese día será todo tuyo: tu comida, tu plan, tus caprichos… y yo, a tu lado, consintiéndote como la reina que eres.",
    firma: "A tus órdenes, siempre, {remitente}" },

  { dia: 30, tipo: "farolitos", titulo: "Farolitos de nuestros sueños",
    musica: "musica/dia30.mp3", musicaBucle: true,
    subtitulo: "Lo que le pido a Dios para nuestro 2027 ✨",
    intro: "Toca cada farolito, mi amor: se encenderá y subirá al cielo con un sueño nuestro 🏮",
    suenos: [{"e": "💞", "t": "Crecer como pareja", "d": "Que en 2027 aprendamos a amarnos todavía mejor: con más paciencia, más ternura y más nosotros."}, {"e": "🤝", "t": "Seguir apoyándonos", "d": "Ser siempre tu equipo, tu porra y tu lugar seguro, en los días bonitos y también en los difíciles."}, {"e": "💼", "t": "Mi primer trabajo", "d": "Egreso este año y sueño con conseguir trabajo, para empezar a construir de a poquito nuestro futuro."}, {"e": "📚", "t": "Tus mejores notas", "d": "En este año y medio que te queda en la U voy a estar a tu lado en cada examen. Vas a brillar, mi amor, lo sé."}, {"e": "🙏", "t": "Más cerca de Dios", "d": "Reforzar nuestra fe, rezar juntitos y poner a Dios siempre en el centro de lo nuestro."}, {"e": "✈️", "t": "Viajar juntitos", "d": "Conocer lugares nuevos de tu mano, perdernos un poquito y llenarnos de fotos y recuerdos."}, {"e": "🌄", "t": "Nuevas salidas", "d": "Más citas, más aventuras y más primeras veces contigo. Que nunca se nos acaben las ganas de salir juntos."}, {"e": "💪", "t": "Sanitos y fuertes", "d": "Seguir yendo al gym juntos y cuidarnos, para disfrutarnos muchísimos años más."}],
    textoPropio: "Ahora te toca a ti, mi amorcito: ¿cuál es tu sueño para 2027?",
    placeholder: "Mi sueño para nuestro 2027 es…",
    foto: "fotos/dia30/foto.jpg", pieFoto: "Mi futuro tiene tu carita 💛",
    finalTitulo: "Nuestro 2027",
    mensaje: "Mi amorcito {nombre}, todavía no sabemos todo lo que traerá el 2027, pero sí sé algo: quiero vivirlo contigo. Yo termino la universidad este año y tú te quedas un año y medio más, y aunque nuestras rutinas cambien, mi promesa no cambia: voy a estar a tu lado en cada paso, celebrando tus logros como si fueran míos.\n\nQue Dios nos ayude a crecer, a ser mejores el uno para el otro y a cumplir cada uno de estos sueños. Y los que todavía no hemos soñado, también los quiero contigo.\n\nGracias por soñar a mi lado, mi reina. Lo mejor de nuestra historia todavía está por venir.",
    firma: "Soñando contigo, hoy y siempre, {remitente}" },

  { dia: 31, tipo: "anionuevo", titulo: "Nuestro Año Nuevo",
    musica: "musica/dia31.mp3", musicaBucle: true, musicaFinal: "musica/dia31-final.mp3",
    subtitulo: "El último regalito del año, y el más especial 🥂",
    textoUvas: "Primero, las 12 uvas: toca cada una, mi amor 🍇",
    intro: "En cada uvita te dejé un deseo, una promesa para nuestro 2027 💜",
    deseos: ["Que cada 23, cuando cumplamos un mesesito más, te siga eligiendo como el primer día.", "Darte muchísimos más abrazos de esos que nos dan paz a los dos.", "Acompañarte en cada examen de la U y celebrar cada una de tus notas como si fueran mías.", "Conseguir mi trabajo… y llevarte a pasear con mi primer sueldo 💼", "Rezar juntitos, ir a misa de tu mano y seguir creciendo en la fe.", "Seguir yendo al gym contigo, cuidarnos y estar sanitos y fuertes.", "Muchas más salidas: el cine, la playita, la piscina, el Colca… y mil fotos tuyas.", "Ser más paciente, más tierno y cada día un mejor novio para ti.", "Que Panshito y Michu nos sigan viendo felices y enamorados.", "No dejar pasar un solo día sin decirte cuánto te amo.", "Hacerte reír siempre, aunque sea con mis caras raras 😜", "Seguir caminando juntos, de la mano de Dios, hacia nuestro gran sueño: el altar 💍"],
    textoReloj: "Faltan para nuestro 2027, mi amor…",
    textoEspera: "Deja esta pantallita abierta y, cuando lleguen las 12, contamos juntitos los últimos segundos 💕",
    textoFeliz: "¡Feliz Año Nuevo, mi amor!",
    foto: "fotos/dia31/foto.jpg", pieFoto: "Todas mis Navidades y todos mis años, contigo 🎄",
    finalTitulo: "Gracias por este año",
    textoMosaico: "Nuestros 31 días de diciembre 💌",
    carta: "Mi amorcito {nombre}, llegamos al final de este calendario. Treinta y un días abriendo puertitas, y en cada una intenté guardarte un pedacito de mi corazón: nuestras canciones, nuestras fotos, nuestros recuerdos, los versículos que hablan de lo hermosa que eres y los sueños que tengo contigo.\n\nEste año le doy gracias a Dios con todo mi corazón por el regalo más hermoso que me ha dado: amarte y ser amado por ti. Cada día con mi corazón lleno de gratitud, porque Él te puso en mi camino. Gracias por cada abrazo que me dio paz, por cada risa, por tu paciencia cuando me equivoco, por acercarme a Él y por hacer de nosotros el mejor team. Gracias por esta segunda Navidad juntitos, y por todo lo que vivimos en este año.\n\nYa nos comimos las doce uvas, pero mi deseo más grande no cabe en ninguna: quiero todos tus años nuevos. Quiero contar contigo cada cuenta regresiva, brindar contigo cada medianoche y empezar cada enero de tu mano, hasta que seamos viejitos y sigamos mirándonos como hoy.\n\nSe terminan las puertitas, pero no se termina nada: lo mejor de nosotros recién empieza. Feliz Año Nuevo, mi reina. Te amo con todo lo que soy.",
    firma: "Tuyo en este año y en todos los que vengan, {remitente}" }
];
