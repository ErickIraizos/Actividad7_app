# Sistema de Reservas y Citas - Aplicación Híbrida

Esta es una aplicación híbrida que funciona tanto en web (Next.js) como en móvil (Expo/React Native) diseñada para gestionar citas y reservas de manera eficiente y organizada.

## 🚀 Características

- **Aplicación Híbrida**: Funciona en web y móvil
- **Autenticación**: Sistema de login/logout con Firebase
- **Dashboard**: Panel principal para gestionar citas
- **Notificaciones**: Sistema de notificaciones en tiempo real
- **Tema**: Soporte para modo claro/oscuro
- **Responsive**: Adaptable a diferentes tamaños de pantalla

## 📋 ¿Qué hace el proyecto?

### 🎯 **Propósito Principal**
El Sistema de Reservas y Citas es una plataforma completa para la gestión de citas y reservas que permite a los usuarios programar, administrar y recibir recordatorios de sus compromisos de manera eficiente.

### 🔐 **Sistema de Autenticación**
- **Registro de usuarios**: Los usuarios pueden crear cuentas con email y contraseña
- **Inicio de sesión**: Acceso seguro a la plataforma
- **Gestión de sesiones**: Mantiene la sesión activa del usuario
- **Cierre de sesión**: Salida segura de la aplicación

### 📅 **Gestión de Citas**
- **Crear citas**: Formulario intuitivo para programar nuevas citas
- **Selección de fecha**: Calendario visual para elegir la fecha
- **Selección de hora**: Selector de hora disponible
- **Motivo de la cita**: Campo de texto para describir el propósito
- **Estado de la cita**: Seguimiento del estado (programada, completada, cancelada)

### 📱 **Dashboard Principal**
- **Vista general**: Resumen de todas las citas del usuario
- **Reloj en tiempo real**: Muestra la hora actual
- **Historial de citas**: Lista completa de citas pasadas y futuras
- **Acciones rápidas**: Botones para crear nuevas citas o ver historial
- **Información del usuario**: Muestra el email del usuario logueado

### 🔔 **Sistema de Notificaciones**
- **Recordatorios automáticos**: Notificaciones 15 minutos antes de cada cita
- **Configuración personalizable**: Los usuarios pueden ajustar sus preferencias
- **Panel de notificaciones**: Vista centralizada de todas las alertas
- **Notificaciones emergentes**: Alertas en tiempo real para citas próximas
- **Sistema de alarmas**: Recordatorios visuales y sonoros

### 📊 **Historial y Seguimiento**
- **Lista de citas**: Vista cronológica de todas las citas
- **Filtros**: Organización por fecha, estado o tipo
- **Detalles completos**: Información completa de cada cita
- **Estado actualizado**: Seguimiento en tiempo real del estado

### 🎨 **Interfaz de Usuario**
- **Diseño moderno**: Interfaz limpia y profesional
- **Tema adaptable**: Soporte para modo claro y oscuro
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Componentes reutilizables**: UI consistente en toda la aplicación
- **Gradientes y sombras**: Diseño visual atractivo

### 🔧 **Funcionalidades Técnicas**
- **Base de datos en tiempo real**: Firebase Firestore para almacenamiento
- **Autenticación segura**: Firebase Auth para gestión de usuarios
- **Estado reactivo**: React Hooks para gestión del estado
- **Validación de formularios**: Verificación de datos antes del envío
- **Manejo de errores**: Gestión robusta de errores y excepciones
- **Toast notifications**: Feedback visual para las acciones del usuario

### 📱 **Características Móviles**
- **Navegación nativa**: Expo Router para navegación fluida
- **Gestos táctiles**: Soporte completo para interacciones móviles
- **Adaptación automática**: Se adapta al tamaño de pantalla del dispositivo
- **Notificaciones push**: Alertas nativas del dispositivo
- **Optimización móvil**: Interfaz optimizada para pantallas pequeñas

### 🌐 **Características Web**
- **PWA**: Progressive Web App con funcionalidades offline
- **SEO optimizado**: Preparado para motores de búsqueda
- **Navegación del lado del cliente**: Routing eficiente
- **Responsive design**: Adaptable a diferentes resoluciones
- **Compatibilidad cross-browser**: Funciona en todos los navegadores modernos

## 📱 Uso con Expo Go

### Prerrequisitos

