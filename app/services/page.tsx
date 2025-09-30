import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Target, Lightbulb, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      title: "1:1 Executive Coaching",
      description: "Personalized coaching for leaders ready to step into their full potential.",
      icon: Target,
      color: "bg-brand-gold",
      features: [
        "Personalized leadership assessment",
        "Monthly 1:1 coaching sessions",
        "Custom development plan",
        "24/7 email support",
        "Progress tracking & accountability",
      ],
      price: "Starting at $299/month",
      popular: true,
    },
    {
      title: "Corporate Training",
      description: "Transform your organization's leadership culture with comprehensive B2B solutions.",
      icon: Users,
      color: "bg-brand-green",
      features: [
        "Leadership team workshops",
        "Custom curriculum design",
        "Group coaching sessions",
        "Performance metrics tracking",
        "Ongoing support & follow-up",
      ],
      price: "Starting at $999/program",
      popular: false,
    },
    {
      title: "Leadership Development Programs",
      description: "Comprehensive programs designed to build next-generation leaders.",
      icon: Lightbulb,
      color: "bg-brand-pink",
      features: [
        "Multi-week intensive programs",
        "Peer learning groups",
        "Leadership retreats",
        "Certification upon completion",
        "Alumni network access",
      ],
      price: "Starting at $1999/program",
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-brand-off-white">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-brand-pink text-brand-green hover:bg-brand-pink/90">Our Services</Badge>
            <h1 className="font-serif text-5xl font-bold text-brand-green leading-tight">
              Leadership Solutions for
              <span className="text-brand-gold"> Every</span> Journey
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Whether you're an individual leader or an organization, we provide transformational coaching that creates
              lasting impact through our proven Science + Soul methodology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-4 text-lg" asChild>
                <Link href="/contact">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white px-8 py-4 text-lg bg-transparent"
                asChild
              >
                <Link href="/checkout">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card
                  key={index}
                  className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                    service.popular
                      ? "border-brand-gold ring-2 ring-brand-gold/20"
                      : "border-gray-200 hover:border-brand-gold"
                  }`}
                >
                  {service.popular && (
                    <div className="absolute top-0 right-0 bg-brand-gold text-white px-3 py-1 text-sm font-bold">
                      Most Popular
                    </div>
                  )}

                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-brand-green mb-2">{service.title}</CardTitle>
                    <p className="text-gray-600">{service.description}</p>
                    <div className="text-2xl font-bold text-brand-gold mt-4">{service.price}</div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-brand-gold mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${
                        service.popular
                          ? "bg-brand-gold hover:bg-brand-gold/90 text-white"
                          : "bg-brand-green hover:bg-brand-green/90 text-white"
                      }`}
                      asChild
                    >
                      <Link href="/contact">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-brand-off-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green">Our Proven Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every engagement follows our signature Science + Soul methodology for maximum impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-brand-green">Clarify Your Leadership Identity</h3>
                <p className="text-gray-600 leading-relaxed">
                  Discover who you are as a leader beyond titles and roles. Uncover your authentic leadership style and
                  core values.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-brand-pink rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-brand-green">Master Your Influence</h3>
                <p className="text-gray-600 leading-relaxed">
                  Learn science-backed techniques to communicate with impact, build trust, and inspire action in others.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-brand-green">Design Your Legacy</h3>
                <p className="text-gray-600 leading-relaxed">
                  Create a strategic roadmap for lasting impact that aligns with your values and vision for the future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-gold to-brand-pink text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-3xl font-bold">Ready to Transform Your Leadership?</h2>
            <p className="text-xl opacity-90">
              Join 67+ leaders who have transformed their impact and influence through our proven methodology.
            </p>
            <Button
              size="lg"
              className="bg-white text-brand-gold hover:bg-gray-100 px-12 py-4 text-xl font-bold"
              asChild
            >
              <Link href="/contact">
                Start Your Journey Today
                <ArrowRight className="ml-2 h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-green text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">G</span>
                </div>
                <span className="font-serif text-lg font-bold">GenX Leadership Academy</span>
              </div>
              <p className="text-gray-300 text-sm">Transforming leaders through science + soul coaching.</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link href="/about" className="block text-gray-300 hover:text-white transition-colors">
                  About
                </Link>
                <Link href="/services" className="block text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="/programs" className="block text-gray-300 hover:text-white transition-colors">
                  Programs
                </Link>
                <Link href="/blog" className="block text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Services</h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-300">1:1 Executive Coaching</p>
                <p className="text-gray-300">Corporate Training</p>
                <p className="text-gray-300">Leadership Retreats</p>
                <p className="text-gray-300">Group Coaching</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Connect With Us</h4>
              <ContactLinks variant="footer" showLabels={true} />
            </div>
          </div>

          <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-300">
            <p>© GenX Leadership Academy 2025. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
