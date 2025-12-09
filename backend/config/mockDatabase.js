import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

// Asegurar que el directorio existe
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Inicializar archivos si no existen
function initFiles() {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
  }
}

initFiles();

// Leer datos
function readUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function readTasks() {
  try {
    const data = fs.readFileSync(TASKS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Escribir datos
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function writeTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

// Base de datos simulada usando archivos JSON
export const mockDb = {
  // Simular execute() para compatibilidad con las rutas existentes
  async execute(query, params = []) {
    // Parsear query básico
    const queryUpper = query.trim().toUpperCase();
    
    // SELECT queries
    if (queryUpper.startsWith('SELECT')) {
      return this.handleSelect(query, params);
    }
    
    // INSERT queries
    if (queryUpper.startsWith('INSERT')) {
      return this.handleInsert(query, params);
    }
    
    // UPDATE queries
    if (queryUpper.startsWith('UPDATE')) {
      return this.handleUpdate(query, params);
    }
    
    // DELETE queries
    if (queryUpper.startsWith('DELETE')) {
      return this.handleDelete(query, params);
    }
    
    return [[], []];
  },
  
  handleSelect(query, params) {
    const queryUpper = query.trim().toUpperCase();
    
    // SELECT * FROM users WHERE username = ?
    if (queryUpper.includes('FROM USERS') && queryUpper.includes('WHERE USERNAME')) {
      const users = readUsers();
      const username = params[0];
      const filtered = users.filter(u => u.username === username);
      return [filtered, []];
    }
    
    // SELECT * FROM users
    if (queryUpper.includes('FROM USERS')) {
      const users = readUsers();
      return [users, []];
    }
    
    // SELECT * FROM tasks WHERE id = ?
    if (queryUpper.includes('FROM TASKS') && queryUpper.includes('WHERE ID')) {
      const tasks = readTasks();
      const id = parseInt(params[0]);
      const filtered = tasks.filter(t => t.id === id);
      return [filtered, []];
    }
    
    // SELECT * FROM tasks ORDER BY created_at DESC
    if (queryUpper.includes('FROM TASKS')) {
      const tasks = readTasks();
      // Ordenar por created_at descendente
      const sorted = tasks.sort((a, b) => {
        const dateA = new Date(a.created_at || 0);
        const dateB = new Date(b.created_at || 0);
        return dateB - dateA;
      });
      return [sorted, []];
    }
    
    return [[], []];
  },
  
  handleInsert(query, params) {
    const queryUpper = query.trim().toUpperCase();
    
    // INSERT INTO users (username, password) VALUES (?, ?)
    if (queryUpper.includes('INTO USERS')) {
      const users = readUsers();
      const [username, password] = params;
      const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
      const newUser = {
        id: newId,
        username,
        password,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      users.push(newUser);
      writeUsers(users);
      return [{ insertId: newId }, []];
    }
    
    // INSERT INTO tasks (text, author, completed, editor) VALUES (?, ?, ?, ?)
    if (queryUpper.includes('INTO TASKS')) {
      const tasks = readTasks();
      const [text, author, completed, editor] = params;
      const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      const newTask = {
        id: newId,
        text,
        author,
        completed: completed || false,
        editor: editor || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      tasks.push(newTask);
      writeTasks(tasks);
      return [{ insertId: newId }, []];
    }
    
    return [{ insertId: 0 }, []];
  },
  
  handleUpdate(query, params) {
    const queryUpper = query.trim().toUpperCase();
    
    // UPDATE tasks SET ... WHERE id = ?
    if (queryUpper.includes('UPDATE TASKS')) {
      const tasks = readTasks();
      const id = parseInt(params[params.length - 1]); // El último parámetro es el ID
      const taskIndex = tasks.findIndex(t => t.id === id);
      
      if (taskIndex === -1) {
        return [{ affectedRows: 0 }, []];
      }
      
      // Parsear campos a actualizar desde el query
      // Ejemplo: "UPDATE tasks SET text = ?, editor = ?, completed = ? WHERE id = ?"
      const setMatch = query.match(/SET\s+(.+?)\s+WHERE/i);
      if (setMatch) {
        const setClause = setMatch[1];
        // Dividir por comas, pero tener cuidado con espacios
        const fieldParts = [];
        let currentPart = '';
        let inQuotes = false;
        
        for (let i = 0; i < setClause.length; i++) {
          const char = setClause[i];
          if (char === "'" || char === '"') {
            inQuotes = !inQuotes;
            currentPart += char;
          } else if (char === ',' && !inQuotes) {
            if (currentPart.trim()) {
              fieldParts.push(currentPart.trim());
            }
            currentPart = '';
          } else {
            currentPart += char;
          }
        }
        if (currentPart.trim()) {
          fieldParts.push(currentPart.trim());
        }
        
        // Extraer nombres de campos y actualizar
        let paramIndex = 0;
        fieldParts.forEach(fieldPart => {
          const fieldMatch = fieldPart.match(/(\w+)\s*=\s*\?/);
          if (fieldMatch && paramIndex < params.length - 1) {
            const fieldName = fieldMatch[1];
            const value = params[paramIndex];
            
            if (fieldName === 'text') {
              tasks[taskIndex].text = value;
            } else if (fieldName === 'completed') {
              tasks[taskIndex].completed = value;
            } else if (fieldName === 'editor') {
              tasks[taskIndex].editor = value;
            }
            
            paramIndex++;
          }
        });
      }
      
      tasks[taskIndex].updated_at = new Date().toISOString();
      writeTasks(tasks);
      return [{ affectedRows: 1 }, []];
    }
    
    return [{ affectedRows: 0 }, []];
  },
  
  handleDelete(query, params) {
    const queryUpper = query.trim().toUpperCase();
    
    // DELETE FROM tasks WHERE id = ?
    if (queryUpper.includes('FROM TASKS')) {
      const tasks = readTasks();
      const id = parseInt(params[0]);
      const initialLength = tasks.length;
      const filtered = tasks.filter(t => t.id !== id);
      
      if (filtered.length < initialLength) {
        writeTasks(filtered);
        return [{ affectedRows: 1 }, []];
      }
      
      return [{ affectedRows: 0 }, []];
    }
    
    return [{ affectedRows: 0 }, []];
  },
  
  // Método para compatibilidad con getConnection()
  async getConnection() {
    return {
      release: () => {}
    };
  }
};

