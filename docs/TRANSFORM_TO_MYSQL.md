# Panduan Transformasi dari Supabase (PostgreSQL) ke MySQL

Dokumen ini berisi panduan teknis langkah demi langkah untuk memindahkan backend database website SMKS Muara Indonesia Jakarta dari Supabase (PostgreSQL) ke MySQL (misalnya untuk hosting cPanel / VPS).

---

## 1. Konversi Skema Database (PostgreSQL ke MySQL)

Sesuaikan tipe data SQL saat membuat tabel di MySQL (phpMyAdmin / MySQL CLI):

| PostgreSQL | MySQL |
| :--- | :--- |
| `uuid default uuid_generate_v4() primary key` | `INT AUTO_INCREMENT PRIMARY KEY` (atau `CHAR(36)` jika tetap pakai UUID) |
| `timestamp with time zone default timezone('utc'::text, now())` | `DATETIME DEFAULT CURRENT_TIMESTAMP` |
| `boolean default false` | `TINYINT(1) DEFAULT 0` |
| `TEXT` | `TEXT` atau `LONGTEXT` |

### Contoh Skema MySQL:
```sql
CREATE DATABASE IF NOT EXISTS db_smk_muara;
USE db_smk_muara;

CREATE TABLE school_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE teachers_staff (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    photo TEXT,
    order_index INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE facilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image TEXT,
    capacity VARCHAR(100),
    order_index INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE extracurriculars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    schedule VARCHAR(255),
    icon_name VARCHAR(100),
    image TEXT,
    order_index INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    year VARCHAR(10) NOT NULL,
    description TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE creative_space (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    description TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    image TEXT,
    is_featured TINYINT(1) DEFAULT 0,
    published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE galleries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    image_url TEXT NOT NULL,
    order_index INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    file_size VARCHAR(50),
    file_url TEXT NOT NULL,
    download_count INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 2. Install Library MySQL di Next.js
Hentikan penggunaan `@supabase/supabase-js` untuk database query (atau tetap gunakan untuk Auth jika diinginkan, namun disarankan migrasi penuh ke MySQL/JWT standar).

```bash
npm install mysql2
```

---

## 3. Buat Koneksi MySQL (`lib/db.ts`)
```typescript
import mysql from 'mysql2/promise';

export const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_smk_muara',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

---

## 4. Ganti Query di API / Server Components
Ubah cara pemanggilan data dari Supabase ke MySQL Pool:

### Contoh Sebelumnya (Supabase):
```typescript
const { data, error } = await supabase.from('teachers_staff').select('*');
```

### Menjadi (MySQL):
```typescript
const [rows] = await db.execute('SELECT * FROM teachers_staff ORDER BY order_index ASC');
```

---

## 5. Konfigurasi `.env.local` untuk MySQL
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=db_smk_muara
DB_PORT=3306
```
