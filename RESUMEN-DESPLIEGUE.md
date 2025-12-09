# ⚡ Resumen Rápido de Despliegue

## 🎯 Pasos Esenciales

### 1️⃣ Subir a GitHub
```bash
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/todo-list-react.git
git push -u origin main
```

### 2️⃣ Backend en Render
1. Ve a [render.com](https://render.com)
2. New + → Web Service
3. Conecta GitHub → Selecciona tu repo
4. Configura:
   - **Root Directory**: `backend`
   - **Build**: `npm install`
   - **Start**: `npm start`
5. Variables de entorno:
   - `PORT=10000`
   - `JWT_SECRET=tu-secret-generado`
6. Anota la URL del backend (ej: `https://todo-list-backend-abc.onrender.com`)

### 3️⃣ Frontend en Netlify
1. Ve a [netlify.com](https://netlify.com)
2. Add new site → Import from Git
3. Conecta GitHub → Selecciona tu repo
4. Configura:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
5. Variable de entorno:
   - `VITE_API_URL=https://tu-backend.onrender.com/api`
   - ⚠️ Reemplaza `tu-backend` con tu URL real de Render

### 4️⃣ ¡Listo!
- Frontend: `https://tu-sitio.netlify.app`
- Backend: `https://tu-backend.onrender.com`

---

📖 **Guía completa**: Ver `DESPLIEGUE.md`

