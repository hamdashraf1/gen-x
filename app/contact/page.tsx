"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MapPin, Clock, Phone } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
      setIsSubmitting(false)
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-off-white">
        <Navigation />
        <div className="py-20 flex items-center justify-center">
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">✓</span>
              </div>
              <h1 className="text-2xl font-bold text-brand-green mb-2">Message Sent Successfully!</h1>
              <p className="text-gray-600 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-white">
                <Link href="/">Return Home</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-off-white">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-brand-pink text-brand-green hover:bg-brand-pink/90">Get In Touch</Badge>
            <h1 className="font-serif text-5xl font-bold text-brand-green leading-tight">
              Let's Start Your
              <span className="text-brand-gold"> Leadership</span> Journey
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Ready to transform your leadership? Get in touch to discuss how we can help you achieve your goals through
              our proven Science + Soul methodology.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="space-y-6 mb-8">
                <h2 className="font-serif text-2xl font-bold text-brand-green">Send Us a Message</h2>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you within 24 hours to discuss your leadership
                  development needs.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="serviceType">Service Interest</Label>
                  <Select onValueChange={(value) => handleInputChange("serviceType", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual-coaching">1:1 Executive Coaching</SelectItem>
                      <SelectItem value="corporate-training">Corporate Training</SelectItem>
                      <SelectItem value="leadership-programs">Leadership Programs</SelectItem>
                      <SelectItem value="speaking">Speaking Engagements</SelectItem>
                      <SelectItem value="consultation">General Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell us about your leadership goals and how we can help..."
                    className="mt-1"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white py-3"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-brand-green mb-6">Get In Touch</h2>
                <p className="text-gray-600 mb-8">
                  We're here to help you on your leadership journey. Reach out through any of these channels:
                </p>
              </div>

              {/* Contact Methods */}
              <ContactLinks variant="contact" showLabels={true} />

              {/* Office Information */}
              <Card className="border-2 border-brand-gold/20">
                <CardHeader>
                  <CardTitle className="text-brand-green flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Office Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-brand-gold mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-green">Headquarters</p>
                      <p className="text-gray-600">Germany & International</p>
                      <p className="text-sm text-gray-500">Serving clients worldwide</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-brand-gold mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-green">Business Hours</p>
                      <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM CET</p>
                      <p className="text-sm text-gray-500">Weekend consultations by appointment</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-brand-gold mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-green">Response Time</p>
                      <p className="text-gray-600">Within 24 hours</p>
                      <p className="text-sm text-gray-500">Emergency consultations available</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-brand-green">Quick Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-brand-green hover:bg-brand-green/90 text-white" asChild>
                    <Link href="/checkout">
                      View Pricing & Packages
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white bg-transparent"
                    asChild
                  >
                    <Link href="/programs">
                      Explore Programs
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-brand-pink text-brand-pink hover:bg-brand-pink hover:text-white bg-transparent"
                    asChild
                  >
                    <Link href="/about">
                      Learn About Dr. Sara
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-brand-off-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-3xl font-bold text-brand-green">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get quick answers to common questions about our services and approach.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-brand-gold/20 hover:border-brand-gold transition-all">
              <CardHeader>
                <CardTitle className="text-brand-green">How do I know which service is right for me?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We offer a complimentary 30-minute discovery call to discuss your goals and recommend the best fit.
                  Individual coaching is ideal for personal leadership development, while corporate training serves
                  teams and organizations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-brand-gold/20 hover:border-brand-gold transition-all">
              <CardHeader>
                <CardTitle className="text-brand-green">What makes your approach different?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our "Science + Soul" methodology combines evidence-based neuroscience research with intuitive,
                  human-centered coaching. This unique blend ensures both analytical rigor and authentic transformation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-brand-gold/20 hover:border-brand-gold transition-all">
              <CardHeader>
                <CardTitle className="text-brand-green">Do you work with international clients?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Yes! We serve leaders across 10+ countries through virtual coaching sessions, international programs,
                  and on-site corporate training. All sessions can be conducted in English or German.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-brand-gold/20 hover:border-brand-gold transition-all">
              <CardHeader>
                <CardTitle className="text-brand-green">What's the typical timeline for results?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Most clients see initial shifts within 4-6 weeks, with significant transformation occurring over 3-6
                  months. Long-term legacy-level changes typically develop over 6-12 months of consistent work.
                </p>
              </CardContent>
            </Card>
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
