/**
 * Catálogo de productos Saunier Duval 2026
 * Calderas de condensación de última generación
 */

import { Product, ProductCatalog } from '@/types/products';

export const saunierDuvalProducts: Product[] = [
  {
    id: 'thematik-24',
    name: 'ThemaTik',
    model: 'ThemaTik 24',
    sku: 'SD-THEMATIK-24-2026',
    description: 'Caldera de condensación compacta con tecnología modular inteligente para máxima eficiencia energética',

    power: {
      min: 12,
      max: 24,
      unit: 'kW',
    },

    efficiency: {
      rating: 98,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 2850,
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
        label: 'Clase Energética A+',
        type: 'efficiency',
      },
      {
        label: 'Eco-Design Ready',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Condensación avanzada con modulación electrónica',

    specs: {
      noiseLevel: 34,
      efficiency_hs: 94.2,
      efficiency_wh: 92.5,
      weight: 28,
      dimensions: {
        height: 750,
        width: 400,
        depth: 340,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'themafast-condens-mi-31',
    name: 'ThemaFast Condens Mi 31',
    model: 'ThemaFast Condens Mi 31',
    sku: 'SD-THEMAFAST-MI31-2026',
    description: 'Caldera de condensación de alto rendimiento con conectividad IoT integrada y control remoto',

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
      basePrice: 3450,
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
        label: 'Clase Energética A+',
        type: 'efficiency',
      },
      {
        label: 'Smart IoT Control',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Condensación premix con quemador modular intelligent',

    specs: {
      noiseLevel: 32,
      efficiency_hs: 95.8,
      efficiency_wh: 94.2,
      weight: 35,
      dimensions: {
        height: 800,
        width: 420,
        depth: 360,
      },
    },

    availability: 'in-stock',
  },

  {
    id: 'thelia-25',
    name: 'Thelia',
    model: 'Thelia 25',
    sku: 'SD-THELIA-25-2026',
    description: 'Caldera mural de condensación versátil con integración domótica y sistema de seguridad avanzada',

    power: {
      min: 12,
      max: 25,
      unit: 'kW',
    },

    efficiency: {
      rating: 97,
      ceeFLabel: 'A+',
      energyClass: 'High',
    },

    pvp: {
      basePrice: 2550,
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
        label: 'Clase Energética A+',
        type: 'efficiency',
      },
      {
        label: 'Domótica Compatible',
        type: 'eco',
      },
    ],

    category: 'condensing',
    technology: 'Condensación de tubo de calor optimizado',

    specs: {
      noiseLevel: 35,
      efficiency_hs: 93.8,
      efficiency_wh: 91.5,
      weight: 26,
      dimensions: {
        height: 720,
        width: 380,
        depth: 320,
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
