/**
 * Componente de tarjeta de producto
 */

import { Product } from '@/types/products';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const priceWithRenwal = product.pvp.basePrice - 350;

  return (
    <div className="group relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white">
      {/* Header con badges */}
      <div className="relative p-4 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="flex flex-wrap gap-2 mb-3">
          {product.badges.map((badge) => (
            <span
              key={badge.label}
              className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                badge.type === 'renewal'
                  ? 'bg-green-100 text-green-800'
                  : badge.type === 'efficiency'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {badge.label}
            </span>
          ))}
        </div>

        <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-1">{product.model}</p>
        <p className="text-xs text-gray-500 font-mono mt-2">SKU: {product.sku}</p>
      </div>

      {/* Contenido principal */}
      <div className="p-4">
        <p className="text-sm text-gray-700 line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Especificaciones clave */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600 text-xs font-semibold">POTENCIA</p>
            <p className="text-gray-900 font-bold">
              {product.power.min}–{product.power.max} {product.power.unit}
            </p>
          </div>

          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600 text-xs font-semibold">EFICIENCIA</p>
            <p className="text-gray-900 font-bold">{product.efficiency.rating}%</p>
            <p className="text-xs text-blue-600 font-semibold">
              {product.efficiency.ceeFLabel}
            </p>
          </div>

          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600 text-xs font-semibold">RUIDO</p>
            <p className="text-gray-900 font-bold">
              {product.specs.noiseLevel} dB
            </p>
          </div>

          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-600 text-xs font-semibold">TECNOLOGÍA</p>
            <p className="text-gray-900 font-bold text-xs">
              {product.category === 'condensing' ? 'Condensación' : product.category}
            </p>
          </div>
        </div>

        {/* Tecnología */}
        <p className="text-xs text-gray-600 mb-4 italic">
          {product.technology}
        </p>

        {/* Pricing */}
        <div className="border-t border-gray-200 pt-3 mb-4">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-gray-600 font-semibold">PRECIO BASE</p>
              <p className="text-xl font-bold text-gray-900">
                {product.pvp.basePrice.toLocaleString('es-ES', {
                  style: 'currency',
                  currency: product.pvp.currency,
                })}
              </p>
            </div>

            <div className="text-right bg-green-50 p-2 rounded">
              <p className="text-xs text-green-700 font-semibold">
                CON PLAN RENOVE
              </p>
              <p className="text-lg font-bold text-green-700">
                {priceWithRenwal.toLocaleString('es-ES', {
                  style: 'currency',
                  currency: product.pvp.currency,
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={() => onSelect?.(product)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors duration-200"
        >
          Ver detalles
        </button>
        <button className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded transition-colors duration-200">
          Comparar
        </button>
      </div>
    </div>
  );
}
