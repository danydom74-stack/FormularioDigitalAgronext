import {
  IndustryOption,
  ContainerSpec,
  VolumeTierOption,
  DesignServiceOption,
  SubstrateOption,
  TargetAudienceOption,
  FormData,
  QuoteCalculation,
} from '../types';

export const OFFICIAL_LOGO_PATH = './assets/hexagonal-logo.png';
export const WHATSAPP_CONTACT_PHONE = '5214448509012'; // Estudio Hexagonal & Grupo Global Agronext

export const MUNICIPALITIES_LIST = [
  'San Luis Potosí, S.L.P.',
  'Soledad de Graciano Sánchez, S.L.P.',
  'Ciudad Valles (Huasteca), S.L.P.',
  'Matehuala (Altiplano), S.L.P.',
  'Rioverde (Zona Media), S.L.P.',
  'Tamazunchale (Huasteca Sur), S.L.P.',
  'Santa María del Río (Cuna del Rebozo), S.L.P.',
  'Mexquitic de Carmona, S.L.P.',
  'Real de Catorce, S.L.P.',
  'Xilitla (Pueblo Mágico), S.L.P.',
  'Otro Municipio / Estado de la República',
];

export const INDUSTRY_OPTIONS: IndustryOption[] = [
  {
    id: 'apicola',
    label: 'Miel Apícola',
    icon: '🍯',
    description: 'Miel pura de abeja, polen floral, propóleo o cera virgen.',
    isApicola: true,
  },
  {
    id: 'salsas',
    label: 'Salsas y Aderezos',
    icon: '🌶️',
    description: 'Salsas machas, salsas picantes, aderezos o encurtidos gourmet.',
  },
  {
    id: 'conservas',
    label: 'Conservas y Dulces',
    icon: '🍓',
    description: 'Mermeladas artesanales, jaleas, atoles, cajetas o dulces típicos.',
  },
  {
    id: 'cosmetica',
    label: 'Cosmética y Botica',
    icon: '🧼',
    description: 'Jabones naturales, cremas, pomadas, bálsamos o remedios herbales.',
  },
  {
    id: 'cafe',
    label: 'Café y Granos',
    icon: '☕',
    description: 'Café de especialidad, especias molidas, sales de grano o semillas.',
  },
  {
    id: 'otro',
    label: 'Otro Giro Artesanal',
    icon: '📦',
    description: 'Licores, hidromiel, mezcal, botanas o productos artesanales diversos.',
  },
];

export const TARGET_AUDIENCE_OPTIONS: TargetAudienceOption[] = [
  {
    id: 'tianguis',
    label: 'Venta en tianguis / mercado local / ferias',
    detail: 'Público que busca autenticidad, frescura y compra directa con el productor.',
    channelName: 'Tianguis y Mercados',
  },
  {
    id: 'organicas',
    label: 'Tiendas orgánicas / boticas especializadas',
    detail: 'Consumidores conscientes que valoran empaque sustentable e ingredientes puros.',
    channelName: 'Boticas y Tiendas Orgánicas',
  },
  {
    id: 'supermercados',
    label: 'Supermercados / Distribución regional formal',
    detail: 'Exige estricto código de barras EAN, tabla nutrimental NOM-051 y sellos de ley.',
    channelName: 'Supermercados y Retail Regional',
  },
  {
    id: 'redes',
    label: 'Venta directa por WhatsApp y Redes Sociales',
    detail: 'Envíos locales y paquetería con empaques visualmente atractivos para unboxing.',
    channelName: 'WhatsApp y Redes Sociales',
  },
];

