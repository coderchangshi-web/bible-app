import * as SQLite from 'expo-sqlite'

export const db = SQLite.openDatabaseSync('bible.db')

export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS verses (
      id INTEGER PRIMARY KEY,
      book_id INTEGER,
      book_name TEXT,
      chapter_number INTEGER,
      verse_number INTEGER,
      content TEXT
    );

    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      verse_id INTEGER,
      content TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      verse_id INTEGER UNIQUE,
      created_at TEXT
    );
  `)

  console.log("数据库初始化完成")
}

export function isBibleEmpty(): boolean {
  const result = db.getFirstSync(
    `SELECT COUNT(*) as count FROM verses`
  ) as any

  return result.count === 0
}