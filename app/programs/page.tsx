import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Users, Clock, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ProgramsPage() {
  const programs = [
    {
      title: "Visionary Leadership Intensive",
      duration: "12 weeks",
      format: "Group Coaching",
      participants: "8-12 leaders",
      description: "A comprehensive program for senior leaders ready to step into visionary leadership.",
      highlights: [
        "Weekly 2-hour group sessions",
        "Individual coaching check-ins",
        "Leadership assessment & 360 feedback",
        "Peer learning & accountability",
        "Action learning projects",
      ],
      nextStart: "March 15, 2025",
      investment: "$2,997",
      image: "/placeholder.svg?height=300&width=400&text=Visionary+Leadership",
    },
    {
      title: "Executive Presence Mastery",
      duration: "8 weeks",
      format: "Small Group",
      participants: "6-8 executives",
      description: "Develop commanding presence and authentic influence in high-stakes environments.",
      highlights: [
        "Executive presence assessment",
        "Communication & storytelling skills",
        "Managing difficult conversations",
        "Building strategic relationships",
        "Personal brand development",
      ],
      nextStart: "February 20, 2025",
      investment: "$1,997",
      image: "/placeholder.svg?height=300&width=400&text=Executive+Presence",
    },
    {
      title: "Leadership Legacy Retreat",
      duration: "3 days",
      format: "Intensive Retreat",
      participants: "12-16 leaders",
      description: "A transformational retreat to clarify your leadership legacy and create your strategic roadmap.",
      highlights: [
        "All-inclusive luxury retreat setting",
        "Deep-dive legacy planning sessions",
        "One-on-one coaching sessions",
        "Peer mastermind groups",
        "90-day implementation plan",
      ],
      nextStart: "April 10-12, 2025",
      investment: "$3,997",
      image: "/placeholder.svg?height=300&width=400&text=Leadership+Retreat",
    },
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-[#DCAFA4] text-[#627F5A] hover:bg-[#DCAFA4]/90">Leadership Programs</Badge>
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-[#627F5A] leading-tight">
              Intensive Programs for
              <span className="text-[#C8A245]"> Accelerated</span> Growth
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Join our signature programs designed to fast-track your leadership development through immersive learning
              experiences, peer collaboration, and expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white px-8 py-4 text-lg" asChild>
                <Link href="/contact">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white px-8 py-4 text-lg bg-transparent"
                asChild
              >
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-[#C8A245] text-white">{program.format}</Badge>
                      <Badge variant="outline" className="border-[#627F5A] text-[#627F5A]">
                        {program.duration}
                      </Badge>
                    </div>
                    <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#627F5A]">{program.title}</h2>
                    <p className="text-xl text-gray-600 leading-relaxed">{program.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-[#C8A245]" />
                      <span className="text-gray-600">{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-[#C8A245]" />
                      <span className="text-gray-600">{program.participants}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-[#C8A245]" />
                      <span className="text-gray-600">Next: {program.nextStart}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-[#C8A245]" />
                      <span className="text-gray-600">Investment: {program.investment}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-[#627F5A]">Program Highlights:</h3>
                    <ul className="space-y-2">
                      {program.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-[#C8A245] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white" asChild>
                      <Link href="/contact">
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      className="border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>

                <div className={`relative ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    width={500}
                    height={400}
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                    <p className="text-sm font-medium text-[#627F5A]">Next Start</p>
                    <p className="text-xs text-gray-600">{program.nextStart}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">Application Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our programs are designed for committed leaders ready for transformation. Here's how to join:
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#C8A245] rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#627F5A]">Submit Application</h3>
              <p className="text-gray-600 text-sm">
                Complete our comprehensive application form and leadership assessment.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#DCAFA4] rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#627F5A]">Discovery Call</h3>
              <p className="text-gray-600 text-sm">Schedule a 30-minute call to discuss your goals and program fit.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#627F5A] rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#627F5A]">Acceptance</h3>
              <p className="text-gray-600 text-sm">
                Receive acceptance notification and secure your spot with enrollment.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#C8A245] rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#627F5A]">Begin Journey</h3>
              <p className="text-gray-600 text-sm">Start your transformational leadership development journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#C8A245] to-[#DCAFA4] text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold">Ready to Accelerate Your Leadership Growth?</h2>
            <p className="text-xl opacity-90">
              Applications are now open for our next cohort. Limited spots available.
            </p>
            <Button
              size="lg"
              className="bg-white text-[#C8A245] hover:bg-gray-100 px-12 py-4 text-xl font-bold"
              asChild
            >
              <Link href="/contact">
                Apply Today
                <ArrowRight className="ml-2 h-6 w-6" />
              </Link>
            </Button>
            <p className="text-sm opacity-75">Application deadline: February 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Footer */}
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
