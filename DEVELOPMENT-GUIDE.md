# Guía de Desarrollo - Saunier Duval SectorClima 2026

Una guía rápida para desarrolladores que se integren al proyecto.

---

## 🚀 Inicio Rápido (5 minutos)

```bash
# 1. Clonar y preparar
git clone <repo>
cd saunierduval-sectorclima

# 2. Instalar y ejecutar
npm install
npm run dev

# 3. Abrir en navegador
open http://localhost:3000
```

---

## 📝 Ejemplos de Código

### Agregar un Nuevo Producto

**Archivo:** `src/data/products.ts`

```typescript
{
  id: 'nuevo-modelo',
  name: 'Nuevo Modelo XYZ',
  model: 'XYZ Premium',
  sku: 'SD-XYZ-PREMIUM-2026',
  description: 'Descripción del producto',
  
  power: { min: 20, max: 40, unit: 'kW' },
  efficiency: { rating: 99, ceeFLabel: 'A+', energyClass: 'High' },
  pvp: { basePrice: 3999, currency: 'EUR', year: 2026 },
  
  badges: [
    { label: 'Plan Renove 350€', type: 'renewal', discount: '350' },
    { label: 'Clase Energética A+', type: 'efficiency' },
    { label: 'Smart IoT Control', type: 'eco' },
  ],
  
  category: 'condensing',
  technology: 'Nueva tecnología de condensación',
  
  specs: {
    noiseLevel: 31,
    efficiency_hs: 96.5,
    efficiency_wh: 95.0,
    weight: 40,
    dimensions: { height: 850, width: 450, depth: 370 },
  },
  
  availability: 'in-stock',
}
```

### Usar Datos en un Componente

**Archivo:** `src/app/page.tsx`

```typescript
import { saunierDuvalProducts } from '@/data/products';
import { ProductGrid } from '@/components/ProductGrid';

export default function Home() {
  return (
    <section>
      <h2>Catálogo 2026</h2>
      <ProductGrid products={saunierDuvalProducts} />
    </section>
  );
}
```

### Implementar un Filtro

**Archivo:** `src/app/productos/page.tsx`

```typescript
import { 
  saunierDuvalProducts, 
  getProductsByCategory,
  getProductsWithRenovalPlan 
} from '@/data/products';

export default function ProductosPage() {
  // Obtener solo calderas de condensación
  const condensingProducts = getProductsByCategory('condensing');
  
  // Obtener productos con Plan Renove
  const withRenove = getProductsWithRenovalPlan();
  
  // Filtrar por potencia (custom)
  const powerFiltered = condensingProducts.filter(
    p => p.power.max >= 25
  );
  
  return (
    <ProductGrid products={powerFiltered} />
  );
}
```

### Formatear Precios

**Archivo:** Cualquier componente

```typescript
import { formatCurrency } from '@/lib/utils';

function PriceDisplay() {
  const price = 2850;
  const withDiscount = 2500;
  
  return (
    <div>
      <span>{formatCurrency(price)}</span>
      <span>{formatCurrency(withDiscount)}</span>
    </div>
  );
}
```

### Trabajar con Tipos TypeScript

```typescript
import { Product, EnergyBadge } from '@/types/products';

function renderProduct(product: Product): JSX.Element {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>SKU: {product.sku}</p>
      <p>Potencia: {product.power.min}-{product.power.max} kW</p>
    </div>
  );
}

function addBadge(badges: EnergyBadge[], newBadge: EnergyBadge): EnergyBadge[] {
  return [...badges, newBadge];
}
```

### Crear un Custom Hook (Futuro)

**Archivo:** `src/hooks/useProducts.ts`

```typescript
import { useState, useMemo } from 'react';
import { Product } from '@/types/products';
import { saunierDuvalProducts } from '@/data/products';

interface UseProductsOptions {
  sortBy?: 'price' | 'efficiency' | 'name';
  category?: Product['category'];
}

export function useProducts(options: UseProductsOptions = {}) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filtered = useMemo(() => {
    let products = saunierDuvalProducts;
    
    // Filtrar por categoría
    if (options.category) {
      products = products.filter(p => p.category === options.category);
    }
    
    // Filtrar por búsqueda
    if (searchTerm) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.includes(searchTerm)
      );
    }
    
    // Ordenar
    if (options.sortBy === 'price') {
      products.sort((a, b) => a.pvp.basePrice - b.pvp.basePrice);
    } else if (options.sortBy === 'efficiency') {
      products.sort((a, b) => b.efficiency.rating - a.efficiency.rating);
    }
    
    return products;
  }, [searchTerm, options.category, options.sortBy]);
  
  return { products: filtered, searchTerm, setSearchTerm };
}
```

---

## 🎨 Componentes Existentes

### ProductCard

Muestra un producto individual con badges, especificaciones y precio.

```tsx
<ProductCard 
  product={saunierDuvalProducts[0]} 
  onSelect={(product) => console.log(product)}
/>
```

### ProductGrid

Grid responsivo de productos con modal de detalles.

```tsx
<ProductGrid products={saunierDuvalProducts} />
```

---

## 🔧 Utilidades Disponibles

### Funciones en `lib/utils.ts`

```typescript
// Formateo
formatCurrency(2850)                              // "2.850,00 €"

// Cálculos
getPriceWithRenoval(2850)                         // 2500
calculateSavingsPercent(2850, 350)                // "12%"

// Filtros
filterByPowerRange(products, 15, 30)              // Array filtrado
filterByEfficiency(products, 98)                  // Array filtrado

// Ordenamiento
sortByPrice(products, 'asc')                      // Array ordenado
sortByEfficiency(products, 'desc')                // Array ordenado

// Utilidades
slugify('Plan Renove 350€')                       // "plan-renove-350"
isValidSKU('SD-THEMATIK-24-2026')                // true/false
formatDateES(new Date())                         // "5 de abril de 2026"
```

