# ⚙️ AGENT B: BACKEND & AUTOMATIZACIÓN
## Jefe de Proyecto: API, Lógica de Negocio & Automatización (n8n)

**Status:** 🟡 En Planificación
**Prioridad:** 🔴 CRÍTICA
**Deadline:** Sprint 1-2 (3 semanas)

---

## 📋 MISIÓN

Construir un **backend robusto** que:
- Procese cotizaciones desde Agent A
- Integre con Google Calendar (disponibilidad real)
- Maneje webhooks y automatizaciones con n8n
- Gestione base de datos de clientes y cotizaciones
- Genere PDFs automáticos
- Envíe notificaciones (email, WhatsApp vía Agent C)

---

## 🎯 OBJETIVOS PRINCIPALES

### Objetivo 1: API REST con Next.js API Routes
```
✅ POST   /api/quotations          → Crear cotización
✅ GET    /api/quotations/:id      → Obtener cotización
✅ GET    /api/quotations          → Listar mis cotizaciones (auth)
✅ PATCH  /api/quotations/:id      → Actualizar estado
✅ DELETE /api/quotations/:id      → Cancelar

✅ GET    /api/calendar/availability  → Slots disponibles
✅ POST   /api/appointments            → Reservar cita
✅ GET    /api/products                → Catálogo (public)
```

### Objetivo 2: Google Calendar Sync
```
✅ Lectura en tiempo real de disponibilidad
✅ Reserva automática de slots (30 min cada uno)
✅ Sincronización con zona horaria del cliente
✅ Recordatorios 24h antes (vía email)
✅ Webhook para cambios de disponibilidad
```

### Objetivo 3: Automatización n8n
```
✅ Workflow 1: Cotización recibida
   - Guardar en DB
   - Generar PDF
   - Enviar confirmación email
   - Crear evento en Google Calendar

✅ Workflow 2: Cita confirmada
   - Notificar gestor vía WhatsApp
   - Crear recordatorio en calendario
   - Enviar instrucciones cliente

✅ Workflow 3: Cita completada
   - Solicitar feedback (survey)
   - Actualizar historial cliente
   - Enviar propuesta de instalación
```

### Objetivo 4: Base de Datos
```
✅ Tabla: quotations
   - id, userId, model, power, total, status, createdAt

✅ Tabla: appointments
   - id, quotationId, startTime, status, gestorId

✅ Tabla: customers
   - id, email, phone, city, preferences

✅ Tabla: audit_logs
   - id, action, userId, timestamp
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
src/
├── api/
│   ├── quotations/
│   │   ├── route.ts (POST/GET list)
│   │   └── [id]/route.ts (GET/PATCH/DELETE)
│   │
│   ├── appointments/
│   │   ├── route.ts (POST/GET list)
│   │   └── [id]/route.ts (GET/PATCH)
│   │
│   ├── calendar/
│   │   ├── availability/route.ts
│   │   └── sync/route.ts (webhook)
│   │
│   └── webhooks/
│       ├── n8n/route.ts (recibir webhooks)
│       └── google-calendar/route.ts
│
├── lib/
│   ├── db/
│   │   ├── prisma.ts (cliente)
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── google-calendar/
│   │   ├── client.ts (auth + calendar API)
│   │   ├── availability.ts (lógica slots)
│   │   └── sync.ts (sincronización)
│   │
│   ├── n8n/
│   │   ├── client.ts (REST client)
│   │   ├── triggers.ts (eventos que disparan workflows)
│   │   └── payloads.ts (tipos de datos)
│   │
│   ├── pdf/
│   │   ├── generator.ts (html-to-pdf)
│   │   └── templates/
│   │       └── quotation.html
│   │
│   ├── email/
│   │   ├── sender.ts (Resend/SendGrid)
│   │   ├── templates/
│   │   │   ├── quotation-confirmation.mjml
│   │   │   ├── appointment-reminder.mjml
│   │   │   └── feedback-survey.mjml
│   │   └── types.ts
│   │
│   ├── auth/
│   │   ├── session.ts
│   │   ├── jwt.ts
│   │   └── roles.ts (RBAC)
│   │
│   └── utils/
│       ├── validation.ts
│       ├── errors.ts
│       └── response.ts
│
├── middleware/
│   ├── auth.ts (verificar JWT)
│   ├── rateLimit.ts (throttle)
│   └── logging.ts (audit trail)
│
└── types/
    ├── quotation.ts
    ├── appointment.ts
    ├── customer.ts
    └── api-responses.ts
```

