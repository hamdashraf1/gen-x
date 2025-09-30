import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, Users, Globe, BookOpen } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-off-white">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-brand-pink text-brand-green hover:bg-brand-pink/90">About Dr. Sara Hegy</Badge>
                <h1 className="font-serif text-5xl font-bold text-brand-green leading-tight">
                  Transforming Leaders Through
                  <span className="text-brand-gold"> Science</span> +<span className="text-brand-pink"> Soul</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  With a PhD from Heidelberg and over €2.7M in NIH-funded research, Dr. Sara Hegy brings a unique blend
                  of scientific rigor and intuitive coaching to leadership development.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-4 text-lg" asChild>
                  <Link href="/contact">
                    Get In Touch
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white px-8 py-4 text-lg bg-transparent"
                  asChild
                >
                  <Link href="/services">View Services</Link>
                </Button>
              </div>

              <ContactLinks variant="inline" showLabels={false} />
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/placeholder.svg?height=600&width=500&text=Dr.+Sara+Hegy"
                  alt="Dr. Sara Hegy - Founder of GenX Leadership Academy"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                  <p className="text-sm font-medium text-brand-green">PhD from Heidelberg</p>
                  <p className="text-xs text-gray-600">€2.7M NIH-funded project</p>
                </div>
              </div>
              <div className="absolute top-10 -right-10 w-32 h-32 bg-brand-pink/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-brand-green">67+</h3>
              <p className="text-gray-600">Leaders Transformed</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-brand-pink rounded-full flex items-center justify-center mx-auto">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-brand-green">10+</h3>
              <p className="text-gray-600">Countries Served</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-brand-green">€2.7M</h3>
              <p className="text-gray-600">Research Funding</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-brand-green">PhD</h3>
              <p className="text-gray-600">From Heidelberg</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-brand-off-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-serif text-3xl font-bold text-brand-green">My Story</h2>
              <p className="text-xl text-gray-600">From Science to Soul-Centered Leadership</p>
            </div>

            <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
              <p>
                My journey began in the world of rigorous scientific research, where I earned my PhD from Heidelberg
                University and led groundbreaking projects funded by over €2.7 million from the NIH. But something was
                missing—the human element that makes true transformation possible.
              </p>

              <p>
                After years of working with data and research, I discovered my true calling: helping leaders unlock
                their authentic potential through a unique blend of scientific methodology and soul-centered coaching.
                This approach, which I call "Science + Soul," has transformed the lives of over 67 leaders across 10+
                countries.
              </p>

              <p>
                Today, I combine my scientific background with intuitive coaching to help leaders clarify their
                identity, master their influence, and design their legacy. My work has been featured on television and
                recognized internationally for its innovative approach to leadership development.
              </p>

              <p>
                Whether you're an individual leader seeking personal transformation or an organization looking to
                develop your leadership culture, I'm here to guide you on a journey that honors both your analytical
                mind and your authentic self.
              </p>
            </div>

            <div className="text-center mt-12">
              <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-white px-12 py-4 text-lg" asChild>
                <Link href="/contact">
                  Work With Me
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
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
