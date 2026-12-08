import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { SignJWT, jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'your-super-secret-key-change-in-production')
const COOKIE_NAME = 'admin-session'

export async function createToken(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload
  } catch {
    return null
  }
}

export function setSessionCookie(response: Response, token: string) {
  response.headers.set('Set-Cookie', `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`)
}

export function clearSessionCookie(response: Response) {
  response.headers.set('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`)
}

export async function getSession(request: Request) {
  const cookie = request.headers.get('cookie') || ''
  const token = cookie.split('; ').find(c => c.startsWith(`${COOKIE_NAME}=`))?.split('=')[1]
  if (!token) return null
  return await verifyToken(token)
}

// Update admin password in Turso
export async function updateAdminPassword(email: string, newPassword: string) {
  const hash = await bcrypt.hash(newPassword, 10)
  await db.execute({
    sql: 'UPDATE admins SET password = ? WHERE email = ?',
    args: [hash, email]
  })
  return { success: true }
}

// Update admin avatar in Turso (school_profiles)
export async function updateAdminAvatar(avatarBase64: string) {
  const profile = await db.execute('SELECT * FROM school_profiles LIMIT 1')
  if (profile.rows.length > 0) {
    await db.execute({
      sql: 'UPDATE school_profiles SET principal_photo = ?, updated_at = datetime(\'now\') WHERE id = ?',
      args: [avatarBase64, profile.rows[0].id]
    })
  }
  return { success: true }
}