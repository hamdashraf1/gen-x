import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, User, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
  const blogPosts = [
    {
      title: "The Science Behind Authentic Leadership: What Neuroscience Tells Us",
      excerpt: "Discover how brain research reveals the key to developing genuine leadership presence and influence.",
      author: "Dr. Sara Hegy",
      date: "January 15, 2025",
      readTime: "8 min read",
      category: "Leadership Science",
      image: "/placeholder.svg?height=300&width=400&text=Neuroscience+Leadership",
      slug: "science-behind-authentic-leadership",
    },
    {
      title: "From Burnout to Breakthrough: A Leader's Journey to Renewal",
      excerpt: "How one executive transformed exhaustion into energy through the Science + Soul methodology.",
      author: "Dr. Sara Hegy",
      date: "January 10, 2025",
      readTime: "6 min read",
      category: "Case Study",
      image: "/placeholder.svg?height=300&width=400&text=Leadership+Burnout",
      slug: "burnout-to-breakthrough",
    },
    {
      title: "The Hidden Cost of Inauthentic Leadership",
      excerpt: "Why leaders who don't align with their values struggle to create lasting impact.",
      author: "Dr. Sara Hegy",
      date: "January 5, 2025",
      readTime: "5 min read",
      category: "Leadership Insights",
      image: "/placeholder.svg?height=300&width=400&text=Authentic+Leadership",
      slug: "hidden-cost-inauthentic-leadership",
    },
    {
      title: "Building Executive Presence in a Virtual World",
      excerpt: "Practical strategies for commanding attention and influence in remote leadership roles.",
      author: "Dr. Sara Hegy",
      date: "December 28, 2024",
      readTime: "7 min read",
      category: "Executive Skills",
      image: "/placeholder.svg?height=300&width=400&text=Virtual+Leadership",
      slug: "executive-presence-virtual-world",
    },
    {
      title: "The GenX Leadership Advantage: Why Experience Matters More Than Ever",
      excerpt: "How Generation X leaders can leverage their unique perspective in today's workplace.",
      author: "Dr. Sara Hegy",
      date: "December 20, 2024",
      readTime: "9 min read",
      category: "Generation X",
      image: "/placeholder.svg?height=300&width=400&text=GenX+Leadership",
      slug: "genx-leadership-advantage",
    },
    {
      title: "Transforming Team Dynamics: The Science of Psychological Safety",
      excerpt: "Research-backed strategies for creating environments where teams thrive and innovate.",
      author: "Dr. Sara Hegy",
      date: "December 15, 2024",
      readTime: "10 min read",
      category: "Team Leadership",
      image: "/placeholder.svg?height=300&width=400&text=Team+Dynamics",
      slug: "transforming-team-dynamics",
    },
  ]

  const categories = [
    "All",
    "Leadership Science",
    "Case Study",
    "Leadership Insights",
    "Executive Skills",
    "Generation X",
    "Team Leadership",
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F4]">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-[#DCAFA4] text-[#627F5A] hover:bg-[#DCAFA4]/90">Leadership Insights</Badge>
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-[#627F5A] leading-tight">
              Insights for
              <span className="text-[#C8A245]"> Modern</span> Leaders
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore evidence-based insights, real-world case studies, and practical strategies to elevate your
              leadership through our Science + Soul approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white px-8 py-4 text-lg" asChild>
                <Link href="/contact">
                  Work With Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white px-8 py-4 text-lg bg-transparent"
                asChild
              >
                <Link href="/programs">View Programs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={
                  category === "All"
                    ? "bg-[#C8A245] hover:bg-[#C8A245]/90 text-white"
                    : "border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white bg-transparent"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge className="bg-[#C8A245] text-white">Featured Article</Badge>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#627F5A]">{blogPosts[0].title}</h2>
                <p className="text-xl text-gray-600 leading-relaxed">{blogPosts[0].excerpt}</p>

                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                </div>

                <Button className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white" asChild>
                  <Link href={`/blog/${blogPosts[0].slug}`}>
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="relative">
                <Image
                  src={blogPosts[0].image || "/placeholder.svg"}
                  alt={blogPosts[0].title}
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <Badge className="bg-[#DCAFA4] text-[#627F5A]">{blogPosts[0].category}</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">Latest Articles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest insights on leadership development, team dynamics, and organizational
              transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-gray-200 hover:border-[#C8A245] transition-all duration-300 hover:shadow-lg"
              >
                <div className="relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-[#C8A245] text-white">{post.category}</Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-bold text-[#627F5A] line-clamp-2 hover:text-[#C8A245] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white bg-transparent"
                    asChild
                  >
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-[#C8A245] text-[#C8A245] hover:bg-[#C8A245] hover:text-white px-8 py-4 text-lg bg-transparent"
            >
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-[#C8A245] to-[#DCAFA4] text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold">Stay Updated</h2>
            <p className="text-xl opacity-90">
              Get the latest leadership insights and exclusive content delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
              />
              <Button className="bg-white text-[#C8A245] hover:bg-gray-100 px-8 py-3 font-bold">Subscribe</Button>
            </div>
            <p className="text-sm opacity-75">No spam. Unsubscribe anytime.</p>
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
