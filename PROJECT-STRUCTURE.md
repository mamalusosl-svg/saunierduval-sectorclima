# Estructura del Proyecto - Saunier Duval SectorClima 2026

## 📁 Árbol Completo del Proyecto

```
saunierduval-sectorclima/
│
├── 📂 src/                          # Código fuente principal
│   │
│   ├── 📂 app/                      # Next.js App Router
│   │   ├── 📄 layout.tsx            # Layout principal con header/footer
│   │   ├── 📄 page.tsx              # Homepage con hero + catálogo
│   │   ├── 📄 globals.css           # Estilos globales y Tailwind
│   │   │
│   │   └── 📂 productos/
│   │       ├── 📄 page.tsx          # Página de catálogo completo
│   │       └── 📄 layout.tsx        # Layout específico (futuro)
│   │
│   ├── 📂 components/               # Componentes React reutilizables
│   │   ├── 📄 ProductCard.tsx       # Tarjeta individual de producto
│   │   ├── 📄 ProductGrid.tsx       # Grid con modal de detalles
│   │   ├── 📄 Header.tsx            # (Futuro) Componente header
│   │   ├── 📄 Footer.tsx            # (Futuro) Componente footer
│   │   └── 📄 SearchBar.tsx         # (Futuro) Buscador con filtros
│   │
│   ├── 📂 types/                    # Definiciones TypeScript
│   │   ├── 📄 products.ts           # Tipos para productos
│   │   ├── 📄 user.ts               # (Futuro) Tipos de usuario
│   │   └── 📄 index.ts              # Exportaciones unificadas
│   │
│   ├── 📂 data/                     # Datos estáticos
│   │   ├── 📄 products.ts           # Array de 3 calderas + funciones
│   │   ├── 📄 testimonials.ts       # (Futuro) Testimonios
│   │   └── 📄 faqs.ts               # (Futuro) Preguntas frecuentes
│   │
│   ├── 📂 lib/                      # Funciones utilitarias
│   │   ├── 📄 constants.ts          # Configuraciones globales
│   │   ├── 📄 utils.ts              # Funciones auxiliares
│   │   ├── 📄 api-config.ts         # (Futuro) Config de APIs
│   │   └── 📄 validators.ts         # (Futuro) Validadores
│   │
│   ├── 📂 hooks/                    # Custom React Hooks
│   │   ├── 📄 useProducts.ts        # (Futuro) Hook para productos
│   │   ├── 📄 useFilters.ts         # (Futuro) Hook para filtros
│   │   └── 📄 useCart.ts            # (Futuro) Hook para carrito
│   │
│   └── 📂 styles/                   # Estilos adicionales
│       ├── 📄 variables.css         # Variables CSS personalizadas
│       └── 📄 animations.css        # Animaciones reutilizables
│
├── 📂 public/                       # Assets estáticos
│   ├── 📄 favicon.ico               # Icono de sitio
│   ├── 📂 images/                   # Imágenes de productos
│   │   ├── 📄 thematik.jpg
│   │   ├── 📄 themafast.jpg
│   │   └── 📄 thelia.jpg
│   │
│   ├── 📂 icons/                    # Iconos SVG
│   └── 📂 documents/                # PDFs de especificaciones
│
├── 📂 __tests__/                    # Tests unitarios e integración
│   ├── 📂 unit/                     # Tests unitarios
│   │   ├── 📄 utils.test.ts
│   │   └── 📄 constants.test.ts
│   │
│   └── 📂 integration/              # Tests de integración
│       └── 📄 products.test.ts
│
├── 📂 .github/                      # Configuración GitHub
│   └── 📂 workflows/                # Acciones CI/CD
│       ├── 📄 test.yml              # Tests automáticos
│       └── 📄 deploy.yml            # Deploy automático
│
├── 📄 .env.example                  # Variables de entorno (template)
├── 📄 .eslintrc.json                # Configuración ESLint
├── 📄 .gitignore                    # Archivos ignorados por Git
├── 📄 .prettierrc                   # Configuración Prettier
├── 📄 Dockerfile                    # Configuración Docker
├── 📄 docker-compose.yml            # Composición Docker para desarrollo
├── 📄 jest.config.js                # Configuración Jest para tests
├── 📄 next.config.js                # Configuración Next.js
├── 📄 package.json                  # Dependencias y scripts
├── 📄 package-lock.json             # Lock de dependencias
├── 📄 postcss.config.js             # Configuración PostCSS/Tailwind
├── 📄 tailwind.config.js            # Configuración Tailwind CSS
├── 📄 tsconfig.json                 # Configuración TypeScript
│
├── 📄 README.md                     # Documentación principal
├── 📄 PROJECT-STRUCTURE.md          # Este archivo
├── 📄 CTO-NOTES.md                  # Notas técnicas del CTO
└── 📄 LICENSE                       # Licencia MIT

```

---

## 🎯 Carpetas Principales

### `src/app/` - App Router (Next.js 15)
Contiene la estructura de rutas y páginas principales.
```
/                 → Homepage con catálogo
/productos        → Catálogo completo
/productos/:id    → (Futuro) Detalle de producto
/sobre-nosotros   → (Futuro) Acerca de
/contacto         → (Futuro) Formulario contacto
```

### `src/components/` - Componentes React
Componentes reutilizables y específicos:
- **ProductCard**: Tarjeta individual (nombre, SKU, precio, badges)
- **ProductGrid**: Grid responsivo con modal
- (Futuro) Componentes de navegación, formularios, etc.

### `src/types/` - TypeScript Interfaces
Definiciones de tipos para type-safety:
```typescript
interface Product { }
interface EnergyBadge { }
interface ProductCatalog { }
```

