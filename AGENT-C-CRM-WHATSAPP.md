# 💬 AGENT C: CRM & OMNICANAL
## Jefe de Proyecto: WhatsApp, CRM Integration & Customer Journey

**Status:** 🟡 En Planificación
**Prioridad:** 🔴 CRÍTICA
**Deadline:** Sprint 2-3 (3-4 semanas)

---

## 📋 MISIÓN

Construir un **sistema omnicanal** que:
- Integre API de Meta (WhatsApp Business)
- Procese mensajes interactivos (listas, botones, plantillas)
- Gestione customer journey (tracking de conversación)
- Sincronice con CRM (Airtable / Pipedrive)
- Automatice respuestas inteligentes (AI chatbot)
- Proporcione dashboard de gestor para seguimiento

---

## 🎯 OBJETIVOS PRINCIPALES

### Objetivo 1: Integración WhatsApp Business API
```
✅ Webhook receiver para mensajes entrantes
✅ Message templating (plantillas preaprobadas)
✅ Interactive messages (buttons, lists, quick replies)
✅ Media handling (imágenes, PDFs, videos)
✅ Group messaging para notificaciones
✅ Status tracking (sent, delivered, read)
```

### Objetivo 2: Customer Conversation Flow
```
Step 1: Cliente inicia chat
├─ Mensaje automático de bienvenida
├─ Opción 1: "Ver catálogo"
├─ Opción 2: "Tengo una duda"
├─ Opción 3: "Hablar con gestor"

Step 2: Si selecciona "Ver catálogo"
├─ Enviar listado de 3 productos (botones)
├─ "ThemaTik: Eficiencia 98%"
├─ "ThemaFast: Máxima potencia"
├─ "Thelia: Relación P/C"

Step 3: Si selecciona producto
├─ Mostrar ficha con especificaciones
├─ Botón "Cotizar este modelo"
├─ Botón "Hablar con asesor"

Step 4: Si selecciona "Cotizar"
├─ Iniciar flujo de cotización simplificado
├─ 3 preguntas (modelo, potencia, email)
├─ Confirmar datos
├─ Enviar cotización + PDF

Step 5: After Quotation
├─ Seguimiento (24h, 48h, 7d)
├─ Recordatorio de disponibilidad
├─ Oferta de cita con gestor
```

### Objetivo 3: CRM Integration
```
✅ Sincronización bidireccional (Airtable)
   - Nuevo contacto → base de datos
   - Cotización creada → registrar en Airtable
   - Cita confirmada → sincronizar

✅ Pipeline gestión:
   Lead → Contactado → En Cotización → Cerrado
   
✅ Scoring automático:
   - Engagement: Mensajes leídos, clicks en botones
   - Intent: Palabras clave en mensajes
   - Readiness: Si solicita cita = score alto
```

### Objetivo 4: Dashboard del Gestor
```
✅ Vista de conversaciones activas
✅ Cambiar estado de conversación
✅ Responder manualmente (fallback)
✅ Historial completo de cliente
✅ Notas y observaciones
✅ Asignación de gestor
✅ Métricas: conversion rate, response time
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
src/
├── api/
│   ├── webhooks/
│   │   └── whatsapp/
│   │       ├── route.ts (webhook receiver)
│   │       ├── verify.ts (token validation)
│   │       └── handlers.ts (message routing)
│   │
│   ├── whatsapp/
│   │   ├── send/route.ts (enviar mensaje)
│   │   ├── templates/route.ts (crear/listar plantillas)
│   │   └── media/route.ts (upload de archivos)
│   │
│   └── crm/
│       ├── contacts/route.ts (sync contactos)
│       ├── leads/route.ts (gestión leads)
│       └── pipelines/route.ts (states)
│
├── lib/
│   ├── whatsapp/
│   │   ├── client.ts (Meta API client)
│   │   ├── templates.ts (template manager)
│   │   ├── interactive.ts (botones, listas)
│   │   └── media.ts (handle archivos)
│   │
│   ├── crm/
│   │   ├── airtable.ts (Airtable client)
│   │   ├── pipedrive.ts (Pipedrive client)
│   │   ├── sync.ts (sincronización)
│   │   └── scoring.ts (lead scoring)
│   │
│   ├── chatbot/
│   │   ├── intents.ts (NLP intents)
│   │   ├── responses.ts (response templates)
│   │   └── context.ts (conversation state)
│   │
│   └── utils/
│       ├── message-builder.ts
│       ├── phone-validator.ts
│       └── encryption.ts
│
├── components/
│   ├── dashboard/
│   │   ├── ConversationList.tsx
│   │   ├── ChatWindow.tsx
│   │   ├── CustomerProfile.tsx
│   │   ├── LeadScoring.tsx
│   │   └── Metrics.tsx
│   │
│   └── manager/
│       ├── MessageComposer.tsx
│       ├── TemplateSelector.tsx
│       └── BulkSender.tsx
│
└── types/
    ├── whatsapp.ts
    ├── message.ts
    ├── contact.ts
    └── crm.ts
```

