import { db } from './db'

export { db }

type QueryResult<T> = { data: T | null; count: number; error: null }

class QueryBuilder {
  table: string
  constructor(table: string) {
    this.table = table
  }
  select(columns = '*', options?: any): { 
    count: number
    eq: (col: string, val: any) => this
    order: (col: string, opts?: any) => this
    single: () => Promise<QueryResult<any>>
    then: <T>(resolve: (value: QueryResult<T>) => void) => Promise<void>
  } {
    const self = this
    return {
      count: 0,
      eq(col: string, val: any) { return self },
      order(col: string, opts?: any) { return self },
      async single() {
        const res = await db.execute(`SELECT * FROM ${this.table} LIMIT 1`)
        return { data: res.rows[0] || null, count: 0, error: null }
      },
      async then<T>(resolve: (value: QueryResult<T>) => void) {
        const res = await db.execute(`SELECT ${columns === '*' ? '*' : columns} FROM ${this.table}`)
        resolve({ data: res.rows as T, count: res.rows.length, error: null })
      }
    }
  }
  insert(values: any) {
    return {
      select: () => ({
        single: async () => {
          const keys = Object.keys(values)
          const vals = Object.values(values)
          const placeholders = keys.map(() => '?').join(', ')
          await db.execute({
            sql: `INSERT INTO ${this.table} (${keys.join(', ')}) VALUES (${placeholders})`,
            args: vals as any
          })
          return { data: values, error: null }
        }
      }),
      then: async (resolve: any) => {
        const keys = Object.keys(values)
        const vals = Object.values(values)
        const placeholders = keys.map(() => '?').join(', ')
        await db.execute({
          sql: `INSERT INTO ${this.table} (${keys.join(', ')}) VALUES (${placeholders})`,
          args: vals as any
        })
        resolve({ data: values, error: null })
      }
    }
  }
  update(values: any) {
    return {
      eq: async (col: string, val: any) => {
        const sets = Object.keys(values).map(k => `${k} = ?`).join(', ')
        const vals = [...Object.values(values), val]
        await db.execute({
          sql: `UPDATE ${this.table} SET ${sets} WHERE ${col} = ?`,
          args: vals as any
        })
        return { error: null }
      }
    }
  }
  delete() {
    return {
      eq: async (col: string, val: any) => {
        await db.execute({
          sql: `DELETE FROM ${this.table} WHERE ${col} = ?`,
          args: [val]
        })
        return { error: null }
      }
    }
  }
}

const MOCK_USER = { 
  email: 'admin@smksmuaraindonesia.sch.id', 
  user_metadata: { avatar_url: '/logo/logo-smks-muara-indonesia.jpeg' } 
}

export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: MOCK_USER }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      if (email && password) {
        return { data: { user: MOCK_USER }, error: null }
      }
      return { data: { user: null }, error: { message: 'Invalid credentials' } }
    },
    signUp: async ({ email, password }: { email: string; password: string }) => {
      if (email && password) {
        return { data: { user: MOCK_USER }, error: null }
      }
      return { data: { user: null }, error: { message: 'Invalid credentials' } }
    },
    updateUser: async () => ({ error: null })
  },
  from: (table: string) => new QueryBuilder(table),
  storage: {
    from: (bucket: string) => ({
      upload: async (path: string, file: any, options?: any) => ({ data: { path }, error: null }),
      getPublicUrl: (path: string) => ({ data: { publicUrl: path } })
    })
  }
}