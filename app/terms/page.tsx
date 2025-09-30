import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      <Navigation />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <Badge className="bg-[#DCAFA4] text-[#627F5A]">Legal</Badge>
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">Terms of Service</h1>
              <p className="text-gray-600">Last updated: January 2025</p>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#627F5A] mb-4">Acceptance of Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  By accessing and using GenX Leadership Academy services, you accept and agree to be bound by the terms
                  and provision of this agreement.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#627F5A] mb-4">Services</h2>
                <p className="text-gray-700 leading-relaxed">
                  GenX Leadership Academy provides leadership coaching, corporate training, and related educational
                  services. We reserve the right to modify or discontinue services at any time.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#627F5A] mb-4">Payment Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  Payment is due at the time of booking unless otherwise agreed upon. Refunds are subject to our
                  cancellation policy and will be handled on a case-by-case basis.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#627F5A] mb-4">Contact Information</h2>
                <p className="text-gray-700 leading-relaxed">
                  For questions about these Terms of Service, please contact us at{" "}
                  <a href="mailto:sara@sarahegy.com" className="text-[#C8A245] hover:underline">
                    sara@sarahegy.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#627F5A] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#C8A245] rounded-full flex items-center justify-center">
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