---

## 📋 Constantes Disponibles

### En `lib/constants.ts`

```typescript
SITE_CONFIG                 // Configuración global
PRODUCT_CATEGORIES          // Tipos de productos
ENERGY_CLASSES             // Clases energéticas
BADGE_TYPES                // Tipos de badges
RENEWAL_PLAN               // Config Plan Renove
CURRENCY                   // Moneda y locales
FILTERS                    // Rangos para filtros
NAV_LINKS                  // Links de navegación
FOOTER_LINKS               // Links del footer
```

---

## 🧪 Testing

### Setup Básico

```typescript
// __tests__/unit/utils.test.ts
import { formatCurrency, calculateSavingsPercent } from '@/lib/utils';

describe('Utility Functions', () => {
  test('formatCurrency should format correctly', () => {
    expect(formatCurrency(2850)).toBe('2.850,00 €');
  });

  test('calculateSavingsPercent should calculate discount', () => {
    expect(calculateSavingsPercent(2850, 350)).toBe(12);
  });
});
```

### Ejecutar Tests

```bash
npm test              # Ejecutar todos los tests
npm run test:watch   # Modo watch
npm run test -- -u   # Actualizar snapshots
```

---

## 🎯 Checklist para Nuevas Features

- [ ] Crear rama: `git checkout -b feature/nueva-feature`
- [ ] Implementar código en carpeta apropiada
- [ ] Agregar tipos TypeScript si es necesario
- [ ] Crear tests unitarios
- [ ] Actualizar tipos en `src/types/` si es needed
- [ ] Documentar en comentarios del código
- [ ] Probar en desarrollo: `npm run dev`
- [ ] Ejecutar linting: `npm run lint:fix`
- [ ] Ejecutar tests: `npm test`
- [ ] Commit descriptivo: `git commit -m "feat: descripción"`
- [ ] Push y crear Pull Request
- [ ] Code review
- [ ] Merge a main

---

## 🚨 Errores Comunes

### Error: "Cannot find module '@/data/products'"
**Solución:** Verificar que `tsconfig.json` tiene los path aliases configurados.

### Error: "Product is not assignable to type"
**Solución:** Importar tipo `Product` desde `@/types/products` y verificar estructura.

### Error: "Tailwind classes not applied"
**Solución:** Ejecutar `npm run build` o reiniciar servidor dev. Verificar que `tailwind.config.js` tiene los paths correctos.

### Error: "Environment variable undefined"
**Solución:** Crear `.env.local` basado en `.env.example` y reiniciar servidor.

---

## 📊 Performance Tips

1. **Usar Client Components solo cuando sea necesario**
   ```tsx
   'use client'  // Solo si necesitas interactividad
   ```

2. **Memoizar componentes costosos**
   ```tsx
   const ProductCard = React.memo(({ product }) => { ... });
   ```

3. **Usar Image component de Next.js**
   ```tsx
   import Image from 'next/image';
   <Image src={url} alt="..." width={400} height={300} />
   ```

4. **Optimizar bundles con dynamic imports**
   ```tsx
   const Modal = dynamic(() => import('@/components/Modal'));
   ```

---

## 🔐 Mejores Prácticas de Seguridad

1. **Nunca exponer secrets en el código**
   ```typescript
   // ❌ MAL
   const API_KEY = 'sk_live_123456';
   
   // ✅ BIEN
   const API_KEY = process.env.API_KEY;
   ```

2. **Sanitizar inputs de usuario**
   ```typescript
   // Usar librerías como DOMPurify
   const clean = DOMPurify.sanitize(userInput);
   ```

3. **Validar datos en servidor**
   ```typescript
   // ✅ BIEN: Validar en API route
   export async function POST(req: Request) {
     const data = await req.json();
     if (!isValid(data)) return new Response('Invalid', { status: 400 });
   }
   ```

---

## 🚀 Deploy a Producción

### En Vercel

```bash
# 1. Conectar repo a Vercel
vercel link

# 2. Deploy automático en cada push a main
git push origin main

# 3. Verificar en dashboard
https://vercel.com/dashboard
```

### En Docker

```bash
# Build
docker build -t saunier .

# Run
docker run -p 3000:3000 saunier

# Con compose
docker-compose up
```

---

## 📚 Documentación Adicional

- **CTO-NOTES.md**: Decisiones arquitectónicas
- **PROJECT-STRUCTURE.md**: Estructura detallada
- **README.md**: Documentación general
- **Código comentado**: Revisar archivos `.ts` y `.tsx`

---

## 💡 Tips Avanzados

### Usar Server Components para SSR

```tsx
// ✅ BIEN: Renderizar en servidor
export default async function Products() {
  const products = await fetchProducts();
  return <ProductGrid products={products} />;
}
```

### Implementar ISR (Incremental Static Regeneration)

```tsx
export const revalidate = 3600;  // Revalidar cada hora

export default function Productos() {
  return <ProductGrid products={saunierDuvalProducts} />;
}
```

### Usar Middleware para Auth

```typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token');
  
  if (!token && request.nextUrl.pathname === '/admin') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
```

---

## 🎓 Recursos de Aprendizaje

- [Next.js Official Course](https://nextjs.org/learn)
- [TypeScript for JavaScript Developers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [Tailwind CSS from Scratch](https://tailwindcss.com/docs/installation)
- [React Best Practices](https://react.dev/learn)

---

**Última actualización:** Abril 2026
**Versión:** 1.0.0
**Mantenedor:** CTO Team