1. Instala [Expo Go](https://expo.dev/client) en tu dispositivo móvil
2. Asegúrate de tener Node.js instalado en tu computadora

### Instalación

```bash
# Instalar dependencias
npm install
# o
pnpm install

# Iniciar la aplicación
npm run expo:start
# o
pnpm expo:start
```

### Escanear QR Code

1. Ejecuta `npm run expo:start`
2. Escanea el código QR que aparece en la terminal con la app Expo Go
3. La aplicación se abrirá en tu dispositivo

## 🌐 Uso en Web

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm run start
```

## 📱 Comandos de Expo

```bash
# Iniciar en Android
npm run expo:android

# Iniciar en iOS
npm run expo:ios

# Iniciar en web
npm run expo:web

# Construir para producción
npm run expo:build
```

## 🛠️ Tecnologías

- **Frontend**: React, Next.js, Expo
- **Mobile**: React Native
- **UI**: Tailwind CSS, Radix UI, Shadcn/ui
- **Autenticación**: Firebase Auth
- **Base de Datos**: Firebase Firestore
- **Estado**: React Hooks, Context API
- **Navegación**: Expo Router (móvil), Next.js Router (web)
- **Notificaciones**: Firebase Cloud Messaging
- **Estilos**: CSS Modules, Tailwind CSS
- **Validación**: Zod, React Hook Form
- **Iconos**: Lucide React
- **Fecha y Hora**: date-fns

## 📁 Estructura del Proyecto

```
├── app/                    # Páginas de la aplicación (Expo Router)
│   ├── _layout.tsx        # Layout principal con navegación
│   ├── index.tsx          # Página principal
│   └── page.tsx           # Página principal (Next.js)
├── components/            # Componentes reutilizables
│   ├── ui/                # Componentes de UI base (Shadcn/ui)
│   ├── auth-form.tsx      # Formulario de autenticación
│   ├── dashboard.tsx      # Panel principal
│   ├── appointment-form.tsx # Formulario de citas
│   ├── appointments-history.tsx # Historial de citas
│   ├── notifications-panel.tsx # Panel de notificaciones
│   ├── real-time-clock.tsx # Reloj en tiempo real
│   └── theme-provider.tsx # Proveedor de tema
├── hooks/                 # Hooks personalizados
│   ├── use-auth.ts        # Hook de autenticación
│   └── use-toast.ts       # Hook de notificaciones
├── lib/                   # Configuraciones y utilidades
│   ├── firebase.ts        # Configuración de Firebase
│   └── utils.ts           # Utilidades generales
├── public/                # Assets estáticos
├── app.json              # Configuración de Expo
├── metro.config.js       # Configuración de Metro
├── babel.config.js       # Configuración de Babel
├── tailwind.config.js    # Configuración de Tailwind CSS
└── tsconfig.json         # Configuración de TypeScript
```

## 🔧 Configuración

### Firebase

Asegúrate de configurar las variables de entorno para Firebase en un archivo `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

### Estructura de la Base de Datos

La aplicación utiliza Firebase Firestore con la siguiente estructura:

```
appointments/
├── [appointmentId]/
│   ├── userId: string
│   ├── userEmail: string
│   ├── date: timestamp
│   ├── reason: string
│   ├── status: string
│   └── createdAt: timestamp

users/
├── [userId]/
│   ├── email: string
│   ├── createdAt: timestamp
│   └── preferences: object
```

## 📱 Características Móviles

- **Navegación nativa**: Usando Expo Router para navegación fluida
- **Gestos táctiles**: Soporte completo para interacciones móviles
- **Notificaciones push**: Alertas nativas del dispositivo
- **Adaptación automática**: Se adapta al tamaño de pantalla del dispositivo
- **Optimización de rendimiento**: Código optimizado para dispositivos móviles
- **Soporte offline**: Funcionalidades básicas sin conexión a internet

## 🌐 Características Web

- **PWA**: Progressive Web App con funcionalidades offline
- **SEO**: Optimizado para motores de búsqueda
- **Responsive**: Adaptable a diferentes resoluciones
- **Navegación**: Routing del lado del cliente
- **Rendimiento**: Optimizado para navegadores modernos
- **Accesibilidad**: Cumple estándares de accesibilidad web

## 🚀 Despliegue

### Web
```bash
npm run build
npm run start
```

### Móvil
```bash
npm run expo:build
```


