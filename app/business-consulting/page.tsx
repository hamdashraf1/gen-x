"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, TrendingUp, Award, Star, BarChart3, Brain, Heart, Zap, Globe, MessageCircle } from "lucide-react"

export default function BusinessConsultingPage() {
  const [activeFrameworkStep, setActiveFrameworkStep] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const frameworkSteps = [
    {
      title: "Vision Setting",
      description: "End disengagement by giving leaders a clear, emotionally compelling direction.",
      icon: Target,
    },
    {
      title: "Elevating Self-Image",
      description: "Rewire leadership identity to prevent burnout & rebuild confidence.",
      icon: Brain,
    },
    {
      title: "Innovation & Growth",
      description: "Equip leaders to embrace change and reduce transformation fatigue.",
      icon: TrendingUp,
    },
    {
      title: "Influence & Communication",
      description: "Strengthen executive presence and fix hybrid/remote misalignment.",
      icon: MessageCircle,
    },
    {
      title: "Building Relationships",
      description: "Cultivate trust and collaboration across diverse, global teams.",
      icon: Heart,
    },
    {
      title: "Growing Your Brand",
      description: "Retain high potentials by giving them authority and visibility.",
      icon: Award,
    },
    {
      title: "Strategic Growth",
      description: "Align leadership with ROI: engagement, retention, and culture metrics.",
      icon: BarChart3,
    },
  ]

  const testimonials = [
    {
      category: "Self-Awareness & Vision",
      quote: "I went from 4/10 to 9/10 in self-awareness.",
      impact: "Sharper decisions under pressure.",
      roi: "Reduced stress-driven errors, better alignment with strategy.",
      icon: Brain,
    },
    {
      category: "Confidence & Presence",
      quote: "I became more self-confident, committed, and grateful.",
      impact: "Inspires accountability and ownership.",
      roi: "Higher team morale, stronger project follow-through.",
      icon: Star,
    },
    {
      category: "Communication & Influence",
      quote: "I gained the ability to express what's in my head.",
      impact: "More authority and clarity in communication.",
      roi: "Fewer conflicts, faster alignment, stronger collaboration.",
      icon: MessageCircle,
    },
    {
      category: "Emotional Intelligence & Culture",
      quote: "I learned to celebrate small achievements and respond constructively.",
      impact: "Models resilience and positivity.",
      roi: "Motivated teams, improved retention, culture of trust.",
      icon: Heart,
    },
    {
      category: "Stress Resilience",
      quote: "I finally managed stress and anxiety.",
      impact: "Composure in high-pressure moments.",
      roi: "Better decisions, more consistent team performance.",
      icon: Zap,
    },
    {
      category: "Empathy & Perspective",
      quote: "I see others' challenges from their perspective.",
      impact: "Empathetic, emotionally intelligent leadership.",
      roi: "Reduced tension, stronger collaboration across teams.",
      icon: Globe,
    },
  ]

  const kpiData = [
    {
      title: "Self-Awareness",
      increase: "+49.5%",
      description: "Before: leaders rated themselves 4/10. After: 9/10. Blind spots became clarity.",
      icon: Brain,
    },
    {
      title: "Productivity",
      increase: "+42%",
      description: "Leaders doubled their focus — achieving more with less stress and distraction.",
      icon: TrendingUp,
    },
    {
      title: "Job/Life Satisfaction",
      increase: "+46%",
      description: "Executives went from burnout and dread to renewed energy and fulfillment.",
      icon: Heart,
    },
    {
      title: "Communication",
      increase: "+48%",
      description: "Collaboration increased while conflicts dropped significantly.",
      icon: MessageCircle,
    },
    {
      title: "Freedom of Being",
      increase: "+52%",
      description: "Leaders described moving from 'mental noise' to calm, focused leadership.",
      icon: Zap,
    },
  ]

  const processSteps = [
    {
      title: "Discovery & Audit",
      duration: "2–3 weeks",
      description:
        "Starts on our first call, we'll uncover the gaps in your pipelines, culture, and systems — and identify the opportunities for immediate ROI.",
    },
    { title: "Strategy Design", duration: "4 weeks", description: "Custom roadmap for pipelines, D&I, and L&D." },
    {
      title: "Implementation",
      duration: "1–3 months",
      description: "Advisory + custom-tailored trainings to embed change.",
    },
    { title: "Integration", duration: "ongoing", description: "Reinforce systems and leadership practices." },
    { title: "Results", duration: "6–12 months", description: "KPIs tracked: retention, engagement, and ROI." },
  ]

  // Users can still click on steps manually

  // useEffect(() => {
  //   const testimonialInterval = setInterval(() => {
  //     setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  //   }, 4000)
  //   return () => clearInterval(testimonialInterval)
  // }, [testimonials.length])

  const AnimatedSection = ({ children, className = "" }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, threshold: 0.1 })

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F4" }}>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden" style={{ backgroundColor: "#FAF8F4" }}>
        {/* Subtle gradient overlay */}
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
              Cut Attrition Costs and Reverse €113B Disengagement Losses With Leadership Consulting That Works.
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-xl lg:text-2xl font-sans leading-relaxed max-w-3xl mx-auto"
              style={{ color: "#627F5A" }}
            >
              76% of managers feel overwhelmed. In Germany, only 9% of employees are highly engaged, costing companies
              €113B each year. GenX Leadership Academy, led by Dr. Sara Hegy, helps organizations rebuild pipelines, cut
              attrition costs, and create resilient leadership systems.
            </motion.h2>

            <motion.blockquote
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="text-lg lg:text-xl font-serif italic max-w-2xl mx-auto"
              style={{ color: "#DCAFA4" }}
            >
              "It's not burnout holding leaders back. It's loss of vision and inner drive. Let's fix that." – Dr. Sara
              Hegy
            </motion.blockquote>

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
                👉 Book Your Leadership Strategy Session
              </button>
              <button
                className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2"
                style={{ color: "#627F5A", borderColor: "#627F5A" }}
              >
                👉 Take the 3-Minute Leadership Health Quiz
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Crisis Section */}
      <AnimatedSection>
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#DCAFA4" }}>
                📉 Germany's Leadership Crisis Is Draining Billions — Here's the Proof
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    stat: "76%",
                    description: "of managers feel overwhelmed; 73% lack change-leadership skills",
                    source: "(Gartner, 2023)",
                  },
                  {
                    stat: "52%",
                    description: "of managers report burnout; 36% more likely to quit",
                    source: "(NAMI, Forbes 2024)",
                  },
                  { stat: "9%", description: "Only 9% engaged in Germany — record low", source: "(Gallup 2025)" },
                  { stat: "€113B", description: "lost to 'internal resignation'", source: "(Gallup 2024)" },
                  {
                    stat: "342",
                    description: "sick days per 100 employees due to mental health",
                    source: "(DAK 2025)",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-6 rounded-lg shadow-lg border-2"
                    style={{ backgroundColor: "#C8A245", borderColor: "#C8A245" }}
                  >
                    <div className="text-3xl lg:text-4xl font-serif font-bold text-white mb-2">{item.stat}</div>
                    <div className="text-white font-sans mb-1">{item.description}</div>
                    <div className="text-sm text-white opacity-80">{item.source}</div>
                  </motion.div>
                ))}
              </div>

              <div className="max-w-4xl mx-auto space-y-6 text-lg font-sans text-gray-700">
                <h3 className="text-xl font-semibold mb-4">
                  Leaders are exhausted. Employees are disengaged. Teams are fractured.
                </h3>
                <p>This isn't just a "people problem" — it's a business crisis.</p>
                <ul className="space-y-2">
                  <li>• Attrition costs companies €250K+ per lost leader.</li>
                  <li>• Engagement at 9% means 91% of your workforce isn't giving their best.</li>
                  <li>• Burnout leads to absenteeism, turnover, and collapsing pipelines.</li>
                </ul>
                <p className="font-semibold" style={{ color: "#C8A245" }}>
                  👉 The longer you wait, the more it costs.
                </p>
                <p>
                  You don't need more workshops. You need systems, pipelines, and strategies that stop disengagement,
                  reduce burnout, and future-proof leadership.
                </p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* GenX Leadership Academy's Promise */}
      <AnimatedSection>
        <section className="py-20" style={{ backgroundColor: "#627F5A" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16 text-white">
                From Overwhelm to Resilience: Human-Centric Leadership Consulting that Creates Measurable Impact
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {[
                  {
                    title: "Leadership Pipeline Development",
                    description: "Stop succession gaps & cut €250K+ attrition costs per leader replaced.",
                  },
                  {
                    title: "Learning & Development Strategy",
                    description: "Align L&D to KPIs: engagement, retention, and innovation.",
                  },
                  {
                    title: "Diversity & Inclusion Consulting",
                    description:
                      "Move beyond quotas: build inclusive FUN leadership cultures that boost innovation & performance. and rebuild trust, collaboration, and loyalty.",
                  },
                  {
                    title: "Organizational Culture Alignment",
                    description: "Reverse 'inner resignation' and unlock productivity gains.",
                  },
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-6 rounded-lg border-2"
                    style={{ backgroundColor: "#FAF8F4", borderColor: "#C8A245" }}
                  >
                    <h3 className="text-xl font-semibold mb-3" style={{ color: "#627F5A" }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-700 font-sans">{service.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mb-12">
                <blockquote
                  className="text-2xl lg:text-3xl font-serif italic p-8 rounded-lg inline-block"
                  style={{ backgroundColor: "#DCAFA4", color: "#C8A245" }}
                >
                  "We don't just fix leadership gaps. We design deep systems that make leadership sustainable." – Dr.
                  Sara Hegy
                </blockquote>
              </div>

              <div className="text-center mb-12">
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#DCAFA4" }}
                >
                  👉 Request a Consultation
                </button>
              </div>

              {/* KPI Section */}
              <div className="text-center mb-8">
                <h3 className="text-2xl lg:text-3xl font-serif mb-4" style={{ color: "#C8A245" }}>
                  💡 The Measurable Impact of Our Leadership Development Solutions
                </h3>
                <p className="text-lg text-white font-sans max-w-3xl mx-auto">
                  Our clients don't just feel better — they achieve measurable transformation across self-awareness,
                  productivity, communication, and life satisfaction.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {kpiData.map((kpi, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-6 rounded-lg text-center"
                    style={{ backgroundColor: "#C8A245" }}
                  >
                    <kpi.icon className="w-8 h-8 mx-auto mb-3 text-white" />
                    <div className="text-2xl font-serif font-bold text-white mb-2">{kpi.increase}</div>
                    <div className="text-lg font-semibold text-white mb-2">{kpi.title}</div>
                    <div className="text-sm text-white opacity-90">{kpi.description}</div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-lg font-serif italic mb-6" style={{ color: "#DCAFA4" }}>
                  "What would +50% more clarity, productivity, and engagement mean for your leaders?"
                </p>
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#DCAFA4" }}
                >
                  👉 Book Your Leadership Consulting Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Framework Section */}
      <AnimatedSection>
        <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-8" style={{ color: "#C8A245" }}>
                ✨ The 7-Step GenX Leadership Ascension Framework™
              </h2>

              <div className="max-w-4xl mx-auto mb-12">
                <p className="text-lg font-sans text-gray-700 leading-relaxed">
                  "Most consultants hand you a report and walk away. At GenX Leadership Academy, we do the opposite: We
                  co-design practical, science-based systems with your leaders — systems tailored to your industry and
                  your challenges. Using our proven 7-Step Leadership Ascension Framework™, we don't just audit your
                  gaps step by step… we transform overwhelmed managers into resilient leaders who drive measurable
                  results."
                </p>
              </div>

              <div className="flex flex-col lg:flex-row items-start gap-12 mb-12">
                {/* Step Selector Grid */}
                <div className="w-full lg:w-1/3">
                  <div className="grid grid-cols-3 gap-3">
                    {frameworkSteps.map((step, index) => {
                      const isActive = index === activeFrameworkStep
                      const IconComponent = step.icon

                      return (
                        <button
                          key={index}
                          onClick={() => setActiveFrameworkStep(index)}
                          className="relative p-4 rounded-xl transition-all duration-300 hover:scale-105"
                          style={{
                            backgroundColor: isActive ? "#C8A245" : "#DCAFA4",
                            opacity: isActive ? 1 : 0.7,
                          }}
                        >
                          <IconComponent className="w-8 h-8 text-white mx-auto mb-2" />
                          <div className="text-xs font-bold text-white text-center">{index + 1}</div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Step Description */}
                <div className="flex-1">
                  <motion.div
                    key={activeFrameworkStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-8 rounded-xl border-2"
                    style={{ backgroundColor: "white", borderColor: "#C8A245" }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                        style={{ backgroundColor: "#C8A245" }}
                      >
                        {activeFrameworkStep + 1}
                      </div>
                      <h3 className="text-2xl font-serif font-bold" style={{ color: "#627F5A" }}>
                        {frameworkSteps[activeFrameworkStep].title}
                      </h3>
                    </div>
                    <p className="text-lg font-sans text-gray-700">{frameworkSteps[activeFrameworkStep].description}</p>
                  </motion.div>
                </div>
              </div>

              {/* Framework Steps List */}
              <div className="space-y-4 mb-8">
                <h3 className="text-2xl font-serif font-bold text-center mb-8" style={{ color: "#627F5A" }}>
                  The 7 Stages of Leadership Transformation:
                </h3>
                {frameworkSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-lg"
                    style={{ backgroundColor: index % 2 === 0 ? "white" : "#FAF8F4" }}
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
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#C8A245" }}
                >
                  👉 Discover the Framework → Book a Consulting Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Us Section */}
      <AnimatedSection>
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-90" style={{ backgroundColor: "#DCAFA4" }} />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#C8A245" }}>
                👩‍💻 Why Choose Dr. Sara Hegy over 167,300 Coaches in Germany?
              </h2>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                  {
                    icon: "🎓",
                    title: "Scientist + Strategist",
                    description: "PhD Heidelberg, €2.7M global project lead, published in Nature.",
                  },
                  {
                    icon: "🌍",
                    title: "Global & German Expertise",
                    description:
                      "12+ years in the German market, 70+ clients, 10+ countries, built a 6-figure business as an expat.",
                  },
                  {
                    icon: "🔑",
                    title: "Data Meets Soul",
                    description: "Proprietary frameworks blending neuroscience with vision-centered leadership.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-center p-6"
                  >
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-semibold mb-3" style={{ color: "#C8A245" }}>
                      {item.title}
                    </h3>
                    <p className="text-white font-sans">{item.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mb-12">
                <blockquote className="text-xl lg:text-2xl font-serif italic text-white max-w-3xl mx-auto">
                  "Most coaches inspire for a day. I design leadership systems that last.— because the future of your
                  organization depends on it."
                </blockquote>
              </div>

              {/* Client Logos Section */}
              <div className="text-center">
                <p className="text-lg text-white mb-8 font-sans">Trusted by leaders across industries and countries</p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
                  {/* Placeholder for client logos */}
                  <div className="w-24 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center text-white text-xs">
                    Client Logo
                  </div>
                  <div className="w-24 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center text-white text-xs">
                    Client Logo
                  </div>
                  <div className="w-24 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center text-white text-xs">
                    Client Logo
                  </div>
                  <div className="w-24 h-12 bg-white bg-opacity-20 rounded flex items-center justify-center text-white text-xs">
                    Client Logo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Process Section */}
      <AnimatedSection>
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-16" style={{ color: "#C8A245" }}>
                🧭 From Audit to Results: How Consulting Works
              </h2>

              <div className="relative">
                {/* Timeline line */}
                <div
                  className="absolute left-8 top-0 bottom-0 w-1 hidden md:block"
                  style={{ backgroundColor: "#C8A245" }}
                />

                <div className="space-y-8">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex items-start gap-6"
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-lg relative z-10"
                        style={{ backgroundColor: "#DCAFA4" }}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-1 pt-2">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
                          <h3 className="text-xl font-semibold" style={{ color: "#627F5A" }}>
                            {step.title}
                          </h3>
                          <span
                            className="text-sm px-3 py-1 rounded-full text-white"
                            style={{ backgroundColor: "#C8A245" }}
                          >
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-700 font-sans">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="text-center mt-12">
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#C8A245" }}
                >
                  👉 Discover the Framework → Book a Consulting Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection>
        <section className="py-20" style={{ backgroundColor: "#FAF8F4" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-5xl font-serif text-center mb-8" style={{ color: "#C8A245" }}>
                💬 Real Leaders. Real Transformation.
              </h2>
              <p className="text-xl text-center mb-16 font-sans" style={{ color: "#627F5A" }}>
                From inner clarity to measurable ROI — here's how leaders evolve with Sara's framework.
              </p>

              <div className="relative max-w-4xl mx-auto mb-12">
                <div className="overflow-hidden rounded-lg">
                  <div className="p-8 text-center" style={{ backgroundColor: "white" }}>
                    {(() => {
                      const IconComponent = testimonials[currentTestimonial].icon
                      return <IconComponent className="w-12 h-12 mx-auto mb-4" style={{ color: "#C8A245" }} />
                    })()}
                    <h3 className="text-xl font-semibold mb-4" style={{ color: "#627F5A" }}>
                      {testimonials[currentTestimonial].category}
                    </h3>
                    <blockquote className="text-2xl font-serif italic mb-6" style={{ color: "#DCAFA4" }}>
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>
                    <div className="space-y-2">
                      <p className="font-semibold">➡ Leadership Impact: {testimonials[currentTestimonial].impact}</p>
                      <p className="font-semibold">➡ Business ROI: {testimonials[currentTestimonial].roi}</p>
                    </div>
                  </div>
                </div>

                {/* Manual navigation buttons */}
                <div className="flex justify-center gap-2 mt-6">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className="w-3 h-3 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: index === currentTestimonial ? "#C8A245" : "#DCAFA4",
                        opacity: index === currentTestimonial ? 1 : 0.5,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="text-center">
                <p className="text-lg font-sans mb-6 max-w-3xl mx-auto text-gray-700">
                  ✨ These aren't abstract promises. They're measurable transformations that drive retention,
                  engagement, and performance.
                </p>
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#C8A245" }}
                >
                  👉 Book Your Leadership Consulting Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Final CTA Section */}
      <AnimatedSection>
        <section className="py-20" style={{ backgroundColor: "#C8A245" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-5xl font-serif mb-8 text-white">
                🚀 Ready to Build Leadership Systems That Last?
              </h2>
              <p className="text-xl mb-12 text-white font-sans">
                Every month of disengagement costs German companies millions. Don't wait. Let's design the systems your
                leaders — and your business — need now.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#DCAFA4" }}
                >
                  👉 Book Your Consulting Call Today
                </button>
                <button
                  className="px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#627F5A" }}
                >
                  👉 Download Sara's Leadership Framework Guide
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}
