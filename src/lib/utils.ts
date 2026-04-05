/**
 * Utilidades globales del proyecto
 */

import { Product } from '@/types/products';

/**
 * Formatea un número como moneda
 */
export function formatCurrency(
  amount: number,
  currency: string = 'EUR',
  locale: string = 'es-ES'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Calcula el precio con descuento del Plan Renove
 */
export function getPriceWithRenoval(basePrice: number, discount: number = 350): number {
  return Math.max(0, basePrice - discount);
}

/**
 * Calcula el ahorro en porcentaje
 */
export function calculateSavingsPercent(basePrice: number, discountAmount: number): number {
  return Math.round((discountAmount / basePrice) * 100);
}

/**
 * Filtra productos por potencia
 */
export function filterByPowerRange(
  products: Product[],
  minPower: number,
  maxPower: number
): Product[] {
  return products.filter((product) => {
    const productMaxPower = product.power.max;
    return productMaxPower >= minPower && productMaxPower <= maxPower;
  });
}

/**
 * Filtra productos por eficiencia
 */
export function filterByEfficiency(
  products: Product[],
  minEfficiency: number
): Product[] {
  return products.filter((product) => product.efficiency.rating >= minEfficiency);
}

/**
 * Ordena productos por precio
 */
export function sortByPrice(
  products: Product[],
  direction: 'asc' | 'desc' = 'asc'
): Product[] {
  return [...products].sort((a, b) => {
    const comparison = a.pvp.basePrice - b.pvp.basePrice;
    return direction === 'asc' ? comparison : -comparison;
  });
}

/**
 * Ordena productos por eficiencia
 */
export function sortByEfficiency(
  products: Product[],
  direction: 'asc' | 'desc' = 'desc'
): Product[] {
  return [...products].sort((a, b) => {
    const comparison = a.efficiency.rating - b.efficiency.rating;
    return direction === 'asc' ? comparison : -comparison;
  });
}

/**
 * Obtiene la clase de color para un badge de energía
 */
export function getEnergyBadgeClass(ceeFLabel: string): string {
  const badgeClasses: Record<string, string> = {
    'A+': 'bg-green-100 text-green-800',
    'A': 'bg-green-100 text-green-800',
    'B': 'bg-yellow-100 text-yellow-800',
    'C': 'bg-orange-100 text-orange-800',
    'D': 'bg-red-100 text-red-800',
    'E': 'bg-red-100 text-red-800',
    'F': 'bg-red-100 text-red-800',
    'G': 'bg-red-100 text-red-800',
  };

  return badgeClasses[ceeFLabel] || 'bg-gray-100 text-gray-800';
}

/**
 * Obtiene la clase de color para un badge de tipo
 */
export function getBadgeTypeClass(
  type: 'renewal' | 'efficiency' | 'eco'
): string {
  const typeClasses: Record<string, string> = {
    renewal: 'bg-green-100 text-green-800',
    efficiency: 'bg-blue-100 text-blue-800',
    eco: 'bg-emerald-100 text-emerald-800',
  };

  return typeClasses[type] || 'bg-gray-100 text-gray-800';
}

/**
 * Genera un slug a partir de texto
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Valida un SKU
 */
export function isValidSKU(sku: string): boolean {
  return /^SD-[A-Z0-9]+-\d{4}$/.test(sku);
}

/**
 * Obtiene el año actual
 */
export function getCurrentYear(): number {
  return new Date().getFullYear();
}

/**
 * Formatea una fecha al formato español
 */
export function formatDateES(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Debounce function para búsquedas
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Compila dos objetos
 */
export function mergeObjects<T extends Record<string, any>>(
  obj1: T,
  obj2: Partial<T>
): T {
  return { ...obj1, ...obj2 };
}

/**
 * Valida un email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
