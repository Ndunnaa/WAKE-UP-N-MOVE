import { NextResponse } from "next/server"

type Booking = {
  id: number
  status: string
  createdAt: string
  [key: string]: any
}

const bookings: Booking[] = []

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const booking = {
      id: bookings.length + 1,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    bookings.push(booking)

    // In a real app, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Notify trainer
    // 4. Process payment

    return NextResponse.json(
      {
        success: true,
        booking,
        message: "Booking request submitted successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process booking",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json(bookings)
}
