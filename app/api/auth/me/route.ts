import { NextRequest, NextResponse } from 'next/server'
import { getSession, updateAdminPassword, updateAdminAvatar } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const session = await getSession(request)
  if (!session) {
    return NextResponse.json({ admin: null }, { status: 401 })
  }
  return NextResponse.json({ admin: session })
}

export async function PUT(request: NextRequest) {
  const session = await getSession(request)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await request.json()
    
    if (data.password) {
      if (typeof session?.email !== 'string') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      await updateAdminPassword(session.email, data.password)
    }
    
    if (data.avatar) {
      await updateAdminAvatar(data.avatar)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
  }
}