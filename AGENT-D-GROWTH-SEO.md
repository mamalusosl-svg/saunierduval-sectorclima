# 📈 AGENT D: GROWTH & SEO
## Jefe de Proyecto: YouTube, Schema Markup, Meta Ads & Analytics

**Status:** 🟡 En Planificación
**Prioridad:** 🟠 IMPORTANTE
**Deadline:** Sprint 2-4 (4-6 semanas)

---

## 📋 MISIÓN

Construir la **estrategia de growth** integral que:
- Optimice visibilidad en Google (SEO + Schema)
- Genere contenido de video para YouTube
- Implemente tracking completo (Analytics 4, Pixel)
- Maneje campañas en Meta Ads (Facebook/Instagram)
- Proporcione dashboard de ROI y métricas
- Implementar A/B testing de landing pages

---

## 🎯 OBJETIVOS PRINCIPALES

### Objetivo 1: SEO On-Page & Technical
```
✅ Metadata optimization (title, description, OG)
✅ Structured Data / Schema Markup
   - Product schema (calderas)
   - Organization schema
   - LocalBusiness schema
   - BreadcrumbList
   - FAQPage schema

✅ Performance optimization
   - Lighthouse score 90+ (all pages)
   - Core Web Vitals green
   - Mobile-first indexing ready

✅ Sitemap + robots.txt
✅ Canonical URLs
✅ Internal linking strategy
✅ Mobile responsiveness
```

### Objetivo 2: YouTube Content Strategy
```
Content Pillars:
├─ Educativo (40%)
│  ├─ Comparativa calderas (ThemaTik vs ThemaFast)
│  ├─ Cómo elegir caldera (guía)
│  ├─ Instalación step-by-step
│  └─ Mantenimiento y limpieza
│
├─ Inspiracional (30%)
│  ├─ Cases de éxito (before/after)
│  ├─ Ahorro de energía real (testimonios)
│  ├─ Historias de clientes
│  └─ Sostenibilidad (eco-design)
│
├─ Promocional (20%)
│  ├─ Lanzamiento Plan Renove
│  ├─ Flash sales
│  ├─ Eventos / webinars
│  └─ Ofertas especiales
│
└─ Engagement (10%)
   ├─ Shorts/Reels (TikTok-style)
   ├─ Q&A en vivo
   ├─ Desafíos / concursos
   └─ User-generated content

Production:
├─ 8-10 videos/mes (largo formato)
├─ 15-20 shorts/mes (contenido corto)
├─ Profesional: 4K, subtítulos, thumbnails
└─ SEO: Keywords en title, description, tags
```

### Objetivo 3: Schema Markup Implementation
```
✅ Product Schema (cada caldera)
{
  "@type": "Product",
  "name": "ThemaFast Condens Mi 31",
  "description": "...",
  "image": "...",
  "brand": { "@type": "Brand", "name": "Saunier Duval" },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "EUR",
    "price": "3450",
    "availability": "InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "150"
  }
}

✅ LocalBusiness Schema
{
  "@type": "LocalBusiness",
  "name": "Saunier Duval SectorClima",
  "telephone": "+34900123456",
  "address": { ... },
  "geo": { "latitude": 40.4168, "longitude": -3.7038 }
}

✅ FAQPage Schema
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cuál es la diferencia entre ThemaTik y ThemaFast?",
      "acceptedAnswer": { "@type": "Answer", "text": "..." }
    }
  ]
}

✅ BreadcrumbList Schema
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "position": 1, "name": "Home", "item": "https://..." },
    { "position": 2, "name": "Productos", "item": "https://..." }
  ]
}
```

### Objetivo 4: Analytics & Tracking
```
✅ Google Analytics 4 Setup
   - Event tracking (cotización iniciada, completada)
   - User journey mapping
   - Conversion funnels
   - Custom dimensions (modelo, city)
   - Revenue tracking

✅ Meta Pixel Setup
   - Lead events
   - ViewContent (catálogo)
   - AddToCart (cotización step)
   - Purchase (appointment confirmado)
   - Custom audiences

✅ Conversion API (server-side)
   - Lead event → CRM
   - Purchase → appointment confirmed
   - Retention → repeat customer

✅ UTM Parameter Strategy
   - utm_source: google, facebook, youtube
   - utm_medium: organic, paid, social
   - utm_campaign: campaign_name
   - utm_content: variant (A/B test)
```

