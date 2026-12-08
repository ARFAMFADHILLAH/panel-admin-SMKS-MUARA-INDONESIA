import { NextRequest, NextResponse } from 'next/server'
import { getCreativeSpace, createCreativeSpace, updateCreativeSpace, deleteCreativeSpace } from '@/lib/queries'

export async function GET() {
  try {
    const creativeSpace = await getCreativeSpace()
    return NextResponse.json(creativeSpace)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch creative space' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await createCreativeSpace(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create creative space' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await updateCreativeSpace(id, updateData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update creative space' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await deleteCreativeSpace(id)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete creative space' }, { status: 500 })
  }
}