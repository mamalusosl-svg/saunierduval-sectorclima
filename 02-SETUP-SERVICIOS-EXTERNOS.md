# 🔧 SETUP SERVICIOS EXTERNOS 2026
## Configuración Completa de APIs y Plataformas

**Fecha:** Abril 2026
**Duración:** 2-3 horas (hacer antes que agentes comiencen)
**Criticidad:** 🔴 CRÍTICO - Sin esto, los agentes no pueden trabajar
**Responsable:** CTO

---

## 📋 SERVICIOS A CONFIGURAR

```
1️⃣  Google Cloud (Calendar, YouTube, Analytics)
2️⃣  Meta / Facebook (WhatsApp, Pixel, Ads)
3️⃣  Airtable (CRM)
4️⃣  Resend (Email)
5️⃣  n8n (Automation)
6️⃣  Vercel (Database + Hosting)
7️⃣  Sentry (Error Tracking)

TOTAL: 7 servicios
TIEMPO ESTIMADO: 2-3 horas
```

---

## 1️⃣ GOOGLE CLOUD SETUP

### 1.1 Crear Proyecto
```
1. Ir a: https://console.cloud.google.com
2. Click: "Select a Project" (arriba izquierda)
3. Click: "New Project"
4. Name: "saunier-duval"
5. Organization: (dejar vacío)
6. Click: "Create"
7. Esperar 2-3 minutos
```

### 1.2 Habilitar Google Calendar API
```
1. Search: "Google Calendar API"
2. Click: "Enable"
3. Click: "Create Credentials"
4. Application type: "Web application"
5. Name: "saunier-duval-web"
6. Authorized origins: 
   - http://localhost:3000
   - https://saunierduval.sectorclima.es
7. Authorized redirect URIs:
   - http://localhost:3000/api/auth/callback/google
   - https://saunierduval.sectorclima.es/api/auth/callback/google
8. Click: "Create"
9. Copiar: CLIENT_ID y CLIENT_SECRET

GUARDAR:
GOOGLE_CALENDAR_CLIENT_ID="..."
GOOGLE_CALENDAR_CLIENT_SECRET="..."
```

### 1.3 Crear Service Account para Calendar
```
1. En Google Cloud Console: Credentials
2. Click: "Create Credentials" → "Service Account"
3. Service account name: "saunier-calendar"
4. Click: "Create and continue"
5. Grant basic Editor role
6. Click: "Continue"
7. En "Service accounts" list, click en el que creaste
8. Tab: "Keys"
9. Click: "Add Key" → "Create new key"
10. Key type: "JSON"
11. Click: "Create"
12. Descargar archivo JSON (guardar seguro)

GUARDAR:
- Guardar archivo JSON (para Agent B)
- service_account_email: (del JSON)
```

### 1.4 Habilitar YouTube Data API
```
1. Search: "YouTube Data API v3"
2. Click: "Enable"
3. En Credentials: "Create Credentials"
4. API: "YouTube Data API v3"
5. Calling from: "Web browser (JavaScript)"
6. Public data: "Yes"
7. Click: "What credentials do I need?"
8. Click: "Create API key"
9. Copiar: API_KEY

GUARDAR:
YOUTUBE_API_KEY="..."
YOUTUBE_CHANNEL_ID="UCxxxxxx..." (tu channel ID)
```

### 1.5 Habilitar Google Analytics Admin API
```
1. Search: "Google Analytics Admin API"
2. Click: "Enable"
3. Esto se usa después en Google Analytics
```

### 1.6 Crear OAuth Consent Screen
```
1. En Credentials: "OAuth consent screen"
2. User type: "External"
3. Click: "Create"
4. App name: "Saunier Duval"
5. User support email: tu-email@example.com
6. Scopes:
   - calendar
   - youtube
   - analytics
7. Add test users (tu email)
8. Click: "Save and continue"
```

**Resultado:**
```
✅ GOOGLE_CALENDAR_CLIENT_ID
✅ GOOGLE_CALENDAR_CLIENT_SECRET
✅ Service account JSON (para Agent B)
✅ YOUTUBE_API_KEY
```

---

## 2️⃣ META / FACEBOOK SETUP

### 2.1 Crear Meta Business Account
```
1. Ir a: https://business.facebook.com
2. Click: "Create account" (si no tienes)
3. Email: tu-email@example.com
4. Password: strong password
5. Verificar email
```

### 2.2 Crear WhatsApp Business Account
```
1. En Business Manager: "Accounts" → "WhatsApp"
2. Click: "Create WhatsApp Business Account"
3. Account name: "Saunier Duval"
4. Business category: "Service"
5. Phone number: +34 900 123 456 (o tu número)
6. Nombre mostrado: "Saunier Duval"
7. Click: "Create"
```

