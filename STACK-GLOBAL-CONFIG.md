# 🏗️ STACK GLOBAL - CONFIGURACIÓN COMPLETA
## Saunier Duval SectorClima 2026 - Todas las Herramientas & Servicios

**Actualizado:** Abril 2026
**Status:** 📋 CHECKLIST MASTER

---

## 🎯 STACK DEFINIDO

```
FRONTEND                    BACKEND                 AUTOMATIZACIÓN
┌──────────────────┐      ┌──────────────────┐     ┌──────────────┐
│ Next.js 15       │      │ Node.js 18+      │     │ n8n (Cloud)  │
│ React 19         │      │ TypeScript       │     │ Webhooks     │
│ TypeScript       │      │ Prisma ORM       │     │ Automations  │
│ Tailwind CSS     │      │ PostgreSQL 15    │     │              │
│ Framer Motion    │      │ NextAuth.js      │     │              │
│ Zustand          │      │ Zod Validation   │     │              │
└──────────────────┘      └──────────────────┘     └──────────────┘

INTEGRACIONES EXTERNAS (APIS)
┌────────────────────────────────────────────────────────┐
│ • Google Calendar API v3 (Disponibilidad)            │
│ • WhatsApp Cloud API / Meta (Mensajería)             │
│ • YouTube Data API v3 (Contenido)                    │
│ • Google Analytics 4 (Tracking)                      │
│ • Meta Pixel (Conversiones)                          │
│ • Airtable API (CRM)                                 │
│ • Resend / SendGrid (Email)                          │
│ • Puppeteer (PDF Generation)                         │
└────────────────────────────────────────────────────────┘

HOSTING & DEPLOYMENT
┌────────────────────────────────────────────────────────┐
│ • Vercel (Next.js + API Routes)                      │
│ • Vercel PostgreSQL (Database)                       │
│ • Vercel KV (Cache/Redis)                            │
│ • GitHub (Source Code)                               │
│ • n8n Cloud (Automatización)                         │
└────────────────────────────────────────────────────────┘

MONITORING & ANALYTICS
┌────────────────────────────────────────────────────────┐
│ • Sentry (Error Tracking)                            │
│ • Google Analytics 4                                 │
│ • Meta Pixel                                         │
│ • Vercel Analytics                                   │
│ • n8n Logs                                           │
└────────────────────────────────────────────────────────┘
```

---

## 📦 DEPENDENCIAS NPM (package.json)

### Core
```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.3.0"
}
```

### UI & Styling
```json
{
  "tailwindcss": "^3.3.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0",
  "framer-motion": "^10.0.0",
  "@headlessui/react": "^1.7.0",
  "lucide-react": "^0.263.0"
}
```

### Forms & Validation
```json
{
  "react-hook-form": "^7.48.0",
  "zod": "^3.22.0",
  "@hookform/resolvers": "^3.3.0"
}
```

### State Management
```json
{
  "zustand": "^4.4.0"
}
```

### Database & ORM
```json
{
  "@prisma/client": "^5.7.0",
  "prisma": "^5.7.0"
}
```

### Authentication
```json
{
  "next-auth": "^4.24.0",
  "jsonwebtoken": "^9.1.0",
  "bcryptjs": "^2.4.3"
}
```

### External APIs
```json
{
  "@google-cloud/calendar": "^3.5.0",
  "axios": "^1.6.0",
  "@vercel/kv": "^0.2.0"
}
```

### PDF & Media
```json
{
  "puppeteer": "^21.0.0",
  "html2pdf": "^0.10.0",
  "sharp": "^0.32.0"
}
```

### Email
```json
{
  "resend": "^1.0.0",
  "mjml": "^4.14.0"
}
```

### Testing
```json
{
  "jest": "^29.7.0",
  "@testing-library/react": "^14.0.0",
  "@testing-library/jest-dom": "^6.1.0"
}
```

### Linting & Formatting
```json
{
  "eslint": "^8.50.0",
  "prettier": "^3.0.0",
  "eslint-config-next": "^15.0.0"
}
```

**Full package.json ya creado ✓**

---

## 🔐 VARIABLES DE ENTORNO (.env.local)

