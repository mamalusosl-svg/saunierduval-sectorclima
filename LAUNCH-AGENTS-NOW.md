# 🚀 LANZAR AGENTES AHORA
## Quick Start Guide - Copy & Paste Commands

**Use este archivo para lanzar cada agente inmediatamente en Claude Code.**

---

## 🎯 PRE-REQUISITOS

```bash
# 1. Git branches creados
git checkout -b agent-a/frontend-ux
git checkout -b agent-b/backend-automation  
git checkout -b agent-c/whatsapp-crm
git checkout -b agent-d/growth-seo

# 2. Equipo ensamblado (mínimo 1 persona por agent)
# 3. Acceso a repositorio GitHub
# 4. Vercel project linked
```

---

## 📌 AGENT A: Frontend & UX

**Archivo de referencia:** `AGENT-A-FRONTEND-UX.md`
**Status:** Ready to Launch ✅
**Tiempo estimado:** 2 semanas

### Command para lanzar Agent A:

Copiar todo el texto abajo y enviarlo a Claude Code:

```
🎨 AGENT A: FRONTEND & UX SPECIALIST

Tu misión crítica: Construir la landing page de conversión alta y el sistema de 
cotización interactivo que es el corazón de la plataforma Saunier Duval SectorClima 2026.

📖 LEE PRIMERO: AGENT-A-FRONTEND-UX.md
Este documento contiene TODOS los detalles que necesitas.

🎯 ENTREGABLES (2 semanas):

1. ✅ LANDING PAGE
   - Hero section con video de fondo
   - Benefits grid (3 columnas)
   - Product carousel (Swiper)
   - Testimonials slider
   - FAQ section expandible
   - Newsletter signup
   - Responsive completo

2. ✅ QUOTATION CALCULATOR
   - Step 1: Seleccionar modelo (botones grandes)
   - Step 2: Potencia (slider 12-31 kW)
   - Step 3: Servicios adicionales (checkboxes)
   - Step 4: Datos de contacto (formulario)
   - Step 5: Resumen final + PDF
   - Persistencia en localStorage
   - Envío a /api/quotations

3. ✅ COMPONENTES REUTILIZABLES
   - ProductCard (tarjeta producto)
   - Button (primary, secondary, outline)
   - Card (wrapper genérico)
   - Modal (dialog)
   - Navigation/Header
   - Footer

4. ✅ PERFOMANCE & QUALITY
   - Lighthouse score 90+
   - Core Web Vitals ALL GREEN
   - Mobile-first responsive
   - Accesibilidad WCAG AA
   - Code splitting

📁 ESTRUCTURA DE CARPETAS A CREAR:
src/
├── components/
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── BenefitsGrid.tsx
│   │   ├── ProductCarousel.tsx
│   │   ├── TestimonialsSlider.tsx
│   │   └── FAQSection.tsx
│   ├── quotation/
│   │   ├── QuotationCalculator.tsx
│   │   ├── StepIndicator.tsx
│   │   ├── ModelSelector.tsx
│   │   ├── PowerSlider.tsx
│   │   ├── AddOnsCheckbox.tsx
│   │   ├── ContactForm.tsx
│   │   └── QuotationSummary.tsx
│   ├── shared/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   └── gallery/
│       └── InstallationGallery.tsx
├── hooks/
│   ├── useQuotation.ts (Zustand state management)
│   ├── useWindowSize.ts
│   └── useLocalStorage.ts
└── styles/
    ├── variables.css
    ├── animations.css
    └── utilities.css

🔧 TECNOLOGÍAS:
- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Framer Motion (animaciones)
- Swiper (carousels)
- React Hook Form (formularios)
- Zod (validación)
- Zustand (state management)

📝 PASOS A SEGUIR:
1. Crear carpeta structure arriba
2. Implementar componentes base (Button, Card, etc.)
3. Crear Zustand hook useQuotation
4. Implementar landing page (home/page.tsx)
5. Implementar quotation calculator
6. Agregar validación con Zod
7. Integrar con API Agent B (/api/quotations)
8. Lighthouse audit
9. Testing en mobile
10. Merge a main

⚠️ IMPORTANTE:
- No esperes a otros agentes - trabaja en paralelo
- Usa datos mockados si API Agent B no está lista
- El estado de cotización debe persistir en localStorage
- Todos los inputs deben validar antes de enviar
- Las imágenes deben ser responsive y optimizadas

🎁 BONUS (si tienes tiempo):
- Dark mode toggle
- Animaciones de entrada
- PWA support
- Offline capability

¡COMIENZA AHORA! La estructura base está lista. Tu trabajo es HERMOSA y FUNCIONAL. 🚀
```

