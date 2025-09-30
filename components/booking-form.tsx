"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle } from "lucide-react"

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  serviceType: z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Please select a date"),
  message: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitted(true)
      } else {
        setError(result.error || "Failed to submit booking")
      }
    } catch (error) {
      console.error("Booking error:", error)
      setError("Failed to submit booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold text-[#627F5A] mb-2">Booking Request Submitted Successfully!</h3>
          <p className="text-gray-600">We'll contact you within 24 hours to confirm your appointment.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-[#627F5A]">Book Your Consultation</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input {...register("name")} placeholder="John Doe" className="w-full" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input type="email" {...register("email")} placeholder="john@example.com" className="w-full" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <Label htmlFor="serviceType">Service Type</Label>
            <Select onValueChange={(value) => setValue("serviceType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="individual-coaching">Individual Coaching</SelectItem>
                <SelectItem value="corporate-training">Corporate Training</SelectItem>
                <SelectItem value="leadership-development">Leadership Development</SelectItem>
                <SelectItem value="business-consulting">Business Consulting</SelectItem>
              </SelectContent>
            </Select>
            {errors.serviceType && <p className="text-red-500 text-sm mt-1">{errors.serviceType.message}</p>}
          </div>

          <div>
            <Label htmlFor="preferredDate">Preferred Date</Label>
            <Input type="datetime-local" {...register("preferredDate")} className="w-full" />
            {errors.preferredDate && <p className="text-red-500 text-sm mt-1">{errors.preferredDate.message}</p>}
          </div>

          <div>
            <Label htmlFor="message">Additional Message (Optional)</Label>
            <Textarea {...register("message")} placeholder="Tell us more about your needs..." className="w-full" />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#C8A245] hover:bg-[#C8A245]/90 text-white"
          >
            {isSubmitting ? "Submitting..." : "Book Consultation"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
