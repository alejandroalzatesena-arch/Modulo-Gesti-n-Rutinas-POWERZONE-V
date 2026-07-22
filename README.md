# PowerZone - Sistema de Gestión para Gimnasios

## Módulo de Gestión de Rutinas

Sistema web desarrollado para la gestión de rutinas de entrenamiento en gimnasios. Permite a los entrenadores crear, administrar y asignar rutinas personalizadas a sus clientes.

---

## Funcionalidades

### Historias de Usuario Implementadas

| # | Historia | Estado |
|---|----------|--------|
| HU1 | Como Entrenador, quiero crear rutinas de entrenamiento para poder asignarlas a los clientes | Completada |
| HU2 | Como Entrenador, quiero visualizar y gestionar mis rutinas creadas | Completada |
| HU3 | Como Entrenador, quiero asignar rutinas a uno o varios clientes | Completada |

### Funcionalidades Disponibles

- **Autenticación JWT** - Login seguro con rol de Entrenador
- **Crear rutinas** - Nombre, objetivo, duración, nivel y lista de ejercicios
- **Listar rutinas** - Con filtros por estado, objetivo, nivel y búsqueda
- **Detalle de rutina** - Ver ejercicios y clientes asignados
- **Asignar rutinas** - Seleccionar uno o varios clientes
- **Gestión de clientes** - Listado con búsqueda
- **Interfaz responsive** - Adaptada a móvil, tablet y escritorio

---

## Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React 18 + TypeScript + Vite |
| Estilos | Tailwind CSS |
| Backend | Node.js + Express + TypeScript |
| Base de datos | SQLite + Prisma ORM |
| Autenticación | JSON Web Tokens (JWT) |
| Validaciones | Zod |

---

## Estructura del Proyecto

```
PZ _modulo gestion de rutinas/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # Modelos de datos
│   │   └── seed.ts                # Datos de prueba
│   ├── src/
│   │   ├── controllers/           # Controladores HTTP
│   │   ├── middleware/            # Auth, errores, validaciones
│   │   ├── routes/                # Rutas de la API
│   │   ├── services/              # Lógica de negocio
│   │   ├── types/                 # Tipos TypeScript
│   │   └── utils/                 # Utilidades
│   └── package.json
│
└── frontend/
    └── src/
        ├── components/            # Componentes reutilizables
        ├── hooks/                 # Hooks personalizados
        ├── pages/                 # Páginas de la aplicación
        ├── services/              # Consumo de API
        ├── types/                 # Tipos TypeScript
        └── App.tsx                # Rutas principales
```

---

## Modelos de Datos

### User (Usuario)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | String (UUID) | Identificador único |
| email | String | Correo electrónico único |
| password | String | Contraseña hasheada |
| name | String | Nombre completo |
| role | String | `ENTRENADOR` o `CLIENTE` |
| phone | String? | Teléfono opcional |

### Rutina
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | String (UUID) | Identificador único |
| name | String | Nombre de la rutina |
| objective | String | `GANANCIA_MUSCULAR`, `PERDIDA_PESO`, `RESISTENCIA`, `FLEXIBILIDAD`, `REHABILITACION` |
| description | String | Descripción detallada |
| duration | Int | Duración en semanas |
| level | String | `PRINCIPIANTE`, `INTERMEDIO`, `AVANZADO` |
| status | String | `ACTIVA`, `INACTIVA`, `BORRADOR` |
| trainerId | String | ID del entrenador creador |

### Ejercicio
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | String (UUID) | Identificador único |
| name | String | Nombre del ejercicio |
| sets | Int | Número de series |
| reps | String | Repeticiones (ej: "10-12") |
| weight | String? | Peso recomendado |
| restTime | Int | Descanso en segundos |
| notes | String? | Instrucciones adicionales |
| order | Int | Orden en la rutina |

