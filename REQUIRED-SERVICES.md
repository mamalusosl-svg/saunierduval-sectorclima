# 📦 SERVICIOS REQUERIDOS - GUÍA DE ADQUISICIÓN
## Todos los servicios, URLs y cómo obtener acceso

**Última actualización:** Abril 2026
**Costo estimado:** €80-150/mes (development)

---

## 🚀 SERVICIOS CRÍTICOS (Deben estar listos DÍA 1)

### 1. **GITHUB**
```
Propósito: Control de versiones, repositorio
URL: https://github.com
Costo: GRATUITO (público)

✅ SETUP:
1. Crear cuenta (si no existe)
   https://github.com/signup
2. Crear repositorio: saunierduval-sectorclima
3. Clone en local: git clone <url>
4. Add collaborators (equipo)
5. Setup branch protection (main)
6. Enable Actions (CI/CD)

📋 CHECKLIST:
├─ ✅ Repo creado
├─ ✅ Collaborators agregados
├─ ✅ .gitignore configurado
├─ ✅ README.md presente
└─ ✅ First commit pushed
```

### 2. **VERCEL**
```
Propósito: Hosting Next.js + PostgreSQL + KV
URL: https://vercel.com
Costo: GRATUITO (hobby) o $20/month (pro)

✅ SETUP:
1. Sign up con GitHub
   https://vercel.com/signup
2. Link GitHub account
3. Import repository
4. Create project "saunierduval-production"
5. Setup environment variables
6. Setup PostgreSQL addon
7. Setup KV (Redis) addon
8. Configure domain (saunierduval.sectorclima.es)

📋 CHECKLIST:
├─ ✅ Vercel account creado
├─ ✅ GitHub linked
├─ ✅ Proyecto importado
├─ ✅ PostgreSQL provisioned
├─ ✅ KV provisioned
├─ ✅ Environment variables seteadas
├─ ✅ Domain configured
└─ ✅ First deployment successful

💰 PRICING:
├─ Hobby: GRATUITO (serverless, 12 concurrent)
├─ Pro: $20/month
└─ PostgreSQL: $15/month (1GB storage)
└─ KV: $5/month
```

### 3. **GOOGLE CLOUD PROJECT**
```
Propósito: APIs (Calendar, YouTube, Analytics)
URL: https://console.cloud.google.com
Costo: FREEMIUM (varies by API)

✅ SETUP COMPLETO:
1. Ir a https://console.cloud.google.com
2. Create new project "Saunier Duval 2026"
3. Habilitar APIs:

   A. GOOGLE CALENDAR API
   ├─ Search "Google Calendar API"
   ├─ Enable
   ├─ Create OAuth 2.0 Credentials
   │  ├─ Application type: Web application
   │  ├─ Authorized origins: localhost:3000, saunierduval.sectorclima.es
   │  ├─ Authorized redirect URIs: /api/auth/callback/google
   │  └─ Save CLIENT_ID, CLIENT_SECRET
   ├─ Create Service Account
   │  ├─ Download JSON key
   │  └─ Share calendar with service account email
   └─ Guardar: GOOGLE_CALENDAR_CLIENT_ID, CLIENT_SECRET, CALENDAR_ID

   B. YOUTUBE DATA API v3
   ├─ Search "YouTube Data API"
   ├─ Enable
   ├─ Create API Key
   │  ├─ Restrict to YouTube Data API
   │  ├─ Restrict to IP (opcional)
   │  └─ Copy API_KEY
   └─ Guardar: YOUTUBE_API_KEY, YOUTUBE_CHANNEL_ID

   C. GOOGLE ANALYTICS ADMIN API
   ├─ Search "Google Analytics Admin API"
   ├─ Enable
   ├─ Create Service Account
   │  ├─ Download JSON key
   │  └─ Add to GA4 property with Editor access
   └─ Guardar para futuro

4. Setup OAuth Consent Screen
   ├─ User Type: External
   ├─ Add scopes: calendar, youtube, analytics
   ├─ Add test users (equipo)
   └─ Publish

📋 CHECKLIST:
├─ ✅ Project creado
├─ ✅ Billing habilitado (free tier)
├─ ✅ Calendar API enabled
├─ ✅ YouTube API enabled
├─ ✅ OAuth credentials creadas
├─ ✅ Service account creado
├─ ✅ API keys guardadas seguro
└─ ✅ Credentials en .env.local

💰 PRICING:
├─ Google Calendar: GRATUITO (1M req/day)
├─ YouTube Data: GRATUITO (10K units/day)
└─ Google Analytics: FREEMIUM
```

