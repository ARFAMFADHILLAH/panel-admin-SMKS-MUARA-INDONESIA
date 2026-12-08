import { createClient } from '@libsql/client'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!
})

async function run() {
  const result = await db.execute('SELECT name FROM sqlite_master WHERE type="table"')
  console.log('Tables:', JSON.stringify(result.rows, null, 2))
}

run().catch(console.error)
