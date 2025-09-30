import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookingForm } from "@/components/booking-form"
import { AlertCircle } from "lucide-react"

export default async function Dashboard() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/api/auth/signin")
  }

  // Check if Supabase is configured
  if (!isSupabaseConfigured() || !supabase) {
    return (
      <div className="min-h-screen bg-brand-off-white py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 text-center">
              <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-brand-green mb-2">Database Not Configured</h1>
              <p className="text-gray-600">
                Please configure your Supabase environment variables to use the booking system.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Get user data
  const { data: user } = await supabase.from("users").select("*").eq("email", session.user?.email).single()

  // Get user bookings
  const { data: bookings } = user
    ? await supabase.from("bookings").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
    : { data: [] }

  return (
    <div className="min-h-screen bg-brand-off-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-serif text-5xl font-bold text-brand-green mb-2">
            Welcome, {user?.full_name || session.user?.name}
          </h1>
          <p className="text-gray-600">Manage your coaching journey</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-green mb-4">Book a Session</h2>
            <BookingForm />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-brand-green mb-4">Your Bookings</h2>
            <div className="space-y-4">
              {bookings?.length ? (
                bookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{booking.service_type}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">Date: {new Date(booking.preferred_date).toLocaleDateString()}</p>
                      <p className="text-gray-600">Status: {booking.status}</p>
                      {booking.message && <p className="text-gray-600 mt-2">Message: {booking.message}</p>}
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-gray-600">No bookings yet. Book your first session!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