### Objetivo 5: Meta Ads Campaign Structure
```
Campaign: "Saunier Duval 2026 - Cold Audience"
├─ Audience 1: Homeowners 35-65 (España)
│  ├─ Interest: Energía, Hogar, Mejoras
│  ├─ Budget: €1,000/mes
│  ├─ Creative: 3 videos (3 modelos)
│  └─ CTA: "Obtén tu cotización"
│
├─ Audience 2: Warm (website visitors)
│  ├─ Pixel audiences
│  ├─ Budget: €500/mes
│  ├─ Creative: Testimonios + Plan Renove
│  └─ CTA: "Confirmá tu cita"
│
└─ Audience 3: Hot (cart abandoners)
   ├─ Custom audience (quotation incomplete)
   ├─ Budget: €300/mes
   ├─ Creative: Urgency + Discount
   └─ CTA: "Completa tu cotización"

A/B Testing:
├─ Creative A vs B vs C
├─ Headline variations
├─ Landing page variants
├─ CTA button colors
└─ Audience targeting options
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
src/
├── components/
│   ├── seo/
│   │   ├── SEOHead.tsx (meta tags dinámicos)
│   │   ├── SchemaMarkup.tsx (componente genérico)
│   │   └── StructuredData.tsx (JSON-LD)
│   │
│   └── analytics/
│       ├── GoogleAnalyticsInitializer.tsx
│       ├── EventTracker.tsx
│       └── ConversionPixel.tsx
│
├── lib/
│   ├── seo/
│   │   ├── metadata.ts (metadata helper)
│   │   ├── schema-builder.ts (build schema)
│   │   ├── sitemap.ts (generar sitemap)
│   │   └── robots.ts (robots.txt)
│   │
│   ├── analytics/
│   │   ├── gtag.ts (Google Analytics wrapper)
│   │   ├── pixel.ts (Meta Pixel wrapper)
│   │   ├── events.ts (event definitions)
│   │   └── conversion-api.ts
│   │
│   └── ads/
│       ├── meta-campaigns.ts (campaign config)
│       ├── utm-builder.ts (URL builder)
│       └── ab-testing.ts (variant logic)
│
├── public/
│   ├── sitemaps/
│   │   └── sitemap.xml
│   ├── feeds/
│   │   └── youtube-feed.xml
│   └── schemas/
│       ├── product-schema.json
│       └── faq-schema.json
│
├── pages/
│   ├── api/
│   │   └── analytics/
│   │       ├── events/route.ts (track custom events)
│   │       └── conversions/route.ts (server-side conversion)
│   │
│   └── sitemap.xml.ts (dynamic sitemap)
│
└── content/
    └── videos/
        ├── scripts/
        │   ├── intro-video.md
        │   ├── product-comparison.md
        │   └── installation-guide.md
        │
        └── thumbnails/
            └── template.psd
```

---

## 🛠️ TECNOLOGÍAS

```
SEO & Analytics:
├─ Google Analytics 4 (@react-ga/next)
├─ Meta Pixel
├─ Schema.org markup
├─ next-seo (meta tags)
└─ robots.txt middleware

Video Production:
├─ Adobe Premiere / DaVinci Resolve
├─ Figma (thumbnails)
├─ Descript (subtítulos auto)
└─ YouTube Studio API

A/B Testing:
├─ Optimizely / Google Optimize
├─ LaunchDarkly (feature flags)
└─ Custom variant logic (Zustand)

Ad Management:
├─ Meta Ads Manager API
├─ Facebook Conversion API
└─ UTM parameter tracking
```

---

## 📊 KEYWORD RESEARCH & SEO STRATEGY

### Target Keywords (Tier 1 - High Priority)
```
"calderas condensación España"           (vol: 1.2K, dif: 35)
"Saunier Duval calderas"                 (vol: 800, dif: 45)
"Plan Renove 350€ calderas"              (vol: 600, dif: 25)
"caldera A+ eficiencia energética"       (vol: 400, dif: 30)
"ThemaFast Condens instalación"          (vol: 200, dif: 40)
```

### Target Keywords (Tier 2 - Medium Priority)
```
"mejor caldera 2026"
"comparativa calderas condensación"
"cuánto cuesta caldera condensación"
"instalación caldera 10 años garantía"
"ahorrar energía calefacción"
```