### 4. **META / FACEBOOK BUSINESS MANAGER**
```
Propósito: WhatsApp Business Account, Pixel, Ads
URL: https://business.facebook.com
Costo: FREEMIUM (WhatsApp $0.0079/msg after free tier)

✅ SETUP PASO A PASO:

1. META BUSINESS ACCOUNT
   └─ https://business.facebook.com
   ├─ Create/Login account
   ├─ Verify business
   ├─ Add payment method
   └─ Guardar: BUSINESS_ID

2. WHATSAPP BUSINESS ACCOUNT
   └─ Business Manager → WhatsApp Accounts
   ├─ Create WhatsApp Business Account
   ├─ Verify phone number (+34...)
   ├─ Create API access
   ├─ Create System User (for API access)
   ├─ Generate access token (never expires)
   ├─ Create message templates (5 required):
   │  ├─ welcome_template
   │  ├─ product_catalog
   │  ├─ quotation_confirmation
   │  ├─ appointment_reminder
   │  └─ follow_up
   ├─ Get approval for templates (24-48h)
   ├─ Setup webhook + verify token
   ├─ Test webhook connection
   └─ Guardar: WHATSAPP_BUSINESS_ACCOUNT_ID, PHONE_NUMBER_ID, ACCESS_TOKEN

3. META PIXEL (Para conversions)
   └─ Events Manager → Pixels
   ├─ Create Pixel "Saunier Duval"
   ├─ Install Pixel code (auto in Next.js)
   ├─ Create custom conversions:
   │  ├─ "Quotation Started"
   │  ├─ "Quotation Completed"
   │  └─ "Appointment Confirmed"
   ├─ Create audiences:
   │  ├─ "Website Visitors"
   │  ├─ "Quotation Starters"
   │  └─ "Quotation Completers"
   └─ Guardar: META_PIXEL_ID

4. META ADS MANAGER
   └─ Ads Manager → Create account
   ├─ Link to Pixel
   ├─ Setup payment method
   └─ Ready for campaigns (Agent D)

📋 CHECKLIST:
├─ ✅ Business Manager account
├─ ✅ WhatsApp Business Account
├─ ✅ Phone number verified
├─ ✅ API System User created
├─ ✅ Access token generated
├─ ✅ Message templates created & approved
├─ ✅ Webhook configured
├─ ✅ Meta Pixel installed
├─ ✅ Custom conversions defined
└─ ✅ Audience segments created

💰 PRICING:
├─ WhatsApp: GRATUITO (1K msg/day) + $0.0079-0.0105/msg after
├─ Meta Pixel: GRATUITO
├─ Meta Ads: FLEXIBLE (€5/day minimum)
└─ Total first month: ~€30
```

---

## 📧 SERVICIOS COMPLEMENTARIOS

### 5. **RESEND (Email Service)**
```
Propósito: Enviar emails (confirmación, reminders)
URL: https://resend.com
Costo: FREEMIUM

✅ SETUP:
1. Sign up https://resend.com/signup
2. Create API Key
   └─ Dashboard → API Keys → Create
3. Verify domain (sectorclima.es)
   ├─ Add CNAME records en DNS
   ├─ Wait for verification (30 min)
   └─ Mark as verified
4. Create email addresses:
   ├─ no-reply@sectorclima.es
   ├─ info@sectorclima.es
   └─ support@sectorclima.es
5. Test API
   └─ curl -X POST https://api.resend.com/emails ...

📋 CHECKLIST:
├─ ✅ Account creado
├─ ✅ API key generada
├─ ✅ Domain verificado
├─ ✅ Email addresses creadas
├─ ✅ SMTP configured (optional)
└─ ✅ API key en .env.local

💰 PRICING:
├─ Free: 100 emails/day
├─ Pro: $20/month (3,000/day)
└─ Enterprise: Custom
```

