"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users,
  Award,
  Star,
  Brain,
  Heart,
  Globe,
  MessageCircle,
  Target,
  Lightbulb,
  BarChart3,
  CheckCircle2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TrainingPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const trainingMethod = [
    {
      title: "Audit & Design",
      description: "Align training to KPIs + cultural context (Germany vs. Middle East).",
      icon: Target,
    },
    {
      title: "Experiential Learning",
      description: "Blair Singer–style interactive training.",
      icon: Users,
    },
    {
      title: "Integration Tools",
      description: "Post-training reinforcement (coaching, toolkits).",
      icon: Lightbulb,
    },
    {
      title: "Measurement & ROI",
      description: "Track engagement, retention, pipeline health.",
      icon: BarChart3,
    },
  ]

  const testimonials = [
    {
      quote: "Retention improved 40% in 6 months.",
      author: "HR Director, Germany",
      market: "Germany",
    },
    {
      quote: "Her training reshaped our leadership culture across three regions.",
      author: "COO, Saudi Arabia",
      market: "Middle East",
    },
    {
      quote: "Finally, L&D tied directly to performance metrics.",
      author: "CEO, Netherlands",
      market: "Europe",
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F4" }}>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden" style={{ backgroundColor: "#FAF8F4" }}>
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, #C8A245 0%, #627F5A 100%)`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-4xl lg:text-6xl font-serif leading-tight"
              style={{ color: "#C8A245" }}
            >
              Transform Managers into Visionary Leaders — In Germany & the Middle East
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-xl lg:text-2xl font-sans leading-relaxed"
              style={{ color: "#627F5A" }}
            >
              76% of managers feel overwhelmed. In Germany, only 9% of employees are engaged. In the Middle East, rapid
              growth creates urgent leadership gaps. At GenX Leadership Academy, we deliver corporate training powered
              by neuroscience, vision frameworks, and Blair Singer's experiential methods — so your leaders don't just
              learn, they transform.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="flex items-center justify-center gap-3"
            >
              <Badge
                variant="outline"
                className="text-base px-4 py-2"
                style={{ borderColor: "#DCAFA4", color: "#DCAFA4" }}
              >
                Trained by Blair Singer, Global Sales & Leadership Authority
              </Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <button
                className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "#C8A245" }}
              >
                Book a Training Consultation
              </button>
              <button
                className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2"
                style={{ color: "#627F5A", borderColor: "#627F5A" }}
              >
                Download the Training Brochure
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dual Market Pain Cards */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-8" style={{ color: "#C8A245" }}>
              The Leadership Training Crisis — Different Challenges, Same Solution
            </h2>
            <p className="text-xl text-center mb-16 font-sans" style={{ color: "#627F5A" }}>
              Whether in Germany's disengaged workplaces or the Middle East's hyper-growth markets, the leadership gap
              is costing billions.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Germany Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="p-8 rounded-lg border-4"
                style={{ backgroundColor: "#FAF8F4", borderColor: "#627F5A" }}
              >
                <div className="text-4xl mb-4 text-center">🇩🇪</div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-center" style={{ color: "#627F5A" }}>
                  The German Challenge
                </h3>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#627F5A" }} />
                    <span className="font-sans text-gray-700">Only 9% of employees highly engaged (Gallup 2025).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#627F5A" }} />
                    <span className="font-sans text-gray-700">€113B lost to innere Kündigung annually.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#627F5A" }} />
                    <span className="font-sans text-gray-700">
                      342 sick days per 100 employees due to mental health (DAK 2025).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#627F5A" }} />
                    <span className="font-sans text-gray-700">
                      Managers under high strain: 36% more likely to burn out.
                    </span>
                  </li>
                </ul>
                <div className="p-4 rounded-lg text-center" style={{ backgroundColor: "#627F5A" }}>
                  <p className="font-semibold text-white">
                    A workforce stuck in disengagement. Leaders overwhelmed. Productivity slipping.
                  </p>
                </div>
              </motion.div>

              {/* Middle East Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="p-8 rounded-lg border-4"
                style={{ backgroundColor: "#FAF8F4", borderColor: "#DCAFA4" }}
              >
                <div className="text-4xl mb-4 text-center">🌍</div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-center" style={{ color: "#DCAFA4" }}>
                  The Middle Eastern Challenge
                </h3>
                <ul className="space-y-4 mb-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#DCAFA4" }} />
                    <span className="font-sans text-gray-700">
                      70% of CEOs say leadership talent shortage is the #1 growth risk (PwC 2024).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#DCAFA4" }} />
                    <span className="font-sans text-gray-700">
                      64% of employees demand career & leadership development (LinkedIn MENA 2024).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#DCAFA4" }} />
                    <span className="font-sans text-gray-700">
                      Rapid business expansion puts succession pipelines at breaking point.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: "#DCAFA4" }} />
                    <span className="font-sans text-gray-700">
                      Diversity & inclusion still lagging behind global standards.
                    </span>
                  </li>
                </ul>
                <div className="p-4 rounded-lg text-center" style={{ backgroundColor: "#DCAFA4" }}>
                  <p className="font-semibold text-white">
                    A fast-growing economy with leadership pipelines under strain.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="text-center max-w-3xl mx-auto space-y-6">
              <p className="text-xl font-serif text-gray-700">
                Both regions face different challenges, but the root problem is the same:
              </p>
              <p className="text-2xl font-serif font-bold" style={{ color: "#C8A245" }}>
                ⚠️ Leaders are unprepared, pipelines are weak, and culture is suffering.
              </p>
              <p className="text-xl font-sans" style={{ color: "#627F5A" }}>
                That's why we designed GenX Experiential Training™ — a system built for Germany's disengagement crisis
                and the Middle East's growth challenge.
              </p>
              <button
                className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg mt-6"
                style={{ backgroundColor: "#C8A245" }}
              >
                Book a Training Consultation
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Training Promise */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20"
        style={{ backgroundColor: "#627F5A" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-8 text-white">
              From Passive Training → Active Transformation
            </h2>
            <p className="text-xl text-center mb-16 text-white font-sans max-w-3xl mx-auto">
              We don't lecture. We build leaders through experiential, science-backed training that works in boardrooms
              from Berlin to Riyadh.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Award,
                  title: "Blair Singer Methods",
                  description: "Experiential, high-energy, accountability-driven training.",
                },
                {
                  icon: Brain,
                  title: "Science + Soul",
                  description: "Neuroscience + identity-based frameworks for lasting change.",
                },
                {
                  icon: Globe,
                  title: "Cross-Market Expertise",
                  description: "Deep roots in the German corporate landscape and Middle Eastern growth economies.",
                },
              ].map((item, index) => (
                <div key={index} className="p-6 rounded-lg text-center" style={{ backgroundColor: "#FAF8F4" }}>
                  <item.icon className="w-12 h-12 mx-auto mb-4" style={{ color: "#C8A245" }} />
                  <h3 className="text-xl font-semibold mb-3" style={{ color: "#627F5A" }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-700 font-sans">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <blockquote
                className="text-2xl lg:text-3xl font-serif italic p-8 rounded-lg inline-block text-white"
                style={{ backgroundColor: "#DCAFA4" }}
              >
                "Most training inspires for a day. Ours rewires leaders for a lifetime." – Dr. Sara Hegy
              </blockquote>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Training Programs */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20"
        style={{ backgroundColor: "#FAF8F4" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#DCAFA4" }}>
              Training Tracks That Move the Needle
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Leadership Training */}
              <div>
                <Card className="h-full border-2" style={{ borderColor: "#C8A245" }}>
                  <CardContent className="p-6">
                    <Target className="w-12 h-12 mb-4" style={{ color: "#C8A245" }} />
                    <h3 className="text-2xl font-serif font-bold mb-4" style={{ color: "#627F5A" }}>
                      Leadership Training
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Executive Presence & Influence</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Leading Through Change</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Resilient & Visionary Leadership</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Team Development */}
              <div>
                <Card className="h-full border-2" style={{ borderColor: "#627F5A" }}>
                  <CardContent className="p-6">
                    <Users className="w-12 h-12 mb-4" style={{ color: "#627F5A" }} />
                    <h3 className="text-2xl font-serif font-bold mb-4" style={{ color: "#627F5A" }}>
                      Team Development
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">High-Performance Team Alignment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Collaboration in Hybrid/Remote Teams</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Constructive Communication & Feedback</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Diversity & Inclusion */}
              <div>
                <Card className="h-full border-2" style={{ borderColor: "#DCAFA4" }}>
                  <CardContent className="p-6">
                    <Heart className="w-12 h-12 mb-4" style={{ color: "#DCAFA4" }} />
                    <h3 className="text-2xl font-serif font-bold mb-4" style={{ color: "#627F5A" }}>
                      Diversity & Inclusion Training
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Inclusive Leadership Skills</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Cross-Cultural Team Building</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#627F5A" }} />
                        <span className="font-sans text-gray-700">Embedding Psychological Safety</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="text-center">
              <button
                className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "#DCAFA4" }}
              >
                Book a Training Consultation
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* GenX Experiential Training Method */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#C8A245" }}>
              The GenX Experiential Training Method™
            </h2>

            <div className="flex flex-col items-center gap-12 mb-12">
              {/* Step Selector - Horizontal Pills */}
              <div className="flex flex-wrap justify-center gap-4">
                {trainingMethod.map((step, index) => {
                  const isActive = index === activeStep
                  const IconComponent = step.icon

                  return (
                    <button
                      key={index}
                      onClick={() => setActiveStep(index)}
                      className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: isActive ? "#C8A245" : "#DCAFA4",
                        opacity: isActive ? 1 : 0.7,
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: isActive ? "#627F5A" : "rgba(255,255,255,0.3)" }}
                      >
                        {index + 1}
                      </div>
                      <IconComponent className="w-6 h-6 text-white" />
                      <span className="text-white font-semibold hidden sm:inline">{step.title}</span>
                    </button>
                  )
                })}
              </div>

              {/* Step Description */}
              <div className="w-full max-w-2xl">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 rounded-xl border-2"
                  style={{ backgroundColor: "white", borderColor: "#C8A245" }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                      style={{ backgroundColor: "#C8A245" }}
                    >
                      {activeStep + 1}
                    </div>
                    <h3 className="text-2xl font-serif font-bold" style={{ color: "#627F5A" }}>
                      {trainingMethod[activeStep].title}
                    </h3>
                  </div>
                  <p className="text-lg font-sans text-gray-700">{trainingMethod[activeStep].description}</p>
                </motion.div>
              </div>
            </div>

            {/* All Steps List */}
            <div className="grid md:grid-cols-2 gap-6">
              {trainingMethod.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg"
                  style={{ backgroundColor: "#FAF8F4" }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold"
                    style={{ backgroundColor: "#C8A245" }}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ color: "#627F5A" }}>
                      {step.title}
                    </h4>
                    <p className="text-gray-700 font-sans">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Proof/Results Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20"
        style={{ backgroundColor: "#DCAFA4" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16 text-white">
              Proven Results Across Markets
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: MessageCircle,
                  stat: "+48%",
                  title: "Better Communication",
                  description: "Fewer conflicts, faster alignment.",
                },
                {
                  icon: Heart,
                  stat: "+46%",
                  title: "Job Satisfaction Growth",
                  description: "Retention boost.",
                },
                {
                  icon: Brain,
                  stat: "+52%",
                  title: "Mental Clarity",
                  description: "Leaders resilient under pressure.",
                },
              ].map((item, index) => (
                <div key={index} className="p-6 rounded-lg text-center" style={{ backgroundColor: "white" }}>
                  <item.icon className="w-12 h-12 mx-auto mb-4" style={{ color: "#C8A245" }} />
                  <div className="text-3xl font-serif font-bold mb-2" style={{ color: "#C8A245" }}>
                    {item.stat}
                  </div>
                  <div className="text-xl font-semibold mb-2" style={{ color: "#627F5A" }}>
                    {item.title}
                  </div>
                  <p className="text-gray-700 font-sans">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="p-8 rounded-lg text-center" style={{ backgroundColor: "white" }}>
                <Star className="w-12 h-12 mx-auto mb-4" style={{ color: "#C8A245" }} />
                <blockquote className="text-2xl font-serif italic mb-4" style={{ color: "#627F5A" }}>
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>
                <p className="font-semibold text-gray-700">— {testimonials[currentTestimonial].author}</p>
                <Badge variant="outline" className="mt-3" style={{ borderColor: "#DCAFA4", color: "#DCAFA4" }}>
                  {testimonials[currentTestimonial].market}
                </Badge>
              </div>

              {/* Manual navigation buttons */}
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className="w-3 h-3 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: index === currentTestimonial ? "#C8A245" : "white",
                      opacity: index === currentTestimonial ? 1 : 0.5,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Why Sara Hegy */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20"
        style={{ backgroundColor: "#FAF8F4" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#DCAFA4" }}>
              Why Global Leaders Choose Dr. Sara Hegy
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: "🎓",
                  title: "Scientist + Trainer",
                  description: "PhD Heidelberg + Trained by Blair Singer.",
                },
                {
                  icon: "🌍",
                  title: "Cross-Market Track Record",
                  description: "70+ clients in Germany, UAE, KSA, Egypt, Europe.",
                },
                {
                  icon: "🔑",
                  title: "Trusted Voice",
                  description: "TV guest, keynote speaker, €2.7M grant leadership project.",
                },
              ].map((item, index) => (
                <div key={index} className="text-center p-6">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: "#627F5A" }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-700 font-sans">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <blockquote
                className="text-2xl lg:text-3xl font-serif italic p-8 rounded-lg inline-block mb-8"
                style={{ backgroundColor: "#627F5A", color: "white" }}
              >
                "Sara combines data, depth, and energy. It's not just a workshop — it's transformation."
              </blockquote>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20"
        style={{ backgroundColor: "#C8A245" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-serif mb-8 text-white">
              Ready to Train Leaders Who Deliver — In Germany & the Middle East?
            </h2>
            <p className="text-xl mb-12 text-white font-sans">
              Every month of disengagement or weak pipelines costs billions. Let's design the training your leaders —
              and your business — need now.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "#DCAFA4" }}
              >
                Book Your Training Consultation
              </button>
              <button
                className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: "#627F5A" }}
              >
                Download Training Guide PDF
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
