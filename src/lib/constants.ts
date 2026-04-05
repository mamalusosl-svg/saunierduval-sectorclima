/**
 * Constantes globales del proyecto
 */

export const SITE_CONFIG = {
  brand: 'Saunier Duval',
  tagline: 'Soluciones en Calefacción y Agua Caliente',
  description:
    'Plataforma de calderas Saunier Duval - Calefacción inteligente y eficiente',
  url: 'https://saunierduval.sectorclima.es',
  contact: {
    email: 'info@sectorclima.es',
    phone: '+34 900 123 456',
  },
};

export const PRODUCT_CATEGORIES = {
  CONDENSING: 'condensing',
  TRADITIONAL: 'traditional',
  COMBI: 'combi',
} as const;

export const ENERGY_CLASSES = {
  'A+': { label: 'A+', color: 'bg-green-100 text-green-800' },
  'A': { label: 'A', color: 'bg-green-100 text-green-800' },
  'B': { label: 'B', color: 'bg-yellow-100 text-yellow-800' },
  'C': { label: 'C', color: 'bg-yellow-100 text-yellow-800' },
  'D': { label: 'D', color: 'bg-orange-100 text-orange-800' },
} as const;

export const BADGE_TYPES = {
  RENEWAL: 'renewal',
  EFFICIENCY: 'efficiency',
  ECO: 'eco',
} as const;

export const RENEWAL_PLAN = {
  name: 'Plan Renove 350€',
  discount: 350,
  year: 2026,
  description:
    'Obtén hasta 350€ de descuento en calderas de condensación certificadas',
};

export const CURRENCY = {
  symbol: '€',
  code: 'EUR',
  locale: 'es-ES',
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
};

export const FILTERS = {
  POWER_RANGES: [
    { label: '0-20 kW', min: 0, max: 20 },
    { label: '20-35 kW', min: 20, max: 35 },
    { label: '35+ kW', min: 35, max: Infinity },
  ],
  EFFICIENCY_RANGES: [
    { label: '95-97%', min: 95, max: 97 },
    { label: '97-99%', min: 97, max: 99 },
    { label: '99%+', min: 99, max: 100 },
  ],
};

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/productos', label: 'Productos' },
  { href: '/sobre-nosotros', label: 'Sobre Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export const FOOTER_LINKS = {
  PRODUCTS: [
    { href: '/productos/condensacion', label: 'Calderas de Condensación' },
    { href: '/productos/tradicionales', label: 'Calderas Tradicionales' },
    { href: '/productos/combinadas', label: 'Calderas Combinadas' },
  ],
  COMPANY: [
    { href: '/sobre-nosotros', label: 'Sobre Nosotros' },
    { href: '/blog', label: 'Blog' },
    { href: '/trabajar-con-nosotros', label: 'Carreras' },
  ],
  SUPPORT: [
    { href: '/faq', label: 'FAQ' },
    { href: '/descargas', label: 'Descargas' },
    { href: '/contacto', label: 'Contacto' },
  ],
  LEGAL: [
    { href: '/politica-privacidad', label: 'Política de Privacidad' },
    { href: '/terminos-condiciones', label: 'Términos y Condiciones' },
    { href: '/cookies', label: 'Política de Cookies' },
  ],
};
