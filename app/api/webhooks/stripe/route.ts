/*
import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { supabaseAdmin } from "@/lib/supabase"
import type Stripe from "stripe"

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get("stripe-signature")!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (error) {
    console.error("Webhook signature verification failed:", error)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    // Save payment to database
    await supabaseAdmin.from("payments").insert({
      user_id: session.metadata?.userId,
      stripe_session_id: session.id,
      amount: session.amount_total,
      currency: session.currency,
      status: "completed",
    })

    // Send confirmation email here if needed
  }

  return NextResponse.json({ received: true })
}
*/

import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json({ error: "Stripe integration disabled" }, { status: 503 })
}
