import { NextRequest, NextResponse } from 'next/server'
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '@/lib/queries'

export async function GET() {
  try {
    const teachers = await getTeachers()
    return NextResponse.json(teachers)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch teachers' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await createTeacher(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create teacher' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await updateTeacher(id, updateData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update teacher' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await deleteTeacher(id)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete teacher' }, { status: 500 })
  }
}