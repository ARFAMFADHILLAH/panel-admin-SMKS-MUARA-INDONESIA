import { NextRequest, NextResponse } from 'next/server'
import { getAgendas, createAgenda, updateAgenda, deleteAgenda } from '@/lib/queries'

export async function GET() {
  try {
    const agendas = await getAgendas()
    return NextResponse.json(agendas)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch agendas' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await createAgenda(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create agenda' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await updateAgenda(id, updateData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update agenda' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await deleteAgenda(id)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete agenda' }, { status: 500 })
  }
}