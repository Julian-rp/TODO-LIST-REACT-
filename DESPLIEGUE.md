# 🚀 Guía de Despliegue - Netlify y Render

Guía paso a paso para desplegar tu aplicación TODO LIST REACT.

---

## 📋 Prerrequisitos

1. ✅ Cuenta en [GitHub](https://github.com/)
2. ✅ Cuenta en [Netlify](https://www.netlify.com/) (gratis)
3. ✅ Cuenta en [Render](https://render.com/) (gratis)
4. ✅ Código funcionando localmente

---

## 🎯 Paso 1: Subir el Código a GitHub

### 1.1. Inicializar Git (si no lo has hecho)

```bash
# En la raíz del proyecto (TODO-LIST-REACT-)
git init
git add .
git commit -m "Initial commit - Ready for deployment"
git branch -M main
```

### 1.2. Crear Repositorio en GitHub

1. Ve a [GitHub](https://github.com/) e inicia sesión
2. Haz clic en **"New repository"** (botón verde)
3. Nombre: `todo-list-react` (o el que prefieras)
4. **NO** marques "Initialize with README" (ya tienes código)
5. Haz clic en **"Create repository"**

### 1.3. Subir el Código

```bash
# Reemplaza TU-USUARIO con tu usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/todo-list-react.git
git push -u origin main
```

---

## 🎯 Paso 2: Desplegar el Backend en Render

### 2.1. Crear Web Service en Render

1. Ve a [Render Dashboard](https://dashboard.render.com/)
2. Inicia sesión (puedes usar tu cuenta de GitHub)
3. Haz clic en **"New +"** → **"Web Service"**
4. Conecta tu repositorio:
   - Si es la primera vez, autoriza a Render para acceder a GitHub
   - Selecciona tu repositorio `todo-list-react`

### 2.2. Configurar el Servicio

Configura estos valores:

| Campo | Valor |
|-------|-------|
| **Name** | `todo-list-backend` |
| **Region** | Elige la más cercana (ej: `Oregon (US West)`) |
| **Branch** | `main` |
| **Root Directory** | `backend` ⚠️ **MUY IMPORTANTE** |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Plan** | `Free` |

### 2.3. Configurar Variables de Entorno

En la sección **"Environment Variables"**, haz clic en **"Add Environment Variable"** y agrega:

#### Variable 1: Puerto
- **Key**: `PORT`
- **Value**: `10000`

#### Variable 2: JWT Secret
- **Key**: `JWT_SECRET`
- **Value**: Genera uno seguro (ver abajo)

**Generar JWT_SECRET seguro:**

En tu terminal local:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copia el resultado (será una cadena larga) y úsalo como valor de `JWT_SECRET`.

### 2.4. Desplegar

1. Haz clic en **"Create Web Service"**
2. Render comenzará a construir tu backend
3. Espera 2-5 minutos
4. Verás los logs en tiempo real

### 2.5. Verificar el Despliegue

Una vez terminado, Render te dará una URL como:
```
https://todo-list-backend.onrender.com
```

**Prueba el health check:**
Abre en tu navegador:
```
https://tu-backend.onrender.com/api/health
```

Deberías ver:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

✅ **¡Anota esta URL!** La necesitarás para el frontend.

**Ejemplo de URL completa:**
```
https://todo-list-backend-abc123.onrender.com
```

---

## 🎯 Paso 3: Desplegar el Frontend en Netlify

### 3.1. Conectar con Netlify

1. Ve a [Netlify](https://app.netlify.com/)
2. Inicia sesión (puedes usar tu cuenta de GitHub)
3. Haz clic en **"Add new site"** → **"Import an existing project"**
4. Selecciona **GitHub**
5. Autoriza a Netlify si es necesario
6. Selecciona tu repositorio `todo-list-react`

### 3.2. Configurar el Build

Netlify detectará automáticamente la configuración desde `netlify.toml`, pero verifica:

| Campo | Valor |
|-------|-------|
| **Base directory** | `frontend` |
| **Build command** | `npm run build` |
| **Publish directory** | `frontend/dist` |

Si no se detecta automáticamente:
1. Haz clic en **"Show advanced"**
2. Configura manualmente los campos

### 3.3. Configurar Variables de Entorno

**IMPORTANTE**: Antes de desplegar, configura la variable de entorno:

1. En la sección de configuración, haz clic en **"Show advanced"**
2. Haz clic en **"New variable"**
3. Agrega:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://tu-backend.onrender.com/api` 
     - ⚠️ Reemplaza `tu-backend` con la URL real de tu backend en Render
     - Ejemplo: `https://todo-list-backend-abc123.onrender.com/api`

### 3.4. Desplegar

1. Haz clic en **"Deploy site"**
2. Espera a que termine el build (2-3 minutos)
3. Netlify te dará una URL como: `https://tu-sitio.netlify.app`

---

## ✅ ¡Despliegue Completado!

Tu aplicación está desplegada:

- 🌐 **Frontend**: `https://tu-sitio.netlify.app` (Netlify)
- 🔧 **Backend**: `https://tu-backend.onrender.com` (Render)
- 💾 **Base de Datos**: Simulada (JSON) - Los datos se guardan en `backend/data/` en Render

---

## 🧪 Probar la Aplicación

1. Ve a la URL de tu frontend en Netlify
2. **Registra un usuario nuevo**:
   - Crea una cuenta con usuario y contraseña
3. **Crea tareas**:
   - Agrega algunas tareas
   - Márcalas como completadas
   - Edítalas
   - Elimínalas

Si todo funciona, ¡tu aplicación está desplegada correctamente! 🎉

---

## 🔄 Actualizaciones Automáticas

### Backend (Render)
- Cada vez que hagas `git push` a `main`, Render detectará los cambios y redesplegará automáticamente

### Frontend (Netlify)
- Cada vez que hagas `git push` a `main`, Netlify detectará los cambios y redesplegará automáticamente

**Para actualizar:**
```bash
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

---

## ⚠️ Notas Importantes

### Sobre la Base de Datos Simulada

1. **Persistencia**: Los datos se guardan en archivos JSON en `backend/data/` en el servidor de Render
2. **Reinicios**: En el plan Free de Render, si el servicio se reinicia después de 15 minutos de inactividad, los datos pueden perderse
3. **Para producción**: Si necesitas persistencia garantizada, considera actualizar a un plan de pago

### Sobre el Plan Free de Render

- El servicio se "duerme" después de 15 minutos de inactividad
- La primera petición puede tardar ~30 segundos en "despertar" el servicio
- Esto es normal y no afecta la funcionalidad

---

## 🐛 Solución de Problemas

### ❌ El backend no funciona

**Síntomas**: Error 500 o no responde

**Soluciones**:
1. Revisa los logs en Render (pestaña "Logs")
2. Asegúrate de que el Root Directory sea `backend`
3. Verifica que `JWT_SECRET` esté configurado
4. Verifica que todas las dependencias estén en `package.json`

### ❌ El frontend no se conecta al backend

**Síntomas**: Error "Network Error" o "Failed to fetch"

**Soluciones**:
1. Verifica que `VITE_API_URL` esté configurada correctamente en Netlify
2. Asegúrate de que el backend esté desplegado y funcionando (prueba `/api/health`)
3. Revisa la consola del navegador (F12) para ver errores específicos
4. Verifica que la URL del backend no tenga `/api` duplicado
   - ✅ Correcto: `https://tu-backend.onrender.com/api`
   - ❌ Incorrecto: `https://tu-backend.onrender.com/api/api`

### ❌ Error de CORS

**Síntomas**: Error en consola sobre CORS

**Solución**: El backend ya tiene CORS configurado. Si persiste, verifica que la URL del frontend en Netlify sea correcta.

### ❌ Build falla en Netlify

**Soluciones**:
1. Verifica que todas las dependencias estén en `package.json`
2. Revisa los logs de build en Netlify para ver el error específico
3. Asegúrate de que el comando `npm run build` funcione localmente

### ❌ Build falla en Render

**Soluciones**:
1. Verifica que el Root Directory sea `backend`
2. Revisa que `package.json` tenga el script `start`
3. Revisa los logs de build para ver el error específico

---

## 📚 Recursos Adicionales

- [Documentación de Render](https://render.com/docs)
- [Documentación de Netlify](https://docs.netlify.com/)
- [Desplegar Node.js en Render](https://render.com/docs/deploy-node-express-app)
- [Desplegar React en Netlify](https://docs.netlify.com/integrations/frameworks/react/)

---

## ✅ Checklist de Despliegue

Antes de considerar el despliegue completo, verifica:

- [ ] Código subido a GitHub
- [ ] Backend desplegado en Render
- [ ] Variables de entorno configuradas en Render (`PORT`, `JWT_SECRET`)
- [ ] Health check del backend funcionando (`/api/health`)
- [ ] URL del backend anotada
- [ ] Frontend desplegado en Netlify
- [ ] Variable `VITE_API_URL` configurada en Netlify con la URL del backend
- [ ] Probado registro de usuario
- [ ] Probado creación de tareas
- [ ] Probado edición y eliminación de tareas

---

¡Felicitaciones! Tu aplicación TODO LIST REACT está desplegada y funcionando. 🎉

