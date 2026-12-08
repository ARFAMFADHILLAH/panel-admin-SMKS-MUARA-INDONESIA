import { createClient } from '@libsql/client'

const db = createClient({
  url: 'libsql://smksmuaraindonesia-arfamfadhillah.aws-ap-southeast-1.turso.io',
  authToken: 'eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJ3eERxYV9LLUVmR1dkTmFsd0pFYl9BIiwib3JnX2lkIjoxMDAwMjY2NzAyfQ.Ip8T7Uw-8NJt08Gx0wib_DGKqWYCkjRMmOn2GHbD3k1Q33hDMmbjwW5jNNn0pBu327PKY79ixVRVLN_yhXl9BA'
})

async function main() {
  const result = await db.execute('SELECT 1 as test')
  console.log('Result:', JSON.stringify(result.rows))
}

main().catch(console.error)