### `src/data/` - Datos Estáticos
Array de productos con funciones auxiliares:
```typescript
saunierDuvalProducts[]          // Array de 3 calderas
productCatalog                  // Catálogo completo
getProductBySku()               // Búsqueda por SKU
getProductsByCategory()         // Filtro por categoría
```

### `src/lib/` - Utilidades
- **constants.ts**: Configuraciones globales (SITE_CONFIG, RENEWAL_PLAN, etc.)
- **utils.ts**: Funciones auxiliares (formatCurrency, sortByPrice, etc.)

---

## 📊 Productos del Catálogo 2026

### ThemaTik 24
```
├── SKU: SD-THEMATIK-24-2026
├── Potencia: 12-24 kW
├── Eficiencia: 98% (A+)
├── Precio: €2,850 (€2,500 con Renove)
├── Ruido: 34 dB
├── Badges: [Plan Renove 350€, A+, Eco-Design]
└── Tecnología: Condensación modular inteligente
```

### ThemaFast Condens Mi 31
```
├── SKU: SD-THEMAFAST-MI31-2026
├── Potencia: 15-31 kW
├── Eficiencia: 99% (A+)
├── Precio: €3,450 (€3,100 con Renove)
├── Ruido: 32 dB
├── Badges: [Plan Renove 350€, A+, Smart IoT Control]
└── Tecnología: Condensación premix inteligente
```

### Thelia 25
```
├── SKU: SD-THELIA-25-2026
├── Potencia: 12-25 kW
├── Eficiencia: 97% (A+)
├── Precio: €2,550 (€2,200 con Renove)
├── Ruido: 35 dB
├── Badges: [Plan Renove 350€, A+, Domótica Compatible]
└── Tecnología: Condensación tubo de calor
```

---

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────┐
│         src/data/products.ts            │
│  (Array de productos + utilidades)      │
└──────────────────┬──────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
   ┌─────────────┐     ┌────────────────┐
   │  Homepage   │     │ Página         │
   │  (page.tsx) │     │ Productos      │
   └─────────────┘     │ (page.tsx)     │
        │              └────────────────┘
        │                     │
        └──────────┬──────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │   ProductGrid.tsx    │
        │  (Gestión de modal)  │
        └──────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │  ProductCard.tsx     │
        │ (Tarjeta individual) │
        └──────────────────────┘

```

---

## 🛠️ Stack Tecnológico

```
Frontend Layer
├── Next.js 15 (App Router)
├── React 19 (JSX/TSX)
├── TypeScript (Type Safety)
└── Tailwind CSS (Styling)

Build & Dev Tools
├── webpack (bundler)
├── SWC (transpiler rápido)
├── PostCSS (CSS processing)
└── Tailwind (utility CSS)

Testing & Quality
├── Jest (unit tests)
├── React Testing Library
├── ESLint (linting)
└── Prettier (code formatting)

Deployment
├── Vercel (hosting)
├── Docker (containerization)
└── GitHub Actions (CI/CD)
```

---

## 📈 Crecimiento de Features

### Phase 1: MVP (Actual) ✅
```
✅ 3 productos con especificaciones
✅ Plan Renove 350€
✅ Homepage atractiva
✅ Responsive design
✅ SEO basic
```

### Phase 2: Enhanced (v1.1)
```
🔲 Filtros avanzados
🔲 Comparativa de modelos
🔲 Blog articles
🔲 FAQ dinámico
```

### Phase 3: E-commerce (v1.2)
```
🔲 Sistema de usuarios
🔲 Carrito de compra
🔲 Checkout con Stripe
🔲 Ordenes y tracking
```

### Phase 4: Advanced (v2.0)
```
🔲 Dashboard admin
🔲 CMS integrado
🔲 Multi-idioma
🔲 Analytics avanzados
```

---

## 💾 Gestión de Datos

### Estáticos (Actual)
- Array de productos en TypeScript
- Constantes en `constants.ts`
- Datos compilados en build time

### Dinámicos (v1.1)
- PostgreSQL para productos
- Caché con ISR/Revalidation
- API REST `/api/products`

### Real-time (v2.0)
- Prisma ORM
- GraphQL API
- WebSockets para actualizaciones

---

## 🔐 Seguridad

```
Implemented ✅
├── CSP Headers
├── X-Frame-Options
├── HTTPS enforcement
├── Input sanitization
└── Environment variables

Planned 🔲
├── GDPR compliance
├── Rate limiting
├── DDoS protection
├── Regular audits
└── Penetration testing
```

---

## 📱 Responsive Design

```
Mobile (375px)     Tablet (768px)     Desktop (1024px)
├── Full width      ├── 2 columns      ├── 3 columns
├── Stack vertical  ├── Optimized      ├── Full features
└── Touch friendly  │  spacing         └── Ideal layout
                    └── Readable
```

---

## 🚀 Deployment Architecture

```
Development
    ↓
(npm run dev)
    ↓
Testing (local)
    ↓
Git Push to main
    ↓
GitHub Actions
├── Run tests
├── Build Next.js
└── Deploy to Vercel
    ↓
Production
    ↓
(https://saunierduval.sectorclima.es)
```

---

## 📚 Recursos Útiles

### Documentación
- [Next.js App Router](https://nextjs.org/docs/app)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Herramientas
- VS Code + ESLint extension
- Vercel CLI para testing
- Postman para APIs

### Referencias
- [Web Vitals](https://web.dev/vitals/)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 📞 Soporte

Si necesitas ayuda:

1. **Consulta README.md** para setup e instalación
2. **Lee CTO-NOTES.md** para decisiones arquitectónicas
3. **Revisa el código** con comentarios claros
4. **Contacta al CTO** para preguntas complejas

---

**Documento Actualizado:** Abril 2026
**Versión:** 1.0.0
**Status:** 🟢 Listo para Desarrollo

