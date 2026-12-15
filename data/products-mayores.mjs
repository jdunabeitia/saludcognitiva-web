// Lote "my-": ayudas para mayores y cuidadores (60) y productividad física (15, prefijo "my-pc-").
// Solo productos, marcas y entidades reales; las URL apuntan a la portada oficial.
const C = "Ayudas para mayores y cuidadores";
const PC = "Productividad y concentración";

export default [
  // ── Teleasistencia y botones SOS ──
  {
    id: "my-tunstall-televida",
    name: "Teleasistencia Tunstall Televida",
    brand: "Tunstall Televida",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Servicio de teleasistencia domiciliaria con terminal en casa y pulsador o colgante para pedir ayuda. Una central atiende las alarmas las 24 horas y avisa a familiares o servicios de emergencia según el protocolo acordado.",
    features: ["Pulsador de colgante o pulsera", "Central de atención 24 horas", "Sensores opcionales para el hogar"],
    goodFor: "Personas mayores que viven solas y sus familias",
    highlight: true,
    url: "https://www.tunstalltelevida.es",
    tags: ["teleasistencia", "botón sos", "mayores", "vivir solo", "emergencias"]
  },
  {
    id: "my-alares-teleasistencia",
    name: "Teleasistencia Alares",
    brand: "Alares",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Servicio de teleasistencia en el domicilio y fuera de él, con dispositivo de aviso y atención telefónica continua. Forma parte de una oferta más amplia de servicios de atención a personas mayores y dependientes.",
    features: ["Atención continua ante avisos", "Teleasistencia en casa y móvil", "Servicios complementarios de ayuda a domicilio"],
    goodFor: "Familias que buscan apoyo y vigilancia para un mayor",
    url: "https://www.alares.es",
    tags: ["teleasistencia", "mayores", "dependencia", "ayuda a domicilio", "emergencias"]
  },
  {
    id: "my-atenzia",
    name: "Teleasistencia Atenzia",
    brand: "Atenzia",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Empresa de teleasistencia que ofrece terminal domiciliario, pulsador y soluciones de teleasistencia móvil. Su centro de atención gestiona las alarmas y realiza llamadas de seguimiento periódicas a las personas usuarias.",
    features: ["Pulsador y terminal domiciliario", "Llamadas de seguimiento periódicas", "Opciones de teleasistencia móvil"],
    goodFor: "Mayores que quieren seguir viviendo en su casa con apoyo",
    url: "https://www.atenzia.com",
    tags: ["teleasistencia", "pulsador", "mayores", "seguimiento", "autonomía"]
  },
  {
    id: "my-ilunion-teleasistencia",
    name: "Teleasistencia ILUNION",
    brand: "ILUNION Sociosanitario",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: true,
    description: "El grupo ILUNION presta servicios sociosanitarios que incluyen teleasistencia domiciliaria, a menudo a través de contratos con administraciones públicas. Combina dispositivo de aviso en casa con atención y seguimiento telefónico.",
    features: ["Teleasistencia domiciliaria con dispositivo de aviso", "Servicio presente en programas públicos", "Atención y seguimiento telefónico"],
    goodFor: "Personas mayores o dependientes y sus cuidadores",
    url: "https://www.ilunion.com",
    tags: ["teleasistencia", "servicios sociales", "dependencia", "mayores", "cuidadores"]
  },
  {
    id: "my-medical-guardian",
    name: "Medical Guardian",
    brand: "Medical Guardian",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: false,
    description: "Servicio estadounidense de alerta médica con dispositivos para casa, colgantes y relojes con botón de ayuda. Algunos modelos incluyen detección de caídas y localización, con una central que atiende los avisos.",
    features: ["Dispositivos de casa y móviles", "Detección de caídas opcional", "Central de atención continua"],
    goodFor: "Mayores en Estados Unidos que quieren un botón de ayuda",
    evidence: "La detección automática de caídas puede no reconocer todas las caídas ni evitar falsas alarmas.",
    url: "https://www.medicalguardian.com",
    tags: ["alerta médica", "botón sos", "caídas", "mayores", "estados unidos"]
  },
  {
    id: "my-bay-alarm-medical",
    name: "Bay Alarm Medical",
    brand: "Bay Alarm Medical",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: false,
    description: "Sistema de alerta médica para el hogar y para llevar encima, con botón de ayuda conectado a una central. Ofrece opciones con detección de caídas y localización GPS para quienes salen de casa con frecuencia.",
    features: ["Botón de ayuda en casa", "Dispositivo móvil con GPS", "Detección de caídas opcional"],
    goodFor: "Mayores activos en Estados Unidos y sus familias",
    evidence: "La detección automática de caídas no es infalible y conviene pulsar el botón cuando sea posible.",
    url: "https://www.bayalarmmedical.com",
    tags: ["alerta médica", "gps", "caídas", "mayores", "botón de ayuda"]
  },
  {
    id: "my-life-alert",
    name: "Life Alert",
    brand: "Life Alert",
    category: C, sub: "Teleasistencia y SOS", type: "Servicio", price: "Suscripción", spanish: false,
    description: "Servicio histórico de alerta personal en Estados Unidos, con botón en colgante o pulsera y atención continua. Incluye botones resistentes al agua para el baño y opciones de uso fuera del domicilio.",
    features: ["Botón de colgante o pulsera", "Botón para el baño", "Atención continua de emergencias"],
    goodFor: "Mayores en Estados Unidos que viven solos",
    url: "https://www.lifealert.com",
    tags: ["alerta personal", "botón sos", "mayores", "emergencias", "estados unidos"]
  },

  // ── Localizadores GPS y relojes para mayores ──
  {
    id: "my-neki",
    name: "Localizadores Neki",
    brand: "Neki",
    category: C, sub: "Localizadores GPS", type: "Dispositivo", price: "Suscripción", spanish: true,
    description: "Empresa española de localizadores GPS para personas mayores y personas con deterioro cognitivo, en formato reloj o dispositivo de bolsillo. Permite ver la ubicación desde una app y recibir avisos al salir de zonas definidas.",
    features: ["Localización desde la app familiar", "Avisos por zonas seguras", "Botón de llamada de emergencia"],
    goodFor: "Familias de personas con alzhéimer o tendencia a desorientarse",
    evidence: "Ayuda a localizar a la persona, pero no sustituye la supervisión ni previene la desorientación.",
    highlight: true,
    url: "https://www.neki.es",
    tags: ["gps", "localizador", "alzhéimer", "mayores", "zonas seguras"]
  },
  {
    id: "my-savefamily-senior",
    name: "SaveFamily Senior",
    brand: "SaveFamily",
    category: C, sub: "Localizadores GPS", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Reloj con localización GPS y llamadas pensado para personas mayores, de una marca española conocida por sus relojes infantiles. Se gestiona desde una app que muestra la ubicación y permite configurar contactos.",
    features: ["Reloj con GPS y llamadas", "Botón SOS a contactos", "Gestión desde app familiar"],
    goodFor: "Mayores autónomos cuyas familias quieren poder localizarlos",
    url: "https://www.savefamilygps.com",
    tags: ["reloj gps", "mayores", "sos", "localizador", "familia"]
  },
  {
    id: "my-durcal",
    name: "Relojes Durcal",
    brand: "Durcal",
    category: C, sub: "Localizadores GPS", type: "Dispositivo", price: "Suscripción", spanish: true,
    description: "Relojes con localización y botón de emergencia diseñados para personas mayores, con servicio de atención asociado. La familia puede consultar la ubicación y recibir avisos desde una aplicación móvil, sin necesidad de que la persona mayor configure nada.",
    features: ["Botón de emergencia en el reloj", "Localización desde la app", "Servicio de atención de avisos"],
    goodFor: "Mayores que salen solos y sus familias",
    url: "https://www.durcal.com",
    tags: ["reloj", "gps", "mayores", "sos", "teleasistencia móvil"]
  },
  {
    id: "my-google-pixel-watch",
    name: "Google Pixel Watch (detección de caídas)",
    brand: "Google",
    category: C, sub: "Relojes con SOS", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Reloj inteligente que incluye detección de caídas y llamada de emergencia, entre otras funciones de salud y actividad. Si detecta una caída fuerte y la persona no responde, puede llamar a emergencias.",
    features: ["Detección automática de caídas fuertes", "Llamada a emergencias desde el reloj", "Compatible con móviles Android"],
    goodFor: "Mayores que usan Android y quieren un reloj con SOS",
    evidence: "La detección de caídas no reconoce todas las caídas y depende de la configuración y la cobertura.",
    url: "https://store.google.com",
    tags: ["reloj inteligente", "caídas", "sos", "android", "mayores"]
  },
  {
    id: "my-apple-airtag",
    name: "AirTag",
    brand: "Apple",
    category: C, sub: "Localizadores GPS", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Pequeño localizador de objetos que se encuentra con la app Encontrar de Apple. Puede ayudar a localizar llaves, bolsos o carteras que se pierden con frecuencia, aunque no está pensado para seguir a personas.",
    features: ["Búsqueda desde la app Encontrar", "Sonido para localizar objetos cercanos", "Pila de botón fácil de reemplazar"],
    goodFor: "Personas que pierden a menudo llaves, cartera o bolso",
    url: "https://www.apple.com/es/",
    tags: ["localizador", "objetos perdidos", "llaves", "apple", "olvidos"]
  },

  // ── Móviles y tabletas para mayores ──
  {
    id: "my-spc-moviles-mayores",
    name: "Móviles SPC para mayores",
    brand: "SPC",
    category: C, sub: "Móviles para mayores", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Marca española con móviles de teclas grandes, volumen alto y botón SOS, además de smartphones con modo simplificado. Algunos modelos permiten configurarse a distancia desde la app de un familiar.",
    features: ["Teclas y letras grandes", "Botón SOS en la parte trasera", "Configuración remota en algunos modelos"],
    goodFor: "Mayores que buscan un móvil sencillo y de marca española",
    highlight: true,
    url: "https://www.spc.es",
    tags: ["móvil", "teclas grandes", "mayores", "botón sos", "sencillo"]
  },
  {
    id: "my-alcatel-teclas-grandes",
    name: "Móviles Alcatel de teclas grandes",
    brand: "Alcatel (TCL)",
    category: C, sub: "Móviles para mayores", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Gama de móviles básicos y de tapa con teclas grandes y botón SOS, de la marca Alcatel. Son una opción económica para quien solo necesita llamar y enviar mensajes con comodidad.",
    features: ["Teclado amplio y fácil de pulsar", "Botón de emergencia a contactos", "Batería de larga duración"],
    goodFor: "Personas mayores que quieren un móvil básico y barato",
    url: "https://www.alcatelmobile.com",
    tags: ["móvil básico", "teclas grandes", "mayores", "tapa", "sos"]
  },
  {
    id: "my-emporia",
    name: "Móviles emporia",
    brand: "emporia Telecom",
    category: C, sub: "Móviles para mayores", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante austriaco especializado en móviles y smartphones para personas mayores. Sus modelos priorizan la sencillez, el sonido alto, el botón de emergencia y en algunos casos incluyen un libro de aprendizaje.",
    features: ["Smartphones con interfaz simplificada", "Botón de emergencia en la carcasa", "Compatibles con la mayoría de audífonos"],
    goodFor: "Mayores que quieren dar el salto al smartphone sin complicaciones",
    url: "https://www.emporia.eu",
    tags: ["smartphone", "mayores", "sencillo", "audífonos", "emergencia"]
  },
  {
    id: "my-nokia-hmd",
    name: "Móviles Nokia de tapa",
    brand: "HMD Global",
    category: C, sub: "Móviles para mayores", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Móviles básicos de la marca Nokia fabricados por HMD, algunos con tapa, teclas grandes y botón de emergencia. Ofrecen llamadas y mensajes con una batería que dura varios días con una sola carga.",
    features: ["Diseño de tapa que protege el teclado", "Botón de emergencia en algunos modelos", "Batería de varios días"],
    goodFor: "Mayores que prefieren un móvil tradicional y resistente",
    url: "https://www.hmd.com",
    tags: ["nokia", "móvil de tapa", "mayores", "básico", "batería"]
  },
  {
    id: "my-gigaset-mayores",
    name: "Teléfonos fijos Gigaset para mayores",
    brand: "Gigaset",
    category: C, sub: "Teléfonos fijos", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Teléfonos inalámbricos para el hogar con teclas grandes, pantalla legible y volumen alto, de un fabricante alemán especializado. Algunos modelos incluyen botón de emergencia y bloqueo de llamadas no deseadas.",
    features: ["Teclas y pantalla grandes", "Volumen de escucha alto", "Bloqueo de llamadas no deseadas"],
    goodFor: "Mayores que siguen usando teléfono fijo en casa",
    url: "https://www.gigaset.com",
    tags: ["teléfono fijo", "inalámbrico", "mayores", "teclas grandes", "volumen alto"]
  },
  {
    id: "my-lively-jitterbug",
    name: "Lively Jitterbug Flip",
    brand: "Lively",
    category: C, sub: "Móviles para mayores", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Móvil de tapa para mayores vendido en Estados Unidos, con teclas grandes y acceso a servicios de ayuda urgente mediante plan. Combina un teléfono sencillo con opciones de asistencia y recordatorios.",
    features: ["Móvil de tapa sencillo", "Botón de ayuda urgente", "Planes con servicios de asistencia"],
    goodFor: "Mayores en Estados Unidos que quieren un móvil sencillo",
    url: "https://www.lively.com",
    tags: ["móvil", "mayores", "estados unidos", "tapa", "asistencia"]
  },
  {
    id: "my-komp",
    name: "KOMP",
    brand: "No Isolation",
    category: C, sub: "Pantallas familiares", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Pantalla de un solo botón pensada para personas mayores que no usan tecnología, donde la familia envía fotos, mensajes y videollamadas desde una app. Busca facilitar el contacto sin que la persona tenga que manejar menús.",
    features: ["Un único botón físico", "Fotos y mensajes de la familia", "Videollamadas que se aceptan solas"],
    goodFor: "Mayores sin experiencia digital y familias que viven lejos",
    url: "https://www.noisolation.com",
    tags: ["soledad", "videollamada", "mayores", "fotos", "familia"]
  },
  {
    id: "my-nixplay",
    name: "Marcos digitales Nixplay",
    brand: "Nixplay",
    category: C, sub: "Pantallas familiares", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Marcos de fotos digitales conectados a internet a los que la familia envía fotografías desde el móvil. Permiten que una persona mayor vea fotos recientes de sus seres queridos sin manejar ningún aparato.",
    features: ["Envío de fotos desde una app", "Pantalla que se actualiza sola", "Varios tamaños de marco"],
    goodFor: "Abuelos y familias que quieren compartir fotos a distancia",
    url: "https://www.nixplay.com",
    tags: ["marco digital", "fotos", "familia", "mayores", "recuerdos"]
  },
  {
    id: "my-aura-frames",
    name: "Aura Frames",
    brand: "Aura",
    category: C, sub: "Pantallas familiares", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Marcos de fotos digitales con conexión wifi a los que varios familiares pueden enviar imágenes desde una app. Se configuran a distancia y no requieren que la persona que lo tiene en casa haga nada.",
    features: ["Fotos compartidas por varios familiares", "Configuración a distancia por la familia", "Almacenamiento sin cuota adicional"],
    goodFor: "Familias que quieren llevar fotos a casa de un mayor",
    url: "https://auraframes.com",
    tags: ["marco digital", "fotos", "familia", "regalo", "mayores"]
  },

  // ── Gestión de medicación ──
  {
    id: "my-mytherapy",
    name: "MyTherapy",
    brand: "smartpatient",
    category: C, sub: "Gestión de medicación", type: "App", price: "Gratis", spanish: true,
    description: "Aplicación gratuita de recordatorio de medicación que también permite anotar mediciones y síntomas. Genera un informe que se puede compartir con el profesional sanitario y admite que un familiar reciba avisos.",
    features: ["Recordatorios de cada toma del día", "Diario de mediciones y síntomas", "Informe para el médico"],
    goodFor: "Personas con varias medicaciones diarias y sus cuidadores",
    highlight: true,
    url: "https://www.mytherapyapp.com",
    tags: ["medicación", "recordatorios", "pastillas", "adherencia", "app gratuita"]
  },
  {
    id: "my-medminder",
    name: "MedMinder",
    brand: "MedMinder",
    category: C, sub: "Pastilleros inteligentes", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Pastillero conectado con compartimentos que se iluminan y suenan a la hora de cada toma. Si no se toma la medicación, puede avisar a la persona y a sus cuidadores por teléfono o mensaje.",
    features: ["Compartimentos que se iluminan", "Avisos a cuidadores si falta una toma", "Modelos con cierre de seguridad"],
    goodFor: "Mayores con olvidos de medicación y cuidadores a distancia",
    url: "https://www.medminder.com",
    tags: ["pastillero inteligente", "medicación", "cuidadores", "olvidos", "avisos"]
  },
  {
    id: "my-pivotell",
    name: "Pastillero automático Pivotell",
    brand: "Pivotell",
    category: C, sub: "Pastilleros inteligentes", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Dispensador giratorio con llave que solo deja accesible la dosis de cada momento y avisa con alarma. Está pensado para reducir confusiones en personas que toman varias medicaciones al día.",
    features: ["Hasta varias tomas diarias programadas", "Tapa con llave para evitar confusiones", "Alarma sonora y luminosa"],
    goodFor: "Personas con deterioro cognitivo leve que toman varias pastillas",
    url: "https://www.pivotell.co.uk",
    tags: ["dispensador", "pastillero", "medicación", "alarma", "deterioro cognitivo"]
  },
  {
    id: "my-e-pill",
    name: "e-pill",
    brand: "e-pill Medication Reminders",
    category: C, sub: "Pastilleros inteligentes", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Tienda especializada en relojes vibradores, pastilleros con alarma y dispensadores automáticos de medicación. Ofrece una amplia gama de soluciones para recordar tomas según las necesidades de cada persona y de su rutina diaria.",
    features: ["Pastilleros con alarma de varios tamaños", "Dispensadores automáticos de medicación", "Relojes con recordatorio vibratorio"],
    goodFor: "Cuidadores que comparan distintos tipos de recordatorio",
    url: "https://www.epill.com",
    tags: ["pastillero", "alarma", "medicación", "dispensador", "recordatorios"]
  },
  {
    id: "my-tabtime",
    name: "Pastilleros con alarma TabTime",
    brand: "TabTime",
    category: C, sub: "Pastilleros inteligentes", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Pastilleros con temporizador y varias alarmas al día, de una marca británica especializada. Son una opción sencilla y sin conexión para quien necesita un recordatorio sonoro de cada toma a lo largo del día.",
    features: ["Varias alarmas programables al día", "Sin necesidad de móvil", "Formato compacto de bolsillo"],
    goodFor: "Personas que prefieren un recordatorio sencillo sin apps",
    url: "https://www.tabtime.com",
    tags: ["pastillero", "temporizador", "alarma", "medicación", "sin app"]
  },
  {
    id: "my-careclinic",
    name: "CareClinic",
    brand: "CareClinic",
    category: C, sub: "Gestión de medicación", type: "App", price: "Freemium", spanish: false,
    description: "App de seguimiento de la salud que reúne recordatorios de medicación, síntomas, citas y hábitos en un diario. Permite generar informes para compartir con profesionales y llevar el control de varias personas.",
    features: ["Recordatorios de medicación y de citas", "Diario de síntomas y hábitos", "Informes para compartir con profesionales"],
    goodFor: "Cuidadores que organizan la salud de un familiar",
    url: "https://careclinic.io",
    tags: ["medicación", "diario de salud", "cuidadores", "síntomas", "app"]
  },

  // ── Apps de coordinación de cuidadores ──
  {
    id: "my-caringbridge",
    name: "CaringBridge",
    brand: "CaringBridge",
    category: C, sub: "Coordinación de cuidados", type: "Plataforma web", price: "Gratis", spanish: false,
    description: "Plataforma sin ánimo de lucro para crear una página privada donde informar de la salud de un familiar a amigos y allegados. Incluye herramientas para organizar ayuda práctica y recibir mensajes de apoyo.",
    features: ["Página privada de novedades", "Calendario para organizar ayuda", "Mensajes de apoyo de la red"],
    goodFor: "Familias que cuidan a alguien durante una enfermedad",
    url: "https://www.caringbridge.org",
    tags: ["cuidadores", "red de apoyo", "familia", "organizar ayuda", "sin ánimo de lucro"]
  },
  {
    id: "my-lotsa-helping-hands",
    name: "Lotsa Helping Hands",
    brand: "Lotsa Helping Hands",
    category: C, sub: "Coordinación de cuidados", type: "App", price: "Gratis", spanish: false,
    description: "Herramienta gratuita para coordinar a amigos y familiares que ayudan a una persona: comidas, transporte, visitas o recados. Reúne un calendario compartido y un espacio de mensajes para el grupo.",
    features: ["Calendario compartido de tareas", "Grupos de ayuda privados", "Mensajes y anuncios al grupo"],
    goodFor: "Cuidadores que reparten tareas entre varias personas",
    url: "https://lotsahelpinghands.com",
    tags: ["cuidadores", "calendario compartido", "coordinación", "voluntarios", "familia"]
  },
  {
    id: "my-ianacare",
    name: "ianacare",
    brand: "ianacare",
    category: C, sub: "Coordinación de cuidados", type: "App", price: "Freemium", spanish: false,
    description: "Aplicación para cuidadores familiares que ayuda a pedir y coordinar ayuda dentro de su red y a encontrar recursos. También se ofrece a través de empresas como beneficio para empleados que cuidan.",
    features: ["Petición de ayuda a la red", "Coordinación de tareas entre familiares", "Recursos y orientación para cuidadores"],
    goodFor: "Personas que trabajan y cuidan de un familiar",
    url: "https://www.ianacare.com",
    tags: ["cuidadores", "red de apoyo", "coordinación", "trabajo", "familia"]
  },
  {
    id: "my-jointly",
    name: "Jointly",
    brand: "Carers UK",
    category: C, sub: "Coordinación de cuidados", type: "App", price: "Pago único", spanish: false,
    description: "App creada por la organización británica Carers UK para compartir la gestión de los cuidados entre varias personas. Reúne mensajes, tareas, calendario, contactos y lista de medicación en un solo lugar.",
    features: ["Tareas y calendario compartidos", "Lista de medicación siempre a mano", "Contactos y notas del grupo"],
    goodFor: "Grupos de familiares que comparten el cuidado de alguien",
    url: "https://www.jointlyapp.com",
    tags: ["cuidadores", "coordinación", "medicación", "familia", "calendario"]
  },

  // ── Estimulación para personas con demencia ──
  {
    id: "my-tovertafel",
    name: "Tovertafel",
    brand: "Tover",
    category: C, sub: "Estimulación en demencia", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Proyector que muestra juegos interactivos de luz sobre una mesa, que reaccionan al movimiento de las manos. Está diseñado para centros y residencias como actividad grupal para personas con demencia moderada o avanzada.",
    features: ["Juegos proyectados sobre la mesa", "Uso grupal sin pantallas", "Pensado para residencias y centros"],
    goodFor: "Residencias y centros de día con personas con demencia",
    evidence: "Los estudios disponibles describen más interacción y actividad durante su uso; la evidencia es todavía limitada.",
    highlight: true,
    url: "https://www.tover.care",
    tags: ["demencia", "residencias", "juegos", "estimulación", "actividad grupal"]
  },
  {
    id: "my-elliq",
    name: "ElliQ",
    brand: "Intuition Robotics",
    category: C, sub: "Robots de compañía", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Robot de sobremesa con voz y pantalla que conversa de forma proactiva con personas mayores, propone actividades y recuerda tareas. Está disponible principalmente en Estados Unidos y en inglés, con suscripción mensual.",
    features: ["Conversación proactiva por voz", "Recordatorios, juegos y actividades diarias", "Videollamadas con la familia"],
    goodFor: "Mayores que viven solos y hablan inglés",
    evidence: "La evidencia sobre su efecto en la soledad procede sobre todo de datos de la propia empresa.",
    url: "https://elliq.com",
    tags: ["robot", "compañía", "soledad", "mayores", "voz"]
  },
  {
    id: "my-paro",
    name: "PARO",
    brand: "PARO Robots",
    category: C, sub: "Robots de compañía", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Robot terapéutico con forma de cría de foca que responde al tacto, la voz y la luz. Se utiliza en residencias y hospitales como apoyo en actividades con personas con demencia.",
    features: ["Responde al tacto y la voz", "Movimientos y sonidos suaves", "Uso en residencias y hospitales"],
    goodFor: "Centros que trabajan con personas con demencia",
    evidence: "Algunos estudios observan efectos sobre la agitación y el ánimo, con resultados heterogéneos.",
    url: "https://www.parorobots.com",
    tags: ["robot terapéutico", "demencia", "foca", "residencias", "bienestar"]
  },
  {
    id: "my-joy-for-all",
    name: "Joy for All Companion Pets",
    brand: "Ageless Innovation",
    category: C, sub: "Robots de compañía", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Gatos y perros robóticos que ronronean, se mueven y reaccionan al tacto, pensados para personas mayores. Son una alternativa más asequible a los robots terapéuticos para el hogar o la residencia.",
    features: ["Reacciona a las caricias y al tacto", "Sonidos de mascota realistas", "No requiere cuidados ni conexión"],
    goodFor: "Mayores con demencia que disfrutan de las mascotas",
    url: "https://joyforall.com",
    tags: ["mascota robot", "demencia", "compañía", "mayores", "tacto"]
  },
  {
    id: "my-playlist-for-life",
    name: "Playlist for Life",
    brand: "Playlist for Life",
    category: C, sub: "Música personalizada", type: "Servicio", price: "Gratis", spanish: false,
    description: "Organización benéfica escocesa que enseña a familias y cuidadores a crear listas de música con significado personal para personas con demencia. Ofrece guías, materiales y formación sobre cómo usarlas en el día a día.",
    features: ["Guías para crear listas personales", "Materiales prácticos para familias cuidadoras", "Formación para profesionales de la salud"],
    goodFor: "Familias que cuidan a alguien con demencia",
    url: "https://www.playlistforlife.org.uk",
    tags: ["música", "demencia", "recuerdos", "cuidadores", "reminiscencia"]
  },
  {
    id: "my-music-and-memory",
    name: "Music & Memory",
    brand: "Music & Memory",
    category: C, sub: "Música personalizada", type: "Servicio", price: "Gratis", spanish: false,
    description: "Organización estadounidense sin ánimo de lucro que promueve la música personalizada para personas mayores y con demencia, sobre todo en residencias. Forma a profesionales para crear y usar listas individuales.",
    features: ["Programas de música para residencias", "Formación y certificación de profesionales", "Recursos para familias en casa"],
    goodFor: "Residencias y cuidadores interesados en la música personalizada",
    url: "https://musicandmemory.org",
    tags: ["música", "demencia", "residencias", "recuerdos", "sin ánimo de lucro"]
  },
  {
    id: "my-relish",
    name: "Relish",
    brand: "Relish",
    category: C, sub: "Actividades en demencia", type: "Juego", price: "Pago único", spanish: false,
    description: "Empresa británica que diseña juegos, puzles y actividades adaptados a personas con demencia, con un aspecto adulto y no infantil. Sus productos buscan facilitar momentos compartidos entre la persona y su cuidador.",
    features: ["Puzles de pocas piezas grandes", "Juegos para animar la conversación", "Diseño adulto y respetuoso"],
    goodFor: "Cuidadores que buscan actividades adaptadas a la demencia",
    url: "https://relish-life.com",
    tags: ["demencia", "puzles", "actividades", "cuidadores", "juegos adaptados"]
  },
  {
    id: "my-active-minds",
    name: "Active Minds",
    brand: "Active Minds",
    category: C, sub: "Actividades en demencia", type: "Juego", price: "Pago único", spanish: false,
    description: "Marca británica de productos de actividad para personas con demencia, como puzles, juegos de memoria y objetos sensoriales. Sus diseños tienen en cuenta la vista, la destreza y el interés de las personas adultas.",
    features: ["Puzles y juegos adaptados", "Productos sensoriales para tocar y manipular", "Pensados con personas con demencia"],
    goodFor: "Familias y centros que acompañan a personas con demencia",
    url: "https://www.active-minds.co.uk",
    tags: ["demencia", "actividades", "puzles", "sensorial", "cuidadores"]
  },

  // ── Seguridad en casa ──
  {
    id: "my-vayyar-care",
    name: "Vayyar Care",
    brand: "Vayyar",
    category: C, sub: "Detección de caídas", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Sensor de pared que detecta caídas mediante radar, sin cámaras ni dispositivos que llevar encima. Se instala sobre todo en residencias y viviendas asistidas y avisa al personal cuando detecta un incidente.",
    features: ["Detección por radar sin cámaras", "No requiere llevar nada puesto", "Avisos al personal o la familia"],
    goodFor: "Residencias y familias preocupadas por las caídas en el baño",
    evidence: "La detección automática de caídas reduce el tiempo de aviso, pero no evita las caídas.",
    url: "https://vayyar.com",
    tags: ["caídas", "radar", "privacidad", "residencias", "sensor"]
  },
  {
    id: "my-nobi",
    name: "Nobi",
    brand: "Nobi",
    category: C, sub: "Detección de caídas", type: "Dispositivo", price: "Suscripción", spanish: false,
    description: "Lámpara de techo inteligente de una empresa belga que ilumina el camino de noche y detecta caídas. Cuando identifica una situación de riesgo, avisa a familiares o cuidadores para que puedan intervenir.",
    features: ["Luz automática por la noche", "Detección de caídas en la habitación", "Avisos a familiares o cuidadores"],
    goodFor: "Mayores que se levantan de noche y sus familias",
    evidence: "Ayuda a detectar caídas y a iluminar el paso; no sustituye otras medidas de prevención.",
    url: "https://www.nobi.life",
    tags: ["lámpara", "caídas", "noche", "sensor", "cuidadores"]
  },
  {
    id: "my-fireavert",
    name: "FireAvert",
    brand: "FireAvert",
    category: C, sub: "Seguridad en la cocina", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Dispositivo que corta la corriente de la cocina eléctrica cuando suena la alarma de humo de la casa. Está pensado para reducir el riesgo de incendio por olvidos al cocinar.",
    features: ["Corta la cocina al sonar la alarma", "Instalación en el enchufe", "Compatible con cocinas eléctricas"],
    goodFor: "Familias de mayores que olvidan apagar la cocina",
    url: "https://www.fireavert.com",
    tags: ["cocina", "incendios", "olvidos", "seguridad", "corte automático"]
  },
  {
    id: "my-iguardstove",
    name: "iGuardStove",
    brand: "iGuardStove",
    category: C, sub: "Seguridad en la cocina", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Sistema que apaga automáticamente la cocina si no detecta movimiento en ella durante un tiempo configurado. Algunos modelos permiten avisar o controlar la cocina a distancia desde una app móvil.",
    features: ["Apagado automático sin presencia", "Sensor de movimiento junto a la cocina", "Control remoto en algunos modelos"],
    goodFor: "Personas con olvidos que siguen cocinando solas",
    url: "https://www.iguardstove.com",
    tags: ["cocina", "apagado automático", "olvidos", "seguridad", "demencia"]
  },
  {
    id: "my-aqara-sensores",
    name: "Sensores Aqara de puerta y movimiento",
    brand: "Aqara",
    category: C, sub: "Sensores del hogar", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Sensores domésticos de apertura de puertas, movimiento y agua que envían avisos al móvil. Permiten saber, por ejemplo, si una persona sale de casa de noche o si hay una fuga.",
    features: ["Sensores de puerta y ventana", "Detectores de movimiento para pasillos", "Avisos en el móvil"],
    goodFor: "Familias que quieren vigilar discretamente la rutina en casa",
    url: "https://www.aqara.com",
    tags: ["sensores", "hogar inteligente", "puertas", "avisos", "mayores"]
  },
  {
    id: "my-eve-door-window",
    name: "Eve Door & Window",
    brand: "Eve Systems",
    category: C, sub: "Sensores del hogar", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Sensor de apertura compatible con el ecosistema Apple Home y Matter, que registra cuándo se abre una puerta o ventana. Puede activar avisos o automatizaciones sin depender de servicios en la nube.",
    features: ["Compatible con Apple Home y Matter", "Historial de aperturas en la app", "Funciona sin depender de la nube"],
    goodFor: "Hogares con iPhone que quieren avisos de puertas",
    url: "https://www.evehome.com",
    tags: ["sensor de puerta", "apple home", "matter", "privacidad", "avisos"]
  },
  {
    id: "my-netatmo-humo",
    name: "Detector de humo inteligente Netatmo",
    brand: "Netatmo",
    category: C, sub: "Sensores del hogar", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Detector de humo conectado que avisa en el móvil cuando salta la alarma, aunque no haya nadie en casa. Útil para familiares que quieren saber si hay un problema en el domicilio de un mayor.",
    features: ["Avisos en el móvil", "Batería de larga duración", "Autocomprobación periódica del funcionamiento"],
    goodFor: "Familias de mayores que viven solos",
    url: "https://www.netatmo.com",
    tags: ["detector de humo", "incendios", "hogar inteligente", "avisos", "seguridad"]
  },
  {
    id: "my-philips-hue-sensor",
    name: "Sensor de movimiento Philips Hue",
    brand: "Philips Hue (Signify)",
    category: C, sub: "Sensores del hogar", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Sensor que enciende luces automáticamente al detectar movimiento, con intensidad suave de noche. Puede ayudar a iluminar el camino al baño y reducir los desplazamientos a oscuras dentro de casa.",
    features: ["Encendido automático de luces", "Luz tenue para la noche", "Instalación sin obras ni cables"],
    goodFor: "Mayores que se levantan por la noche",
    url: "https://www.philips-hue.com",
    tags: ["iluminación", "sensor de movimiento", "noche", "caídas", "hogar inteligente"]
  },

  // ── Ortopedia y movilidad ──
  {
    id: "my-invacare",
    name: "Ayudas técnicas Invacare",
    brand: "Invacare",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante de sillas de ruedas, andadores, camas articuladas y ayudas para el baño. Sus productos se distribuyen a través de ortopedias y están pensados para la vida diaria en casa y en centros.",
    features: ["Sillas de ruedas y andadores", "Camas articuladas para el hogar", "Ayudas para el baño"],
    goodFor: "Personas con movilidad reducida y sus cuidadores",
    url: "https://www.invacare.es",
    tags: ["ortopedia", "silla de ruedas", "andador", "cama articulada", "movilidad"]
  },
  {
    id: "my-ottobock",
    name: "Ottobock",
    brand: "Ottobock",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Empresa alemana con larga trayectoria en ortopedia técnica, que fabrica prótesis, órtesis y sillas de ruedas. Trabaja con técnicos ortopédicos que adaptan cada producto a las necesidades y medidas de la persona.",
    features: ["Órtesis y prótesis a medida", "Sillas de ruedas manuales y eléctricas", "Adaptación por técnicos ortopédicos"],
    goodFor: "Personas que necesitan una ayuda ortopédica adaptada",
    url: "https://www.ottobock.com",
    tags: ["ortopedia", "órtesis", "prótesis", "silla de ruedas", "movilidad"]
  },
  {
    id: "my-sunrise-medical",
    name: "Sunrise Medical",
    brand: "Sunrise Medical",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante de sillas de ruedas manuales y eléctricas, scooters y sistemas de posicionamiento, con marcas como Quickie o Breezy. Se adquieren a través de distribuidores ortopédicos, que asesoran sobre el modelo más adecuado.",
    features: ["Sillas manuales y eléctricas", "Scooters de movilidad para exterior", "Cojines y sistemas de posicionamiento"],
    goodFor: "Personas que necesitan silla de ruedas o scooter",
    url: "https://www.sunrisemedical.es",
    tags: ["silla de ruedas", "scooter", "ortopedia", "movilidad", "autonomía"]
  },
  {
    id: "my-orliman",
    name: "Orliman",
    brand: "Orliman",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Empresa española con fabricación propia de ortopedia, que ofrece órtesis, ayudas para la marcha y productos de ayuda a la vida diaria. Se distribuye en ortopedias y farmacias de toda España.",
    features: ["Órtesis y soportes para articulaciones", "Bastones y andadores ligeros", "Productos de vida diaria"],
    goodFor: "Personas mayores que necesitan apoyo para caminar",
    url: "https://www.orliman.com",
    tags: ["ortopedia", "bastón", "andador", "órtesis", "marca española"]
  },
  {
    id: "my-stannah",
    name: "Salvaescaleras Stannah",
    brand: "Stannah",
    category: C, sub: "Accesibilidad en casa", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Fabricante británico de sillas salvaescaleras para escaleras rectas y curvas, con instalación y mantenimiento. Permiten a personas con dificultades de movilidad seguir usando todas las plantas de su vivienda sin mudarse.",
    features: ["Sillas para escalera recta o curva", "Instalación a medida en la vivienda", "Servicio técnico de mantenimiento"],
    goodFor: "Mayores con dificultad para subir escaleras en casa",
    highlight: true,
    url: "https://www.stannah.es",
    tags: ["salvaescaleras", "accesibilidad", "escaleras", "movilidad", "vivienda"]
  },
  {
    id: "my-byacre",
    name: "Andadores byACRE",
    brand: "byACRE",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Andadores con ruedas de diseño danés, ligeros y plegables, pensados para uso dentro y fuera de casa. Buscan combinar estabilidad con un aspecto cuidado que anime a usarlos a diario.",
    features: ["Estructura ligera y plegable", "Modelos para exterior e interior", "Diseño cuidado que anima a usarlo"],
    goodFor: "Personas mayores que necesitan andador para pasear",
    url: "https://www.byacre.com",
    tags: ["andador", "rollator", "movilidad", "paseo", "diseño"]
  },
  {
    id: "my-ayudas-dinamicas",
    name: "Ayudas Dinámicas",
    brand: "Ayudas Dinámicas",
    category: C, sub: "Ortopedia y movilidad", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Empresa española que distribuye ayudas técnicas para la autonomía: grúas, camas, sillas de ruedas, productos para el baño y la vida diaria. Trabaja con ortopedias y centros sociosanitarios de toda España.",
    features: ["Grúas y camas articuladas", "Ayudas para el baño", "Productos de vida diaria"],
    goodFor: "Cuidadores que adaptan la casa a la dependencia",
    url: "https://www.ayudasdinamicas.com",
    tags: ["ayudas técnicas", "dependencia", "ortopedia", "baño", "grúas"]
  },

  // ── Residencias y centros de día ──
  {
    id: "my-vitalia-home",
    name: "Vitalia Home",
    brand: "Vitalia Home",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Grupo español de residencias y centros de día para personas mayores, con plazas privadas y concertadas en varias comunidades autónomas. Ofrece atención sanitaria, terapias y actividades adaptadas a cada grado de dependencia.",
    features: ["Residencias y centros de día", "Plazas privadas y concertadas", "Programas de terapia y actividad"],
    goodFor: "Familias que buscan residencia o centro de día",
    url: "https://www.vitalia.es",
    tags: ["residencia", "centro de día", "mayores", "dependencia", "españa"]
  },
  {
    id: "my-emeis",
    name: "emeis (antes Orpea)",
    brand: "emeis",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Grupo internacional de residencias para mayores, antes conocido como Orpea, con residencias y centros en varias ciudades españolas. Ofrece estancias permanentes y temporales y unidades específicas para personas con demencia.",
    features: ["Estancias permanentes y temporales", "Unidades específicas para personas con demencia", "Presencia en varias ciudades"],
    goodFor: "Familias que comparan residencias en grandes ciudades",
    url: "https://www.emeis.es",
    tags: ["residencia", "mayores", "demencia", "estancias temporales", "orpea"]
  },
  {
    id: "my-ballesol",
    name: "Ballesol",
    brand: "Ballesol",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Grupo español de residencias para mayores y apartamentos con servicios, con centros en varias provincias. Combina alojamiento, atención sanitaria y actividades para distintos grados de autonomía y necesidades de cuidado.",
    features: ["Residencias para personas mayores", "Apartamentos con servicios y cuidados", "Actividades y atención sanitaria"],
    goodFor: "Mayores y familias que buscan alojamiento con cuidados",
    url: "https://www.ballesol.es",
    tags: ["residencia", "apartamentos tutelados", "mayores", "cuidados", "españa"]
  },
  {
    id: "my-colisee",
    name: "Colisée",
    brand: "Colisée",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Grupo europeo de residencias, centros de día y ayuda a domicilio con presencia en España. Ofrece cuidados para distintos niveles de dependencia y programas de estimulación y actividad para las personas usuarias.",
    features: ["Residencias y centros de día", "Servicio de ayuda a domicilio", "Programas de estimulación y actividad"],
    goodFor: "Familias que valoran residencia, centro de día o domicilio",
    url: "https://www.colisee.es",
    tags: ["residencia", "centro de día", "ayuda a domicilio", "mayores", "dependencia"]
  },
  {
    id: "my-caser-residencial",
    name: "Caser Residencial",
    brand: "Caser",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Red de residencias y centros de día para mayores del grupo asegurador Caser, con centros en varias comunidades autónomas. Incluye estancias temporales y unidades especializadas para distintos grados de dependencia.",
    features: ["Residencias y centros de día", "Estancias temporales de respiro familiar", "Unidades especializadas en dependencia"],
    goodFor: "Familias que buscan plaza residencial o de respiro",
    url: "https://www.caserresidencial.es",
    tags: ["residencia", "centro de día", "respiro familiar", "mayores", "caser"]
  },
  {
    id: "my-la-saleta",
    name: "La Saleta Care",
    brand: "La Saleta",
    category: C, sub: "Residencias y centros de día", type: "Servicio", price: "Suscripción", spanish: true,
    description: "Grupo de residencias y centros de día para mayores con presencia principalmente en la Comunidad Valenciana. Ofrece atención residencial, centros de día y servicios de cuidado adaptados a cada persona y familia.",
    features: ["Residencias para personas mayores", "Centros de día con actividades", "Presencia en la Comunidad Valenciana"],
    goodFor: "Familias de la Comunidad Valenciana que buscan residencia",
    url: "https://www.lasaleta.com",
    tags: ["residencia", "centro de día", "valencia", "mayores", "cuidados"]
  },

  // ── Productividad y concentración (gadgets y objetos físicos) ──
  {
    id: "my-pc-sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: PC, sub: "Cancelación de ruido", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Auriculares inalámbricos de diadema con cancelación activa de ruido, muy usados para trabajar o estudiar en entornos ruidosos. Ajustan la cancelación al ambiente y ofrecen una batería de larga duración.",
    features: ["Cancelación de ruido adaptativa", "Batería de larga duración", "Modo de sonido ambiente"],
    goodFor: "Personas que se distraen con el ruido al trabajar",
    highlight: true,
    url: "https://www.sony.es",
    tags: ["auriculares", "cancelación de ruido", "concentración", "estudio", "trabajo"]
  },
  {
    id: "my-pc-bose-quietcomfort-ultra",
    name: "Bose QuietComfort Ultra Headphones",
    brand: "Bose",
    category: PC, sub: "Cancelación de ruido", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Auriculares de diadema con cancelación de ruido de la gama QuietComfort, pensados para viajar o trabajar sin interrupciones del entorno. Priorizan la comodidad en sesiones largas de trabajo o lectura.",
    features: ["Cancelación de ruido de alto nivel", "Almohadillas cómodas para sesiones largas", "Modo de escucha del entorno"],
    goodFor: "Quien trabaja en oficinas abiertas o viaja a menudo",
    url: "https://www.bose.es",
    tags: ["auriculares", "cancelación de ruido", "oficina", "viajes", "concentración"]
  },
  {
    id: "my-pc-airpods-pro",
    name: "AirPods Pro",
    brand: "Apple",
    category: PC, sub: "Cancelación de ruido", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Auriculares de botón con cancelación activa de ruido y modo de sonido ambiente, integrados con los dispositivos Apple. Su formato pequeño los hace prácticos para concentrarse fuera de casa, en el transporte o en cafeterías.",
    features: ["Cancelación activa de ruido", "Modo de sonido ambiente", "Integración con iPhone y Mac"],
    goodFor: "Usuarios de Apple que buscan silencio portátil",
    url: "https://www.apple.com/es/",
    tags: ["auriculares", "cancelación de ruido", "apple", "portátil", "concentración"]
  },
  {
    id: "my-pc-loop-earplugs",
    name: "Tapones Loop",
    brand: "Loop",
    category: PC, sub: "Reducción de ruido", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Tapones reutilizables de una marca belga que reducen el volumen del entorno sin aislar por completo. Algunos modelos están pensados para concentrarse, otros para dormir o para eventos con mucho ruido.",
    features: ["Reducción de ruido sin aislar del todo", "Reutilizables, pequeños y discretos", "Modelos para foco o descanso"],
    goodFor: "Personas sensibles al ruido que no quieren auriculares",
    url: "https://www.loopearplugs.com",
    tags: ["tapones", "ruido", "sensibilidad sensorial", "concentración", "tdah"]
  },
  {
    id: "my-pc-time-timer",
    name: "Time Timer",
    brand: "Time Timer",
    category: PC, sub: "Temporizadores visuales", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Temporizador visual en el que un disco de color se va reduciendo a medida que pasa el tiempo. Ayuda a ver de un vistazo cuánto queda de una tarea y se usa mucho en aulas y con personas con TDAH.",
    features: ["Disco de color que muestra el tiempo", "Funcionamiento silencioso sin tictac", "Varios tamaños para mesa o aula"],
    goodFor: "Personas a las que les cuesta medir el tiempo",
    highlight: true,
    url: "https://www.timetimer.com",
    tags: ["temporizador visual", "tdah", "gestión del tiempo", "pomodoro", "aula"]
  },
  {
    id: "my-pc-ksafe",
    name: "Kitchen Safe (kSafe)",
    brand: "Kitchen Safe",
    category: PC, sub: "Control de distracciones", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Caja con cierre temporizado en la que se guarda el móvil u otras tentaciones y que no se abre hasta que acaba el tiempo elegido. Sirve como barrera física frente a las distracciones.",
    features: ["Temporizador de cierre en la tapa", "Cabe un móvil o mando", "No se abre antes de tiempo"],
    goodFor: "Quien revisa el móvil compulsivamente al estudiar",
    url: "https://www.thekitchensafe.com",
    tags: ["móvil", "distracciones", "autocontrol", "estudio", "caja temporizada"]
  },
  {
    id: "my-pc-benq-screenbar",
    name: "BenQ ScreenBar",
    brand: "BenQ",
    category: PC, sub: "Iluminación de escritorio", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Lámpara que se coloca sobre el monitor e ilumina la mesa sin reflejos en la pantalla. Ajusta brillo y temperatura de color para trabajar o leer durante horas con más comodidad visual.",
    features: ["Se monta sobre el monitor", "Sin reflejos en la pantalla", "Brillo y temperatura ajustables"],
    goodFor: "Personas que trabajan muchas horas frente al ordenador",
    url: "https://www.benq.eu",
    tags: ["lámpara", "escritorio", "monitor", "iluminación", "teletrabajo"]
  },
  {
    id: "my-pc-leuchtturm1917",
    name: "Cuadernos Leuchtturm1917",
    brand: "Leuchtturm1917",
    category: PC, sub: "Cuadernos y planificación", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Cuadernos alemanes con páginas numeradas, índice y opciones de punteado, muy populares entre quienes siguen el método Bullet Journal. Facilitan organizar tareas, notas e ideas en papel, lejos de las pantallas.",
    features: ["Páginas numeradas e índice", "Punteado, rayado o liso", "Edición oficial para Bullet Journal"],
    goodFor: "Quien organiza su día con un diario en papel",
    url: "https://www.leuchtturm1917.com",
    tags: ["cuaderno", "bullet journal", "planificación", "papel", "organización"]
  },
  {
    id: "my-pc-moleskine",
    name: "Cuadernos y agendas Moleskine",
    brand: "Moleskine",
    category: PC, sub: "Cuadernos y planificación", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Cuadernos y agendas de una marca italiana muy conocida, en formatos semanales, diarios o de notas. Son una opción clásica para planificar y escribir a mano lejos de las pantallas.",
    features: ["Agendas diarias y semanales", "Cuadernos de varios formatos", "Cubiertas resistentes para llevar siempre"],
    goodFor: "Personas que planifican mejor escribiendo a mano",
    url: "https://www.moleskine.com",
    tags: ["agenda", "cuaderno", "planificación", "escritura a mano", "organización"]
  },
  {
    id: "my-pc-panda-planner",
    name: "Panda Planner",
    brand: "Panda Planner",
    category: PC, sub: "Cuadernos y planificación", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Agenda estructurada con secciones diarias, semanales y mensuales para fijar prioridades y revisar el día. Su formato guiado puede ayudar a quien se dispersa con agendas en blanco y prefiere seguir una estructura.",
    features: ["Páginas diarias guiadas por secciones", "Revisión semanal y mensual", "Espacio para las prioridades del día"],
    goodFor: "Personas que necesitan estructura para planificar el día",
    url: "https://pandaplanner.com",
    tags: ["agenda", "planificación", "prioridades", "tdah", "hábitos"]
  },
  {
    id: "my-pc-clever-fox",
    name: "Clever Fox Planner",
    brand: "Clever Fox",
    category: PC, sub: "Cuadernos y planificación", type: "Accesorio", price: "Pago único", spanish: false,
    description: "Agendas pensadas para fijar objetivos personales o profesionales y desglosarlos en pasos mensuales, semanales y diarios. Incluyen seguimiento de hábitos y espacio de reflexión para mantener el rumbo de los proyectos personales.",
    features: ["Planificación a partir de objetivos", "Seguimiento mensual de hábitos", "Formatos con o sin fechas"],
    goodFor: "Quien quiere convertir objetivos en tareas concretas",
    url: "https://cleverfoxplanner.com",
    tags: ["agenda", "objetivos", "hábitos", "planificación", "productividad"]
  },
  {
    id: "my-pc-rocketbook",
    name: "Rocketbook",
    brand: "Rocketbook",
    category: PC, sub: "Cuadernos reutilizables", type: "Accesorio", price: "Pago único", spanish: true,
    description: "Cuaderno reutilizable cuyas páginas se borran con un paño húmedo y se digitalizan con una app. Permite escribir a mano y guardar las notas en servicios en la nube y liberar las páginas.",
    features: ["Páginas reutilizables que se borran", "Digitalización con la app", "Envío a servicios en la nube"],
    goodFor: "Quien escribe a mano pero quiere sus notas digitalizadas",
    url: "https://getrocketbook.com",
    tags: ["cuaderno reutilizable", "notas", "digitalizar", "escritura a mano", "organización"]
  },
  {
    id: "my-pc-remarkable",
    name: "reMarkable",
    brand: "reMarkable",
    category: PC, sub: "Tabletas de escritura", type: "Dispositivo", price: "Pago único", spanish: true,
    description: "Tableta de tinta electrónica para escribir, leer y anotar documentos con sensación parecida al papel. Al no tener redes sociales ni notificaciones, se presenta como una herramienta para centrarse en leer y escribir.",
    features: ["Pantalla de tinta electrónica", "Escritura con lápiz tipo papel", "Sin notificaciones ni apps de ocio"],
    goodFor: "Quien quiere tomar notas digitales sin distracciones",
    url: "https://remarkable.com",
    tags: ["tableta", "tinta electrónica", "notas", "sin distracciones", "lectura"]
  },
  {
    id: "my-pc-light-phone",
    name: "Light Phone",
    brand: "Light",
    category: PC, sub: "Móviles minimalistas", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Móvil minimalista con pantalla de tinta electrónica o sencilla y solo herramientas básicas, sin redes sociales ni navegador. Está pensado para usar menos el teléfono y reducir interrupciones a lo largo del día.",
    features: ["Solo funciones básicas seleccionadas", "Sin redes sociales ni navegador", "Diseño minimalista y sencillo"],
    goodFor: "Quien quiere reducir su tiempo con el móvil",
    url: "https://www.thelightphone.com",
    tags: ["móvil minimalista", "desconexión digital", "distracciones", "bienestar digital", "foco"]
  },
  {
    id: "my-pc-mudita-kompakt",
    name: "Mudita Kompakt",
    brand: "Mudita",
    category: PC, sub: "Móviles minimalistas", type: "Dispositivo", price: "Pago único", spanish: false,
    description: "Teléfono minimalista con pantalla de tinta electrónica de una empresa polaca centrada en el bienestar digital. Ofrece funciones esenciales y un modo sin conexión para limitar distracciones y notificaciones durante el día.",
    features: ["Pantalla de tinta electrónica", "Solo funciones esenciales del teléfono", "Modo sin conexión a internet"],
    goodFor: "Personas que buscan desconectar sin quedarse incomunicadas",
    url: "https://mudita.com",
    tags: ["móvil minimalista", "tinta electrónica", "desconexión digital", "foco", "bienestar digital"]
  }
];
