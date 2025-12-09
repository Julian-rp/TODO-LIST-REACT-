PORT=3000

# Base de datos simulada (JSON) - Siempre activa
# Los datos se guardan en backend/data/users.json y backend/data/tasks.json

# JWT Secret para autenticación
# Genera uno seguro con: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=clave-secreta-para-desarro