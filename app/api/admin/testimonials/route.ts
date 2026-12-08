import { NextRequest, NextResponse } from 'next/server'
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '@/lib/queries'

export async function GET() {
  try {
    const testimonials = await getTestimonials()
    return NextResponse.json(testimonials)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const result = await createTestimonial(data)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create testimonial' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await updateTestimonial(id, updateData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update testimonial' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    const result = await deleteTestimonial(id)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete testimonial' }, { status: 500 })
  }
}