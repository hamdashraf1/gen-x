import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
import { sendBookingConfirmation } from "@/lib/brevo"
import { z } from "zod"

const bookingSchema = z.object({
  serviceType: z.string().min(1),
  preferredDate: z.string(),
  message: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!isSupabaseConfigured() || !supabase) {
      return NextResponse.json({ error: "Database not configured" }, { status: 503 })
    }

    const body = await req.json()
    const validatedData = bookingSchema.parse(body)

    // Get user details from our database
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("email", session.user.email)
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Create booking
    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        user_id: user.id,
        service_type: validatedData.serviceType,
        preferred_date: validatedData.preferredDate,
        message: validatedData.message,
      })
      .select()
      .single()

    if (error) {
      console.error("Booking error:", error)
      return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
    }

    // Send confirmation email (optional - only if Brevo is configured)
    try {
      await sendBookingConfirmation(session.user.email, {
        name: user.full_name,
        serviceType: validatedData.serviceType,
        preferredDate: validatedData.preferredDate,
        message: validatedData.message,
      })
    } catch (emailError) {
      console.error("Email error:", emailError)
      // Don't fail the booking if email fails
    }

    return NextResponse.json({ success: true, booking })
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
