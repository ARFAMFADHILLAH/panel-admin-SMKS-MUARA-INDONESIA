import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { createToken, setSessionCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()
    
    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password wajib diisi' }, { status: 400 })
    }
    
    const result = await db.execute({
      sql: 'SELECT * FROM admins WHERE email = ?',
      args: [email]
    })
    
    const admin = result.rows[0]
    if (!admin) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 })
    }
    
    const valid = await bcrypt.compare(password, String(admin.password))
    if (!valid) {
      return NextResponse.json({ error: 'Email atau password salah' }, { status: 401 })
    }
    
    const token = await createToken({
      id: admin.id,
      email: admin.email,
      name: admin.name
    })
    
    const response = NextResponse.json({ 
      success: true, 
      admin: { id: admin.id, email: admin.email, name: admin.name }
    })
    
    setSessionCookie(response, token)
    
    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 })
  }
}