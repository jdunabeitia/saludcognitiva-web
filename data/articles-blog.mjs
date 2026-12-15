// Resúmenes de publicaciones del blog de CogniFit (socio destacado), elegidas por la redacción de saludcognitiva.es.
// Material de partida: data/fuentes/blog-cognifit.json (lo guarda cada día scripts/blog-cognifit.mjs).
// Cada entrada resume con palabras propias y enlaza al artículo completo del blog.
const blog = url => ({ name: "Blog de CogniFit", url });
export default [
  {
    slug: "anhedonia-cuando-ya-no-disfrutas",
    title: "Anhedonia: cuando lo que antes te gustaba deja de producir placer",
    category: "Salud mental y emociones",
    source: blog("https://blog.cognifit.com/es/anhedonia/"),
    summary: "La anhedonia es la pérdida de la capacidad de disfrutar de cosas que antes resultaban placenteras, como la música, la comida o la compañía. El blog de CogniFit explica que tiene que ver con el sistema de recompensa del cerebro y la dopamina, que no es lo mismo que la apatía o el cansancio y que puede afectar a la motivación y a otras funciones cognitivas. Si se mantiene en el tiempo, conviene consultarlo con un profesional.",
    keyPoints: [
      "La anhedonia afecta al sistema de recompensa y a la motivación, no es simple pereza",
      "Se diferencia de la apatía y del cansancio habitual",
      "Si dura semanas o se acompaña de tristeza, es importante pedir ayuda profesional"
    ],
    keywords: ["anhedonia", "placer", "motivación", "dopamina", "sistema de recompensa", "depresión", "bienestar emocional"],
    audience: "Público general"
  },
  {
    slug: "corazon-sano-cerebro-sano-estudio-us-pointer",
    title: "Corazón sano, cerebro sano: lo que apunta el estudio U.S. POINTER",
    category: "Prevención y estilo de vida",
    source: blog("https://blog.cognifit.com/es/salud-cardiovascular-salud-cerebral/"),
    summary: "El estudio U.S. POINTER puso en marcha un programa estructurado de hábitos saludables en personas mayores con riesgo de deterioro cognitivo. El blog de CogniFit resume que la mayoría de los indicadores de salud cardiovascular y metabólica mejoraron más con el programa, y que una mejor salud física se asoció con un mayor rendimiento cognitivo. Refuerza la idea de que cuidar el corazón también es cuidar el cerebro.",
    keyPoints: [
      "El programa combinaba ejercicio, alimentación, estimulación mental, vida social y control de la salud",
      "Ocho de diez indicadores de salud mejoraron más con el programa estructurado",
      "Mejor salud cardiovascular y metabólica se asoció con mejor rendimiento cognitivo"
    ],
    keywords: ["salud cardiovascular", "prevención", "U.S. POINTER", "hábitos saludables", "envejecimiento", "deterioro cognitivo", "estudio"],
    audience: "Público general"
  },
  {
    slug: "inercia-del-sueno-pensar-al-despertar",
    title: "Inercia del sueño: por qué cuesta pensar con claridad nada más despertar",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/inercia-del-sueno/"),
    summary: "La inercia del sueño es esa niebla mental de los primeros minutos tras despertar, y forma parte del despertar normal aunque se haya dormido bien. El blog de CogniFit explica que puede durar desde unos minutos hasta más de media hora, que es más intensa tras una siesta larga y que afecta a la atención, la memoria y las decisiones. Recomienda darse un margen antes de tareas exigentes, buscar luz natural y moverse un poco.",
    keyPoints: [
      "Es normal sentir torpeza mental al despertar, incluso tras dormir bien",
      "Las siestas largas pueden aumentarla; mejor siestas cortas",
      "Luz, movimiento y un pequeño margen antes de reuniones o decisiones ayudan a despejarse"
    ],
    keywords: ["inercia del sueño", "despertar", "siesta", "niebla mental", "atención", "sueño", "teletrabajo"],
    audience: "Público general"
  },
  {
    slug: "leer-por-placer-protege-el-cerebro",
    title: "Leer por placer podría ayudar a proteger el cerebro",
    category: "Envejecimiento saludable",
    source: blog("https://blog.cognifit.com/es/lectura-por-placer-salud-cerebral/"),
    summary: "Una revisión de investigadoras de Cambridge relaciona la lectura por placer con mejor memoria, atención y bienestar emocional. El blog de CogniFit recoge que las actividades que estimulan la mente se han asociado con un menor riesgo de alzhéimer y que leer de forma habitual se relaciona con un deterioro cognitivo más lento. En la infancia, leer se asocia con mejor desarrollo de la memoria y la atención.",
    keyPoints: [
      "La lectura habitual se asocia con un deterioro cognitivo más lento",
      "Las actividades que estimulan la mente se relacionan con menor riesgo de alzhéimer",
      "Fomentar la lectura en la infancia favorece la memoria y la atención"
    ],
    keywords: ["lectura", "leer", "reserva cognitiva", "alzhéimer", "envejecimiento", "infancia", "Cambridge"],
    audience: "Público general"
  },
  {
    slug: "contaminacion-aire-interior-memoria-atencion",
    title: "El aire contaminado en interiores puede empeorar la memoria y la atención",
    category: "Prevención y estilo de vida",
    source: blog("https://blog.cognifit.com/es/contaminacion-aire-interior-memoria-atencion-estudio/"),
    summary: "En un experimento con adultos sanos en condiciones controladas, quienes respiraban aire con más partículas finas obtuvieron peores resultados en varias pruebas de memoria y atención. El blog de CogniFit explica que los investigadores midieron el rendimiento con una batería de evaluación cognitiva y que otras capacidades, como la coordinación o el razonamiento, no mostraron diferencias. Ventilar y reducir fuentes de humo en casa es una medida sencilla.",
    keyPoints: [
      "Más partículas finas en el aire se asociaron con peor memoria y atención",
      "No todas las capacidades cognitivas se vieron afectadas por igual",
      "Ventilar y evitar el humo en interiores ayuda a cuidar el aire que respiramos"
    ],
    keywords: ["contaminación", "aire interior", "partículas finas", "memoria", "atención", "estudio", "ventilación"],
    audience: "Público general"
  },
  {
    slug: "por-que-nos-duele-tanto-la-critica",
    title: "Por qué una sola crítica puede arruinarte el día",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/un-solo-comentario-te-ha-arruinado-el-dia-por-que-nos-duele-tanto-la-critica/"),
    summary: "Un comentario aparentemente pequeño puede quitar la concentración y hacer que demos vueltas a una conversación durante horas. El blog de CogniFit lo relaciona con la sensibilidad al rechazo social, que activa en el cerebro mecanismos parecidos a los de una amenaza, y no con falta de fortaleza. Propone calmar primero el cuerpo, separar hechos de interpretaciones y buscar otras explicaciones posibles.",
    keyPoints: [
      "La sensibilidad al rechazo tiene una base biológica, no es debilidad",
      "Separar lo que ocurrió de lo que interpretamos reduce el malestar",
      "Recuperar la calma física ayuda a cortar el círculo de pensamientos negativos"
    ],
    keywords: ["crítica", "rechazo social", "rumiación", "autoestima", "emociones", "estrés", "flexibilidad cognitiva"],
    audience: "Público general"
  },
  {
    slug: "ceguera-del-tiempo-como-gestionarla",
    title: "Ceguera del tiempo: cuando cinco minutos se convierten en una hora",
    category: "Infancia, TDAH y aprendizaje",
    source: blog("https://blog.cognifit.com/es/ceguera-del-tiempo-por-que-cinco-minutos-se-convierten-en-una-hora-y-como-controlar-su-paso/"),
    summary: "La ceguera del tiempo describe la dificultad para percibir cuánto tiempo pasa y calcular cuánto llevará una tarea. El blog de CogniFit explica cómo estima el cerebro el tiempo sin reloj, por qué el hiperfoco hace que los minutos desaparezcan y por qué es más frecuente en personas con TDAH. Propone hacer el tiempo visible con relojes analógicos, temporizadores y referencias concretas.",
    keyPoints: [
      "Calcular el paso del tiempo depende de funciones ejecutivas y de la atención",
      "Es más frecuente en personas con TDAH y durante momentos de hiperfoco",
      "Temporizadores visibles y relojes analógicos ayudan a gestionar el tiempo"
    ],
    keywords: ["ceguera del tiempo", "gestión del tiempo", "TDAH", "funciones ejecutivas", "hiperfoco", "puntualidad", "atención"],
    audience: "Público general"
  },
  {
    slug: "ruido-blanco-rosa-marron-concentracion-sueno",
    title: "Ruido blanco, rosa o marrón: ¿ayudan a concentrarse y a dormir?",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/ruido-blanco-rosa-o-marron-cual-elegir-para-concentrarse-dormir-o-relajarse-y-cuando-optar-por-el-silencio/"),
    summary: "Muchas personas usan ruido blanco, rosa o marrón para concentrarse, relajarse o dormir. El blog de CogniFit explica en qué se diferencian, que su efecto principal es tapar ruidos que distraen y que la evidencia sobre sus beneficios es variable según la persona y la tarea. Recomienda volúmenes bajos y recuerda que, para tareas que exigen mucha atención o memoria, a veces el silencio es la mejor opción.",
    keyPoints: [
      "Su principal efecto es enmascarar ruidos que interrumpen la atención o el sueño",
      "La evidencia es desigual: lo que ayuda a unos no ayuda a otros",
      "Mejor a volumen bajo; para tareas muy exigentes, el silencio puede funcionar mejor"
    ],
    keywords: ["ruido blanco", "ruido rosa", "ruido marrón", "concentración", "sueño", "relajación", "silencio"],
    audience: "Público general"
  },
  {
    slug: "afantasia-estudiar-sin-imagenes-mentales",
    title: "Afantasía: cómo estudiar si no puedes imaginar imágenes",
    category: "Memoria y aprendizaje",
    source: blog("https://blog.cognifit.com/es/afantasia-no-puedes-visualizar-una-manzana-8-formas-de-estudiar-sin-imagenes-mentales/"),
    summary: "Algunas personas no pueden formar imágenes mentales a voluntad, un fenómeno llamado afantasía. El blog de CogniFit explica que la memoria no depende solo de visualizar y que quienes tienen afantasía aprenden bien apoyándose en palabras, conceptos y relaciones. Propone técnicas como los mapas de ideas en papel, explicar en voz alta lo aprendido o las preguntas de recuperación.",
    keyPoints: [
      "La afantasía es la incapacidad de crear imágenes mentales voluntarias",
      "Se puede recordar y aprender muy bien sin visualizar",
      "Mapas de ideas, explicar en voz alta y practicar el recuerdo funcionan sin imágenes"
    ],
    keywords: ["afantasía", "imágenes mentales", "estudiar", "memoria", "aprendizaje", "técnicas de estudio"],
    audience: "Público general"
  },
  {
    slug: "sobrecarga-sensorial-como-calmar-el-cerebro",
    title: "Sobrecarga sensorial: qué hacer cuando todo resulta demasiado",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/sobrecarga-sensorial-como-calmar-el-cerebro-cuando-todo-parece-demasiado-ruidoso-e-intenso/"),
    summary: "La sobrecarga sensorial aparece cuando el cerebro recibe más estímulos de los que puede procesar: luces, ruidos, multitudes o notificaciones. El blog de CogniFit explica que puede afectar a cualquiera, aunque es más frecuente en personas con autismo, TDAH, ansiedad o migraña. Propone salir del estímulo, respirar despacio y reducir la carga sensorial del día a día para prevenir nuevas crisis.",
    keyPoints: [
      "Ocurre cuando los estímulos superan la capacidad de procesarlos",
      "Es más frecuente con autismo, TDAH, ansiedad o migraña",
      "Alejarse del estímulo y respirar despacio ayuda en el momento"
    ],
    keywords: ["sobrecarga sensorial", "estímulos", "ansiedad", "autismo", "TDAH", "ruido", "estrés"],
    audience: "Público general"
  },
  {
    slug: "procrastinacion-a-la-hora-de-dormir",
    title: "Quedarse despierto hasta tarde: cómo romper la procrastinación del sueño",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/quedarse-despierto-hasta-tarde-como-romper-el-ciclo-de-la-procrastinacion-a-la-hora-de-dormir/"),
    summary: "Retrasar la hora de dormir mirando el móvil, aun estando agotado, es una forma de buscar tiempo propio cuando el día no lo ha dejado. El blog de CogniFit explica que el cerebro cansado prioriza la recompensa inmediata frente al descanso de mañana, y que el día siguiente empeora el problema. Propone abordar la falta de tiempo libre durante el día y crear un ritual de cierre sin convertir el sueño en otra obligación.",
    keyPoints: [
      "Se retrasa el sueño para recuperar tiempo personal que no hubo durante el día",
      "El cerebro cansado elige la recompensa inmediata",
      "Reservar tiempo propio durante el día y un ritual de cierre ayudan a acostarse antes"
    ],
    keywords: ["procrastinación", "sueño", "móvil", "pantallas", "insomnio", "descanso", "hábitos"],
    audience: "Público general"
  },
  {
    slug: "dia-mundial-alzheimer-investigacion-cognitiva",
    title: "Alzhéimer: por qué medir antes y mejor los cambios cognitivos",
    category: "Alzheimer y demencias",
    source: blog("https://blog.cognifit.com/es/dia-mundial-del-alzheimer-2026-por-que-una-mejor-investigacion-cognitiva-es-mas-importante-que-nunca/"),
    summary: "Con motivo del Día Mundial del Alzhéimer, el blog de CogniFit repasa las prioridades actuales de la investigación: conocer los factores de riesgo, favorecer un diagnóstico a tiempo y medir con precisión los cambios cognitivos. Destaca el papel creciente de los ensayos clínicos y de las herramientas cognitivas digitales, y que la investigación es cada vez más multidisciplinar.",
    keyPoints: [
      "Detectar antes los cambios cognitivos permite actuar antes",
      "Las herramientas digitales se usan ya en investigación y ensayos clínicos",
      "La investigación del alzhéimer combina neurología, psicología, genética y tecnología"
    ],
    keywords: ["alzhéimer", "día mundial", "investigación", "diagnóstico precoz", "ensayos clínicos", "evaluación cognitiva", "demencia"],
    audience: "Público general"
  },
  {
    slug: "micropausas-para-recargar-el-cerebro",
    title: "Diez micropausas de un minuto para recargar el cerebro",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/trucos-de-microdescanso-10-micropausas-para-recargar-el-cerebro/"),
    summary: "Pausas muy breves entre tareas pueden frenar la fatiga mental acumulada y ayudar a recuperar la concentración. El blog de CogniFit propone diez micropausas de 30 a 90 segundos, como un suspiro lento, mojarse la cara con agua fresca, mirar a lo lejos o relajar la mandíbula. La idea es intercalarlas a lo largo de la jornada en lugar de esperar a estar agotado.",
    keyPoints: [
      "Pausas de menos de dos minutos ayudan a frenar la fatiga mental",
      "Respirar despacio, mirar a lo lejos o relajar la mandíbula son micropausas sencillas",
      "Funcionan mejor repartidas a lo largo del día que todas al final"
    ],
    keywords: ["micropausas", "descanso", "fatiga mental", "concentración", "estrés", "trabajo", "respiración"],
    audience: "Público general"
  },
  {
    slug: "respiracion-lenta-memoria-de-trabajo-estres",
    title: "Respirar despacio podría proteger la memoria de trabajo bajo estrés",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/puede-la-respiracion-lenta-mantener-el-cerebro-concentrado-bajo-estres-un-estudio-analiza-la-memoria-de-trabajo/"),
    summary: "Un estudio comparó distintos ritmos de respiración mientras se realizaban tareas de memoria de trabajo con distracciones emocionales. El blog de CogniFit resume que la respiración lenta y profunda se asoció con más precisión y respuestas más rápidas, mientras que la respiración rápida aceleró las respuestas sin mejorar los aciertos. Es un resultado preliminar, pero apoya la respiración pausada como recurso sencillo ante el estrés.",
    keyPoints: [
      "Las distracciones emocionales negativas empeoraron la memoria de trabajo",
      "Respirar lento y profundo se asoció con más aciertos y rapidez",
      "Es un recurso sencillo, aunque los resultados necesitan confirmarse"
    ],
    keywords: ["respiración", "memoria de trabajo", "estrés", "distracción", "concentración", "estudio"],
    audience: "Público general"
  },
  {
    slug: "aprender-mas-rapido-a-cualquier-edad",
    title: "Aprender más rápido a cualquier edad: cuatro claves de la neurociencia",
    category: "Memoria y aprendizaje",
    source: blog("https://blog.cognifit.com/es/como-aprender-mas-rapido-a-cualquier-edad-4-claves-neurocognitivas-y-tecnicas-avanzadas/"),
    summary: "Los adultos pueden seguir aprendiendo toda la vida y cuentan con ventajas como la experiencia y las estrategias deliberadas. El blog de CogniFit propone cuatro claves basadas en la ciencia del aprendizaje: empezar con un reto en vez de con la teoría, practicar el recuerdo activo en lugar de releer, repartir la práctica en el tiempo y proteger la atención de distracciones y presiones.",
    keyPoints: [
      "Intentar resolver antes de estudiar la teoría refuerza el aprendizaje",
      "Recordar de memoria funciona mejor que releer",
      "Repartir la práctica en varios días ayuda a fijar lo aprendido"
    ],
    keywords: ["aprendizaje", "adultos", "memoria", "práctica espaciada", "recuperación activa", "estudiar", "envejecimiento"],
    audience: "Público general"
  },
  {
    slug: "descarga-cognitiva-desconectar-del-trabajo",
    title: "Descarga cognitiva: cómo dejar el trabajo fuera de la cama",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/descarga-cognitiva-9-practicas-originales-para-desconectar-del-trabajo-antes-de-dormir/"),
    summary: "Seguir dando vueltas a temas de trabajo por la noche dificulta el descanso. El blog de CogniFit explica la descarga cognitiva: sacar de la cabeza lo pendiente para que el cerebro deje de vigilarlo. Propone anotar las tareas abiertas con el siguiente paso concreto, crear un pequeño ritual de cierre de la jornada y cambiar el entorno o la actividad para marcar el final del día.",
    keyPoints: [
      "Anotar lo pendiente con su siguiente paso libera memoria de trabajo",
      "Un ritual de cierre ayuda al cerebro a dar por terminada la jornada",
      "Cambiar de espacio o de actividad marca la frontera entre trabajo y descanso"
    ],
    keywords: ["descarga cognitiva", "desconexión", "trabajo", "sueño", "rumiación", "estrés", "hábitos"],
    audience: "Público general"
  },
  {
    slug: "naturaleza-resiliencia-cognitiva",
    title: "¿Puede la naturaleza preparar al cerebro para el estrés?",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/nueva-revision-cientifica-puede-la-naturaleza-reforzar-la-resiliencia-cognitiva-antes-del-estres/"),
    summary: "Se sabe que los entornos naturales ayudan a recuperarse de la fatiga mental, pero una nueva revisión plantea si el contacto con la naturaleza antes del estrés podría reforzar el funcionamiento cognitivo. El blog de CogniFit resume que la investigación sobre este efecto preventivo todavía es escasa, aunque los pocos experimentos disponibles mostraron resultados positivos.",
    keyPoints: [
      "La naturaleza ayuda a recuperar la atención tras el cansancio mental",
      "Podría además preparar al cerebro antes del estrés, aunque hay poca investigación",
      "Pasear por zonas verdes es una forma sencilla de cuidar la atención"
    ],
    keywords: ["naturaleza", "resiliencia", "estrés", "atención", "zonas verdes", "revisión científica"],
    audience: "Público general"
  },
  {
    slug: "quedarse-en-blanco-al-hablar-fluidez-verbal",
    title: "Quedarse en blanco al hablar: cómo ganar fluidez en reuniones",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/te-quedas-en-blanco-en-las-reuniones-como-dejar-de-trabarte-al-hablar-y-expresarte-con-claridad/"),
    summary: "Saber lo que se quiere decir y trabarse con palabras sencillas es frecuente bajo presión. El blog de CogniFit explica los procesos cognitivos que intervienen al hablar, por qué usamos muletillas como «eh» o «esto», y propone estrategias como sustituir las muletillas por una pausa intencionada o practicar la búsqueda de palabras por categorías.",
    keyPoints: [
      "Hablar exige planificar, buscar palabras y vigilar lo que se dice a la vez",
      "La presión reduce los recursos disponibles y favorece los bloqueos",
      "Una pausa breve funciona mejor que una muletilla"
    ],
    keywords: ["fluidez verbal", "hablar en público", "muletillas", "bloqueo", "comunicación", "lenguaje", "estrés"],
    audience: "Público general"
  },
  {
    slug: "ansiedad-nocturna-por-que-empeora-por-la-noche",
    title: "Por qué la ansiedad empeora por la noche y cómo calmarla",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/la-mente-nocturna-por-que-la-ansiedad-empeora-por-la-noche-y-como-calmarla/"),
    summary: "En el silencio de la noche la mente tiende a repasar conversaciones o imaginar escenarios negativos. El blog de CogniFit lo explica por el relevo entre las hormonas del día y de la noche, por la actividad de la red cerebral que se activa cuando no hacemos nada y por el cansancio de las áreas que regulan las emociones. Propone técnicas para cortar ese bucle y recuperar el descanso.",
    keyPoints: [
      "Por la noche hay menos distracciones y más espacio para la preocupación",
      "El cansancio reduce la capacidad del cerebro para regular las emociones",
      "Técnicas sencillas de respiración y de anotar preocupaciones ayudan a cortar el bucle"
    ],
    keywords: ["ansiedad", "noche", "insomnio", "preocupación", "rumiación", "sueño", "estrés"],
    audience: "Público general"
  },
  {
    slug: "bloqueo-cognitivo-recuperar-la-concentracion",
    title: "Bloqueo cognitivo: cuatro formas de desatascarse en el trabajo",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/atascado-en-el-trabajo-4-formas-de-superar-el-bloqueo-cognitivo-y-recuperar-la-concentracion/"),
    summary: "Mirar una página en blanco sin poder avanzar no suele ser pereza. El blog de CogniFit señala tres factores que bloquean la mente: la fatiga de decisión, trabajar demasiado tiempo concentrado sin descansos y la ansiedad ante empezar. Propone métodos de pocos minutos para liberar la mente, como cambiar de postura, dividir la tarea en un primer paso mínimo o escribir sin juzgar.",
    keyPoints: [
      "El bloqueo suele deberse a fatiga, falta de pausas o miedo a empezar",
      "Un primer paso mínimo reduce la resistencia a comenzar",
      "Pausas breves y cambios de actividad ayudan a recuperar la concentración"
    ],
    keywords: ["bloqueo", "concentración", "procrastinación", "fatiga de decisión", "trabajo", "productividad", "estrés"],
    audience: "Público general"
  },
  {
    slug: "terminar-lo-que-empiezas-neurociencia",
    title: "¿Te cuesta terminar lo que empiezas? Lo que dice la neurociencia",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/te-cuesta-terminar-lo-que-empiezas-5-estrategias-basadas-en-la-neurociencia-para-no-abandonar/"),
    summary: "Cursos sin acabar, aficiones abandonadas o propósitos que duran pocos días no suelen deberse solo a falta de fuerza de voluntad. El blog de CogniFit explica que al cerebro le motiva mucho empezar algo nuevo y menos sostener el proceso, y que terminar depende de funciones como la planificación, la memoria de trabajo y el control de impulsos. Propone metas pequeñas, avances visibles y recompensas intermedias.",
    keyPoints: [
      "La novedad motiva al empezar, pero el entusiasmo baja durante el proceso",
      "Terminar depende de planificar, recordar el objetivo y resistir distracciones",
      "Dividir en pasos pequeños y hacer visible el progreso ayuda a no abandonar"
    ],
    keywords: ["motivación", "abandono", "fuerza de voluntad", "dopamina", "funciones ejecutivas", "metas", "hábitos"],
    audience: "Público general"
  },
  {
    slug: "cerebro-bilingue-cambia-de-idioma",
    title: "Cómo pasa el cerebro bilingüe de un idioma a otro sin confundirse",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/como-navega-el-cerebro-bilingue-entre-idiomas-un-nuevo-estudio-lo-explica/"),
    summary: "Un estudio con registros directos de la actividad cerebral sugiere que el hipocampo guarda un mapa común del significado de las palabras, al que cada idioma accede por un camino neuronal diferente. El blog de CogniFit explica que esto ayudaría a entender cómo las personas bilingües mantienen separados sus idiomas sin perder el significado compartido.",
    keyPoints: [
      "El significado de las palabras se representaría en un mapa común",
      "Cada idioma usaría un acceso neuronal distinto a ese mapa",
      "Ayuda a entender cómo se manejan dos idiomas sin mezclarlos"
    ],
    keywords: ["bilingüismo", "idiomas", "lenguaje", "hipocampo", "estudio", "cerebro"],
    audience: "Público general"
  },
  {
    slug: "gratitud-y-cerebro-cinco-minutos",
    title: "Gratitud: cinco minutos al día que pueden cambiar cómo se siente tu mente",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/como-la-gratitud-puede-cambiar-tu-cerebro-con-solo-5-minutos-de-mindfulness/"),
    summary: "El cerebro tiende a fijarse más en lo negativo, una herencia útil para sobrevivir pero agotadora en el día a día. El blog de CogniFit explica que dedicar unos minutos a la gratitud, por ejemplo con una breve práctica de atención plena, se relaciona con el procesamiento de la recompensa y con una mejor regulación emocional, sin necesidad de largas sesiones de meditación.",
    keyPoints: [
      "El cerebro presta más atención a lo negativo por defecto",
      "Practicar la gratitud se asocia con mejor regulación emocional",
      "Bastan unos minutos al día; no hacen falta horas de meditación"
    ],
    keywords: ["gratitud", "mindfulness", "atención plena", "emociones", "bienestar", "estrés"],
    audience: "Público general"
  },
  {
    slug: "amnesia-del-scroll-videos-cortos-memoria",
    title: "«Amnesia del scroll»: por qué no recuerdas los vídeos cortos que acabas de ver",
    category: "Tecnología, pantallas y cerebro",
    source: blog("https://blog.cognifit.com/es/que-es-la-amnesia-del-scroll-como-los-videos-cortos-afectan-la-memoria-de-trabajo/"),
    summary: "Cerrar una app de vídeos y no recordar nada de lo visto no significa tener mala memoria. El blog de CogniFit explica que la memoria de trabajo tiene una capacidad limitada y que un flujo continuo de contenidos breves y cambiantes deja poco tiempo para que el hipocampo consolide la información. La búsqueda constante de novedad, ligada a la dopamina, refuerza el hábito.",
    keyPoints: [
      "La memoria de trabajo no da abasto con contenidos que cambian cada pocos segundos",
      "Sin tiempo para consolidar, lo visto se olvida enseguida",
      "Limitar el tiempo de scroll y hacer pausas ayuda a recordar mejor"
    ],
    keywords: ["redes sociales", "vídeos cortos", "scroll", "memoria de trabajo", "pantallas", "dopamina", "atención"],
    audience: "Público general"
  },
  {
    slug: "reducir-el-estres-de-forma-natural",
    title: "Reducir el estrés de forma natural: hábitos que ayudan al cerebro",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/como-reducir-el-estres-de-forma-natural-habitos-que-favorecen-el-bienestar-mental/"),
    summary: "Sentirse mentalmente cansado incluso después de descansar puede ser señal de que el sistema nervioso lleva demasiado tiempo en modo alerta. El blog de CogniFit explica el coste cognitivo del estrés sobre la atención y la memoria, y propone hábitos sencillos como ampliar la mirada para cortar la sobrecarga mental, moverse, respirar despacio y cuidar el descanso.",
    keyPoints: [
      "El estrés mantenido afecta a la atención, la memoria y la energía mental",
      "El cansancio que no se va al descansar puede ser una señal de sobrecarga",
      "Pequeños hábitos diarios ayudan a salir del modo alerta"
    ],
    keywords: ["estrés", "bienestar", "relajación", "fatiga mental", "hábitos", "sistema nervioso"],
    audience: "Público general"
  },
  {
    slug: "ansiedad-y-claridad-mental-estrategias",
    title: "Ansiedad y claridad mental: estrategias para recuperar el control",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/como-dominar-tu-mente-estrategias-para-afrontar-la-ansiedad-para-una-mejor-salud-cognitiva/"),
    summary: "La ansiedad no solo afecta a las emociones: también dificulta concentrarse, acelera los pensamientos y cuesta tomar decisiones sencillas. El blog de CogniFit explica este «secuestro» de la atención por la respuesta de alarma del cerebro y propone técnicas de alivio inmediato, como la respiración 4-7-8, junto con estrategias de más largo plazo para mejorar la regulación emocional.",
    keyPoints: [
      "La ansiedad reduce la atención disponible y la claridad para decidir",
      "Técnicas de respiración ayudan a calmar la respuesta de alarma en el momento",
      "Si la ansiedad interfiere con la vida diaria, conviene consultar a un profesional"
    ],
    keywords: ["ansiedad", "concentración", "respiración", "regulación emocional", "estrés", "salud mental"],
    audience: "Público general"
  },
  {
    slug: "ruido-cognitivo-desorden-y-atencion",
    title: "Ruido cognitivo: cómo el desorden a tu alrededor agota la atención",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/ruido-cognitivo-como-el-desorden-ambiental-puede-agotar-la-atencion-y-la-energia-mental/"),
    summary: "Un entorno lleno de objetos, pestañas abiertas y notificaciones obliga al cerebro a filtrar estímulos de forma constante. El blog de CogniFit explica que esa carga extra exige más a las funciones ejecutivas y contribuye a la fatiga mental antes incluso de empezar a trabajar. Propone reducir el desorden visible y digital para concentrarse mejor.",
    keyPoints: [
      "El desorden visual y digital obliga al cerebro a filtrar continuamente",
      "Eso aumenta el cansancio mental y dificulta concentrarse",
      "Despejar la mesa y cerrar lo que no se usa libera atención"
    ],
    keywords: ["desorden", "atención", "concentración", "fatiga mental", "productividad", "distracciones"],
    audience: "Público general"
  },
  {
    slug: "efecto-puerta-olvidar-al-entrar-en-una-habitacion",
    title: "Efecto puerta: por qué olvidas a qué ibas al entrar en una habitación",
    category: "Memoria y aprendizaje",
    source: blog("https://blog.cognifit.com/es/efecto-puerta-por-que-olvidamos-lo-que-necesitamos-al-entrar-en-una-habitacion/"),
    summary: "Entrar en una habitación y olvidar a qué ibas es una experiencia casi universal. El blog de CogniFit explica que el cerebro divide lo que vivimos en episodios y que cruzar una puerta marca un límite entre uno y otro, lo que hace más difícil recuperar el objetivo que teníamos en la memoria de trabajo. No es una señal de mala memoria, sino de cómo se organiza.",
    keyPoints: [
      "El cerebro organiza la experiencia en episodios separados",
      "Cruzar una puerta marca un cambio de episodio y dificulta recordar el objetivo",
      "Repetir mentalmente a qué vas o volver al lugar de partida ayuda"
    ],
    keywords: ["efecto puerta", "olvidos", "memoria de trabajo", "memoria episódica", "atención", "despistes"],
    audience: "Público general"
  },
  {
    slug: "ciencia-del-olvido-favorece-aprendizaje",
    title: "Olvidar también sirve: cómo el olvido ayuda a aprender",
    category: "Memoria y aprendizaje",
    source: blog("https://blog.cognifit.com/es/la-ciencia-del-olvido-por-que-limpiar-la-cache-mental-favorece-el-aprendizaje/"),
    summary: "Olvidar un nombre o un concepto no siempre es un fallo. El blog de CogniFit explica que el olvido es una función normal del cerebro, que filtra información poco útil, remodela las conexiones entre neuronas y aprovecha el sueño para mantener lo importante. Demasiada información a la vez puede dificultar el aprendizaje, por lo que conviene priorizar y repasar lo esencial.",
    keyPoints: [
      "El olvido ayuda a filtrar lo que no es útil",
      "El sueño interviene en mantener lo importante y descartar el resto",
      "Repasar lo esencial funciona mejor que acumular información"
    ],
    keywords: ["olvido", "memoria", "aprendizaje", "sueño", "plasticidad", "estudiar"],
    audience: "Público general"
  },
  {
    slug: "dieta-mediterranea-funcion-cognitiva-estudio",
    title: "Dieta mediterránea y memoria en personas mayores: lo que observó un estudio",
    category: "Nutrición y cerebro",
    source: blog("https://blog.cognifit.com/es/un-estudio-analiza-la-relacion-entre-dieta-mediterranea-funcion-cognitiva-y-marcadores-cerebrales/"),
    summary: "Un estudio controlado siguió durante cuatro meses a personas mayores que participaron en un programa guiado de dieta mediterránea, midiendo su rendimiento cognitivo y algunos marcadores biológicos. El blog de CogniFit resume sus resultados con prudencia: el estudio aporta datos sobre la relación entre alimentación y salud cerebral, aunque no permite hablar de efectos garantizados.",
    keyPoints: [
      "Se evaluaron cambios cognitivos y biológicos durante cuatro meses",
      "La dieta mediterránea es uno de los patrones más estudiados para la salud cerebral",
      "Los resultados son prometedores, pero no prueban por sí solos un efecto"
    ],
    keywords: ["dieta mediterránea", "nutrición", "memoria", "personas mayores", "estudio", "envejecimiento"],
    audience: "Personas mayores"
  },
  {
    slug: "como-guarda-el-cerebro-los-recuerdos",
    title: "Cómo guarda el cerebro los recuerdos: el «qué» por un lado y el contexto por otro",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/como-el-cerebro-almacena-recuerdos-contenido-contexto/"),
    summary: "Un estudio con registros de neuronas humanas sugiere que el cerebro no guarda cada recuerdo como un archivo único, sino que separa lo que ocurrió del contexto en el que ocurrió. El blog de CogniFit explica que dos tipos de neuronas se activan juntas al recordar, lo que ayudaría a entender cómo se reconstruyen los recuerdos y por qué a veces mezclamos detalles.",
    keyPoints: [
      "El contenido y el contexto de un recuerdo se representarían por separado",
      "Al recordar, ambos tipos de neuronas se activan juntos",
      "Explica en parte por qué los recuerdos se reconstruyen y a veces se mezclan"
    ],
    keywords: ["memoria", "recuerdos", "neuronas", "contexto", "estudio", "memoria episódica"],
    audience: "Público general"
  },
  {
    slug: "neurobica-ejercicios-de-un-minuto",
    title: "Neuróbica: diez ejercicios de menos de un minuto para salir del piloto automático",
    category: "Ejercicio físico y mental",
    source: blog("https://blog.cognifit.com/es/neurobica-ejercicios-cerebrales/"),
    summary: "Pequeños cambios en la rutina, como usar la mano no dominante o cambiar el camino habitual, obligan al cerebro a prestar atención. El blog de CogniFit propone diez ejercicios de neuróbica que duran menos de un minuto y pueden hacerse en el trayecto o en el ascensor. Son una forma sencilla de romper el piloto automático, sin prometer milagros.",
    keyPoints: [
      "Romper la rutina obliga al cerebro a salir del piloto automático",
      "Bastan retos breves integrados en el día a día",
      "Son un complemento a hábitos como el ejercicio, el sueño y la vida social"
    ],
    keywords: ["neuróbica", "ejercicios mentales", "rutina", "atención", "estimulación cognitiva", "neuroplasticidad"],
    audience: "Público general"
  },
  {
    slug: "niebla-digital-conectividad-y-atencion",
    title: "Niebla digital: cómo el móvil y las notificaciones afectan a la atención",
    category: "Tecnología, pantallas y cerebro",
    source: blog("https://blog.cognifit.com/es/niebla-digital-conectividad-atencion/"),
    summary: "Coger el móvil para algo rápido y perder veinte minutos es muy común. El blog de CogniFit explica el papel de la anticipación de recompensa en el uso del móvil, por qué la multitarea es un mito y cómo cada cambio de tarea deja un «residuo atencional» que reduce la concentración. Propone hábitos sencillos para proteger la atención.",
    keyPoints: [
      "La anticipación de novedades hace difícil ignorar el móvil",
      "Cambiar de tarea deja un residuo que resta atención a la siguiente",
      "Agrupar notificaciones y trabajar en bloques sin interrupciones ayuda"
    ],
    keywords: ["móvil", "notificaciones", "multitarea", "atención", "pantallas", "concentración"],
    audience: "Público general"
  },
  {
    slug: "cronotipos-cuando-rinde-mejor-tu-cerebro",
    title: "Cronotipos: a qué hora del día rinde mejor tu cerebro",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/eres-oso-lobo-leon-o-delfin-descubre-cuando-tu-cerebro-rinde-al-maximo/"),
    summary: "Algunas personas piensan con más claridad al amanecer y otras por la tarde o la noche. El blog de CogniFit explica que estas diferencias tienen una base biológica, el reloj interno y sus genes, y repasa un modelo popular que clasifica a las personas en cuatro perfiles con nombre de animal. Conocer tu ritmo ayuda a organizar el trabajo, el estudio y el descanso.",
    keyPoints: [
      "El momento de máxima lucidez depende del reloj biológico de cada persona",
      "La luz y los horarios influyen en ese reloj",
      "Reservar las tareas difíciles para tu mejor hora mejora el rendimiento"
    ],
    keywords: ["cronotipo", "ritmo circadiano", "reloj biológico", "sueño", "rendimiento", "madrugar"],
    audience: "Público general"
  },
  {
    slug: "sonar-despierto-divagacion-mental-creatividad",
    title: "Soñar despierto: lo que la divagación mental dice de la atención y la creatividad",
    category: "Neurociencia para todos",
    source: blog("https://blog.cognifit.com/es/por-que-sonamos-despiertos/"),
    summary: "Leer un párrafo y no recordar nada porque la mente estaba en otra parte es muy común. El blog de CogniFit explica qué ocurre en el cerebro cuando divagamos, cuándo resta atención en una tarea y por qué también se relaciona con el pensamiento creativo: muchas ideas aparecen durante un paseo o en momentos de calma.",
    keyPoints: [
      "La mente divaga buena parte del tiempo, y es normal",
      "En tareas exigentes resta atención; en momentos de calma favorece ideas nuevas",
      "Alternar concentración y pausas aprovecha lo mejor de ambos"
    ],
    keywords: ["divagación mental", "soñar despierto", "atención", "creatividad", "red neuronal por defecto"],
    audience: "Público general"
  },
  {
    slug: "habitos-que-sabotean-la-concentracion",
    title: "Hábitos cotidianos que sabotean la concentración sin que lo notes",
    category: "Tecnología, pantallas y cerebro",
    source: blog("https://blog.cognifit.com/es/20-habitos-ocultos-que-estan-saboteando-tu-concentracion-y-eficiencia/"),
    summary: "Terminar el día ocupado pero insatisfecho puede deberse a pequeños hábitos repetidos que agotan la energía mental. El blog de CogniFit repasa veinte, como mirar notificaciones nada más despertar, la falsa multitarea o estar siempre disponible, y explica cómo cada uno fragmenta la atención y resta eficiencia.",
    keyPoints: [
      "Muchos hábitos pequeños fragmentan la atención a lo largo del día",
      "Mirar el móvil al despertar y estar siempre disponible son dos de los más comunes",
      "Cambiar uno o dos hábitos ya puede notarse en la concentración"
    ],
    keywords: ["concentración", "hábitos", "productividad", "notificaciones", "multitarea", "atención"],
    audience: "Público general"
  },
  {
    slug: "entrenamiento-velocidad-procesamiento-menos-demencia",
    title: "Veinte años de seguimiento: entrenar la velocidad mental se asoció con menos demencia",
    category: "Alzheimer y demencias",
    source: blog("https://blog.cognifit.com/es/estudio-20-anos-velocidad-procesamiento-menor-riesgo-demencia/"),
    summary: "Un ensayo clínico con personas mayores siguió durante veinte años a quienes habían hecho un entrenamiento cognitivo breve. El blog de CogniFit resume que el entrenamiento de velocidad de procesamiento se asoció con menos diagnósticos de demencia a largo plazo, mientras que otros tipos de entrenamiento no mostraron diferencias estadísticas. Es una evidencia poco común por su duración, aunque no demuestra que el entrenamiento prevenga la demencia por sí solo.",
    keyPoints: [
      "El seguimiento de veinte años es de los más largos en este campo",
      "Solo el entrenamiento de velocidad de procesamiento se asoció con menos demencia",
      "Es una asociación: no garantiza que el entrenamiento prevenga la enfermedad"
    ],
    keywords: ["demencia", "entrenamiento cognitivo", "velocidad de procesamiento", "ensayo clínico", "personas mayores", "prevención"],
    audience: "Personas mayores"
  },
  {
    slug: "ocupado-pero-no-productivo-sobrecarga-mental",
    title: "Ocupado pero no productivo: señales de que tu cerebro está sobrecargado",
    category: "Estrés, ansiedad y bienestar",
    source: blog("https://blog.cognifit.com/es/ocupado-no-productivo-sobrecarga-mental/"),
    summary: "Responder correos y saltar de una tarea a otra puede dar sensación de actividad sin avanzar en lo importante. El blog de CogniFit explica la diferencia entre actividad mental y progreso real, las señales de sobrecarga, como olvidar lo que ibas a hacer o sentir la cabeza llena, y estrategias para reducirla: priorizar, limitar las tareas abiertas y descansar de verdad.",
    keyPoints: [
      "Estar ocupado no equivale a avanzar en lo importante",
      "Olvidos frecuentes y cabeza «llena» son señales de sobrecarga",
      "Priorizar y cerrar tareas abiertas libera recursos mentales"
    ],
    keywords: ["sobrecarga mental", "productividad", "estrés", "atención", "trabajo", "fatiga mental"],
    audience: "Público general"
  },
  {
    slug: "siesta-breve-restablece-conexiones-aprendizaje",
    title: "Una siesta breve podría «reiniciar» las conexiones del aprendizaje",
    category: "Sueño y cerebro",
    source: blog("https://blog.cognifit.com/es/estudio-una-breve-siesta-restablece-las-conexiones-cerebrales-implicadas-en-el-aprendizaje/"),
    summary: "Un estudio de laboratorio midió con electroencefalograma y estimulación cerebral qué cambia en el cerebro tras menos de una hora de siesta. El blog de CogniFit resume que se observaron cambios en la actividad de las conexiones entre neuronas en comparación con quienes permanecieron despiertos, lo que apoyaría la idea de que el sueño breve ayuda a preparar al cerebro para seguir aprendiendo.",
    keyPoints: [
      "Menos de una hora de sueño diurno produjo cambios medibles en el cerebro",
      "Esos cambios afectan a las conexiones implicadas en el aprendizaje",
      "Una siesta corta puede ser útil, mejor sin pasar de 20-30 minutos si se busca despejarse"
    ],
    keywords: ["siesta", "sueño", "aprendizaje", "sinapsis", "estudio", "memoria"],
    audience: "Público general"
  },
  {
    slug: "alzheimer-altera-reproduccion-memoria-en-reposo",
    title: "El alzhéimer altera cómo el cerebro «repasa» los recuerdos en reposo",
    category: "Alzheimer y demencias",
    source: blog("https://blog.cognifit.com/es/un-estudio-descubre-que-el-alzheimer-altera-la-reproduccion-de-la-memoria-mientras-el-cerebro-descansa/"),
    summary: "Cuando descansamos, el cerebro reproduce experiencias recientes para ayudar a fijarlas en la memoria. Un estudio en animales, resumido por el blog de CogniFit, observó que en un modelo de alzhéimer ese repaso continúa pero de forma desorganizada. Ayuda a entender por qué la enfermedad afecta a la memoria, aunque los resultados en animales no se trasladan directamente a las personas.",
    keyPoints: [
      "En reposo, el cerebro repasa lo vivido para consolidar la memoria",
      "En el modelo de alzhéimer ese repaso se desorganiza",
      "Es investigación en animales: aporta pistas, no tratamientos"
    ],
    keywords: ["alzhéimer", "memoria", "consolidación", "descanso", "estudio en animales", "demencia"],
    audience: "Público general"
  },
];
