import { ProductGrid } from '@/components/ProductGrid';
import { saunierDuvalProducts } from '@/data/products';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Soluciones en Calefacción de Última Generación
              </h1>
              <p className="text-lg md:text-xl text-blue-50 mb-8">
                Calderas de condensación Saunier Duval 2026: máxima eficiencia energética con tecnología inteligente
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-bold transition-colors duration-200">
                  Explorar Productos
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-bold transition-colors duration-200">
                  Ver Demo
                </button>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="bg-white bg-opacity-10 rounded-lg p-8 backdrop-blur-sm border border-white border-opacity-20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-10 p-4 rounded-lg text-center">
                    <p className="text-3xl font-bold">99%</p>
                    <p className="text-sm text-blue-100">Eficiencia Máxima</p>
                  </div>
                  <div className="bg-white bg-opacity-10 p-4 rounded-lg text-center">
                    <p className="text-3xl font-bold">3</p>
                    <p className="text-sm text-blue-100">Modelos Premium</p>
                  </div>
                  <div className="bg-white bg-opacity-10 p-4 rounded-lg text-center">
                    <p className="text-3xl font-bold">350€</p>
                    <p className="text-sm text-blue-100">Plan Renove</p>
                  </div>
                  <div className="bg-white bg-opacity-10 p-4 rounded-lg text-center">
                    <p className="text-3xl font-bold">A+</p>
                    <p className="text-sm text-blue-100">Clase Energética</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo de Productos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Catálogo 2026
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl">
            Descubre nuestras calderas de condensación de última generación con
            tecnología inteligente, máxima eficiencia energética y elegibilidad
            para el Plan Renove 350€.
          </p>
        </div>

        <ProductGrid products={saunierDuvalProducts} />
      </section>

      {/* Beneficios Section */}
      <section className="bg-gray-50 py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            ¿Por qué elegir Saunier Duval?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Eficiencia Energética',
                description:
                  'Calderas de condensación con hasta 99% de eficiencia, reduciendo tu consumo energético y facturas.',
                icon: '⚡',
              },
              {
                title: 'Tecnología Inteligente',
                description:
                  'Control remoto IoT integrado, modulación electrónica avanzada y conectividad domótica compatible.',
                icon: '🔗',
              },
              {
                title: 'Plan Renove 350€',
                description:
                  'Todos nuestros modelos son elegibles para el Plan Renove. Obtén hasta 350€ de descuento.',
                icon: '💰',
              },
              {
                title: 'Garantía Completa',
                description:
                  'Garantía de 10 años en componentes principales y servicio técnico 24/7 disponible.',
                icon: '🛡️',
              },
              {
                title: 'Sostenibilidad',
                description:
                  'Certificación Eco-Design Ready. Calderas respetuosas con el medio ambiente.',
                icon: '🌱',
              },
              {
                title: 'Soporte Experto',
                description:
                  'Equipo de especialistas listos para asesorarte en la selección del modelo perfecto.',
                icon: '👨‍💼',
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para modernizar tu calefacción?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Contacta con nuestros expertos para obtener una evaluación
            personalizada y conocer cuánto podrías ahorrar.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-bold transition-colors duration-200">
            Solicitar Presupuesto Gratuito
          </button>
        </div>
      </section>
    </>
  );
}