### Assignment (Asignación)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | String (UUID) | Identificador único |
| routineId | String | ID de la rutina |
| clientId | String | ID del cliente |
| startDate | DateTime | Fecha de inicio |
| status | String | `ACTIVA`, `COMPLETADA`, `CANCELADA` |

---

## Endpoint de la API

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/profile` | Obtener perfil |

### Rutinas
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/routines` | Listar rutinas (filtros: status, objective, level, search) |
| POST | `/api/routines` | Crear rutina |
| GET | `/api/routines/:id` | Obtener detalle de rutina |
| PUT | `/api/routines/:id` | Actualizar rutina |
| DELETE | `/api/routines/:id` | Desactivar rutina |
| POST | `/api/routines/:routineId/assign` | Asignar rutina a clientes |
| GET | `/api/routines/:routineId/assignments` | Ver clientes asignados |

### Clientes
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/clients` | Listar clientes |
| GET | `/api/clients/:id` | Detalle de cliente |
| PATCH | `/api/clients/assignments/:id/status` | Actualizar estado de asignación |
| DELETE | `/api/clients/assignments/:id` | Eliminar asignación |

---

## Cómo Ejecutar el Proyecto

### Prerrequisitos

- [Node.js](https://nodejs.org/) versión 18 o superior
- npm (viene con Node.js)
- Git

### Paso 1: Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd "PZ _modulo gestion de rutinas"
```

### Paso 2: Instalar y configurar el Backend

```bash
# Navegar a la carpeta del backend
cd backend

# Instalar dependencias
npm install

# Generar el cliente de Prisma
npx prisma generate

# Crear la base de datos y aplicar migraciones
npx prisma migrate dev --name init

# Poblar la base de datos con datos de prueba
npx prisma db seed

# Iniciar el servidor de desarrollo
npm run dev
```

El backend estará disponible en: **http://localhost:3001**

### Paso 3: Instalar y configurar el Frontend

Abrir una **nueva terminal** y ejecutar:

```bash
# Navegar a la carpeta del frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

El frontend estará disponible en: **http://localhost:5173**

### Paso 4: Ingresar a la aplicación

1. Abrir **http://localhost:5173** en el navegador
2. Iniciar sesión con las credenciales de prueba:

| Campo | Valor |
|-------|-------|
| Email | `entrenador@powerzone.com` |
| Contraseña | `123456` |

---

## Datos de Prueba

Al ejecutar `npx prisma db seed`, se crea automáticamente:

- **1 Entrenador**: Carlos Mendoza (entrenador@powerzone.com)
- **5 Clientes**: Ana García, Pedro López, María Rodríguez, José Martínez, Laura Sánchez
- **2 Rutinas de ejemplo**:
  - "Fuerza Full Body" (Ganancia Muscular - Intermedio) con 5 ejercicios
  - "Quema Total" (Pérdida de Peso - Principiante) con 4 ejercicios
- **2 Asignaciones**: Ana con la rutina 1, Pedro con la rutina 2

---

## Comandos Disponibles

### Backend

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar servidor con hot-reload |
| `npm run build` | Compilar para producción |
| `npm start` | Ejecutar versión compilada |
| `npx prisma studio` | Abrir interfaz visual de la BD |
| `npx prisma db seed` | Poblar BD con datos de prueba |
| `npx prisma migrate dev` | Aplicar migraciones |

### Frontend

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Vista previa de la build |

---

## Arquitectura

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Frontend  │ ───> │   Backend   │ ───> │  SQLite DB  │
│  React/Vite │ <─── │   Express   │ <─── │   Prisma    │
│   :5173     │      │   :3001     │      │             │
└─────────────┘      └─────────────┘      └─────────────┘
```

- **Frontend** se comunica con el Backend mediante HTTP/REST
- **Backend** valida datos con Zod y maneja autenticación JWT
- **Prisma ORM** gestiona las consultas a la base de datos SQLite

---

## Licencia

Proyecto desarrollado para formación SENA.

---

**PowerZone** - Sistema de Gestión para Gimnasios