export const CONTAINER_SPECS: ContainerSpec[] = [
  {
    id: 'hexagonal',
    name: 'Tarro Hexagonal de Vidrio',
    capacities: ['350 g', '500 g'],
    defaultCapacity: '350 g',
    description: 'Cuerpo facetado de alta refracción que resalta la pureza y color.',
    idealFor: 'Mieles gourmet, mermeladas finas o cremas cosméticas.',
    material: 'Vidrio transparente de grado alimenticio grueso',
    closureType: 'Tapa metálica twist-off dorada o negra',
    image: './assets/images/tarro_hexagonal.jpg',
    pricesByCapacity: {
      '350 g': 18.0,
      '500 g': 22.0,
    },
  },
  {
    id: 'mielero',
    name: 'Tarro Mielero Clásico de Vidrio',
    capacities: ['1.3 kg'],
    defaultCapacity: '1.3 kg',
    description: 'El envase tradicional de boca ancha para consumo familiar y mayoreo.',
    idealFor: 'Empaque tradicional de alta capacidad y venta hogar.',
    material: 'Vidrio extra resistente con boca ancha de 82mm',
    closureType: 'Tapa metálica de 82 mm con sello hermético de plastisol',
    image: './assets/images/tarro_mielero.jpg',
    pricesByCapacity: {
      '1.3 kg': 32.0,
    },
  },
  {
    id: 'cilindrico',
    name: 'Frasco Cilíndrico de Vidrio',
    capacities: ['250 g', '500 g'],
    defaultCapacity: '500 g',
    description: 'Silueta limpia y recta, ideal para etiquetado envolvente 360° continuo.',
    idealFor: 'Salsas picantes, aderezos, conservas, atoles y botica.',
    material: 'Vidrio sílico-sódico grado alimenticio',
    closureType: 'Tapa metálica twist-off hermética con botón de seguridad',
    image: './assets/images/frasco_cilindrico.jpg',
    pricesByCapacity: {
      '250 g': 15.0,
      '500 g': 19.0,
    },
  },
  {
    id: 'osito',
    name: 'Osito Mielero PET',
    capacities: ['300 g', '500 g'],
    defaultCapacity: '300 g',
    description: 'Diseño icónico y amigable, flexible y comprimible para dosificación fácil.',
    idealFor: 'Público infantil, cafeterías, consumo diario y envíos sin riesgo de rotura.',
    material: 'PET 100% virgen libre de BPA grado alimenticio',
    closureType: 'Tapa flip-top amarilla con válvula antigoteo',
    image: './assets/images/osito_pet.jpg',
    pricesByCapacity: {
      '300 g': 12.0,
      '500 g': 14.0,
    },
  },
  {
    id: 'propio',
    name: 'Ya tengo mi propio envase',
    capacities: ['A medida'],
    defaultCapacity: 'A medida',
    description: 'Proporcionas tu propio envase o frasco existente para maquila y etiquetado.',
    idealFor: 'Marcas con envases importados o botellas especiales en stock.',
    material: 'Proporcionado por el cliente',
    closureType: 'Especificado por el cliente',
    image: '',
    pricesByCapacity: {
      'A medida': 0,
    },
  },
];

export const VOLUME_TIERS: VolumeTierOption[] = [
  {
    id: 'muestra',
    name: 'Tiraje Muestra',
    rangeLabel: '12 a 50 piezas',
    min: 12,
    max: 50,
    defaultQty: 50,
    discountPercent: 0,
    badge: 'Prueba de mercado',
  },
  {
    id: 'mayorista',
    name: 'Caja Mayorista',
    rangeLabel: '50 a 200 piezas',
    min: 51,
    max: 200,
    defaultQty: 100,
    discountPercent: 10,
    badge: 'Precio escalonado (-10%)',
  },
  {
    id: 'masiva',
    name: 'Producción Masiva',
    rangeLabel: 'Más de 500 piezas',
    min: 201,
    max: 2500,
    defaultQty: 500,
    discountPercent: 20,
    badge: 'Mayoreo directo (-20%)',
  },
];

export const HONEY_PRICES_BY_CAPACITY: Record<string, number> = {
  '250 g': 42.0,
  '300 g': 48.0,
  '350 g': 55.0,
  '500 g': 75.0,
  '1.3 kg': 180.0,
  'A medida': 65.0,
};

