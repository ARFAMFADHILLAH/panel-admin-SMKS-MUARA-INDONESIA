import { db } from './db'

// Helper function to execute queries
async function query(sql: string, args: any[] = []) {
  return await db.execute({ sql, args })
}

// SCHOOL_PROFILES
export async function getSchoolProfile() {
  const result = await query('SELECT * FROM school_profiles LIMIT 1')
  return result.rows[0] || null
}

export async function updateSchoolProfile(data: any) {
  const profile = await getSchoolProfile()
  if (!profile) {
    const columns = Object.keys(data)
    const values = Object.values(data)
    const placeholders = columns.map(() => '?').join(', ')
    await query(
      `INSERT INTO school_profiles (${columns.join(', ')}) VALUES (${placeholders})`,
      values
    )
    return { id: values[0] }
  }
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), profile.id]
  await query(
    `UPDATE school_profiles SET ${sets}, updated_at = datetime('now') WHERE id = ?`,
    values
  )
  return { id: profile.id }
}

// TEACHERS_STAFF
export async function getTeachers() {
  const result = await query('SELECT * FROM teachers_staff ORDER BY order_index ASC')
  return result.rows
}

export async function createTeacher(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO teachers_staff (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateTeacher(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE teachers_staff SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteTeacher(id: string) {
  await query('DELETE FROM teachers_staff WHERE id = ?', [id])
  return { id }
}

// FACILITIES
export async function getFacilities() {
  const result = await query('SELECT * FROM facilities ORDER BY order_index ASC')
  return result.rows
}

export async function createFacility(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO facilities (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateFacility(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE facilities SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteFacility(id: string) {
  await query('DELETE FROM facilities WHERE id = ?', [id])
  return { id }
}

// POSTS
export async function getPosts() {
  const result = await query('SELECT * FROM posts ORDER BY published_at DESC')
  return result.rows
}

export async function createPost(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO posts (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updatePost(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE posts SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deletePost(id: string) {
  await query('DELETE FROM posts WHERE id = ?', [id])
  return { id }
}

// GALLERIES (with base64)
export async function getGalleries() {
  const result = await query('SELECT * FROM galleries ORDER BY order_index ASC')
  return result.rows
}

export async function createGallery(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO galleries (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateGallery(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE galleries SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteGallery(id: string) {
  await query('DELETE FROM galleries WHERE id = ?', [id])
  return { id }
}

// DOCUMENTS (with base64)
export async function getDocuments() {
  const result = await query('SELECT * FROM documents ORDER BY created_at DESC')
  return result.rows
}

export async function createDocument(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO documents (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateDocument(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE documents SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteDocument(id: string) {
  await query('DELETE FROM documents WHERE id = ?', [id])
  return { id }
}

// EXTRACURRICULARS
export async function getExtracurriculars() {
  const result = await query('SELECT * FROM extracurriculars ORDER BY order_index ASC')
  return result.rows
}

export async function createExtracurricular(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO extracurriculars (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateExtracurricular(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE extracurriculars SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteExtracurricular(id: string) {
  await query('DELETE FROM extracurriculars WHERE id = ?', [id])
  return { id }
}

// ACHIEVEMENTS
export async function getAchievements() {
  const result = await query('SELECT * FROM achievements ORDER BY created_at DESC')
  return result.rows
}

export async function createAchievement(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO achievements (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateAchievement(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE achievements SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteAchievement(id: string) {
  await query('DELETE FROM achievements WHERE id = ?', [id])
  return { id }
}

// AGENDAS
export async function getAgendas() {
  const result = await query('SELECT * FROM agendas ORDER BY order_index ASC')
  return result.rows
}

export async function createAgenda(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO agendas (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateAgenda(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE agendas SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteAgenda(id: string) {
  await query('DELETE FROM agendas WHERE id = ?', [id])
  return { id }
}

// CREATIVE_SPACE
export async function getCreativeSpace() {
  const result = await query('SELECT * FROM creative_space ORDER BY created_at DESC')
  return result.rows
}

export async function createCreativeSpace(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO creative_space (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateCreativeSpace(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE creative_space SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteCreativeSpace(id: string) {
  await query('DELETE FROM creative_space WHERE id = ?', [id])
  return { id }
}

// TESTIMONIALS
export async function getTestimonials() {
  const result = await query('SELECT * FROM testimonials ORDER BY created_at DESC')
  return result.rows
}

export async function createTestimonial(data: any) {
  const columns = Object.keys(data)
  const values = Object.values(data)
  const placeholders = columns.map(() => '?').join(', ')
  await query(
    `INSERT INTO testimonials (${columns.join(', ')}) VALUES (${placeholders})`,
    values
  )
  return { id: data.id }
}

export async function updateTestimonial(id: string, data: any) {
  const sets = Object.keys(data).map(k => `${k} = ?`).join(', ')
  const values = [...Object.values(data), id]
  await query(
    `UPDATE testimonials SET ${sets} WHERE id = ?`,
    values
  )
  return { id }
}

export async function deleteTestimonial(id: string) {
  await query('DELETE FROM testimonials WHERE id = ?', [id])
  return { id }
}

// STATS
export async function getStats() {
  const [profiles, teachers, facilities, posts, docs] = await Promise.all([
    query('SELECT COUNT(*) as count FROM school_profiles'),
    query('SELECT COUNT(*) as count FROM teachers_staff'),
    query('SELECT COUNT(*) as count FROM facilities'),
    query('SELECT COUNT(*) as count FROM posts'),
    query('SELECT COUNT(*) as count FROM documents'),
  ])
  return {
    profiles: profiles.rows[0]?.count || 0,
    teachers: teachers.rows[0]?.count || 0,
    facilities: facilities.rows[0]?.count || 0,
    posts: posts.rows[0]?.count || 0,
    docs: docs.rows[0]?.count || 0,
  }
}