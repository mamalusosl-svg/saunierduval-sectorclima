import { ProductGrid } from '@/components/ProductGrid';
import { saunierDuvalProducts, getProductsWithRenovalPlan } from '@/data/products';

export const metadata = {
  title: 'Productos - Saunier Duval',
  description: 'Catálogo completo de calderas Saunier Duval 2026',
};

export default function ProductosPage() {
  const withRenovalPlan = getProductsWithRenovalPlan();

  return (
    <>
      {/* Header */}
      <section className="bg-gray-100 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Catálogo de Productos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Descubre toda nuestra gama de calderas de condensación de última
            generación con tecnología inteligente y máxima eficiencia energética.
          </p>
        </div>
      </section>

      {/* Filters & Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {saunierDuvalProducts.length} productos disponibles
            </h2>
            <p className="text-gray-600">
              Todos con Plan Renove 350€ y Clase Energética A+
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors">
              Eficiencia Alta
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors">
              Rango de Potencia
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors">
              Ordenar por precio
            </button>
          </div>
        </div>

        {/* Promotion Banner */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-lg mb-8">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🎉</div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">
                Plan Renove 350€ - 2026
              </h3>
              <p className="text-gray-700">
                Todos nuestros modelos son elegibles. Obtén hasta{' '}
                <strong>350€ de descuento</strong> en tu compra. Disponible con
                instalación certificada. Consulta condiciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <ProductGrid products={saunierDuvalProducts} />
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Comparativa de Modelos
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left p-4 font-bold text-gray-900">
                  Modelo
                </th>
                <th className="text-center p-4 font-bold text-gray-900">
                  Potencia
                </th>
                <th className="text-center p-4 font-bold text-gray-900">
                  Eficiencia
                </th>
                <th className="text-center p-4 font-bold text-gray-900">
                  Ruido
                </th>
                <th className="text-center p-4 font-bold text-gray-900">
                  Precio Base
                </th>
                <th className="text-center p-4 font-bold text-gray-900">
                  Con Renove
                </th>
              </tr>
            </thead>
            <tbody>
              {saunierDuvalProducts.map((product, index) => (
                <tr
                  key={product.id}
                  className={`border-b border-gray-200 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-blue-50 transition-colors`}
                >
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-gray-900">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">{product.model}</p>
                    </div>
                  </td>
                  <td className="text-center p-4 text-gray-700">
                    {product.power.min}–{product.power.max} kW
                  </td>
                  <td className="text-center p-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">
                      {product.efficiency.ceeFLabel}
                    </span>
                  </td>
                  <td className="text-center p-4 text-gray-700">
                    {product.specs.noiseLevel} dB
                  </td>
                  <td className="text-center p-4 text-gray-900 font-bold">
                    {product.pvp.basePrice.toLocaleString('es-ES', {
                      style: 'currency',
                      currency: 'EUR',
                    })}
                  </td>
                  <td className="text-center p-4">
                    <span className="text-green-700 font-bold">
                      {(product.pvp.basePrice - 350).toLocaleString('es-ES', {
                        style: 'currency',
                        currency: 'EUR',
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Preguntas Frecuentes
          </h2>

          <div className="space-y-6">
            {[
              {
                q: '¿Cuál es la diferencia entre los modelos?',
                a: 'ThemaTik es nuestra opción más compacta, ThemaFast Condens Mi 31 incluye IoT avanzado, y Thelia combina versatilidad con excelente relación precio-rendimiento.',
              },
              {
                q: '¿Son todos los modelos elegibles para el Plan Renove?',
                a: 'Sí, todos nuestros modelos 2026 son elegibles para el Plan Renove 350€ con instalación certificada.',
              },
              {
                q: '¿Cuál es la garantía?',
                a: 'Ofrecemos garantía de 10 años en componentes principales y servicio técnico 24/7.',
              },
              {
                q: '¿Qué requisitos de instalación tienen?',
                a: 'Todas nuestras calderas requieren instalación por técnico certificado. Consulta con nuestro equipo de soporte.',
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group border border-gray-200 rounded-lg p-6 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <summary className="font-bold text-gray-900 group-open:text-blue-600">
                  {faq.q}
                </summary>
                <p className="text-gray-700 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
