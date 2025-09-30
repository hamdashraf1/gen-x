"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ChevronRight, Star, Target, Users, Zap, Brain, Heart, Eye, Shield, Lightbulb, Rocket } from "lucide-react"

export default function CoachingPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [wheelRotation, setWheelRotation] = useState(0)

  const steps = [
    { title: "Apply, pay, book", icon: <Target className="w-6 h-6" /> },
    { title: "You have the first coaching experience", icon: <Users className="w-6 h-6" /> },
    { title: "On your first call, this isn't a fluffy 'chat.'", icon: <Zap className="w-6 h-6" /> },
    {
      title:
        "You've a follow up call the week after, we reach a joint decision of whether you're a fit for our leadership development programs",
      icon: <ChevronRight className="w-6 h-6" />,
    },
  ]

  const wheelNodes = [
    {
      label: "Vision",
      icon: <Eye className="w-4 h-4" />,
      angle: 0,
      description:
        "Your North Star. Align your values, strengths, and strategy into a single, compelling direction that moves people into action.",
    },
    {
      label: "Resilient",
      icon: <Shield className="w-4 h-4" />,
      angle: 60,
      description:
        "Lead through chaos with agility, adaptability, and confidence—turning obstacles into fuel for progress.",
    },
    {
      label: "Profound",
      icon: <Brain className="w-4 h-4" />,
      angle: 120,
      description: "Build authentic, win-win relationships that become your leadership superpower.",
    },
    {
      label: "Radical",
      icon: <Lightbulb className="w-4 h-4" />,
      angle: 180,
      description: "Think beyond the box. Challenge old patterns. Spark innovation that gets noticed.",
    },
    {
      label: "Paramount",
      icon: <Star className="w-4 h-4" />,
      angle: 240,
      description: "Track the metrics that actually move the needle and measure success that matters.",
    },
    {
      label: "Proactive",
      icon: <Rocket className="w-4 h-4" />,
      angle: 300,
      description: "Anticipate, act, and decide with purpose before the competition even sees it coming.",
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F4" }}>
      {/* Section 1 - Hero */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-[#627F5A] leading-tight animate-bounce">
              Animated headline🚀 From Accomplished to Unstoppable
            </h1>

            <h2 className="text-xl lg:text-2xl font-sans text-gray-700 leading-relaxed italic">
              *The 120-Day Executive Transformation Experience for High-Achievers & Expats Who Want to Lead at the Top
              Level*
              <br />
              Get ready to command influence, unlock clarity, and lead at the top level.
            </h2>

            <div className="space-y-4 text-left max-w-2xl mx-auto">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#C8A245]"></div>
                <span className="text-gray-700">✔ Senior executives aiming for the next level</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#C8A245]"></div>
                <span className="text-gray-700">✔ High-potential leaders in transition</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#C8A245]"></div>
                <span className="text-gray-700">✔ Entrepreneurs scaling their influence and reach</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-[#C8A245]"></div>
                <span className="text-gray-700">✔ High-Potential Expat talent</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <Badge variant="outline" className="border-[#C8A245] text-[#C8A245]">
                Employees in Companies of all sizes served
              </Badge>
              <Badge variant="outline" className="border-[#C8A245] text-[#C8A245]">
                Trusted by leaders from 10+ countries
              </Badge>
              <Badge variant="outline" className="border-[#C8A245] text-[#C8A245]">
                Multiple Awards won
              </Badge>
              <Badge variant="outline" className="border-[#C8A245] text-[#C8A245]">
                Featured on TV
              </Badge>
            </div>

            <Button
              className="bg-[#C8A245] hover:bg-[#B8924A] text-white px-8 py-3 rounded-full text-lg"
              onClick={() => window.open("https://www.sarahegy.com/successstory", "_blank")}
            >
              More about Sara
            </Button>
          </div>
        </div>
      </section>

      {/* Section 2 - Why Sara */}
      <section className="py-20" style={{ backgroundColor: "#DCAFA4" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-12">💡 Why Sara?</h2>

          <div className="max-w-3xl mx-auto space-y-8">
            <p className="text-xl text-white leading-relaxed">Because clients say things like this 👇</p>

            <div className="space-y-6">
              <blockquote className="text-lg text-white italic border-l-4 border-white pl-6">
                "She listens deeply and works with passion."
              </blockquote>
              <blockquote className="text-lg text-white italic border-l-4 border-white pl-6">
                "Her positivity is contagious."
              </blockquote>
              <blockquote className="text-lg text-white italic border-l-4 border-white pl-6">
                "She truly believes in her clients, even when they doubt themselves."
              </blockquote>
            </div>

            <p className="text-xl text-white font-semibold">You can't fake that.</p>

            <Button className="bg-white text-[#DCAFA4] hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold">
              Apply for 1:1 Coaching Call NOW
            </Button>

            <p className="text-white/90 text-sm">
              No fluff. No advice. No pretending. Just the tools, insights, and breakthroughs you've been waiting for.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <p className="font-semibold text-red-300">
                ⚠️ Note: Book now — Spots are limited. Sara only takes on a handful of leaders each quarter to ensure
                focus and results.
              </p>
              <p className="text-sm mt-2 font-bold">
                Only 6 executive spots available this quarter — application closes 30.09.2025
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#627F5A" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-white mb-8">
            Answer the following questions to assess if we're aligned, if yes, you'll be directed towards the link to
            book your first call.
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30 text-left">
              <CardContent className="p-6">
                <div className="space-y-4 text-white">
                  <div className="space-y-2">
                    <p className="font-semibold">
                      1. Are you currently in a senior leadership role or aspiring to reach one?
                    </p>
                    <div className="space-y-1 text-sm">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q1" className="text-[#C8A245]" />
                        <span>Yes, I'm in senior leadership</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q1" className="text-[#C8A245]" />
                        <span>Yes, I'm aspiring to senior leadership</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q1" className="text-[#C8A245]" />
                        <span>No, I'm not in leadership</span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold">
                      2. Are you ready to invest time, energy, and resources in your transformation?
                    </p>
                    <div className="space-y-1 text-sm">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q2" className="text-[#C8A245]" />
                        <span>Yes, I'm fully committed</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q2" className="text-[#C8A245]" />
                        <span>Maybe, I need to know more</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q2" className="text-[#C8A245]" />
                        <span>No, I'm looking for quick fixes</span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold">3. Do you feel stuck despite your current success?</p>
                    <div className="space-y-1 text-sm">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q3" className="text-[#C8A245]" />
                        <span>Yes, I know there's more potential to unlock</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q3" className="text-[#C8A245]" />
                        <span>Sometimes, I feel like I'm going in circles</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="q3" className="text-[#C8A245]" />
                        <span>No, I'm completely satisfied</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-[#C8A245] hover:bg-[#B8924A] text-white py-3 rounded-full">
                  Submit Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 3 - How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#627F5A] text-center mb-16">
            Here's how it works (Steps 1–4)
          </h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <Card className="h-full border-2 border-[#C8A245]/20 hover:border-[#C8A245] transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-[#C8A245] rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                        {step.icon}
                      </div>
                      <h3 className="font-semibold text-[#627F5A] mb-2">Step {index + 1}</h3>
                      <p className="text-gray-700 text-sm">{step.title}</p>

                      {index === 2 && (
                        <div className="mt-4 text-left space-y-2 text-sm">
                          <p className="font-semibold">
                            Clients walk away from their first call with Sara saying it feels "life-changing."
                          </p>
                          <p className="font-semibold">You'll get:</p>
                          <ul className="space-y-1">
                            <li>• Clarity on your biggest challenge right now</li>
                            <li>• A new perspective you didn't see before</li>
                            <li>• You walk away with 3 actionable steps until the next week</li>
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ChevronRight className="w-8 h-8 text-[#C8A245]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#DCAFA4" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A245] text-[#C8A245]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  "I came to Sara for career coaching and in just one week I received two job offers—without even
                  applying. What makes her unique is how fiercely and lovingly she stays by your side. She points out
                  the truths that are hard to swallow, but essential to accept. Sara helped me open up, receive, and
                  embrace the magic in my life. She has truly changed me in ways I never expected."
                </p>
                <p className="font-semibold text-[#627F5A]">— Therese Van Alten, Germany</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A245] text-[#C8A245]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  "I came to Sara's coaching feeling like I was sleepwalking through life. With her guidance,I felt
                  truly seen and heard. Her belief in me gave me the courage to unlock my potential. I challenged my
                  limiting beliefs, gained clarity, and discovered that I didn't need fixing—I just needed support.
                  Today, I feel more confident and aligned than ever before."
                </p>
                <p className="font-semibold text-[#627F5A]">— Sara El Safy Researcher, Germany</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A245] text-[#C8A245]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  "At a career crossroads? Sara's coaching helps you clear performance blocks and define what you're
                  truly striving for."
                </p>
                <p className="font-semibold text-[#627F5A]">— Esraa Radian Mid-level Tech, KSA</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A245] text-[#C8A245]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  "I went to Sara when I was losing hope in my career—feeling completely lost and unsure where to start.
                  She understood me right away, made time to listen, and supported me fully. After just two sessions, I
                  already felt a difference. Her words opened up new possibilities I hadn't seen before, and she stayed
                  by my side until I took my first steps. I highly recommend her!"
                </p>
                <p className="font-semibold text-[#627F5A]">— Nouran Hassanien Engineer, Germany</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 5 - Quick Win Diagnostic */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#627F5A] mb-8">
            🎯 "Every ambitious leader has a blind spot. The question is — will you discover it now, or let it quietly
            sabotage your career, your wellbeing, next promotion or business breakthrough?"
          </h2>

          <Card className="max-w-2xl mx-auto border-2 border-[#C8A245]">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif font-bold text-[#627F5A] mb-4">Leadership Edge Diagnostic™</h3>
              <p className="text-gray-700 mb-6">
                Get your personalized report + a tailored 3-step strategy from Sara Hegy.
              </p>

              <div className="space-y-4">
                <Input placeholder="Name" className="border-[#C8A245]/30 focus:border-[#C8A245]" />
                <Input placeholder="Email" type="email" className="border-[#C8A245]/30 focus:border-[#C8A245]" />
                <Button className="w-full bg-[#C8A245] hover:bg-[#B8924A] text-white py-3 rounded-full">
                  Get My Report Now
                </Button>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-left text-sm">
                <p className="font-semibold mb-2">
                  When they submit → redirect to Thank You Page with your 2-min video:
                </p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Congratulate them</li>
                  <li>• Share one universal "blind spot" insight</li>
                  <li>• CTA: "If you want clarity beyond this report, book your 1:1 now."</li>
                </ul>
                <p className="text-xs mt-2 italic">
                  This 2-min video will triple booking rates compared to text-only redirect.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section 6 - Client Results */}
      <section className="py-20" style={{ backgroundColor: "#627F5A" }}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white text-center mb-16">
            Proof that transformation happens fast.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#C8A245] mb-8">First Call Wins</h3>
              <div className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white text-sm leading-relaxed mb-2">
                      "Before meeting Sara, I was shy and avoided talking to strangers. Her discovery session gave me
                      priceless advice and the courage to express myself. I highly recommend her as a coach and mentor."
                    </p>
                    <p className="text-[#C8A245] font-semibold text-sm">
                      — Amr Koura, Software Engineer, Berlin, Germany
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white text-sm leading-relaxed mb-2">
                      "I came to Sara curious and hopeful, but I never expected such a profound breakthrough in just one
                      session. She intuitively grasped my strengths, listened deeply, and through an astonishing
                      exercise connected me to a life experience that had shaped me without my awareness. Processing it
                      with her was both liberating and inspiring. I walked away with clarity on my purpose, a clear goal
                      to achieve this year, and actionable steps to get there. Sara's empathy, energy, and wisdom are
                      unmatched—she has a gift for guiding people into clarity and growth."
                    </p>
                    <p className="text-[#C8A245] font-semibold text-sm">
                      — Martin Schmidt Art, IT and Entrepreneurship, Berlin, Germany
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white text-sm leading-relaxed mb-2">
                      "I'll admit—I was skeptical. I hadn't had a great experience with a coach before, so I wasn't sure
                      if this would be different. But Sara changed that immediately. She is genuine, easy to talk to,
                      and incredibly perceptive. She helped me identify the root issues quickly and effectively, and
                      most importantly, she restored my trust in the power of coaching. I plan on going back for more
                      and strongly recommend her."
                    </p>
                    <p className="text-[#C8A245] font-semibold text-sm">
                      — Ruby Henderson, Art and Design, Berlin, Germany
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white text-sm leading-relaxed mb-2">
                      "I joined the call feeling very anxious and not someone who opens up easily, but with Sara it felt
                      effortless. She was patient, attentive, and helped me step back to see the bigger picture."
                    </p>
                    <p className="text-[#C8A245] font-semibold text-sm">— Layla Ashour, Architect and Artist, Egypt</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-[#C8A245] mb-8">Some of Our Clients' Results:</h3>
              <div className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white font-semibold">
                      "From nearly divorced to completed Masters + 6-Figure Business alongside her husband in 11
                      months."
                    </p>
                    <p className="text-[#C8A245] text-sm">(Rana, Egypt)</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white font-semibold">"From miserable to dream job"</p>
                    <p className="text-[#C8A245] text-sm">(Shahd, KSA)</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white font-semibold">"From unemployed to 7k/month in 6 months."</p>
                    <p className="text-[#C8A245] text-sm">(Pedro, UK)</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white font-semibold">"From 2 years jobless into a permanent contract."</p>
                    <p className="text-[#C8A245] text-sm">(Nouran, Germany)</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-[#C8A245]/30">
                  <CardContent className="p-4">
                    <p className="text-white font-semibold">"From stuck with in a PhD into a job in industry"</p>
                    <p className="text-[#C8A245] text-sm">(Aya, Germany)</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button className="bg-[#C8A245] hover:bg-[#B8924A] text-white px-8 py-4 rounded-full text-lg">
              Start Your Journey NOW
            </Button>
          </div>
        </div>
      </section>

      {/* Section 7 - Why Most Career Advice Fails */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#627F5A] text-center mb-16">
            Why Most Career Advice Fails — And Why Our Method Works
          </h2>

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-gray-700 text-center mb-8">
              Books, webinars, even therapy haven't shifted the needle for you. Here's why:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center border-2 border-red-200">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❌</span>
                  </div>
                  <h3 className="font-semibold text-red-600 mb-2">Information overload</h3>
                  <p className="text-gray-600 text-sm">too many tips, no transformation.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2 border-red-200">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❌</span>
                  </div>
                  <h3 className="font-semibold text-red-600 mb-2">Generic frameworks</h3>
                  <p className="text-gray-600 text-sm">they don't address your unique roots.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2 border-red-200">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❌</span>
                  </div>
                  <h3 className="font-semibold text-red-600 mb-2">Surface solutions</h3>
                  <p className="text-gray-600 text-sm">without deep mindset shifts, you'll keep circling.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="text-center space-y-8">
            <h2 className="text-3xl font-serif font-bold text-[#627F5A]">Sara's Method:</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We flip the script → blending neuroscience, visionary leadership, and soul-driven transformation for
              lasting breakthroughs.
            </p>

            <div className="max-w-4xl mx-auto mt-16">
              <h2 className="text-3xl font-serif font-bold text-[#627F5A] mb-8">
                Our Vision at GenX Leadership Academy
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                At GenX Leadership Academy, our leadership research and education proved the hypothesis that effective
                leadership and influence on others begins with leadership of the SELF FIRST.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                We celebrate diverse backgrounds and experiences, our job is well done when we turn the factors that
                distinguish YOU into fuel for your future.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Picture life as a mountain without a peak—endless growth, infinite potential. We're here to guide every
                step.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Nurture over inform</p>
                </div>
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Discover over teach</p>
                </div>
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Drive over pressure</p>
                </div>
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Passion over perfection</p>
                </div>
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Commitment over 'hours'</p>
                </div>
                <div className="p-4 bg-[#DCAFA4]/20 rounded-lg">
                  <p className="font-semibold text-[#627F5A]">Innovation over imitation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 - 2-Phase Methodology */}
      <section className="py-20" style={{ backgroundColor: "#DCAFA4" }}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white text-center mb-16">
            2-Phase Methodology Section
          </h2>

          <Accordion type="single" collapsible className="max-w-4xl mx-auto space-y-4">
            <AccordionItem value="phase1" className="bg-white/90 backdrop-blur-sm rounded-lg border-[#C8A245]">
              <AccordionTrigger className="px-6 py-4 text-xl font-serif font-bold text-[#627F5A]">
                PHASE 1 — The Ascension System ©
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="space-y-6">
                  <p className="text-lg font-semibold text-[#627F5A] mb-4">
                    🏛 The Deep Transformation Blueprint for Senior Leaders
                  </p>

                  <div>
                    <h4 className="font-semibold text-[#627F5A] mb-2">Step 1: Generational Power Work</h4>
                    <p className="text-gray-700 mb-2">
                      Discover the hidden patterns and strengths in your family history that influence your leadership
                      style. Harness them to amplify your personal and professional trajectory.
                    </p>
                    <p className="text-sm font-semibold text-[#627F5A]">Goal:</p>
                    <p className="text-gray-700 text-sm mb-2">
                      Uncover how inherited narratives shape your decisions, limitations, and untapped strengths.
                    </p>
                    <p className="text-sm font-semibold text-[#627F5A]">Transformation:</p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Heal unprocessed generational patterns.</li>
                      <li>• Turn family legacies into sources of resilience and creativity.</li>
                      <li>• Build a personal empire rooted in authenticity and purpose.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#627F5A] mb-2">Step 2: Foundational Work</h4>
                    <p className="text-gray-700 mb-2">Rebuild the four core skills of visionary leadership:</p>
                    <ul className="text-gray-700 text-sm space-y-1 mb-2">
                      <li>• Thinking strategically</li>
                      <li>• Feeling with emotional intelligence</li>
                      <li>• Speaking with clarity and authority</li>
                      <li>• Listening for insights others miss</li>
                    </ul>
                    <p className="text-sm font-semibold text-[#627F5A]">Goal:</p>
                    <p className="text-gray-700 text-sm mb-2">
                      Rebuild your ability to self-regulate and navigate challenges with clarity.
                    </p>
                    <p className="text-sm font-semibold text-[#627F5A]">Transformation:</p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Unlock your leadership identity.</li>
                      <li>• Develop self-awareness and emotional intelligence.</li>
                      <li>• Move from reaction to intentional, visionary action.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#627F5A] mb-2">Step 3: Goal-Specific Work</h4>
                    <p className="text-gray-700 mb-2">
                      Design targeted strategies to land promotions, lead successful transitions, or launch impactful
                      ventures.
                    </p>
                    <p className="text-sm font-semibold text-[#627F5A]">Goal:</p>
                    <p className="text-gray-700 text-sm mb-2">
                      Define where you want to be in 1, 3, or 5 years and why it matters.
                    </p>
                    <p className="text-sm font-semibold text-[#627F5A]">Transformation:</p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Replace confusion with inspiring clarity.</li>
                      <li>• Align life and career goals with your deepest values.</li>
                      <li>• Create a vision big enough to ignite long-term motivation.</li>
                      <li>
                        • Learn practical frameworks tailored to your path (career transitions, leadership roles,
                        entrepreneurship).
                      </li>
                      <li>• Turn learning into applied action.</li>
                      <li>• Achieve measurable progress toward high-stakes goals.</li>
                    </ul>
                  </div>

                  <div className="bg-[#C8A245]/10 p-4 rounded-lg animate-pulse">
                    <p className="font-semibold text-[#627F5A]">
                      💡 Outcome: You don't just lead differently—you become the leader your vision demands.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="phase2" className="bg-white/90 backdrop-blur-sm rounded-lg border-[#C8A245]">
              <AccordionTrigger className="px-6 py-4 text-xl font-serif font-bold text-[#627F5A]">
                PHASE 2— The Visionary Leadership Wheel ©: The Executive Edge You've Been Missing
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="space-y-6">
                  <div>
                    <p className="text-lg font-semibold text-[#627F5A] mb-4">
                      The Visionary Leadership Wheel is the signature methodology of Sara Hegy and GenX Leadership
                      Academy.
                    </p>
                    <p className="text-lg font-semibold text-[#627F5A] mb-4">
                      🚀 It is The GO-TO Leadership Operating System for High-Stakes Environments
                    </p>
                    <p className="text-gray-700 mb-4">
                      Senior leadership isn't about holding a title. It's about driving transformation, inspiring
                      people, and delivering results when the stakes are high.
                    </p>
                    <p className="text-gray-700 mb-4">
                      That's why we created the Visionary Leadership Wheel — a proven framework we install in senior
                      leaders to give them the clarity, agility, and influence to lead at the next level.
                    </p>
                    <p className="text-gray-700 mb-4">It's designed to transform individuals:</p>
                    <ul className="text-gray-700 space-y-1 mb-4">
                      <li>• From stagnation to SELF-leadership,</li>
                      <li>• From confusion to clarity, and</li>
                      <li>• From surviving to thriving.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#627F5A] mb-4">Here's What You'll Master:</h4>
                    <div className="space-y-3">
                      {wheelNodes.map((node, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-8 h-8 bg-[#C8A245] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                            {node.icon}
                          </div>
                          <div>
                            <span className="font-semibold text-[#627F5A]">{node.label}</span>
                            <p className="text-gray-700 text-sm mt-1">{node.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#627F5A] mb-4">Why it Works</h4>
                    <p className="text-gray-700 mb-4">We don't just "train" leaders — we coach to 'transform' them.</p>
                    <ul className="text-gray-700 space-y-2">
                      <li className="flex items-start space-x-2">
                        <span className="text-green-500 mt-1">✅</span>
                        <span>
                          <strong>No theory without action:</strong> Every insight comes with a tool or strategy you
                          apply immediately.
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-green-500 mt-1">✅</span>
                        <span>
                          <strong>Tailored for senior leaders:</strong> No generic advice—everything is customized to
                          your career stage and aspirations.
                        </span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-green-500 mt-1">✅</span>
                        <span>
                          <strong>Built for long-term impact:</strong> These systems embed new thinking patterns that
                          keep paying dividends for years.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="text-center">
                    <p className="text-lg font-semibold text-[#627F5A] mb-4">
                      The result? You don't just lead. You set the standard.
                    </p>
                    <Button className="bg-[#C8A245] hover:bg-[#B8924A] text-white px-8 py-3 rounded-full">
                      📩 Ready to step into your next level of leadership? Let's make it happen.
                    </Button>
                  </div>

                  <div className="flex flex-col lg:flex-row items-center gap-8 mt-8">
                    <div className="flex-1 flex justify-center">
                      <div
                        className="relative w-64 h-64 rounded-full border-4 border-[#C8A245] bg-white/50 backdrop-blur-sm cursor-pointer transition-transform duration-1000"
                        style={{ transform: `rotate(${wheelRotation}deg)` }}
                        onClick={() => setWheelRotation((prev) => prev + 60)}
                      >
                        {wheelNodes.map((node, index) => (
                          <div
                            key={index}
                            className="absolute w-12 h-12 bg-[#C8A245] rounded-full flex items-center justify-center text-white font-semibold text-xs transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: "50%",
                              top: "50%",
                              transform: `translate(-50%, -50%) rotate(${node.angle}deg) translateY(-120px) rotate(-${node.angle}deg)`,
                            }}
                          >
                            {node.icon}
                          </div>
                        ))}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <Heart className="w-8 h-8 text-[#C8A245] mx-auto mb-2" />
                            <p className="text-sm font-semibold text-[#627F5A]">
                              Leadership
                              <br />
                              Wheel
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#C8A245]/10 p-4 rounded-lg animate-pulse">
                    <p className="font-semibold text-[#627F5A]">
                      💡 Outcome: You stop reacting to challenges and start architecting success—deliberately and
                      strategically.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="text-center mt-12">
            <Button className="bg-[#C8A245] hover:bg-[#B8924A] text-white px-12 py-4 rounded-full text-xl">
              Start Your Journey NOW
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#627F5A] text-center mb-8">
            Our Leadership Solutions:
          </h2>
          <p className="text-lg text-gray-700 text-center mb-4">
            Sara's leadership programs are designed to unlock clarity, confidence, and impact — fast.
          </p>
          <h3 className="text-2xl font-serif text-center text-gray-700 mb-16">"Choose Your Journey" 3-column grid:</h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Group Leadership Development */}
            <Card className="border-2 border-[#C8A245]/30 hover:border-[#C8A245] transition-all duration-300">
              <CardContent className="p-8">
                <h4 className="text-xl font-serif font-bold text-[#627F5A] mb-4">
                  Group Leadership Development Programs:
                </h4>
                <div className="mb-6 space-y-4">
                  <p className="text-gray-700 text-sm">
                    Most leaders hesitate about group coaching. (We get it. You think it'll be awkward.)
                  </p>
                  <p className="text-gray-700 text-sm">But the truth? Group programs give you:</p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Wider perspectives</li>
                    <li>• Peer accountability</li>
                    <li>• Tools you can apply in real-time</li>
                    <li>• Breakthroughs that books or solo learning never deliver</li>
                  </ul>
                  <blockquote className="text-sm italic text-[#627F5A] border-l-2 border-[#C8A245] pl-3">
                    👉 "The program opened up aspects for growth, made me regain curiosity, and gave me tools to master
                    self-awareness."
                  </blockquote>
                  <p className="text-sm font-semibold text-red-600">"Only 2 cohorts/year, spaces capped."</p>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-orange-600">
                      ⚠️ Next program cohort opens soon — and space is capped to keep groups small and impactful.
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      (2 groups/year: Start dates April and October, Deadline is March and September).
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-semibold text-[#627F5A]">Our Program Results: (Animation)</h5>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "It was really powerful to attend Sara's coaching program. She has the talent and tools to go
                      deep, uncovering blocks and providing the right tools to overcome weaknesses. I've read books and
                      attended workshops before, but this program was truly different. The structure helped me practice
                      the tools in real-life situations and provided support whenever I felt stuck. At first, I was
                      unsure about the group format, but it turned out to be inspiring, giving me a wider perspective
                      and the chance to practice and reflect more. I highly recommend this program to anyone ready to
                      discover themselves, work through blocks, and build on their strengths. I'm already looking
                      forward to the next one!"
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Rana Nasser, Researcher, Egypt =&gt; Group Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I was hesitant to start coaching. I didn't understand what it was or how it could help me, until
                      I heard Sara in an interview and decided to give it a try. After two free calls, I joined her
                      program—a mix of group and 1:1 coaching—and it turned out to be one of the most useful and
                      exciting experiences I've ever had. Sara's smile, motivation, and strong coaching background
                      helped me remove performance blocks that had held me back for years. With her guidance, I gained
                      confidence, motivation, and stronger communication both at work and in my personal life. Coaching
                      with Sara enhanced my performance and leadership skills, and I highly recommend her to anyone
                      ready to take their professional and personal life to the next level."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Aya Ahmed, Engineer, Germany =&gt; Group Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I joined Sara's productivity group program while struggling with focus after moving to Germany.
                      Honestly, I never thought group coaching could work for me. But after three months, I've
                      experienced a complete breakthrough in how I think and react to life. Each session gave me new
                      tools, greater awareness, and the courage to dream bigger. The program made me more expressive,
                      focused, and intentional about the impact I want to create. What truly sets Sara apart is her
                      commitment—during and after the program, she supported me fully. I came out with far more than I
                      expected, and I highly recommend her to anyone seeking real change."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Nourhan Shafik Data analyst, Berlin, Germany =&gt;Group Program)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 1:1 Leadership Development */}
            <Card className="border-2 border-[#C8A245]/30 hover:border-[#C8A245] transition-all duration-300">
              <CardContent className="p-8">
                <h4 className="text-xl font-serif font-bold text-[#627F5A] mb-4">
                  1:1 Leadership Development Programs:
                </h4>
                <div className="mb-6 space-y-4">
                  <p className="text-gray-700 text-sm">
                    This is where the deepest shifts happen. Sara works with you directly to:
                  </p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Remove performance blocks you didn't even know you had</li>
                    <li>• Strengthen your communication & presence</li>
                    <li>• Move you from reaction → intentional leadership</li>
                    <li>• Clarify your "why" and end goals</li>
                    <li>• Build the identity of the leader you really want to be</li>
                  </ul>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-orange-600">
                      ⚡ Note: 1:1 coaching is highly limited — Sara only works with a select few leaders at a time.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-semibold text-[#627F5A]">Our Program Results: (Animation)</h5>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I joined one of Sara's programs, and she provided a structured, judgment-free space to explore my
                      situation and discover new ways of achieving what truly matters to me. She used powerful questions
                      and deep listening to uncover roadblocks I hadn't noticed before. It was eye-opening to realize
                      how many tools and resources are available to help us make better decisions and positively impact
                      our lives. After coaching with Sara, I became better at describing myself, started having more
                      powerful conversations with my boss, and learned to recognize when I was reacting instead of
                      taking intentional action. Sara continues to check in on me, reminding me of the powerful
                      techniques she shared. Her kindness, structure, and dedication have had a lasting impact."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Dina Mostafa, Postdoc Researcher, Netherlands =&gt; 1:1 Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I chose Sara Hegy to be my coach three months ago after seeing her on TV speaking about her
                      journey. I felt she could help me, though I wasn't sure what to expect. What happened exceeded
                      every expectation. Sara helped me uncover where my self-limiting beliefs were coming from and
                      taught me how to deal with them. She helped me discover how to be powerful and free. Within just a
                      few weeks, I noticed myself performing and communicating differently. Sara is an amazing coach—she
                      does it from the heart and puts her all into every session. If you want a powerful coach who will
                      commit to unleashing your best self and hold you accountable to your success, I highly recommend
                      Sara."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Dalia El Kenway, Manager, UK =&gt; 1:1 Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I was searching for a professional coach and chose Sara based on her stellar LinkedIn
                      recommendations—and it was one of the best decisions I made. After a thorough assessment, she
                      designed a program that worked on my inner values and removed performance blockers. Through
                      powerful reflections, exercises, and her incredible listening skills, Sara helped me clarify my
                      values, uncover my personality traits, and define what truly fulfills me in both my professional
                      and personal life. The leadership program gave me clarity on what I'm striving for and provided
                      tools to get there. These sessions were an excellent investment of time and money, and I'd
                      recommend Sara to any professional facing a career crossroads."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Esraa Raidan, Product Analyst, Riyadh, KSA =&gt; 1:1 Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "Sara captured my attention and intention from our very first call with her motivation and
                      commitment. Her program, which included both group and 1:1 sessions, was not just a pleasant
                      journey but a life-changing experience. It opened new aspects of growth, helped me regain my
                      curiosity, and taught me how to define and handle situations when things go wrong. The program
                      provided tools and enlightenment that exceeded my expectations and allowed me to master
                      self-awareness and discover a new world within myself. What stood out most was Sara's ability to
                      listen deeply and dedicate herself fully to her clients—a true definition of work done with
                      passion. I wish her flourishing success in business and career, and I highly recommend her as a
                      coach."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Ahmed Eissa, Senior Engineer, Berlin, Germany =&gt; 1:1 Program)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Expat Talent Development */}
            <Card className="border-2 border-[#C8A245]/30 hover:border-[#C8A245] transition-all duration-300">
              <CardContent className="p-8">
                <h4 className="text-xl font-serif font-bold text-[#627F5A] mb-4">
                  1:1 Customized Expat Talent Development Programs:
                </h4>
                <div className="mb-6 space-y-4">
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Targeting career transitions or market entries (e.g., moving into DACH/EU).</li>
                    <li>
                      • Especially useful for mid–senior professionals in tech, consulting, life sciences, and
                      leadership tracks.
                    </li>
                  </ul>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-[#627F5A]">What You Get:</p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>
                        • <strong>Rapid clarity & focus.</strong> Feel motivated and clear on your next steps from the
                        very first session—clients call it "life-changing."
                      </li>
                      <li>
                        • <strong>Confidence under pressure.</strong> Turn setbacks into learning loops and cut
                        interview or stage anxiety with practical tools you can use immediately.
                      </li>
                      <li>
                        • <strong>Cultural calibration for new markets.</strong> Navigate DACH/EU expectations with
                        ease—tone, CV format, salary bands, and networking etiquette that actually land.
                      </li>
                      <li>
                        • <strong>Executive presence & storytelling.</strong> Sharpen your narrative, strengthen your
                        voice, and structure winning pitches, presentations, and negotiations.
                      </li>
                      <li>
                        • <strong>Self-awareness that sticks.</strong> Spot your patterns, choose better responses, and
                        keep momentum with simple, repeatable practices.
                      </li>
                      <li>
                        • <strong>Personal, high-touch coaching.</strong> Deep listening, tailored drills, and focused
                        feedback—no fluff, just a 1:1 plan built around you.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-blue-600">Format:</p>
                    <p className="text-xs text-gray-700">
                      Short condensed 6 -12 hours programs that focus on building your necessary skills to compete in
                      the new market you're in/ desire to go. Most programs typically cover areas of pitching,
                      negotiation, job search, presentation and public speaking skills.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-semibold text-[#627F5A]">Our Program Results: (Animation)</h5>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "Sara is brilliant! At first, I wanted her guidance for finding a job, but during our first
                      conversation I realized she could also help me increase my confidence at work. After just few
                      sessions, I've felt more encouraged than ever before. If you're looking for career clarity or
                      confidence, I highly recommend working with her."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Yuan Tian, Postdoc Researcher, Zurich, Switzerland =&gt; 1:1 Expat Talent Development Program)
                    </p>
                  </div>

                  <div className="bg-[#DCAFA4]/20 p-4 rounded-lg">
                    <p className="text-xs text-gray-700 leading-relaxed">
                      "I had the pleasure of being coached by Sara for six hours, and it was a truly eye-opening
                      experience. She assessed what I needed, guided me step by step, and helped me solve problems that
                      had been holding me back from pursuing my dream job. What struck me most is how genuine she is—I
                      never felt like just a client. Instead, I felt her sincere desire to see me succeed. She taught me
                      new skills in job searching, pitching, networking, and introducing myself confidently in
                      interviews and conferences. And throughout, she never criticized me, which made me open up more
                      and more. Whenever I need coaching again, Sara will be my first choice. I highly recommend her to
                      anyone looking for career coaching."
                    </p>
                    <p className="text-xs font-semibold text-[#627F5A] mt-2">
                      (Shaimaa El Darwish, Postdoc Researcher, Erlangen, Germany =&gt; 1:1 Expat Talent Development
                      Program)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 10 - Is This Coaching For You */}
      <section className="py-20" style={{ backgroundColor: "#627F5A" }}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white text-center mb-16">
            Is This Coaching For You?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="bg-red-50 border-2 border-red-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-red-600 mb-6">
                  "This is NOT for you if you're looking for quick hacks, aren't ready to commit resources, or want
                  surface-level tips."
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>You're looking for quick fixes or magic solutions</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>You're not willing to invest time and energy in your growth</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>You prefer surface-level advice over deep transformation</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>You're not ready to challenge your current thinking patterns</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-2 border-green-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-green-600 mb-6">You're a great fit if you…</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Feel tired of going in circles, and you're committed to tangible, lasting change.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Have invested in courses or therapy, but still haven't seen major breakthrough results.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Crave bold moves yet struggle with confidence or clarity.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Want to provide a better future for yourself, your family, and the causes you care for.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Are ready to commit energy, resources, and focus to transform your career trajectory.</span>
                  </li>
                </ul>

                <div className="mt-6 p-4 bg-green-100 rounded-lg">
                  <p className="text-sm text-green-800">
                    If you said YES to any (or all!) of the above—this is for you.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#DCAFA4" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-12">✨ Here's the Bottom Line</h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-[#627F5A] mb-2">At First Calls, you get →</h3>
                  <p className="text-gray-700 text-sm">sparked clarity & direction</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-[#627F5A] mb-2">At Group Programs, you get →</h3>
                  <p className="text-gray-700 text-sm">inspired breakthroughs & built resilience</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-[#627F5A] mb-2">At 1:1 Coaching Program, you get →</h3>
                  <p className="text-gray-700 text-sm">transformed leadership style, career, and life</p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm border-[#C8A245]">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-[#627F5A] mb-2">At Expat talent Development Program, you get →</h3>
                  <p className="text-gray-700 text-sm">
                    easier transition through change, stepping skills for new market.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <p className="text-xl text-white font-semibold">That's why our clients call the experience:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge className="bg-white text-[#627F5A] px-4 py-2 text-lg">"Life-changing."</Badge>
                <Badge className="bg-white text-[#627F5A] px-4 py-2 text-lg">"An excellent investment."</Badge>
                <Badge className="bg-white text-[#627F5A] px-4 py-2 text-lg">
                  "The push I needed to unlock my potential."
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#627F5A] mb-8">
            👉 Ready to level up your leadership?
          </h2>
          <p className="text-lg text-gray-700 mb-8">Don't wait — spots are limited and fill quickly.</p>
          <Button className="bg-[#C8A245] hover:bg-[#B8924A] text-white px-12 py-4 rounded-full text-xl">
            Apply for 1:1 Coaching Call NOW
          </Button>
        </div>
      </section>
    </div>
  )
}
