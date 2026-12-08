const TURSO_URL = 'https://smksmuaraindonesia-arfamfadhillah.aws-ap-southeast-1.turso.io/v2/pipeline'
const TURSO_TOKEN = 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTY3MDQyNDcsImlkIjoiMDFhMjUzZGUtNWMwMS03ZWMwLWIwOTMtZGJhN2EwNzkwMTE4Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6IjRjYmJlZThlLTE2MWEtNGM1ZS1iNTE5LTMyOGYwNmExZGU1MyJ9.7BgvH_7y2LhTxQpPSLFGyuE5nr91zU0yesDK2l3NAcELWEYq_H5xNntpLdhWQJev7s8dSKy0j0ThmIlRfoKnCg'

const bcrypt = require('bcryptjs')

async function executeBatch(statements) {
  const requests = statements.map(sql => ({ type: 'execute', stmt: { sql } }))
  const res = await fetch(TURSO_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TURSO_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ requests })
  })
  return await res.json()
}

async function run() {
  console.log('Creating admins table...')
  
  await executeBatch([
    `CREATE TABLE IF NOT EXISTS admins (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );`
  ])
  
  console.log('Table created!')
  
  // Hash password
  const password = 'admin123'
  const hash = await bcrypt.hash(password, 10)
  console.log('Password hash:', hash)
  
  // Insert admin
  const adminId = 'admin-' + Date.now()
  const email = 'admin@smksmuaraindonesia.sch.id'
  const name = 'Admin SMKS'
  
  await executeBatch([
    `INSERT OR REPLACE INTO admins (id, email, password, name, created_at) VALUES ('${adminId}', '${email}', '${hash}', '${name}', datetime('now'));`
  ])
  
  console.log('Admin seeded!')
  console.log('Login:', email)
  console.log('Password:', password)
}

run().catch(console.error)