---

## 🛠️ TECNOLOGÍAS

```
Backend: Next.js API Routes (Edge Runtime)
Database: PostgreSQL + Prisma ORM
Auth: JWT + NextAuth.js
Google Calendar: @google-cloud/calendar
n8n: REST API + Webhooks
PDF: puppeteer / html2pdf
Email: Resend / SendGrid
Caching: Redis (Vercel KV)
Validation: Zod / Joi
```

---

## 🗄️ SCHEMA DATABASE

```sql
-- Tabla: customers
CREATE TABLE customers (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  preferences JSON,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Tabla: quotations
CREATE TABLE quotations (
  id UUID PRIMARY KEY,
  customerId UUID NOT NULL,
  model VARCHAR(50) NOT NULL,
  power INT NOT NULL,
  basePrice DECIMAL(10,2) NOT NULL,
  totalPrice DECIMAL(10,2) NOT NULL,
  addOns JSON,
  status VARCHAR(50) DEFAULT 'pending',
  pdfUrl VARCHAR(500),
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (customerId) REFERENCES customers(id)
);

-- Tabla: appointments
CREATE TABLE appointments (
  id UUID PRIMARY KEY,
  quotationId UUID NOT NULL,
  customerId UUID NOT NULL,
  gestorId UUID,
  startTime TIMESTAMP NOT NULL,
  endTime TIMESTAMP NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  googleCalendarEventId VARCHAR(500),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (quotationId) REFERENCES quotations(id),
  FOREIGN KEY (customerId) REFERENCES customers(id)
);

-- Tabla: audit_logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  userId UUID,
  action VARCHAR(255) NOT NULL,
  resourceType VARCHAR(100),
  resourceId UUID,
  changes JSON,
  timestamp TIMESTAMP DEFAULT NOW()
);
```

---

## 🔌 ENDPOINTS API

### Quotations
```typescript
// POST /api/quotations
// Body: { model, power, addOns, contact: { email, phone, city } }
// Response: { id, total, pdfUrl, nextSteps }

// GET /api/quotations
// Query: ?status=pending&limit=10
// Response: { data: [...], total: 50, page: 1 }

// GET /api/quotations/:id
// Response: { id, model, power, total, status, pdfUrl, ... }

// PATCH /api/quotations/:id
// Body: { status: 'confirmed' }
// Response: { success: true, updatedAt }
```

### Calendar & Appointments
```typescript
// GET /api/calendar/availability
// Query: ?date=2026-04-10&duration=30
// Response: {
//   date: "2026-04-10",
//   slots: [
//     { time: "10:00", available: true },
//     { time: "10:30", available: false },
//     ...
//   ]
// }

// POST /api/appointments
// Body: { quotationId, startTime, preferredGesor }
// Response: { id, confirmed: true, reminderEmail: true }
```

---

## 🔄 WORKFLOWS n8n

### Workflow 1: "Quotation Received"
```
Trigger: Webhook from /api/quotations
├─ 1. Save to PostgreSQL
├─ 2. Generate PDF (puppeteer)
├─ 3. Send confirmation email
├─ 4. Create Google Calendar event (disponibilidad)
├─ 5. Notify team (WhatsApp - Agent C)
└─ 6. Create task in Airtable (optional)
```

### Workflow 2: "Appointment Confirmed"
```
Trigger: Webhook from /api/appointments
├─ 1. Update quotation status
├─ 2. Send confirmation email with details
├─ 3. Send WhatsApp to customer
├─ 4. Notify assigned gesor
├─ 5. Block time in Google Calendar (owner)
└─ 6. Schedule reminder email (24h before)
```

### Workflow 3: "Appointment Completed"
```
Trigger: Manual via dashboard or scheduled
├─ 1. Mark appointment as completed
├─ 2. Send feedback survey (WhatsApp)
├─ 3. Create next steps (installation proposal)
├─ 4. Archive in CRM
└─ 5. Generate invoice (future)
```

---

## 🔐 SEGURIDAD & AUTENTICACIÓN

```typescript
// JWT Bearer Token
// Headers: { Authorization: "Bearer eyJhbGc..." }

// Roles:
ADMIN          → Todos los accesos
GESTOR         → CRUD quotations, appointments
CUSTOMER       → Solo ver sus datos
PUBLIC         → Solo GET /api/products

// Rate Limiting:
- 100 requests/hour (API general)
- 5 requests/min (login endpoint)
- 10 requests/min (n8n webhooks)

// CORS:
- Trusted domains: saunierduval.sectorclima.es, dashboard.local
```

