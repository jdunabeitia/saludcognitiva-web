// Lote de productos digitales (apps y plataformas): entrenamiento cognitivo, bienestar mental,
// productividad, ejercicio y aprendizaje. Solo productos reales; las URL apuntan a la web oficial.
const C = "Entrenamiento cognitivo (apps)";
const M = "Meditación y bienestar mental";
const P = "Productividad y concentración";
const E = "Ejercicio y movimiento";
const A = "Aprender algo nuevo";

export default [
  // ── Entrenamiento cognitivo (apps) ──
  {
    id: "ap-brain-test", name: "Brain Test", brand: "Unico Studio", category: C, sub: "Acertijos y lógica",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de acertijos engañosos en el que cada nivel plantea un problema que se resuelve pensando de forma poco convencional. Está pensado como pasatiempo para ejercitar el ingenio y la flexibilidad al buscar soluciones.",
    features: ["Cientos de niveles con acertijos visuales", "Pistas cuando te quedas atascado", "Partidas cortas para cualquier momento"],
    goodFor: "Quien disfruta con acertijos y pensamiento lateral en ratos libres",
    url: "https://unicostudio.co", tags: ["acertijos", "lógica", "pensamiento lateral", "juego", "pasatiempo"]
  },
  {
    id: "ap-memorado", name: "Memorado", brand: "Memorado GmbH", category: C, sub: "Juegos mentales",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de juegos mentales y ejercicios breves orientados a memoria, concentración y velocidad de reacción. Propone sesiones diarias cortas y muestra la evolución de las puntuaciones como actividad de estimulación, no como tratamiento.",
    features: ["Juegos de memoria y concentración", "Sesiones diarias de pocos minutos", "Seguimiento de las puntuaciones obtenidas"],
    goodFor: "Adultos que buscan una rutina breve de juegos mentales",
    url: "https://www.memorado.com", tags: ["juegos mentales", "memoria", "concentración", "entrenamiento cognitivo"]
  },
  {
    id: "ap-sudoku-com", name: "Sudoku.com", brand: "Easybrain", category: C, sub: "Sudoku y números",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de sudokus clásicos con varios niveles de dificultad, desde fácil hasta experto. Incluye notas, pistas y retos diarios para practicar el razonamiento lógico con números en ratos libres, sin prisas.",
    features: ["Niveles de fácil a experto", "Modo notas y pistas", "Retos diarios y torneos"],
    goodFor: "Aficionados al sudoku que quieren jugar en el móvil",
    highlight: true,
    url: "https://sudoku.com", tags: ["sudoku", "lógica", "números", "pasatiempo", "razonamiento"]
  },
  {
    id: "ap-blockudoku", name: "Blockudoku", brand: "Easybrain", category: C, sub: "Puzles de bloques",
    type: "App", price: "Freemium", spanish: true,
    description: "Puzle que combina la rejilla del sudoku con piezas al estilo de los bloques encajables. Hay que colocar figuras para completar filas, columnas o cuadrados, lo que exige planificar y anticipar espacios.",
    features: ["Mezcla de sudoku y bloques", "Partidas sin límite de tiempo", "Retos diarios para volver cada día"],
    goodFor: "Quien busca un puzle visual tranquilo para planificar jugadas",
    url: "https://easybrain.com", tags: ["puzle", "bloques", "planificación", "visoespacial", "juego"]
  },
  {
    id: "ap-woodoku", name: "Woodoku", brand: "Tripledot Studios", category: C, sub: "Puzles de bloques",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de bloques de madera sobre una rejilla de nueve por nueve en el que se completan filas, columnas y cuadrados. Su ritmo pausado lo convierte en un pasatiempo para practicar la visión espacial y la planificación.",
    features: ["Estética de madera relajada", "Sin límite de tiempo por jugada", "Retos y modos diarios"],
    goodFor: "Personas que prefieren puzles relajados sin presión de tiempo",
    url: "https://tripledotstudios.com", tags: ["puzle", "bloques", "visoespacial", "relajante", "juego"]
  },
  {
    id: "ap-tetris", name: "Tetris", brand: "The Tetris Company", category: C, sub: "Puzles de bloques",
    type: "Juego", price: "Freemium", spanish: true,
    description: "Clásico juego de piezas que caen y deben encajarse para completar líneas, disponible en consolas, ordenador y móvil. Exige rapidez, rotación mental de figuras y planificación a corto plazo de cada jugada.",
    features: ["Clásico de rotación de piezas", "Versiones para muchas plataformas", "Dificultad que aumenta con la velocidad"],
    goodFor: "Cualquier edad que disfrute de un clásico de reflejos y planificación",
    evidence: "Se ha estudiado en investigación sobre rotación mental y recuerdos intrusivos, con resultados que no permiten hablar de beneficios generales.",
    url: "https://tetris.com", tags: ["tetris", "clásico", "rotación mental", "reflejos", "juego"]
  },
  {
    id: "ap-wordscapes", name: "Wordscapes", brand: "PeopleFun", category: C, sub: "Juegos de palabras",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de palabras que combina la formación de vocablos a partir de letras con crucigramas sencillos. Cada nivel propone encontrar todas las palabras posibles, un ejercicio de vocabulario y búsqueda léxica.",
    features: ["Formar palabras con letras dadas", "Miles de niveles progresivos", "Paisajes relajantes de fondo"],
    goodFor: "Amantes de las palabras que buscan un reto ligero diario",
    url: "https://www.peoplefun.com", tags: ["palabras", "vocabulario", "crucigrama", "letras", "juego"]
  },
  {
    id: "ap-words-with-friends", name: "Words With Friends", brand: "Zynga", category: C, sub: "Juegos de palabras",
    type: "App", price: "Freemium", spanish: false,
    description: "Juego de palabras por turnos inspirado en los tableros de letras, para jugar contra amigos o desconocidos desde el móvil. Combina vocabulario, estrategia de puntuación y un componente social y competitivo.",
    features: ["Partidas por turnos con otras personas", "Chat dentro de la partida", "Modos individuales y retos"],
    goodFor: "Quien quiere practicar vocabulario en inglés jugando con otros",
    url: "https://www.zynga.com", tags: ["palabras", "inglés", "social", "tablero", "vocabulario"]
  },
  {
    id: "ap-wordfeud", name: "Wordfeud", brand: "Bertheussen IT", category: C, sub: "Juegos de palabras",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de palabras cruzadas por turnos para jugar en línea con amigos o rivales aleatorios, con diccionarios en varios idiomas, incluido el español. Mezcla vocabulario, cálculo de puntos y estrategia en el tablero.",
    features: ["Diccionario completo en español", "Hasta varias partidas simultáneas", "Tableros estándar o aleatorios"],
    goodFor: "Aficionados a las palabras cruzadas que quieren rivales en línea",
    url: "https://wordfeud.com", tags: ["palabras cruzadas", "español", "en línea", "vocabulario", "estrategia"]
  },
  {
    id: "ap-apalabrados", name: "Apalabrados", brand: "Etermax", category: C, sub: "Juegos de palabras",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de palabras cruzadas por turnos creado por un estudio argentino y muy popular en español. Permite jugar con amigos o desconocidos y pone a prueba el vocabulario y la estrategia de colocación de fichas.",
    features: ["Pensado y creado en español", "Partidas con amigos o aleatorias", "Herramientas de ayuda opcionales"],
    goodFor: "Hispanohablantes que disfrutan de los juegos de letras",
    url: "https://www.etermax.com", tags: ["palabras", "español", "letras", "social", "vocabulario"]
  },
  {
    id: "ap-preguntados", name: "Preguntados", brand: "Etermax", category: C, sub: "Trivial y cultura",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de preguntas de cultura general organizadas por categorías como historia, ciencia, arte o deporte. Se juega por turnos contra otras personas y sirve como pasatiempo para repasar conocimientos de forma entretenida.",
    features: ["Seis categorías de preguntas", "Partidas contra amigos o rivales", "Preguntas creadas por la comunidad"],
    goodFor: "Personas que disfrutan del trivial y la cultura general",
    url: "https://www.etermax.com", tags: ["trivial", "cultura general", "preguntas", "social", "juego"]
  },
  {
    id: "ap-conceptis-puzzles", name: "Conceptis Puzzles", brand: "Conceptis", category: C, sub: "Puzles lógicos",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Editorial de puzles lógicos que publica nonogramas, kakuros, hitoris y otros pasatiempos en papel, web y móvil. Su sitio ofrece puzles diarios gratuitos y colecciones de pago con distintos niveles.",
    features: ["Nonogramas, kakuro, slitherlink y más", "Puzle gratuito cada día", "Varios niveles de dificultad"],
    goodFor: "Aficionados a los puzles lógicos más allá del sudoku",
    url: "https://www.conceptispuzzles.com", tags: ["puzles lógicos", "nonogramas", "kakuro", "lógica", "pasatiempos"]
  },
  {
    id: "ap-simon-tatham-puzzles", name: "Simon Tatham's Portable Puzzle Collection", brand: "Simon Tatham", category: C, sub: "Puzles lógicos",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Colección gratuita y de código abierto de unos cuarenta puzles lógicos de un solo jugador, jugables en el navegador y en varias plataformas. Genera tableros nuevos sin fin y no tiene anuncios ni compras.",
    features: ["Unos cuarenta puzles distintos", "Gratis, sin anuncios ni compras", "Tableros generados sin límite"],
    goodFor: "Quien quiere puzles lógicos variados sin publicidad",
    url: "https://www.chiark.greenend.org.uk/~sgtatham/puzzles/", tags: ["puzles", "lógica", "gratis", "código abierto", "sin anuncios"]
  },
  {
    id: "ap-constant-therapy", name: "Constant Therapy", brand: "Constant Therapy Health", category: C, sub: "Lenguaje y rehabilitación",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación con miles de ejercicios de lenguaje, habla y cognición pensada para practicar en casa tras un ictus, un daño cerebral o con afasia. Se puede usar sola o junto a un logopeda, que puede seguir los avances.",
    features: ["Ejercicios de lenguaje y cognición", "Ajuste automático de la dificultad", "Informes para el profesional"],
    goodFor: "Personas con afasia o tras un ictus, junto a su logopeda",
    evidence: "Hay estudios con pacientes con afasia, pero no sustituye la rehabilitación pautada por profesionales.",
    url: "https://constanttherapy.com", tags: ["afasia", "ictus", "logopedia", "lenguaje", "rehabilitación"]
  },
  {
    id: "ap-tactus-therapy", name: "Tactus Therapy", brand: "Tactus Therapy Solutions", category: C, sub: "Lenguaje y rehabilitación",
    type: "App", price: "Pago único", spanish: true,
    description: "Conjunto de aplicaciones creadas por logopedas para practicar comprensión, denominación, lectura y escritura en adultos con afasia. Cada app se centra en una habilidad y puede usarse en consulta o como práctica en casa.",
    features: ["Apps por habilidad de lenguaje", "Diseñadas por logopedas en ejercicio", "Uso en consulta o en casa"],
    goodFor: "Adultos con afasia y logopedas que buscan material de práctica",
    url: "https://tactustherapy.com", tags: ["afasia", "logopedia", "lenguaje", "adultos", "rehabilitación"]
  },
  {
    id: "ap-cogmed", name: "Cogmed", brand: "Pearson", category: C, sub: "Memoria de trabajo",
    type: "App", price: "Pago único", spanish: true,
    description: "Programa de ejercicios de memoria de trabajo que se realiza durante varias semanas bajo la supervisión de un profesional acreditado. Se dirige a niños y adultos con dificultades de atención o memoria.",
    features: ["Programa de cinco semanas", "Supervisión de un profesional", "Dificultad que se adapta al progreso"],
    goodFor: "Niños y adultos acompañados por un profesional acreditado",
    evidence: "Los estudios muestran mejoras en las propias tareas entrenadas; la transferencia a la vida diaria es discutida.",
    url: "https://www.cogmed.com", tags: ["memoria de trabajo", "atención", "tdah", "programa", "profesional"]
  },
  {
    id: "ap-happyneuron", name: "HappyNeuron", brand: "HappyNeuron", category: C, sub: "Estimulación cognitiva",
    type: "Plataforma web", price: "Suscripción", spanish: false,
    description: "Plataforma de ejercicios de estimulación cognitiva que trabaja memoria, atención, lenguaje, funciones ejecutivas y habilidades visoespaciales. Su versión profesional la usan terapeutas para preparar sesiones y tareas para hacer en casa.",
    features: ["Ejercicios por áreas cognitivas", "Versión específica para profesionales", "Tareas que se asignan para casa"],
    goodFor: "Terapeutas y familias que buscan material de estimulación",
    url: "https://www.happyneuron.com", tags: ["estimulación cognitiva", "terapeutas", "memoria", "lenguaje", "ejercicios"]
  },
  {
    id: "ap-kwido-mementia", name: "Kwido Mementia", brand: "Kwido", category: C, sub: "Estimulación cognitiva",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Programa de estimulación cognitiva en español para personas mayores, con actividades de memoria, atención, lenguaje y cálculo. Lo usan centros y profesionales, que pueden asignar ejercicios y ver la evolución.",
    features: ["Actividades en español para mayores", "Panel para profesionales y centros", "Ejercicios en tableta u ordenador"],
    goodFor: "Centros de mayores y profesionales de la estimulación cognitiva",
    url: "https://www.kwido.com", tags: ["mayores", "estimulación cognitiva", "español", "centros", "residencias"]
  },
  {
    id: "ap-mentalup", name: "MentalUP", brand: "MentalUP", category: C, sub: "Juegos para niños",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de juegos educativos y ejercicios breves para niños, con actividades de atención, memoria, lógica y percepción visual. Incluye informes para las familias y propuestas de actividad física cortas entre juego y juego.",
    features: ["Juegos educativos para niños", "Informes de progreso para familias", "Pausas activas con ejercicios"],
    goodFor: "Familias con niños en edad escolar que buscan juegos educativos",
    url: "https://www.mentalup.co", tags: ["niños", "juegos educativos", "atención", "lógica", "familias"]
  },
  {
    id: "ap-aarp-staying-sharp", name: "Staying Sharp", brand: "AARP", category: C, sub: "Salud cerebral",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Programa en línea de la asociación estadounidense de mayores AARP con artículos, retos, juegos y recetas sobre hábitos relacionados con la salud cerebral. Se organiza en pilares como ejercicio, sueño, nutrición y relaciones.",
    features: ["Retos semanales de hábitos", "Juegos y artículos divulgativos", "Contenido sobre seis pilares de salud"],
    goodFor: "Mayores angloparlantes interesados en hábitos de salud cerebral",
    url: "https://stayingsharp.aarp.org", tags: ["mayores", "hábitos", "salud cerebral", "juegos", "inglés"]
  },

  // ── Meditación y bienestar mental ──
  {
    id: "ap-ten-percent-happier", name: "Ten Percent Happier", brand: "Ten Percent Happier", category: M, sub: "Apps de meditación",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de meditación con cursos guiados por profesores reconocidos y un enfoque práctico para personas escépticas. Incluye sesiones sobre estrés, sueño, ansiedad o relaciones, además de un pódcast asociado muy conocido.",
    features: ["Cursos con profesores conocidos", "Meditaciones organizadas por temas", "Enfoque práctico y sin misticismo"],
    goodFor: "Escépticos que quieren empezar a meditar con un enfoque práctico",
    url: "https://www.tenpercent.com", tags: ["meditación", "mindfulness", "estrés", "cursos", "inglés"]
  },
  {
    id: "ap-simple-habit", name: "Simple Habit", brand: "Simple Habit", category: M, sub: "Apps de meditación",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de meditaciones cortas, muchas de cinco minutos, pensadas para encajar en el día a día: al despertar, en el trayecto o antes de dormir. Reúne sesiones de distintos profesores sobre estrés, sueño y concentración.",
    features: ["Meditaciones de cinco minutos", "Sesiones según el momento del día", "Varios profesores y estilos"],
    goodFor: "Personas ocupadas que buscan meditaciones muy breves",
    url: "https://www.simplehabit.com", tags: ["meditación", "sesiones cortas", "estrés", "sueño", "rutina"]
  },
  {
    id: "ap-meditopia", name: "Meditopia", brand: "Meditopia", category: M, sub: "Apps de meditación",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de meditación y mindfulness con contenidos en muchos idiomas, incluido el español. Ofrece programas sobre estrés, sueño, relaciones o autoestima y un diario para registrar el estado de ánimo.",
    features: ["Contenido completo en español", "Programas organizados por temas concretos", "Sonidos y meditaciones para dormir"],
    goodFor: "Hispanohablantes que quieren meditar en su idioma",
    url: "https://meditopia.com", tags: ["meditación", "español", "mindfulness", "sueño", "autoestima"]
  },
  {
    id: "ap-healthy-minds-program", name: "Healthy Minds Program", brand: "Healthy Minds Innovations", category: M, sub: "Apps de meditación",
    type: "App", price: "Gratis", spanish: false,
    description: "Programa gratuito de entrenamiento mental de una organización sin ánimo de lucro vinculada a la investigación de la Universidad de Wisconsin. Combina lecciones breves y prácticas guiadas sobre atención, conexión, comprensión y propósito.",
    features: ["Gratuito y sin ánimo de lucro", "Lecciones y prácticas guiadas", "Basado en marco de investigación"],
    goodFor: "Quien busca un programa gratuito y estructurado de meditación",
    evidence: "Se ha evaluado en ensayos controlados con resultados prometedores sobre estrés y bienestar, aún en estudio.",
    url: "https://hminnovations.org", tags: ["meditación", "gratis", "investigación", "atención", "bienestar"]
  },
  {
    id: "ap-plum-village", name: "Plum Village", brand: "Plum Village", category: M, sub: "Apps de meditación",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita de la comunidad budista fundada por Thich Nhat Hanh, con meditaciones guiadas, campanas de atención plena y charlas. Se financia con donaciones y no contiene publicidad ni compras dentro de la app.",
    features: ["Gratuita y sin anuncios", "Meditaciones y relajaciones guiadas", "Charlas de la tradición de Plum Village"],
    goodFor: "Personas interesadas en el mindfulness de Thich Nhat Hanh",
    url: "https://plumvillage.app", tags: ["mindfulness", "gratis", "budismo", "meditación", "sin anuncios"]
  },
  {
    id: "ap-aura", name: "Aura", brand: "Aura Health", category: M, sub: "Apps de meditación",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de bienestar que reúne meditaciones, historias para dormir, música y sesiones de coaching de muchos creadores. Propone contenidos personalizados según el estado de ánimo que se indica cada día.",
    features: ["Meditaciones e historias para dormir", "Contenido de muchos creadores", "Registro del estado de ánimo"],
    goodFor: "Quien quiere mucha variedad de voces y estilos de meditación",
    url: "https://www.aurahealth.io", tags: ["meditación", "sueño", "historias", "ánimo", "bienestar"]
  },
  {
    id: "ap-liberate", name: "Liberate", brand: "Liberate", category: M, sub: "Apps de meditación",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de meditación creada por y para personas negras, indígenas y de otras comunidades racializadas, con profesores de esas comunidades. Aborda temas como el estrés, la identidad o el descanso desde esa perspectiva.",
    features: ["Profesores de comunidades racializadas", "Meditaciones sobre identidad y estrés", "Charlas y cursos temáticos"],
    goodFor: "Personas racializadas que buscan meditaciones desde su experiencia",
    url: "https://liberatemeditation.com", tags: ["meditación", "diversidad", "estrés", "comunidad", "inglés"]
  },
  {
    id: "ap-breathwrk", name: "Breathwrk", brand: "Breathwrk", category: M, sub: "Respiración",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de ejercicios de respiración guiados con animaciones, sonidos y vibración para seguir el ritmo. Ofrece prácticas para relajarse, concentrarse, dormir o activarse, y recordatorios para hacerlas a diario sin olvidarse.",
    features: ["Respiraciones guiadas con vibración", "Prácticas para dormir o activarse", "Recordatorios diarios y rachas de práctica"],
    goodFor: "Quien quiere pausas breves de respiración durante el día",
    url: "https://www.breathwrk.com", tags: ["respiración", "relajación", "estrés", "sueño", "pausas"]
  },
  {
    id: "ap-wysa", name: "Wysa", brand: "Wysa", category: M, sub: "Apoyo emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de apoyo emocional con un asistente conversacional que propone técnicas de terapia cognitivo-conductual, mindfulness y gestión del estrés. Ofrece opcionalmente sesiones con profesionales humanos; no sustituye a la atención de urgencias.",
    features: ["Asistente conversacional con técnicas de TCC", "Herramientas de autoayuda guiadas", "Opción de profesionales humanos"],
    goodFor: "Adultos que buscan autoayuda emocional guiada y anónima",
    evidence: "Hay estudios preliminares; no sustituye la atención de un profesional de la salud mental.",
    url: "https://www.wysa.com", tags: ["apoyo emocional", "tcc", "ansiedad", "autoayuda", "chat"]
  },
  {
    id: "ap-youper", name: "Youper", brand: "Youper", category: M, sub: "Apoyo emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de autoayuda emocional que combina conversaciones guiadas con técnicas inspiradas en la terapia cognitivo-conductual y registro del estado de ánimo. Pensada para reflexionar sobre pensamientos y emociones del día a día.",
    features: ["Conversaciones guiadas sobre el día", "Registro de ánimo y patrones", "Ejercicios basados en TCC"],
    goodFor: "Adultos que quieren reflexionar sobre sus emociones con guía",
    url: "https://www.youper.ai", tags: ["autoayuda", "emociones", "tcc", "ánimo", "chat"]
  },
  {
    id: "ap-sanvello", name: "Sanvello", brand: "Sanvello Health", category: M, sub: "Apoyo emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación con herramientas de autoayuda para el estrés, la ansiedad y el ánimo bajo, inspiradas en la terapia cognitivo-conductual y el mindfulness. Incluye registro diario, metas y una comunidad de apoyo.",
    features: ["Herramientas basadas en TCC", "Registro del ánimo diario", "Comunidad de apoyo entre usuarios"],
    goodFor: "Personas con estrés que quieren herramientas de autoayuda",
    url: "https://www.sanvello.com", tags: ["ansiedad", "estrés", "tcc", "autoayuda", "ánimo"]
  },
  {
    id: "ap-mindshift-cbt", name: "MindShift CBT", brand: "Anxiety Canada", category: M, sub: "Apoyo emocional",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación gratuita de una organización canadiense sin ánimo de lucro con herramientas de terapia cognitivo-conductual para la ansiedad. Ayuda a registrar pensamientos, plantear retos graduales y practicar la relajación en momentos difíciles.",
    features: ["Gratuita y sin ánimo de lucro", "Registro de pensamientos que preocupan", "Retos graduales ante la ansiedad"],
    goodFor: "Adolescentes y adultos que quieren aprender a manejar la ansiedad",
    url: "https://www.anxietycanada.com", tags: ["ansiedad", "tcc", "gratis", "autoayuda", "relajación"]
  },
  {
    id: "ap-how-we-feel", name: "How We Feel", brand: "How We Feel Project", category: M, sub: "Diario emocional",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación gratuita de una organización sin ánimo de lucro para identificar y nombrar emociones a lo largo del día. Relaciona el ánimo con el sueño, el ejercicio o las relaciones y propone estrategias breves para regularlo.",
    features: ["Gratuita y sin ánimo de lucro", "Amplio vocabulario de emociones", "Estrategias breves de regulación"],
    goodFor: "Quien quiere entender mejor sus emociones del día a día",
    highlight: true,
    url: "https://howwefeel.org", tags: ["emociones", "diario", "gratis", "ánimo", "regulación emocional"]
  },
  {
    id: "ap-daylio", name: "Daylio", brand: "Relaxio", category: M, sub: "Diario emocional",
    type: "App", price: "Freemium", spanish: true,
    description: "Diario de estado de ánimo que se rellena en pocos toques eligiendo un ánimo y las actividades del día, sin necesidad de escribir. Genera gráficos y estadísticas para ver relaciones entre hábitos y ánimo.",
    features: ["Registro sin escribir en segundos", "Estadísticas de ánimo y actividades", "Recordatorios configurables a cualquier hora"],
    goodFor: "Personas que quieren llevar un diario de ánimo sin esfuerzo",
    url: "https://daylio.net", tags: ["diario", "ánimo", "hábitos", "estadísticas", "registro"]
  },
  {
    id: "ap-moodfit", name: "Moodfit", brand: "Roble Ridge Software", category: M, sub: "Diario emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación para cuidar la salud emocional con registro de ánimo, diario de gratitud, ejercicios de respiración y herramientas inspiradas en la terapia cognitivo-conductual. Permite relacionar el ánimo con el sueño o el ejercicio.",
    features: ["Registro de ánimo y hábitos", "Diario de gratitud para cada día", "Respiración y ejercicios de TCC"],
    goodFor: "Quien busca reunir varias herramientas de bienestar en una app",
    url: "https://www.getmoodfit.com", tags: ["ánimo", "gratitud", "tcc", "respiración", "hábitos"]
  },
  {
    id: "ap-finch", name: "Finch", brand: "Finch Care", category: M, sub: "Autocuidado",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de autocuidado en la que se cuida a una mascota virtual que crece al completar pequeñas metas diarias. Incluye diario, registro de ánimo y ejercicios de respiración con un tono amable.",
    features: ["Mascota virtual que acompaña", "Pequeñas metas de autocuidado", "Diario y registro del ánimo"],
    goodFor: "Personas que se motivan con un enfoque lúdico y amable",
    url: "https://finchcare.com", tags: ["autocuidado", "hábitos", "mascota virtual", "ánimo", "motivación"]
  },
  {
    id: "ap-reflectly", name: "Reflectly", brand: "Reflectly", category: M, sub: "Diario emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Diario personal guiado que hace preguntas cada día para ayudar a reflexionar sobre emociones, gratitud y metas. Muestra estadísticas del ánimo a lo largo del tiempo con un diseño visual sencillo.",
    features: ["Preguntas guiadas cada día", "Estadísticas del ánimo a lo largo del tiempo", "Diseño visual y sencillo"],
    goodFor: "Quien quiere empezar un diario personal con preguntas guía",
    url: "https://reflectly.app", tags: ["diario", "reflexión", "gratitud", "ánimo", "escritura"]
  },
  {
    id: "ap-bearable", name: "Bearable", brand: "Bearable", category: M, sub: "Registro de síntomas",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación para registrar ánimo, síntomas, sueño, medicación y hábitos y ver qué factores se relacionan entre sí. Resulta útil para preparar consultas médicas con datos propios, sin ofrecer diagnósticos ni consejos médicos.",
    features: ["Registro de síntomas y hábitos", "Correlaciones entre distintos factores registrados", "Informes para llevar a consulta"],
    goodFor: "Personas que quieren entender qué influye en cómo se sienten",
    url: "https://bearable.app", tags: ["síntomas", "ánimo", "hábitos", "registro", "salud"]
  },
  {
    id: "ap-stoic", name: "Stoic", brand: "Stoic", category: M, sub: "Diario emocional",
    type: "App", price: "Freemium", spanish: false,
    description: "Diario guiado inspirado en la filosofía estoica, con preguntas para la mañana y la noche, ejercicios de respiración y meditaciones. Ayuda a planificar el día y a reflexionar sobre él de forma estructurada.",
    features: ["Diario de mañana y noche", "Citas y ejercicios estoicos", "Ejercicios de respiración y meditación"],
    goodFor: "Interesados en el estoicismo y la reflexión diaria",
    url: "https://www.getstoic.com", tags: ["diario", "estoicismo", "reflexión", "filosofía", "hábitos"]
  },
  {
    id: "ap-day-one", name: "Day One", brand: "Automattic", category: M, sub: "Diario personal",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de diario personal con texto, fotos, audio y ubicación, sincronizada entre dispositivos y con cifrado de extremo a extremo. Incluye plantillas y preguntas para facilitar el hábito de escribir.",
    features: ["Entradas con fotos y audio", "Cifrado de extremo a extremo", "Plantillas y preguntas guía"],
    goodFor: "Quien quiere un diario personal privado en el móvil",
    url: "https://dayoneapp.com", tags: ["diario", "escritura", "privacidad", "recuerdos", "hábitos"]
  },

  // ── Productividad y concentración ──
  {
    id: "ap-forest", name: "Forest", brand: "Seekrtech", category: P, sub: "Bloqueo de distracciones",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de concentración en la que se planta un árbol virtual que crece mientras no se usa el móvil y se marchita si se abandona. Convierte los bloques de trabajo en un bosque y colabora con la plantación de árboles reales.",
    features: ["Temporizador con árbol que crece", "Estadísticas de tiempo concentrado", "Plantación de árboles reales"],
    goodFor: "Estudiantes y trabajadores que se distraen con el móvil",
    highlight: true,
    url: "https://www.forestapp.cc", tags: ["concentración", "móvil", "pomodoro", "estudio", "distracciones"]
  },
  {
    id: "ap-freedom", name: "Freedom", brand: "Freedom", category: P, sub: "Bloqueo de distracciones",
    type: "App", price: "Suscripción", spanish: false,
    description: "Herramienta para bloquear webs y aplicaciones que distraen en ordenador, móvil y tableta a la vez. Permite programar sesiones de bloqueo recurrentes y listas personalizadas para proteger el tiempo de trabajo.",
    features: ["Bloqueo en todos los dispositivos", "Sesiones de bloqueo programadas", "Listas de bloqueo personalizadas"],
    goodFor: "Quien pierde tiempo en redes y webs al trabajar",
    url: "https://freedom.to", tags: ["bloqueo", "distracciones", "redes sociales", "concentración", "trabajo"]
  },
  {
    id: "ap-opal", name: "Opal", brand: "Opal", category: P, sub: "Bloqueo de distracciones",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de control del tiempo de pantalla que bloquea apps durante sesiones de concentración o franjas programadas. Muestra cuánto tiempo se dedica al móvil y permite fijar metas para reducirlo.",
    features: ["Bloqueo de apps por sesiones", "Informe de tiempo de pantalla", "Metas de uso del móvil"],
    goodFor: "Personas que quieren reducir su tiempo de pantalla",
    url: "https://www.opal.so", tags: ["tiempo de pantalla", "bloqueo", "móvil", "concentración", "hábitos"]
  },
  {
    id: "ap-one-sec", name: "one sec", brand: "Riedel & Wolf", category: P, sub: "Bloqueo de distracciones",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación que añade una breve pausa con una respiración antes de abrir las apps elegidas, para que la decisión de usarlas sea consciente. Cuenta los intentos y propone alternativas cuando se insiste.",
    features: ["Pausa respirando antes de abrir apps", "Recuento de intentos de apertura", "Funciona con redes y juegos"],
    goodFor: "Quien abre redes sociales por inercia y quiere frenar",
    url: "https://one-sec.app", tags: ["redes sociales", "hábitos", "pausa", "móvil", "conciencia"]
  },
  {
    id: "ap-todoist", name: "Todoist", brand: "Doist", category: P, sub: "Listas de tareas",
    type: "App", price: "Freemium", spanish: true,
    description: "Gestor de tareas y proyectos que permite apuntar pendientes en lenguaje natural, con fechas, prioridades y etiquetas. Se sincroniza entre dispositivos y ayuda a organizar el trabajo y la vida personal en listas claras.",
    features: ["Tareas en lenguaje natural", "Proyectos, prioridades y etiquetas", "Sincronización en todos los dispositivos"],
    goodFor: "Cualquier persona que quiera sacar los pendientes de la cabeza",
    highlight: true,
    url: "https://todoist.com", tags: ["tareas", "organización", "listas", "proyectos", "planificación"]
  },
  {
    id: "ap-ticktick", name: "TickTick", brand: "Appest", category: P, sub: "Listas de tareas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de tareas que reúne listas, calendario, seguimiento de hábitos y un temporizador pomodoro en un mismo lugar. Permite recordatorios por fecha o ubicación y vistas tipo tablero o tipo calendario semanal.",
    features: ["Listas, calendario y hábitos", "Temporizador pomodoro integrado en la app", "Recordatorios por hora o lugar"],
    goodFor: "Quien quiere tareas, hábitos y pomodoro en una sola app",
    url: "https://ticktick.com", tags: ["tareas", "hábitos", "pomodoro", "calendario", "organización"]
  },
  {
    id: "ap-things", name: "Things", brand: "Cultured Code", category: P, sub: "Listas de tareas",
    type: "App", price: "Pago único", spanish: true,
    description: "Gestor de tareas para dispositivos Apple con un diseño muy cuidado que separa lo de hoy, lo próximo y lo de algún día. Organiza proyectos y áreas de vida sin suscripción, con pago único por plataforma.",
    features: ["Diseño claro y minimalista", "Vistas Hoy, Próximo y Algún día", "Pago único, sin suscripción"],
    goodFor: "Usuarios de Apple que buscan un gestor de tareas sencillo",
    url: "https://culturedcode.com", tags: ["tareas", "apple", "organización", "proyectos", "minimalismo"]
  },
  {
    id: "ap-focus-to-do", name: "Focus To-Do", brand: "Focus To-Do", category: P, sub: "Pomodoro",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación que combina el método pomodoro con una lista de tareas, para trabajar en bloques de tiempo con descansos. Registra el tiempo dedicado a cada tarea y muestra estadísticas de concentración.",
    features: ["Temporizador pomodoro con descansos", "Lista de tareas integrada", "Estadísticas de tiempo concentrado"],
    goodFor: "Estudiantes y trabajadores que usan la técnica pomodoro",
    url: "https://www.focustodo.cn", tags: ["pomodoro", "tareas", "concentración", "estudio", "tiempo"]
  },
  {
    id: "ap-structured", name: "Structured", brand: "unorderly", category: P, sub: "Planificación diaria",
    type: "App", price: "Freemium", spanish: true,
    description: "Planificador diario visual que coloca tareas y citas en una línea de tiempo para ver de un vistazo cómo será el día. Integra el calendario y los recordatorios y facilita reorganizar el plan cuando algo cambia.",
    features: ["Línea de tiempo visual del día", "Integración con el calendario del móvil", "Reorganización rápida de tareas"],
    goodFor: "Personas que necesitan ver su día de forma visual",
    url: "https://structured.app", tags: ["planificación", "agenda", "visual", "tdah", "rutina"]
  },
  {
    id: "ap-tiimo", name: "Tiimo", brand: "Tiimo", category: P, sub: "Apoyo a la neurodivergencia",
    type: "App", price: "Freemium", spanish: false,
    description: "Planificador visual creado pensando en personas con TDAH y autismo, con rutinas, temporizadores visuales e iconos para cada actividad. Ayuda a estructurar el día y a percibir el paso del tiempo.",
    features: ["Rutinas visuales con iconos", "Temporizadores visuales del tiempo restante", "Pensada para TDAH y autismo"],
    goodFor: "Personas neurodivergentes que necesitan estructura visual",
    url: "https://www.tiimoapp.com", tags: ["tdah", "autismo", "rutinas", "planificación visual", "neurodivergencia"]
  },
  {
    id: "ap-inflow", name: "Inflow", brand: "Inflow", category: P, sub: "Apoyo a la neurodivergencia",
    type: "App", price: "Suscripción", spanish: false,
    description: "Programa de autoayuda para adultos con TDAH basado en principios de la terapia cognitivo-conductual, con lecciones diarias breves, ejercicios y comunidad. Pensado para desarrollar estrategias de organización y gestión del tiempo.",
    features: ["Lecciones diarias breves y prácticas", "Estrategias concretas para el TDAH", "Comunidad y sesiones en grupo"],
    goodFor: "Adultos con TDAH o sospecha que buscan estrategias prácticas",
    evidence: "No sustituye a la valoración ni al tratamiento de un profesional sanitario.",
    url: "https://www.getinflow.io", tags: ["tdah", "adultos", "tcc", "organización", "gestión del tiempo"]
  },
  {
    id: "ap-goblin-tools", name: "Goblin Tools", brand: "Goblin Tools", category: P, sub: "Apoyo a la neurodivergencia",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Conjunto de pequeñas herramientas con inteligencia artificial pensadas para personas neurodivergentes, como dividir una tarea grande en pasos o estimar cuánto tardará. Es gratuita en la web y tiene apps de bajo coste.",
    features: ["Divide tareas en pasos pequeños", "Estima tiempos y ajusta tonos", "Gratuita en la web"],
    goodFor: "Personas a las que les cuesta empezar o planificar tareas",
    url: "https://goblin.tools", tags: ["tdah", "tareas", "inteligencia artificial", "neurodivergencia", "planificación"]
  },
  {
    id: "ap-brain-fm", name: "Brain.fm", brand: "Brain.fm", category: P, sub: "Música para concentrarse",
    type: "App", price: "Suscripción", spanish: false,
    description: "Servicio de música funcional diseñada para acompañar la concentración, la relajación o el sueño. Ofrece sesiones según la actividad y permite ajustar la intensidad, sin letras ni cambios bruscos que distraigan.",
    features: ["Música distinta según la actividad", "Intensidad ajustable a cada persona", "Sesiones con temporizador de duración"],
    goodFor: "Quien trabaja o estudia mejor con música de fondo",
    evidence: "La empresa cita estudios propios; la evidencia independiente sobre sus efectos es limitada.",
    url: "https://www.brain.fm", tags: ["música", "concentración", "estudio", "relajación", "sueño"]
  },
  {
    id: "ap-endel", name: "Endel", brand: "Endel", category: P, sub: "Música para concentrarse",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de paisajes sonoros generados en tiempo real que se adaptan a la hora del día, el tiempo o el ritmo cardiaco. Propone modos para concentrarse, relajarse, moverse o dormir.",
    features: ["Sonidos generados en tiempo real", "Modos de foco, relajación y sueño", "Se adapta a la hora del día"],
    goodFor: "Personas que buscan un fondo sonoro adaptable",
    url: "https://endel.io", tags: ["sonido ambiente", "concentración", "sueño", "relajación", "música"]
  },
  {
    id: "ap-noisli", name: "Noisli", brand: "Noisli", category: P, sub: "Sonidos de fondo",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Generador de sonidos de fondo para mezclar lluvia, viento, cafetería o ruido blanco y enmascarar distracciones. Funciona en el navegador y en el móvil, con temporizador y combinaciones guardadas para cada tipo de tarea.",
    features: ["Mezcla de sonidos ambientales", "Temporizador para sesiones de trabajo", "Combinaciones de sonidos guardadas"],
    goodFor: "Quien trabaja en entornos ruidosos o necesita sonido de fondo",
    url: "https://www.noisli.com", tags: ["ruido blanco", "sonidos", "concentración", "ambiente", "trabajo"]
  },
  {
    id: "ap-notion", name: "Notion", brand: "Notion Labs", category: P, sub: "Notas y organización",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Espacio de trabajo que combina notas, documentos, bases de datos, tareas y calendarios en páginas flexibles. Sirve para organizar desde apuntes personales hasta proyectos de equipo con plantillas ya preparadas por la comunidad.",
    features: ["Notas, bases de datos y tareas", "Miles de plantillas ya hechas", "Uso individual o en equipo"],
    goodFor: "Personas que quieren centralizar notas y proyectos",
    url: "https://www.notion.com", tags: ["notas", "organización", "proyectos", "plantillas", "segundo cerebro"]
  },
  {
    id: "ap-evernote", name: "Evernote", brand: "Bending Spoons", category: P, sub: "Notas y organización",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de notas que guarda textos, fotos, documentos escaneados y recortes web, con buscador y etiquetas. Sincroniza entre dispositivos y ayuda a tener la información a mano sin depender de la memoria.",
    features: ["Notas con fotos y documentos", "Búsqueda dentro de imágenes y PDF", "Sincronización entre todos los dispositivos"],
    goodFor: "Quien quiere guardar y encontrar información fácilmente",
    url: "https://evernote.com", tags: ["notas", "organización", "documentos", "memoria externa", "búsqueda"]
  },
  {
    id: "ap-trello", name: "Trello", brand: "Atlassian", category: P, sub: "Tableros de proyectos",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Herramienta de tableros con tarjetas que se mueven entre columnas para seguir el avance de tareas y proyectos. Es muy visual y sirve tanto para uso personal como para equipos y familias.",
    features: ["Tableros y tarjetas visuales", "Listas de comprobación y fechas", "Colaboración en equipo y en familia"],
    goodFor: "Personas y equipos que organizan proyectos de forma visual",
    url: "https://trello.com", tags: ["kanban", "proyectos", "tareas", "equipo", "visual"]
  },
  {
    id: "ap-rescuetime", name: "RescueTime", brand: "RescueTime", category: P, sub: "Análisis del tiempo",
    type: "App", price: "Freemium", spanish: false,
    description: "Herramienta que registra automáticamente el tiempo dedicado a cada aplicación y web en el ordenador y el móvil. Genera informes y permite fijar metas de tiempo concentrado y bloquear distracciones.",
    features: ["Registro automático del tiempo", "Informes semanales de uso", "Metas y bloqueo de distracciones"],
    goodFor: "Quien quiere saber en qué se le va el tiempo",
    url: "https://www.rescuetime.com", tags: ["tiempo", "productividad", "informes", "distracciones", "hábitos"]
  },
  {
    id: "ap-habitica", name: "Habitica", brand: "HabitRPG", category: P, sub: "Hábitos",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación que convierte hábitos y tareas en un juego de rol: completar pendientes hace subir de nivel a un personaje y fallarlos le resta vida. Se puede jugar en grupo para animarse mutuamente.",
    features: ["Hábitos convertidos en juego de rol", "Recompensas, niveles y equipamiento", "Grupos y retos compartidos"],
    goodFor: "Personas que se motivan con juegos para crear hábitos",
    url: "https://habitica.com", tags: ["hábitos", "gamificación", "tareas", "motivación", "rol"]
  },

  // ── Ejercicio y movimiento ──
  {
    id: "ap-strava", name: "Strava", brand: "Strava", category: E, sub: "Correr y ciclismo",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para registrar carreras, rutas en bicicleta, caminatas y otros deportes con GPS, y compartirlos con una comunidad. Ofrece estadísticas, rutas, retos y clubes que ayudan a mantener la constancia.",
    features: ["Registro de actividades con GPS", "Retos mensuales y clubes", "Rutas guardadas y estadísticas detalladas"],
    goodFor: "Corredores, ciclistas y caminantes que quieren seguir su actividad",
    highlight: true,
    url: "https://www.strava.com", tags: ["correr", "ciclismo", "gps", "comunidad", "caminar"]
  },
  {
    id: "ap-nike-training-club", name: "Nike Training Club", brand: "Nike", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita de entrenamientos guiados en vídeo de fuerza, cardio, yoga y movilidad, con programas por niveles. Muchos ejercicios se hacen sin material y en poco espacio, ideales para casa o de viaje.",
    features: ["Entrenamientos gratuitos en vídeo", "Programas de varias semanas", "Muchos ejercicios sin material"],
    goodFor: "Quien quiere entrenar en casa sin pagar suscripción",
    url: "https://www.nike.com", tags: ["entrenamiento", "casa", "fuerza", "gratis", "yoga"]
  },
  {
    id: "ap-adidas-running", name: "adidas Running", brand: "adidas", category: E, sub: "Correr y ciclismo",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para registrar carreras y caminatas con GPS, con planes de entrenamiento, retos comunitarios y seguimiento del calzado. Es la evolución de la conocida app Runtastic, muy usada por corredores de todos los niveles.",
    features: ["Registro de carreras con GPS", "Planes de entrenamiento por objetivos", "Retos con la comunidad"],
    goodFor: "Personas que empiezan a correr o caminar con regularidad",
    url: "https://www.runtastic.com", tags: ["correr", "caminar", "gps", "planes", "retos"]
  },
  {
    id: "ap-fitbod", name: "Fitbod", brand: "Fitbod", category: E, sub: "Fuerza",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación que genera rutinas de fuerza personalizadas según el material disponible, el historial y la recuperación de cada grupo muscular. Explica cada ejercicio con vídeos y ajusta pesos y repeticiones.",
    features: ["Rutinas de fuerza personalizadas", "Vídeos de cada ejercicio", "Ajuste según recuperación muscular"],
    goodFor: "Personas que entrenan fuerza en gimnasio o en casa",
    url: "https://fitbod.me", tags: ["fuerza", "gimnasio", "pesas", "rutinas", "personalizado"]
  },
  {
    id: "ap-freeletics", name: "Freeletics", brand: "Freeletics", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de entrenamiento con el peso corporal que crea planes personalizados según objetivos y nivel. Propone sesiones intensas y breves que pueden hacerse en casa o al aire libre sin material.",
    features: ["Entrenamientos con peso corporal", "Planes adaptados al nivel", "Sesiones cortas sin material"],
    goodFor: "Quien quiere entrenar intenso en poco tiempo",
    url: "https://www.freeletics.com", tags: ["peso corporal", "hiit", "casa", "planes", "intensidad"]
  },
  {
    id: "ap-seven", name: "Seven", brand: "Perigee", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de entrenamientos de siete minutos basados en el circuito de alta intensidad popularizado en 2013. Propone una sesión corta diaria con una silla y una pared, sin más material.",
    features: ["Sesiones de siete minutos", "No necesita ningún material", "Retos y rachas diarias"],
    goodFor: "Personas con poco tiempo que quieren moverse cada día",
    url: "https://seven.app", tags: ["siete minutos", "hiit", "casa", "breve", "rutina"]
  },
  {
    id: "ap-sworkit", name: "Sworkit", brand: "Sworkit", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de entrenamientos en vídeo que se adaptan al tiempo disponible, desde cinco minutos, con fuerza, cardio, yoga y estiramientos. Tiene versiones para familias, centros educativos y empresas que quieren promover la actividad física.",
    features: ["Sesiones desde cinco minutos", "Fuerza, cardio y estiramientos", "Planes según objetivos personales"],
    goodFor: "Quien busca entrenamientos flexibles según su tiempo",
    url: "https://sworkit.com", tags: ["entrenamiento", "casa", "estiramientos", "flexible", "familia"]
  },
  {
    id: "ap-centr", name: "Centr", brand: "Centr", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Suscripción", spanish: false,
    description: "Plataforma de bienestar creada por el actor Chris Hemsworth con entrenamientos, planes de comidas y meditaciones. Ofrece programas de fuerza, cardio y movilidad con entrenadores profesionales y opciones para distintos niveles.",
    features: ["Entrenamientos guiados por entrenadores profesionales", "Planes de comidas y recetas", "Meditaciones y contenido sobre descanso"],
    goodFor: "Personas que quieren ejercicio, comida y descanso en un solo plan",
    url: "https://centr.com", tags: ["entrenamiento", "nutrición", "fuerza", "bienestar", "programas"]
  },
  {
    id: "ap-sweat", name: "Sweat", brand: "Sweat", category: E, sub: "Entrenamiento en casa",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de programas de entrenamiento con entrenadoras, de fuerza, pilates, yoga, cardio y postparto. Organiza semanas de ejercicio por niveles para practicar en casa o en el gimnasio con el material disponible.",
    features: ["Programas guiados por entrenadoras", "Opciones de pilates y postparto", "En casa o en el gimnasio"],
    goodFor: "Mujeres que buscan programas estructurados por semanas",
    url: "https://sweat.com", tags: ["entrenamiento", "mujeres", "pilates", "fuerza", "postparto"]
  },
  {
    id: "ap-down-dog", name: "Down Dog", brand: "Yoga Buddhi", category: E, sub: "Yoga y pilates",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de yoga que genera una sesión distinta cada vez según el nivel, la duración, el estilo y las zonas que se quieran trabajar. Tiene apps hermanas de pilates, barre, HIIT y meditación.",
    features: ["Sesiones de yoga nuevas cada vez", "Duración, nivel y estilo a elegir", "Instrucciones de voz en español"],
    goodFor: "Quien quiere practicar yoga en casa a su ritmo",
    highlight: true,
    url: "https://www.downdogapp.com", tags: ["yoga", "casa", "flexibilidad", "pilates", "español"]
  },
  {
    id: "ap-alo-moves", name: "Alo Moves", brand: "Alo", category: E, sub: "Yoga y pilates",
    type: "App", price: "Suscripción", spanish: false,
    description: "Plataforma de clases en vídeo de yoga, pilates, barre, fuerza y meditación con profesores reconocidos. Organiza series por niveles y objetivos para practicar en casa desde el móvil, la tableta o la televisión.",
    features: ["Clases de yoga y pilates", "Series organizadas por niveles", "Sesiones de meditación y movilidad"],
    goodFor: "Practicantes de yoga que buscan variedad de profesores",
    url: "https://www.alomoves.com", tags: ["yoga", "pilates", "barre", "clases", "meditación"]
  },
  {
    id: "ap-asana-rebel", name: "Asana Rebel", brand: "Asana Rebel", category: E, sub: "Yoga y pilates",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación que mezcla ejercicios inspirados en el yoga con entrenamientos de fuerza y cardio en sesiones cortas. Incluye planes por objetivos y propuestas de hábitos de descanso y alimentación para el día a día.",
    features: ["Yoga combinado con fitness", "Sesiones cortas para cada día", "Planes según objetivos personales"],
    goodFor: "Personas que quieren un yoga más dinámico",
    url: "https://asanarebel.com", tags: ["yoga", "fitness", "flexibilidad", "sesiones cortas", "hábitos"]
  },
  {
    id: "ap-les-mills-plus", name: "LES MILLS+", brand: "Les Mills", category: E, sub: "Clases dirigidas",
    type: "App", price: "Suscripción", spanish: true,
    description: "Plataforma con las clases dirigidas de Les Mills, como BODYPUMP, BODYCOMBAT o BODYBALANCE, para hacer en casa. Ofrece cientos de sesiones de fuerza, cardio, baile y movilidad para distintos niveles de forma física.",
    features: ["Clases dirigidas conocidas de gimnasio", "Fuerza, cardio y baile", "Programas pensados para principiantes"],
    goodFor: "Quien disfruta de las clases colectivas de gimnasio",
    url: "https://www.lesmills.com", tags: ["clases dirigidas", "baile", "fuerza", "cardio", "casa"]
  },
  {
    id: "ap-apple-fitness-plus", name: "Apple Fitness+", brand: "Apple", category: E, sub: "Clases dirigidas",
    type: "Servicio", price: "Suscripción", spanish: true,
    description: "Servicio de entrenamientos en vídeo de Apple con yoga, fuerza, pilates, baile, meditación y caminatas guiadas. Se integra con el Apple Watch para mostrar en pantalla la actividad durante la sesión.",
    features: ["Clases variadas en vídeo", "Integración con Apple Watch", "Caminatas y meditaciones guiadas"],
    goodFor: "Usuarios de Apple que quieren clases guiadas en casa",
    url: "https://www.apple.com", tags: ["apple", "clases", "yoga", "baile", "caminar"]
  },
  {
    id: "ap-peloton-app", name: "Peloton App", brand: "Peloton", category: E, sub: "Clases dirigidas",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de clases en directo y grabadas de fuerza, carrera, yoga, ciclismo y meditación, utilizable sin las máquinas de la marca. Incluye programas por niveles y desafíos con la comunidad.",
    features: ["Clases en directo y grabadas", "Sin necesidad de máquinas", "Programas por niveles y desafíos"],
    goodFor: "Quien se motiva con clases en directo y comunidad",
    url: "https://www.onepeloton.com", tags: ["clases", "ciclismo", "fuerza", "comunidad", "directo"]
  },
  {
    id: "ap-zwift", name: "Zwift", brand: "Zwift", category: E, sub: "Ciclismo virtual",
    type: "App", price: "Suscripción", spanish: false,
    description: "Plataforma de ciclismo y carrera en interiores con mundos virtuales en 3D, conectada a rodillos o cintas. Permite rodar con otras personas, seguir planes de entrenamiento y participar en eventos.",
    features: ["Mundos virtuales en 3D", "Conexión con rodillos y cintas", "Eventos y planes de entrenamiento"],
    goodFor: "Ciclistas y corredores que entrenan en interiores",
    url: "https://www.zwift.com", tags: ["ciclismo", "rodillo", "virtual", "interior", "comunidad"]
  },
  {
    id: "ap-just-dance-now", name: "Just Dance Now", brand: "Ubisoft", category: E, sub: "Baile",
    type: "App", price: "Freemium", spanish: true,
    description: "Versión del juego de baile Just Dance en la que el móvil sirve de mando y la coreografía se ve en una pantalla. Permite bailar canciones populares en grupo siguiendo los pasos.",
    features: ["Coreografías de canciones populares", "El móvil hace de mando", "Partidas en grupo en casa"],
    goodFor: "Familias y amigos que quieren moverse bailando",
    url: "https://justdancenow.com", tags: ["baile", "música", "familia", "juego", "coordinación"]
  },
  {
    id: "ap-ring-fit-adventure", name: "Ring Fit Adventure", brand: "Nintendo", category: E, sub: "Videojuegos activos",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Videojuego de aventuras para Nintendo Switch que se juega con un aro flexible y una cinta en la pierna, convirtiendo ejercicios en combates. Permite ajustar la intensidad y ofrece minijuegos de movimiento.",
    features: ["Aro y cinta de pierna incluidos", "Intensidad ajustable a cada persona", "Modo aventura y minijuegos"],
    goodFor: "Quien se mueve más jugando a un videojuego",
    url: "https://www.nintendo.com", tags: ["videojuego", "switch", "ejercicio", "juego activo", "familia"]
  },
  {
    id: "ap-silversneakers-go", name: "SilverSneakers GO", brand: "Tivity Health", category: E, sub: "Ejercicio para mayores",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación de entrenamientos para personas mayores del programa estadounidense SilverSneakers, con ejercicios de fuerza, equilibrio y movilidad. Está disponible para afiliados a planes de salud de Estados Unidos que lo incluyen.",
    features: ["Ejercicios pensados para mayores", "Ejercicios de equilibrio y movilidad", "Programas organizados por niveles"],
    goodFor: "Mayores en Estados Unidos con acceso al programa",
    url: "https://www.silversneakers.com", tags: ["mayores", "equilibrio", "movilidad", "fuerza", "estados unidos"]
  },
  {
    id: "ap-komoot", name: "komoot", brand: "komoot", category: E, sub: "Senderismo y rutas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para planificar y seguir rutas de senderismo, ciclismo y carrera con mapas detallados y navegación por voz. Muestra desniveles y tipos de camino y permite descubrir rutas de otras personas.",
    features: ["Planificación de rutas a medida", "Navegación guiada por voz", "Mapas descargados para usar sin conexión"],
    goodFor: "Senderistas y ciclistas que quieren descubrir rutas nuevas",
    url: "https://www.komoot.com", tags: ["senderismo", "rutas", "ciclismo", "mapas", "naturaleza"]
  },

  // ── Aprender algo nuevo ──
  {
    id: "ap-memrise", name: "Memrise", brand: "Memrise", category: A, sub: "Idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para aprender idiomas con vídeos de hablantes nativos, repaso espaciado de vocabulario y conversaciones de práctica. Se centra en el idioma que se usa en situaciones reales del día a día y en viajes.",
    features: ["Vídeos de hablantes nativos", "Repaso espaciado de vocabulario", "Práctica de conversación con situaciones reales"],
    goodFor: "Personas que quieren aprender vocabulario útil de otro idioma",
    url: "https://www.memrise.com", tags: ["idiomas", "vocabulario", "repaso espaciado", "nativos", "aprender"]
  },
  {
    id: "ap-mondly", name: "Mondly", brand: "Pearson", category: A, sub: "Idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de idiomas con lecciones diarias, reconocimiento de voz y conversaciones simuladas en más de treinta lenguas. Permite aprender desde el español y practicar frases de uso cotidiano con ejercicios muy breves.",
    features: ["Más de treinta idiomas", "Reconocimiento de voz para pronunciar", "Lecciones diarias cortas y progresivas"],
    goodFor: "Quien quiere iniciarse en varios idiomas desde el español",
    url: "https://www.mondly.com", tags: ["idiomas", "conversación", "voz", "lecciones", "aprender"]
  },
  {
    id: "ap-rosetta-stone", name: "Rosetta Stone", brand: "Rosetta Stone", category: A, sub: "Idiomas",
    type: "App", price: "Suscripción", spanish: true,
    description: "Programa de idiomas basado en la inmersión, que enseña asociando imágenes, sonidos y palabras sin traducir. Incluye ejercicios de pronunciación con reconocimiento de voz y lecciones progresivas que avanzan según el nivel.",
    features: ["Método de inmersión sin traducciones", "Reconocimiento de la pronunciación al hablar", "Lecciones progresivas por niveles"],
    goodFor: "Personas que prefieren aprender por inmersión",
    url: "https://www.rosettastone.com", tags: ["idiomas", "inmersión", "pronunciación", "aprender", "lecciones"]
  },
  {
    id: "ap-italki", name: "italki", brand: "italki", category: A, sub: "Idiomas",
    type: "Plataforma web", price: "Pago único", spanish: true,
    description: "Plataforma que conecta con profesores de idiomas para clases individuales por videollamada, pagando cada clase. Se puede elegir profesor por idioma, precio, horario y estilo de enseñanza, y reservar solo cuando se necesite.",
    features: ["Clases individuales por vídeo", "Pago por cada clase reservada", "Profesores de muchos idiomas"],
    goodFor: "Quien quiere practicar conversación con un profesor",
    url: "https://www.italki.com", tags: ["idiomas", "profesores", "conversación", "clases", "en línea"]
  },
  {
    id: "ap-lingoda", name: "Lingoda", brand: "Lingoda", category: A, sub: "Idiomas",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Escuela de idiomas en línea con clases en grupos reducidos o individuales y profesores nativos, organizadas por niveles del marco europeo. Ofrece inglés, alemán, francés, español y otros idiomas con horarios flexibles.",
    features: ["Clases en grupos reducidos", "Niveles del marco europeo", "Profesores nativos y titulados"],
    goodFor: "Personas que quieren clases estructuradas de idiomas en línea",
    url: "https://www.lingoda.com", tags: ["idiomas", "clases", "inglés", "alemán", "en línea"]
  },
  {
    id: "ap-brilliant", name: "Brilliant", brand: "Brilliant", category: A, sub: "Ciencia y matemáticas",
    type: "App", price: "Freemium", spanish: false,
    description: "Plataforma para aprender matemáticas, lógica, ciencia de datos, programación y física resolviendo problemas interactivos. Cada lección es breve y propone razonar paso a paso en lugar de memorizar fórmulas sin entenderlas.",
    features: ["Lecciones interactivas breves y visuales", "Matemáticas, lógica y programación", "Se aprende resolviendo problemas paso a paso"],
    goodFor: "Curiosos que quieren aprender ciencias razonando",
    highlight: true,
    url: "https://brilliant.org", tags: ["matemáticas", "lógica", "ciencia", "programación", "interactivo"]
  },
  {
    id: "ap-skillshare", name: "Skillshare", brand: "Skillshare", category: A, sub: "Cursos creativos",
    type: "Plataforma web", price: "Suscripción", spanish: false,
    description: "Plataforma de cursos en vídeo centrados en habilidades creativas como ilustración, fotografía, diseño, escritura o manualidades. Cada curso incluye un proyecto práctico para aplicar lo aprendido y compartirlo con otros alumnos.",
    features: ["Miles de cursos creativos", "Proyecto práctico en cada curso", "Acceso ilimitado con suscripción"],
    goodFor: "Personas que quieren aprender una habilidad creativa",
    url: "https://www.skillshare.com", tags: ["cursos", "creatividad", "dibujo", "fotografía", "diseño"]
  },
  {
    id: "ap-flowkey", name: "flowkey", brand: "flowkey", category: A, sub: "Música",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para aprender piano con canciones conocidas, que escucha lo que se toca y espera a que se acierte cada nota. Funciona con piano acústico o digital y tiene cursos desde cero.",
    features: ["Detecta las notas que tocas", "Canciones de varios estilos", "Cursos para empezar desde cero"],
    goodFor: "Adultos y jóvenes que quieren aprender piano en casa",
    url: "https://www.flowkey.com", tags: ["piano", "música", "instrumento", "aprender", "canciones"]
  },
  {
    id: "ap-fender-play", name: "Fender Play", brand: "Fender", category: A, sub: "Música",
    type: "App", price: "Suscripción", spanish: false,
    description: "Plataforma de la marca de guitarras Fender para aprender guitarra eléctrica, acústica, bajo o ukelele con vídeos y canciones. Organiza el aprendizaje en rutas por estilo musical, como rock, pop, blues o folk.",
    features: ["Guitarra, bajo y ukelele", "Lecciones en vídeo por estilos", "Canciones conocidas para practicar"],
    goodFor: "Principiantes que quieren aprender guitarra o ukelele",
    url: "https://www.fender.com", tags: ["guitarra", "música", "ukelele", "instrumento", "aprender"]
  },
  {
    id: "ap-drawabox", name: "Drawabox", brand: "Drawabox", category: A, sub: "Dibujo",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Curso gratuito en línea de fundamentos del dibujo basado en ejercicios de líneas, elipses y cajas para entender el espacio en tres dimensiones. Se apoya en una comunidad que revisa los ejercicios.",
    features: ["Lecciones gratuitas de dibujo", "Ejercicios de construcción espacial", "Comunidad que revisa trabajos"],
    goodFor: "Personas que quieren aprender a dibujar desde los fundamentos",
    url: "https://drawabox.com", tags: ["dibujo", "gratis", "arte", "perspectiva", "práctica"]
  },
  {
    id: "ap-anki", name: "Anki", brand: "Anki", category: A, sub: "Tarjetas de memoria",
    type: "App", price: "Freemium", spanish: true,
    description: "Programa de tarjetas de estudio que usa la repetición espaciada para programar cada repaso en el momento adecuado. Es gratuito en ordenador y Android y permite crear o descargar mazos sobre cualquier tema.",
    features: ["Repaso con repetición espaciada", "Mazos propios o compartidos", "Gratuito en ordenador y Android"],
    goodFor: "Estudiantes y curiosos que quieren memorizar a largo plazo",
    evidence: "La repetición espaciada es una técnica de estudio con buen respaldo en la investigación sobre aprendizaje.",
    highlight: true,
    url: "https://apps.ankiweb.net", tags: ["tarjetas", "repetición espaciada", "estudio", "memoria", "gratis"]
  },
  {
    id: "ap-quizlet", name: "Quizlet", brand: "Quizlet", category: A, sub: "Tarjetas de memoria",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma de estudio con tarjetas, juegos y pruebas para repasar vocabulario, fechas o conceptos. Tiene millones de colecciones creadas por otros usuarios y modos de aprendizaje adaptativos que insisten en lo que más cuesta.",
    features: ["Tarjetas y juegos de repaso", "Millones de colecciones compartidas", "Modos de aprendizaje adaptativos"],
    goodFor: "Estudiantes que preparan exámenes o aprenden vocabulario",
    url: "https://quizlet.com", tags: ["tarjetas", "estudio", "exámenes", "vocabulario", "repaso"]
  },
  {
    id: "ap-kahoot", name: "Kahoot!", brand: "Kahoot!", category: A, sub: "Aprendizaje con juegos",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma de cuestionarios en forma de juego que se usa en aulas, empresas y familias para repasar contenidos. Permite crear preguntas propias o jugar con millones de cuestionarios ya hechos.",
    features: ["Cuestionarios en forma de juego", "Juego en grupo o en solitario", "Creación de preguntas propias"],
    goodFor: "Docentes, familias y grupos que quieren repasar jugando",
    url: "https://kahoot.com", tags: ["cuestionarios", "juego", "aula", "familia", "repaso"]
  },
  {
    id: "ap-blinkist", name: "Blinkist", brand: "Blinkist", category: A, sub: "Resúmenes de libros",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación que ofrece resúmenes de libros de no ficción en texto y audio de unos quince minutos. Sirve para conocer las ideas principales de un libro y decidir si leerlo entero.",
    features: ["Resúmenes de quince minutos", "Disponible en texto y en audio", "Libros de no ficción"],
    goodFor: "Personas con poco tiempo que quieren descubrir libros",
    url: "https://www.blinkist.com", tags: ["libros", "resúmenes", "audio", "no ficción", "lectura"]
  },
  {
    id: "ap-ted", name: "TED", brand: "TED Conferences", category: A, sub: "Charlas y divulgación",
    type: "App", price: "Gratis", spanish: true,
    description: "Charlas breves y gratuitas de expertos sobre ciencia, tecnología, psicología, arte y sociedad, con subtítulos en muchos idiomas, incluido el español. Permiten aprender ideas nuevas en menos de veinte minutos.",
    features: ["Charlas gratuitas y breves", "Subtítulos disponibles en español", "Temas muy variados de divulgación"],
    goodFor: "Curiosos que quieren descubrir ideas nuevas en poco tiempo",
    url: "https://www.ted.com", tags: ["charlas", "divulgación", "gratis", "ciencia", "ideas"]
  }
];
