// Lote w2a: apps y plataformas de entrenamiento cognitivo, aprendizaje, bienestar mental y productividad.
// Solo productos reales; las URL apuntan a la portada oficial de la marca o del producto.
const C = "Entrenamiento cognitivo (apps)";
const A = "Aprender algo nuevo";
const M = "Meditación y bienestar mental";
const P = "Productividad y concentración";

export default [
  // ── Entrenamiento cognitivo (apps) ──
  {
    id: "w2a-big-brain-academy", name: "Big Brain Academy: Batalla de ingenios", brand: "Nintendo", category: C, sub: "Juegos de consola",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego para Nintendo Switch con minijuegos rápidos de memoria, cálculo, análisis, identificación y percepción visual. Se puede jugar en solitario o en familia, y está pensado como entretenimiento para ejercitar la agilidad mental de forma ligera.",
    features: ["Cinco categorías de minijuegos", "Modo para jugar en familia", "Partidas cortas de pocos minutos"],
    goodFor: "Familias y personas que buscan retos mentales ligeros en la consola",
    highlight: true,
    url: "https://www.nintendo.com", tags: ["nintendo switch", "minijuegos", "familia", "agilidad mental", "consola"]
  },
  {
    id: "w2a-profesor-layton", name: "El profesor Layton y la villa misteriosa HD", brand: "Level-5", category: C, sub: "Acertijos y aventura",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Aventura en la que la historia avanza resolviendo decenas de acertijos de lógica, geometría y pensamiento lateral. La versión para móviles adapta el clásico de consola y permite jugar a ritmo propio, sin prisas ni tiempo límite.",
    features: ["Más de cien acertijos variados", "Sistema de pistas por niveles", "Historia con animaciones y doblaje"],
    goodFor: "Quien disfruta resolviendo acertijos dentro de una historia",
    url: "https://www.level5.co.jp", tags: ["acertijos", "aventura", "lógica", "móvil", "layton"]
  },
  {
    id: "w2a-tetris-effect", name: "Tetris Effect: Connected", brand: "Enhance", category: C, sub: "Juegos de consola",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Versión del clásico de piezas que caen acompañada de música y efectos visuales que reaccionan a cada movimiento. Incluye modos relajados y modos competitivos, y está disponible en consolas, ordenador y realidad virtual.",
    features: ["Modo zen sin presión de tiempo", "Música y visuales sincronizados", "Modos cooperativos en línea"],
    goodFor: "Quien quiere un Tetris inmersivo y relajante en consola u ordenador",
    url: "https://www.tetriseffect.game", tags: ["tetris", "puzle", "consola", "música", "realidad virtual"]
  },
  {
    id: "w2a-monument-valley", name: "Monument Valley", brand: "ustwo games", category: C, sub: "Puzles visuales",
    type: "App", price: "Pago único", spanish: true,
    description: "Juego de puzles en el que se guía a una princesa por construcciones imposibles inspiradas en ilusiones ópticas. Cada nivel se resuelve girando y moviendo partes del escenario, con un ritmo pausado y una estética muy cuidada.",
    features: ["Arquitecturas basadas en ilusiones ópticas", "Sin tiempo límite ni penalizaciones", "Secuelas con nuevos capítulos"],
    goodFor: "Quien busca puzles visuales tranquilos y de gran belleza",
    highlight: true,
    url: "https://www.monumentvalleygame.com", tags: ["puzle", "ilusiones ópticas", "percepción espacial", "móvil", "relajante"]
  },
  {
    id: "w2a-the-witness", name: "The Witness", brand: "Thekla", category: C, sub: "Puzles de exploración",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de exploración en una isla llena de paneles con laberintos cuyas reglas hay que descubrir sin instrucciones. Plantea cientos de puzles que exigen observar el entorno, deducir patrones y aplicar lo aprendido en retos cada vez más complejos.",
    features: ["Cientos de puzles sin tutorial explícito", "Reglas que se deducen observando", "Mundo abierto para explorar libremente"],
    goodFor: "Aficionados a la lógica que disfrutan descubriendo reglas por sí mismos",
    url: "https://www.thewitness.net", tags: ["puzles", "lógica", "exploración", "deducción", "videojuego"]
  },
  {
    id: "w2a-portal-2", name: "Portal 2", brand: "Valve", category: C, sub: "Puzles en primera persona",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Videojuego de puzles en primera persona en el que se abren portales en las paredes para superar salas de pruebas. Combina razonamiento espacial y humor, e incluye un modo cooperativo para resolver los retos entre dos personas.",
    features: ["Puzles basados en física y portales", "Modo cooperativo para dos", "Editor de niveles de la comunidad"],
    goodFor: "Jugadores que disfrutan de retos espaciales con humor",
    url: "https://www.thinkwithportals.com", tags: ["puzles", "razonamiento espacial", "cooperativo", "videojuego", "pc"]
  },
  {
    id: "w2a-baba-is-you", name: "Baba Is You", brand: "Hempuli", category: C, sub: "Puzles de lógica",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de puzles en el que las reglas del nivel aparecen como bloques de palabras que se pueden empujar y recombinar. Cambiar una frase cambia cómo funciona el mundo, lo que obliga a pensar de forma creativa y flexible.",
    features: ["Reglas que se reescriben moviendo palabras", "Más de doscientos niveles", "Disponible en consola, ordenador y móvil"],
    goodFor: "Quien busca puzles originales que premian la flexibilidad mental",
    url: "https://www.hempuli.com", tags: ["puzles", "lógica", "creatividad", "videojuego", "indie"]
  },
  {
    id: "w2a-the-room", name: "The Room", brand: "Fireproof Games", category: C, sub: "Puzles de escape",
    type: "App", price: "Pago único", spanish: true,
    description: "Serie de juegos de puzles en los que se examinan cajas y mecanismos misteriosos para descubrir cómo abrirlos. Exige observar detalles, manipular piezas en tres dimensiones y relacionar pistas, con un ambiente de misterio cuidado.",
    features: ["Mecanismos en tres dimensiones táctiles", "Sistema de pistas progresivas", "Varias entregas de la saga disponibles"],
    goodFor: "Amantes de las salas de escape y los mecanismos ingeniosos",
    url: "https://www.fireproofgames.com", tags: ["escape room", "puzles", "observación", "móvil", "misterio"]
  },
  {
    id: "w2a-two-dots", name: "Two Dots", brand: "Playdots", category: C, sub: "Puzles casuales",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de puzles en el que se unen puntos del mismo color con un número limitado de movimientos. Sus niveles añaden obstáculos poco a poco, lo que invita a planificar jugadas en partidas breves y de diseño minimalista.",
    features: ["Miles de niveles progresivos", "Movimientos limitados por nivel", "Diseño minimalista y colorido"],
    goodFor: "Quien quiere un pasatiempo breve que pida algo de planificación",
    url: "https://www.weplaydots.com", tags: ["puzle", "colores", "planificación", "móvil", "casual"]
  },
  {
    id: "w2a-cut-the-rope", name: "Cut the Rope", brand: "ZeptoLab", category: C, sub: "Puzles de física",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de física en el que hay que cortar cuerdas en el orden y el momento justos para que un caramelo llegue a la boca de Om Nom. Combina causa y efecto, precisión y planificación en niveles cortos aptos para todas las edades.",
    features: ["Puzles basados en física sencilla", "Niveles cortos y progresivos", "Apto para niños y adultos"],
    goodFor: "Familias que buscan puzles de causa y efecto sencillos",
    url: "https://www.zeptolab.com", tags: ["puzles", "física", "familia", "móvil", "causa y efecto"]
  },
  {
    id: "w2a-flow-free", name: "Flow Free", brand: "Big Duck Games", category: C, sub: "Puzles de lógica",
    type: "App", price: "Freemium", spanish: true,
    description: "Puzle en el que se unen parejas de puntos del mismo color con tuberías que deben llenar todo el tablero sin cruzarse. Ofrece tableros de distintos tamaños y un modo contrarreloj, con reglas sencillas que se aprenden en segundos.",
    features: ["Miles de tableros gratuitos", "Modo contrarreloj opcional para más reto", "Reglas simples, dificultad progresiva"],
    goodFor: "Quien busca un puzle de lógica rápido para ratos sueltos",
    url: "https://www.bigduckgames.com", tags: ["puzle", "lógica", "tablero", "móvil", "gratis"]
  },
  {
    id: "w2a-kami-2", name: "KAMI 2", brand: "State of Play", category: C, sub: "Puzles visuales",
    type: "App", price: "Freemium", spanish: true,
    description: "Puzle en el que hay que cubrir un diseño de papel de un solo color usando el menor número de movimientos posible. Pide observar la forma de las zonas y anticipar el efecto de cada jugada, con una estética de papel plegado.",
    features: ["Diseños inspirados en papel japonés", "Límite de movimientos por puzle", "Puzles diarios y editor propio"],
    goodFor: "Quien disfruta pensando varias jugadas por adelantado",
    url: "https://www.stateofplaygames.com", tags: ["puzle", "colores", "planificación", "móvil", "estética"]
  },
  {
    id: "w2a-mini-metro", name: "Mini Metro", brand: "Dinosaur Polo Club", category: C, sub: "Estrategia y planificación",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de estrategia en el que se diseña la red de metro de una ciudad que crece sin parar. Hay que trazar y rehacer líneas con recursos limitados, lo que pone a prueba la planificación y la toma de decisiones bajo presión creciente.",
    features: ["Mapas inspirados en ciudades reales", "Recursos limitados que obligan a priorizar", "Modo creativo sin presión"],
    goodFor: "Quien disfruta organizando sistemas y planificando con calma",
    url: "https://dinopoloclub.com", tags: ["estrategia", "planificación", "metro", "minimalista", "videojuego"]
  },
  {
    id: "w2a-2048", name: "2048", brand: "Gabriele Cirulli", category: C, sub: "Puzles numéricos",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Puzle numérico en el que se deslizan fichas por una cuadrícula para sumar parejas iguales hasta alcanzar la ficha 2048. Es sencillo de aprender, se juega en el navegador y requiere anticipar cómo quedará el tablero tras cada movimiento.",
    features: ["Se juega en el navegador", "Reglas sencillas con números", "Partidas rápidas sin registro"],
    goodFor: "Quien busca un reto numérico rápido desde el ordenador",
    url: "https://play2048.co", tags: ["números", "puzle", "navegador", "cálculo", "gratis"]
  },
  {
    id: "w2a-nyt-games", name: "NYT Games", brand: "The New York Times", category: C, sub: "Crucigramas y palabras",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de juegos del diario estadounidense que reúne su crucigrama, Spelling Bee, Connections, Strands y otros pasatiempos diarios. Está en inglés y ofrece una parte gratuita y una suscripción para acceder al archivo completo.",
    features: ["Crucigrama diario y minicrucigrama", "Spelling Bee y Connections", "Archivo histórico con suscripción"],
    goodFor: "Personas que leen inglés y quieren un hábito diario de palabras",
    url: "https://www.nytimes.com", tags: ["crucigramas", "palabras", "inglés", "pasatiempos diarios", "periódico"]
  },
  {
    id: "w2a-el-pais-pasatiempos", name: "Pasatiempos de El País", brand: "El País", category: C, sub: "Crucigramas y palabras",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Sección de juegos del diario El País con crucigramas, autodefinidos, sudokus y otros pasatiempos que se renuevan cada día. Se juegan en el navegador o en la aplicación del periódico, en español y con distintos niveles de dificultad.",
    features: ["Crucigramas y autodefinidos diarios", "Sudokus de varios niveles", "Disponible en web y en la app"],
    goodFor: "Lectores en español que quieren pasatiempos diarios en pantalla",
    url: "https://elpais.com", tags: ["crucigramas", "autodefinidos", "sudoku", "español", "periódico"]
  },
  {
    id: "w2a-guardian-crosswords", name: "Crucigramas de The Guardian", brand: "The Guardian", category: C, sub: "Crucigramas y palabras",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Colección de crucigramas en inglés del diario británico, incluidos los famosos crucigramas crípticos, que se pueden resolver en línea. Es una opción para practicar vocabulario y razonamiento verbal en inglés con un archivo amplio de puzles.",
    features: ["Crucigramas crípticos y rápidos", "Archivo de puzles anteriores", "Se resuelven en el navegador"],
    goodFor: "Aficionados a los crucigramas con buen nivel de inglés",
    url: "https://www.theguardian.com", tags: ["crucigramas", "inglés", "crípticos", "vocabulario", "periódico"]
  },
  {
    id: "w2a-kenken", name: "KenKen", brand: "KenKen Puzzle", category: C, sub: "Cálculo mental",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Puzle numérico en cuadrícula que combina la lógica del sudoku con operaciones de suma, resta, multiplicación y división. Cada bloque indica un resultado y una operación, de modo que hay que hacer cálculo mental mientras se razona.",
    features: ["Combina lógica y aritmética", "Cuadrículas de distintos tamaños", "Puzles nuevos cada día"],
    goodFor: "Quien quiere practicar cálculo mental con un formato de lógica",
    url: "https://www.kenkenpuzzle.com", tags: ["cálculo mental", "números", "lógica", "aritmética", "puzle"]
  },
  {
    id: "w2a-chessable", name: "Chessable", brand: "Chessable", category: C, sub: "Ajedrez",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma para estudiar ajedrez con cursos interactivos de aperturas, táctica y finales creados por maestros. Usa la repetición espaciada para repasar las jugadas, de forma que lo estudiado vuelve a aparecer en el momento oportuno.",
    features: ["Cursos interactivos de maestros", "Repaso con repetición espaciada", "Contenido gratuito y de pago"],
    goodFor: "Jugadores de ajedrez que quieren estudiar de forma ordenada",
    url: "https://www.chessable.com", tags: ["ajedrez", "aperturas", "táctica", "repetición espaciada", "cursos"]
  },
  {
    id: "w2a-chesskid", name: "ChessKid", brand: "Chess.com", category: C, sub: "Ajedrez",
    type: "App", price: "Freemium", spanish: true,
    description: "Versión infantil y segura de Chess.com con lecciones, vídeos y partidas adaptadas a niñas y niños. Incluye controles para familias y docentes, y presenta el ajedrez con personajes y retos graduados según el nivel.",
    features: ["Lecciones y vídeos para principiantes", "Entorno seguro con control parental", "Herramientas pensadas para escuelas y docentes"],
    goodFor: "Niños que empiezan en el ajedrez y sus familias",
    url: "https://www.chesskid.com", tags: ["ajedrez", "niños", "lecciones", "seguro", "escuela"]
  },
  {
    id: "w2a-online-go", name: "OGS, Online Go Server", brand: "Online-Go.com", category: C, sub: "Go",
    type: "Plataforma web", price: "Gratis", spanish: true,
    description: "Servidor gratuito para jugar al go en el navegador contra personas de todo el mundo o contra el ordenador. Ofrece partidas rápidas y por correspondencia, puzles y un tutorial para aprender las reglas desde cero.",
    features: ["Partidas en vivo y por correspondencia", "Tutorial para aprender desde cero", "Puzles y análisis de partidas"],
    goodFor: "Quien quiere aprender o jugar al go sin instalar nada",
    url: "https://online-go.com", tags: ["go", "estrategia", "juego de tablero", "gratis", "en línea"]
  },
  {
    id: "w2a-smartgo", name: "SmartGo", brand: "Smart Go", category: C, sub: "Go",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación para iPhone e iPad dedicada al go, con problemas, partidas comentadas y la posibilidad de jugar contra el ordenador. Incluye una biblioteca de libros clásicos de go en formato interactivo para estudiar con el tablero en pantalla.",
    features: ["Miles de problemas de go", "Libros interactivos de go", "Juego contra el ordenador"],
    goodFor: "Aficionados al go que estudian en iPhone o iPad",
    url: "https://smartgo.com", tags: ["go", "estrategia", "problemas", "ios", "libros"]
  },
  {
    id: "w2a-clubhouse-games", name: "Clubhouse Games: 51 Worldwide Classics", brand: "Nintendo", category: C, sub: "Juegos de consola",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Recopilación para Nintendo Switch con 51 juegos clásicos de mesa y cartas de todo el mundo, como ajedrez, mahjong, damas o dominó. Incluye explicaciones de cada juego y permite jugar en solitario, en familia o en línea.",
    features: ["51 juegos de mesa y cartas", "Explicaciones de reglas integradas", "Juego local y en línea"],
    goodFor: "Familias y mayores que quieren juegos clásicos en la consola",
    url: "https://www.nintendo.com", tags: ["juegos clásicos", "nintendo switch", "ajedrez", "mahjong", "familia"]
  },
  {
    id: "w2a-picross-s", name: "Picross S", brand: "Jupiter", category: C, sub: "Nonogramas",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Serie de nonogramas para Nintendo Switch en la que se rellenan casillas siguiendo pistas numéricas hasta revelar un dibujo. Ofrece cientos de puzles de dificultad creciente y modos con cuadrículas de colores y de gran tamaño.",
    features: ["Cientos de nonogramas por entrega", "Varios modos de dificultad", "Se juega con mando o táctil"],
    goodFor: "Aficionados a la lógica numérica en la consola",
    url: "https://www.jupiter.co.jp", tags: ["nonogramas", "picross", "lógica", "nintendo switch", "números"]
  },
  {
    id: "w2a-human-resource-machine", name: "Human Resource Machine", brand: "Tomorrow Corporation", category: C, sub: "Puzles de programación",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de puzles en el que se programa a un empleado de oficina para que mueva cajas siguiendo instrucciones sencillas. Introduce de forma lúdica la lógica de la programación, con retos que piden ordenar pasos y optimizar soluciones.",
    features: ["Introducción lúdica a la programación", "Retos de optimización opcionales", "En consola, ordenador y móvil"],
    goodFor: "Curiosos de la programación que disfrutan con los puzles",
    url: "https://tomorrowcorporation.com", tags: ["programación", "lógica", "puzles", "videojuego", "algoritmos"]
  },
  {
    id: "w2a-obra-dinn", name: "Return of the Obra Dinn", brand: "Lucas Pope", category: C, sub: "Deducción",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de investigación en el que se reconstruye qué le ocurrió a cada tripulante de un barco a partir de escenas congeladas. Exige observar con atención, tomar notas y deducir identidades, con un estilo gráfico monocromo muy característico.",
    features: ["Investigación basada en la deducción", "Cuaderno para anotar pistas", "Estética monocroma de estilo retro"],
    goodFor: "Amantes de las historias de detectives y la deducción",
    url: "https://obradinn.com", tags: ["deducción", "misterio", "observación", "videojuego", "detectives"]
  },
  {
    id: "w2a-talos-principle", name: "The Talos Principle", brand: "Croteam", category: C, sub: "Puzles en primera persona",
    type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de puzles en primera persona en el que se superan pruebas con láseres, bloques y mecanismos, mientras la historia plantea preguntas filosóficas. Combina razonamiento espacial con reflexión, y cuenta con secuela y versión remasterizada.",
    features: ["Puzles de lógica espacial", "Historia con temas filosóficos", "Secuela y remasterización disponibles"],
    goodFor: "Quien busca puzles exigentes con una historia para pensar",
    url: "https://www.croteam.com", tags: ["puzles", "filosofía", "razonamiento espacial", "videojuego", "pc"]
  },
  {
    id: "w2a-puzzmo", name: "Puzzmo", brand: "Puzzmo", category: C, sub: "Puzles diarios",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Web de puzles diarios con juegos de palabras, lógica y números creados por diseñadores independientes. Cada día propone una selección nueva que se juega en el navegador, en inglés, con estadísticas para seguir las propias partidas.",
    features: ["Selección nueva de puzles cada día", "Juegos de palabras y lógica", "Se juega en el navegador"],
    goodFor: "Personas que leen inglés y quieren variedad de puzles diarios",
    url: "https://www.puzzmo.com", tags: ["puzles diarios", "palabras", "lógica", "inglés", "navegador"]
  },
  {
    id: "w2a-polytopia", name: "The Battle of Polytopia", brand: "Midjiwan", category: C, sub: "Estrategia y planificación",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de estrategia por turnos en el que se dirige una tribu que explora, investiga tecnologías y expande su territorio. Sus partidas son cortas y sus reglas sencillas, lo que lo hace accesible para planificar a medio plazo sin complicaciones.",
    features: ["Estrategia por turnos en partidas cortas", "Varias tribus con estilos propios", "Juego en solitario o multijugador"],
    goodFor: "Quien quiere estrategia por turnos sencilla en el móvil",
    url: "https://polytopia.io", tags: ["estrategia", "por turnos", "planificación", "móvil", "civilizaciones"]
  },
  {
    id: "w2a-euclidea", name: "Euclidea", brand: "HORIS International", category: C, sub: "Geometría",
    type: "App", price: "Freemium", spanish: true,
    description: "Juego de construcciones geométricas con regla y compás en el que cada nivel pide trazar una figura con el menor número de pasos. Permite redescubrir la geometría clásica de forma práctica y razonada, con niveles de dificultad progresiva.",
    features: ["Construcciones con regla y compás", "Retos de número mínimo de pasos", "Niveles de geometría progresivos"],
    goodFor: "Amantes de las matemáticas y la geometría visual",
    url: "https://www.euclidea.xyz", tags: ["geometría", "matemáticas", "lógica", "móvil", "regla y compás"]
  },

  // ── Aprender algo nuevo ──
  {
    id: "w2a-linkedin-learning", name: "LinkedIn Learning", brand: "LinkedIn", category: A, sub: "Cursos online",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma de cursos en vídeo sobre negocio, tecnología y habilidades creativas impartidos por profesionales. Ofrece rutas de aprendizaje y certificados de finalización, con una parte del catálogo disponible en español.",
    features: ["Miles de cursos en vídeo", "Rutas de aprendizaje temáticas", "Certificados al completar cada curso"],
    goodFor: "Profesionales que quieren aprender habilidades nuevas a su ritmo",
    url: "https://www.linkedin.com/learning", tags: ["cursos", "formación profesional", "vídeo", "certificados", "tecnología"]
  },
  {
    id: "w2a-codecademy", name: "Codecademy", brand: "Codecademy", category: A, sub: "Programación",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Plataforma para aprender a programar escribiendo código directamente en el navegador, con lecciones interactivas de Python, JavaScript, SQL y otros lenguajes. Organiza el contenido en rutas y proyectos prácticos, principalmente en inglés.",
    features: ["Lecciones interactivas en el navegador", "Rutas por lenguaje y profesión", "Proyectos prácticos guiados paso a paso"],
    goodFor: "Principiantes que quieren aprender a programar practicando",
    url: "https://www.codecademy.com", tags: ["programación", "python", "javascript", "cursos", "interactivo"]
  },
  {
    id: "w2a-crehana", name: "Crehana", brand: "Crehana", category: A, sub: "Cursos online",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma latinoamericana de cursos en español sobre diseño, marketing, negocio, tecnología y habilidades personales. Los cursos son en vídeo, con proyectos y certificados, y se pueden seguir desde el ordenador o la aplicación móvil.",
    features: ["Cursos en vídeo en español", "Proyectos prácticos por curso", "Certificados al terminar cada curso"],
    goodFor: "Hispanohablantes que buscan formación práctica en su idioma",
    url: "https://www.crehana.com", tags: ["cursos", "español", "diseño", "marketing", "formación"]
  },
  {
    id: "w2a-platzi", name: "Platzi", brand: "Platzi", category: A, sub: "Programación",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma de educación en línea en español centrada en tecnología, programación, datos, diseño e inglés. Organiza los cursos en rutas de aprendizaje con clases en vídeo, ejercicios y una comunidad activa de estudiantes.",
    features: ["Rutas de aprendizaje en español", "Clases en vídeo y ejercicios", "Comunidad activa de estudiantes y profesores"],
    goodFor: "Hispanohablantes que quieren aprender tecnología desde cero",
    url: "https://platzi.com", tags: ["programación", "tecnología", "español", "cursos", "datos"]
  },
  {
    id: "w2a-openlearn", name: "OpenLearn", brand: "The Open University", category: A, sub: "Cursos gratuitos",
    type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Portal gratuito de la Open University británica con cientos de cursos breves sobre ciencia, historia, idiomas, salud y otras materias. Los cursos están en inglés, se siguen a ritmo propio y muchos ofrecen una insignia o certificado al completarlos.",
    features: ["Cursos gratuitos de universidad", "Aprendizaje a ritmo propio", "Insignias y certificados gratuitos"],
    goodFor: "Personas con inglés que quieren aprender sin coste",
    url: "https://www.open.edu/openlearn", tags: ["cursos gratuitos", "universidad", "inglés", "ciencia", "historia"]
  },
  {
    id: "w2a-aula-mentor", name: "Aula Mentor", brand: "Ministerio de Educación, Formación Profesional y Deportes", category: A, sub: "Cursos online",
    type: "Plataforma web", price: "Pago único", spanish: true,
    description: "Programa público de formación abierta en línea para personas adultas, con cursos de informática, idiomas, salud, cultura y otras áreas. Cada curso cuenta con tutoría y un examen final presencial para obtener el certificado.",
    features: ["Catálogo amplio para personas adultas", "Tutoría durante el curso", "Certificado tras examen presencial"],
    goodFor: "Adultos en España que quieren formarse con apoyo de un tutor",
    highlight: true,
    url: "https://www.aulamentor.es", tags: ["formación de adultos", "cursos", "público", "español", "certificado"]
  },
  {
    id: "w2a-great-courses", name: "The Great Courses", brand: "The Teaching Company", category: A, sub: "Cursos de divulgación",
    type: "Plataforma web", price: "Suscripción", spanish: false,
    description: "Colección de cursos en vídeo impartidos por profesores universitarios sobre historia, ciencia, filosofía, música y muchas otras materias. Está en inglés y se puede ver mediante suscripción en streaming o comprando cursos sueltos.",
    features: ["Cursos de profesores universitarios", "Temas de cultura general", "Streaming o compra individual"],
    goodFor: "Personas curiosas con inglés que disfrutan aprendiendo por placer",
    url: "https://www.thegreatcourses.com", tags: ["divulgación", "historia", "ciencia", "vídeo", "inglés"]
  },
  {
    id: "w2a-pimsleur", name: "Pimsleur", brand: "Simon & Schuster", category: A, sub: "Idiomas",
    type: "App", price: "Suscripción", spanish: true,
    description: "Método de aprendizaje de idiomas basado en lecciones de audio de unos treinta minutos centradas en la conversación. Se puede seguir mientras se camina o se conduce, y ofrece cursos de numerosos idiomas para hispanohablantes y angloparlantes.",
    features: ["Lecciones de audio diarias", "Enfoque en hablar y escuchar", "Decenas de idiomas disponibles"],
    goodFor: "Quien prefiere aprender idiomas escuchando y hablando",
    url: "https://www.pimsleur.com", tags: ["idiomas", "audio", "conversación", "inglés", "método"]
  },
  {
    id: "w2a-speak", name: "Speak", brand: "Speak", category: A, sub: "Idiomas",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación para practicar la conversación en inglés y otros idiomas hablando en voz alta con un tutor de inteligencia artificial. Propone lecciones y situaciones cotidianas, y da indicaciones sobre la pronunciación y las frases utilizadas.",
    features: ["Práctica oral con tutor de IA", "Situaciones de la vida diaria", "Indicaciones sobre la pronunciación al hablar"],
    goodFor: "Quien quiere perder el miedo a hablar otro idioma",
    url: "https://www.speak.com", tags: ["idiomas", "inglés", "conversación", "pronunciación", "inteligencia artificial"]
  },
  {
    id: "w2a-tandem", name: "Tandem", brand: "Tandem", category: A, sub: "Intercambio de idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de intercambio de idiomas que pone en contacto a personas que quieren practicar la lengua de la otra. Permite chatear, enviar mensajes de voz y hacer videollamadas, con opciones para corregir mensajes de forma sencilla.",
    features: ["Intercambio con hablantes nativos", "Chat, voz y videollamada", "Corrección de mensajes integrada"],
    goodFor: "Quien quiere practicar un idioma con personas reales",
    url: "https://www.tandem.net", tags: ["idiomas", "intercambio", "conversación", "nativos", "comunidad"]
  },
  {
    id: "w2a-hellotalk", name: "HelloTalk", brand: "HelloTalk", category: A, sub: "Intercambio de idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Comunidad de intercambio de idiomas en la que se conversa con hablantes nativos por chat, voz o salas en directo. Incluye herramientas de traducción, transliteración y corrección dentro de los propios mensajes para apoyar el aprendizaje.",
    features: ["Conversación con hablantes nativos de todo el mundo", "Herramientas de corrección y traducción", "Salas de voz en directo"],
    goodFor: "Estudiantes de idiomas que quieren practicar a diario",
    url: "https://www.hellotalk.com", tags: ["idiomas", "intercambio", "chat", "nativos", "práctica"]
  },
  {
    id: "w2a-preply", name: "Preply", brand: "Preply", category: A, sub: "Clases particulares",
    type: "Plataforma web", price: "Pago único", spanish: true,
    description: "Plataforma para encontrar profesores particulares en línea de idiomas y otras materias, con clases individuales por videollamada. Cada docente fija su precio y su horario, y se puede elegir según opiniones, especialidad y disponibilidad.",
    features: ["Clases individuales por videollamada", "Profesores de muchos idiomas", "Pago por clase o por paquetes"],
    goodFor: "Quien quiere clases personalizadas con un profesor en línea",
    url: "https://preply.com", tags: ["clases particulares", "idiomas", "profesores", "videollamada", "online"]
  },
  {
    id: "w2a-lingq", name: "LingQ", brand: "LingQ", category: A, sub: "Idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Plataforma para aprender idiomas leyendo y escuchando contenidos reales, como podcasts, artículos y libros, con transcripción. Las palabras nuevas se guardan para repasarlas más tarde, de modo que el vocabulario crece a partir de lo que interesa.",
    features: ["Lecturas con audio y transcripción", "Guardado y repaso de vocabulario", "Importación de contenidos propios"],
    goodFor: "Quien aprende idiomas leyendo y escuchando lo que le gusta",
    url: "https://www.lingq.com", tags: ["idiomas", "lectura", "vocabulario", "podcasts", "inmersión"]
  },
  {
    id: "w2a-drops", name: "Drops", brand: "Kahoot!", category: A, sub: "Idiomas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de vocabulario en más de cuarenta idiomas que enseña palabras con ilustraciones y minijuegos en sesiones de pocos minutos. Está pensada para crear un hábito diario corto, más centrado en el vocabulario que en la gramática.",
    features: ["Vocabulario presentado con ilustraciones", "Sesiones diarias de pocos minutos", "Más de cuarenta idiomas"],
    goodFor: "Quien quiere ampliar vocabulario en ratos cortos",
    url: "https://languagedrops.com", tags: ["idiomas", "vocabulario", "visual", "hábito", "minijuegos"]
  },
  {
    id: "w2a-assimil", name: "Método Assimil", brand: "Assimil", category: A, sub: "Idiomas",
    type: "Curso", price: "Pago único", spanish: true,
    description: "Método clásico de autoaprendizaje de idiomas con libro y audios, basado en diálogos y en una fase pasiva seguida de otra activa. Ofrece cursos de muchos idiomas para hispanohablantes, en papel y en formato digital.",
    features: ["Libro con audios grabados por nativos", "Lecciones diarias de pocos minutos", "Gran variedad de idiomas"],
    goodFor: "Autodidactas que prefieren un método estructurado con libro",
    url: "https://www.assimil.com", tags: ["idiomas", "autoaprendizaje", "libro", "audio", "método clásico"]
  },
  {
    id: "w2a-skoove", name: "Skoove", brand: "Skoove", category: A, sub: "Aprender música",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación para aprender piano que escucha lo que se toca y ofrece lecciones interactivas de canciones y técnica. Funciona con teclado digital o piano acústico, y adapta el ritmo de las lecciones al progreso de cada persona.",
    features: ["Reconoce lo que tocas", "Lecciones de canciones conocidas", "Con piano acústico o teclado"],
    goodFor: "Adultos que empiezan a tocar el piano en casa",
    url: "https://www.skoove.com", tags: ["piano", "música", "lecciones", "principiantes", "app"]
  },
  {
    id: "w2a-justinguitar", name: "JustinGuitar", brand: "JustinGuitar", category: A, sub: "Aprender música",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Curso de guitarra del profesor Justin Sandercoe con cientos de lecciones en vídeo organizadas por niveles, desde los primeros acordes. La web es gratuita y su aplicación añade canciones y ejercicios para practicar, principalmente en inglés.",
    features: ["Curso gratuito por niveles", "Vídeos de técnica y canciones", "App con práctica guiada"],
    goodFor: "Principiantes de guitarra con algo de inglés",
    url: "https://www.justinguitar.com", tags: ["guitarra", "música", "lecciones", "gratis", "principiantes"]
  },
  {
    id: "w2a-melodics", name: "Melodics", brand: "Melodics", category: A, sub: "Aprender música",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación para aprender ritmo y técnica con batería electrónica, teclado o controladores de pads conectados al ordenador. Propone lecciones cortas con canciones de distintos estilos y mide la precisión rítmica de cada intento.",
    features: ["Lecciones de batería, teclado y pads", "Mide la precisión del ritmo", "Sesiones cortas para practicar a diario"],
    goodFor: "Quien quiere mejorar su sentido del ritmo con instrumentos electrónicos",
    url: "https://melodics.com", tags: ["ritmo", "batería", "teclado", "música electrónica", "práctica"]
  },
  {
    id: "w2a-synthesia", name: "Synthesia", brand: "Synthesia LLC", category: A, sub: "Aprender música",
    type: "App", price: "Freemium", spanish: true,
    description: "Programa para aprender piano en el que las notas caen hacia un teclado en pantalla, de forma similar a un videojuego. Permite practicar cada mano por separado, ralentizar las piezas y conectar un teclado digital.",
    features: ["Notas que caen sobre el teclado", "Práctica con cada mano por separado", "Compatible con teclados MIDI"],
    goodFor: "Quien quiere tocar canciones al piano sin leer partitura",
    url: "https://synthesiagame.com", tags: ["piano", "midi", "música", "práctica", "teclado"]
  },
  {
    id: "w2a-yamaha-psr-e383", name: "Teclado Yamaha PSR-E383", brand: "Yamaha", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Teclado portátil de 61 teclas sensibles a la pulsación, pensado para quien empieza a tocar. Incluye cientos de sonidos y ritmos, y funciones de lección integradas que guían el aprendizaje de canciones paso a paso.",
    features: ["61 teclas sensibles a la pulsación", "Funciones de lección integradas", "Cientos de sonidos y ritmos"],
    goodFor: "Principiantes de cualquier edad que quieren empezar con el teclado",
    highlight: true,
    url: "https://www.yamaha.com", tags: ["teclado", "piano", "yamaha", "principiantes", "música"]
  },
  {
    id: "w2a-casio-ct-s1", name: "Teclado Casio Casiotone CT-S1", brand: "Casio", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Teclado ligero de 61 teclas con un diseño sencillo y pocos botones, pensado para tocar sin complicaciones. Funciona con pilas o corriente y se puede llevar de una habitación a otra, con sonidos de piano de buena calidad.",
    features: ["61 teclas en un cuerpo ligero", "Funciona con pilas o corriente", "Altavoces integrados para tocar sin accesorios"],
    goodFor: "Quien quiere un teclado sencillo y fácil de mover",
    url: "https://www.casio.com", tags: ["teclado", "casio", "portátil", "principiantes", "música"]
  },
  {
    id: "w2a-roland-go-keys", name: "Roland GO:KEYS", brand: "Roland", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Teclado compacto de 61 teclas con altavoces y conexión Bluetooth para tocar sobre canciones del móvil. Incluye una función para crear música combinando frases musicales, pensada para disfrutar desde el primer día sin saber solfeo.",
    features: ["61 teclas y altavoces integrados", "Bluetooth para audio y MIDI", "Creación de música por frases"],
    goodFor: "Principiantes que quieren hacer música de forma creativa",
    url: "https://www.roland.com", tags: ["teclado", "roland", "bluetooth", "creatividad", "música"]
  },
  {
    id: "w2a-kala-ka-15s", name: "Ukelele soprano Kala KA-15S", brand: "Kala", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Ukelele soprano de caoba muy extendido entre quienes empiezan, por su tamaño pequeño y su precio contenido. Tiene solo cuatro cuerdas de nailon, lo que facilita aprender los primeros acordes con relativa rapidez.",
    features: ["Tamaño soprano, ligero y pequeño", "Cuatro cuerdas de nailon", "Cuerpo de caoba con acabado mate"],
    goodFor: "Adultos y mayores que quieren un primer instrumento sencillo",
    url: "https://kalabrand.com", tags: ["ukelele", "instrumento", "principiantes", "cuerda", "música"]
  },
  {
    id: "w2a-alhambra-1c", name: "Guitarra clásica Alhambra 1C", brand: "Alhambra Guitarras", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Guitarra clásica de estudio fabricada en España, habitual en conservatorios y escuelas de música. Sus cuerdas de nailon son más amables para los dedos al empezar, y es una opción conocida para aprender con un instrumento de calidad.",
    features: ["Fabricada en España por artesanos", "Cuerdas de nailon suaves", "Modelo habitual en escuelas"],
    goodFor: "Quien empieza con la guitarra y quiere un instrumento fiable",
    url: "https://www.alhambraguitarras.com", tags: ["guitarra clásica", "instrumento", "española", "principiantes", "cuerda"]
  },
  {
    id: "w2a-hohner-special-20", name: "Armónica Hohner Special 20", brand: "Hohner", category: A, sub: "Instrumentos para empezar",
    type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Armónica diatónica de diez agujeros muy popular en blues, folk y rock, disponible en varias tonalidades. Cabe en un bolsillo y permite empezar a tocar melodías sencillas, además de practicar el control de la respiración.",
    features: ["Diatónica de diez agujeros", "Disponible en varias tonalidades", "Cabe en un bolsillo para llevarla"],
    goodFor: "Quien busca un instrumento pequeño y económico para empezar",
    url: "https://www.hohner.de", tags: ["armónica", "instrumento de viento", "blues", "principiantes", "portátil"]
  },
  {
    id: "w2a-we-are-knitters", name: "Kits de punto We Are Knitters", brand: "We Are Knitters", category: A, sub: "Manualidades",
    type: "Accesorio", price: "Pago único", spanish: true,
    description: "Kits de punto y ganchillo de una marca española que incluyen lana, agujas y patrón para tejer una prenda o un accesorio. Ofrecen opciones para principiantes y vídeos explicativos, de modo que se puede aprender en casa sin experiencia previa.",
    features: ["Lana, agujas y patrón incluidos", "Proyectos de nivel para principiantes", "Vídeos tutoriales paso a paso"],
    goodFor: "Quien quiere aprender a tejer con todo lo necesario en una caja",
    url: "https://www.weareknitters.com", tags: ["punto", "ganchillo", "manualidades", "kits", "lana"]
  },
  {
    id: "w2a-wool-and-the-gang", name: "Kits Wool and the Gang", brand: "Wool and the Gang", category: A, sub: "Manualidades",
    type: "Accesorio", price: "Pago único", spanish: false,
    description: "Kits de punto y ganchillo de una marca londinense con hilos, agujas y patrones para prendas y accesorios. Clasifica sus proyectos por nivel de dificultad y ofrece tutoriales en vídeo, principalmente en inglés.",
    features: ["Kits completos con hilo y agujas", "Proyectos clasificados por nivel", "Tutoriales en vídeo de cada técnica"],
    goodFor: "Quien quiere iniciarse en el punto con proyectos de diseño",
    url: "https://www.woolandthegang.com", tags: ["punto", "ganchillo", "manualidades", "kits", "diseño"]
  },
  {
    id: "w2a-dmc-bordado", name: "Kits de bordado DMC", brand: "DMC", category: A, sub: "Manualidades",
    type: "Accesorio", price: "Pago único", spanish: true,
    description: "Kits de bordado y punto de cruz de la histórica marca francesa de hilos, con tela, hilos, aguja y diagrama. Hay diseños para principiantes y para personas con experiencia, y la marca publica patrones y guías de puntadas.",
    features: ["Tela, hilos y aguja incluidos", "Diseños para varios niveles", "Guías de puntadas disponibles"],
    goodFor: "Quien busca una manualidad tranquila y detallista",
    url: "https://www.dmc.com", tags: ["bordado", "punto de cruz", "manualidades", "hilos", "kits"]
  },
  {
    id: "w2a-winsor-newton-cotman", name: "Acuarelas Winsor & Newton Cotman", brand: "Winsor & Newton", category: A, sub: "Pintura y dibujo",
    type: "Accesorio", price: "Pago único", spanish: true,
    description: "Gama de acuarelas de estudiante de una marca británica de material artístico, disponible en estuches de bolsillo y cajas más amplias. Es una opción habitual para quien empieza a pintar con acuarela y quiere colores de buena calidad.",
    features: ["Estuches de pastillas o tubos", "Formatos de bolsillo para viajar", "Gama amplia de colores"],
    goodFor: "Principiantes que quieren empezar a pintar con acuarela",
    url: "https://www.winsornewton.com", tags: ["acuarela", "pintura", "arte", "manualidades", "principiantes"]
  },
  {
    id: "w2a-kindle-unlimited", name: "Kindle Unlimited", brand: "Amazon", category: A, sub: "Lectura digital",
    type: "Servicio", price: "Suscripción", spanish: true,
    description: "Suscripción de lectura de Amazon que da acceso a un catálogo amplio de libros electrónicos y algunos audiolibros. Se lee en un lector Kindle o en la aplicación gratuita para móvil, tableta y ordenador, con títulos en español.",
    features: ["Catálogo amplio de libros electrónicos", "Lectura en Kindle o en la app", "Catálogo con títulos en español"],
    goodFor: "Lectores habituales que leen varios libros al mes",
    url: "https://www.amazon.es", tags: ["lectura", "libros electrónicos", "kindle", "suscripción", "amazon"]
  },
  {
    id: "w2a-storytel", name: "Storytel", brand: "Storytel", category: A, sub: "Audiolibros",
    type: "App", price: "Suscripción", spanish: true,
    description: "Servicio de suscripción de audiolibros y libros electrónicos con un catálogo amplio en español, incluidos títulos de divulgación y ficción. Permite escuchar sin conexión y ajustar la velocidad de lectura, en el móvil o en altavoces compatibles.",
    features: ["Audiolibros y libros electrónicos", "Amplio catálogo en español", "Escucha sin conexión a internet"],
    goodFor: "Quien quiere leer más escuchando en trayectos o paseos",
    highlight: true,
    url: "https://www.storytel.com", tags: ["audiolibros", "lectura", "español", "suscripción", "divulgación"]
  },
  {
    id: "w2a-nextory", name: "Nextory", brand: "Nextory", category: A, sub: "Audiolibros",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de suscripción con audiolibros, libros electrónicos y revistas en distintos idiomas, también en español. Permite crear perfiles para varios miembros de la familia y descargar títulos para leer o escuchar sin conexión.",
    features: ["Audiolibros, libros y revistas", "Perfiles para varios miembros de la familia", "Descarga para uso sin conexión"],
    goodFor: "Familias que comparten el hábito de leer y escuchar libros",
    url: "https://www.nextory.com", tags: ["audiolibros", "libros electrónicos", "revistas", "suscripción", "familia"]
  },
  {
    id: "w2a-audible", name: "Audible", brand: "Amazon", category: A, sub: "Audiolibros",
    type: "App", price: "Suscripción", spanish: true,
    description: "Servicio de audiolibros y pódcasts de Amazon con un catálogo extenso en español e inglés. La suscripción da acceso a un catálogo incluido y permite escuchar en el móvil, en altavoces inteligentes o en lectores Kindle compatibles.",
    features: ["Catálogo extenso de audiolibros", "Contenido original en español", "Escucha en varios dispositivos"],
    goodFor: "Quien prefiere escuchar libros mientras hace otras tareas",
    url: "https://www.audible.es", tags: ["audiolibros", "pódcasts", "lectura", "suscripción", "amazon"]
  },
  {
    id: "w2a-kobo-plus", name: "Kobo Plus", brand: "Rakuten Kobo", category: A, sub: "Lectura digital",
    type: "Servicio", price: "Suscripción", spanish: true,
    description: "Suscripción de libros electrónicos y audiolibros para leer en los lectores Kobo o en su aplicación. Ofrece un catálogo que incluye títulos en español, y planes solo de lectura, solo de audio o de ambos formatos.",
    features: ["Planes de lectura, audio o ambos", "Compatible con lectores Kobo", "Catálogo con títulos en español"],
    goodFor: "Usuarios de lectores Kobo que leen con frecuencia",
    url: "https://www.kobo.com", tags: ["libros electrónicos", "audiolibros", "kobo", "suscripción", "lectura"]
  },
  {
    id: "w2a-radiolab", name: "Radiolab", brand: "WNYC Studios", category: A, sub: "Podcasts de divulgación",
    type: "Servicio", price: "Gratis", spanish: false,
    description: "Pódcast estadounidense de divulgación que explora preguntas de ciencia, filosofía y sociedad con un estilo narrativo y un cuidado diseño sonoro. Está en inglés y se escucha gratis en las principales plataformas de pódcasts.",
    features: ["Episodios narrativos de ciencia", "Diseño sonoro muy cuidado", "Gratis en plataformas de pódcasts"],
    goodFor: "Curiosos con inglés que disfrutan de la ciencia contada",
    url: "https://radiolab.org", tags: ["pódcast", "divulgación", "ciencia", "inglés", "gratis"]
  },
  {
    id: "w2a-hidden-brain", name: "Hidden Brain", brand: "Hidden Brain Media", category: A, sub: "Podcasts de divulgación",
    type: "Servicio", price: "Gratis", spanish: false,
    description: "Pódcast presentado por Shankar Vedantam que explica, a partir de la investigación en psicología y ciencias sociales, por qué las personas pensamos y actuamos como lo hacemos. Está en inglés y se escucha gratis.",
    features: ["Psicología y comportamiento humano", "Entrevistas con investigadores y especialistas", "Gratis en plataformas de pódcasts"],
    goodFor: "Interesados en la psicología que entienden inglés hablado",
    url: "https://hiddenbrain.org", tags: ["pódcast", "psicología", "comportamiento", "divulgación", "inglés"]
  },

  // ── Meditación y bienestar mental ──
  {
    id: "w2a-medito", name: "Medito", brand: "Medito Foundation", category: M, sub: "Meditación guiada",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación de meditación gratuita y sin anuncios creada por una fundación sin ánimo de lucro. Ofrece meditaciones guiadas, cursos para principiantes, sonidos para dormir y un temporizador, sin suscripción ni contenidos de pago.",
    features: ["Totalmente gratuita y sin anuncios", "Cursos guiados para principiantes", "Meditaciones y sonidos para dormir"],
    goodFor: "Quien quiere empezar a meditar sin pagar una suscripción",
    highlight: true,
    url: "https://meditofoundation.org", tags: ["meditación", "gratis", "sin anuncios", "mindfulness", "sueño"]
  },
  {
    id: "w2a-open", name: "Open", brand: "Open", category: M, sub: "Respiración y meditación",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación que combina sesiones de respiración, meditación y movimiento guiadas por profesores, en directo y grabadas. Está en inglés y propone prácticas cortas para distintos momentos del día, como empezar la mañana o desconectar.",
    features: ["Respiración, meditación y movimiento", "Clases en directo y grabadas", "Sesiones cortas por momento del día"],
    goodFor: "Quien combina respiración y movimiento en su rutina",
    url: "https://www.open.app", tags: ["respiración", "meditación", "movimiento", "clases en directo", "inglés"]
  },
  {
    id: "w2a-othership", name: "Othership", brand: "Othership", category: M, sub: "Ejercicios de respiración guiada",
    type: "App", price: "Suscripción", spanish: false,
    description: "Aplicación de ejercicios de respiración guiados con música, organizados por intención, como calmarse, concentrarse o activarse. Nació de unos centros de baño y sauna en Canadá y Estados Unidos, y sus sesiones están en inglés.",
    features: ["Sesiones de respiración con música", "Sesiones clasificadas por intención", "Duraciones cortas y largas"],
    goodFor: "Quien quiere usar la respiración para regular su energía",
    url: "https://www.othership.us", tags: ["respiración", "breathwork", "música", "relajación", "energía"]
  },
  {
    id: "w2a-mindfulness-com", name: "Mindfulness.com", brand: "Mindfulness.com", category: M, sub: "Meditación guiada",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación de mindfulness con meditaciones guiadas, cursos y charlas de distintos profesores, organizada en programas de pocos días. Está en inglés e incluye contenidos para el estrés, el sueño y las relaciones.",
    features: ["Programas guiados de varios días", "Profesores de distintas tradiciones", "Contenidos para estrés y sueño"],
    goodFor: "Quien quiere un programa de mindfulness estructurado en inglés",
    url: "https://mindfulness.com", tags: ["mindfulness", "meditación", "cursos", "estrés", "sueño"]
  },
  {
    id: "w2a-the-mindfulness-app", name: "The Mindfulness App", brand: "MindApps", category: M, sub: "Meditación guiada",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación sueca de meditación con sesiones guiadas y en silencio de distintas duraciones, disponible en varios idiomas. Incluye recordatorios para pequeñas pausas conscientes durante el día y estadísticas sencillas de práctica.",
    features: ["Meditaciones guiadas y en silencio", "Recordatorios de pausas conscientes", "Disponible en varios idiomas"],
    goodFor: "Principiantes que buscan sesiones cortas y flexibles",
    url: "https://www.themindfulnessapp.com", tags: ["mindfulness", "meditación", "pausas", "recordatorios", "principiantes"]
  },
  {
    id: "w2a-mylife-meditation", name: "MyLife Meditation", brand: "MyLife", category: M, sub: "Meditación guiada",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación, antes llamada Stop, Breathe & Think, que pregunta cómo te sientes y propone meditaciones y ejercicios acordes. Permite llevar un registro del estado de ánimo a lo largo del tiempo, con contenidos para adultos y niños.",
    features: ["Registro rápido del estado de ánimo", "Meditaciones sugeridas según cómo estás", "Contenidos adaptados para niños"],
    goodFor: "Quien quiere meditaciones adaptadas a cómo se siente cada día",
    url: "https://my.life", tags: ["meditación", "estado de ánimo", "emociones", "niños", "mindfulness"]
  },
  {
    id: "w2a-rootd", name: "Rootd", brand: "Rootd", category: M, sub: "Ansiedad",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación pensada para acompañar en momentos de ansiedad y crisis de pánico, con un botón de ayuda inmediata, respiración guiada y lecciones. Está en inglés y no sustituye la atención de un profesional de la salud mental.",
    features: ["Botón de ayuda en momentos de pánico", "Ejercicios de respiración guiada", "Lecciones sobre la ansiedad"],
    goodFor: "Personas que buscan recursos de apoyo ante la ansiedad",
    evidence: "Es una herramienta de autoayuda; ante síntomas persistentes conviene consultar a un profesional.",
    url: "https://www.rootd.io", tags: ["ansiedad", "pánico", "respiración", "autoayuda", "emociones"]
  },
  {
    id: "w2a-dare", name: "DARE", brand: "DARE Response", category: M, sub: "Ansiedad",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación basada en el método del libro DARE de Barry McDonagh, con audios para momentos de ansiedad, preocupación o insomnio. Está en inglés y propone ejercicios para afrontar la ansiedad en lugar de evitarla.",
    features: ["Audios para momentos de ansiedad", "Programas para preocupación e insomnio", "Basada en el libro DARE"],
    goodFor: "Quien conoce el método DARE y quiere practicarlo a diario",
    evidence: "Es un recurso de autoayuda y no sustituye el tratamiento de un profesional.",
    url: "https://dareresponse.com", tags: ["ansiedad", "preocupación", "audio", "autoayuda", "insomnio"]
  },
  {
    id: "w2a-five-minute-journal", name: "The Five Minute Journal", brand: "Intelligent Change", category: M, sub: "Diarios de gratitud",
    type: "App", price: "Freemium", spanish: false,
    description: "Diario de gratitud en papel y en aplicación con unas pocas preguntas para la mañana y la noche. Está pensado para dedicar cinco minutos al día a reflexionar sobre lo agradecido y lo vivido, con un formato fijo y sencillo.",
    features: ["Preguntas guiadas mañana y noche", "Versión en papel y app", "Formato breve y constante"],
    goodFor: "Quien quiere un hábito sencillo de escritura reflexiva",
    url: "https://www.intelligentchange.com", tags: ["diario", "gratitud", "hábito", "escritura", "reflexión"]
  },
  {
    id: "w2a-rosebud", name: "Rosebud", brand: "Rosebud", category: M, sub: "Diarios de reflexión",
    type: "App", price: "Freemium", spanish: false,
    description: "Diario personal con inteligencia artificial que propone preguntas de seguimiento a partir de lo que escribes. Ayuda a ordenar pensamientos y detectar temas recurrentes, y no está pensado como sustituto de la terapia.",
    features: ["Preguntas de seguimiento personalizadas", "Resúmenes semanales de lo escrito", "Recordatorios para escribir cada día"],
    goodFor: "Quien quiere un diario guiado para ordenar sus ideas",
    url: "https://www.rosebud.app", tags: ["diario", "inteligencia artificial", "reflexión", "escritura", "autoconocimiento"]
  },
  {
    id: "w2a-lojong", name: "Lojong", brand: "Lojong", category: M, sub: "Meditación guiada",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de meditación de origen brasileño con programas guiados de mindfulness, reflexiones y ejercicios de atención plena. Ofrece contenidos en portugués, español e inglés, organizados en recorridos para principiantes y practicantes.",
    features: ["Programas guiados por etapas", "Contenido disponible en español", "Reflexiones diarias breves para leer"],
    goodFor: "Hispanohablantes que buscan una alternativa de meditación guiada",
    url: "https://www.lojongapp.com", tags: ["meditación", "mindfulness", "español", "programas", "brasil"]
  },
  {
    id: "w2a-heartmath-inner-balance", name: "Inner Balance", brand: "HeartMath", category: M, sub: "Biofeedback",
    type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Sensor que se coloca en el lóbulo de la oreja y se conecta al móvil para mostrar el ritmo cardiaco mientras se practica la respiración. La aplicación guía el ritmo respiratorio y muestra en tiempo real la llamada coherencia cardiaca.",
    features: ["Sensor de oreja con Bluetooth", "Respiración guiada en la app", "Retroalimentación en tiempo real"],
    goodFor: "Quien quiere ver en pantalla cómo responde su cuerpo al respirar",
    evidence: "La respiración lenta puede favorecer la relajación; la evidencia sobre beneficios más amplios del biofeedback es limitada.",
    url: "https://www.heartmath.com", tags: ["biofeedback", "respiración", "ritmo cardiaco", "relajación", "sensor"]
  },
  {
    id: "w2a-calm-harm", name: "Calm Harm", brand: "stem4", category: M, sub: "Apoyo emocional",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación gratuita de la organización británica stem4 pensada para ayudar a jóvenes a gestionar el impulso de autolesionarse. Propone actividades breves de distracción, expresión y calma, y recomienda buscar ayuda profesional y de confianza.",
    features: ["Actividades breves para momentos difíciles", "Gratuita y sin publicidad", "Creada por una organización de salud mental"],
    goodFor: "Adolescentes y jóvenes, junto a su red de apoyo profesional",
    evidence: "Es una herramienta de apoyo; en situaciones de riesgo hay que contactar con servicios de emergencia o profesionales.",
    url: "https://calmharm.co.uk", tags: ["adolescentes", "autolesiones", "apoyo emocional", "gratis", "salud mental"]
  },
  {
    id: "w2a-clear-fear", name: "Clear Fear", brand: "stem4", category: M, sub: "Ansiedad",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación gratuita de stem4 orientada a jóvenes que quieren aprender a manejar la ansiedad. Ofrece ejercicios de respiración, técnicas para cambiar pensamientos y actividades para reducir la respuesta de amenaza, en inglés.",
    features: ["Ejercicios de respiración y calma", "Técnicas para revisar pensamientos", "Gratuita y pensada para jóvenes"],
    goodFor: "Adolescentes con preocupaciones y ansiedad cotidiana",
    evidence: "Es un recurso de autoayuda y no sustituye la valoración de un profesional.",
    url: "https://www.clearfear.co.uk", tags: ["ansiedad", "adolescentes", "respiración", "gratis", "autoayuda"]
  },
  {
    id: "w2a-wim-hof-method", name: "Wim Hof Method", brand: "Innerfire", category: M, sub: "Ejercicios de respiración guiada",
    type: "App", price: "Freemium", spanish: false,
    description: "Aplicación del método de Wim Hof con sesiones de respiración guiada, exposición progresiva al frío y meditación. Incluye un temporizador de respiración y cursos en vídeo; conviene practicarla sentado y nunca en el agua ni al conducir.",
    features: ["Respiración guiada con temporizador", "Retos de exposición al frío", "Cursos en vídeo del método"],
    goodFor: "Adultos sanos interesados en respiración y exposición al frío",
    evidence: "La evidencia científica sobre el método es todavía limitada; la respiración intensa puede provocar mareos.",
    url: "https://www.wimhofmethod.com", tags: ["respiración", "frío", "wim hof", "energía", "meditación"]
  },
  {
    id: "w2a-oak", name: "Oak", brand: "Oak", category: M, sub: "Meditación guiada",
    type: "App", price: "Gratis", spanish: false,
    description: "Aplicación gratuita y sencilla de meditación y respiración para iPhone, con sesiones guiadas y un temporizador para meditar en silencio. Registra el tiempo de práctica y ofrece ejercicios de respiración como la respiración en caja.",
    features: ["Meditaciones guiadas y en silencio", "Ejercicios de respiración como la caja", "Registro del tiempo de práctica"],
    goodFor: "Usuarios de iPhone que quieren una app minimalista para meditar",
    url: "https://www.oakmeditation.com", tags: ["meditación", "respiración", "gratis", "ios", "minimalista"]
  },
  {
    id: "w2a-prana-breath", name: "Prana Breath", brand: "Prana Breath", category: M, sub: "Ejercicios de respiración guiada",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de entrenamiento respiratorio con patrones configurables de inhalación, retención y espiración, guiados con sonidos y animaciones. Permite crear rutinas propias y llevar un registro sencillo de la práctica diaria.",
    features: ["Patrones de respiración configurables", "Guía con sonido y animación", "Registro de la práctica"],
    goodFor: "Quien quiere practicar respiración pausada con un ritmo marcado",
    url: "https://pranabreath.info", tags: ["respiración", "pranayama", "relajación", "rutinas", "temporizador"]
  },
  {
    id: "w2a-mindsera", name: "Mindsera", brand: "Mindsera", category: M, sub: "Diarios de reflexión",
    type: "App", price: "Freemium", spanish: false,
    description: "Diario con inteligencia artificial que ofrece plantillas basadas en marcos de pensamiento y comentarios sobre lo que se escribe. Está pensado para reflexionar, tomar decisiones y conocerse mejor, y no sustituye la atención profesional.",
    features: ["Plantillas de reflexión guiada", "Comentarios automáticos sobre lo escrito", "Seguimiento del estado de ánimo"],
    goodFor: "Quien usa la escritura para pensar y decidir con más claridad",
    url: "https://www.mindsera.com", tags: ["diario", "inteligencia artificial", "reflexión", "decisiones", "escritura"]
  },
  {
    id: "w2a-gaia", name: "Gaia", brand: "Gaia", category: M, sub: "Yoga y meditación en vídeo",
    type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma de vídeo bajo suscripción con clases de yoga, meditación y documentales sobre espiritualidad y bienestar. Tiene contenidos en español y conviene tomar con espíritu crítico algunos documentales, que no siempre se apoyan en evidencia científica.",
    features: ["Clases de yoga y meditación", "Clases y contenidos en español", "Acceso desde televisión y móvil"],
    goodFor: "Quien quiere practicar yoga y meditación con clases en vídeo",
    evidence: "Parte de su catálogo trata temas sin respaldo científico; conviene elegir los contenidos con criterio.",
    url: "https://www.gaia.com", tags: ["yoga", "meditación", "vídeo", "español", "suscripción"]
  },

  // ── Productividad y concentración ──
  {
    id: "w2a-microsoft-to-do", name: "Microsoft To Do", brand: "Microsoft", category: P, sub: "Listas de tareas",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita de listas de tareas con una vista «Mi día» para elegir lo importante de cada jornada. Sincroniza entre dispositivos y con Outlook, y permite fechas, recordatorios y listas compartidas.",
    features: ["Vista «Mi día» para priorizar", "Recordatorios y fechas de vencimiento", "Listas compartidas y sincronizadas"],
    goodFor: "Quien quiere una lista de tareas sencilla y gratuita",
    url: "https://to-do.office.com", tags: ["tareas", "listas", "recordatorios", "gratis", "microsoft"]
  },
  {
    id: "w2a-google-keep", name: "Google Keep", brand: "Google", category: P, sub: "Notas rápidas",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita de notas rápidas, listas y recordatorios que se sincroniza con la cuenta de Google. Permite notas de voz, fotos y etiquetas de colores, y recordatorios por hora o por lugar.",
    features: ["Notas, listas y notas de voz", "Recordatorios por hora o lugar", "Sincronización con la cuenta de Google"],
    goodFor: "Quien quiere apuntar ideas y recados al momento",
    url: "https://keep.google.com", tags: ["notas", "recordatorios", "listas", "gratis", "google"]
  },
  {
    id: "w2a-obsidian", name: "Obsidian", brand: "Obsidian", category: P, sub: "Notas y conocimiento",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de notas que guarda los textos como archivos locales y permite enlazarlos entre sí para formar una red de ideas. Es gratuita para uso personal y admite complementos, plantillas y una vista en grafo de las conexiones.",
    features: ["Notas en archivos locales", "Enlaces y grafo de ideas", "Complementos de la comunidad"],
    goodFor: "Quien quiere construir su propio archivo de conocimiento",
    highlight: true,
    url: "https://obsidian.md", tags: ["notas", "conocimiento", "markdown", "enlaces", "segundo cerebro"]
  },
  {
    id: "w2a-any-do", name: "Any.do", brand: "Any.do", category: P, sub: "Listas de tareas",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de tareas y calendario en un mismo lugar, con una rutina diaria para revisar lo pendiente. Permite recordatorios, listas compartidas y tareas recurrentes, y se sincroniza entre móvil, ordenador y navegador.",
    features: ["Tareas y calendario integrados", "Revisión diaria de pendientes", "Listas compartidas con familia o equipo"],
    goodFor: "Quien quiere ver tareas y citas en una sola pantalla",
    url: "https://www.any.do", tags: ["tareas", "calendario", "recordatorios", "organización", "listas"]
  },
  {
    id: "w2a-omnifocus", name: "OmniFocus", brand: "The Omni Group", category: P, sub: "Gestión de tareas",
    type: "App", price: "Suscripción", spanish: false,
    description: "Gestor de tareas para Mac, iPhone e iPad muy usado por quienes siguen el método GTD. Organiza el trabajo en proyectos, contextos y revisiones periódicas, con perspectivas personalizables para centrarse en lo relevante.",
    features: ["Proyectos, etiquetas y revisiones", "Perspectivas personalizables para cada contexto", "Pensado para el método GTD"],
    goodFor: "Usuarios de Apple con muchos proyectos y tareas",
    url: "https://www.omnigroup.com", tags: ["gtd", "tareas", "proyectos", "mac", "organización"]
  },
  {
    id: "w2a-sunsama", name: "Sunsama", brand: "Sunsama", category: P, sub: "Planificación diaria",
    type: "App", price: "Suscripción", spanish: false,
    description: "Planificador diario que reúne tareas de distintas herramientas y guía un ritual de planificación por la mañana y de cierre por la tarde. Ayuda a repartir el trabajo en el calendario y a no comprometerse con más tareas de las que caben en el día.",
    features: ["Ritual guiado de planificación diaria", "Integra tareas de otras herramientas", "Bloques de tiempo en el calendario"],
    goodFor: "Profesionales que quieren jornadas más realistas",
    url: "https://www.sunsama.com", tags: ["planificación", "calendario", "tareas", "rutinas", "trabajo"]
  },
  {
    id: "w2a-motion", name: "Motion", brand: "Motion", category: P, sub: "Planificación diaria",
    type: "App", price: "Suscripción", spanish: false,
    description: "Herramienta que coloca automáticamente las tareas en el calendario según su prioridad, duración y fecha límite. Reorganiza el plan cuando surgen cambios e incluye además gestión de proyectos para equipos.",
    features: ["Planificación automática del calendario", "Reorganiza el plan ante imprevistos", "Gestión de proyectos en equipo"],
    goodFor: "Quien tiene agendas cambiantes y muchas tareas",
    url: "https://www.usemotion.com", tags: ["calendario", "planificación", "inteligencia artificial", "tareas", "equipos"]
  },
  {
    id: "w2a-asana", name: "Asana", brand: "Asana", category: P, sub: "Gestión de proyectos",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma de gestión de proyectos y tareas en equipo con vistas de lista, tablero, calendario y cronograma. Permite asignar responsables, fechas y dependencias, y tiene un plan gratuito para equipos pequeños.",
    features: ["Vistas de lista, tablero y cronograma", "Responsables y fechas por tarea", "Plan gratuito para equipos pequeños"],
    goodFor: "Equipos que quieren coordinar proyectos de forma clara",
    url: "https://asana.com", tags: ["proyectos", "equipos", "tareas", "colaboración", "trabajo"]
  },
  {
    id: "w2a-clickup", name: "ClickUp", brand: "ClickUp", category: P, sub: "Gestión de proyectos",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma de trabajo que reúne tareas, documentos, objetivos y chat en un mismo espacio, con muchas vistas configurables. Es muy flexible y admite desde listas personales hasta proyectos de empresa, con un plan gratuito.",
    features: ["Tareas, documentos y objetivos", "Vistas de trabajo muy configurables", "Plan gratuito disponible para empezar"],
    goodFor: "Quien quiere centralizar todo su trabajo en una herramienta",
    url: "https://clickup.com", tags: ["proyectos", "tareas", "documentos", "equipos", "productividad"]
  },
  {
    id: "w2a-toggl-track", name: "Toggl Track", brand: "Toggl", category: P, sub: "Registro del tiempo",
    type: "App", price: "Freemium", spanish: false,
    description: "Herramienta para registrar en qué se emplea el tiempo con un botón de inicio y parada o de forma manual. Genera informes por proyecto y cliente, y ayuda a tomar conciencia de cómo se reparte la jornada.",
    features: ["Cronómetro de un solo clic", "Informes por proyecto y cliente", "Extensiones para el navegador"],
    goodFor: "Quien quiere saber en qué se le va el tiempo",
    url: "https://toggl.com", tags: ["registro del tiempo", "informes", "freelance", "proyectos", "hábitos"]
  },
  {
    id: "w2a-clockify", name: "Clockify", brand: "CAKE.com", category: P, sub: "Registro del tiempo",
    type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Registro del tiempo gratuito para personas y equipos, con cronómetro, hojas de horas e informes. Permite clasificar el tiempo por proyecto y tarea, y funciona en navegador, ordenador y móvil.",
    features: ["Cronómetro y hojas de horas", "Informes por proyecto y cliente", "Gratis para usuarios ilimitados"],
    goodFor: "Equipos y autónomos que necesitan registrar horas",
    url: "https://clockify.me", tags: ["registro del tiempo", "hojas de horas", "gratis", "equipos", "informes"]
  },
  {
    id: "w2a-session", name: "Session", brand: "Session", category: P, sub: "Técnica Pomodoro",
    type: "App", price: "Freemium", spanish: false,
    description: "Temporizador de concentración para Mac, iPhone e iPad basado en la técnica Pomodoro, con bloqueo opcional de webs y aplicaciones. Registra cada sesión y permite reflexionar brevemente sobre cómo ha ido al terminar.",
    features: ["Temporizador Pomodoro con tiempos configurables", "Bloqueo opcional de webs y apps", "Estadísticas de cada sesión"],
    goodFor: "Usuarios de Apple que trabajan en bloques de concentración",
    url: "https://www.stayinsession.com", tags: ["pomodoro", "concentración", "temporizador", "mac", "distracciones"]
  },
  {
    id: "w2a-be-focused", name: "Be Focused", brand: "Xwavesoft", category: P, sub: "Técnica Pomodoro",
    type: "App", price: "Freemium", spanish: true,
    description: "Temporizador Pomodoro sencillo para Mac, iPhone e iPad que alterna intervalos de trabajo y pausas. Permite asociar las sesiones a tareas concretas y consultar estadísticas del tiempo dedicado a cada una.",
    features: ["Intervalos de trabajo y descanso", "Sesiones asociadas a tareas", "Estadísticas del tiempo de trabajo"],
    goodFor: "Quien busca un Pomodoro simple en dispositivos Apple",
    url: "https://xwavesoft.com", tags: ["pomodoro", "temporizador", "concentración", "ios", "pausas"]
  },
  {
    id: "w2a-cold-turkey", name: "Cold Turkey Blocker", brand: "Cold Turkey Software", category: P, sub: "Bloqueo opcional de webs y apps",
    type: "App", price: "Freemium", spanish: false,
    description: "Programa para Windows y Mac que bloquea webs, aplicaciones o el ordenador entero durante el tiempo que se decida. Sus bloqueos pueden ser difíciles de saltar a propósito, lo que ayuda a respetar los periodos de trabajo concentrado.",
    features: ["Bloqueo de webs y aplicaciones", "Horarios de bloqueo programados", "Modo difícil de desactivar"],
    goodFor: "Quien quiere poner barreras firmes a las distracciones",
    url: "https://getcoldturkey.com", tags: ["bloqueo", "distracciones", "concentración", "windows", "mac"]
  },
  {
    id: "w2a-leechblock", name: "LeechBlock NG", brand: "James Anderson", category: P, sub: "Bloqueo opcional de webs y apps",
    type: "Accesorio", price: "Gratis", spanish: true,
    description: "Extensión gratuita y de código abierto para Firefox, Chrome y Edge que bloquea webs que hacen perder el tiempo. Permite definir horarios, límites de minutos y retrasos antes de entrar, para usar el navegador con más intención.",
    features: ["Gratuita y de código abierto", "Horarios y límites de tiempo", "Varios conjuntos de webs"],
    goodFor: "Quien se distrae navegando mientras trabaja o estudia",
    url: "https://www.proginosko.com/leechblock", tags: ["extensión", "navegador", "bloqueo", "distracciones", "gratis"]
  },
  {
    id: "w2a-focusmate", name: "Focusmate", brand: "Focusmate", category: P, sub: "Trabajo acompañado",
    type: "Plataforma web", price: "Freemium", spanish: false,
    description: "Servicio que empareja por videollamada a dos personas para trabajar a la vez en sesiones de 25, 50 o 75 minutos. Cada una dice al principio en qué va a trabajar, y la presencia de otra persona ayuda a mantener el compromiso.",
    features: ["Sesiones de trabajo por videollamada", "Duraciones de 25, 50 o 75 minutos", "Algunas sesiones gratis cada semana"],
    goodFor: "Quien se concentra mejor trabajando acompañado",
    url: "https://www.focusmate.com", tags: ["trabajo acompañado", "videollamada", "concentración", "procrastinación", "compromiso"]
  },
  {
    id: "w2a-logseq", name: "Logseq", brand: "Logseq", category: P, sub: "Notas y conocimiento",
    type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita y de código abierto para tomar notas en forma de esquema, con un diario diario y enlaces entre ideas. Guarda la información en archivos locales y permite gestionar tareas dentro de las propias notas.",
    features: ["Notas en esquema con enlaces", "Página de diario para cada día", "Código abierto y archivos locales"],
    goodFor: "Quien piensa en esquemas y quiere enlazar sus notas",
    url: "https://logseq.com", tags: ["notas", "esquemas", "código abierto", "diario", "conocimiento"]
  },
  {
    id: "w2a-bear", name: "Bear", brand: "Shiny Frog", category: P, sub: "Notas y escritura",
    type: "App", price: "Freemium", spanish: true,
    description: "Aplicación de notas y escritura para Mac, iPhone e iPad con un diseño limpio y etiquetas para organizar el contenido. Admite formato markdown, enlaces entre notas y exportación a varios formatos.",
    features: ["Diseño limpio para escribir", "Etiquetas anidadas para organizar notas", "Exportación a varios formatos"],
    goodFor: "Usuarios de Apple que escriben y organizan notas a diario",
    url: "https://bear.app", tags: ["notas", "escritura", "markdown", "mac", "ios"]
  },
  {
    id: "w2a-fantastical", name: "Fantastical", brand: "Flexibits", category: P, sub: "Calendarios",
    type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación de calendario y tareas para dispositivos Apple que permite crear eventos escribiendo en lenguaje natural. Reúne varios calendarios en una vista y ofrece funciones para programar reuniones con otras personas.",
    features: ["Eventos escritos en lenguaje natural", "Varios calendarios en una vista", "Tareas y recordatorios en el calendario"],
    goodFor: "Quien quiere un calendario rápido de manejar en Apple",
    url: "https://flexibits.com", tags: ["calendario", "agenda", "recordatorios", "mac", "ios"]
  },
  {
    id: "w2a-xmind", name: "Xmind", brand: "Xmind", category: P, sub: "Mapas mentales",
    type: "App", price: "Freemium", spanish: true,
    description: "Programa para crear mapas mentales y diagramas que ayudan a ordenar ideas, planificar proyectos o estudiar. Ofrece plantillas, varios estilos de estructura y modo presentación, en ordenador, móvil y navegador.",
    features: ["Mapas mentales y diagramas", "Plantillas y estilos variados", "Modo presentación para enseñar ideas"],
    goodFor: "Estudiantes y profesionales que piensan de forma visual",
    url: "https://xmind.app", tags: ["mapas mentales", "ideas", "estudio", "planificación", "diagramas"]
  }
];
