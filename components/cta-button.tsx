"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import Link from "next/link"

export function CTAButton() {
  return (
    <Button
      asChild
      className="bg-[#C8A245] hover:bg-[#B89235] text-white font-semibold shadow-md hover:shadow-lg transition-all"
    >
      <Link href="#contact">
        <Calendar className="h-4 w-4 mr-2" />
        Book Consultation
      </Link>
    </Button>
  )
}
