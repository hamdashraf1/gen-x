import { Card, CardContent } from "@/components/ui/card"
import { XCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center">
      <Card className="max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#627F5A] mb-2">Payment Cancelled</h1>
          <p className="text-gray-600 mb-6">Your payment was cancelled. You can try again anytime.</p>
          <Button asChild className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white">
            <Link href="/checkout">Try Again</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