### 6. **AIRTABLE (CRM)**
```
Propósito: CRM sync, Lead management
URL: https://airtable.com
Costo: FREEMIUM

✅ SETUP:
1. Sign up https://airtable.com/signup
2. Create Base "saunierduval-crm"
3. Create Tables:
   ├─ Contacts
   │  ├─ Email (unique)
   │  ├─ Phone
   │  ├─ Name
   │  ├─ City
   │  ├─ Lead Score (0-100)
   │  └─ Pipeline Stage (Lead, Prospect, Customer)
   │
   ├─ Quotations
   │  ├─ Contact ID (link)
   │  ├─ Model
   │  ├─ Power
   │  ├─ Total Price
   │  ├─ Status
   │  └─ Created Date
   │
   └─ Appointments
      ├─ Contact ID (link)
      ├─ Quotation ID (link)
      ├─ Date & Time
      ├─ Status
      └─ Notes

4. Generate API Key
   └─ Account → API → Generate token
5. Get Base ID y Table IDs
   └─ https://airtable.com/api
6. Test connection
   └─ curl -H "Authorization: Bearer xxx" ...

📋 CHECKLIST:
├─ ✅ Account creado
├─ ✅ Base creado
├─ ✅ Tables creadas
├─ ✅ Fields definidos
├─ ✅ API key generada
└─ ✅ API key en .env.local

💰 PRICING:
├─ Free: 100 API calls/month
├─ Plus: $12/user/month (unlimited API)
└─ For this project: Plus plan
```

### 7. **n8n (Automation)**
```
Propósito: Orquestar workflows (email, WhatsApp, etc)
URL: https://n8n.cloud OR self-hosted
Costo: GRATUITO (self-hosted) o $30/month (cloud)

✅ SETUP:

Opción A: n8n Cloud (RECOMENDADO)
├─ Sign up https://n8n.cloud/signup
├─ Create workspace "saunier-duval"
├─ Create 3 workflows:
│  ├─ quotation-received
│  ├─ appointment-confirmed
│  └─ follow-up-email
├─ Setup webhook triggers
├─ Configure integrations:
│  ├─ Resend (Email)
│  ├─ Meta WhatsApp
│  ├─ Airtable (CRM)
│  └─ Google Calendar
├─ Test workflows
├─ Deploy to production
└─ Guardar: N8N_WEBHOOK_URL, API_KEY

Opción B: Self-hosted (Docker)
├─ docker run -d -p 5678:5678 n8nio/n8n
├─ Access http://localhost:5678
├─ Setup (same workflows)
└─ Guardar: N8N_WEBHOOK_URL (tu servidor)

📋 CHECKLIST:
├─ ✅ n8n cuenta/instancia creada
├─ ✅ 3 workflows creados
├─ ✅ Integraciones conectadas
├─ ✅ Webhooks configurados
├─ ✅ Workflows testeados
└─ ✅ Webhook URLs guardadas

💰 PRICING:
├─ Self-hosted: GRATUITO
├─ Cloud free: GRATUITO (limited)
├─ Cloud pro: $30/month (3 workflows, unlimited executions)
└─ Para este proyecto: Self-hosted recomendado
```

### 8. **SENTRY (Error Tracking)**
```
Propósito: Monitorear errores en producción
URL: https://sentry.io
Costo: FREEMIUM

✅ SETUP:
1. Sign up https://sentry.io/signup
2. Create organization "Saunier Duval"
3. Create project "saunierduval-web"
4. Select "Next.js" as platform
5. Copy DSN (Data Source Name)
6. Install SDK: npm install @sentry/nextjs
7. Configure in next.config.js
8. Setup error boundaries
9. Create alerts (critical errors)

📋 CHECKLIST:
├─ ✅ Sentry account
├─ ✅ Project creado
├─ ✅ DSN copiado
├─ ✅ SDK instalado
├─ ✅ Configurado en app
└─ ✅ DSN en .env.local

💰 PRICING:
├─ Free: 5K events/month
├─ Pro: $29/month
└─ Para desarrollo: Free suficiente
```

---

## 🎥 SERVICIOS PARA AGENT D (YouTube)

