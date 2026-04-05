/**
 * Tipos de datos para productos de Saunier Duval
 */

export interface EnergyBadge {
  label: string;
  type: 'renewal' | 'efficiency' | 'eco';
  discount?: string;
}

export interface Product {
  id: string;
  name: string;
  model: string;
  sku: string;
  description: string;

  // Especificaciones técnicas
  power: {
    min: number;
    max: number;
    unit: 'kW';
  };

  efficiency: {
    rating: number; // 0-100
    ceeFLabel: 'A+' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
    energyClass: 'High' | 'Medium' | 'Low';
  };

  // Pricing
  pvp: {
    basePrice: number;
    currency: 'EUR';
    year: number;
  };

  // Badges y promociones
  badges: EnergyBadge[];

  // Categorización
  category: 'condensing' | 'traditional' | 'combi';
  technology: string;

  // Especificaciones adicionales
  specs: {
    noiseLevel?: number; // dB
    efficiency_hs?: number; // Seasonal heating efficiency
    efficiency_wh?: number; // Water heating efficiency
    weight?: number; // kg
    dimensions?: {
      height: number;
      width: number;
      depth: number;
    };
  };

  availability: 'in-stock' | 'pre-order' | 'discontinued';
  image?: string;
}

export interface ProductCatalog {
  brand: string;
  year: number;
  products: Product[];
  lastUpdated: string;
}
