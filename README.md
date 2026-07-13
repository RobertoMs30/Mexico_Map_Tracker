
# Sistema de Monitoreo MUX

Sistema web para monitoreo de equipos de transmisión MUX distribuidos en diferentes ciudades de México.

## 🚀 Características

- **Mapa Interactivo**: Visualización de ubicaciones de equipos MUX en tiempo real
- **Configuración por Ciudad**: Páginas dedicadas para cada ubicación (Guadalajara, Monterrey, León, etc.)
- **Monitoreo de Estado**: Seguimiento de estado de dispositivos (Online, Warning, Offline)
- **Conexión Remota**: Enlaces directos para conectar a equipos via IP
- **Tablas ATSC**: Información detallada de servicios y PIDs para cada estación
- **Geolocalización**: Integración con Google Maps para ubicaciones exactas

## 🛠️ Tecnologías

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express
- **UI Components**: Radix UI + Tailwind CSS
- **Base de Datos**: PostgreSQL (Neon) + Drizzle ORM
- **Mapas**: Leaflet + React Leaflet
- **Autenticación**: Passport.js con sesiones

## 📂 Estructura del Proyecto

```
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes UI reutilizables
│   │   ├── pages/         # Páginas por ciudad (MUX)
│   │   └── lib/           # Utilidades y configuración
├── server/                # Backend Express
│   ├── index.ts          # Servidor principal
│   ├── routes.ts         # Rutas API
│   └── storage.ts        # Gestión de datos
├── shared/                # Schemas compartidos
└── render.yaml           # Configuración de deployment
```

## 🚦 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación
```bash
# Instalar dependencias
npm install

# Desarrollo (con hot reload)
npm run dev

# Build para producción
npm run build

# Iniciar en producción
npm start
```

## 🏭 Deployment

### Render.com
El proyecto incluye configuración para Render:
```yaml
buildCommand: npm install && npm run build
startCommand: npm start
```

### Variables de Entorno
```bash
NODE_ENV=production
PORT=10000
```

## 📍 Ciudades y Equipos

El sistema monitorea equipos MUX en las siguientes ubicaciones:

- **Guadalajara, Jalisco** - Canal 6 (EncMux M, Enc/MUX Linear BK)
- **Monterrey, Nuevo León** - Canal 28 (Multiple encoders)
- **León, Guanajuato** - Canal 6 (Leon Encoder 1-3)
- **Ciudad Juárez, Chihuahua** - Canal 5 (MUX equipment)
- **Torreón, Coahuila** - Canal 4 (ATSC services)
- **Nuevo Laredo, Tamaulipas** - Canal 10 (Border transmission)
- **Ciudad de México** - Multiple channels
- **Puebla** - Regional services

## 🔧 Configuración de Equipos

Cada ciudad tiene configuraciones específicas:
- **IPs de Equipos**: Enlaces directos a interfaces web
- **Servicios ATSC**: Configuración de canales mayor/menor
- **PIDs de Video/Audio**: Identificadores de programas
- **Geolocalización**: Coordenadas exactas para mapas

## 🔒 Características de Seguridad

- Autenticación con sesiones seguras
- Validación de datos con Zod
- Sanitización de inputs
- HTTPS en producción

## 📊 Monitoreo

- Estado en tiempo real de dispositivos
- Contadores por estado (Online/Warning/Offline)
- Metadata de equipos (tráfico, temperatura, etc.)
- Historial de actualizaciones

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

MIT License - ver archivo `LICENSE` para detalles.

---

**Desarrollado para el monitoreo de infraestructura de transmisión televisiva en México** 📺🇲🇽
