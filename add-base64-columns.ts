const TURSO_URL = 'https://smksmuaraindonesia-arfamfadhillah.aws-ap-southeast-1.turso.io/v2/pipeline'
const TURSO_TOKEN = 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTY3MDQyNDcsImlkIjoiMDFhMjUzZGUtNWMwMS03ZWMwLWIwOTMtZGJhN2EwNzkwMTE4Iiwia2lkIjoicFMwTk80Y1p3Sm5CYW02Ykl2QTlzNkh5VUx0TW0xQVlxY0M5TU5yTHktYyIsInJpZCI6IjRjYmJlZThlLTE2MWEtNGM1ZS1iNTE5LTMyOGYwNmExZGU1MyJ9.7BgvH_7y2LhTxQpPSLFGyuE5nr91zU0yesDK2l3NAcELWEYq_H5xNntpLdhWQJev7s8dSKy0j0ThmIlRfoKnCg'

async function executeBatch(statements: string[]) {
  const requests = statements.map(sql => ({ type: 'execute', stmt: { sql } }))
  const res = await fetch(TURSO_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TURSO_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ requests })
  })
  const data = await res.json()
  return data
}

async function run() {
  console.log('Adding base64 columns to Turso tables...')
  
  await executeBatch([
    `ALTER TABLE galleries ADD COLUMN IF NOT EXISTS image_base64 TEXT;`,
    `ALTER TABLE documents ADD COLUMN IF NOT EXISTS file_base64 TEXT;`,
    `ALTER TABLE documents ADD COLUMN IF NOT EXISTS file_name TEXT;`,
    `ALTER TABLE documents ADD COLUMN IF NOT EXISTS file_type TEXT;`,
  ])
  
  console.log('Base64 columns added!')
}

run().catch(console.error)