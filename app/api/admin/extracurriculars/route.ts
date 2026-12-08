import { NextRequest, NextResponse } from 'next/server'
import { getExtracurriculars, createExtracurricular, updateExtracurricular, deleteExtracurricular } from '@/lib/queries'

export async function GET() {
  try {
    const extracurriculars = await getExtracurriculars()
    return NextResponse.json(extracurriculars)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch extracurriculars' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await createExtracurricular(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create extracurricular' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await updateExtracurricular(id, updateData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update extracurricular' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await deleteExtracurricular(id)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete extracurricular' }, { status: 500 })
  }
}