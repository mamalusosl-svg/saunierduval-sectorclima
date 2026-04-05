# 🚀 AGENTES LISTOS PARA LANZAR
## Copy-Paste Comandos - 4 Agentes en Paralelo

**Status:** ✅ PROYECTO CONFIGURADO & GITHUB CONECTADO
**Repositorio:** https://github.com/mamalusosl-svg/saunierduval-sectorclima
**Branches:** 5 (main + 4 agentes)

---

## 📌 CÓMO LANZAR CADA AGENTE

Cada comando abajo debe copiarse **COMPLETO** y pegarse en una **nueva conversación de Claude Code**.

---

## 🎨 AGENT A: FRONTEND & UX
**Duración:** 2 semanas | **Branch:** agent-a/frontend-ux

**COPIAR TODO ESTO Y PEGAR EN CLAUDE CODE:**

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
1. git checkout agent-a/frontend-ux
2. npm install (si es necesario)
3. Crear estructura de carpetas en src/components
4. Implementar componentes base (Button, Card)
5. Crear Zustand hook useQuotation
6. Implementar landing page
7. Implementar quotation calculator
8. Agregar validación con Zod
9. Integrar con API Agent B (/api/quotations)
10. Lighthouse audit (target 90+)
11. Testing en mobile
12. git push origin agent-a/frontend-ux
13. Crear Pull Request a main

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

## ⚙️ AGENT B: BACKEND & AUTOMATION
**Duración:** 3 semanas | **Branch:** agent-b/backend-automation

**COPIAR TODO ESTO Y PEGAR EN CLAUDE CODE:**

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
   - Credentials guardadas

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
1. git checkout agent-b/backend-automation
2. npm install (si es necesario)
3. Setup PostgreSQL local (Docker)
4. Crear Prisma schema (schema.prisma)
5. Migrations inicial (npx prisma migrate dev)
6. Implementar auth middleware
7. Build quotations CRUD API
8. Validar con Zod todos los inputs
9. Build appointments CRUD API
10. Google Calendar OAuth setup
11. Google Calendar availability endpoint
12. Setup n8n webhooks receiver
13. PDF generator implementation
14. Email templates + sender
15. Error handling + logging
16. Testing (Jest + integration)
17. git push origin agent-b/backend-automation
18. Crear Pull Request a main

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

Este es el CORAZÓN del proyecto. 💪
```

---

## 💬 AGENT C: CRM & WHATSAPP
**Duración:** 3-4 semanas | **Branch:** agent-c/whatsapp-crm

**COPIAR TODO ESTO Y PEGAR EN CLAUDE CODE:**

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

🔧 TECNOLOGÍAS:
- Meta WhatsApp Business API v18+
- Airtable API
- OpenAI GPT-4 (AI responses)
- PostgreSQL (message history)
- Bull/Redis (async queue)
- React (dashboard UI)
- Socket.io (real-time updates)

📝 PASOS A SEGUIR:
1. git checkout agent-c/whatsapp-crm
2. npm install (si es necesario)
3. Create Meta Business Account + WhatsApp app
4. Webhook receiver implementación
5. Token validation (X-Hub-Signature)
6. Test webhook con cURL
7. Implement message sending
8. Create 5 templates en Meta (await approval)
9. Intent recognition system
10. Message routing logic
11. Database schema para conversations
12. Airtable API setup
13. Bidirectional sync implementation
14. Lead scoring algorithm
15. Dashboard components (React)
16. Gestor assignment logic
17. Testing all flows
18. git push origin agent-c/whatsapp-crm
19. Crear Pull Request a main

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

Este es donde sucede la MAGIA con clientes. ✨
```

---

## 📈 AGENT D: GROWTH & SEO
**Duración:** 4-6 semanas | **Branch:** agent-d/growth-seo

**COPIAR TODO ESTO Y PEGAR EN CLAUDE CODE:**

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

8. ✅ ANALYTICS DASHBOARD
   - Tráfico, conversiones, funnel
   - Ad performance (ROAS, CAC)
   - YouTube metrics
   - Keyword rankings
   - Cohort analysis
   - Attribution modeling

🔧 TECNOLOGÍAS:
- next-seo (meta tags)
- @react-ga/next (GA4)
- Meta Pixel
- Schema.org markup
- YouTube API / Studio
- Semrush / Ahrefs (tracking)
- Google Search Console
- Optimizely / LaunchDarkly (A/B testing)

📝 PASOS A SEGUIR:
1. git checkout agent-d/growth-seo
2. npm install (si es necesario)
3. Keyword research (Google Trends, Semrush)
4. Competitive analysis
5. GA4 property creation
6. Custom events definition
7. Meta Pixel installation
8. Schema markup implementation
9. next-seo setup + dynamic metadata
10. Sitemap generation
11. robots.txt creation
12. Core Web Vitals optimization
13. Lighthouse audit
14. Google Search Console verification
15. YouTube channel setup
16. Content calendar creation
17. Video script writing
18. Video production (3 initial)
19. Shorts creation (20+)
20. Meta Business Manager setup
21. Campaign creation + audiences
22. A/B test setup
23. Analytics dashboard
24. git push origin agent-d/growth-seo
25. Crear Pull Request a main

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

Este es el MOTOR del crecimiento. 🚀
```

---

## 📊 RESUMEN FINAL

```
PROYECTO:       Saunier Duval SectorClima 2026
REPOSITORIO:    https://github.com/mamalusosl-svg/saunierduval-sectorclima
STATUS:         ✅ LISTO PARA LANZAR

BRANCHES:
├─ main                       (rama principal)
├─ agent-a/frontend-ux        (LANZAR PRIMERO)
├─ agent-b/backend-automation (LANZAR PRIMERO)
├─ agent-c/whatsapp-crm       (LANZAR SEGUNDO)
└─ agent-d/growth-seo         (LANZAR SEGUNDO)

DURACIÓN TOTAL:  6-8 semanas (4 equipos en paralelo)
COSTO MENSUAL:   €80-150 (development)
REVENUE TARGET:  €450K+ (6 meses)

TODO ESTÁ DOCUMENTADO Y LISTO ✅
```

---

## 🚀 PRÓXIMOS PASOS

1. **Copiar CADA prompt** (Agent A, B, C, D)
2. **Pegar en Claude Code** (nueva conversación por agente)
3. **Cada agente trabaja en su rama**
4. **Daily standup en Slack** (#saunier-standup)
5. **Pull Requests a main** cuando terminen

---

**¿LISTO? ¡LANZA LOS 4 AGENTES AHORA!** 🎯🚀

