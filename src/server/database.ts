import sqlite3 from 'sqlite3';
import path from 'path';

const db = new sqlite3.Database(path.join(__dirname, '../../cat-feeder.db'));

// Helper to promisify db.run
const dbRun = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

// Helper to promisify db.get
const dbGet = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

// Helper to promisify db.all
const dbAll = (sql: string, params: any[] = []): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// Initialize database schema
const initDb = async () => {
  await dbRun(`
    CREATE TABLE IF NOT EXISTS feed_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS visitor_count (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      count INTEGER DEFAULT 0
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS cat_mood (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      mood TEXT DEFAULT 'hungry',
      last_fed DATETIME
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS guestbook (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await dbRun(`INSERT OR IGNORE INTO visitor_count (id, count) VALUES (1, 0)`);
  await dbRun(`INSERT OR IGNORE INTO cat_mood (id, mood, last_fed) VALUES (1, 'hungry', CURRENT_TIMESTAMP)`);
};

// Call init on module load
initDb().catch(err => console.error('Database initialization error:', err));

export interface FeedLog {
  id: number;
  timestamp: string;
}

export interface GuestbookEntry {
  id: number;
  name: string;
  message: string;
  timestamp: string;
}

export const feedCat = async (): Promise<number> => {
  const result = await dbRun('INSERT INTO feed_log DEFAULT VALUES');

  // Update cat mood
  await dbRun('UPDATE cat_mood SET mood = ?, last_fed = CURRENT_TIMESTAMP WHERE id = 1', ['happy']);

  return result.lastID;
};

export const getFeedCount = async (): Promise<number> => {
  const result = await dbGet('SELECT COUNT(*) as count FROM feed_log') as { count: number };
  return result.count;
};

export const incrementVisitorCount = async (): Promise<number> => {
  await dbRun('UPDATE visitor_count SET count = count + 1 WHERE id = 1');

  const result = await dbGet('SELECT count FROM visitor_count WHERE id = 1') as { count: number };
  return result.count;
};

export const getVisitorCount = async (): Promise<number> => {
  const result = await dbGet('SELECT count FROM visitor_count WHERE id = 1') as { count: number };
  return result.count;
};

export const getCatMood = async (): Promise<string> => {
  const result = await dbGet('SELECT mood, last_fed FROM cat_mood WHERE id = 1') as { mood: string; last_fed: string };

  // Check if cat should be hungry again (after 5 minutes)
  const lastFed = new Date(result.last_fed);
  const now = new Date();
  const minutesSinceFed = (now.getTime() - lastFed.getTime()) / 1000 / 60;

  if (minutesSinceFed > 5 && result.mood === 'happy') {
    await dbRun('UPDATE cat_mood SET mood = ? WHERE id = 1', ['hungry']);
    return 'hungry';
  }

  return result.mood;
};

export const addGuestbookEntry = async (name: string, message: string): Promise<number> => {
  const result = await dbRun('INSERT INTO guestbook (name, message) VALUES (?, ?)', [name, message]);
  return result.lastID;
};

export const getGuestbookEntries = async (): Promise<GuestbookEntry[]> => {
  const entries = await dbAll('SELECT * FROM guestbook ORDER BY timestamp DESC LIMIT 50') as GuestbookEntry[];
  return entries;
};

export default db;