### Keyword Placement Strategy
```
Home Page:     Main keyword (calderas condensación España)
Product Pages: Long-tail (ThemaFast especificaciones)
Blog:          Informational (cómo elegir caldera)
FAQ:           Question format (¿cuánto cuesta...?)
```

---

## 🎥 VIDEO CONTENT CALENDAR

### Month 1: Foundation
```
Semana 1: Intro video (1 min) - Brand awareness
Semana 2: Comparativa 3 modelos - Educational
Semana 3: Plan Renove explicado - Promo
Semana 4: Testimonio cliente #1 - Social proof

+ 15 Shorts/Reels semanales (TikTok-style)
```

### Month 2-3: Deep Content
```
Semana 5: Instalación step-by-step
Semana 6: Mantenimiento guía
Semana 7: Eficiencia energética explicada
Semana 8: FAQs respondidas (Q&A)

+ Testimonios de clientes
+ Behind-the-scenes
```

### YouTube SEO Best Practices
```
Title:       "{Keyword} - Guía 2026"
Description: 300+ palabras con keywords naturales
Tags:        15+ relevantes (calderas, eficiencia, etc.)
Transcript:  Incluir en descripción
Subtítulos:  Español + English
Thumbnail:   Diseño llamativo con CTAs
Playlists:   Agrupar por tema
```

---

## 📈 GOOGLE ANALYTICS 4 SETUP

### Custom Events
```typescript
// Event: View Catalog
gtag.event('view_catalog', {
  event_category: 'engagement',
  event_label: 'productos_page'
});

// Event: Quotation Started
gtag.event('quotation_started', {
  event_category: 'conversion',
  value: 'in_progress',
  currency: 'EUR'
});

// Event: Quotation Completed
gtag.event('quotation_completed', {
  event_category: 'conversion',
  value: totalPrice,
  currency: 'EUR',
  model: selectedModel,
  power: selectedPower
});

// Event: Appointment Confirmed
gtag.event('appointment_confirmed', {
  event_category: 'conversion',
  event_label: 'cita_confirmada'
});
```

### Custom Dimensions
```
User Properties:
├─ user_model_preference: "thematik" | "themafast" | "thelia"
├─ user_city: "madrid"
├─ user_lead_score: 0-100
└─ user_lifecycle: "lead" | "prospect" | "customer"

Event Parameters:
├─ model_selected
├─ power_selected
├─ appointment_status
└─ conversion_path
```

---

## 💬 META PIXEL SETUP

```typescript
// Initialize
import { FacebookPixel } from '@react-ga/next';

export default function App() {
  return <FacebookPixel pixelId={PIXEL_ID} />;
}

// Track Events
import { gtag } from '@/lib/pixel';

// PageView (automatic)
gtag.pageView();

// ViewContent (product)
gtag.event('ViewContent', {
  content_name: 'Catálogo Calderas',
  content_type: 'product',
  value: sectorclima_total_price,
  currency: 'EUR'
});

// Lead
gtag.event('Lead', {
  content_name: 'Cotización Completada',
  value: quotation_price,
  currency: 'EUR'
});

// Purchase-like (Appointment)
gtag.event('Purchase', {
  value: appointment_value,
  currency: 'EUR',
  transaction_id: appointment_id
});
```

---

## 🎨 CREATIVES & COPY

### Facebook/Instagram Ad Variations
```
Variation A: "Ahorra 350€ con Plan Renove"
├─ Video: ThemaFast especificaciones
├─ Copy: "Eficiencia A+, instalación incluida"
└─ CTA: "Obtén tu cotización"

Variation B: "Calderas Saunier Duval 2026"
├─ Video: Testimonios cliente
├─ Copy: "99% eficiencia, 10 años garantía"
└─ CTA: "Conocer más"

Variation C: "Plan Renove 350€ - Este mes"
├─ Video: Countdown (urgency)
├─ Copy: "Oferta limitada, consulta disponibilidad"
└─ CTA: "Reservar ahora"
```

### YouTube Thumbnails Template
```
- Prominent number ("350€", "99%", "2026")
- Product image (caldera)
- Text overlay (question or benefit)
- Vibrant colors (cyan/blue)
- Face with expression (if applicable)
```

---

## 📊 DASHBOARD METRICS

