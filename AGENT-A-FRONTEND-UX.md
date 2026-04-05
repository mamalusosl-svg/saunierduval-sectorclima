# 🎨 AGENT A: FRONTEND & UX
## Jefe de Proyecto: Maquetación, Landing Page & Cotización Instantánea

**Status:** 🟡 En Planificación
**Prioridad:** 🔴 CRÍTICA
**Deadline:** Sprint 1 (2 semanas)

---

## 📋 MISIÓN

Construir una **landing page profesional** con:
- Hero section optimizado para conversión
- Sistema de cotización instantánea (calculator)
- Formularios inteligentes (multi-step)
- Carrusel de productos interactivo
- Panel de especificaciones en tiempo real
- Galería de instalaciones antes/después

---

## 🎯 OBJETIVOS PRINCIPALES

### Objetivo 1: Landing Page de Alto Impacto
```
✅ Hero con video de fondo (calderas funcionando)
✅ CTAs estratégicos (Cotizar Ahora, Descargar PDF)
✅ Secciones:
   - Introducción (Why Saunier Duval?)
   - Beneficios del Plan Renove
   - Comparativa visual de modelos
   - Testimonios (slider)
   - FAQ expandible
   - Newsletter signup
```

### Objetivo 2: Sistema de Cotización Instantánea
```
Step 1: Seleccionar Modelo
   • 3 botones grandes (ThemaTik, ThemaFast, Thelia)
   • Preview en tiempo real

Step 2: Configurar Potencia
   • Slider 12-31 kW
   • Recomendaciones según casa size

Step 3: Servicios Adicionales
   • Instalación profesional ✓
   • Garantía extendida ✓
   • Mantenimiento anual ✓

Step 4: Datos de Contacto
   • Email, teléfono, localidad
   • Guardar cotización (PDF + email)

Step 5: Resumen Final
   • Precio base + servicios
   • Descuento Plan Renove (350€)
   • Total final
   • Botón "Contactar Gestor"
```

### Objetivo 3: Responsividad Perfecta
```
Mobile (375px)    → Stack vertical, touch-friendly buttons
Tablet (768px)    → 2 columnas, optimizado lectura
Desktop (1920px)  → 3 columnas, full features

Performance:
• Lighthouse Score: 90+
• Core Web Vitals: All Green
• TTL (Time to Load): <2.5s
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
src/
├── components/
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── BenefitsGrid.tsx
│   │   ├── ProductCarousel.tsx
│   │   ├── TestimonialsSlider.tsx
│   │   └── FAQSection.tsx
│   │
│   ├── quotation/
│   │   ├── QuotationCalculator.tsx
│   │   ├── StepIndicator.tsx
│   │   ├── ModelSelector.tsx
│   │   ├── PowerSlider.tsx
│   │   ├── AddOnsCheckbox.tsx
│   │   ├── ContactForm.tsx
│   │   └── QuotationSummary.tsx
│   │
│   ├── shared/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   │
│   └── gallery/
│       ├── InstallationGallery.tsx
│       └── BeforeAfterSlider.tsx
│
├── pages/
│   ├── index.tsx (Landing)
│   ├── cotizador.tsx
│   └── galeria.tsx
│
├── hooks/
│   ├── useQuotation.ts (State manager)
│   ├── useWindowSize.ts (Responsive)
│   └── useLocalStorage.ts (Persistencia)
│
├── styles/
│   ├── variables.css
│   ├── animations.css
│   └── utilities.css
│
└── utils/
    ├── quotationCalculator.ts
    └── formatters.ts
```

---

## 🛠️ TECNOLOGÍAS

```
Framework: Next.js 15 (Server + Client Components)
Styling: Tailwind CSS + CSS Modules
UI Library: Headless UI / Radix UI
Animations: Framer Motion
Carousels: Swiper JS
Forms: React Hook Form + Zod validation
State: Zustand (cotización)
Icons: Lucide React
```

---

## 📊 COMPONENTES A DESARROLLAR

### 1. **HeroSection.tsx**
```typescript
Props: {
  title: string;
  subtitle: string;
  backgroundVideo: string;
  primaryCTA: string;
  secondaryCTA: string;
}

Features:
- Video de fondo con overlay
- Animación de entrada con scroll
- CTA buttons con hover effects
- Responsive video source
```

### 2. **QuotationCalculator.tsx**
```typescript
State:
- selectedModel: 'thematik' | 'themafast' | 'thelia'
- selectedPower: number (12-31)
- addOns: {
    installation: boolean;
    warranty: boolean;
    maintenance: boolean;
  }
- contactInfo: {
    email: string;
    phone: string;
    city: string;
  }

Functions:
- calculateTotal(model, power, addOns) → number
- generatePDF(quotation) → Blob
- saveToLocalStorage(quotation) → void
- submitToBackend(quotation) → Promise
```

### 3. **ProductCarousel.tsx**
```typescript
Props: {
  products: Product[];
  autoPlay: boolean;
}

Features:
- Swiper con pagination dots
- Autoplay (5s pause)
- Touch gestures móvil
- Product cards con SKU, specs
```

### 4. **ContactForm.tsx**
```typescript
Fields:
- Nombre ✓
- Email ✓
- Teléfono ✓
- Localidad ✓
- Mensaje (opcional)
- Aceptar términos ✓

Validación:
- Email format
- Teléfono 9 dígitos ES
- CP válido
- Términos aceptados
```

---

## 🎨 DISEÑO & COLORES

