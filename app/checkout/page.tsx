"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

const COACHING_PLANS = {
  starter: {
    name: "Starter Plan",
    price: 99900, // $999
    description: "Perfect for emerging leaders looking to develop foundational skills",
    features: [
      "4 one-on-one coaching sessions per month",
      "Email support between sessions",
      "Access to leadership resources library",
      "Monthly progress assessments",
    ],
  },
  professional: {
    name: "Professional Plan",
    price: 199900, // $1,999
    description: "Ideal for mid-level leaders ready to accelerate their growth",
    features: [
      "8 one-on-one coaching sessions per month",
      "Priority email and phone support",
      "Full access to all resources and tools",
      "Bi-weekly progress assessments",
      "Customized leadership development plan",
      "Access to exclusive workshops",
    ],
  },
  executive: {
    name: "Executive Plan",
    price: 399900, // $3,999
    description: "Comprehensive support for senior leaders and executives",
    features: [
      "Unlimited coaching sessions",
      "24/7 priority support",
      "Complete resource library access",
      "Weekly progress reviews",
      "Personalized strategic planning",
      "Exclusive executive workshops",
      "Team coaching sessions included",
      "Annual leadership retreat access",
    ],
  },
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold text-[#2C5F4F] mb-4">Choose Your Coaching Plan</h1>
          <p className="text-xl text-gray-600">Transform your leadership with our proven methodologies</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {Object.entries(COACHING_PLANS).map(([key, plan]) => (
            <Card key={key} className="border-2 border-[#C8A245]/20 hover:border-[#C8A245] transition-all">
              <CardHeader>
                <CardTitle className="text-[#2C5F4F] text-2xl">{plan.name}</CardTitle>
                <div className="text-3xl font-bold text-[#C8A245]">
                  ${(plan.price / 100).toLocaleString()}
                  <span className="text-base font-normal text-gray-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-[#C8A245] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact">
                  <Button className="w-full bg-[#C8A245] hover:bg-[#B8923F] text-white">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Not sure which plan is right for you?</p>
          <Link href="/contact">
            <Button
              variant="outline"
              className="border-[#C8A245] text-[#C8A245] hover:bg-[#C8A245] hover:text-white bg-transparent"
            >
              Schedule a Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
