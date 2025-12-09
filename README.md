# ✅ TODO LIST REACT

Aplicación web colaborativa donde dos o más usuarios pueden **crear, buscar, marcar, editar y eliminar tareas**.  
Incluye un sistema de **autenticación con JWT** y **base de datos simulada (JSON)**.

---

## 🏗️ Arquitectura del Proyecto

Este proyecto sigue una arquitectura de tres capas:

```
TODO-LIST-REACT/
├── frontend/     # React + Vite (Despliegue: Netlify/Vercel)
├── backend/      # Express.js (Despliegue: Render)
└── Base de Datos # Simulada (JSON) en Render
```

### Componentes

- **Frontend (React)**: Interfaz de usuario construida con React, Vite y Tailwind CSS
- **Backend (Express)**: API REST con autenticación JWT
- **Base de Datos**: Simulada (JSON) - Los datos se guardan en archivos JSON

---

## 🎯 Objetivo del proyecto

Desarrollar una aplicación web colaborativa de lista de tareas (**TODO LIST REACT**) que permita a los usuarios registrarse, iniciar sesión y gestionar tareas en equipo.  
El sistema garantiza que solo los usuarios autenticados puedan crear, editar o eliminar tareas, además de ofrecer funcionalidades de búsqueda, filtrado y control de estados.

---

## 🚀 Tecnologías utilizadas

### Frontend
- [React](https://react.dev/) + [Vite](https://vitejs.dev/)  
- [Tailwind CSS](https://tailwindcss.com/)  
- [Axios](https://axios-http.com/)  
- [React Router DOM](https://reactrouter.com/)  
- [React Toastify](https://fkhadra.github.io/react-toastify/introduction) (notificaciones)

### Backend
- [Express.js](https://expressjs.com/)
- [JWT](https://jwt.io/) (JSON Web Tokens)
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) (hash de contraseñas)
- [CORS](https://github.com/expressjs/cors)

### Base de Datos
- **Base de Datos Simulada (JSON)**: Los datos se guardan en archivos JSON en `backend/data/`

### Plataformas de Despliegue
- **Frontend**: [Netlify](https://www.netlify.com/) o [Vercel](https://vercel.com/)
- **Backend**: [Render](https://render.com/)
- **Base de Datos**: Simulada (JSON en Render)

---

## 📁 Estructura del Proyecto

```
TODO-LIST-REACT/
├── frontend/
│   ├── src/
│   │   ├── api/          # Configuración de API
│   │   ├── components/   # Componentes React
│   │   ├── context/      # Context API
│   │   ├── hooks/        # Custom hooks
│   │   └── pages/        # Páginas
│   ├── package.json
│   └── netlify.toml
│
├── backend/
│   ├── config/           # Configuración de base de datos
│   │   ├── database.js   # Configuración de base de datos simulada
│   │   └── mockDatabase.js  # Implementación de base de datos simulada (JSON)
│   ├── middleware/       # Middlewares (auth, etc.)
│   ├── routes/           # Rutas de la API
│   ├── server.js         # Servidor principal
│   ├── package.json
│   └── env.example
│
├── GUIA-DESPLIEGUE.md    # Guía completa de despliegue
└── README.md
```

---

## 🚀 Inicio Rápido

### 1. Configurar Backend

```bash
cd backend
npm install
cp env.example .env
```

Edita `.env`:
```env
PORT=3000
JWT_SECRET=tu-secret-key-seguro
```

Inicia el servidor:
```bash
npm start
```

El backend estará disponible en `http://localhost:3000`

### 2. Configurar Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

---

## 📖 Guía de Despliegue

**¿Quieres desplegar tu aplicación en la nube?**

👉 **[Ver Guía Completa de Despliegue](./GUIA-DESPLIEGUE.md)**

La guía incluye:
- ✅ Despliegue del backend en Render con base de datos simulada
- ✅ Despliegue del frontend en Netlify
- ✅ Configuración paso a paso
- ✅ Solución de problemas comunes

---

## 📡 Endpoints de la API

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Tareas

- `GET /api/tasks` - Obtener todas las tareas (requiere autenticación)
- `GET /api/tasks/:id` - Obtener una tarea por ID (requiere autenticación)
- `POST /api/tasks` - Crear nueva tarea (requiere autenticación)
- `PUT /api/tasks/:id` - Actualizar tarea (requiere autenticación)
- `DELETE /api/tasks/:id` - Eliminar tarea (requiere autenticación)

### Health Check

- `GET /api/health` - Verificar estado del servidor

---

## 🔐 Seguridad

- Las contraseñas se almacenan con hash usando bcrypt
- Autenticación basada en JWT (JSON Web Tokens)
- Rutas protegidas con middleware de autenticación
- CORS configurado para permitir solicitudes del frontend

---

## 💡 Características

- ✅ Registro e inicio de sesión de usuarios
- ✅ Crear, editar y eliminar tareas
- ✅ Marcar tareas como completadas
- ✅ Búsqueda de tareas
- ✅ Filtrado de tareas (todas, completadas, pendientes)
- ✅ Autenticación JWT
- ✅ Base de datos simulada (JSON) - Sin necesidad de instalar bases de datos
- ✅ Listo para desplegar en la nube

---

## 📝 Notas

- La base de datos simulada es perfecta para desarrollo y despliegue rápido
- Los datos se guardan en `backend/data/users.json` y `backend/data/tasks.json`
- El JWT_SECRET debe ser una cadena segura y única en producción
- En el plan Free de Render, los datos pueden perderse si el servicio se reinicia

---

## 📚 Documentación Adicional

- [Guía de Despliegue](./GUIA-DESPLIEGUE.md) - Despliegue completo paso a paso
- [Backend README](./backend/README.md) - Documentación del backend
- [Frontend README](./frontend/README.md) - Documentación del frontend
- [Base de Datos Simulada](./backend/config/README-MOCK-DB.md) - Información sobre la base de datos

---

## 👥 Contribuidores

Este proyecto fue desarrollado como parte de un ejercicio de arquitectura de aplicaciones web.

---

## 📄 Licencia

ISC
