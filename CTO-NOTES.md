# CTO Notes - Saunier Duval SectorClima 2026

## Visión General del Proyecto

Este es un proyecto de **comercio electrónico B2B/B2C** para la venta de calderas Saunier Duval, enfocado en:

1. **Presentación profesional** del catálogo de productos 2026
2. **Maximización de conversiones** mediante información clara y precios competitivos
3. **Optimización SEO** para búsquedas relacionadas con calderas y calefacción
4. **Plan Renove 350€** como principal punto de venta

---

## Stack Tecnológico Elegido

### **Frontend**
- **Next.js 15** (App Router): Framework React con SSR/SSG
- **TypeScript**: Type-safety en todo el proyecto
- **Tailwind CSS**: Utility-first CSS framework
- **React 19**: Latest version con Server Components

### **Backend**
- **Next.js API Routes** (inicialmente)
- **PostgreSQL**: Para datos persistentes (futura integración)
- **Authentication**: NextAuth.js (planeado)

### **DevOps**
- **Vercel**: Hosting y CI/CD
- **Docker**: Containerización
- **GitHub Actions**: Automatización de tests y builds

### **Monitoreo**
- **Sentry**: Error tracking
- **Google Analytics 4**: Análisis de usuario
- **Plausible**: Privacy-first analytics (alternativa)

---

## Decisiones Arquitectónicas

### ✅ **Por qué Next.js 15 + App Router**
- SSG para páginas estáticas (productos)
- Rendimiento optimizado con ISR
- API routes built-in
- Excelente SEO out-of-the-box

### ✅ **Por qué TypeScript desde el inicio**
- Type-safety previene bugs
- Mejor DX para el equipo
- Facilita refactoring futuro
- Documentación automática

### ✅ **Por qué Tailwind CSS**
- Desarrollo rápido
- Consistencia de diseño
- Facilita dark mode
- Build optimizado con purge

### ✅ **Por qué estructura modular**
```
src/
  components/   # Reutilizables
  app/          # Páginas y rutas
  lib/          # Utilidades y helpers
  types/        # Definiciones TS
  data/         # Datos estáticos
  hooks/        # Custom hooks (futuro)
```

---

## Catálogo de Productos - Decisiones

### **Modelos Seleccionados (2026)**

| Modelo | Posicionamiento | Precio | Target |
|--------|-----------------|--------|--------|
| **ThemaTik** | Entrada/Básico | €2,850 | Hogares pequeños |
| **ThemaFast Condens Mi 31** | Premium/IoT | €3,450 | Tech-savvy users |
| **Thelia** | Intermedio | €2,550 | Relación P/C |

### **Criterios de Selección**
✅ Máxima eficiencia (97-99%)
✅ Elegibles para Plan Renove 350€
✅ Tecnología condensación (A+)
✅ Cobertura de potencias: 12-31 kW
✅ Diferenciación clara entre modelos

---

## Funcionalidades MVP (v1.0)

### **Tier 1: Críticas** ✅
- [x] Homepage con hero section
- [x] Catálogo de 3 modelos
- [x] ProductCard con especificaciones
- [x] Cálculo de precio con Plan Renove
- [x] Página de detalles de productos
- [x] Footer con links
- [x] Responsive design

### **Tier 2: Importantes** (v1.1)
- [ ] Búsqueda y filtros avanzados
- [ ] Comparativa de modelos (table)
- [ ] Newsletter signup
- [ ] FAQ dinámico
- [ ] Testimonialist slider

### **Tier 3: Mejoras** (v1.2+)
- [ ] Blog de artículos
- [ ] Galería de instalaciones
- [ ] Sistema de presupuestos
- [ ] Chat en vivo
- [ ] Integración Stripe/PayPal
- [ ] Dashboard de usuario

---

## Roadmap técnico

### **Q2 2026 (Ahora)**
```
✅ Estructura base Next.js
✅ Componentes de UI
✅ Catálogo estático
🔲 Tests unitarios
🔲 CI/CD pipeline
```

### **Q3 2026**
```
🔲 API REST /api/products
🔲 Base de datos PostgreSQL
🔲 Autenticación usuarios
🔲 Sistema de pedidos
```

