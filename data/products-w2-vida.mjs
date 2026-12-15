// Lote "w2v-": ayudas para mayores y cuidadores, infancia y aprendizaje, ejercicio y movimiento,
// sueño y descanso, meditación y bienestar mental. Solo marcas reales; las URL apuntan a la portada oficial.
const MY = "Ayudas para mayores y cuidadores";
const IN = "Infancia y aprendizaje";
const EJ = "Ejercicio y movimiento";
const SU = "Sueño y descanso";
const ME = "Meditación y bienestar mental";

export default [
  // ── Ayudas para mayores y cuidadores ──
  {
    id: "w2v-ortopedia-mimas", name: "Ortopedia Mimas", brand: "Ortopedia Mimas",
    category: MY, sub: "Tiendas de ortopedia", type: "Servicio", price: "Pago único", spanish: true,
    description: "Tienda española de ortopedia con venta en línea de ayudas técnicas, productos para el baño, movilidad y cuidado en casa. Permite comparar modelos y recibirlos en el domicilio, con atención en español para resolver dudas antes de comprar.",
    features: ["Catálogo amplio de ayudas técnicas", "Venta en línea con envío", "Atención al cliente en español"],
    goodFor: "Familias que equipan la casa de una persona mayor",
    url: "https://www.ortopediamimas.com",
    tags: ["ortopedia", "ayudas técnicas", "movilidad", "baño", "mayores"]
  },
  {
    id: "w2v-ortoweb", name: "Ortoweb", brand: "Ortoweb",
    category: MY, sub: "Tiendas de ortopedia", type: "Servicio", price: "Pago único", spanish: true,
    description: "Ortopedia en línea española con productos para la movilidad, el descanso, la higiene y la vida diaria de personas mayores o con dependencia. Reúne sillas de ruedas, andadores, camas articuladas y pequeñas ayudas para el hogar.",
    features: ["Sillas, andadores y camas articuladas", "Ayudas para higiene y vestido", "Compra en línea con envío"],
    goodFor: "Cuidadores que buscan ayudas técnicas sin desplazarse",
    url: "https://www.ortoweb.com",
    tags: ["ortopedia online", "dependencia", "andadores", "camas articuladas", "cuidadores"]
  },
  {
    id: "w2v-queralto", name: "Queralto Ortopedia", brand: "Queralto",
    category: MY, sub: "Tiendas de ortopedia", type: "Servicio", price: "Pago único", spanish: true,
    description: "Comercio de ortopedia y productos sanitarios con tiendas físicas y venta por internet. Ofrece ayudas para la movilidad, el baño y el descanso, además de asesoramiento para elegir la opción adecuada a cada situación.",
    features: ["Tiendas físicas y tienda en línea", "Ayudas para movilidad y baño", "Asesoramiento en la elección"],
    goodFor: "Personas mayores y familias que prefieren asesoramiento presencial",
    url: "https://www.queralto.com",
    tags: ["ortopedia", "productos sanitarios", "movilidad", "asesoramiento", "mayores"]
  },
  {
    id: "w2v-mobiclinic", name: "Ayudas técnicas Mobiclinic", brand: "Mobiclinic",
    category: MY, sub: "Ayudas técnicas", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca española de ayudas técnicas con sillas de ruedas, andadores, scooters y accesorios para el hogar. Sus productos se venden en línea y en distribuidores, con fichas en español que explican medidas y usos.",
    features: ["Sillas de ruedas y andadores", "Accesorios de baño y dormitorio", "Fichas técnicas en español"],
    goodFor: "Personas con movilidad reducida y sus cuidadores",
    url: "https://www.mobiclinic.es",
    tags: ["ayudas técnicas", "sillas de ruedas", "andadores", "movilidad reducida", "hogar"]
  },
  {
    id: "w2v-etac", name: "Ayudas para la vida diaria Etac", brand: "Etac",
    category: MY, sub: "Ayudas técnicas", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Fabricante sueco de ayudas técnicas para el baño, la movilidad, la transferencia y la comida, presente en España a través de distribuidores. Su diseño busca que las ayudas sean discretas y fáciles de usar en casa.",
    features: ["Sillas de ducha y asientos de baño", "Cubiertos y utensilios adaptados", "Ayudas para transferencias"],
    goodFor: "Personas mayores que quieren mantener su autonomía en casa",
    highlight: true,
    url: "https://www.etac.com",
    tags: ["ayudas técnicas", "baño", "autonomía", "cubiertos adaptados", "transferencias"]
  },
  {
    id: "w2v-kowsky", name: "Ortesis y ayudas Kowsky", brand: "Kowsky",
    category: MY, sub: "Ayudas técnicas", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca española de ortopedia que fabrica y distribuye ortesis, productos de rehabilitación y ayudas técnicas. Se encuentra en ortopedias y farmacias, y su catálogo incluye soluciones para la movilidad y el cuidado diario.",
    features: ["Ortesis y productos de rehabilitación", "Disponible en ortopedias y farmacias", "Ayudas para movilidad"],
    goodFor: "Personas mayores que necesitan apoyo ortopédico cotidiano",
    url: "https://www.kowsky.com",
    tags: ["ortesis", "ortopedia", "rehabilitación", "farmacia", "movilidad"]
  },
  {
    id: "w2v-rollz", name: "Andador Rollz Motion", brand: "Rollz",
    category: MY, sub: "Andadores", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Andador de diseño neerlandés que se transforma en silla de transporte, de modo que la persona puede caminar y, si se cansa, ser empujada. Está pensado para paseos largos y para quien quiere un aspecto menos sanitario.",
    features: ["Andador y silla en uno", "Plegable para el coche", "Bolsa integrada para objetos"],
    goodFor: "Personas mayores que se cansan en paseos largos",
    url: "https://www.rollz.com",
    tags: ["andador", "rollator", "silla de transporte", "paseo", "movilidad"]
  },
  {
    id: "w2v-flexyfoot", name: "Bastones Flexyfoot", brand: "Flexyfoot",
    category: MY, sub: "Bastones", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Bastones y muletas con una contera flexible que se adapta al suelo y amortigua cada apoyo. Pensados para caminar con más estabilidad en distintas superficies, se venden con varias empuñaduras y alturas regulables.",
    features: ["Contera flexible que amortigua", "Altura regulable", "Varias empuñaduras disponibles"],
    goodFor: "Personas que usan bastón a diario por la calle",
    url: "https://www.flexyfoot.com",
    tags: ["bastón", "muletas", "estabilidad", "caminar", "caídas"]
  },
  {
    id: "w2v-afiscooter", name: "Scooters de movilidad Afiscooter", brand: "Afiscooter",
    category: MY, sub: "Scooters de movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Empresa española de scooters eléctricos y sillas motorizadas para personas mayores o con movilidad reducida. Ofrece modelos plegables y de exterior, con asesoramiento en español y servicio técnico, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Scooters plegables y de exterior", "Sillas de ruedas eléctricas", "Servicio técnico en España"],
    goodFor: "Mayores que quieren seguir haciendo recados por su cuenta",
    url: "https://www.afiscooter.com",
    tags: ["scooter eléctrico", "movilidad reducida", "autonomía", "silla eléctrica", "mayores"]
  },
  {
    id: "w2v-libercar", name: "Scooters y sillas Libercar", brand: "Libercar",
    category: MY, sub: "Scooters de movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Marca española de vehículos eléctricos de movilidad personal, como scooters para mayores y sillas de ruedas motorizadas. Sus modelos van desde plegables para viajar hasta otros con más autonomía para trayectos diarios.",
    features: ["Gama de scooters para mayores", "Modelos plegables para viajar", "Red de distribuidores en España"],
    goodFor: "Personas con dificultad para caminar distancias medias",
    url: "https://www.libercar.com",
    tags: ["scooter", "movilidad", "silla motorizada", "viajar", "autonomía"]
  },
  {
    id: "w2v-rolser", name: "Carros de la compra Rolser", brand: "Rolser",
    category: MY, sub: "Vida diaria", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Fabricante español de carros de la compra, con modelos de cuatro ruedas y otros que suben escaleras. Muchos mayores los usan como apoyo para hacer la compra a pie sin cargar peso en los brazos.",
    features: ["Modelos de cuatro ruedas", "Versiones que suben escaleras", "Fabricación en España"],
    goodFor: "Mayores que hacen la compra caminando por su barrio",
    url: "https://www.rolser.com",
    tags: ["carro de la compra", "vida diaria", "caminar", "compra", "autonomía"]
  },
  {
    id: "w2v-oxo-good-grips", name: "Utensilios OXO Good Grips", brand: "OXO",
    category: MY, sub: "Vida diaria", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Línea de utensilios de cocina con mangos gruesos y antideslizantes, diseñada originalmente pensando en personas con artritis. Se usa como alternativa cotidiana y discreta a los cubiertos adaptados, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Mangos gruesos y antideslizantes", "Utensilios de cocina y limpieza", "Diseño de uso universal"],
    goodFor: "Personas con poca fuerza o rigidez en las manos",
    url: "https://www.oxo.com",
    tags: ["utensilios", "cocina", "artritis", "agarre", "diseño universal"]
  },
  {
    id: "w2v-weenect-silver", name: "Weenect Silver", brand: "Weenect",
    category: MY, sub: "Localizadores GPS", type: "Dispositivo", price: "Suscripción", spanish: true,
    description: "Localizador GPS para personas mayores con botón de llamada de emergencia y aviso si sale de una zona definida. La familia ve la posición en una app y puede recibir alertas, con una suscripción para la conexión.",
    features: ["Botón SOS con llamada", "Zonas seguras con alertas", "Seguimiento desde una app"],
    goodFor: "Familias de personas mayores que salen solas a pasear",
    evidence: "Es una herramienta de localización y aviso; no previene caídas ni desorientación por sí misma.",
    highlight: true,
    url: "https://www.weenect.com",
    tags: ["gps", "localizador", "botón sos", "mayores", "zona segura"]
  },
  {
    id: "w2v-invoxia-gps", name: "Invoxia GPS Tracker", brand: "Invoxia",
    category: MY, sub: "Localizadores GPS", type: "Dispositivo", price: "Suscripción", spanish: true,
    description: "Localizador GPS pequeño y de larga batería que permite ver en el móvil dónde está una persona u objeto. Algunas familias lo usan en el bolso o la chaqueta de un mayor; incluye conexión durante un periodo y luego requiere suscripción.",
    features: ["Batería de larga duración", "Seguimiento desde app", "Alertas al salir de una zona"],
    goodFor: "Cuidadores que quieren saber dónde está un familiar",
    evidence: "Sirve para localizar; no sustituye la supervisión ni avisa por sí solo de una emergencia.",
    url: "https://www.invoxia.com",
    tags: ["gps", "localizador", "seguimiento", "cuidadores", "batería"]
  },
  {
    id: "w2v-paj-gps", name: "Localizador PAJ GPS Easy Finder", brand: "PAJ GPS",
    category: MY, sub: "Localizadores GPS", type: "Dispositivo", price: "Suscripción", spanish: true,
    description: "Localizador GPS con botón SOS pensado, entre otros usos, para personas mayores. Envía la ubicación a una app o portal web y avisa a los contactos cuando se pulsa el botón; requiere tarifa de datos.",
    features: ["Botón SOS integrado", "Ubicación en app o web", "Avisos a varios contactos"],
    goodFor: "Personas mayores activas que pasean o viajan solas",
    evidence: "Es un sistema de aviso y localización, no un dispositivo médico.",
    url: "https://www.paj-gps.es",
    tags: ["gps", "sos", "localizador", "mayores", "emergencias"]
  },
  {
    id: "w2v-amplicomms", name: "Teléfonos Amplicomms", brand: "Amplicomms",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Teléfonos fijos y móviles con sonido amplificado, teclas grandes y avisos luminosos de llamada. Están pensados para personas con pérdida auditiva o con dificultad para manejar teléfonos convencionales, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Volumen de llamada amplificado", "Teclas grandes y contrastadas", "Aviso luminoso de llamada"],
    goodFor: "Mayores con pérdida auditiva que usan teléfono fijo",
    url: "https://www.amplicomms.com",
    tags: ["teléfono amplificado", "teclas grandes", "pérdida auditiva", "mayores", "teléfono fijo"]
  },
  {
    id: "w2v-beafon", name: "Móviles Beafon para mayores", brand: "Beafon",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Marca alemana de móviles sencillos para personas mayores, con teclas grandes, botón de emergencia y base de carga. También tiene modelos de tapa y algunos con funciones de smartphone simplificadas.",
    features: ["Botón de emergencia trasero", "Teclas y pantalla grandes", "Base de carga incluida"],
    goodFor: "Personas mayores que solo quieren llamar y recibir llamadas",
    url: "https://www.beafon.com",
    tags: ["móvil para mayores", "teclas grandes", "botón sos", "sencillo", "tapa"]
  },
  {
    id: "w2v-switel", name: "Teléfonos Switel para mayores", brand: "Switel",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Fabricante de teléfonos fijos y móviles con modelos de teclas grandes y memorias con foto para llamar con un solo toque. Algunos incluyen ayuda para audífonos y volumen reforzado, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Teclas de marcación con foto", "Volumen reforzado", "Compatibles con audífonos"],
    goodFor: "Mayores que prefieren llamar pulsando la foto del familiar",
    url: "https://www.switel.com",
    tags: ["teléfono fijo", "teclas con foto", "mayores", "volumen alto", "audífonos"]
  },
  {
    id: "w2v-brondi", name: "Móviles Brondi Amico", brand: "Brondi",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Gama de móviles sencillos de la marca italiana Brondi, con teclado grande, botón SOS y menús simplificados. Se venden en España en tiendas de electrónica y en línea como alternativa económica.",
    features: ["Teclado grande y menús simples", "Botón SOS", "Modelos de tapa y de barra"],
    goodFor: "Personas mayores que buscan un móvil básico y económico",
    url: "https://www.brondi.it",
    tags: ["móvil sencillo", "mayores", "botón sos", "económico", "teclado grande"]
  },
  {
    id: "w2v-panasonic-telefonos", name: "Teléfonos inalámbricos Panasonic de teclas grandes", brand: "Panasonic",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Panasonic tiene teléfonos inalámbricos domésticos con teclas grandes, pantalla legible y función de bloqueo de llamadas no deseadas. Son una opción habitual para mayores que siguen usando el fijo en casa.",
    features: ["Teclas grandes y pantalla legible", "Bloqueo de llamadas molestas", "Contestador integrado en algunos modelos"],
    goodFor: "Mayores que usan el teléfono fijo a diario",
    url: "https://www.panasonic.com/es",
    tags: ["teléfono inalámbrico", "fijo", "teclas grandes", "bloqueo de llamadas", "mayores"]
  },
  {
    id: "w2v-maxcom", name: "Móviles Maxcom Comfort", brand: "Maxcom",
    category: MY, sub: "Teléfonos sencillos", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Línea de móviles para mayores de la marca polaca Maxcom, con teclas grandes, botón de emergencia y altavoz potente. Se distribuye en España a través de tiendas en línea, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Botón de emergencia", "Altavoz de volumen alto", "Teclas grandes"],
    goodFor: "Personas mayores que necesitan un móvil fácil de usar",
    url: "https://www.maxcom.pl",
    tags: ["móvil para mayores", "sos", "teclas grandes", "altavoz", "sencillo"]
  },
  {
    id: "w2v-big-launcher", name: "BIG Launcher", brand: "BIG Launcher",
    category: MY, sub: "Apps para simplificar", type: "App", price: "Pago único", spanish: true,
    description: "Aplicación para Android que sustituye la pantalla de inicio por botones grandes y textos legibles. Permite convertir un smartphone corriente en uno más sencillo para una persona mayor, con botón SOS opcional.",
    features: ["Botones y letra de gran tamaño", "Botón SOS configurable", "Funciona en móviles Android normales"],
    goodFor: "Familias que adaptan un móvil Android para un mayor",
    url: "https://biglauncher.com",
    tags: ["android", "launcher", "móvil sencillo", "letra grande", "mayores"]
  },
  {
    id: "w2v-claris-companion", name: "Claris Companion", brand: "Claris Health",
    category: MY, sub: "Tabletas sencillas", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Tableta simplificada para personas mayores que muestra recordatorios, fotos y videollamadas sin que la persona tenga que configurar nada. La familia o los cuidadores la gestionan a distancia desde un portal.",
    features: ["Recordatorios de rutina y medicación", "Videollamadas sin configuración", "Gestión remota por la familia"],
    goodFor: "Cuidadores que acompañan a distancia a un mayor",
    url: "https://clarishealth.com",
    tags: ["tableta para mayores", "videollamada", "recordatorios", "cuidado a distancia", "soledad"]
  },
  {
    id: "w2v-konnekt", name: "Konnekt Videophone", brand: "Konnekt",
    category: MY, sub: "Tabletas sencillas", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Videoteléfono de pantalla grande con botones físicos pensado para mayores y personas con discapacidad. Responde automáticamente a contactos de confianza si se configura así y se gestiona a distancia, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Botones grandes con nombre", "Respuesta automática opcional", "Gestión remota de contactos"],
    goodFor: "Mayores con poca experiencia tecnológica que viven solos",
    url: "https://www.konnekt.com",
    tags: ["videollamada", "videoteléfono", "mayores", "discapacidad", "familia"]
  },
  {
    id: "w2v-one-for-all", name: "Mandos universales One For All", brand: "One For All",
    category: MY, sub: "Vida diaria", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca de mandos a distancia con modelos sencillos de pocos botones grandes para manejar el televisor. Ayudan a reducir la confusión que generan los mandos originales llenos de funciones, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Modelos con pocos botones", "Configuración para la mayoría de televisores", "Teclas grandes y claras"],
    goodFor: "Mayores que se lían con el mando de la televisión",
    url: "https://www.oneforall.com",
    tags: ["mando a distancia", "televisión", "botones grandes", "sencillo", "mayores"]
  },
  {
    id: "w2v-lifemax", name: "Productos para mayores Lifemax", brand: "Lifemax",
    category: MY, sub: "Tiendas especializadas", type: "Servicio", price: "Pago único", spanish: false,
    description: "Empresa británica que vende pequeños productos para la vida independiente: relojes con día de la semana, teléfonos sencillos, lupas y ayudas domésticas. Su web reúne artículos pensados para mayores y personas con demencia.",
    features: ["Relojes con día y fecha", "Pequeñas ayudas domésticas", "Productos para personas con demencia"],
    goodFor: "Cuidadores que buscan ayudas sencillas para el hogar",
    url: "https://www.lifemax.co.uk",
    tags: ["vida independiente", "reloj calendario", "demencia", "ayudas domésticas", "mayores"]
  },
  {
    id: "w2v-editorial-cepe", name: "Cuadernos de estimulación de Editorial CEPE", brand: "Editorial CEPE",
    category: MY, sub: "Materiales de estimulación", type: "Libro", price: "Pago único", spanish: true,
    description: "Editorial española de materiales educativos y de intervención que publica cuadernos de ejercicios de atención, memoria y lenguaje. Algunos títulos están orientados a adultos y personas mayores para practicar en casa.",
    features: ["Cuadernos de ejercicios impresos", "Atención, memoria y lenguaje", "Títulos para distintas edades"],
    goodFor: "Familias y profesionales que buscan ejercicios en papel",
    url: "https://www.editorialcepe.es",
    tags: ["cuadernos", "estimulación cognitiva", "ejercicios", "memoria", "papel"]
  },
  {
    id: "w2v-lectura-facil", name: "Libros de lectura fácil", brand: "Asociación Lectura Fácil",
    category: MY, sub: "Lectura fácil", type: "Libro", price: "Pago único", spanish: true,
    description: "Asociación que promueve y valida libros adaptados a lectura fácil, con frases cortas, vocabulario sencillo y diseño claro. Son útiles para personas mayores con cansancio lector o dificultades de comprensión.",
    features: ["Textos adaptados y validados", "Diseño y tipografía claros", "Catálogo de títulos y clubes"],
    goodFor: "Mayores que quieren seguir leyendo con menos esfuerzo",
    url: "https://www.lecturafacil.net",
    tags: ["lectura fácil", "libros adaptados", "comprensión", "mayores", "lectura"]
  },
  {
    id: "w2v-supercuidadores", name: "Supercuidadores", brand: "Supercuidadores",
    category: MY, sub: "Formación para cuidadores", type: "Curso", price: "Pago único", spanish: true,
    description: "Plataforma española de formación en línea para cuidadores familiares y profesionales de personas mayores y dependientes. Ofrece cursos sobre atención diaria, demencias y autocuidado del cuidador, según las necesidades de cada persona y de quienes la cuidan.",
    features: ["Cursos en línea para cuidadores", "Temas de dependencia y demencias", "Contenidos sobre autocuidado"],
    goodFor: "Cuidadores familiares que quieren formarse a su ritmo",
    url: "https://www.supercuidadores.com",
    tags: ["cuidadores", "formación", "dependencia", "demencia", "autocuidado"]
  },

  // ── Infancia y aprendizaje ──
  {
    id: "w2v-playmobil", name: "Playmobil", brand: "Playmobil (Horst Brandstätter Group)",
    category: IN, sub: "Juego simbólico", type: "Juego", price: "Pago único", spanish: true,
    description: "Figuras y escenarios de juego para inventar historias, desde granjas hasta hospitales o ciudades. El juego simbólico con este tipo de juguetes permite a los niños ensayar situaciones cotidianas y practicar la narración.",
    features: ["Figuras y escenarios temáticos", "Líneas para distintas edades", "Juego de construcción de historias"],
    goodFor: "Niños de 4 a 10 años que disfrutan inventando historias",
    url: "https://www.playmobil.com",
    tags: ["juego simbólico", "figuras", "imaginación", "narración", "juguetes"]
  },
  {
    id: "w2v-fisher-price", name: "Juguetes de aprendizaje Fisher-Price", brand: "Fisher-Price (Mattel)",
    category: IN, sub: "Primera infancia", type: "Juego", price: "Pago único", spanish: true,
    description: "Juguetes para bebés y primera infancia con sonidos, luces, formas y colores, como su línea de aprendizaje temprano. Están pensados para explorar causa y efecto y para acompañar los primeros juegos con un adulto.",
    features: ["Juguetes para bebés y pequeños", "Sonidos, formas y colores", "Líneas de aprendizaje temprano"],
    goodFor: "Familias con bebés y niños de 0 a 3 años",
    url: "https://www.fisher-price.com",
    tags: ["bebés", "primera infancia", "causa y efecto", "juguetes", "sensorial"]
  },
  {
    id: "w2v-learning-resources-code-go", name: "Code & Go Robot Mouse", brand: "Learning Resources",
    category: IN, sub: "Programación sin pantallas", type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de programación en el que los niños colocan tarjetas de flechas para guiar a un ratón robot hasta el queso por un laberinto que ellos montan. Introduce la secuenciación y la planificación sin necesidad de pantallas.",
    features: ["Ratón robot programable con botones", "Laberinto montable y tarjetas", "Retos de dificultad creciente"],
    goodFor: "Niños de 4 a 8 años que empiezan a programar",
    highlight: true,
    url: "https://www.learningresources.com",
    tags: ["programación", "robot", "sin pantallas", "secuencias", "stem"]
  },
  {
    id: "w2v-melissa-doug", name: "Juguetes Melissa & Doug", brand: "Melissa & Doug",
    category: IN, sub: "Juguetes de madera", type: "Juego", price: "Pago único", spanish: false,
    description: "Juguetes de madera y de juego abierto, como puzles de encaje, juegos de imitación y actividades de manualidades. Su catálogo apuesta por el juego sin pantallas y por la manipulación de piezas.",
    features: ["Puzles de encaje de madera", "Juegos de imitación", "Juego abierto sin pantallas"],
    goodFor: "Niños de 1 a 6 años y familias que evitan pantallas",
    url: "https://www.melissaanddoug.com",
    tags: ["madera", "puzles de encaje", "imitación", "sin pantallas", "motricidad fina"]
  },
  {
    id: "w2v-haba-mis-primeros-juegos", name: "Mis primeros juegos HABA", brand: "HABA",
    category: IN, sub: "Juegos de mesa infantiles", type: "Juego", price: "Pago único", spanish: true,
    description: "Serie de juegos de mesa sencillos para niños pequeños de la marca alemana HABA, con piezas grandes de madera y reglas cortas. Sirven para practicar turnos, colores y conteo jugando en familia.",
    features: ["Piezas grandes de madera", "Reglas cortas y adaptadas", "Practican turnos y conteo"],
    goodFor: "Niños de 2 a 4 años y sus primeras partidas",
    url: "https://www.haba.de",
    tags: ["juegos de mesa", "primeros juegos", "turnos", "colores", "madera"]
  },
  {
    id: "w2v-djeco", name: "Juegos y manualidades Djeco", brand: "Djeco",
    category: IN, sub: "Manualidades y juegos", type: "Juego", price: "Pago único", spanish: true,
    description: "Marca francesa de juegos, puzles y kits de manualidades con un estilo ilustrado muy reconocible. Su catálogo incluye juegos de observación, memoria y lógica para distintas edades, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Juegos de observación y memoria", "Kits de manualidades", "Ilustraciones cuidadas"],
    goodFor: "Niños de 3 a 10 años que disfrutan creando y jugando",
    url: "https://www.djeco.com",
    tags: ["manualidades", "juegos de observación", "memoria", "puzles", "creatividad"]
  },
  {
    id: "w2v-clementoni-science-play", name: "Science & Play", brand: "Clementoni",
    category: IN, sub: "Kits de ciencia", type: "Juego", price: "Pago único", spanish: true,
    description: "Línea de kits científicos de Clementoni con experimentos de química, física, robótica y naturaleza explicados paso a paso. Permite hacer experimentos en casa con materiales incluidos y supervisión adulta, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Experimentos guiados paso a paso", "Química, robótica y naturaleza", "Materiales incluidos"],
    goodFor: "Niños de 6 a 12 años curiosos por la ciencia",
    url: "https://www.clementoni.com",
    tags: ["ciencia", "experimentos", "stem", "robótica", "kits"]
  },
  {
    id: "w2v-miniland", name: "Juguetes educativos Miniland", brand: "Miniland",
    category: IN, sub: "Material educativo", type: "Juego", price: "Pago único", spanish: true,
    description: "Empresa española de juguetes y material educativo para escuelas infantiles y familias, con muñecos de diversidad, juegos de emociones y material de lógica. Muchos productos se usan también en aulas de infantil.",
    features: ["Juegos sobre emociones", "Material de lógica y matemáticas", "Uso en casa y en aula"],
    goodFor: "Familias y escuelas infantiles con niños de 1 a 6 años",
    url: "https://www.minilandgroup.com",
    tags: ["material educativo", "emociones", "infantil", "lógica", "escuela"]
  },
  {
    id: "w2v-hape", name: "Juguetes de madera Hape", brand: "Hape",
    category: IN, sub: "Juguetes de madera", type: "Juego", price: "Pago único", spanish: true,
    description: "Fabricante de juguetes de madera, como cocinitas, instrumentos musicales, circuitos de bolas y juegos de construcción. Están pensados para el juego manipulativo y la exploración en la primera infancia, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Circuitos de bolas y construcción", "Instrumentos musicales infantiles", "Materiales de madera"],
    goodFor: "Niños de 1 a 6 años que aprenden manipulando",
    url: "https://www.hape.com",
    tags: ["madera", "construcción", "música", "manipulación", "primera infancia"]
  },
  {
    id: "w2v-janod", name: "Juguetes Janod", brand: "Janod",
    category: IN, sub: "Juguetes de madera", type: "Juego", price: "Pago único", spanish: true,
    description: "Marca francesa de juguetes de madera y puzles con propuestas para aprender letras, números y motricidad fina. Combina diseño cuidado con juegos de encaje, construcción e imitación, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Puzles y juegos de encaje", "Letras, números y formas", "Juegos de imitación"],
    goodFor: "Niños de 1 a 7 años en edad preescolar",
    url: "https://www.janod.com",
    tags: ["madera", "puzles", "letras", "números", "motricidad fina"]
  },
  {
    id: "w2v-diset", name: "Juegos educativos Diset", brand: "Diset",
    category: IN, sub: "Juegos educativos", type: "Juego", price: "Pago único", spanish: true,
    description: "Empresa española de juegos educativos y de mesa para infancia, con propuestas de lectura, matemáticas, idiomas y lógica. Sus juegos se venden en jugueterías y grandes superficies en toda España.",
    features: ["Juegos de lectura y matemáticas", "Juegos de idiomas y lógica", "Fabricante español"],
    goodFor: "Familias que buscan reforzar aprendizajes jugando",
    url: "https://www.diset.com",
    tags: ["juegos educativos", "lectura", "matemáticas", "idiomas", "lógica"]
  },
  {
    id: "w2v-akros", name: "Material educativo Akros", brand: "Akros Educational",
    category: IN, sub: "Material educativo", type: "Juego", price: "Pago único", spanish: true,
    description: "Fabricante español de material didáctico para educación infantil y primaria: juegos de asociación, lógica, emociones, motricidad y lenguaje. Lo usan escuelas y también familias para jugar en casa, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Juegos de asociación y lógica", "Material de motricidad y lenguaje", "Pensado para aula y casa"],
    goodFor: "Niños de 2 a 8 años, familias y docentes",
    url: "https://www.akros.es",
    tags: ["material didáctico", "infantil", "lógica", "lenguaje", "motricidad"]
  },
  {
    id: "w2v-tiptoi", name: "tiptoi", brand: "Ravensburger",
    category: IN, sub: "Libros interactivos", type: "Juego", price: "Pago único", spanish: true,
    description: "Sistema de aprendizaje con un lápiz electrónico que reproduce sonidos y explicaciones al tocar las páginas de libros, juegos y puzles compatibles. Permite al niño explorar contenidos a su ritmo sin pantalla.",
    features: ["Lápiz que lee libros y juegos", "Contenidos de ciencia, idiomas y cuentos", "Sin pantalla"],
    goodFor: "Niños de 3 a 8 años que exploran solos",
    url: "https://www.ravensburger.com",
    tags: ["lápiz interactivo", "libros", "sin pantallas", "audio", "exploración"]
  },
  {
    id: "w2v-magformers", name: "Magformers", brand: "Magformers",
    category: IN, sub: "Construcción magnética", type: "Juego", price: "Pago único", spanish: true,
    description: "Piezas geométricas magnéticas que se unen para crear figuras planas y tridimensionales. Permiten experimentar con formas, simetrías y volúmenes mientras se construye libremente, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Piezas geométricas con imanes", "Figuras planas y en 3D", "Sets temáticos y de iniciación"],
    goodFor: "Niños de 3 a 10 años aficionados a construir",
    url: "https://www.magformers.com",
    tags: ["construcción", "imanes", "geometría", "3d", "stem"]
  },
  {
    id: "w2v-geomag", name: "Geomag", brand: "Geomag",
    category: IN, sub: "Construcción magnética", type: "Juego", price: "Pago único", spanish: true,
    description: "Juego de construcción suizo con barras magnéticas y esferas de acero para levantar estructuras. Invita a probar el equilibrio y la estabilidad de lo que se construye, con sets para distintas edades.",
    features: ["Barras magnéticas y esferas", "Estructuras en tres dimensiones", "Sets por edades"],
    goodFor: "Niños desde 3 años y familias que construyen juntas",
    url: "https://www.geomag.com",
    tags: ["construcción", "magnético", "estructuras", "equilibrio", "stem"]
  },
  {
    id: "w2v-plus-plus", name: "Plus-Plus", brand: "Plus-Plus",
    category: IN, sub: "Construcción", type: "Juego", price: "Pago único", spanish: false,
    description: "Pieza única con forma de doble cruz que se encaja para crear mosaicos planos y figuras en 3D. Su diseño de una sola forma estimula la creatividad y requiere precisión con los dedos.",
    features: ["Una sola pieza para todo", "Mosaicos planos y figuras 3D", "Tubos de distintos tamaños"],
    goodFor: "Niños desde 5 años con paciencia para detalles",
    url: "https://www.plus-plus.com",
    tags: ["construcción", "mosaicos", "motricidad fina", "creatividad", "piezas"]
  },
  {
    id: "w2v-tegu", name: "Bloques magnéticos Tegu", brand: "Tegu",
    category: IN, sub: "Construcción magnética", type: "Juego", price: "Pago único", spanish: false,
    description: "Bloques de madera con imanes ocultos que se unen en cualquier dirección. Combinan el tacto de la madera con la facilidad de los imanes para construcciones libres desde edades tempranas.",
    features: ["Madera con imanes ocultos", "Uniones en cualquier dirección", "Sets para bebés y mayores"],
    goodFor: "Niños de 1 a 8 años que empiezan a construir",
    url: "https://www.tegu.com",
    tags: ["bloques", "madera", "imanes", "construcción", "primera infancia"]
  },
  {
    id: "w2v-kiwico", name: "Cajas KiwiCo", brand: "KiwiCo",
    category: IN, sub: "Cajas de proyectos", type: "Servicio", price: "Suscripción", spanish: false,
    description: "Suscripción de cajas mensuales con proyectos de ciencia, ingeniería y arte para hacer en casa, agrupadas por edades. Cada caja incluye materiales e instrucciones ilustradas; también se compran cajas sueltas.",
    features: ["Proyectos por edades", "Materiales e instrucciones incluidos", "Ciencia, ingeniería y arte"],
    goodFor: "Familias con niños de 0 a 16 años curiosos",
    url: "https://www.kiwico.com",
    tags: ["suscripción", "stem", "manualidades", "proyectos", "ciencia"]
  },
  {
    id: "w2v-sphero", name: "Robots Sphero", brand: "Sphero",
    category: IN, sub: "Robótica educativa", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Robots educativos programables desde una app con bloques visuales o con código escrito. Se usan en casa y en colegios para aprender programación, geometría y lógica con retos prácticos, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Programación por bloques y texto", "App con actividades guiadas", "Uso en aula y en casa"],
    goodFor: "Niños de 8 a 14 años interesados en programar",
    url: "https://sphero.com",
    tags: ["robótica", "programación", "stem", "código", "robots"]
  },
  {
    id: "w2v-smile-and-learn", name: "Smile and Learn", brand: "Smile and Learn",
    category: IN, sub: "Apps educativas", type: "App", price: "Suscripción", spanish: true,
    description: "Plataforma española de juegos educativos para niños de 3 a 12 años, con actividades de lectura, matemáticas, ciencias, emociones y habilidades cognitivas. Se usa en familias y centros escolares, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Más de cien juegos educativos", "Lectura, matemáticas y emociones", "Versión para familias y colegios"],
    goodFor: "Familias hispanohablantes con niños de 3 a 12 años",
    highlight: true,
    url: "https://www.smileandlearn.com",
    tags: ["app educativa", "juegos", "lectura", "matemáticas", "español"]
  },
  {
    id: "w2v-leo-con-grin", name: "Leo con Grin", brand: "Leo con Grin",
    category: IN, sub: "Aprender a leer", type: "App", price: "Suscripción", spanish: true,
    description: "Aplicación en español para aprender a leer con un método progresivo de sonidos, sílabas y palabras en forma de juego. Está pensada para niños de 3 a 6 años y permite seguir su avance.",
    features: ["Método fonético progresivo", "Juegos de sílabas y palabras", "Seguimiento del progreso"],
    goodFor: "Niños de 3 a 6 años que empiezan a leer",
    url: "https://leocongrin.com",
    tags: ["aprender a leer", "lectoescritura", "app", "infantil", "fonética"]
  },
  {
    id: "w2v-aula-planeta", name: "aulaPlaneta", brand: "Grupo Planeta",
    category: IN, sub: "Plataformas escolares", type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma digital de contenidos educativos para primaria y secundaria, con recursos interactivos, proyectos y actividades por materia. La contratan principalmente los centros, que la usan en clase y en casa.",
    features: ["Contenidos por curso y materia", "Recursos interactivos y proyectos", "Uso en aula y en casa"],
    goodFor: "Colegios y alumnos de primaria y secundaria",
    url: "https://www.aulaplaneta.com",
    tags: ["plataforma educativa", "primaria", "secundaria", "recursos", "colegios"]
  },
  {
    id: "w2v-mundo-primaria", name: "Mundo Primaria", brand: "Mundo Primaria",
    category: IN, sub: "Juegos educativos web", type: "Plataforma web", price: "Gratis", spanish: true,
    description: "Web en español con juegos educativos, fichas y cuentos para educación infantil y primaria, organizados por curso y asignatura. Es de acceso gratuito y se financia con publicidad, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Juegos por curso y asignatura", "Fichas imprimibles", "Cuentos y recursos gratuitos"],
    goodFor: "Niños de 3 a 12 años y familias con pocos recursos",
    url: "https://www.mundoprimaria.com",
    tags: ["juegos educativos", "primaria", "gratis", "fichas", "web"]
  },
  {
    id: "w2v-arbol-abc", name: "Árbol ABC", brand: "Árbol ABC",
    category: IN, sub: "Juegos educativos web", type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Sitio en español con juegos educativos para niños de infantil y primeros cursos de primaria: letras, números, colores, inglés y lógica. Tiene parte gratuita y una opción sin anuncios de pago.",
    features: ["Juegos de letras y números", "Actividades de inglés y lógica", "Versión sin anuncios"],
    goodFor: "Niños de 2 a 8 años en edad preescolar",
    url: "https://arbolabc.com",
    tags: ["juegos infantiles", "letras", "números", "preescolar", "español"]
  },
  {
    id: "w2v-cerebriti", name: "Cerebriti", brand: "Cerebriti",
    category: IN, sub: "Juegos educativos web", type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma española de juegos educativos de preguntas, mapas y relacionar conceptos, creados por usuarios y docentes. Permite practicar contenidos escolares y crear juegos propios, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Juegos creados por docentes", "Geografía, ciencias y lengua", "Creación de juegos propios"],
    goodFor: "Alumnos de primaria y secundaria que repasan jugando",
    url: "https://www.cerebriti.com",
    tags: ["juegos educativos", "repaso", "geografía", "preguntas", "docentes"]
  },
  {
    id: "w2v-liveworksheets", name: "Liveworksheets", brand: "Liveworksheets",
    category: IN, sub: "Fichas interactivas", type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Plataforma que convierte fichas escolares en ejercicios interactivos que se corrigen solos. Reúne miles de fichas creadas por docentes en varios idiomas, entre ellos el español, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Fichas interactivas autocorregibles", "Biblioteca compartida por docentes", "Varios idiomas y materias"],
    goodFor: "Docentes y familias que refuerzan contenidos en casa",
    url: "https://www.liveworksheets.com",
    tags: ["fichas", "interactivo", "docentes", "refuerzo", "autocorrección"]
  },
  {
    id: "w2v-didactalia", name: "Didactalia", brand: "Didactalia (GNOSS)",
    category: IN, sub: "Recursos educativos", type: "Plataforma web", price: "Gratis", spanish: true,
    description: "Comunidad en español de recursos educativos abiertos con mapas interactivos, juegos, vídeos y actividades para distintas etapas. Docentes y familias pueden buscar materiales por tema y curso, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Mapas y juegos interactivos", "Recursos por tema y etapa", "Comunidad de docentes"],
    goodFor: "Docentes y familias que buscan recursos gratuitos",
    url: "https://didactalia.net",
    tags: ["recursos educativos", "mapas interactivos", "gratis", "docentes", "geografía"]
  },
  {
    id: "w2v-educaplay", name: "Educaplay", brand: "Educaplay",
    category: IN, sub: "Actividades interactivas", type: "Plataforma web", price: "Freemium", spanish: true,
    description: "Herramienta española para crear y jugar actividades educativas: crucigramas, sopas de letras, test y juegos de relacionar. Incluye una gran biblioteca de actividades compartidas por otros docentes, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Crucigramas, test y sopas de letras", "Creación de actividades propias", "Biblioteca compartida"],
    goodFor: "Docentes y estudiantes que repasan con actividades",
    url: "https://www.educaplay.com",
    tags: ["actividades", "crucigramas", "test", "docentes", "repaso"]
  },
  {
    id: "w2v-twinkl", name: "Twinkl", brand: "Twinkl",
    category: IN, sub: "Recursos educativos", type: "Plataforma web", price: "Suscripción", spanish: true,
    description: "Plataforma de recursos educativos imprimibles e interactivos creada por docentes, con una edición en español adaptada al currículo. Ofrece fichas, juegos y material de aula para infantil y primaria, con propuestas adaptadas a distintas edades y ritmos de aprendizaje.",
    features: ["Fichas y material imprimible", "Edición en español", "Infantil y primaria"],
    goodFor: "Docentes y familias que preparan actividades",
    url: "https://www.twinkl.es",
    tags: ["recursos", "fichas", "docentes", "primaria", "imprimibles"]
  },
  {
    id: "w2v-imaginarium", name: "Juguetes Imaginarium", brand: "Imaginarium",
    category: IN, sub: "Tiendas de juguetes", type: "Juego", price: "Pago único", spanish: true,
    description: "Cadena española de juguetes educativos con marca propia, presente en tiendas y en línea. Su catálogo reúne juguetes de construcción, juego simbólico, ciencia y primera infancia, ordenados por edades para facilitar la elección.",
    features: ["Juguetes educativos de marca propia", "Catálogo ordenado por edades", "Tiendas físicas y en línea"],
    goodFor: "Familias que buscan juguetes educativos por edad",
    url: "https://www.imaginarium.es",
    tags: ["juguetes", "educativos", "tienda", "primera infancia", "construcción"]
  },

  // ── Ejercicio y movimiento ──
  {
    id: "w2v-basic-fit", name: "Basic-Fit", brand: "Basic-Fit",
    category: EJ, sub: "Gimnasios", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena de gimnasios de bajo coste con centros en muchas ciudades españolas, salas de musculación, cardio y clases virtuales. Su app incluye entrenamientos para hacer también en casa, adaptando la intensidad a la forma física de cada persona.",
    features: ["Cuota económica mensual", "Amplia red de centros", "App con entrenamientos"],
    goodFor: "Personas que quieren entrenar con un presupuesto ajustado",
    url: "https://www.basic-fit.com",
    tags: ["gimnasio", "low cost", "musculación", "cardio", "españa"]
  },
  {
    id: "w2v-anytime-fitness", name: "Anytime Fitness", brand: "Anytime Fitness",
    category: EJ, sub: "Gimnasios", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena internacional de gimnasios abiertos las 24 horas, con acceso para socios a cualquier hora y centros en varias ciudades de España. Ofrece entrenamiento personal y planes de iniciación, adaptando la intensidad a la forma física de cada persona.",
    features: ["Acceso 24 horas", "Entrenadores en el centro", "Uso de centros en otros países"],
    goodFor: "Personas con horarios irregulares que entrenan a deshoras",
    url: "https://www.anytimefitness.es",
    tags: ["gimnasio", "24 horas", "entrenamiento personal", "horarios", "fuerza"]
  },
  {
    id: "w2v-holmes-place", name: "Holmes Place", brand: "Holmes Place",
    category: EJ, sub: "Gimnasios premium", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Clubes de salud y bienestar con piscina, clases dirigidas, sala de fitness y zonas de relajación en varias ciudades españolas. Su enfoque combina movimiento, nutrición y descanso, adaptando la intensidad a la forma física de cada persona.",
    features: ["Piscina y spa en sus clubes", "Clases dirigidas variadas", "Programas de bienestar"],
    goodFor: "Personas que buscan un club completo de salud",
    url: "https://www.holmesplace.com",
    tags: ["club de salud", "piscina", "clases dirigidas", "spa", "bienestar"]
  },
  {
    id: "w2v-go-fit", name: "Go Fit", brand: "Go Fit",
    category: EJ, sub: "Centros deportivos", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Red española de centros deportivos con piscinas, sala de fitness, actividades dirigidas y programas para niños y mayores. Muchos de sus centros funcionan en concesión con ayuntamientos, adaptando la intensidad a la forma física de cada persona.",
    features: ["Piscinas y actividades acuáticas", "Programas para mayores", "Clases dirigidas para familias"],
    goodFor: "Familias y mayores que quieren nadar y moverse",
    highlight: true,
    url: "https://go-fit.es",
    tags: ["centro deportivo", "piscina", "mayores", "familias", "natación"]
  },
  {
    id: "w2v-mcfit", name: "McFit", brand: "McFit (RSG Group)",
    category: EJ, sub: "Gimnasios", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena alemana de gimnasios de bajo coste con centros en España, orientada a musculación y cardio con horarios amplios. Incluye clases virtuales y acceso a la red de centros del grupo.",
    features: ["Cuota de bajo coste", "Horarios amplios", "Clases virtuales en sala"],
    goodFor: "Personas que entrenan por libre fuerza y cardio",
    url: "https://www.mcfit.com",
    tags: ["gimnasio", "low cost", "musculación", "cardio", "fuerza"]
  },
  {
    id: "w2v-synergym", name: "Synergym", brand: "Synergym",
    category: EJ, sub: "Gimnasios", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena española de gimnasios de bajo coste con salas de fitness, clases dirigidas incluidas y centros en numerosas provincias. Permite darse de alta en línea sin matrícula en muchas promociones.",
    features: ["Clases dirigidas incluidas", "Alta en línea", "Centros en muchas provincias"],
    goodFor: "Personas que quieren clases dirigidas a precio bajo",
    url: "https://www.synergym.es",
    tags: ["gimnasio", "clases dirigidas", "low cost", "españa", "fitness"]
  },
  {
    id: "w2v-vivagym", name: "VivaGym", brand: "VivaGym",
    category: EJ, sub: "Gimnasios", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena de gimnasios con presencia en España y Portugal, cuota sin permanencia y clases dirigidas. Su app permite reservar clases y seguir rutinas de entrenamiento, adaptando la intensidad a la forma física de cada persona.",
    features: ["Sin permanencia", "Reserva de clases en app", "Centros en España y Portugal"],
    goodFor: "Personas que quieren flexibilidad sin compromisos largos",
    url: "https://vivagym.es",
    tags: ["gimnasio", "sin permanencia", "clases", "app", "fitness"]
  },
  {
    id: "w2v-dir", name: "Clubs DiR", brand: "DiR",
    category: EJ, sub: "Centros deportivos", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Cadena catalana de clubes deportivos con piscina, sala de fitness, actividades dirigidas y servicios de salud en el área de Barcelona. Ofrece programas para distintas edades y niveles, adaptando la intensidad a la forma física de cada persona.",
    features: ["Clubes con piscina", "Actividades dirigidas", "Programas por edades"],
    goodFor: "Personas en el área de Barcelona que buscan club completo",
    url: "https://www.dir.cat",
    tags: ["club deportivo", "barcelona", "piscina", "actividades dirigidas", "salud"]
  },
  {
    id: "w2v-metropolitan", name: "Club Metropolitan", brand: "Metropolitan",
    category: EJ, sub: "Gimnasios premium", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Clubes de fitness y bienestar con piscina, spa y actividades dirigidas en varias ciudades de España. Combinan entrenamiento, zonas de agua y servicios complementarios de salud, adaptando la intensidad a la forma física de cada persona.",
    features: ["Piscina y spa", "Actividades dirigidas", "Servicios de bienestar"],
    goodFor: "Personas que buscan ejercicio y zona de agua en un club",
    url: "https://www.clubmetropolitan.net",
    tags: ["club", "spa", "piscina", "fitness", "bienestar"]
  },
  {
    id: "w2v-bh-fitness", name: "Bicicletas estáticas BH Fitness", brand: "BH Fitness",
    category: EJ, sub: "Bicicletas estáticas", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante español de equipamiento de fitness para casa, con bicicletas estáticas, elípticas y cintas de correr. Algunos modelos se conectan a apps de entrenamiento por Bluetooth, adaptando la intensidad a la forma física de cada persona.",
    features: ["Bicicletas estáticas y elípticas", "Modelos conectados por Bluetooth", "Marca con servicio técnico en España"],
    goodFor: "Personas que quieren hacer cardio en casa",
    url: "https://www.bhfitness.com",
    tags: ["bicicleta estática", "elíptica", "cardio", "casa", "fitness"]
  },
  {
    id: "w2v-keiser-m3i", name: "Keiser M3i", brand: "Keiser",
    category: EJ, sub: "Bicicletas estáticas", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Bicicleta de ciclo indoor con resistencia magnética silenciosa, muy usada en gimnasios y también disponible para casa. Se conecta a apps para registrar potencia y cadencia, adaptando la intensidad a la forma física de cada persona.",
    features: ["Resistencia magnética silenciosa", "Datos de potencia y cadencia", "Calidad de uso en gimnasio"],
    goodFor: "Aficionados al ciclo indoor que entrenan en casa",
    url: "https://www.keiser.com",
    tags: ["ciclo indoor", "bicicleta", "potencia", "cardio", "casa"]
  },
  {
    id: "w2v-wahoo-kickr", name: "Rodillo Wahoo KICKR", brand: "Wahoo Fitness",
    category: EJ, sub: "Rodillos de ciclismo", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Rodillo inteligente de transmisión directa que convierte la propia bicicleta en una estática conectada. Ajusta la resistencia automáticamente y funciona con apps de entrenamiento en interior, adaptando la intensidad a la forma física de cada persona.",
    features: ["Resistencia automática", "Transmisión directa silenciosa", "Compatible con apps de ciclismo"],
    goodFor: "Ciclistas que quieren entrenar en casa con su bici",
    url: "https://www.wahoofitness.com",
    tags: ["rodillo", "ciclismo", "interior", "entrenamiento", "conectado"]
  },
  {
    id: "w2v-elite-rodillos", name: "Rodillos Elite", brand: "Elite",
    category: EJ, sub: "Rodillos de ciclismo", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante italiano de rodillos de ciclismo, desde modelos sencillos de resistencia fija hasta rodillos inteligentes conectados. Es una de las marcas más extendidas para pedalear en interior, adaptando la intensidad a la forma física de cada persona.",
    features: ["Gama de básicos a inteligentes", "Compatibles con apps", "Modelos plegables"],
    goodFor: "Ciclistas de todos los niveles que entrenan en interior",
    url: "https://www.elite-it.com",
    tags: ["rodillo", "ciclismo", "interior", "smart trainer", "bicicleta"]
  },
  {
    id: "w2v-concept2", name: "Remoergómetro Concept2 RowErg", brand: "Concept2",
    category: EJ, sub: "Remo indoor", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Máquina de remo de aire muy extendida en gimnasios y casas, con un monitor que mide ritmo, distancia y potencia. Trabaja piernas, tronco y brazos con bajo impacto en las articulaciones.",
    features: ["Monitor de rendimiento integrado", "Resistencia por aire regulable", "Bajo impacto articular"],
    goodFor: "Personas que buscan ejercicio completo y de bajo impacto",
    highlight: true,
    url: "https://www.concept2.com",
    tags: ["remo", "cardio", "bajo impacto", "cuerpo completo", "casa"]
  },
  {
    id: "w2v-bowflex-selecttech", name: "Mancuernas Bowflex SelectTech", brand: "Bowflex (Johnson Health Tech)",
    category: EJ, sub: "Mancuernas", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Mancuernas ajustables que cambian de peso girando un selector, de modo que un solo par sustituye a varios. Ocupan poco espacio y facilitan el entrenamiento de fuerza en casa, adaptando la intensidad a la forma física de cada persona.",
    features: ["Peso ajustable con selector", "Sustituye varios pares", "Ocupa poco espacio"],
    goodFor: "Personas que entrenan fuerza en casa con poco sitio",
    url: "https://www.bowflex.com",
    tags: ["mancuernas", "fuerza", "ajustables", "casa", "pesas"]
  },
  {
    id: "w2v-theraband", name: "Bandas elásticas TheraBand", brand: "TheraBand (Performance Health)",
    category: EJ, sub: "Bandas elásticas", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Bandas y tubos elásticos con resistencias codificadas por colores, muy usados en fisioterapia y ejercicio en casa. Permiten trabajar fuerza de forma progresiva y adaptada, adaptando la intensidad a la forma física de cada persona.",
    features: ["Resistencias por colores", "Bandas, tubos y lazos", "Uso en fisioterapia y casa"],
    goodFor: "Mayores y principiantes que empiezan a hacer fuerza",
    url: "https://www.theraband.com",
    tags: ["bandas elásticas", "fuerza", "fisioterapia", "mayores", "resistencia"]
  },
  {
    id: "w2v-trx", name: "Entrenamiento en suspensión TRX", brand: "TRX",
    category: EJ, sub: "Entrenamiento funcional", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Sistema de cintas para entrenar con el propio peso corporal anclado a una puerta, una barra o un árbol. La dificultad se ajusta cambiando la inclinación del cuerpo, adaptando la intensidad a la forma física de cada persona.",
    features: ["Ejercicios con peso corporal", "Anclaje en puerta o barra", "Dificultad regulable"],
    goodFor: "Personas que quieren entrenar fuerza en cualquier lugar",
    url: "https://www.trxtraining.com",
    tags: ["suspensión", "peso corporal", "funcional", "fuerza", "portátil"]
  },
  {
    id: "w2v-trigger-point", name: "Rodillos de espuma TriggerPoint", brand: "TriggerPoint (Implus)",
    category: EJ, sub: "Movilidad y recuperación", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Rodillos de espuma y pelotas para automasaje y trabajo de movilidad antes o después de entrenar. Su modelo GRID tiene una superficie con diferentes densidades, adaptando la intensidad a la forma física de cada persona.",
    features: ["Rodillos de varias densidades", "Pelotas de automasaje", "Guías de ejercicios"],
    goodFor: "Personas activas que cuidan la movilidad y la recuperación",
    url: "https://www.tptherapy.com",
    tags: ["foam roller", "automasaje", "movilidad", "recuperación", "estiramientos"]
  },
  {
    id: "w2v-technogym", name: "Equipamiento Technogym", brand: "Technogym",
    category: EJ, sub: "Equipamiento de casa", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante italiano de máquinas de fitness para gimnasios y hogares, con cintas, bicicletas y bancos conectados. Su app permite seguir entrenamientos y registrar la actividad, adaptando la intensidad a la forma física de cada persona.",
    features: ["Cintas y bicicletas conectadas", "App de entrenamiento", "Gama para casa y gimnasio"],
    goodFor: "Personas que quieren equipar un espacio de ejercicio en casa",
    url: "https://www.technogym.com",
    tags: ["máquinas", "cinta de correr", "casa", "conectado", "fitness"]
  },
  {
    id: "w2v-tonal", name: "Tonal", brand: "Tonal",
    category: EJ, sub: "Gimnasio inteligente", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Sistema de fuerza de pared con resistencia digital y pantalla que guía entrenamientos y ajusta el peso. Requiere instalación y una suscripción para las clases, adaptando la intensidad a la forma física de cada persona.",
    features: ["Resistencia digital ajustable", "Clases guiadas en pantalla", "Instalación en pared"],
    goodFor: "Personas que quieren entrenar fuerza guiada en casa",
    url: "https://www.tonal.com",
    tags: ["fuerza", "gimnasio en casa", "pantalla", "entrenador digital", "pesas"]
  },
  {
    id: "w2v-domyos", name: "Material de fitness Domyos", brand: "Decathlon",
    category: EJ, sub: "Material de fitness", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca de fitness de Decathlon con esterillas, mancuernas, bandas, bicicletas estáticas y otros accesorios a precios contenidos. Se encuentra en tiendas de toda España y en línea, adaptando la intensidad a la forma física de cada persona.",
    features: ["Accesorios a precio contenido", "Tiendas en toda España", "Material de iniciación y avanzado"],
    goodFor: "Principiantes que quieren montar un rincón de ejercicio",
    url: "https://www.decathlon.es",
    tags: ["material deportivo", "esterillas", "mancuernas", "económico", "casa"]
  },
  {
    id: "w2v-leki-nordic", name: "Bastones de marcha nórdica LEKI", brand: "LEKI",
    category: EJ, sub: "Marcha nórdica", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Bastones específicos de marcha nórdica con dragoneras que se enganchan y sueltan con facilidad. La marcha nórdica implica brazos y tronco al caminar y es una actividad popular entre personas mayores.",
    features: ["Dragoneras de enganche rápido", "Modelos fijos y regulables", "Conteras para asfalto"],
    goodFor: "Personas mayores y caminantes que buscan actividad completa",
    url: "https://www.leki.com",
    tags: ["marcha nórdica", "bastones", "caminar", "mayores", "aire libre"]
  },
  {
    id: "w2v-pilates-anytime", name: "Pilates Anytime", brand: "Pilates Anytime",
    category: EJ, sub: "Clases de pilates", type: "Plataforma web", price: "Suscripción", spanish: false,
    description: "Plataforma con miles de clases de pilates en vídeo, desde suelo hasta reformer, impartidas por instructores de distintas escuelas. Permite filtrar por nivel, duración y necesidades, adaptando la intensidad a la forma física de cada persona.",
    features: ["Miles de clases en vídeo", "Filtros por nivel y duración", "Suelo y aparatos"],
    goodFor: "Personas que quieren practicar pilates en casa",
    url: "https://www.pilatesanytime.com",
    tags: ["pilates", "clases en vídeo", "core", "flexibilidad", "casa"]
  },
  {
    id: "w2v-glo", name: "Glo", brand: "Glo",
    category: EJ, sub: "Yoga y pilates", type: "App", price: "Suscripción", spanish: false,
    description: "App de clases de yoga, pilates y meditación con profesores reconocidos y programas por objetivos. Las clases se pueden descargar y filtrar por estilo, nivel y duración, adaptando la intensidad a la forma física de cada persona.",
    features: ["Yoga, pilates y meditación", "Programas por objetivos", "Clases descargables"],
    goodFor: "Personas que practican yoga o pilates de forma regular",
    url: "https://www.glo.com",
    tags: ["yoga", "pilates", "app", "clases", "flexibilidad"]
  },
  {
    id: "w2v-myswimpro", name: "MySwimPro", brand: "MySwimPro",
    category: EJ, sub: "Natación", type: "App", price: "Freemium", spanish: false,
    description: "App de entrenamiento de natación con planes personalizados, técnicas en vídeo y registro de sesiones. Se sincroniza con relojes deportivos para analizar largos y ritmos, adaptando la intensidad a la forma física de cada persona.",
    features: ["Planes de natación personalizados", "Vídeos de técnica", "Sincroniza con relojes"],
    goodFor: "Nadadores que quieren estructurar sus entrenamientos",
    url: "https://myswimpro.com",
    tags: ["natación", "piscina", "planes", "técnica", "app"]
  },
  {
    id: "w2v-form-swim", name: "Gafas FORM Smart Swim", brand: "FORM",
    category: EJ, sub: "Natación", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Gafas de natación con una pequeña pantalla que muestra tiempo, distancia y ritmo mientras se nada. Funcionan con una app y ofrecen entrenamientos guiados con suscripción opcional, adaptando la intensidad a la forma física de cada persona.",
    features: ["Datos en pantalla al nadar", "App con historial", "Entrenamientos guiados opcionales"],
    goodFor: "Nadadores que quieren ver sus datos sin parar",
    url: "https://www.formswim.com",
    tags: ["natación", "gafas inteligentes", "datos", "piscina", "wearable"]
  },

  // ── Meditación y bienestar mental ──
  {
    id: "w2v-nirakara", name: "Nirakara", brand: "Nirakara",
    category: ME, sub: "Escuelas de mindfulness", type: "Curso", price: "Pago único", spanish: true,
    description: "Instituto español de mindfulness que ofrece cursos, programas como MBSR y formación de instructores, presenciales y en línea. Combina práctica de meditación con contenidos de psicología contemplativa, siempre a un ritmo adaptado a la experiencia de cada persona.",
    features: ["Cursos MBSR y programas propios", "Formato presencial y en línea", "Formación de instructores"],
    goodFor: "Adultos que quieren aprender mindfulness con guía",
    highlight: true,
    url: "https://www.nirakara.org",
    tags: ["mindfulness", "mbsr", "cursos", "meditación", "españa"]
  },
  {
    id: "w2v-esmindfulness", name: "esMindfulness", brand: "esMindfulness",
    category: ME, sub: "Escuelas de mindfulness", type: "Curso", price: "Pago único", spanish: true,
    description: "Escuela española de mindfulness con cursos de ocho semanas, talleres y retiros, presenciales y en línea. Sus programas siguen formatos basados en MBSR y adaptaciones para el día a día.",
    features: ["Cursos de ocho semanas", "Talleres y retiros", "Opción en línea"],
    goodFor: "Personas que buscan un programa estructurado de meditación",
    url: "https://www.esmindfulness.com",
    tags: ["mindfulness", "cursos", "retiros", "meditación", "estrés"]
  },
  {
    id: "w2v-o-sel-ling", name: "Retiros en O Sel Ling", brand: "Centro de Retiros O Sel Ling",
    category: ME, sub: "Retiros de meditación", type: "Servicio", price: "Pago único", spanish: true,
    description: "Centro de retiros budista en la Alpujarra granadina que organiza cursos y retiros de meditación abiertos a principiantes. Ofrece alojamiento en un entorno de montaña y programas de varios días.",
    features: ["Retiros de varios días", "Cursos para principiantes", "Alojamiento en la montaña"],
    goodFor: "Adultos que quieren vivir un retiro de silencio",
    url: "https://www.oseling.com",
    tags: ["retiro", "meditación", "budismo", "alpujarra", "silencio"]
  },
  {
    id: "w2v-dhamma-neru", name: "Retiros Vipassana Dhamma Neru", brand: "Dhamma Neru",
    category: ME, sub: "Retiros de meditación", type: "Servicio", price: "Gratis", spanish: true,
    description: "Centro de meditación Vipassana en Cataluña que imparte cursos residenciales de diez días en la tradición de S. N. Goenka. Los cursos se financian con donaciones de quienes ya los han hecho.",
    features: ["Cursos residenciales de diez días", "Financiado con donaciones", "Práctica en silencio"],
    goodFor: "Adultos dispuestos a un retiro largo y exigente",
    evidence: "Los retiros intensivos no están indicados para todo el mundo; conviene informar de cualquier problema de salud mental antes de inscribirse.",
    url: "https://neru.dhamma.org",
    tags: ["vipassana", "retiro", "silencio", "donativo", "meditación"]
  },
  {
    id: "w2v-casa-del-tibet", name: "Casa del Tíbet de Barcelona", brand: "Fundació Casa del Tíbet",
    category: ME, sub: "Centros de meditación", type: "Servicio", price: "Pago único", spanish: true,
    description: "Fundación cultural en Barcelona dedicada a la cultura tibetana que organiza clases de meditación, conferencias y cursos. Sus actividades están abiertas al público general, siempre a un ritmo adaptado a la experiencia de cada persona.",
    features: ["Clases de meditación", "Conferencias y cursos", "Actividades abiertas al público"],
    goodFor: "Personas en Barcelona interesadas en meditación y cultura tibetana",
    url: "https://www.casadeltibet.cat",
    tags: ["meditación", "barcelona", "budismo tibetano", "cursos", "cultura"]
  },
  {
    id: "w2v-luz-serena", name: "Templo Zen Luz Serena", brand: "Comunidad Budista Soto Zen",
    category: ME, sub: "Centros de meditación", type: "Servicio", price: "Pago único", spanish: true,
    description: "Monasterio zen en la provincia de Valencia que organiza retiros y jornadas de meditación zazen abiertos a laicos. Es uno de los centros de práctica zen con más trayectoria en España.",
    features: ["Retiros de meditación zazen", "Jornadas abiertas a laicos", "Estancias en el monasterio"],
    goodFor: "Personas interesadas en la práctica zen tradicional",
    url: "https://www.luzserena.net",
    tags: ["zen", "zazen", "retiro", "valencia", "monasterio"]
  },
  {
    id: "w2v-hugger-mugger", name: "Cojines de meditación Hugger Mugger", brand: "Hugger Mugger",
    category: ME, sub: "Cojines de meditación", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Marca estadounidense de accesorios de yoga y meditación con zafus, zabutones y bancos de meditación. Están pensados para sentarse con la espalda erguida durante más tiempo sin incomodidad, siempre a un ritmo adaptado a la experiencia de cada persona.",
    features: ["Zafus y zabutones", "Bancos de meditación", "Rellenos firmes y duraderos"],
    goodFor: "Practicantes que meditan sentados con regularidad",
    url: "https://www.huggermugger.com",
    tags: ["zafu", "cojín de meditación", "postura", "accesorios", "yoga"]
  },
  {
    id: "w2v-manduka", name: "Esterillas y accesorios Manduka", brand: "Manduka",
    category: ME, sub: "Accesorios de yoga", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Fabricante de esterillas de yoga duraderas, bloques y cojines para práctica de yoga y meditación. Su esterilla PRO es una de las más conocidas por su densidad y estabilidad, siempre a un ritmo adaptado a la experiencia de cada persona.",
    features: ["Esterillas densas y estables", "Bloques y cojines", "Materiales duraderos"],
    goodFor: "Personas que practican yoga y meditación en casa",
    url: "https://www.manduka.com",
    tags: ["esterilla", "yoga", "meditación", "bloques", "accesorios"]
  },
  {
    id: "w2v-zen-kannon", name: "Dojo Zen Kannon", brand: "Comunidad Zen Kannon",
    category: ME, sub: "Centros de meditación", type: "Servicio", price: "Pago único", spanish: true,
    description: "Dojo de meditación zen en Barcelona que ofrece sesiones de zazen, iniciaciones para principiantes y retiros de fin de semana. Su práctica sigue la tradición soto zen, con horarios regulares abiertos a cualquier persona interesada.",
    features: ["Sesiones regulares de zazen", "Iniciación para principiantes", "Retiros de fin de semana"],
    goodFor: "Personas en Barcelona que quieren practicar zen en grupo",
    url: "https://www.zenkannon.org",
    tags: ["zen", "zazen", "barcelona", "meditación", "dojo"]
  },
  {
    id: "w2v-sivananda-madrid", name: "Centro Sivananda de Yoga Vedanta", brand: "Sivananda Yoga Vedanta Centres",
    category: ME, sub: "Escuelas de yoga", type: "Curso", price: "Pago único", spanish: true,
    description: "Red internacional de centros de yoga con sede en Madrid que imparte clases, cursos de meditación y talleres de respiración. Sus programas combinan posturas, relajación y meditación, con grupos para principiantes y niveles más avanzados.",
    features: ["Clases de yoga y meditación", "Cursos para principiantes", "Talleres de respiración y relajación"],
    goodFor: "Adultos que quieren combinar yoga y meditación con guía",
    url: "https://sivananda.eu",
    tags: ["yoga", "meditación", "respiración", "madrid", "relajación"]
  },
  {
    id: "w2v-lotuscrafts", name: "Cojines de meditación Lotuscrafts", brand: "Lotuscrafts",
    category: ME, sub: "Cojines de meditación", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca alemana de cojines de meditación, zafus y esterillas de algodón orgánico con relleno de cáscara de trigo sarraceno. Se venden en Europa por internet y permiten ajustar la altura del asiento retirando o añadiendo relleno.",
    features: ["Zafus con relleno ajustable", "Fundas de algodón orgánico", "Zabutones y esterillas a juego"],
    goodFor: "Personas que empiezan a meditar sentadas en el suelo",
    url: "https://www.lotuscrafts.com",
    tags: ["zafu", "cojín de meditación", "algodón orgánico", "postura", "meditación"]
  },
  {
    id: "w2v-mr-wonderful-diarios", name: "Diarios y libretas Mr. Wonderful", brand: "Mr. Wonderful",
    category: ME, sub: "Diarios guiados", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca española de papelería con agendas, libretas y diarios con mensajes positivos y propuestas para escribir sobre el día a día. Algunos formatos incluyen preguntas o espacios para anotar logros, planes y momentos de gratitud.",
    features: ["Agendas y libretas ilustradas", "Diarios con propuestas de escritura", "Venta en tiendas y en línea"],
    goodFor: "Personas que quieren empezar a escribir un diario personal",
    evidence: "Escribir un diario puede ayudar a ordenar ideas, pero sus efectos sobre el bienestar varían de una persona a otra.",
    url: "https://www.mrwonderfulshop.es",
    tags: ["diario", "agenda", "escritura", "gratitud", "papelería"]
  },

  // ── Sueño y descanso ──
  {
    id: "w2v-hypnia", name: "Colchones Hypnia", brand: "Hypnia",
    category: SU, sub: "Colchones", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca española de colchones y almohadas que vende en línea con periodo de prueba en casa. Ofrece colchones de distintas firmezas y materiales para diferentes posturas de sueño, como parte de una rutina de descanso regular y cuidada.",
    features: ["Periodo de prueba en casa", "Varias firmezas", "Venta en línea con envío"],
    goodFor: "Personas que buscan cambiar de colchón sin ir a tienda",
    highlight: true,
    url: "https://www.hypnia.es",
    tags: ["colchón", "almohada", "descanso", "prueba en casa", "españa"]
  },
  {
    id: "w2v-maxcolchon", name: "Maxcolchon", brand: "Maxcolchon",
    category: SU, sub: "Colchones", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Fabricante español de colchones, almohadas y bases que vende directamente por internet. Su catálogo cubre distintas firmezas y tecnologías, con opciones de prueba y devolución, como parte de una rutina de descanso regular y cuidada.",
    features: ["Fabricación propia en España", "Colchones, almohadas y bases", "Venta directa en línea"],
    goodFor: "Personas que comparan colchones por precio y firmeza",
    url: "https://www.maxcolchon.com",
    tags: ["colchón", "descanso", "almohada", "fabricante", "online"]
  },
  {
    id: "w2v-ostrichpillow", name: "Ostrichpillow", brand: "Ostrichpillow",
    category: SU, sub: "Siestas y viaje", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Almohadas y antifaces de diseño español para descansar en viajes, en el escritorio o en casa. Su gama incluye almohadas de viaje, antifaces envolventes y almohadas de cama, como parte de una rutina de descanso regular y cuidada.",
    features: ["Almohadas de viaje", "Antifaces envolventes", "Diseño de origen español"],
    goodFor: "Personas que viajan a menudo o echan siestas cortas",
    url: "https://www.ostrichpillow.com",
    tags: ["siesta", "viaje", "antifaz", "almohada", "descanso"]
  },
  {
    id: "w2v-quies", name: "Tapones Quies", brand: "Quies",
    category: SU, sub: "Tapones para dormir", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Marca francesa de tapones para los oídos de cera, espuma y silicona, presente en farmacias españolas. Ayudan a reducir el ruido ambiental al dormir o descansar, como parte de una rutina de descanso regular y cuidada.",
    features: ["Cera, espuma y silicona", "Venta en farmacias", "Varios tamaños"],
    goodFor: "Personas que duermen con ruido o ronquidos cerca",
    url: "https://www.quies.fr",
    tags: ["tapones", "ruido", "dormir", "farmacia", "oídos"]
  },
  {
    id: "w2v-baloo", name: "Mantas con peso Baloo", brand: "Baloo Living",
    category: SU, sub: "Mantas con peso", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Mantas con peso de algodón y cuentas de vidrio cosidas en cuadros para repartir el peso. Están pensadas para quienes encuentran más cómodo dormir con una ligera presión, como parte de una rutina de descanso regular y cuidada.",
    features: ["Algodón y cuentas de vidrio", "Peso repartido en cuadros", "Varios pesos disponibles"],
    goodFor: "Adultos que prefieren dormir con presión ligera",
    evidence: "La evidencia sobre los efectos de las mantas con peso en el sueño es limitada y procede de estudios pequeños.",
    url: "https://balooliving.com",
    tags: ["manta con peso", "dormir", "descanso", "algodón", "presión"]
  },
  {
    id: "w2v-ikea-descanso", name: "Colchones y almohadas IKEA", brand: "IKEA",
    category: SU, sub: "Colchones", type: "Accesorio", price: "Pago único", spanish: true,
    description: "IKEA vende colchones, almohadas, edredones y ropa de cama en tiendas de toda España y en línea, con varias firmezas y alturas. Ofrece un periodo de prueba para algunos colchones y guías para elegir según la postura al dormir.",
    features: ["Colchones de varias firmezas", "Almohadas por postura de sueño", "Periodo de prueba en colchones"],
    goodFor: "Personas que renuevan el dormitorio con presupuesto ajustado",
    url: "https://www.ikea.com/es",
    tags: ["colchón", "almohada", "dormitorio", "descanso", "económico"]
  },
  {
    id: "w2v-rain-rain", name: "Rain Rain Sleep Sounds", brand: "Rain Rain",
    category: SU, sub: "Sonidos para dormir", type: "App", price: "Freemium", spanish: false,
    description: "App con cientos de sonidos de lluvia, naturaleza y ruido blanco que se pueden mezclar y programar con temporizador. Funciona sin conexión y está pensada para tapar ruidos de fondo al dormir o concentrarse.",
    features: ["Cientos de sonidos de ambiente", "Mezclas y temporizador", "Funciona sin conexión"],
    goodFor: "Personas que duermen mejor con un sonido de fondo",
    url: "https://rainrainapp.com",
    tags: ["sonidos para dormir", "ruido blanco", "lluvia", "app", "relajación"]
  },
  {
    id: "w2v-alpine-sleepsoft", name: "Tapones Alpine SleepSoft", brand: "Alpine Hearing Protection",
    category: SU, sub: "Tapones para dormir", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Tapones reutilizables para dormir con filtro que reduce el ruido sin aislar por completo, de modo que se puede oír una alarma. Son de un material blando pensado para dormir de lado con más comodidad.",
    features: ["Reutilizables con filtro", "Material blando para dormir de lado", "Permiten oír alarmas"],
    goodFor: "Personas que duermen con ronquidos o ruido de calle",
    url: "https://www.alpinehearingprotection.com",
    tags: ["tapones", "dormir", "ruido", "ronquidos", "reutilizables"]
  }
];