### 2.3 Verificar Número WhatsApp
```
1. En WhatsApp Business Account: "Phone Numbers"
2. Click: "Verify phone number"
3. Método: SMS o llamada
4. Ingresar código de verificación
5. Click: "Verify"
```

### 2.4 Crear API Access
```
1. En Business Manager: "Accounts" → "System Users"
2. Click: "Create"
3. Name: "saunier-api"
4. Role: "Admin"
5. Click: "Create"
```

### 2.5 Generar Access Token
```
1. Click en el System User creado
2. Tab: "Apps"
3. Click: "Add Apps"
4. Seleccionar app (o crear nueva)
5. Permissions: 
   - whatsapp_business_messaging
   - whatsapp_business_management
6. Click: "Update"
7. En "Access Tokens": Generar token
8. Copiar token (solo aparece una vez)

GUARDAR:
WHATSAPP_BUSINESS_ACCOUNT_ID="..."
WHATSAPP_PHONE_NUMBER_ID="..."
WHATSAPP_ACCESS_TOKEN="..."
WHATSAPP_APP_ID="..."
WHATSAPP_APP_SECRET="..."
```

### 2.6 Crear Message Templates
```
1. En WhatsApp Business: "Message Templates"
2. Click: "Create Template"

Template 1: welcome
├─ Name: welcome
├─ Category: General
├─ Language: Spanish
├─ Body: "¡Hola! Bienvenido a Saunier Duval..."

Template 2: quotation_confirmation
├─ Name: quotation_confirmation
├─ Body: "Tu cotización ha sido procesada..."

Template 3: appointment_reminder
├─ Name: appointment_reminder
├─ Body: "Recordatorio: Tu cita es mañana..."

3. Enviar para aprobación (toma 24-48h)
4. Wait for approval ✅
```

### 2.7 Setup Meta Pixel
```
1. En Business Manager: "Events Manager"
2. Click: "Connect Data Sources"
3. Seleccionar: "Web"
4. Click: "Set Up Web"
5. Crear Pixel:
   - Name: "Saunier Duval"
   - URL: saunierduval.sectorclima.es
6. Click: "Create Pixel"
7. Copiar Pixel ID

GUARDAR:
META_PIXEL_ID="..."
```

**Resultado:**
```
✅ WHATSAPP_BUSINESS_ACCOUNT_ID
✅ WHATSAPP_PHONE_NUMBER_ID
✅ WHATSAPP_ACCESS_TOKEN
✅ WHATSAPP_APP_ID
✅ WHATSAPP_APP_SECRET
✅ META_PIXEL_ID
✅ Message templates (aprobadas)
```

---

## 3️⃣ AIRTABLE SETUP

### 3.1 Crear Cuenta
```
1. Ir a: https://airtable.com/signup
2. Email: tu-email@example.com
3. Password: strong password
4. Verificar email
```

### 3.2 Crear Base
```
1. Click: "Create a new base"
2. Name: "saunier-duval-crm"
3. Click: "Create"
```

### 3.3 Crear Tablas
```
Base: saunier-duval-crm

Tabla 1: Contacts
├─ Field 1: Email (Email)
├─ Field 2: Phone (Phone Number)
├─ Field 3: Name (Single Line Text)
├─ Field 4: City (Single Line Text)
├─ Field 5: Lead Score (Number)
└─ Field 6: Pipeline Stage (Single Select: Lead, Prospect, Customer)

Tabla 2: Quotations
├─ Field 1: Contact ID (Link to Contacts)
├─ Field 2: Model (Single Line Text)
├─ Field 3: Power (Number)
├─ Field 4: Total Price (Currency)
├─ Field 5: Status (Single Select: pending, confirmed, completed)
└─ Field 6: Created Date (Date)

Tabla 3: Appointments
├─ Field 1: Contact ID (Link to Contacts)
├─ Field 2: Quotation ID (Link to Quotations)
├─ Field 3: Date & Time (DateTime)
├─ Field 4: Status (Single Select: pending, confirmed, completed)
└─ Field 5: Notes (Long Text)
```

### 3.4 Generar API Key
```
1. Click: Tu perfil (arriba derecha)
2. Click: "Account"
3. Tab: "API"
4. Click: "Generate API key"
5. Copiar: API Key

GUARDAR:
AIRTABLE_API_KEY="..."
```

### 3.5 Obtener Base ID y Table IDs
```
1. Ir a: https://airtable.com/api
2. Seleccionar tu base "saunier-duval-crm"
3. Copy: Base ID

GUARDAR:
AIRTABLE_BASE_ID="appxxxxxxxxxx"
AIRTABLE_CONTACTS_TABLE="tblxxxxxxxxxx"
AIRTABLE_QUOTATIONS_TABLE="tblxxxxxxxxxx"
AIRTABLE_APPOINTMENTS_TABLE="tblxxxxxxxxxx"
```