### **Q4 2026**
```
🔲 Integración pagos
🔲 Admin dashboard
🔲 Email marketing
🔲 Analytics avanzados
```

---

## Métricas de Éxito

### **Negocio**
- Conversión: Objetivo 3-5%
- AOV (Ticket medio): €3,000+
- ROAS: 4:1 mínimo
- Tiempo en página: >2 min

### **Técnica**
- Lighthouse Score: 90+
- Core Web Vitals: Green
- Uptime: 99.9%
- Seguridad: A+ en SSL Labs

---

## Seguridad y Compliance

### **Implementado**
- ✅ CSP headers
- ✅ X-Frame-Options
- ✅ HTTPS only
- ✅ Sanitización de inputs

### **Planeado**
- 🔲 GDPR compliance
- 🔲 CCPA compliance
- 🔲 PCI-DSS (para pagos)
- 🔲 SOC 2 audit

---

## Performance Targets

| Métrica | Target | Actual |
|---------|--------|--------|
| First Contentful Paint | <1.5s | - |
| Largest Contentful Paint | <2.5s | - |
| Cumulative Layout Shift | <0.1 | - |
| Time to Interactive | <3.5s | - |

---

## Estrategia de SEO

### **Keywords Objetivo**
- "Calderas condensación España"
- "Saunier Duval 2026"
- "Plan Renove 350€"
- "Calefacción eficiente"
- "Calderas A+"

### **Tácticas**
1. **Estructura Datos**: Schema.org para products
2. **Meta Tags**: Dinámicos por página
3. **Sitemap**: Generado automáticamente
4. **Open Graph**: Preparado para redes
5. **Breadcrumbs**: Navegación clara

---

## Instrucciones para el Equipo

### **Onboarding**
```bash
1. npm install
2. npm run dev
3. Abrir http://localhost:3000
4. Editar productos en src/data/products.ts
```

### **Convenciones de Código**
```typescript
// Nombres de componentes: PascalCase
export function ProductCard() { }

// Nombres de funciones: camelCase
export function formatCurrency() { }

// Constantes: UPPER_SNAKE_CASE
const MAX_PRODUCTS = 100;

// Tipos: PascalCase
interface Product { }
type BadgeType = 'renewal' | 'efficiency';
```

### **Git Workflow**
```bash
git checkout -b feature/nueva-feature
# Hacer cambios...
git add .
git commit -m "feat: descripción clara"
git push origin feature/nueva-feature
# Crear PR en GitHub
```

---

## Recursos Externos

### **Documentación**
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

### **Herramientas**
- [Figma Design](https://figma.com) - Para mockups
- [Postman](https://postman.com) - Para API testing
- [Vercel Dashboard](https://vercel.com) - Para deployments

### **Contactos CTO**
- **Email:** cto@sectorclima.es
- **Slack:** #saunier-duval
- **Reuniones:** Martes 10:00 AM

---

## FAQ Técnicas Frecuentes

### **¿Cómo agregar un nuevo producto?**
Editar `src/data/products.ts` y añadir objeto a array `saunierDuvalProducts`.

### **¿Cómo cambiar precios?**
Editar propiedad `pvp.basePrice` en el producto. El descuento se calcula automáticamente.

### **¿Cómo modificar el Plan Renove?**
Cambiar `RENEWAL_PLAN.discount` en `src/lib/constants.ts`.

### **¿Cómo agregar una página nueva?**
Crear archivo `.tsx` en `src/app/nueva-pagina/page.tsx` con layout automático.

### **¿Cómo hacer deploy?**
Push a `main` → Vercel deploya automáticamente.

---

## Notas Finales

Este proyecto está diseñado para **escalabilidad y mantenibilidad**. La estructura modular permite:

- ✅ Agregar nuevos productos sin cambiar código
- ✅ Implementar nuevas funcionalidades rápidamente
- ✅ Onboarding fácil para nuevos developers
- ✅ Testing y debugging simplificados
- ✅ Performance y SEO optimizados

**Status:** Listo para desarrollo 🚀

---

*Documento actualizado: Abril 2026*
*Versión: 1.0*
