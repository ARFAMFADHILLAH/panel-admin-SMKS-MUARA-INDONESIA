import { NextRequest, NextResponse } from 'next/server'
import { getSchoolProfile, updateSchoolProfile } from '@/lib/queries'

export async function GET() {
  try {
    const profile = await getSchoolProfile()
    return NextResponse.json(profile)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await updateSchoolProfile(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}