**Resultado:**
```
✅ AIRTABLE_API_KEY
✅ AIRTABLE_BASE_ID
✅ Table IDs (contacts, quotations, appointments)
✅ 3 Tablas creadas
```

---

## 4️⃣ RESEND SETUP (Email Service)

### 4.1 Crear Cuenta
```
1. Ir a: https://resend.com/signup
2. Email: tu-email@example.com
3. Password: strong password
4. Verificar email
```

### 4.2 Generar API Key
```
1. Dashboard: "API Keys"
2. Click: "Create API Key"
3. Name: "saunier-duval"
4. Copiar: API Key (solo aparece una vez)

GUARDAR:
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxx"
```

### 4.3 Verificar Dominio
```
1. En Resend: "Domains"
2. Click: "Add Domain"
3. Domain: sectorclima.es
4. Agregar CNAME records en tu DNS
5. Esperar verificación (~30 minutos)
```

**Resultado:**
```
✅ RESEND_API_KEY
✅ Dominio verificado (sectorclima.es)
```

---

## 5️⃣ N8N SETUP (Automation)

### 5.1 Crear Cuenta en n8n Cloud
```
1. Ir a: https://n8n.cloud/signup
2. Email: tu-email@example.com
3. Password: strong password
4. Click: "Sign up"
```

### 5.2 Crear Workspace
```
1. Click: "New Workspace"
2. Name: "saunier-duval"
3. Click: "Create"
```

### 5.3 Generar API Key
```
1. En Settings: "API"
2. Click: "Create API Key"
3. Copiar: API Key

GUARDAR:
N8N_API_KEY="n8n_xxxxxxxxxxxx"
N8N_WEBHOOK_URL="https://n8n.cloud/webhook/..." (se genera cuando creas workflow)
```

### 5.4 Crear 3 Workflows Básicos
```
Workflow 1: quotation-received
├─ Trigger: Webhook (POST)
├─ Action: Save to Airtable
├─ Action: Send Email (Resend)
└─ Action: Send WhatsApp notification

Workflow 2: appointment-confirmed
├─ Trigger: Webhook (POST)
├─ Action: Create Google Calendar event
├─ Action: Send Email
└─ Action: Send WhatsApp

Workflow 3: daily-reminder
├─ Trigger: Schedule (Every day 10am)
├─ Action: Get appointments from DB
├─ Action: Send reminders
```

**Resultado:**
```
✅ N8N_API_KEY
✅ 3 Workflows creados
✅ Webhooks configurados
```

---

## 6️⃣ VERCEL SETUP (Database + Hosting)

### 6.1 Conectar GitHub
```
1. Ir a: https://vercel.com
2. Click: "Sign up with GitHub"
3. Autorizar Vercel
```

### 6.2 Crear Proyecto
```
1. Dashboard: "New Project"
2. Seleccionar: saunierduval-sectorclima repo
3. Click: "Import"
```

### 6.3 Agregar PostgreSQL
```
1. En Project Settings: "Databases"
2. Click: "Add Database" → "Create new"
3. Database: "PostgreSQL"
4. Region: Closest to EU
5. Click: "Create"
6. Copiar: DATABASE_URL

GUARDAR:
DATABASE_URL="postgresql://..."
```

### 6.4 Agregar KV Cache
```
1. En Project Settings: "Databases"
2. Click: "Add Database" → "Create new"
3. Database: "KV"
4. Region: Same as PostgreSQL
5. Click: "Create"
6. Copiar: KV_URL y KV_TOKEN

GUARDAR:
KV_REST_API_URL="https://..."
KV_REST_API_TOKEN="..."
```

### 6.5 Agregar Environment Variables
```
1. En Project Settings: "Environment Variables"
2. Agregar todas estas variables:
   - NEXT_PUBLIC_SITE_URL
   - DATABASE_URL
   - Todas las demás que conseguiste arriba
3. Click: "Save"
```

**Resultado:**
```
✅ Proyecto conectado a GitHub
✅ PostgreSQL provisioned
✅ KV Cache provisioned
✅ Environment variables configuradas
```

---

## 7️⃣ SENTRY SETUP (Error Tracking)

### 7.1 Crear Cuenta
```
1. Ir a: https://sentry.io/signup
2. Email: tu-email@example.com
3. Password: strong password
4. Click: "Sign up"
```

### 7.2 Crear Proyecto
```
1. Dashboard: "New Project"
2. Platform: "Next.js"
3. Alert Rule: "Alert me on every new issue"
4. Click: "Create Project"
5. Copy: DSN

GUARDAR:
NEXT_PUBLIC_SENTRY_DSN="https://..."
```