---

## 📌 AGENT B: Backend & Automation

**Archivo de referencia:** `AGENT-B-BACKEND-AUTOMATION.md`
**Status:** Ready to Launch ✅
**Tiempo estimado:** 3 semanas

### Command para lanzar Agent B:

```
⚙️ AGENT B: BACKEND & AUTOMATION ENGINEER

Tu misión crítica: Construir la API REST robusta y automatizaciones que conectan 
TODOS los módulos del proyecto. Eres el "corazón" del sistema.

📖 LEE PRIMERO: AGENT-B-BACKEND-AUTOMATION.md
Este documento contiene TODA la especificación técnica.

🎯 ENTREGABLES (3 semanas):

1. ✅ DATABASE & ORM
   - PostgreSQL (local + Vercel)
   - Prisma schema (customers, quotations, appointments)
   - Migrations
   - Seed data

2. ✅ AUTHENTICATION
   - JWT tokens
   - NextAuth.js setup
   - Middleware auth
   - RBAC (roles: admin, gestor, customer)

3. ✅ QUOTATIONS API
   POST   /api/quotations          → Crear cotización
   GET    /api/quotations          → Listar (auth)
   GET    /api/quotations/:id      → Detalle
   PATCH  /api/quotations/:id      → Actualizar
   DELETE /api/quotations/:id      → Cancelar

4. ✅ APPOINTMENTS API
   POST   /api/appointments        → Crear cita
   GET    /api/appointments        → Listar
   PATCH  /api/appointments/:id    → Actualizar estado

5. ✅ CALENDAR INTEGRATION
   GET    /api/calendar/availability  → Slots disponibles
   POST   /api/calendar/sync          → Sincronizar Google
   
   Google OAuth setup:
   - Service account
   - Calendar API enabled
   - Real-time sync

6. ✅ N8N WEBHOOKS
   POST   /api/webhooks/n8n/quotation-created
   POST   /api/webhooks/n8n/appointment-confirmed
   POST   /api/webhooks/n8n/quotation-follow-up

7. ✅ PDF GENERATOR
   - Puppeteer setup
   - Quotation PDF template
   - Email attachment

8. ✅ EMAIL SERVICE
   - Resend / SendGrid integration
   - MJML templates
   - Async queue (Bull)

9. ✅ ERROR HANDLING & VALIDATION
   - Zod schemas for all inputs
   - Proper HTTP status codes
   - Descriptive error messages
   - Audit logging

📁 ESTRUCTURA DE CARPETAS A CREAR:
src/
├── api/
│   ├── quotations/
│   │   ├── route.ts
│   │   └── [id]/route.ts
│   ├── appointments/
│   │   ├── route.ts
│   │   └── [id]/route.ts
│   ├── calendar/
│   │   ├── availability/route.ts
│   │   └── sync/route.ts
│   └── webhooks/
│       └── n8n/route.ts
├── lib/
│   ├── db/prisma.ts
│   ├── google-calendar/client.ts
│   ├── n8n/client.ts
│   ├── pdf/generator.ts
│   ├── email/sender.ts
│   └── auth/jwt.ts
├── middleware/
│   ├── auth.ts
│   ├── rateLimit.ts
│   └── logging.ts
└── types/
    ├── quotation.ts
    ├── appointment.ts
    └── api-responses.ts

🔧 TECNOLOGÍAS:
- Next.js 15 API Routes
- PostgreSQL 15
- Prisma ORM
- NextAuth.js
- JWT
- Puppeteer (PDF)
- Resend / SendGrid (email)
- Bull (queue)
- Google Calendar API
- n8n (webhooks)

📝 PASOS A SEGUIR:
1. Setup PostgreSQL local (Docker)
2. Crear Prisma schema (schema.prisma)
3. Migrations inicial (npx prisma migrate)
4. Implementar auth middleware
5. Build quotations CRUD API
6. Validar con Zod todos los inputs
7. Build appointments CRUD API
8. Google Calendar OAuth setup
9. Google Calendar availability endpoint
10. Setup n8n webhooks receiver
11. PDF generator implementation
12. Email templates + sender
13. Error handling + logging
14. Testing (Jest + integration)
15. Merge a main

⚠️ IMPORTANTE:
- SIEMPRE validar inputs con Zod antes de DB
- Usar transacciones para operaciones críticas
- Rate limiting en endpoints públicos
- Logging de TODOS los errores
- JWT tokens con expiración corta (1h)
- Refresh tokens con expiración larga (7d)
- Google OAuth scopes minimalistas
- n8n webhooks deben verificar signature

🔐 SECURITY:
- HTTPS only (env var enforcement)
- CORS configurado (single origin)
- SQL injection protection (Prisma)
- Password hashing (bcrypt)
- Rate limiting per IP
- CSRF tokens para forms
- Secrets en .env.local (NUNCA en code)

🎁 BONUS (si tienes tiempo):
- Swagger/OpenAPI documentation
- Prometheus metrics
- Database backups automated
- Query optimization

¡COMIENZA AHORA! Este es el corazón del proyecto. 💪
```