export const DESIGN_SERVICES: DesignServiceOption[] = [
  {
    id: 'completo',
    title: 'Paquete Completo de Diseño ($2,200)',
    price: 2200,
    description: 'Creación de logotipo + etiqueta desde cero con arquitectura visual completa.',
    features: [
      'Propuesta de Identidad y Logotipo vectorial',
      'Diseño frontal y posterior con tipografía artesanal',
      'Cumplimiento estricto NOM-051 y Secretaría de Salud',
      'Entregables en formatos editables (AI, PDF, SVG, PNG)',
      'Render 3D fotorrealista para redes sociales y catálogo',
    ],
  },
  {
    id: 'adaptacion',
    title: 'Adaptación de Etiqueta ($800)',
    price: 800,
    description: 'Ya tengo mi logo, necesito el arte y medidas técnicas para el frasco seleccionado.',
    features: [
      'Montaje de tu logotipo sobre suaje exacto del frasco',
      'Incorporación de código de barras, lote y tabla nutrimental',
      'Alineación cromática para impresión profesional',
      'Archivos listos para prensa digital en alta resolución',
    ],
  },
  {
    id: 'solo_impresion',
    title: 'Solo Impresión de Etiquetas',
    price: 0,
    description: 'Ya tengo el archivo final listo en vector/PDF con suaje y rebase.',
    features: [
      'Revisión técnica de preprensa sin costo',
      'Verificación de curvas y resolución mínima 300 DPI',
      'Impresión directa en rollo o planilla',
    ],
  },
];

export const SUBSTRATES: SubstrateOption[] = [
  {
    id: 'bopp',
    name: 'BOPP Transparente Pluvial',
    subtitle: 'Polipropileno Biorientado Ultra Claro',
    unitPrice: 4.5,
    shortDesc: 'Plástico transparente de alta resistencia al agua y aceites. Ideal para frascos de vidrio.',
    explanation:
      'El BOPP Transparente permite ver el color natural de tu miel o salsa a través de la etiqueta sin que el papel se rompa si se moja. Su adhesivo acrílico grado industrial soporta humedad constante, refrigeración y contacto directo con aceites o salsas picantes.',
    bestFor: 'Mieles ámbar, salsas gourmet, jaleas translúcidas y frascos de vidrio premium.',
    resistance: {
      water: 5,
      oil: 5,
      sunlight: 4,
    },
    sampleImage: './assets/images/etiquetas_soporte.jpg',
  },
  {
    id: 'couche',
    name: 'Papel Couché Adhesivo',
    subtitle: 'Acabado Satinado Mate o Brillo Espejo',
    unitPrice: 3.0,
    shortDesc: 'Opción económica con excelente definición fotográfica de color para productos secos o en anaquel.',
    explanation:
      'El papel Couché es el estándar comercial de alta fidelidad cromática. Ofrece una nitidez impecable en textos pequeños, códigos de barras y degradados vivos. Incluye un barniz UV protector para evitar rayaduras durante la manipulación y transporte en caja.',
    bestFor: 'Productos con identidad gráfica colorida, dulces, botanas, café y conservas de anaquel seco.',
    resistance: {
      water: 3,
      oil: 3,
      sunlight: 4,
    },
    sampleImage: './assets/images/etiquetas_soporte.jpg',
  },
  {
    id: 'kraft',
    name: 'Papel Kraft Texturizado',
    subtitle: 'Fibras Naturales Orgánicas Reciclables',
    unitPrice: 4.0,
    shortDesc: 'Papel rústico café con textura táctil, ideal para transmitir un origen 100% ecológico y artesanal.',
    explanation:
      'El papel Kraft texturizado comunica autenticidad campesina, tradición y sustentabilidad desde el primer contacto táctil. Su tono marrón cálido y fibras visibles generan una conexión emocional inmediata con consumidores que buscan productos agroecológicos libres de químicos.',
    bestFor: 'Mieles de monte virgen, café de especialidad, jabones botánicos y productos con sello artesanal potosino.',
    resistance: {
      water: 2,
      oil: 3,
      sunlight: 5,
    },
    sampleImage: './assets/images/etiquetas_soporte.jpg',
  },
];