---

## 🛠️ TECNOLOGÍAS

```
Integración: Meta WhatsApp Business API v18+
CRM: Airtable API / Pipedrive API
Chatbot: OpenAI GPT-4 (respuestas inteligentes)
Database: PostgreSQL (historial conversaciones)
Message Queue: Bull/Redis (async processing)
Validation: Zod + Twilio validator
Frontend: React + Socket.io (real-time updates)
```

---

## 💬 FLUJOS DE MENSAJES

### Template 1: Bienvenida
```
Hola! 👋 Bienvenido a Saunier Duval.

¿Qué deseas hacer?
━━━━━━━━━━━━━━━━
📋 Ver catálogo de calderas
❓ Tengo una duda
👤 Hablar con un asesor
```

### Template 2: Catálogo (Interactive List)
```
Nuestros modelos 2026:

📌 ThemaTik 24 (€2,850)
   Eficiencia: 98% | Potencia: 12-24 kW

📌 ThemaFast Condens Mi 31 (€3,450)
   Eficiencia: 99% | Potencia: 15-31 kW
   ⭐ Incluye IoT Smart Control

📌 Thelia 25 (€2,550)
   Eficiencia: 97% | Potencia: 12-25 kW
   ⭐ Compatible con domótica

[Buttons]
[ThemaTik] [ThemaFast] [Thelia]
```

### Template 3: Product Detail
```
🔧 ThemaFast Condens Mi 31

✨ Especificaciones técnicas:
• Potencia: 15-31 kW
• Eficiencia: 99% (Clase A+)
• Ruido: 32 dB
• Precio: €3,450
• ✅ Con Plan Renove: €3,100 (Descuento 350€)

📌 Beneficios:
✓ Control remoto inteligente (IoT)
✓ Modulación electrónica avanzada
✓ Garantía 10 años
✓ Elegible para Plan Renove

[Buttons]
[Cotizar] [Más detalles] [Hablar con asesor]
```

### Template 4: Quotation Confirmation
```
✅ Cotización confirmada

📋 Tu cotización:
• Modelo: ThemaFast Condens Mi 31
• Potencia: 25 kW
• Total: €3,100 (con Plan Renove 350€)
• ID: QT-20260405-001

📅 Disponibilidad:
• Jueves 10 de abril, 10:00-11:00
• Viernes 11 de abril, 14:00-15:00
• Lunes 14 de abril, 09:00-10:00

[Buttons]
[Aceptar cita] [Ver PDF] [Más opciones]
```

---

## 🤖 CHATBOT INTENTS

```typescript
interface Intent {
  name: string;
  keywords: string[];
  response: string | Function;
  nextAction?: string;
}

// Intent 1: View Catalog
{
  name: "view_catalog",
  keywords: ["catálogo", "productos", "modelos", "ver ofertas"],
  response: sendCatalogList,
  nextAction: "select_product"
}

// Intent 2: Get Quotation
{
  name: "get_quotation",
  keywords: ["cotizar", "precio", "presupuesto", "cuánto cuesta"],
  response: startQuotationFlow,
  nextAction: "collect_model"
}

// Intent 3: Schedule Appointment
{
  name: "schedule_appointment",
  keywords: ["cita", "instalación", "visita", "asesor", "técnico"],
  response: showAvailability,
  nextAction: "confirm_date"
}

// Intent 4: Speak to Human
{
  name: "speak_to_human",
  keywords: ["hablar", "gestor", "asesor", "persona", "humano"],
  response: assignToGesor,
  nextAction: "wait_for_human"
}

// Intent 5: FAQ
{
  name: "faq_efficiency",
  keywords: ["eficiencia", "consumo", "ahorrar", "energía"],
  response: sendFAQResponse,
  nextAction: "none"
}
```