---

## 📌 AGENT C: CRM & WhatsApp

**Archivo de referencia:** `AGENT-C-CRM-WHATSAPP.md`
**Status:** Ready to Launch ✅
**Tiempo estimado:** 3-4 semanas

### Command para lanzar Agent C:

```
💬 AGENT C: CRM & OMNICANAL SPECIALIST

Tu misión crítica: Construir el sistema que convierte visitantes en clientes 
a través de conversaciones inteligentes en WhatsApp. Eres el "customer champion".

📖 LEE PRIMERO: AGENT-C-CRM-WHATSAPP.md
Este documento contiene TODO el flujo de cliente y specs técnicas.

🎯 ENTREGABLES (3-4 semanas):

1. ✅ META WHATSAPP INTEGRATION
   - Meta Business Account setup
   - WhatsApp Business API integration
   - Webhook receiver + verification
   - Message sending capability
   - Media handling (images, PDFs)
   - Group messaging para notificaciones

2. ✅ MESSAGE TEMPLATES (5 principales)
   - Template 1: Welcome + opciones
   - Template 2: Product catalog
   - Template 3: Product details
   - Template 4: Quotation confirmation
   - Template 5: Appointment reminder

3. ✅ CHATBOT INTENTS & ROUTING
   - view_catalog: Mostrar productos
   - get_quotation: Iniciar cotización
   - schedule_appointment: Ver disponibilidad
   - speak_to_human: Transferir a gestor
   - faq_efficiency: Responder FAQs
   - NLP routing con keywords

4. ✅ CONVERSATION MANAGEMENT
   - Store conversations in PostgreSQL
   - Conversation state (active, closed, escalated)
   - Message history
   - Context persistence
   - Assigned gesor tracking

5. ✅ CRM SYNCHRONIZATION (AIRTABLE)
   - Bidirectional sync
   - New contact → Airtable
   - Quotation → Airtable record
   - Appointment → Update status
   - Real-time updates

6. ✅ LEAD SCORING
   - Engagement score (messages read, clicks)
   - Intent score (keywords in messages)
   - Readiness score (requested appointment = high)
   - Weighted calculation
   - Auto-update in Airtable

7. ✅ GESTOR DASHBOARD
   - List of active conversations
   - Real-time chat window
   - Manual response capability
   - Assign to gestor
   - Conversation history
   - Metrics (response time, etc.)

8. ✅ ADVANCED FEATURES
   - AI fallback responses (GPT-4)
   - Bulk messaging
   - Template management UI
   - Analytics export

📁 ESTRUCTURA DE CARPETAS A CREAR:
src/
├── api/
│   ├── webhooks/
│   │   └── whatsapp/
│   │       ├── route.ts (receiver)
│   │       ├── verify.ts
│   │       └── handlers.ts
│   ├── whatsapp/
│   │   ├── send/route.ts
│   │   ├── templates/route.ts
│   │   └── media/route.ts
│   └── crm/
│       ├── contacts/route.ts
│       ├── conversations/route.ts
│       └── leads/route.ts
├── lib/
│   ├── whatsapp/
│   │   ├── client.ts (Meta API)
│   │   ├── templates.ts
│   │   ├── interactive.ts (buttons, lists)
│   │   └── media.ts
│   ├── crm/
│   │   ├── airtable.ts
│   │   ├── sync.ts
│   │   └── scoring.ts
│   ├── chatbot/
│   │   ├── intents.ts
│   │   ├── responses.ts
│   │   └── context.ts
│   └── utils/
│       ├── message-builder.ts
│       └── phone-validator.ts
├── components/
│   └── dashboard/
│       ├── ConversationList.tsx
│       ├── ChatWindow.tsx
│       ├── CustomerProfile.tsx
│       └── LeadScoring.tsx
└── types/
    ├── whatsapp.ts
    ├── conversation.ts
    └── crm.ts

🔧 TECNOLOGÍAS:
- Meta WhatsApp Business API v18+
- Airtable API
- OpenAI GPT-4 (AI responses)
- PostgreSQL (message history)
- Bull/Redis (async queue)
- React (dashboard UI)
- Socket.io (real-time updates)

📝 PASOS A SEGUIR:
1. Create Meta Business Account + WhatsApp app
2. Webhook receiver implementación
3. Token validation (X-Hub-Signature)
4. Test webhook con cURL
5. Implement message sending
6. Create 5 templates en Meta (await approval)
7. Intent recognition system
8. Message routing logic
9. Database schema para conversations
10. Airtable API setup
11. Bidirectional sync implementation
12. Lead scoring algorithm
13. Dashboard components (React)
14. Gestor assignment logic
15. Testing all flows
16. Merge a main

⚠️ IMPORTANTE:
- Esperar aprobación de Meta para templates (24-48h)
- Validar firma de webhooks (security)
- Mensajes interactivos solo en templates
- Media debe ser < 100MB
- Phone numbers con formato internacional (+34...)
- Airtable sync debe ser idempotent
- Real-time dashboard con Socket.io

🔐 SECURITY:
- Webhook signature verification
- Rate limiting en send endpoint
- Encrypt sensitive data (phone, email)
- Access control (gestor solo su conversations)
- Audit log de todas las acciones

🎁 BONUS (si tienes tiempo):
- Multi-language templates
- Attachment support
- Group broadcast capability
- Analytics dashboard
- Integration con IA chatbot

¡COMIENZA AHORA! Este es donde sucede la MAGIA con clientes. ✨
```

