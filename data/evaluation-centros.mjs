// Centros privados de evaluación que piden aparecer en «Evaluación». Entran gratis y con los mismos criterios que el
// resto (metodologia/): profesional sanitario colegiado, pruebas estandarizadas, web propia y precio dicho como «De pago».
// Se anota quién lo pidió y cuándo. No llevan ninguna marca de destacado.
export default [
  // Pedido por la directora del centro el 27-12-2026 (correo a info@).
  {
    id: "psicologia-montjuic-tdah",
    name: "Evaluación de TDAH en niños, adolescentes y adultos",
    institution: "Psicologia Montjuic (Barcelona)",
    area: "Atención y funciones ejecutivas",
    channel: "Presencial",
    cost: "De pago",
    region: "Barcelona",
    audience: "Adultos",
    description: "Centro privado de psicología sanitaria que hace evaluaciones individualizadas de TDAH con entrevistas clínicas, pruebas estandarizadas y orientación posterior, en castellano y catalán. Atiende a niños, adolescentes y adultos. Es un servicio de pago y no forma parte de la red pública.",
    steps: ["Consulta en su web cómo es el proceso de evaluación", "Pregunta el precio y la duración antes de empezar", "Lleva informes escolares o médicos previos si los tienes"],
    url: "https://psicologiamontjuic.com/diagnostico-tdah-barcelona/",
    tags: ["tdah", "barcelona", "evaluacion psicologica", "adultos", "privado"]
  },
  {
    id: "psicologia-montjuic-tea",
    name: "Evaluación de autismo, dislexia y altas capacidades",
    institution: "Psicologia Montjuic (Barcelona)",
    area: "Infancia y aprendizaje",
    channel: "Presencial",
    cost: "De pago",
    region: "Barcelona",
    audience: "Niños y adolescentes",
    description: "El mismo centro privado evalúa el autismo (TEA), la dislexia y las altas capacidades con entrevistas clínicas, pruebas estandarizadas y un informe con orientación, también en adultos. En castellano y catalán. Es un servicio de pago y no forma parte de la red pública.",
    steps: ["Consulta en su web el procedimiento de evaluación", "Pregunta el precio y qué incluye el informe", "Comenta antes las dudas con el pediatra o el centro escolar"],
    url: "https://psicologiamontjuic.com/diagnostico-autismo-tea-barcelona/",
    tags: ["autismo", "tea", "dislexia", "altas capacidades", "barcelona"]
  }
];
