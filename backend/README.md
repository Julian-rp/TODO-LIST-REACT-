# Backend - TODO LIST REACT

API REST construida con Express.js para gestionar usuarios y tareas usando **base de datos simulada (JSON)**.

## 🚀 Tecnologías

- Express.js
- JWT (JSON Web Tokens)
- bcryptjs
- CORS
- Base de Datos Simulada (JSON)

## 📦 Instalación

```bash
npm install
```

## ⚙️ Configuración

1. Copia el archivo `.env.example` a `.env`
2. Configura las variables de entorno:

```env
PORT=3000
JWT_SECRET=tu-secret-key-seguro
```

**Generar JWT_SECRET seguro:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🚀 Desarrollo

```bash
npm run dev
```

## 🏗️ Producción

```bash
npm start
```

## 📡 Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Tareas (requieren autenticación)
- `GET /api/tasks` - Obtener todas las tareas
- `GET /api/tasks/:id` - Obtener tarea por ID
- `POST /api/tasks` - Crear tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

### Health Check
- `GET /api/health` - Estado del servidor

## 💾 Base de Datos Simulada

Los datos se guardan automáticamente en archivos JSON:

- `backend/data/users.json` - Usuarios registrados
- `backend/data/tasks.json` - Tareas creadas

Estos archivos se crean automáticamente cuando inicias el servidor.

## 🚢 Despliegue en Render

### Pasos Rápidos:

1. **Subir código a GitHub** (si aún no lo has hecho)

2. **Crear Web Service en Render**:
   - Ve a [Render](https://render.com/)
   - "New +" → "Web Service"
   - Conecta tu repositorio de GitHub
   - Configura:
     - **Root Directory**: `backend` ⚠️
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **Configurar Variables de Entorno**:
   ```
   PORT=10000
   JWT_SECRET=tu-secret-key-super-seguro
   ```

4. **Desplegar y verificar**:
   - Haz clic en "Create Web Service"
   - Espera a que termine el build
   - Prueba: `https://tu-backend.onrender.com/api/health`

📖 **Guía completa**: Ver `DEPLOY-RENDER.md` para instrucciones detalladas paso a paso.

## 📚 Documentación Adicional

- [Base de Datos Simulada](./config/README-MOCK-DB.md) - Información sobre cómo funciona la base de datos simulada
