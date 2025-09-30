"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { User, LogOut } from "lucide-react"

export function AuthButtons() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <Button disabled>Loading...</Button>
  }

  if (session) {
    return (
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          className="border-[#C8A245] text-[#C8A245] hover:bg-[#C8A245] hover:text-white bg-transparent"
          asChild
        >
          <a href="/dashboard">
            <User className="h-4 w-4 mr-2" />
            Dashboard
          </a>
        </Button>
        <Button variant="ghost" onClick={() => signOut()} className="text-gray-600 hover:text-[#C8A245]">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-4">
      <Button
        variant="outline"
        onClick={() => signIn("google")}
        className="border-[#C8A245] text-[#C8A245] hover:bg-[#C8A245] hover:text-white bg-transparent"
      >
        Sign In with Google
      </Button>
    </div>
  )
}
