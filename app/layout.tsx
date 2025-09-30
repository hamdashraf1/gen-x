import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import { Providers } from "./providers"
import { Analytics } from "@/components/analytics"
import { Navigation } from "@/components/navigation"
import { Suspense } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "GenX Leadership Academy - Lead with Vision, Influence with Integrity",
  description:
    "Transform your leadership through science + soul coaching. Executive coaching, corporate training, and leadership development for legacy-level impact.",
  keywords:
    "leadership coaching, executive coaching, corporate training, leadership development, GenX Leadership Academy",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        <Analytics />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>
          <Providers>
            <Navigation />
            <div className="pt-20">{children}</div>
          </Providers>
        </Suspense>
      </body>
    </html>
  )
}