export const INITIAL_FORM_DATA: FormData = {
  // BLOQUE 1: Diagnóstico y Perfil de Negocio
  clientName: 'María Gutiérrez',
  brandName: 'Salsas La Potosina',
  location: 'San Luis Potosí, S.L.P.',
  phone: '4441234567',
  industry: 'salsas',
  customIndustryText: '',
  businessStory: 'Queremos destacar una receta tradicional familiar con chile cascabel y ajo tostado, combinando la identidad potosina con un toque contemporáneo para diferenciarnos en anaquel.',
  targetAudience: 'supermercados',
  logoStatus: 'no_logo',
  logoFileName: '',

  // BLOQUE 2: Envasado y Especificación Técnica
  containerId: 'cilindrico',
  selectedCapacity: '500 g',
  customContainerDimensions: {
    height: '14.5',
    diameter: '7.2',
    material: 'Vidrio',
  },
  volumeTier: 'muestra',
  customQuantity: 50,
  includeHoney: false,

  // BLOQUE 3: Paquetes Gráficos, NOM-051 y Cierre
  designService: 'completo',
  labelSubstrate: 'bopp',
  coucheFinish: 'brillo',
  nom051Table: true,
  healthWarningSeals: true,
  barcodeLot: true,
  originCertificationSeal: true,

  // Notas Internas del Diseñador
  designerName: 'Armando (Director Creativo)',
  callNotes: 'Cliente muy interesado en posicionar en tiendas de autoservicio regionales. Requiere especial cuidado en la tabla nutrimental y sellos.',
  internalPriority: 'alta',
};

// GUIONES DE LLAMADA ESTRUCTURADOS (PROMPTERS)
export const CALL_SCRIPTS = {
  bloque1: {
    title: 'Bloque 1: Diagnóstico y Perfil de Negocio',
    objective: 'Establecer empatía, identificar producto, historia de marca y canal comercial.',
    prompterSpeech:
      '¡Hola! Hablas a Estudio Hexagonal. Con gusto te atiendo. Platícame, ¿cuál es el nombre de tu marca o negocio y desde qué municipio nos llamas? ¿Qué producto comercializas (miel, salsas, mermeladas, jabones, café)? ¿Quién es tu cliente principal (tiendas locales, supermercados, venta directa) y cuál es la historia que quieres transmitir en tu empaque?',
    designerCues: [
      'Si el cliente no tiene nombre claro, sugiere nombres alusivos a su región potosina o tradición familiar.',
      'Pregunta si ya cuentan con logotipo vectorial o si debemos crearlo desde cero (Paquete Completo).',
      'Anota palabras clave emocionales para que el equipo creativo las use en el concepto gráfico.',
    ],
  },
  bloque2: {
    title: 'Bloque 2: Envasado y Especificación Técnica',
    objective: 'Definir el envase ideal, capacidad adecuada y volumen inicial de piezas.',
    prompterSpeech:
      'Excelente. Para ese tipo de producto, ¿ya cuentas con tu propio frasco o te gustaría cotizar nuestros envases de vidrio (tarros hexagonales, mieleros, cilíndricos) o PET? ¿Qué volumen o cantidad de piezas tienes en mente para este tiraje? Y en caso de ser miel, ¿requieres el frasco lleno listo para venta o solo el contenedor vacío?',
    designerCues: [
      'Para salsas calientes o conservas en baño maría: Recomienda Frasco Cilíndrico de vidrio hermético.',
      'Para mieles gourmet o cremas: Recomienda Tarro Hexagonal (350g o 500g).',
      'Para mayoreo familiar: Recomienda Tarro Mielero Clásico de 1.3 kg.',
      'Explica el escalamiento de precios: 10% de descuento en caja mayorista (50-200 pzas) y 20% en producción masiva (+500 pzas).',
    ],
  },
  bloque3: {
    title: 'Bloque 3: Paquetes Gráficos, NOM-051 y Cierre de Cotización',
    objective: 'Explicar material de etiqueta, cumplimiento normativo y pactar anticipo bancario.',
    prompterSpeech:
      'Perfecto. Para la etiqueta, manejamos acabados como papel transparente resistente al agua (BOPP), couché brillante o kraft artesanal. Además, nos encargamos de que tu empaque cumpla con la norma NOM-051 (tabla nutrimental y sellos) para que puedas vender sin problemas. Te desgloso tu paquete: el total estimado es de $X,XXX MXN. Te envío este resumen a tu WhatsApp con los datos de depósito para apartar tu material e iniciar los primeros bocetos.',
    designerCues: [
      'Recomienda BOPP si el frasco estará en refrigeración o en contacto con aceites/salsas.',
      'Recomienda Kraft si busca proyectar un origen 100% orgánico o artesanal.',
      'Confirma que el cliente tenga WhatsApp abierto para enviarle la ficha y los datos bancarios.',
      'Menciona que el anticipo del 50% aparta la fecha de entrega y arranca los primeros bocetos en 3 a 5 días.',
    ],
  },
};

