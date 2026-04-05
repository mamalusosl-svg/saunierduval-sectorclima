import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saunier Duval - SectorClima',
  description: 'Soluciones en calefacción y agua caliente de Saunier Duval',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://saunierduval.sectorclima.es',
    siteName: 'Saunier Duval',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <header className="border-b border-gray-200 bg-white sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">SD</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Saunier Duval
                  </h1>
                  <p className="text-xs text-gray-500">SectorClima 2026</p>
                </div>
              </div>

              <nav className="hidden md:flex items-center space-x-8">
                <a
                  href="/"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Inicio
                </a>
                <a
                  href="/productos"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Productos
                </a>
                <a
                  href="/sobre-nosotros"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Sobre Nosotros
                </a>
                <a
                  href="/contacto"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Contacto
                </a>
              </nav>

              <button className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Solicitar Presupuesto
              </button>
            </div>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-gray-900 text-gray-300 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="text-white font-bold mb-4">Productos</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/productos/condensacion" className="hover:text-white transition-colors">
                      Calderas de Condensación
                    </a>
                  </li>
                  <li>
                    <a href="/productos/tradicionales" className="hover:text-white transition-colors">
                      Calderas Tradicionales
                    </a>
                  </li>
                  <li>
                    <a href="/productos/combinadas" className="hover:text-white transition-colors">
                      Calderas Combinadas
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-4">Empresa</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/sobre-nosotros" className="hover:text-white transition-colors">
                      Sobre Nosotros
                    </a>
                  </li>
                  <li>
                    <a href="/blog" className="hover:text-white transition-colors">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/trabajar-con-nosotros" className="hover:text-white transition-colors">
                      Carreras
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-4">Soporte</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/faq" className="hover:text-white transition-colors">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="/descargas" className="hover:text-white transition-colors">
                      Descargas
                    </a>
                  </li>
                  <li>
                    <a href="/contacto" className="hover:text-white transition-colors">
                      Contacto
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/politica-privacidad" className="hover:text-white transition-colors">
                      Política de Privacidad
                    </a>
                  </li>
                  <li>
                    <a href="/terminos-condiciones" className="hover:text-white transition-colors">
                      Términos y Condiciones
                    </a>
                  </li>
                  <li>
                    <a href="/cookies" className="hover:text-white transition-colors">
                      Política de Cookies
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 text-center text-sm">
              <p>
                © {new Date().getFullYear()} Saunier Duval - SectorClima. Todos
                los derechos reservados.
              </p>
              <p className="mt-2 text-gray-500">
                Desarrollado por CTO | Soluciones digitales para el sector
                climático
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
