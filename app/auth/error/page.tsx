"use client"

import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"
import Link from "next/link"

export default function AuthError() {
  const searchParams = useSearchParams()
  const error = searchParams.get("error")

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center">
      <Card className="max-w-md mx-auto">
        <CardHeader className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <CardTitle className="text-[#627F5A]">Authentication Error</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            {error === "Configuration" && "There is a problem with the server configuration."}
            {error === "AccessDenied" && "Access was denied. Please try again."}
            {error === "Verification" && "The verification token has expired or has already been used."}
            {!error && "An error occurred during authentication."}
          </p>
          <Button asChild className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white">
            <Link href="/">Return Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
