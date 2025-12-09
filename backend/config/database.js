import dotenv from 'dotenv';
import { mockDb } from './mockDatabase.js';

dotenv.config();

// Usar base de datos simulada (JSON)
console.log('📝 Using mock database (JSON file)');
const db = mockDb;

// Test connection simulada
db.getConnection()
  .then(connection => {
    console.log('✅ Mock database initialized successfully');
    connection.release();
  })
  .catch(error => {
    console.error('❌ Mock database initialization error:', error.message);
  });

export { db };
