# 🗄️ Database Issue - Credentials Not Persisting

## ⚠️ THE PROBLEM

**Your credentials disappear because:**
- You're using an **in-memory mock database**
- Data is stored in a JavaScript array in RAM
- When the server restarts, RAM is cleared
- All users are deleted

## 📊 Current Setup

**File:** `server/db/mockData.js`
```javascript
export const users = [];  // ← This is just an array in memory!
```

**What happens:**
1. You register → User added to array
2. Server restarts → Array is cleared
3. You try to login → User doesn't exist anymore
4. You must register again

---

## ✅ SOLUTIONS

### Solution 1: Don't Restart the Server (Quick Fix)
**Keep the backend running continuously**

```bash
# Start once and leave it running
cd server
npm run dev

# Don't stop it with Ctrl+C
```

**Pros:** No code changes needed
**Cons:** Loses data if server crashes or computer restarts

---

### Solution 2: Add File-Based Persistence (Medium)
**Store users in a JSON file**

**Create:** `server/db/fileStorage.js`
```javascript
import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'data', 'users.json');

// Ensure data directory exists
if (!fs.existsSync(path.dirname(DB_FILE))) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}

// Load users from file
export function loadUsers() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading users:', error);
  }
  return [];
}

// Save users to file
export function saveUsers(users) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error saving users:', error);
  }
}

// Initialize users array
export let users = loadUsers();

// Save users whenever they change
export function addUser(user) {
  users.push(user);
  saveUsers(users);
}

export function updateUser(userId, updates) {
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    saveUsers(users);
  }
}
```

**Update:** `server/routes/auth.js`
```javascript
import { users, addUser } from '../db/fileStorage.js';

// In register route, replace:
users.push(user);
// With:
addUser(user);
```

**Pros:** Simple, no external dependencies
**Cons:** Not suitable for production, file locking issues

---

### Solution 3: Use SQLite (Better)
**Lightweight database that persists to disk**

**Install:**
```bash
cd server
npm install better-sqlite3
```

**Create:** `server/db/sqlite.js`
```javascript
import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.join(process.cwd(), 'data', 'haunthub.db'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    score INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    completed_rooms TEXT DEFAULT '[]',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export function createUser(user) {
  const stmt = db.prepare(`
    INSERT INTO users (id, name, email, password, score, level, completed_rooms)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  return stmt.run(
    user.id,
    user.name,
    user.email,
    user.password,
    user.score,
    user.level,
    JSON.stringify(user.completedRooms)
  );
}

export function findUserByEmail(email) {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  const user = stmt.get(email);
  
  if (user) {
    user.completedRooms = JSON.parse(user.completed_rooms);
    delete user.completed_rooms;
  }
  
  return user;
}

export function findUserById(id) {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  const user = stmt.get(id);
  
  if (user) {
    user.completedRooms = JSON.parse(user.completed_rooms);
    delete user.completed_rooms;
  }
  
  return user;
}

export default db;
```

**Pros:** Persistent, fast, no external server needed
**Cons:** Single file database, limited scalability

---

### Solution 4: Use PostgreSQL (Production-Ready)
**Full-featured database for production**

**Install:**
```bash
# Install PostgreSQL on your system
# Then install the Node.js client
cd server
npm install pg
```

**Create:** `server/db/postgres.js`
```javascript
import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'haunthub',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

// Create tables
export async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      score INTEGER DEFAULT 0,
      level INTEGER DEFAULT 1,
      completed_rooms JSONB DEFAULT '[]',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function createUser(user) {
  const result = await pool.query(
    `INSERT INTO users (id, name, email, password, score, level, completed_rooms)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [user.id, user.name, user.email, user.password, user.score, user.level, JSON.stringify(user.completedRooms)]
  );
  return result.rows[0];
}

export async function findUserByEmail(email) {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
}

export async function findUserById(id) {
  const result = await pool.query(
    'SELECT * FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0];
}

export default pool;
```

**Pros:** Production-ready, scalable, full SQL features
**Cons:** Requires PostgreSQL installation and setup

---

## 🎯 RECOMMENDED SOLUTION

### For Development: **Solution 2 (File-Based)**
- Easy to implement
- No external dependencies
- Good enough for testing

### For Production: **Solution 4 (PostgreSQL)**
- Industry standard
- Scalable
- Reliable

---

## 🚀 QUICK FIX (File-Based Storage)

I can implement file-based storage right now. This will:
- ✅ Persist users between server restarts
- ✅ No external dependencies
- ✅ Works immediately
- ✅ Easy to upgrade to PostgreSQL later

**Want me to implement this?**

---

## 📝 WHY MOCK DATABASE WAS USED

**For initial development:**
- ✅ Simple to set up
- ✅ No dependencies
- ✅ Fast to prototype
- ✅ Easy to understand

**But not suitable for:**
- ❌ Production use
- ❌ Multiple users
- ❌ Data persistence
- ❌ Server restarts

---

## 💡 TEMPORARY WORKAROUND

**Until we add persistence:**

1. **Keep server running** - Don't restart it
2. **Use same credentials** - test@haunthub.com / password123
3. **Expect to re-register** - After server restarts

---

## ✅ NEXT STEPS

**Choose one:**

1. **I'll implement file-based storage** (5 minutes)
   - Quick fix
   - Works immediately
   - No setup needed

2. **I'll set up SQLite** (15 minutes)
   - Better solution
   - Still simple
   - More reliable

3. **I'll guide you through PostgreSQL** (30 minutes)
   - Production-ready
   - Best long-term solution
   - Requires installation

**Which would you prefer?** 🎃
