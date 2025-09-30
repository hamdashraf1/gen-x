/*
import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
})

export const getStripe = () => {
  if (typeof window !== "undefined") {
    const { loadStripe } = require("@stripe/stripe-js")
    return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return null
}
*/

// Coaching plans kept for reference (no env vars)
export const COACHING_PLANS = {
  individual: {
    name: "Individual Coaching",
    price: 29900, // $299 in cents
    currency: "usd",
    description: "Personalized 1:1 coaching sessions",
  },
  corporate: {
    name: "Corporate Training",
    price: 99900, // $999 in cents
    currency: "usd",
    description: "Team development programs",
  },
  premium: {
    name: "Premium Package",
    price: 199900, // $1999 in cents
    currency: "usd",
    description: "Complete leadership transformation",
  },
}

export const stripe = null
export const getStripe = () => null