```bash
# Next.js / General
NEXT_PUBLIC_SITE_URL=https://saunierduval.sectorclima.es
NEXT_PUBLIC_BRAND_NAME="Saunier Duval"
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/saunierduval"
DIRECT_DATABASE_URL="postgresql://..."  # For Prisma migrations

# Authentication
NEXTAUTH_SECRET="your-super-secret-key-32-chars"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret-key"

# Google Calendar API
GOOGLE_CALENDAR_CLIENT_ID="xxx.apps.googleusercontent.com"
GOOGLE_CALENDAR_CLIENT_SECRET="xxxxxxxxxxxx"
GOOGLE_CALENDAR_REDIRECT_URI="http://localhost:3000/api/auth/callback/google"
GOOGLE_CALENDAR_ID="your-calendar-id@group.calendar.google.com"

# WhatsApp / Meta
WHATSAPP_BUSINESS_ACCOUNT_ID="xxxxxxxxxxxxx"
WHATSAPP_PHONE_NUMBER_ID="xxxxxxxxxxxxx"
WHATSAPP_ACCESS_TOKEN="EAAxx..."
WHATSAPP_APP_ID="xxxxxxxxxxxxx"
WHATSAPP_APP_SECRET="xxxxxxxxxxxx"
META_PIXEL_ID="xxxxxxxxxxxxxxx"

# YouTube API
YOUTUBE_API_KEY="AIzaSyxxxxxxxxxx"
YOUTUBE_CHANNEL_ID="UCxxxxxxxxxxxxxx"

# Google Analytics
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"

# Email Service (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxx"
ADMIN_EMAIL="admin@sectorclima.es"

# n8n (Automation)
N8N_WEBHOOK_URL="https://n8n.example.com/webhook/"
N8N_API_KEY="n8n_xxxxxxxxxxxx"

# Airtable
AIRTABLE_API_KEY="pat_xxxxxxxxxxxxx"
AIRTABLE_BASE_ID="appxxxxxxxxxx"
AIRTABLE_CONTACTS_TABLE="tblxxxxxxxxxx"

# Redis/Cache (Vercel KV)
KV_REST_API_URL="https://xxx.kv.vercel.app"
KV_REST_API_TOKEN="AxxxxxxxxxxxCg=="

# Sentry (Error Tracking)
NEXT_PUBLIC_SENTRY_DSN="https://xxxxx@xxxx.ingest.sentry.io/xxxxx"

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_WHATSAPP=true
ENABLE_GOOGLE_CALENDAR=true
MAINTENANCE_MODE=false

# API Keys Internos
API_SECRET="your-internal-api-secret"
RATE_LIMIT_ENABLED=true
```

**Archivo .env.example ya creado ✓**

---

## 🔌 APIS EXTERNAS NECESARIAS

### 1️⃣ **GOOGLE CALENDAR API**
```
✅ Propósito: Sincronizar disponibilidad de citas
✅ Endpoint: /api/calendar/availability
✅ Auth: OAuth 2.0 + Service Account
✅ Scopes: calendar.readonly, calendar

📋 Setup:
1. Google Cloud Console → Create Project
2. Enable Google Calendar API
3. Create OAuth 2.0 credentials (Web app)
4. Download client_secret.json
5. Service Account para acceso programático
6. Guardar CLIENT_ID, CLIENT_SECRET, CALENDAR_ID

💰 Pricing: Gratuito (quota: 1M requests/day)
```

### 2️⃣ **WHATSAPP CLOUD API (Meta)**
```
✅ Propósito: Enviar/recibir mensajes, templates
✅ Endpoint: /api/webhooks/whatsapp
✅ Auth: Bearer Token (Access Token)
✅ Versión: v18.0+

📋 Setup:
1. Meta Business Manager → WhatsApp Business Account
2. Setup Business Account + Phone Number
3. Create API access (System User)
4. Generate Access Token
5. Configure Webhook + Verify Token
6. Create & approve Message Templates
7. Guardar: BUSINESS_ACCOUNT_ID, PHONE_ID, ACCESS_TOKEN

💰 Pricing: 
   - Free tier: 1,000 messages/day
   - Paid: $0.0079-0.0105 per message (after free tier)
```

### 3️⃣ **YOUTUBE DATA API v3**
```
✅ Propósito: Publicar videos, obtener analytics
✅ Endpoint: /api/youtube/*
✅ Auth: API Key + OAuth
✅ Rate Limit: 10,000 units/day

📋 Setup:
1. Google Cloud Console → Create Project
2. Enable YouTube Data API v3
3. Create API Key (for public data)
4. Create OAuth credentials (for uploads)
5. Guardar: API_KEY, CHANNEL_ID

💰 Pricing: Gratuito (quota: 10K units/día)
```

### 4️⃣ **GOOGLE ANALYTICS 4**
```
✅ Propósito: Trackear eventos, conversiones, user journey
✅ Endpoint: JavaScript SDK + Measurement Protocol
✅ Auth: Measurement ID

📋 Setup:
1. Google Analytics → Create GA4 Property
2. Obtener Measurement ID (G-XXXXXXXXXX)
3. Instalar gtag.js en site
4. Definir custom events
5. Crear conversion goals
6. Setup audiences

💰 Pricing: Gratuito (2M hits/month free)
```