### Main KPIs
```
Traffic Metrics:
├─ Organic traffic (goal: +150% YoY)
├─ Direct traffic
├─ Referral (YouTube, social)
└─ Paid traffic

Engagement:
├─ Avg session duration (goal: >3 min)
├─ Pages per session (goal: >2.5)
├─ Bounce rate (goal: <35%)
└─ Scroll depth

Conversion:
├─ Quotation rate (goal: >5% of visitors)
├─ Appointment rate (goal: >40% of quotations)
├─ Video views (goal: 10K/mes)
└─ Newsletter subscribers (goal: 500/mes)

Ad Performance:
├─ CTR (goal: >2%)
├─ CPC (goal: <€2)
├─ ROAS (goal: >4:1)
└─ CAC (goal: <€30)

SEO:
├─ Keyword rankings (top 10: 15+)
├─ Indexed pages: 100+
├─ Core Web Vitals: All green
└─ Lighthouse score: 90+
```

---

## ✅ CHECKLIST DE ENTREGABLES

### Fase 1: SEO Technical (Semana 1)
- [ ] Google Search Console setup
- [ ] Sitemap generation + submission
- [ ] robots.txt configuration
- [ ] Canonical URLs
- [ ] Mobile responsiveness check
- [ ] Lighthouse audit (target 90+)

### Fase 2: Schema Markup (Semana 1-2)
- [ ] Product schema (3 products)
- [ ] LocalBusiness schema
- [ ] Organization schema
- [ ] FAQPage schema
- [ ] BreadcrumbList schema
- [ ] Test in Google Rich Results

### Fase 3: Analytics Setup (Semana 2)
- [ ] GA4 property created
- [ ] Custom events defined
- [ ] Custom dimensions
- [ ] Conversion tracking
- [ ] YouTube channel linked
- [ ] Meta Pixel installed

### Fase 4: YouTube Channel (Semana 2-3)
- [ ] Channel created + branded
- [ ] Playlist structure
- [ ] Video #1: Introduction
- [ ] Video #2: Product comparison
- [ ] 10+ Shorts created
- [ ] SEO optimization (title, desc, tags)

### Fase 5: Meta Ads Setup (Semana 3-4)
- [ ] Ad account created
- [ ] Pixel installed (dual)
- [ ] 3 campaign structures
- [ ] Creative variations (A/B)
- [ ] Audience segments
- [ ] Budget allocation

### Fase 6: Optimization (Semana 4-6)
- [ ] A/B test results analysis
- [ ] Landing page optimization
- [ ] Video performance review
- [ ] Keyword ranking tracking
- [ ] Conversion funnel analysis
- [ ] Monthly dashboard creation

---

## 📝 INSTRUCCIONES FINALES

1. **SEO Audit**: Analizar competencia, identificar gaps
2. **Keyword Strategy**: Research + mapping a páginas
3. **Technical SEO**: Implementar todas las optimizaciones
4. **Schema Markup**: Validar en Google Rich Results
5. **Analytics**: Configurar completo (GA4 + Pixel)
6. **Content Calendar**: Planificar 12 meses de video
7. **Ad Campaigns**: Setup inicial + testing
8. **Dashboard**: Crear reportes mensuales

---

## 🚀 KICKOFF COMMAND

Para Agent D, usa este prompt en Claude Code:

```
Eres el Jefe de Growth & SEO. Tu misión es construir una estrategia integral de 
crecimiento que incluya SEO on-page, YouTube content, Schema markup, Google Analytics 4, 
Meta Pixel y Meta Ads campaigns.

Lee AGENT-D-GROWTH-SEO.md para los detalles técnicos y estratégicos completos.

Implementa:
1. Technical SEO (metadata, sitemap, canonical, Core Web Vitals)
2. Schema Markup (Product, LocalBusiness, FAQ, BreadcrumbList)
3. GA4 + Custom events setup
4. Meta Pixel + Conversion API
5. YouTube SEO optimization
6. Content calendar planning
7. Meta Ads campaign structure with A/B testing
8. Dashboard with all KPIs

Asegúrate de que Lighthouse score sea 90+ en todas las páginas, que el Schema 
esté validado en Google Rich Results, y que el analytics esté bien configurado 
para medir cada etapa del customer journey.
```

---

**Asignado a:** SEO Specialist + Growth Marketing + Video Producer
**Revisado por:** CTO + Marketing Manager
**Última actualización:** Abril 2026
