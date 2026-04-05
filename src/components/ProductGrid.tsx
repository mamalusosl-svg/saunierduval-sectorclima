/**
 * Grid de productos
 */

'use client';

import { Product } from '@/types/products';
import { ProductCard } from './ProductCard';
import { useState } from 'react';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={setSelectedProduct}
          />
        ))}
      </div>

      {/* Modal de detalles (opcional) */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                <p className="text-gray-600">{selectedProduct.model}</p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-gray-500 hover:text-gray-700 font-bold text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-gray-700">SKU</p>
                <p className="font-mono text-gray-900">{selectedProduct.sku}</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Disponibilidad</p>
                <p className="text-gray-900 capitalize">
                  {selectedProduct.availability}
                </p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Potencia</p>
                <p className="text-gray-900">
                  {selectedProduct.power.min}–{selectedProduct.power.max}{' '}
                  {selectedProduct.power.unit}
                </p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Eficiencia Estacional</p>
                <p className="text-gray-900">
                  {selectedProduct.specs.efficiency_hs}%
                </p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Peso</p>
                <p className="text-gray-900">{selectedProduct.specs.weight} kg</p>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Nivel de ruido</p>
                <p className="text-gray-900">{selectedProduct.specs.noiseLevel} dB</p>
              </div>
            </div>

            {selectedProduct.specs.dimensions && (
              <div className="mt-4 p-3 bg-gray-50 rounded">
                <p className="font-semibold text-gray-700 mb-2">Dimensiones</p>
                <p className="text-sm text-gray-900">
                  Alto: {selectedProduct.specs.dimensions.height}mm | Ancho:{' '}
                  {selectedProduct.specs.dimensions.width}mm | Fondo:{' '}
                  {selectedProduct.specs.dimensions.depth}mm
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