```css
Primary Blue:    #3B82F6 (buttons, CTAs)
Accent Cyan:     #06B6D4 (highlights)
Success Green:   #10B981 (Plan Renove badge)
Dark BG:         #111827 (footer)
Card BG:         #FFFFFF (productos)
Text Primary:    #1F2937 (body text)
Text Secondary:  #6B7280 (helper text)
```

---

## 📐 WIREFRAMES & LAYOUTS

### Landing Page (Desktop)
```
┌────────────────────────────────────────┐
│          HEADER / NAVIGATION            │
├────────────────────────────────────────┤
│  ┌──────────────────────────────────┐  │
│  │   HERO SECTION (video bg)        │  │
│  │   [Cotizar Ahora] [Más Info]     │  │
│  └──────────────────────────────────┘  │
├────────────────────────────────────────┤
│  BENEFICIOS (3 columnas)                │
│  💚 Eficiencia 99%  ⚡ Tecnología   🛡️ │
├────────────────────────────────────────┤
│  PRODUCTOS CAROUSEL                     │
│  ← [ThemaTik] [ThemaFast] [Thelia] →  │
├────────────────────────────────────────┤
│  TESTIMONIOS (slider)                   │
│  ⭐⭐⭐⭐⭐ "Excelente servicio..."   │
├────────────────────────────────────────┤
│  FAQ SECTION (expandible)               │
├────────────────────────────────────────┤
│  FOOTER (links + newsletter)            │
└────────────────────────────────────────┘
```

### Cotizador (Multi-step)
```
┌─────────────────────────────────────┐
│  1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ PROGRESS BAR    │
├─────────────────────────────────────┤
│                                     │
│  STEP CONTENT (animado)             │
│                                     │
├─────────────────────────────────────┤
│  [← Atrás]              [Siguiente →] │
└─────────────────────────────────────┘
```

---

## 💾 DATA FLOW

```
User selects Model
    ↓
Power level adjusted
    ↓
Add-ons selected
    ↓
Real-time price calculation
    ↓
Contact form fills
    ↓
Zustand state updated
    ↓
Summary displayed
    ↓
[Send to Agent B via API]
    ↓
PDF generated (html2pdf)
    ↓
Email queued (Agent B)
```

---

## ✅ CHECKLIST DE ENTREGABLES

### Fase 1: Componentes Base (Semana 1)
- [ ] Header + Navigation (sticky)
- [ ] Footer responsive
- [ ] Button components (primary, secondary, outline)
- [ ] Card wrapper component

### Fase 2: Landing Page (Semana 1-2)
- [ ] Hero section con video
- [ ] Benefits grid (3 cols)
- [ ] Product carousel (Swiper)
- [ ] Testimonials slider
- [ ] FAQ (Headless UI Disclosure)
- [ ] Newsletter signup

### Fase 3: Quotation System (Semana 2)
- [ ] Step indicator
- [ ] Model selector
- [ ] Power slider + visualización
- [ ] Add-ons checkboxes
- [ ] Contact form (validación)
- [ ] Summary card
- [ ] PDF generator
- [ ] LocalStorage persistence

### Fase 4: Polish & Performance (Semana 2)
- [ ] Lighthouse audit (90+)
- [ ] Mobile testing
- [ ] Accesibilidad (WCAG AA)
- [ ] Lazy loading de imágenes
- [ ] Code splitting

---

## 🔌 INTEGRACIONES

### Con Agent B (Backend)
```
POST /api/quotations
Body: {
  model: string;
  power: number;
  addOns: object;
  contact: object;
}

Response: {
  id: string;
  pdfUrl: string;
  estimatedDate: string;
}
```

### Con Google Analytics
```typescript
// Evento: Cotización iniciada
gtag('event', 'quotation_started', {
  model: selectedModel,
  power: selectedPower,
});

// Evento: Cotización completada
gtag('event', 'quotation_completed', {
  total: totalPrice,
  timestamp: Date.now(),
});
```

---

## 📊 MÉTRICAS DE ÉXITO

```
✅ Conversion Rate: >5% (visitors → quotation)
✅ Avg. Time on Page: >2.5 min
✅ Mobile Traffic: >60%
✅ Bounce Rate: <35%
✅ Page Speed: <2.5s (TTL)
✅ Form Completion: >70%
✅ PDF Downloads: >40%
```

---

## 📝 INSTRUCCIONES FINALES

1. **Crear branch**: `git checkout -b feature/agent-a-frontend`
2. **Configurar Tailwind**: Personalizar `tailwind.config.js`
3. **Crear componentes**: Empezar por componentes base
4. **Implementar logic**: useQuotation hook
5. **Testing**: Usar React Testing Library
6. **Performance**: Lighthouse audit antes de merge
7. **Documentación**: Storybook para componentes

---

## 🚀 KICKOFF COMMAND

Para Agent A, usa este prompt en Claude Code:

```
Eres el Jefe de Frontend & UX. Tu misión es construir la landing page de Saunier Duval 
con un sistema de cotización interactivo. Lee el archivo AGENT-A-FRONTEND-UX.md para entender 
exactamente qué construir. Implementa todos los componentes listados, asegúrate de que 
Lighthouse score sea >90, y que el sistema de cotización calcule precios correctamente.
Empieza con la estructura de carpetas y los componentes base.
```

---

**Asignado a:** Frontend Developer + UX/UI Designer
**Revisado por:** CTO
**Última actualización:** Abril 2026