---

## 📊 DATABASE SCHEMA (NEW)

```sql
-- Tabla: whatsapp_conversations
CREATE TABLE whatsapp_conversations (
  id UUID PRIMARY KEY,
  customerId UUID NOT NULL,
  phoneNumber VARCHAR(20) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  lastMessageAt TIMESTAMP,
  assignedGestorId UUID,
  leadScore INT DEFAULT 0,
  intent VARCHAR(100),
  createdAt TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (customerId) REFERENCES customers(id),
  FOREIGN KEY (assignedGestorId) REFERENCES users(id)
);

-- Tabla: whatsapp_messages
CREATE TABLE whatsapp_messages (
  id UUID PRIMARY KEY,
  conversationId UUID NOT NULL,
  sender VARCHAR(50), -- 'customer' | 'bot' | 'gestor'
  content TEXT NOT NULL,
  messageType VARCHAR(50), -- 'text' | 'image' | 'document' | 'interactive'
  metadata JSON,
  status VARCHAR(50) DEFAULT 'sent',
  createdAt TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (conversationId) REFERENCES whatsapp_conversations(id)
);

-- Tabla: crm_contacts
CREATE TABLE crm_contacts (
  id UUID PRIMARY KEY,
  phoneNumber VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255),
  email VARCHAR(255),
  city VARCHAR(100),
  leadScore INT DEFAULT 0,
  pipelineStage VARCHAR(50) DEFAULT 'lead',
  lastInteractionAt TIMESTAMP,
  airtableRecordId VARCHAR(255),
  pipedriveId VARCHAR(255),
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);

-- Tabla: whatsapp_templates
CREATE TABLE whatsapp_templates (
  id UUID PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(50),
  content TEXT NOT NULL,
  mediaUrl VARCHAR(500),
  buttons JSON,
  status VARCHAR(50) DEFAULT 'draft',
  approvedAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT NOW()
);
```

---

## 🔗 API ENDPOINTS

```typescript
// Enviar mensaje
POST /api/whatsapp/send
{
  phone: "+34912345678",
  message: "Hola! ¿En qué te puedo ayudar?",
  interactive?: { buttons: [...] }
}

// Obtener conversaciones
GET /api/crm/conversations?status=active&limit=20

// Asignar a gestor
PATCH /api/crm/conversations/:id
{
  assignedGestorId: "user-123",
  status: "in-progress"
}

// Enviar plantilla
POST /api/whatsapp/templates/send
{
  templateName: "welcome",
  phone: "+34912345678",
  variables: { name: "Juan" }
}

// Obtener historial
GET /api/crm/conversations/:id/history
```

---

## 🔐 WEBHOOK VERIFICATION

```typescript
// Meta envía X-Hub-Signature para verificar autenticidad
import crypto from 'crypto';

function verifyWhatsAppWebhook(req: Request): boolean {
  const signature = req.headers['x-hub-signature-256'];
  const body = JSON.stringify(req.body);
  
  const hash = crypto
    .createHmac('sha256', process.env.WHATSAPP_APP_SECRET!)
    .update(body)
    .digest('hex');
  
  const expectedSignature = `sha256=${hash}`;
  return signature === expectedSignature;
}
```

---

## 🎯 CUSTOMER JOURNEY MAP

```
┌─ Cliente visita web
│
├─ [No]→ Click en "Chatear con nosotros"
│         ↓
├─ Inicia chat WhatsApp
│  ├─ Bot: Bienvenida + opciones
│  │
│  ├─ [Si: "Ver catálogo"]
│  │  ├─ Enviar lista productos
│  │  ├─ Selecciona producto
│  │  ├─ Enviar ficha técnica
│  │  └─ Opción "Cotizar"
│  │
│  ├─ [Si: "Tengo duda"]
│  │  ├─ Bot: Responde con FAQ
│  │  ├─ [Si no resuelve] → Transferir a gestor
│  │  └─ Gestor responde en vivo
│  │
│  └─ [Si: "Cita con asesor"]
│     ├─ Mostrar disponibilidad
│     ├─ Confirmar date/time
│     ├─ Guardar en Google Calendar
│     └─ Enviar confirmación
│
├─ Después de cotización:
│  ├─ Recordatorio 24h antes de cita
│  ├─ Confirmación de asistencia
│  ├─ Envío de documentación
│  └─ Post-venta feedback
│
└─ CRM actualizado con journey completo
```

