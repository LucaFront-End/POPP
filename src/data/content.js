export const brand = {
  name: 'POPP Plásticos',
  legal: 'POPP Plásticos S.A. de C.V.',
  tagline: 'Material que responde a tu proceso',
  phone: '+52 55 1234 5678',
  email: 'contacto@poppplasticos.com',
};

export const nav = {
  links: [
    { label: 'Inicio', path: '/' },
    { label: 'Procesos', path: '/procesos' },
    { label: 'Productos', path: '/productos' },
    { label: 'Laboratorio', path: '/laboratorio' },
    { label: 'Ingeniería', path: '/ingenieria' },
    { label: 'Industrias', path: '/industrias' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Contacto', path: '/contacto' },
  ],
};

export const heroContent = {
  tag: 'Ingeniería en materia prima plástica',
  title: 'Resinas plásticas diseñadas para el rendimiento industrial',
  subtitle: 'En POPP desarrollamos y suministramos materiales que optimizan procesos productivos, mejoran resultados y reducen variabilidad.',
  ctaPrimary: 'Evaluar mi material',
  ctaSecondary: 'Ver soluciones',
  stats: [
    { value: '15+', label: 'Años de experiencia' },
    { value: '200+', label: 'Clientes industriales' },
    { value: '500t', label: 'Capacidad mensual' },
    { value: '99.2%', label: 'Consistencia por lote' },
  ],
};

export const problemContent = {
  title: 'Tu producción no falla por la máquina.',
  titleAccent: 'Falla por el material.',
  description: 'Variaciones en calidad, desperdicio, ajustes constantes y baja eficiencia suelen estar ligados a la materia prima.',
  metrics: [
    { value: '37%', label: 'de paros por material inadecuado' },
    { value: '2.4x', label: 'más merma con resinas inconsistentes' },
    { value: '$$$', label: 'en ajustes de máquina innecesarios' },
  ],
};

export const solutionContent = {
  tag: 'La solución',
  title: 'Material correcto,',
  titleAccent: 'proceso estable',
  points: [
    { icon: 'ShieldCheck', title: 'Consistencia en cada lote', description: 'Control riguroso de propiedades para eliminar la variabilidad entre entregas.' },
    { icon: 'TrendingDown', title: 'Reducción de merma', description: 'Materiales optimizados que minimizan el desperdicio en cada ciclo de producción.' },
    { icon: 'Gauge', title: 'Mejor desempeño en máquina', description: 'Resinas formuladas para fluir correctamente en tus equipos específicos.' },
    { icon: 'Timer', title: 'Optimización de tiempos de ciclo', description: 'Propiedades de fusión y enfriamiento calibradas para maximizar productividad.' },
  ],
};

export const processContent = {
  tag: 'Enfoque por proceso',
  title: 'La física del plástico',
  titleAccent: 'en acción',
  subtitle: 'Cada proceso tiene exigencias termodinámicas únicas. Nuestras resinas están formuladas para responder a cada una.',
  cta: 'Recomendar material según proceso',
  processes: [
    {
      id: 'inyeccion', symbol: 'INY', name: 'Inyección',
      description: 'Materiales diseñados para flujo estable, baja contracción y repetibilidad dimensional en cada ciclo.',
      heroLine: 'Control total del llenado. Repetibilidad al milésimo.',
      specs: ['Flujo de fusión controlado (MFI)', 'Contracción predecible', 'Alta repetibilidad dimensional', 'Ciclos optimizados'],
      params: { temp: '180–280°C', pressure: '70–150 MPa', cycle: '15–60 seg', shrinkage: '0.4–2.5%' },
      benchmarks: [
        { label: 'Reducción de merma', value: '-42%', desc: 'vs. resina genérica' },
        { label: 'Tiempo de ciclo', value: '-18%', desc: 'optimización promedio' },
        { label: 'Repetibilidad', value: '99.4%', desc: 'consistencia dimensional' },
      ],
      materials: ['PP Homopolímero', 'PP Copolímero', 'HDPE', 'PS Cristal'],
      color: '#00E5A0',
    },
    {
      id: 'extrusion', symbol: 'EXT', name: 'Extrusión',
      description: 'Resinas con comportamiento uniforme, alta resistencia del fundido y estabilidad térmica sostenida.',
      heroLine: 'Viscosidad constante. Perfil impecable.',
      specs: ['Viscosidad uniforme', 'Resistencia al fundido (melt strength)', 'Estabilidad térmica prolongada', 'Acabado superficial superior'],
      params: { temp: '150–250°C', pressure: '10–50 MPa', cycle: 'Continuo', shrinkage: '1–3%' },
      benchmarks: [
        { label: 'Estabilidad de perfil', value: '±0.1mm', desc: 'tolerancia sostenida' },
        { label: 'Productividad', value: '+25%', desc: 'mayor velocidad de línea' },
        { label: 'Rechazo', value: '<1.5%', desc: 'tasa por defecto visual' },
      ],
      materials: ['LDPE', 'HDPE', 'PP Random', 'Mezclas PE'],
      color: '#00B4D8',
    },
    {
      id: 'soplado', symbol: 'SOP', name: 'Soplado',
      description: 'Optimización integral de peso, resistencia al impacto, distribución de espesor y acabado estético.',
      heroLine: 'Distribución perfecta. Peso mínimo, resistencia máxima.',
      specs: ['Distribución de espesor uniforme', 'Resistencia al impacto certificada', 'Peso optimizado por pieza', 'Brillo y transparencia controlados'],
      params: { temp: '160–230°C', pressure: '0.5–1.5 MPa', cycle: '8–30 seg', shrinkage: '1.5–3%' },
      benchmarks: [
        { label: 'Reducción de peso', value: '-12%', desc: 'vs. formulación anterior' },
        { label: 'Drop test', value: '100%', desc: 'aprobación a 1.8m' },
        { label: 'Uniformidad', value: '±0.05mm', desc: 'variación de espesor' },
      ],
      materials: ['HDPE Soplado', 'PP Copolímero', 'LDPE Flexible'],
      color: '#8B5CF6',
    },
  ],
  calculator: {
    title: 'Calculador de impacto',
    subtitle: '¿Cuánto te cuesta la variabilidad?',
    defaults: { wastePercent: 8, kgPerMonth: 50000, costPerKg: 1.8 },
  },
};

export const productsContent = {
  tag: 'Portafolio',
  title: 'Resinas especificadas',
  titleAccent: 'al milímetro',
  intro: 'Cada material está caracterizado técnicamente para garantizar compatibilidad con tu proceso y tu pieza final.',
  virgin: {
    title: 'Resinas Vírgenes',
    subtitle: 'Control total en desempeño',
    description: 'Materiales con especificaciones técnicas precisas para procesos donde la consistencia es crítica.',
    items: [
      {
        symbol: 'PP', name: 'Polipropileno', fullName: 'Polipropileno (PP)',
        properties: ['Alta rigidez', 'Resistencia química', 'Baja densidad', 'Excelente procesabilidad'],
        temp: '160-170°C', density: '0.90-0.91', mfi: '2–35 g/10min',
        applications: ['Tapas y cierres', 'Envases rígidos', 'Piezas automotrices', 'Fibras y film'],
        processes: ['Inyección', 'Extrusión', 'Soplado'],
        scores: { rigidity: 85, impact: 55, thermal: 70, flow: 80, cost: 75 },
        color: '#00E5A0',
      },
      {
        symbol: 'HD', name: 'HDPE', fullName: 'Polietileno de Alta Densidad',
        properties: ['Alta resistencia', 'Rigidez', 'Barrera a humedad', 'Resistencia química'],
        temp: '130-135°C', density: '0.94-0.97', mfi: '0.3–25 g/10min',
        applications: ['Botellas y bidones', 'Tubería', 'Geomembranas', 'Contenedores industriales'],
        processes: ['Soplado', 'Extrusión', 'Inyección'],
        scores: { rigidity: 75, impact: 70, thermal: 60, flow: 65, cost: 80 },
        color: '#00B4D8',
      },
      {
        symbol: 'LD', name: 'LDPE', fullName: 'Polietileno de Baja Densidad',
        properties: ['Flexibilidad', 'Transparencia', 'Sellabilidad', 'Resistencia al desgarro'],
        temp: '105-115°C', density: '0.91-0.94', mfi: '0.3–20 g/10min',
        applications: ['Bolsas y film', 'Recubrimientos', 'Embalaje flexible', 'Aislamiento eléctrico'],
        processes: ['Extrusión', 'Soplado de film'],
        scores: { rigidity: 30, impact: 60, thermal: 40, flow: 85, cost: 85 },
        color: '#8B5CF6',
      },
      {
        symbol: 'PS', name: 'Poliestireno', fullName: 'Poliestireno (PS)',
        properties: ['Claridad óptica', 'Rigidez', 'Facilidad de moldeo', 'Bajo costo'],
        temp: '180-260°C', density: '1.04-1.06', mfi: '3–30 g/10min',
        applications: ['Envases alimentarios', 'Electrónica', 'Desechables', 'Displays'],
        processes: ['Inyección', 'Termoformado', 'Extrusión'],
        scores: { rigidity: 80, impact: 25, thermal: 55, flow: 90, cost: 90 },
        color: '#F472B6',
      },
    ],
  },
  recycled: {
    title: 'Resinas Recicladas',
    subtitle: 'Eficiencia sin sacrificar funcionalidad',
    description: 'Alternativas optimizadas para aplicaciones donde el balance costo-beneficio es prioritario.',
    items: [
      {
        symbol: 'rPE', name: 'PE Reciclado', fullName: 'Polietileno Reciclado',
        properties: ['Costo optimizado', 'Versatilidad', 'Bajo impacto ambiental', 'Buena procesabilidad'],
        applications: ['Bolsas industriales', 'Tubería no presurizada', 'Perfiles de construcción'],
        processes: ['Extrusión', 'Soplado', 'Inyección'],
        scores: { rigidity: 55, impact: 60, thermal: 50, flow: 70, cost: 95 },
        color: '#34D399',
      },
      {
        symbol: 'rPP', name: 'PP Reciclado', fullName: 'Polipropileno Reciclado',
        properties: ['Buena rigidez', 'Procesabilidad', 'Sostenible', 'Consistencia controlada'],
        applications: ['Piezas no estéticas', 'Cajas de transporte', 'Componentes industriales'],
        processes: ['Inyección', 'Extrusión'],
        scores: { rigidity: 70, impact: 45, thermal: 60, flow: 65, cost: 92 },
        color: '#22D3EE',
      },
      {
        symbol: 'MX', name: 'Mezclas', fullName: 'Mezclas Industriales',
        properties: ['Formulación a medida', 'Economía', 'Aplicaciones diversas', 'Propiedades ajustables'],
        applications: ['Aplicaciones customizadas', 'Productos de bajo requerimiento estético', 'Reciclaje de materiales'],
        processes: ['Inyección', 'Extrusión', 'Soplado'],
        scores: { rigidity: 50, impact: 50, thermal: 45, flow: 60, cost: 98 },
        color: '#A78BFA',
      },
    ],
  },
};

export const labContent = {
  tag: 'Control de calidad',
  title: 'Donde la variabilidad',
  titleAccent: 'muere',
  subtitle: 'Cada lote pasa por un pipeline de validación antes de salir de nuestra planta.',
  statement: 'No entregamos material. Entregamos comportamiento validado.',
  pipeline: [
    {
      step: '01', icon: 'PackageSearch', title: 'Muestreo',
      description: 'Recepción e inspección visual. Verificación de certificados de origen y lote de fabricación.',
      detail: 'Cada carga es muestreada según norma ASTM D1898. Se extraen muestras representativas para análisis posterior.',
      metric: { value: '100%', label: 'de lotes muestreados' },
    },
    {
      step: '02', icon: 'ScanLine', title: 'Espectrometría',
      description: 'Análisis de composición e identificación de polímero base mediante espectroscopía infrarroja (FTIR).',
      detail: 'Se verifica pureza del material y ausencia de contaminantes o mezclas no declaradas.',
      metric: { value: 'FTIR', label: 'verificación de pureza' },
    },
    {
      step: '03', icon: 'Waves', title: 'Reología',
      description: 'Medición del índice de fluidez (MFI) bajo condiciones normalizadas según ASTM D1238.',
      detail: 'Se valida que el MFI esté dentro de la ventana de procesamiento del cliente.',
      metric: { value: '±5%', label: 'tolerancia MFI' },
    },
    {
      step: '04', icon: 'Shield', title: 'Mecánica',
      description: 'Ensayos de tensión, impacto y flexión para validar propiedades mecánicas del lote.',
      detail: 'Se realiza tracción (ASTM D638), impacto Izod (ASTM D256) y flexión (ASTM D790).',
      metric: { value: '99.2%', label: 'aprobación primer intento' },
    },
  ],
  stats: [
    { value: '99.2%', label: 'Lotes aprobados sin reproceso' },
    { value: '<0.8%', label: 'Variación entre lotes' },
    { value: '100%', label: 'Trazabilidad de origen' },
    { value: '48h', label: 'Reporte de calidad disponible' },
  ],
  /* Backward compat: Home LabSection uses .capabilities */
  get capabilities() { return this.pipeline; },
};

export const engineeringContent = {
  tag: 'Ingeniería',
  title: 'Tu problema no está',
  titleAccent: 'en el catálogo',
  subtitle: 'Lo resolvemos en la mezcla. Desarrollamos materiales a medida para requerimientos que las resinas estándar no cubren.',
  cta: 'Desarrollar material personalizado',
  mixer: {
    title: 'Simulador de propiedades',
    subtitle: 'Ajustá los parámetros y mirá qué tipo de material se adapta.',
    sliders: [
      { id: 'impact', label: 'Resistencia al impacto', icon: 'Shield', min: 0, max: 100, default: 50 },
      { id: 'rigidity', label: 'Rigidez', icon: 'Columns3', min: 0, max: 100, default: 50 },
      { id: 'thermal', label: 'Resistencia térmica', icon: 'Thermometer', min: 0, max: 100, default: 50 },
      { id: 'cost', label: 'Optimización de costo', icon: 'CircleDollarSign', min: 0, max: 100, default: 50 },
    ],
    recommendations: [
      { condition: (v) => v.impact > 70 && v.rigidity < 50, name: 'PP Copolímero + Modificador de Impacto', type: 'compound' },
      { condition: (v) => v.rigidity > 70 && v.thermal > 60, name: 'PP Homopolímero + Nucleante', type: 'blend' },
      { condition: (v) => v.cost > 70, name: 'Mezcla Reciclada Optimizada', type: 'recycled' },
      { condition: (v) => v.thermal > 80, name: 'PP + Carga Mineral (talco/CaCO₃)', type: 'filled' },
    ],
    fallback: { name: 'Formulación personalizada bajo especificación', type: 'custom' },
  },
  capabilities: [
    { icon: 'FlaskConical', title: 'Formulación de mezclas', description: 'Desarrollo de compounds y mezclas personalizadas para requerimientos específicos de impacto, rigidez o fluidez.' },
    { icon: 'Target', title: 'Ajustes por aplicación', description: 'Modificación de propiedades para adaptarse a las exigencias de tu producto final: color, textura, resistencia.' },
    { icon: 'Ruler', title: 'Optimización de propiedades', description: 'Mejora de características mecánicas, térmicas o estéticas del material sin cambiar de proceso productivo.' },
    { icon: 'TestTubes', title: 'Desarrollo bajo requerimiento', description: 'Creación de materiales específicos desde cero basados en tus especificaciones técnicas y normas de calidad.' },
  ],
};

export const industriesContent = {
  tag: 'Aplicaciones',
  title: 'Rendimiento en',
  titleAccent: 'el mundo real',
  subtitle: 'No listamos industrias genéricas, sino resultados medibles en aplicaciones reales.',
  cases: [
    {
      id: 'automotriz', title: 'Piezas Técnicas',
      subtitle: 'Automotriz & Industrial',
      challenge: 'Componentes con tolerancias de ±0.1mm que fallaban por contracción irregular de la resina.',
      material: 'PP Homopolímero nucleado con MFI ajustado',
      result: { value: '-35%', label: 'en tiempo de ciclo', extra: 'Contracción estabilizada al 0.5%' },
      icon: 'Cog', color: '#00E5A0',
    },
    {
      id: 'envase', title: 'Envases & Empaques',
      subtitle: 'Alimentos & Bebidas',
      challenge: 'Botellas con peso excesivo y distribución de espesor inconsistente en las paredes.',
      material: 'HDPE de soplado con distribución molecular optimizada',
      result: { value: '-12%', label: 'en peso por unidad', extra: 'Uniformidad ±0.05mm en espesor' },
      icon: 'Package', color: '#00B4D8',
    },
    {
      id: 'estructural', title: 'Componentes Estructurales',
      subtitle: 'Construcción & Infraestructura',
      challenge: 'Perfiles extruidos que se deformaban bajo carga térmica estacional.',
      material: 'PP Copolímero + carga mineral (talco 20%)',
      result: { value: '+40%', label: 'en resistencia a flexión', extra: 'HDT incrementado a 135°C' },
      icon: 'Building2', color: '#8B5CF6',
    },
    {
      id: 'consumo', title: 'Productos de Consumo',
      subtitle: 'Hogar & Retail',
      challenge: 'Artículos con acabado superficial pobre y color inconsistente entre corridas.',
      material: 'PS Cristal + masterbatch de color formulado in-house',
      result: { value: '100%', label: 'consistencia de color', extra: 'Brillo superficial grado óptico' },
      icon: 'ShoppingBag', color: '#F472B6',
    },
  ],
};

export const aboutContent = {
  tag: 'Nosotros',
  title: 'Ingenieros de proceso,',
  titleAccent: 'no distribuidores de resina.',
  description: 'En POPP combinamos experiencia técnica y conocimiento industrial para ofrecer soluciones en resinas plásticas que realmente funcionan en planta.',
  philosophy: 'Reducir la incertidumbre en producción a través del material correcto.',
  manifesto: {
    traditional: {
      title: 'Proveedor tradicional',
      points: ['Vende por precio/kilo', 'Catálogo genérico', 'Soporte post-venta limitado', 'Sin validación técnica'],
    },
    popp: {
      title: 'POPP Plásticos',
      points: ['Vende por costo de pieza buena', 'Formulación por proceso', 'Soporte técnico en máquina', 'Validación en laboratorio propio'],
    },
  },
  differentials: [
    { text: 'Más técnico que comercial', icon: 'Cpu' },
    { text: 'Más consultivo que proveedor', icon: 'Users' },
  ],
  values: [
    { title: 'Precisión', description: 'Cada pellet cuenta. Cada especificación importa.', icon: 'Crosshair' },
    { title: 'Consistencia', description: 'La misma calidad, lote tras lote, entrega tras entrega.', icon: 'Repeat' },
    { title: 'Innovación', description: 'Desarrollo constante de soluciones para nuevos desafíos.', icon: 'Lightbulb' },
    { title: 'Compromiso', description: 'Tu proceso es nuestro proceso. Tu éxito es nuestro éxito.', icon: 'Handshake' },
  ],
};

export const contactContent = {
  tag: 'Contacto',
  title: 'Cuéntanos tu proceso',
  subtitle: 'Completa el formulario y recibe una recomendación técnica personalizada para tu aplicación.',
  cta: 'Recibir recomendación técnica',
  fields: [
    { name: 'proceso', label: 'Tipo de proceso', type: 'select', options: ['Inyección', 'Extrusión', 'Soplado', 'Otro'] },
    { name: 'material', label: 'Material actual', type: 'text', placeholder: 'ej. PP copolímero' },
    { name: 'problema', label: 'Problema principal', type: 'textarea', placeholder: 'Describe el problema que enfrentas...' },
    { name: 'volumen', label: 'Volumen mensual', type: 'text', placeholder: 'ej. 50 toneladas' },
    { name: 'empresa', label: 'Empresa', type: 'text', placeholder: 'Nombre de tu empresa' },
    { name: 'nombre', label: 'Nombre', type: 'text', placeholder: 'Tu nombre completo' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'tu@empresa.com' },
    { name: 'telefono', label: 'Teléfono', type: 'tel', placeholder: '+52 55 ...' },
  ],
};