export function calculateQuotation(data: FormData): QuoteCalculation {
  const container = CONTAINER_SPECS.find((c) => c.id === data.containerId) || CONTAINER_SPECS[0];
  const substrate = SUBSTRATES.find((s) => s.id === data.labelSubstrate) || SUBSTRATES[0];
  const service = DESIGN_SERVICES.find((s) => s.id === data.designService) || DESIGN_SERVICES[0];

  const qty = Math.max(12, data.customQuantity || 50);

  // Container Unit Cost
  const containerUnitCost = container.id === 'propio' ? 0 : (container.pricesByCapacity[data.selectedCapacity] ?? 19.0);
  const containersTotal = containerUnitCost * qty;

  // Honey filling cost (if applicable and apicola)
  let honeyUnitCost = 0;
  if (data.industry === 'apicola' && data.includeHoney) {
    honeyUnitCost = HONEY_PRICES_BY_CAPACITY[data.selectedCapacity] || 55.0;
  }
  const honeyTotal = honeyUnitCost * qty;

  // Design Fee
  const designFee = service.price;

  // Label Substrate Printing Cost per piece
  const labelUnitCost = substrate.unitPrice;
  const labelsTotal = labelUnitCost * qty;

  // Fixed sample kit / prepress setup fee ($75 MXN for base proof)
  const sampleKitFee = 75;

  // Volume discount rate applied on container + label production
  let volumeDiscountRate = 0;
  if (qty >= 500) {
    volumeDiscountRate = 0.20;
  } else if (qty >= 100) {
    volumeDiscountRate = 0.10;
  }
  const productionBaseForDiscount = containersTotal + labelsTotal;
  const volumeDiscountAmount = Math.round(productionBaseForDiscount * volumeDiscountRate);

  // Subtotal & Total Estimated
  const subtotal = containersTotal + honeyTotal + designFee + labelsTotal + sampleKitFee;
  const totalEstimated = subtotal - volumeDiscountAmount;

  // Format strings
  const containerNameFormatted = container.id === 'propio' 
    ? 'Envase Propio del Cliente'
    : `${container.name} (${data.selectedCapacity})`;

  const substrateNameFormatted = substrate.name + (data.labelSubstrate === 'couche' ? ` (${data.coucheFinish})` : '');

  return {
    containersUnitCost: containerUnitCost,
    containersTotal,
    honeyUnitCost,
    honeyTotal,
    designFee,
    labelUnitCost,
    labelsTotal,
    sampleKitFee,
    volumeDiscountRate,
    volumeDiscountAmount,
    subtotal,
    totalEstimated,
    containerNameFormatted,
    designNameFormatted: service.title,
    substrateNameFormatted,
  };
}

export function generateWhatsAppMessage(data: FormData, quote: QuoteCalculation): string {
  const containerText = `${data.customQuantity} pzas ${quote.containerNameFormatted}`;
  const serviceText = `${quote.designNameFormatted} (${quote.substrateNameFormatted})`;
  const honeyText = data.industry === 'apicola' && data.includeHoney ? '\n*- Contenido: Incluye Miel 100% Pura de Abeja envasada y sellada' : '';
  const totalFormatted = `$${quote.totalEstimated.toLocaleString('es-MX')} MXN`;

  return `Hola, ${data.clientName || 'Cliente'}. Te saluda el equipo de Estudio Hexagonal. Acabamos de registrar tu llamada de briefing y cotización técnica:

*- Cliente: ${data.clientName || 'Cliente'}
*- Producto: ${data.brandName || 'Marca'} (${data.location || 'San Luis Potosí'})
*- Envase: ${containerText}${honeyText}
*- Servicio: ${serviceText}
*- Total Estimado: ${totalFormatted}

*Datos bancarios para anticipo del 50%:
Banco: BBVA Bancomer
Beneficiario: Estudio Hexagonal / Grupo Global Agronext
Cuenta / CLABE: 012 700 01234567890 1
Referencia: ${data.brandName ? data.brandName.slice(0, 10).toUpperCase() : 'BRIEF'}

En cuanto nos envíes tu comprobante por este mismo WhatsApp, nuestro equipo creativo arranca tus propuestas de diseño y pruebas de material.`;
}

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_CONTACT_PHONE): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
