# Aplicación de Ciberseguridad - Resumen de Implementación

## ✅ Tareas Completadas

Se ha creado una aplicación web segura en Next.js con tres actividades de ciberseguridad:

### 1. **Actividad 1: Hashing Seguro (Argon2)**
- **Ruta**: `/actividad1`
- **Descripción**: Implementa hashing criptográfico con Argon2id
- **Características**:
  - Formulario para ingresar texto
  - Hash seguro usando Argon2 con parámetros optimizados
  - Muestra el resultado en pantalla
  - API endpoint: `/api/hash-argon2`

### 2. **Actividad 2: Registro y Login con reCAPTCHA**
- **Ruta**: `/actividad2`
- **Descripción**: Sistema de autenticación seguro con reCAPTCHA Enterprise
- **Características**:
  - Formulario de registro con validación
  - Formulario de login
  - Contraseñas hasheadas con Argon2id en BD
  - reCAPTCHA Enterprise integrado
  - Tokens JWT para sesiones
  - Dashboard protegido: `/actividad2/dashboard`
  - API endpoints:
    - `/api/auth/register` - Registro de usuarios
    - `/api/auth/login` - Login de usuarios

**Base de Datos (SQLite)**:
- Tabla `User` con campos: `id`, `username`, `email`, `password`, `createdAt`
- Contraseñas almacenadas hasheadas con Argon2

### 3. **Actividad 3: Protección contra XSS**
- **Ruta**: `/actividad3`
- **Descripción**: Demuestra protección contra ataques XSS
- **Características**:
  - Entrada de texto HTML/JavaScript
  - Sanitización con DOMPurify
  - Comparación lado a lado: vulnerable vs. seguro
  - Renderización segura del contenido

## 🏠 Página de Inicio
- **Ruta**: `/`
- **Descripción**: Landing page con 3 botones que redirigen a cada actividad
- **Diseño**: Limpio y funcional con Tailwind CSS

## 🔧 Stack Tecnológico

- **Framework**: Next.js 16.2.4
- **Base de Datos**: SQLite con Prisma ORM
- **Autenticación**: JWT + Argon2
- **Seguridad**: 
  - reCAPTCHA Enterprise
  - DOMPurify para XSS protection
- **Styling**: Tailwind CSS
- **Lenguaje**: TypeScript

## 📁 Estructura del Proyecto

```
app/
├── page.tsx                      # Página de inicio
├── layout.tsx
├── providers.tsx
├── globals.css
├── actividad1/
│   └── page.tsx                 # Hashing Argon2
├── actividad2/
│   ├── page.tsx                 # Registro/Login
│   └── dashboard/
│       └── page.tsx             # Dashboard protegido
├── actividad3/
│   └── page.tsx                 # Protección XSS
├── api/
│   ├── hash-argon2/
│   │   └── route.ts             # API hashing
│   └── auth/
│       ├── register/
│       │   └── route.ts         # API registro
│       └── login/
│           └── route.ts         # API login
└── components/
    └── HashForm.tsx

prisma/
├── schema.prisma               # Esquema BD
├── prisma.config.ts           # Configuración Prisma
└── dev.db                      # Base de datos SQLite

.env.local                       # Variables de entorno
```

## 🚀 Cómo Ejecutar

### Iniciar el servidor de desarrollo:
```bash
npm install
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Variables de Entorno (.env.local):
```
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_RECAPTCHA_SITE_KEY="6LdF9-IsAAAAAMIxpbzzzR7ia1cJ6q1SvJlIj-kO"
RECAPTCHA_SECRET_KEY="6LdF9-IsAAAAAOKf9JNb-xJQvp6u_dSdWm_--gF4"
RECAPTCHA_PROJECT_ID="gestion-de-residuos-437013"
JWT_SECRET="mi-secreto-jwt-super-seguro-2024"
```

## 🔐 Características de Seguridad

1. **Hashing Argon2id**: Algoritmo de hashing seguro con parámetros optimizados
2. **reCAPTCHA Enterprise**: Previene bots y ataques automatizados
3. **JWT Tokens**: Autenticación sin sesiones en servidor
4. **DOMPurify**: Sanitización de HTML para prevenir XSS
5. **Base de Datos**: SQLite con ORM Prisma

## 📝 Notas

- Las páginas son sencillas y funcionales, enfocadas en la seguridad
- El diseño es claro para entender los conceptos de ciberseguridad
- Todos los endpoints de API funcionan correctamente
- La base de datos se crea automáticamente en la primera ejecución
