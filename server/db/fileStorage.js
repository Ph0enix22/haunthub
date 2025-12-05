import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use /tmp for Railway deployment (writable), fallback to local data folder
const DATA_DIR = process.env.NODE_ENV === 'production' 
  ? '/tmp/data' 
  : path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log('📁 Created data directory');
}

// Load users from file
function loadUsers() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = fs.readFileSync(USERS_FILE, 'utf-8');
      const users = JSON.parse(data);
      console.log(`✅ Loaded ${users.length} users from file`);
      return users;
    }
  } catch (error) {
    console.error('❌ Error loading users:', error.message);
  }
  console.log('📝 Starting with empty user database');
  return [];
}

// Save users to file
function saveUsers(usersArray) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(usersArray, null, 2));
    console.log(`💾 Saved ${usersArray.length} users to file`);
  } catch (error) {
    console.error('❌ Error saving users:', error.message);
  }
}

// Initialize users array from file
export const users = loadUsers();

// Save users whenever they change
export function persistUsers() {
  saveUsers(users);
}

// Helper to add user and save
export function addUser(user) {
  users.push(user);
  persistUsers();
}

// Helper to update user and save
export function updateUser(userId, updates) {
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    persistUsers();
    return users[index];
  }
  return null;
}

// Helper to delete user and save
export function deleteUser(userId) {
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users.splice(index, 1);
    persistUsers();
    return true;
  }
  return false;
}

console.log('🗄️  File-based storage initialized');
