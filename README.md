# 🎮 Velmora Corporation - Bot de Discord

Bot de Discord para gestión de actividades, tickets, advertencias y más para Velmora Corp en GTA Hub.

## 📋 Características

- ✅ Sistema de actividades programadas automáticas
- 🎫 Sistema de tickets (Curriculum / Directiva)
- ⚠️ Sistema de advertencias
- 🏆 Ranking de miembros
- 👋 Mensajes de bienvenida con imagen
- ✔️ Sistema de verificación

## 🚀 Despliegue en Railway

### Paso 1: Preparar el repositorio

1. Crea un repositorio en GitHub con estos archivos
2. **NO subas el archivo `.env`** (está en .gitignore)

### Paso 2: Configurar Railway

1. Ve a [Railway.app](https://railway.app/) y crea una cuenta
2. Haz clic en **"New Project"**
3. Selecciona **"Deploy from GitHub repo"**
4. Conecta tu cuenta de GitHub y selecciona este repositorio

### Paso 3: Configurar Variables de Entorno

En Railway, ve a tu proyecto y:

1. Haz clic en el servicio desplegado
2. Ve a la pestaña **"Variables"**
3. Agrega la siguiente variable:

```
DISCORD_TOKEN = tu_token_de_discord_aquí
```

⚠️ **IMPORTANTE**: Genera un nuevo token en el [Portal de Desarrolladores de Discord](https://discord.com/developers/applications)

### Paso 4: Desplegar

Railway detectará automáticamente el `package.json` y desplegará tu bot. Puedes ver los logs en la pestaña **"Logs"**.

## 🔧 Desarrollo Local

### Requisitos
- Node.js 18 o superior
- npm

### Instalación

```bash
# Instalar dependencias
npm install

# Crear archivo .env
# Copia el contenido de abajo y reemplaza el token
```

### Archivo `.env` (crear manualmente)

```env
DISCORD_TOKEN=tu_token_de_discord_aquí
GUILD_ID=1291602035778650204
```

### Ejecutar

```bash
npm start
```

## 📁 Estructura del Proyecto

```
├── index.js          # Código principal del bot
├── package.json      # Dependencias y scripts
├── railway.json      # Configuración de Railway
├── Procfile          # Para otros servicios (Heroku, Render)
├── .gitignore        # Archivos ignorados
├── actividades.ini   # Datos de actividades
├── advertencias.ini  # Datos de advertencias
├── grafitis.ini      # Datos de grafitis
├── bienvenida.png    # Imagen de bienvenida
├── logo.png          # Logo del bot
└── ticket.png        # Imagen de tickets
```

## ⚙️ Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `/verificacion` | Envía mensaje de verificación |
| `/tickets` | Crea el menú de tickets |
| `/cerrarticket` | Cierra un ticket |
| `/veractividad` | Ver actividades de un usuario |
| `/forzaractividad` | Forzar envío de actividad |
| `/ranking` | Muestra el ranking general |
| `/advertir` | Advertir a un usuario |
| `/quitaradvertencia` | Quitar 1 advertencia |
| `/resetadvertencias` | Resetear advertencias de usuario |
| `/resetadvertenciasall` | Resetear todas las advertencias |
| `/resetall` | Resetear todas las actividades |
| `/resetuser` | Resetear actividades de un usuario |

## 🔒 Seguridad

- **NUNCA** compartas tu token de Discord
- **NUNCA** subas el archivo `.env` a repositorios públicos
- Usa siempre variables de entorno para credenciales

## 📝 Licencia

ISC

