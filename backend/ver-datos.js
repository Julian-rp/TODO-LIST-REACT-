import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

console.log('📊 DATOS DE LA BASE DE DATOS SIMULADA\n');
console.log('=' .repeat(50));

// Verificar si existe la carpeta
if (!fs.existsSync(DATA_DIR)) {
  console.log('❌ La carpeta data/ no existe aún.');
  console.log('💡 Inicia el servidor primero con: npm start');
  console.log('   Los archivos se crearán automáticamente.\n');
  process.exit(0);
}

// Leer y mostrar usuarios
console.log('\n👥 USUARIOS REGISTRADOS:');
console.log('-'.repeat(50));

if (fs.existsSync(USERS_FILE)) {
  try {
    const usersData = fs.readFileSync(USERS_FILE, 'utf8');
    const users = JSON.parse(usersData);
    
    if (users.length === 0) {
      console.log('   No hay usuarios registrados aún.\n');
    } else {
      console.log(`   Total: ${users.length} usuario(s)\n`);
      users.forEach((user, index) => {
        console.log(`   ${index + 1}. Usuario: ${user.username}`);
        console.log(`      ID: ${user.id}`);
        console.log(`      Registrado: ${new Date(user.created_at).toLocaleString('es-ES')}`);
        console.log('');
      });
    }
  } catch (error) {
    console.log('   ❌ Error al leer users.json:', error.message);
  }
} else {
  console.log('   ⚠️  El archivo users.json no existe aún.');
  console.log('   💡 Registra un usuario desde la aplicación.\n');
}

// Leer y mostrar tareas
console.log('\n📝 TAREAS CREADAS:');
console.log('-'.repeat(50));

if (fs.existsSync(TASKS_FILE)) {
  try {
    const tasksData = fs.readFileSync(TASKS_FILE, 'utf8');
    const tasks = JSON.parse(tasksData);
    
    if (tasks.length === 0) {
      console.log('   No hay tareas creadas aún.\n');
    } else {
      console.log(`   Total: ${tasks.length} tarea(s)\n`);
      tasks.forEach((task, index) => {
        const estado = task.completed ? '✅ Completada' : '⏳ Pendiente';
        const editor = task.editor ? ` (editada por: ${task.editor})` : '';
        console.log(`   ${index + 1}. ${task.text}`);
        console.log(`      Autor: ${task.author} | ${estado}${editor}`);
        console.log(`      ID: ${task.id} | Creada: ${new Date(task.created_at).toLocaleString('es-ES')}`);
        console.log('');
      });
    }
  } catch (error) {
    console.log('   ❌ Error al leer tasks.json:', error.message);
  }
} else {
  console.log('   ⚠️  El archivo tasks.json no existe aún.');
  console.log('   💡 Crea una tarea desde la aplicación.\n');
}

console.log('='.repeat(50));
console.log('\n💡 Ubicación de los archivos:');
console.log(`   ${USERS_FILE}`);
console.log(`   ${TASKS_FILE}\n`);

