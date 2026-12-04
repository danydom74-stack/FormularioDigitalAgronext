export type IndustryId = 
  | 'apicola' 
  | 'salsas' 
  | 'conservas' 
  | 'cosmetica' 
  | 'cafe' 
  | 'licores' 
  | 'otro';

export interface IndustryOption {
  id: IndustryId;
  label: string;
  icon: string;
  description: string;
  isApicola?: boolean;
}

export type ContainerId = 
  | 'hexagonal' 
  | 'mielero' 
  | 'cilindrico' 
  | 'osito' 
  | 'propio';

export interface ContainerSpec {
  id: ContainerId;
  name: string;
  capacities: string[];
  defaultCapacity: string;
  description: string;
  idealFor: string;
  material: string;
  closureType: string;
  image: string;
  pricesByCapacity: Record<string, number>;
}

export type VolumeTierId = 'muestra' | 'mayorista' | 'masiva';

export interface VolumeTierOption {
  id: VolumeTierId;
  name: string;
  rangeLabel: string;
  min: number;
  max: number;
  defaultQty: number;
  discountPercent: number;
  badge: string;
}

export type DesignServiceId = 'completo' | 'adaptacion' | 'solo_impresion';

export interface DesignServiceOption {
  id: DesignServiceId;
  title: string;
  price: number;
  description: string;
  features: string[];
}

export type SubstrateId = 'bopp' | 'couche' | 'kraft';

export interface SubstrateOption {
  id: SubstrateId;
  name: string;
  subtitle: string;
  unitPrice: number;
  shortDesc: string;
  explanation: string;
  bestFor: string;
  resistance: {
    water: number; // 1-5
    oil: number; // 1-5
    sunlight: number; // 1-5
  };
  sampleImage: string;
}

export type ColorPaletteId = 'calidos' | 'botanicos' | 'elegantes' | 'tradicionales';

export interface ColorPaletteOption {
  id: ColorPaletteId;
  label: string;
  description: string;
  swatches: string[];
}

export type TargetAudienceId = 'tianguis' | 'organicas' | 'supermercados' | 'redes';

export interface TargetAudienceOption {
  id: TargetAudienceId;
  label: string;
  detail: string;
  channelName: string;
}

export type LogoStatusId = 'no_logo' | 'tiene_logo' | 'rediseño';

export interface FormData {
  // BLOQUE 1: Diagnóstico y Perfil de Negocio
  clientName: string;
  brandName: string;
  location: string;
  phone: string;
  industry: IndustryId;
  customIndustryText: string;
  businessStory: string;
  targetAudience: TargetAudienceId;
  logoStatus: LogoStatusId;
  logoFileName?: string;

  // BLOQUE 2: Envasado y Especificación Técnica
  containerId: ContainerId;
  selectedCapacity: string;
  customContainerDimensions: {
    height: string;
    diameter: string;
    material: string;
  };
  volumeTier: VolumeTierId;
  customQuantity: number;
  includeHoney: boolean;

  // BLOQUE 3: Paquetes Gráficos, NOM-051 y Cierre
  designService: DesignServiceId;
  labelSubstrate: SubstrateId;
  coucheFinish: 'mate' | 'brillo';
  nom051Table: boolean;
  healthWarningSeals: boolean;
  barcodeLot: boolean;
  originCertificationSeal: boolean;

  // Notas Internas del Diseñador durante la llamada
  designerName: string;
  callNotes: string;
  internalPriority: 'alta' | 'media' | 'normal';
}

export interface QuoteCalculation {
  containersUnitCost: number;
  containersTotal: number;
  honeyUnitCost: number;
  honeyTotal: number;
  designFee: number;
  labelUnitCost: number;
  labelsTotal: number;
  sampleKitFee: number;
  volumeDiscountRate: number;
  volumeDiscountAmount: number;
  subtotal: number;
  totalEstimated: number;
  containerNameFormatted: string;
  designNameFormatted: string;
  substrateNameFormatted: string;
}