---

## 📌 AGENT D: Growth & SEO

**Archivo de referencia:** `AGENT-D-GROWTH-SEO.md`
**Status:** Ready to Launch ✅
**Tiempo estimado:** 4-6 semanas

### Command para lanzar Agent D:

```
📈 AGENT D: GROWTH & SEO STRATEGIST

Tu misión crítica: Asegurar que Saunier Duval sea visible, rankee en Google, 
tenga conversiones en Meta Ads, y genere ROI positivo. Eres el "revenue driver".

📖 LEE PRIMERO: AGENT-D-GROWTH-SEO.md
Este documento contiene la estrategia completa de growth + specs técnicas.

🎯 ENTREGABLES (4-6 semanas):

1. ✅ TECHNICAL SEO
   - Meta tags dinámicos (title, description, OG)
   - Canonical URLs
   - Sitemap generation (dynamic)
   - robots.txt
   - Core Web Vitals optimization
   - Lighthouse score 90+ (ALL pages)
   - Mobile-first responsive check

2. ✅ STRUCTURED DATA / SCHEMA MARKUP
   - Product schema (3 calderas)
   - Organization schema
   - LocalBusiness schema
   - FAQPage schema
   - BreadcrumbList schema
   - Test en Google Rich Results Tool

3. ✅ GOOGLE ANALYTICS 4
   - GA4 property setup
   - Event tracking:
     * view_catalog
     * quotation_started
     * quotation_completed
     * appointment_confirmed
   - Custom dimensions (model, city, lead_score)
   - Conversion funnels
   - User journey mapping
   - Revenue tracking
   - YouTube channel linking

4. ✅ META PIXEL & CONVERSION API
   - Pixel installed (dual: client + server)
   - Events:
     * ViewContent (catalog)
     * Lead (quotation)
     * Purchase (appointment)
   - Audience tracking
   - Custom audiences for retargeting
   - Server-side conversion API

5. ✅ YOUTUBE CHANNEL
   - Channel created + branded
   - Playlist structure:
     * Educational (40%)
     * Inspirational (30%)
     * Promotional (20%)
     * Engagement (10%)
   - 8-10 long-form videos/mes
   - 15-20 shorts/mes
   - Professional: 4K, subtítulos, thumbnails
   - SEO optimization (keywords en title, desc, tags)
   - Transcripts en descripción
   - Community posts

   Initial content (minimum):
   ├─ Video 1: Introduction brand
   ├─ Video 2: Comparativa 3 modelos
   ├─ Video 3: Plan Renove explicado
   ├─ Video 4: Customer testimonial
   ├─ Video 5: Installation guide
   └─ 20+ Shorts

6. ✅ META ADS CAMPAIGNS
   Campaign 1: Cold Audience
   ├─ 3 videos (uno por modelo)
   ├─ Targeting: Homeowners 35-65
   ├─ Budget: €1,000/mes
   └─ CTA: "Obtén cotización"

   Campaign 2: Warm Audience
   ├─ Website visitors pixel
   ├─ Creative: Testimonios
   ├─ Budget: €500/mes
   └─ CTA: "Confirma tu cita"

   Campaign 3: Hot Audience
   ├─ Quotation abandoners
   ├─ Creative: Urgency
   ├─ Budget: €300/mes
   └─ CTA: "Completa ahora"

   A/B Testing:
   ├─ Creative A vs B vs C
   ├─ Headlines
   ├─ Landing pages
   ├─ CTA buttons
   └─ Audiences

7. ✅ SEO & KEYWORD RANKING
   Target keywords (Tier 1):
   - "calderas condensación España"
   - "Saunier Duval calderas"
   - "Plan Renove 350€ calderas"
   - "caldera A+ eficiencia"
   - "ThemaFast instalación"

   Track rankings con:
   - Google Search Console
   - Semrush / Ahrefs
   - Custom script

8. ✅ ANALYTICS DASHBOARD
   - Tráfico, conversiones, funnel
   - Ad performance (ROAS, CAC)
   - YouTube metrics
   - Keyword rankings
   - Cohort analysis
   - Attribution modeling

📁 ESTRUCTURA DE CARPETAS A CREAR:
src/
├── components/
│   ├── seo/
│   │   ├── SEOHead.tsx (meta dinámico)
│   │   ├── SchemaMarkup.tsx
│   │   └── StructuredData.tsx
│   └── analytics/
│       ├── GoogleAnalyticsInit.tsx
│       ├── EventTracker.tsx
│       └── ConversionPixel.tsx
├── lib/
│   ├── seo/
│   │   ├── metadata.ts
│   │   ├── schema-builder.ts
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── analytics/
│   │   ├── gtag.ts
│   │   ├── pixel.ts
│   │   ├── events.ts
│   │   └── conversion-api.ts
│   └── ads/
│       ├── utm-builder.ts
│       └── ab-testing.ts
├── pages/
│   ├── api/
│   │   └── analytics/
│   │       ├── events/route.ts
│   │       └── conversions/route.ts
│   └── sitemap.xml.ts
└── content/
    ├── videos/
    │   ├── scripts/ (guiones)
    │   └── thumbnails/ (templates)
    └── seo-content/ (blog ideas)

🔧 TECNOLOGÍAS:
- next-seo (meta tags)
- @react-ga/next (GA4)
- Meta Pixel
- Schema.org
- YouTube API / Studio
- Semrush / Ahrefs (tracking)
- Google Search Console
- Optimizely / LaunchDarkly (A/B testing)

📝 PASOS A SEGUIR:
1. Keyword research (Google Trends, Semrush)
2. Competitive analysis
3. GA4 property creation
4. Custom events definition
5. Meta Pixel installation
6. Schema markup implementation
7. next-seo setup + dynamic metadata
8. Sitemap generation
9. robots.txt creation
10. Core Web Vitals optimization
11. Lighthouse audit
12. Google Search Console verification
13. YouTube channel setup
14. Content calendar creation
15. Video script writing
16. Video production (3 initial)
17. Shorts creation (20+)
18. Meta Business Manager setup
19. Campaign creation + audiences
20. A/B test setup
21. Analytics dashboard
22. Merge a main

⚠️ IMPORTANTE:
- Metadata debe ser dinámico por página
- Schema markup VALIDAR en Rich Results Tool
- GA4 events consistentes con Agent A + B
- Pixel debe trackear TODOS los events
- Videos 4K + subtítulos + transcripts
- Meta templates await approval
- UTM parameters en links
- A/B tests run minimo 2 semanas

📊 MÉTRICAS DE ÉXITO:
- Lighthouse: 90+
- Core Web Vitals: All Green
- Organic traffic: +150% YoY
- 15+ keywords ranking top 10
- YouTube: 10K views/mes
- Ad ROAS: >4:1
- CAC: <€30
- SEO ranking improvements

🎁 BONUS (si tienes tiempo):
- Blog articles (10+ posts)
- Link building campaign
- Local SEO optimization
- Video SEO optimization
- Conversion rate optimization
- Multivariate testing

¡COMIENZA AHORA! Este es el MOTOR del crecimiento. 🚀
```