**Resultado:**
```
✅ NEXT_PUBLIC_SENTRY_DSN
✅ Project creado
```

---

## 📋 MASTER CREDENTIALS SPREADSHEET

Crea un documento SEGURO (Google Sheets privado o Excel):

```
Servicio              │ Credential Type    │ Value
──────────────────────┼────────────────────┼──────────────
Google Calendar       │ CLIENT_ID          │ xxx
Google Calendar       │ CLIENT_SECRET      │ xxx
YouTube               │ API_KEY            │ xxx
Meta WhatsApp         │ ACCESS_TOKEN       │ xxx
Meta WhatsApp         │ ACCOUNT_ID         │ xxx
Airtable              │ API_KEY            │ xxx
Resend                │ API_KEY            │ xxx
n8n                   │ API_KEY            │ xxx
Vercel                │ DATABASE_URL       │ xxx
Sentry                │ DSN                │ xxx

⚠️ GUARDAR EN LUGAR SEGURO
⚠️ NUNCA COMPARTIR EN PÚBLIDO
⚠️ SOLO EN .env.local (no en GitHub)
```

---

## ✅ COMPLETAR .env.local

Una vez que tengas todas las credenciales:

```bash
# Abrir .env.local
nano .env.local  # o tu editor favorito

# Llenar TODAS estas variables:
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_BRAND_NAME="Saunier Duval"

# Google
GOOGLE_CALENDAR_CLIENT_ID="..."
GOOGLE_CALENDAR_CLIENT_SECRET="..."
YOUTUBE_API_KEY="..."
NEXT_PUBLIC_GA_ID="G-..."

# Meta
WHATSAPP_ACCESS_TOKEN="..."
WHATSAPP_BUSINESS_ACCOUNT_ID="..."
WHATSAPP_PHONE_NUMBER_ID="..."
META_PIXEL_ID="..."

# Airtable
AIRTABLE_API_KEY="..."
AIRTABLE_BASE_ID="..."

# Resend
RESEND_API_KEY="..."

# n8n
N8N_API_KEY="..."
N8N_WEBHOOK_URL="..."

# Vercel
DATABASE_URL="..."
KV_REST_API_URL="..."
KV_REST_API_TOKEN="..."

# Sentry
NEXT_PUBLIC_SENTRY_DSN="..."

# Save file
```

---

## 🔐 SECURITY BEST PRACTICES

```
✅ HACER:
├─ Guardar .env.local SOLO en máquina
├─ Usar variables de entorno en Vercel
├─ Rotar credenciales cada 90 días
├─ Usar strong passwords
└─ Verificar 2FA en cada servicio

❌ NO HACER:
├─ Compartir .env.local
├─ Pushear .env.local a GitHub
├─ Usar credenciales genéricas
├─ Reutilizar mismo key en múltiples servicios
└─ Dejar tokens visibles en Slack/email
```

---

## 📊 CHECKLIST FINAL

```
✅ Google Cloud
  ├─ Calendar API habilitada
  ├─ YouTube API habilitada
  ├─ Service Account creada
  └─ Credenciales guardadas

✅ Meta / Facebook
  ├─ WhatsApp Business Account
  ├─ API Access creado
  ├─ Message Templates aprobados
  └─ Pixel creado

✅ Airtable
  ├─ Base creada
  ├─ 3 Tablas creadas
  └─ API Key guardada

✅ Resend
  ├─ API Key creada
  └─ Dominio verificado

✅ n8n
  ├─ 3 Workflows creados
  ├─ API Key creada
  └─ Webhooks configurados

✅ Vercel
  ├─ PostgreSQL provisioned
  ├─ KV Cache provisioned
  └─ Environment variables seteadas

✅ Sentry
  ├─ Proyecto creado
  └─ DSN guardada

✅ .env.local completado con todas las credenciales
✅ Seguridad verificada
✅ LISTO PARA QUE AGENTES COMIENCEN
```

---

## 🚀 SIGUIENTE PASO

Una vez COMPLETO este setup:

1. **Actualiza .env.local** con todas las credenciales
2. **Verifica cada servicio** está funcionando
3. **Agrégalo a Vercel** environment variables
4. **Notifica a los agentes** que está listo
5. **Agentes pueden comenzar** a usar estas APIs

---

## 📞 TIEMPO ESTIMADO

```
Google Cloud:        30 minutos
Meta/Facebook:       30 minutos
Airtable:           15 minutos
Resend:             10 minutos
n8n:                30 minutos
Vercel:             20 minutos
Sentry:             10 minutos
Verificación:       15 minutos
─────────────────────────────
TOTAL:              2.5 - 3 horas
```

---

**¡HECHO! Servicios configurados y listos para que los agentes comiencen.** 🎉

