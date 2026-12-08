import { db } from './db'

export async function initTursoTables() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS school_profiles (
      id TEXT PRIMARY KEY,
      school_name TEXT NOT NULL,
      tagline TEXT,
      accreditation TEXT,
      address TEXT,
      phone TEXT,
      email TEXT,
      total_students INTEGER,
      total_teachers INTEGER,
      total_classrooms INTEGER,
      total_laboratories INTEGER,
      principal_name TEXT,
      principal_greeting TEXT,
      principal_message TEXT,
      principal_photo TEXT,
      created_at TEXT,
      updated_at TEXT
    );
  `)
  await db.execute(`
    CREATE TABLE IF NOT EXISTS teachers_staff (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      photo TEXT,
      order_index INTEGER
    );
  `)
  await db.execute(`
    CREATE TABLE IF NOT EXISTS posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT,
      content TEXT,
      image TEXT,
      is_featured BOOLEAN,
      published_at TEXT
    );
  `)
  console.log('Turso tables initialized successfully.')
}