---

## 📊 CHECKLIST PRE-LANZAMIENTO

Antes de enviar los comandos, asegúrate de que:

```
✅ Proyecto base existe (ya creado)
✅ GitHub repo configurado
✅ Vercel project linked
✅ .env.example creado
✅ Base de datos documentada (Agent B)
✅ APIs documentadas (Agent B)
✅ Equipos asignados (mínimo 1 person)
✅ Todos leyeron AGENTS-MASTER-PLAN.md
✅ Slack channel #saunier-standup creado
✅ Google Doc (API spec) compartido
✅ Airtable workspace creado (Agent C)
```

---

## 🎯 CRONOGRAMA RECOMENDADO

```
HOY - Semana 1:
├─ Enviar comando Agent A
├─ Enviar comando Agent B  
├─ Enviar comando Agent C
└─ Enviar comando Agent D

Semana 1-2:
├─ Agent A: Landing + Cotizador básico
├─ Agent B: DB schema + Auth
├─ Agent C: Meta setup + Webhook
└─ Agent D: GA4 + Schema markup

Semana 2-3:
├─ Agent A: Cotizador completo + Testing
├─ Agent B: API endpoints + Google Calendar
├─ Agent C: Chatbot + Airtable
└─ Agent D: YouTube videos + Meta Ads

Semana 3-4:
├─ Integrated testing (todos)
├─ Bug fixes
├─ Performance optimization
└─ UAT

Semana 4+:
├─ Final deploy to production
├─ 🚀 LAUNCH!
└─ Post-launch monitoring
```