---

## 📊 ERROR HANDLING

```typescript
// Success Response (200)
{
  success: true,
  data: { ... },
  timestamp: "2026-04-05T10:30:00Z"
}

// Error Response (400/500)
{
  success: false,
  error: {
    code: "INVALID_MODEL",
    message: "Model must be one of: thematik, themafast, thelia",
    statusCode: 400
  }
}

// Validation Error (422)
{
  success: false,
  errors: {
    email: "Invalid email format",
    phone: "Must be 9 digits"
  }
}
```

---

## 🔧 SETUP & DEPLOYMENT

### Local Development
```bash
# 1. Copiar .env.local
cp .env.example .env.local

# 2. Setup PostgreSQL local
docker run -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:15

# 3. Prisma setup
npx prisma migrate dev --name init

# 4. Run Next.js
npm run dev
```

### Production (Vercel)
```
Database: Vercel PostgreSQL
Cache: Vercel KV
Secrets: Environment variables en Vercel
n8n: Self-hosted o cloud.n8n.io
```

---

## ✅ CHECKLIST DE ENTREGABLES

### Fase 1: Estructura Base (Semana 1)
- [ ] PostgreSQL schema + migrations
- [ ] Prisma setup + types
- [ ] Basic auth middleware (JWT)
- [ ] Error handling utilities
- [ ] API response wrapper

### Fase 2: Core APIs (Semana 1-2)
- [ ] POST /api/quotations (crear)
- [ ] GET /api/quotations (listar)
- [ ] GET /api/quotations/:id (detalle)
- [ ] PATCH /api/quotations/:id (actualizar)
- [ ] DELETE /api/quotations/:id (eliminar)

### Fase 3: Google Calendar (Semana 2)
- [ ] Google OAuth setup
- [ ] Calendar client initialized
- [ ] GET /api/calendar/availability
- [ ] POST /api/appointments
- [ ] Sync webhook handler

### Fase 4: Automations (Semana 2-3)
- [ ] PDF generator (Puppeteer)
- [ ] Email templates (MJML)
- [ ] n8n workflows (3 main)
- [ ] Webhook receivers

### Fase 5: Testing & Deploy (Semana 3)
- [ ] Unit tests (Jest)
- [ ] Integration tests
- [ ] Load testing (k6)
- [ ] Vercel deployment
- [ ] Production env vars

---

## 📊 MÉTRICAS DE ÉXITO

```
✅ API Response Time: <200ms (p95)
✅ Database Query Time: <100ms (p95)
✅ Uptime: 99.9%
✅ Error Rate: <0.1%
✅ PDF Generation: <5s
✅ Email Delivery: >98% success
✅ Calendar Sync: <1s
```

---

## 🔗 INTEGRACIONES

### Con Agent A (Frontend)
```
POST /api/quotations ← desde cotizador
GET  /api/products   ← para catálogo
```

### Con Agent C (WhatsApp/CRM)
```
Webhook: quotation:created → enviar WhatsApp
Webhook: appointment:confirmed → notificar
```

### Con Agent D (SEO/Ads)
```
POST /api/analytics/events ← conversiones
GET  /api/products ← feed de productos
```

---

## 📝 INSTRUCCIONES FINALES

1. **Setup DB**: Crear PostgreSQL + Prisma
2. **Implement Auth**: JWT middleware
3. **Build APIs**: Empezar por quotations
4. **Setup Google Calendar**: OAuth integration
5. **Configure n8n**: Workflows y webhooks
6. **Testing**: Jest + integration tests
7. **Deploy**: Vercel + env vars

---

## 🚀 KICKOFF COMMAND

Para Agent B, usa este prompt en Claude Code:

```
Eres el Jefe de Backend & Automatización. Tu misión es construir una API REST robusta 
que procese cotizaciones, integre con Google Calendar y maneje automatizaciones via n8n.
Lee AGENT-B-BACKEND-AUTOMATION.md para los detalles técnicos exactos.

Implementa:
1. PostgreSQL schema + Prisma
2. JWT authentication
3. Quotations API (CRUD)
4. Appointments + Google Calendar sync
5. n8n webhook receivers
6. PDF generator
7. Email templates

Asegúrate de que todos los endpoints tengan validación Zod y proper error handling.
Empieza con la base de datos y auth.
```

---

**Asignado a:** Backend Developer + DevOps
**Revisado por:** CTO + Tech Lead
**Última actualización:** Abril 2026
