# 🚀 SETUP INICIAL PARA AGENTES
## Instrucciones Paso a Paso - Cada Agente Debe Hacer Esto

**Fecha:** Abril 2026
**Para:** Los 4 Agentes
**Duración:** 30 minutos
**Status:** ⏳ HACER ANTES DE COMENZAR

---

## 📌 IMPORTANTE: TODOS LOS AGENTES DEBEN HACER ESTO PRIMERO

Antes de que **Agent A, B, C o D** comiencen a trabajar, deben completar estos pasos.

---

## ✅ PASO 1: CLONAR REPOSITORIO

```bash
# Crear carpeta de trabajo (si no existe)
mkdir -p ~/projects
cd ~/projects

# Clonar repositorio
git clone https://github.com/mamalusosl-svg/saunierduval-sectorclima.git
cd saunierduval-sectorclima

# Verificar que clonó correctamente
git status
# Output: On branch main, nothing to commit, working tree clean
```

---

## ✅ PASO 2: INSTALAR DEPENDENCIAS

```bash
# Instalar Node.js dependencies
npm install

# Esto instala:
# - Next.js 15
# - React 19
# - TypeScript
# - Tailwind CSS
# - Todas las librerías listadas en package.json

# Verificar instalación
npm --version
node --version
# Node debe ser v18+, npm v9+
```

---

## ✅ PASO 3: CREAR ARCHIVO .env.local

**IMPORTANTE: Este archivo NO va a GitHub (está en .gitignore)**

```bash
# Crear archivo .env.local en la raíz del proyecto
cat > .env.local << 'EOF'
# Next.js / General
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_BRAND_NAME="Saunier Duval"
NODE_ENV=development

# Database (AGENT B lo completará)
DATABASE_URL="postgresql://user:password@localhost:5432/saunierduval"

# Authentication (AGENT B lo completará)
NEXTAUTH_SECRET="dev-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="dev-jwt-secret-change-in-production"

# Google Calendar API (AGENT B lo completará)
GOOGLE_CALENDAR_CLIENT_ID="your-google-client-id"
GOOGLE_CALENDAR_CLIENT_SECRET="your-google-secret"

# WhatsApp / Meta (AGENT C lo completará)
WHATSAPP_ACCESS_TOKEN="your-whatsapp-token"
META_PIXEL_ID="your-pixel-id"

# YouTube API (AGENT D lo completará)
YOUTUBE_API_KEY="your-youtube-api-key"

# Google Analytics (AGENT D lo completará)
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"

# Email Service (AGENT B lo completará)
RESEND_API_KEY="re_your-resend-api-key"
ADMIN_EMAIL="admin@sectorclima.es"

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_WHATSAPP=true
ENABLE_GOOGLE_CALENDAR=true
MAINTENANCE_MODE=false
EOF
```

---

## ✅ PASO 4: CREAR TU RAMA DE TRABAJO

**Cada agente debe trabajar en su propia rama:**

```bash
# Agent A:
git checkout agent-a/frontend-ux

# Agent B:
git checkout agent-b/backend-automation

# Agent C:
git checkout agent-c/whatsapp-crm

# Agent D:
git checkout agent-d/growth-seo
```

---

## ✅ PASO 5: VERIFICAR QUE TODO FUNCIONA

```bash
# Test local development server
npm run dev

# Output esperado:
# - compiled client and server successfully
# - ▲ Ready in 2.5s
# - Local: http://localhost:3000

# Abrir navegador: http://localhost:3000
# Debe cargar la homepage sin errores
```

---

## ✅ PASO 6: CONFIGURAR GIT

```bash
# Configurar usuario
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@example.com"

# Verificar remoto
git remote -v
```

---

## ✅ PASO 7: LEER DOCUMENTACIÓN DE TU AGENTE

**OBLIGATORIO: Lee tu blueprint antes de escribir código**

```bash
# Agent A:
cat AGENT-A-FRONTEND-UX.md

# Agent B:
cat AGENT-B-BACKEND-AUTOMATION.md

# Agent C:
cat AGENT-C-CRM-WHATSAPP.md

# Agent D:
cat AGENT-D-GROWTH-SEO.md
```

---

## ✅ PASO 8: PRIMER COMMIT DE VERIFICACIÓN

```bash
# Verificar que estás en tu rama
git branch
# Output: * agent-X/tu-rama

# Hacer commit vacío de test
git commit --allow-empty -m "chore: setup environment"

# Push a tu rama
git push origin agent-X/tu-rama

# Verificar en GitHub que aparece tu rama
```

---

## 📋 CHECKLIST DE SETUP

```
□ Clonar repositorio
□ npm install (dependencias)
□ Crear .env.local
□ git checkout a mi rama
□ npm run dev (verificar funcionamiento)
□ Configurar git user
□ Leer mi AGENT-X-*.md
□ Hacer primer commit
□ git push a mi rama

✅ LISTO PARA COMENZAR
```

---

## 🎯 WORKFLOW DIARIO

Una vez completado el setup:

```bash
# Inicio de día:
git pull origin agent-X/tu-rama    # Actualizar

# Durante el día:
npm run dev                         # Dev server

# Fin de día:
git add .                          # Agregar cambios
git commit -m "mensaje descriptivo" # Commit
git push origin agent-X/tu-rama     # Push
```

---

## 🚨 PROBLEMAS COMUNES

**npm install falla:**
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

**npm run dev no funciona:**
```bash
node --version  # Verificar v18+
npm install
npm run dev
```

**No puedo hacer push:**
```bash
git pull origin agent-X/tu-rama
git push origin agent-X/tu-rama
```

---

## ✨ DESPUÉS DE SETUP

Cada agente ahora:
1. Lee su AGENT-X-*.md completamente
2. Comienza a implementar según especificaciones
3. Hace commits regularmente
4. Push a su rama
5. Crea Pull Request cuando termina tarea

---

**¡SETUP COMPLETADO!**

Agentes listos para: **ESCRIBIR CÓDIGO** 🚀

