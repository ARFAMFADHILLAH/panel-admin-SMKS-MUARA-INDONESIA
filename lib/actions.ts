import { db } from './db'

export async function getSchoolProfile() {
  const result = await db.execute('SELECT * FROM school_profiles LIMIT 1')
  return result.rows[0] || null
}

export async function updateSchoolProfile(data: any) {
  // Simple update example
  const profile = await getSchoolProfile()
  if (!profile) {
    await db.execute({
      sql: `INSERT INTO school_profiles (school_name, tagline, address, phone, email, total_students, total_teachers) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [data.school_name, data.tagline, data.address, data.phone, data.email, data.total_students, data.total_teachers]
    })
  } else {
    await db.execute({
      sql: `UPDATE school_profiles SET school_name = ?, tagline = ?, address = ?, phone = ?, email = ?, total_students = ?, total_teachers = ?, updated_at = datetime('now') WHERE id = ?`,
      args: [data.school_name, data.tagline, data.address, data.phone, data.email, data.total_students, data.total_teachers, profile.id]
    })
  }
}