### 9. **YOUTUBE STUDIO**
```
Propósito: Publicar videos, gestionar canal
URL: https://studio.youtube.com
Costo: GRATUITO

✅ SETUP:
1. Google account (ya existe)
2. ir a https://youtube.com
3. Create channel "Saunier Duval"
4. Customize channel:
   ├─ Profile picture (logo)
   ├─ Banner art
   ├─ Description
   ├─ Links al sitio web
   └─ Contact info
5. Setup playlists:
   ├─ Educational
   ├─ Inspirational
   ├─ Promotional
   └─ Testimonials
6. Configure settings:
   ├─ Comments (auto-approve)
   ├─ Monetization (later)
   └─ Advanced settings

📋 CHECKLIST:
├─ ✅ Channel creado
├─ ✅ Customización completa
├─ ✅ Playlists creadas
├─ ✅ Channel ID guardado
└─ ✅ Video uploads ready

💰 PRICING: GRATUITO
```

### 10. **GOOGLE ANALYTICS 4**
```
Propósito: Trackear eventos, user journey
URL: https://analytics.google.com
Costo: FREEMIUM

✅ SETUP:
1. Google Analytics → Create Property
2. Setup GA4 para sitio web
3. Obtener Measurement ID (G-XXXXXXXXXX)
4. Install gtag.js (via @react-ga/next)
5. Define custom events:
   ├─ view_catalog
   ├─ quotation_started
   ├─ quotation_completed
   └─ appointment_confirmed
6. Create conversion goals
7. Setup audiences
8. Connect YouTube Studio (analytics)

📋 CHECKLIST:
├─ ✅ GA4 property creado
├─ ✅ Measurement ID copiado
├─ ✅ gtag instalado
├─ ✅ Custom events definidos
├─ ✅ Conversion goals creados
└─ ✅ ID en .env.local

💰 PRICING: FREEMIUM (2M hits/month)
```

---

## 💰 PRICING SUMMARY

```
MONTHLY COSTS BREAKDOWN:

Hosting & Database
├─ Vercel Pro: $20
├─ PostgreSQL: $15
├─ KV Cache: $5
└─ Subtotal: $40

APIs & Services
├─ n8n Cloud: $30 (or $0 self-hosted)
├─ Airtable Plus: $12
├─ Resend Pro: $20
├─ Sentry Pro: $0 (free tier)
└─ Subtotal: $62 (or $32 self-hosted)

Marketing & Ads
├─ Meta Ads: $100 (flexible)
├─ Google Ads (optional): $0
└─ Subtotal: $100

TOTAL MONTHLY: €150-200
(Development stage)

PRODUCTION (6 months+)
├─ Vercel Enterprise: $80
├─ PostgreSQL: $15
├─ KV: $5
├─ n8n Cloud Pro: $30
├─ Airtable Pro: $24 (2 users)
├─ Resend Pro: $20
├─ Meta Ads: €300+
├─ Sentry Pro: $29
└─ TOTAL: €500+
```

---

## ✅ FINAL CHECKLIST (PRE-LAUNCH)

```
SERVICIOS CRÍTICOS
├─ ✅ GitHub repository
├─ ✅ Vercel hosting
├─ ✅ PostgreSQL database
├─ ✅ Google Cloud (Calendar, YouTube APIs)
├─ ✅ Meta Business Manager (WhatsApp)
└─ ✅ n8n automation

SERVICIOS COMPLEMENTARIOS
├─ ✅ Resend (Email)
├─ ✅ Airtable (CRM)
├─ ✅ Sentry (Error tracking)
└─ ✅ Google Analytics 4

CREDENCIALES GUARDADAS
├─ ✅ .env.local (local development)
├─ ✅ Vercel env vars (production)
└─ ✅ Secrets.json (sensitive data)

CONFIGURACIONES COMPLETAS
├─ ✅ OAuth flows
├─ ✅ Webhook endpoints
├─ ✅ API integrations
├─ ✅ Database migrations
└─ ✅ n8n workflows

TESTING & MONITORING
├─ ✅ Local testing completo
├─ ✅ Staging environment
├─ ✅ Production monitoring
├─ ✅ Alert systems
└─ ✅ Backup procedures
```

---

**TODOS LOS SERVICIOS IDENTIFICADOS & DOCUMENTADOS ✓**

