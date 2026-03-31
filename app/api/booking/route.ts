import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, address, service, weight, slot, note } = body

    if (!name || !phone || !address || !service || !slot) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('freshDrop')
    const collection = db.collection('bookings')

    const booking = {
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      service,
      weight: weight || 'Not specified',
      slot,
      note: note?.trim() || '',
      status: 'pending',
      createdAt: new Date(),
    }

    const result = await collection.insertOne(booking)

    return NextResponse.json({
      success: true,
      id: result.insertedId,
      message: 'Booking confirmed!',
    })
  } catch (err) {
    console.error('Booking error:', err)
    return NextResponse.json({ error: 'Server error. Please try again.' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('freshDrop')
    const bookings = await db
      .collection('bookings')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ bookings })
  } catch (err) {
    console.error('Fetch error:', err)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = await req.json()
    const { ObjectId } = await import('mongodb')

    const client = await clientPromise
    const db = client.db('freshDrop')

    await db.collection('bookings').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } }
    )

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Update error:', err)
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}