---

## 📈 MÉTRICAS PRINCIPALES

```
✅ Response Time: <30 segundos (bot)
✅ Message Delivery: >99%
✅ Read Rate: >80%
✅ Click Rate (botones): >25%
✅ Lead to Quotation: >15%
✅ Quotation to Appointment: >40%
✅ Conversation Duration: >3 min (engaged)
✅ Customer Satisfaction: >4.5/5
```

---

## ✅ CHECKLIST DE ENTREGABLES

### Fase 1: WhatsApp Setup (Semana 1)
- [ ] Meta App + Business Account
- [ ] Webhook receiver creado y verificado
- [ ] Template 1: Bienvenida (aprobada)
- [ ] Template 2: Catálogo (aprobada)
- [ ] Message sending endpoint

### Fase 2: Chatbot Intelligence (Semana 2)
- [ ] Intent recognition (NLP)
- [ ] Interactive buttons implementation
- [ ] Message routing logic
- [ ] Conversation state management
- [ ] FAQ responses database

### Fase 3: CRM Integration (Semana 2-3)
- [ ] Airtable sync
- [ ] Contact creation/update
- [ ] Lead scoring algorithm
- [ ] Pipeline management
- [ ] Gestor assignment logic

### Fase 4: Dashboard (Semana 3)
- [ ] Conversation list
- [ ] Real-time message view
- [ ] Manual response capability
- [ ] Metrics dashboard
- [ ] Template management UI

### Fase 5: Advanced Features (Semana 4)
- [ ] AI responses (GPT-4 fallback)
- [ ] Group messaging
- [ ] Bulk sender
- [ ] Analytics export
- [ ] Multi-language support

---

## 🔗 INTEGRACIONES

### Con Agent A (Frontend)
```
Button "Chatear con nosotros" en web
→ Abre WhatsApp con link directo
→ Inicia flujo de bot
```

### Con Agent B (Backend)
```
Webhook: quotation:created
→ Enviar confirmación vía WhatsApp
→ Crear conversación en CRM

Webhook: appointment:confirmed
→ Notificar cliente con detalles
→ Sincronizar con CRM
```

### Con Agent D (SEO)
```
Metrics export para conversion tracking
→ Google Analytics 4 events
→ Facebook Pixel conversions
```

---

## 📝 INSTRUCCIONES FINALES

1. **Setup Meta Business**: Crear app + Business Account
2. **Webhook Integration**: Crear receiver + verify endpoint
3. **Templating**: Crear y aprobar 5 templates
4. **Chatbot Logic**: Implementar intents + responses
5. **CRM Sync**: Airtable bidirectional sync
6. **Dashboard**: React UI para gestor
7. **Testing**: Test all flows end-to-end
8. **Deploy**: Vercel + Production env

---

## 🚀 KICKOFF COMMAND

Para Agent C, usa este prompt en Claude Code:

```
Eres el Jefe de CRM y Omnicanal WhatsApp. Tu misión es construir un sistema integrado 
que procese conversaciones de cliente vía WhatsApp, sincronice con CRM (Airtable), 
y maneje la jornada completa del cliente desde primer contacto hasta cita confirmada.

Lee AGENT-C-CRM-WHATSAPP.md para los detalles técnicos.

Implementa:
1. Webhook receiver para Meta WhatsApp API
2. Message templating system
3. Chatbot intents + routing
4. CRM sync (Airtable)
5. Lead scoring algorithm
6. Dashboard para gestores
7. All the message flows described

Asegúrate de que todos los templates sean preaprobados en Meta y que el sync con CRM 
sea bidireccional. Empieza con el webhook receiver y las templates básicas.
```

---

**Asignado a:** Full-stack Developer + CRM Specialist
**Revisado por:** CTO + Product Manager
**Última actualización:** Abril 2026
