/**
 * Catálogo de productos Saunier Duval 2026
 * Calderas de condensación de última generación
 */

import { Product, ProductCatalog } from '@/types/products';

export const saunierDuvalProducts: Product[] = [
  {
    id: 'thelia-condens-25',
    name: 'Thelia Condens',
    model: 'Thelia Condens 25',
    sku: 'SD-THELIA-CONDENS-25-2026',
    description: 'Caldera mural compacta con control MiGo app para máximo confort',

    power: {
      min: 12,
      max: 25,
      unit: 'kW',
    },

    efficiency: {
      rating: 97,
      ceeFLabel: 'A',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 1315,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'Control MiGo App',
        type: 'efficiency',
      },
      {
        label: '1-2 Baños',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Condensación inteligente con modulación electrónica',

    specs: {
      noiseLevel: 35,
      efficiency_hs: 93.5,
      efficiency_wh: 91.2,
      weight: 24,
      dimensions: {
        height: 710,
        width: 380,
        depth: 310,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'thema-condens-25',
    name: 'Thema Condens',
    model: 'Thema Condens 25',
    sku: 'SD-THEMA-CONDENS-25-2026',
    description: 'Caldera de condensación con tecnología Start&Hot para agua caliente instantánea',

    power: {
      min: 12,
      max: 25,
      unit: 'kW',
    },

    efficiency: {
      rating: 98,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 1475,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'Agua Caliente Instantánea',
        type: 'efficiency',
      },
      {
        label: 'Start&Hot Technology',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Tecnología Start&Hot con condensación avanzada',

    specs: {
      noiseLevel: 34,
      efficiency_hs: 94.8,
      efficiency_wh: 92.5,
      weight: 26,
      dimensions: {
        height: 720,
        width: 390,
        depth: 320,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'semia-condens-30',
    name: 'Semia Condens',
    model: 'Semia Condens 30',
    sku: 'SD-SEMIA-CONDENS-30-2026',
    description: 'Caldera de condensación de alta potencia con bomba de alta eficiencia',

    power: {
      min: 15,
      max: 30,
      unit: 'kW',
    },

    efficiency: {
      rating: 98,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 1435,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'Bomba Premium',
        type: 'efficiency',
      },
      {
        label: '2 Baños',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Condensación con bomba de circulación ultra-eficiente',

    specs: {
      noiseLevel: 33,
      efficiency_hs: 94.5,
      efficiency_wh: 92.3,
      weight: 28,
      dimensions: {
        height: 730,
        width: 395,
        depth: 330,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'thema-condens-mi-26',
    name: 'Thema Condens MI',
    model: 'Thema Condens MI 26',
    sku: 'SD-THEMA-MI-26-2026',
    description: 'Caldera con interfaz digital y control táctil para experiencia moderna',

    power: {
      min: 12,
      max: 26,
      unit: 'kW',
    },

    efficiency: {
      rating: 98,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 1765,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'Pantalla Táctil',
        type: 'efficiency',
      },
      {
        label: '14.7 L/min',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Interfaz digital inteligente con modulación automática',

    specs: {
      noiseLevel: 32,
      efficiency_hs: 95.2,
      efficiency_wh: 93.1,
      weight: 30,
      dimensions: {
        height: 750,
        width: 410,
        depth: 340,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'thema-condens-mi-31',
    name: 'Thema Condens MI',
    model: 'Thema Condens MI 31',
    sku: 'SD-THEMA-MI-31-2026',
    description: 'Caldera de condensación de alto rendimiento con ajuste de combustión automático',

    power: {
      min: 15,
      max: 31,
      unit: 'kW',
    },

    efficiency: {
      rating: 99,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 1965,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'Combustión Automática',
        type: 'efficiency',
      },
      {
        label: '17.8 L/min',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Ajuste automático de combustión con condensación avanzada',

    specs: {
      noiseLevel: 32,
      efficiency_hs: 95.8,
      efficiency_wh: 94.2,
      weight: 32,
      dimensions: {
        height: 780,
        width: 415,
        depth: 350,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'themafast-condens-mi-31',
    name: 'Thema Fast Condens MI',
    model: 'Thema Fast Condens MI 31',
    sku: 'SD-THEMAFAST-MI31-2026',
    description: 'Caldera premium con tecnología MicroFast 3.0 para agua caliente instantánea',

    power: {
      min: 15,
      max: 31,
      unit: 'kW',
    },

    efficiency: {
      rating: 99,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 2245,
      currency: 'EUR',
      year: 2026,
    },

    badges: [
      {
        label: 'Plan Renove 350€',
        type: 'renewal',
        discount: '350',
      },
      {
        label: 'MicroFast 3.0',
        type: 'efficiency',
      },
      {
        label: 'Más Vendida',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Tecnología MicroFast 3.0 con condensación premix',

    specs: {
      noiseLevel: 31,
      efficiency_hs: 96.2,
      efficiency_wh: 94.8,
      weight: 35,
      dimensions: {
        height: 810,
        width: 425,
        depth: 360,
      },
    },

    availability: 'in-stock',
  },
];

export const productCatalog: ProductCatalog = {
  brand: 'Saunier Duval',
  year: 2026,
  products: saunierDuvalProducts,
  lastUpdated: new Date('2026-04-05').toISOString(),
};

/**
 * Funciones utilitarias para el catálogo
 */

export function getProductBySku(sku: string): Product | undefined {
  return saunierDuvalProducts.find((product) => product.sku === sku);
}

export function getProductById(id: string): Product | undefined {
  return saunierDuvalProducts.find((product) => product.id === id);
}

export function getProductsByCategory(
  category: Product['category']
): Product[] {
  return saunierDuvalProducts.filter((product) => product.category === category);
}

export function getProductsWithRenovalPlan(): Product[] {
  return saunierDuvalProducts.filter((product) =>
    product.badges.some((badge) => badge.type === 'renewal')
  );
}

export function calculatePriceWithRenovalPlan(basePrice: number): number {
  return basePrice - 350;
}