---

## 🆘 TROUBLESHOOTING

### Si Agent A se bloquea:
- Revisar que Tailwind esté configurado
- Verificar que zustand esté instalado
- Usar componentes mockados de n8n

### Si Agent B se bloquea:
- Setup PostgreSQL con Docker
- Usar Vercel PostgreSQL en lugar de local
- n8n puede esperar, empezar sin webhooks

### Si Agent C se bloquea:
- Meta aprobación de templates tarda 24-48h (crear meantime)
- Airtable sync puede mockearse inicialmente
- Dashboard puede ser simple React

### Si Agent D se bloquea:
- YouTube videos pueden ser stock footage inicialmente
- Meta Ads puede esperar estructura, empezar con setup
- GA4 puede agregarse después

---

## 📞 SOPORTE DURANTE LANZAMIENTO

```
Slack: #saunier-standup (daily 10am)
GitHub: Issues + PR reviews
Docs: AGENTS-MASTER-PLAN.md
Specs: Individual AGENT-X documents
Zoom: Friday 4pm sync (CTO review)

🚨 CRITICAL ISSUES: Contactar CTO inmediatamente
```

---

## ✅ CUANDO ESTÁN LISTOS LOS AGENTES

Cada agent confirmará cuando esté listo:

```
Agent A: "Landing page + quotation 100% funcional ✅"
Agent B: "Todos los endpoints en production ✅"
Agent C: "Conversaciones WhatsApp en vivo ✅"
Agent D: "SEO + Analytics + Ads tracking en vivo ✅"

Siguiente paso: INTEGRACIÓN TOTAL + LAUNCH 🚀
```

---

**🚀 LISTO PARA DESPEGAR**

Usa los comandos arriba para lanzar cada agente inmediatamente.
Toda la documentación necesaria está en los AGENT-X-*.md files.

¡VAMOS! 💪