### 5️⃣ **META PIXEL (Conversions)**
```
✅ Propósito: Trackear conversiones, audience building
✅ Endpoint: JavaScript SDK + Conversion API
✅ Auth: Pixel ID + Access Token

📋 Setup:
1. Meta Business Manager → Pixels
2. Create Pixel (if not exists)
3. Install Pixel Code
4. Setup Conversion API (server-side)
5. Create Custom Conversions (lead, purchase)
6. Setup Audiences

💰 Pricing: Gratuito
```

### 6️⃣ **AIRTABLE API**
```
✅ Propósito: CRM sync, Lead management
✅ Endpoint: REST API v0
✅ Auth: Bearer Token (API Key)

📋 Setup:
1. Airtable → Create Base (saunierduval-crm)
2. Create Tables: Contacts, Quotations, Appointments
3. Generate API Key (Personal Access Token)
4. Guardar: API_KEY, BASE_ID, TABLE_IDS

💰 Pricing: 
   - Free: 100 API calls/month
   - Pro: $12/user/month (unlimited API calls)
```

### 7️⃣ **RESEND (Email Service)**
```
✅ Propósito: Enviar emails confirmación, reminder
✅ Endpoint: REST API
✅ Auth: API Key

📋 Setup:
1. Resend.com → Sign up
2. Create API Key
3. Verify domain (sectorclima.es)
4. Guardar: API_KEY

💰 Pricing: 
   - Free: 100 emails/day
   - Pro: $20/month (3,000/day)
```

### 8️⃣ **n8n (Automation)**
```
✅ Propósito: Orquestar workflows (cotización → email → WhatsApp)
✅ Tipo: Cloud o Self-hosted
✅ Auth: API Key + Webhooks

📋 Setup:
1. n8n Cloud (https://n8n.cloud/) OR Self-hosted
2. Create account
3. Create workflows (3 principales):
   - quotation-received
   - appointment-confirmed
   - follow-up-reminder
4. Setup webhook receivers
5. Connect a APIs (WhatsApp, Email, Calendar)
6. Guardar: N8N_WEBHOOK_URL, API_KEY

💰 Pricing:
   - Cloud: $30/month (3 workflows)
   - Self-hosted: Gratuito
```

---

## 🔍 SERVICIOS EXTERNOS CHECKLIST

```
NECESARIOS
└─ Google Cloud Project (múltiples APIs)
   ├─ ✅ Google Calendar API
   ├─ ✅ YouTube Data API
   ├─ ✅ Google Analytics 4
   └─ ✅ OAuth 2.0 credentials

└─ Meta / Facebook Business Manager
   ├─ ✅ WhatsApp Business Account
   ├─ ✅ Meta Pixel
   └─ ✅ Meta Ads Manager

└─ Bases de datos & Hosting
   ├─ ✅ Vercel PostgreSQL
   ├─ ✅ Vercel KV (Redis)
   └─ ✅ GitHub (código)

└─ Servicios de aplicación
   ├─ ✅ Resend (Email)
   ├─ ✅ n8n Cloud (Automations)
   ├─ ✅ Airtable (CRM)
   └─ ✅ Sentry (Error tracking)

TOTALES
└─ 8 servicios externos
└─ 15+ APIs diferentes
└─ Presupuesto mensual: €80-150 (development)
└─ Escalable a millones de eventos/mes
```

---

## 📊 MAPEO DE DATOS

```
FLUJO: Frontend → Backend → Integraciones

1. Usuario selecciona producto (Agent A)
   └─ Data: { model, power, addOns, contact }
   └─ Envía: POST /api/quotations

2. Backend recibe & valida (Agent B)
   └─ Zod validation
   └─ Guarda en PostgreSQL
   └─ Crea Google Calendar event
   └─ Dispara n8n webhook

3. n8n ejecuta workflow
   └─ Genera PDF (Puppeteer)
   └─ Envía email (Resend)
   └─ Envía WhatsApp (Meta API)
   └─ Sincroniza Airtable

4. Agent C recibe en WhatsApp
   └─ Bot procesa intents
   └─ Sincroniza lead en Airtable

5. Agent D trackea
   └─ GA4 event enviado
   └─ Meta Pixel conversion
   └─ Datos en dashboard
```

---

## 🔑 CREDENTIAL MANAGEMENT

### Cómo almacenar credenciales SEGURO:

```bash
# ❌ NUNCA
export API_KEY="xxxxxxxxxxxxx"  # En código
const SECRET = "xxxxx"           # Hardcoded

# ✅ SIEMPRE
# En .env.local (gitignored)
API_KEY="xxxxxxxxxxxxx"

# En Vercel Project Settings
Settings → Environment Variables

# En GitHub Secrets (para CI/CD)
Settings → Secrets → New repository secret
```

### Rotación de credenciales:
```
Cada 90 días:
1. Generar nuevas credentials en cada servicio
2. Actualizar en .env.local
3. Actualizar en Vercel
4. Actualizar en GitHub Secrets
5. Revocar credenciales viejas
```

---

## 📈 LIMITES & QUOTAS

```
Google Calendar API:
├─ Free quota: 1M requests/day
├─ Rate limit: 10 req/sec per user
└─ Recomendado: Cache responses

WhatsApp Cloud API:
├─ Free: 1,000 msg/day
├─ Paid: $0.0079-0.0105 per msg (after free)
└─ Rate limit: 80 requests/sec

YouTube Data API:
├─ Free quota: 10,000 units/day
├─ 1 request = 1-100 units
└─ Recomendado: Batch requests

Google Analytics:
├─ Free: 2M hits/month
├─ Paid: Unlimited
└─ Real-time: 200K requests/hour

Meta Pixel:
├─ Free: Unlimited
└─ Rate limit: 10 requests/sec

Airtable:
├─ Free: 100 API calls/month
├─ Pro: Unlimited API calls
└─ Rate limit: 30 requests/sec

Resend:
├─ Free: 100 emails/day
├─ Pro: $20/month (3,000/day)
└─ Rate limit: 10 requests/sec

n8n Cloud:
├─ Free: 3 workflows
├─ Pro: $30/month
└─ Execution time: 2 hours max
```

### Estrategia para no exceder quotas:
```
✅ Implementar caching (Vercel KV)
✅ Batch requests cuando sea posible
✅ Usar scheduled jobs (n8n)
✅ Monitorear usage diario
✅ Set up alerts en Vercel
```

---

## 🚀 INSTANCIACIÓN DEL STACK

### Paso 1: Entorno Local
```bash
# Prerequisites
node --version  # v18+
npm --version   # v9+
git --version
docker --version

# Setup
git clone <repo>
cd saunierduval-sectorclima
cp .env.example .env.local
npm install

# Database local
docker run -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:15
npx prisma migrate dev --name init

# Run
npm run dev
# Open http://localhost:3000
```

### Paso 2: Vercel Setup
```bash
# Link proyecto
npm install -g vercel
vercel link

# Setup env vars (desde Vercel dashboard)
NEXT_PUBLIC_SITE_URL
DATABASE_URL
GOOGLE_CALENDAR_CLIENT_ID
... (todas las variables)

# Deploy
git push origin main
# Vercel deploya automáticamente
```

### Paso 3: Google Cloud Setup
```
1. Google Cloud Console
2. Create Project: "saunierduval"
3. Enable APIs:
   - Google Calendar API
   - YouTube Data API v3
   - Google Analytics Admin API
4. Create OAuth credentials
5. Create Service Account
6. Download keys → guardar seguro
7. Set up calendars en Google Calendar
```

### Paso 4: Meta / WhatsApp Setup
```
1. Meta Business Manager
2. Create Business Account
3. Create / Link WhatsApp Business Account
4. Setup Phone Number
5. Generate API credentials
6. Create message templates
7. Configure webhook endpoint
8. Test webhook connection
```

### Paso 5: n8n Setup
```
1. n8n Cloud sign up (https://n8n.cloud)
2. Create workflows:
   ├─ quotation-received
   ├─ appointment-confirmed
   └─ follow-up-email
3. Configure triggers (webhooks)
4. Connect APIs
5. Test workflows
6. Set to active
```

---

## 📋 DEPLOYMENT CHECKLIST

```
Pre-Production
├─ ✅ All env vars set
├─ ✅ Database migrated
├─ ✅ APIs tested (postman/curl)
├─ ✅ Webhooks verified
├─ ✅ Security audit
└─ ✅ Load testing

Production
├─ ✅ Vercel deployment
├─ ✅ DNS configured
├─ ✅ SSL certificate (auto)
├─ ✅ Monitoring active (Sentry)
├─ ✅ Analytics configured
└─ ✅ Backup automated

Post-Launch
├─ ✅ 24h monitoring
├─ ✅ Performance review
├─ ✅ Security checks
├─ ✅ User feedback
└─ ✅ Metrics analysis
```

---

**STACK COMPLETO DEFINIDO ✓**
**LISTO PARA CONFIGURAR EN CLAUDE CODE**

