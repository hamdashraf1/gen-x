"use client"
import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ContactLinks } from "@/components/contact-links"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Lightbulb, TrendingUp, CheckCircle, ArrowRight, Quote } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function GenXLeadershipAcademy() {
  const [isWithGenX, setIsWithGenX] = useState(true)

  useEffect(() => {
    // Load Three.js dynamically
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
    script.onload = () => {
      const container = document.getElementById("globe-container")
      if (!container) return

      // Clear any existing content
      container.innerHTML = ""

      // Setup scene, camera, and renderer
      const scene = new (window as any).THREE.Scene()
      const camera = new (window as any).THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000,
      )
      const renderer = new (window as any).THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(container.clientWidth, container.clientHeight)
      renderer.setClearColor(0xf5f1e8, 0) // Transparent background
      container.appendChild(renderer.domElement)

      // Create Earth sphere
      const geometry = new (window as any).THREE.SphereGeometry(2, 64, 64)

      // Load Earth texture
      const textureLoader = new (window as any).THREE.TextureLoader()
      const earthTexture = textureLoader.load(
        "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
        (texture: any) => {
          console.log("Earth texture loaded successfully")
        },
        (progress: any) => {
          console.log("Loading...", progress)
        },
        (error: any) => {
          console.log("Error loading texture, using default color")
          material.color.setHex(0x87ceeb)
        },
      )

      const material = new (window as any).THREE.MeshPhongMaterial({
        map: earthTexture,
        color: 0x87ceeb,
        shininess: 30,
      })
      const earth = new (window as any).THREE.Mesh(geometry, material)
      scene.add(earth)

      // Add appropriate lighting
      const ambientLight = new (window as any).THREE.AmbientLight(0xffffff, 0.6)
      scene.add(ambientLight)

      const directionalLight = new (window as any).THREE.DirectionalLight(0xffffff, 0.8)
      directionalLight.position.set(1, 1, 1)
      scene.add(directionalLight)

      const backLight = new (window as any).THREE.DirectionalLight(0xffffff, 0.3)
      backLight.position.set(-1, -1, -1)
      scene.add(backLight)

      // Setup camera
      camera.position.z = 6

      // Control variables
      let mouseDown = false
      let mouseX = 0
      let mouseY = 0

      // Mouse events
      const onMouseDown = (event: MouseEvent) => {
        mouseDown = true
        mouseX = event.clientX
        mouseY = event.clientY
      }

      const onMouseUp = () => {
        mouseDown = false
      }

      const onMouseMove = (event: MouseEvent) => {
        if (!mouseDown) return

        const deltaX = event.clientX - mouseX
        const deltaY = event.clientY - mouseY

        earth.rotation.y += deltaX * 0.01
        earth.rotation.x += deltaY * 0.01

        mouseX = event.clientX
        mouseY = event.clientY
      }

      // Zoom
      const onWheel = (event: WheelEvent) => {
        camera.position.z += event.deltaY * 0.01
        camera.position.z = Math.max(3, Math.min(10, camera.position.z))
      }

      // Window resize
      const onResize = () => {
        if (!container) return
        camera.aspect = container.clientWidth / container.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(container.clientWidth, container.clientHeight)
      }

      // Add event listeners
      container.addEventListener("mousedown", onMouseDown)
      document.addEventListener("mouseup", onMouseUp) // Fixed: onUp -> onMouseUp
      document.addEventListener("mousemove", onMouseMove)
      container.addEventListener("wheel", onWheel)
      window.addEventListener("resize", onResize)

      // Animation loop
      function animate() {
        requestAnimationFrame(animate)

        // Slow automatic rotation
        earth.rotation.y += 0.002

        renderer.render(scene, camera)
      }

      animate()

      // Cleanup function
      return () => {
        container.removeEventListener("mousedown", onMouseDown)
        document.removeEventListener("mouseup", onMouseUp) // Fixed: onUp -> onMouseUp
        document.removeEventListener("mousemove", onMouseMove)
        container.removeEventListener("wheel", onWheel)
        window.removeEventListener("resize", onResize)
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement)
        }
      }
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF8F4] pt-20">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 lg:py-20 relative overflow-hidden" style={{ backgroundColor: "#FAF8F4" }}>
        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Content Section */}
            <div className="space-y-8">
              {/* Small Badge */}
              <div className="flex items-center space-x-2 text-sm text-[#627F5A]">
                <div className="w-6 h-6 bg-[#C8A245] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">🎓</span>
                </div>
                <span className="font-medium">Join GenX Leadership Academy</span>
              </div>

              <div className="space-y-6">
                <h1
                  className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold text-[#627F5A] leading-tight"
                  style={{ fontSize: "3rem" }}
                >
                  Leadership That Begins Within — and Scales Beyond.
                </h1>
                <h2
                  className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-[#627F5A] leading-tight"
                  style={{ fontSize: "2rem" }}
                >
                  Executive Coaching, Leadership Development & Consulting for Global High-Achievers
                </h2>
                <h3
                  className="font-serif text-xl lg:text-2xl font-bold text-[#627F5A] leading-tight"
                  style={{ fontSize: "1.5rem" }}
                >
                  🎯 "Our Leadership stands for our clients: {"\n"}
                  We help them: 1. Lead with Vision. {"\n"}
                  2. Influence with Integrity. {"\n"}
                  3. Scale with Strategy. {"\n"}
                  We enable Legacy-Level Impact ."
                </h3>
                <p
                  className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl"
                  style={{ fontSize: "1rem" }}
                >
                  At GenX Leadership Academy, we help executives, expats, and organizations unlock clarity, lead with
                  influence, by gaining radical clarity, mastering leadership of SELF, and leading with authenticity to
                  scale their impact— we deliver on our promise through coaching grounded in science and soul,
                  leadership coaching, corporate training, and consulting programs trusted across 10+ countries.
                </p>
              </div>

              {/* Cohort Information */}
              <div className="space-y-3">
                <p className="text-gray-500 font-medium" style={{ fontSize: "1rem" }}>
                  Clarity starts with a conversation.
                </p>
              </div>

              {/* Apply Button */}
              <div>
                <Button
                  size="lg"
                  className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white px-8 py-4 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{ fontSize: "1rem" }}
                  asChild
                >
                  <Link href="/contact">Book a free 1:1 call</Link>
                </Button>
              </div>
            </div>

            {/* Right Side - Animated Photo Grid */}
            <div className="relative h-[80vh] overflow-hidden">
              <div className="grid grid-cols-2 gap-4 h-full">
                {/* Column 1 - Scrolling Up */}
                <div className="relative overflow-hidden">
                  <div className="flex flex-col space-y-4 animate-float-up">
                    {/* Original set of photos */}
                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Eva"
                          alt="Eva"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Eva</h4>
                        <p className="text-sm opacity-90">Center Manager, MAFINEX, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Aya"
                          alt="Aya"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Aya</h4>
                        <p className="text-sm opacity-90">Senior Research, Bosch, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Pedro"
                          alt="Pedro"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Pedro</h4>
                        <p className="text-sm opacity-90">Agency Founder, Austria</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Omar"
                          alt="Omar"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Omar</h4>
                        <p className="text-sm opacity-90">Scientist - Grünenthal Group, Germany</p>
                      </div>
                    </div>

                    {/* Duplicate set for seamless loop */}
                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Eva"
                          alt="Eva"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Eva</h4>
                        <p className="text-sm opacity-90">Center Manager, MAFINEX, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Aya"
                          alt="Aya"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Aya</h4>
                        <p className="text-sm opacity-90">Senior Research, Bosch, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Pedro"
                          alt="Pedro"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Pedro</h4>
                        <p className="text-sm opacity-90">Agency Founder, Austria</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Omar"
                          alt="Omar"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Omar</h4>
                        <p className="text-sm opacity-90">Scientist - Grünenthal Group, Germany</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2 - Scrolling Down */}
                <div className="relative overflow-hidden">
                  <div className="flex flex-col space-y-4 animate-float-down">
                    {/* Original set of photos */}
                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Marwa"
                          alt="Marwa"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Marwa</h4>
                        <p className="text-sm opacity-90">Accessibility Manager, Amazon, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Esraa"
                          alt="Esraa"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Esraa</h4>
                        <p className="text-sm opacity-90">Data Management, KSA</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Martin"
                          alt="Martin"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Martin</h4>
                        <p className="text-sm opacity-90">Tech and Entrepreneurship, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Tarek+Abou+el+Eiein"
                          alt="Tarek Abou el Eiein"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Tarek Abou el Eiein</h4>
                        <p className="text-sm opacity-90">Country Lead, Organon, Egypt</p>
                      </div>
                    </div>

                    {/* Duplicate set for seamless loop */}
                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Marwa"
                          alt="Marwa"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Marwa</h4>
                        <p className="text-sm opacity-90">Accessibility Manager, Amazon, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Esraa"
                          alt="Esraa"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Esraa</h4>
                        <p className="text-sm opacity-90">Data Management, KSA</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Martin"
                          alt="Martin"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Martin</h4>
                        <p className="text-sm opacity-90">Tech and Entrepreneurship, Germany</p>
                      </div>
                    </div>

                    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <Image
                          src="/placeholder.svg?height=256&width=256&text=Tarek+Abou+el+Eiein"
                          alt="Tarek Abou el Eiein"
                          width={256}
                          height={256}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 bg-black/80 text-white">
                        <h4 className="font-bold text-lg">Tarek Abou el Eiein</h4>
                        <p className="text-sm opacity-90">Country Lead, Organon, Egypt</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#FAF8F4] to-transparent z-10 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#FAF8F4] to-transparent z-10 pointer-events-none"></div>
            </div>
          </div>
        </div>

        {/* Custom CSS for seamless infinite animations */}
        <style jsx>{`
          @keyframes float-up {
            from { transform: translateY(0%); }
            to { transform: translateY(-50%); }
          }

          @keyframes float-down {
            from { transform: translateY(-50%); }
            to { transform: translateY(0%); }
          }

          .animate-float-up {
            animation: float-up 40s linear infinite;
          }

          .animate-float-down {
            animation: float-down 50s linear infinite;
          }

          /* Pause animation on hover */
          .animate-float-up:hover,
          .animate-float-down:hover {
            animation-play-state: paused;
          }

          /* Mobile responsiveness */
          @media (max-width: 1024px) {
            .animate-float-up {
              animation-duration: 30s;
            }
            .animate-float-down {
              animation-duration: 35s;
            }
          }

          @media (max-width: 768px) {
            .animate-float-up {
              animation-duration: 25s;
            }
            .animate-float-down {
              animation-duration: 30s;
            }
          }
        `}</style>
      </section>

      {/* Founder Bio Section */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=400"
                alt="Dr. Sara Hegy - Founder of GenX Leadership Academy"
                width={400}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-[#C8A245] text-white p-4 rounded-xl">
                <p className="font-bold">PhD Scientist</p>
                <p className="text-sm">TV Speaker</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <Badge className="bg-[#DCAFA4] text-[#627F5A]">Meet the Founder</Badge>
                <h2 className="font-serif text-4xl font-bold text-[#627F5A]">Dr. Sara Hegy</h2>
                <p className="text-xl text-[#C8A245] font-medium">
                  Award-Winning Scientist | Trusted Leadership Coach | PhD in Science from Heidelberg University | €2.7M
                  grant project lead | Featured Speaker at International Events | 🎤Seen on TV
                </p>
              </div>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  With a PhD from Heidelberg and over €2.7M in NIH-funded research, Dr. Sara Hegy brings a unique blend
                  of scientific rigor and intuitive coaching to leadership development.
                </p>
                <p>
                  Having worked with leaders across 10+ countries, Sara has been featured on television and recognized
                  for her innovative approach to leadership transformation that combines neuroscience with soul-centered
                  coaching.
                </p>
                <p>
                  Her mission is to help leaders step into their authentic power and create legacy-level impact in their
                  organizations and communities.
                </p>
              </div>

              <Button className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white" asChild>
                <Link href="/about">
                  Meet Sara Hegy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=400&text=Professional+Sara+Training"
                alt="Dr. Sara Hegy - Professional Training Scene"
                width={400}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-[#C8A245] text-white p-4 rounded-xl">
                <p className="font-bold">PhD Scientist</p>
                <p className="text-sm">TV Speaker</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-[#C8A245]">At a glance:</h3>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#627F5A]">
                  Known for blending structure with soul, clarity with compassion.
                </h2>
                <h3 className="text-lg text-[#C8A245] font-medium">
                  Award-Winning Scientist | Trusted Leadership Coach | PhD in Science from Heidelberg University | €2.7M
                  grant project lead | Featured Speaker at International Events | 🎤Seen on TV
                </h3>
              </div>

              {/* TV Logos */}
              <div className="flex flex-wrap gap-4 items-center">
                <div className="w-16 h-12 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-2">
                  <Image
                    src="/images/sky-news.jpeg"
                    alt="Sky News"
                    width={60}
                    height={40}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="w-16 h-12 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-2">
                  <Image
                    src="/images/al-jazeera.png"
                    alt="Al Jazeera"
                    width={60}
                    height={40}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="w-16 h-12 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-2">
                  <Image
                    src="/images/nile-tv.jpg"
                    alt="Nile TV"
                    width={60}
                    height={40}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>

              {/* Awards Section */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#627F5A]">Awards:</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <Image
                      src="/placeholder.svg?height=100&width=100&text=Award+1"
                      alt="Award 1"
                      width={100}
                      height={100}
                      className="w-full h-20 object-contain"
                    />
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <Image
                      src="/placeholder.svg?height=100&width=100&text=Award+2"
                      alt="Award 2"
                      width={100}
                      height={100}
                      className="w-full h-20 object-contain"
                    />
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <Image
                      src="/placeholder.svg?height=100&width=100&text=Award+3"
                      alt="Award 3"
                      width={100}
                      height={100}
                      className="w-full h-20 object-contain"
                    />
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <Image
                      src="/placeholder.svg?height=100&width=100&text=Award+4"
                      alt="Award 4"
                      width={100}
                      height={100}
                      className="w-full h-20 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Leadership Reach */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">Global Leadership Reach</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Image
                  src={`/ceholder-svg-height-250-width-200-text-celebrity-.jpg?height=250&width=200&text=Celebrity+${index + 1}`}
                  alt={`Sara with Celebrity ${index + 1}`}
                  width={200}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-600 text-center">Sara with Celebrity {index + 1}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-16">
            {/* Interactive Globe */}
            <div className="relative h-96 bg-gradient-to-br from-[#FAF8F4] to-[#F0F0F0] rounded-2xl overflow-hidden">
              <div id="globe-container" className="w-full h-full"></div>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#C8A245]">
                <p className="text-gray-700 italic mb-3">
                  "I don't find it easy to open up, but Sara created a space where I felt safe, guided, and supported."
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Therese Van Alten, German</p>
              </div>

              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#DCAFA4]">
                <p className="text-gray-700 italic mb-3">
                  "Sara made time for me when I was completely lost. Her support gave me the courage to take my first
                  steps again."
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Nouran Hassanien, Egyptian</p>
              </div>

              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#627F5A]">
                <p className="text-gray-700 italic mb-3">
                  "I didn't trust coaches after a bad experience—until I worked with Sara. She helped me quickly,
                  effectively, and genuinely."
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Ruby Henderson, Irish</p>
              </div>

              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#C8A245]">
                <p className="text-gray-700 italic mb-3">
                  "Sara is brilliant! She guided me through both career clarity and confidence, offering encouragement I
                  had never received before."
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Yuan, Chinese</p>
              </div>

              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#DCAFA4]">
                <p className="text-gray-700 italic mb-3">
                  "THE POWER OF VISIONARY LEADERSHIP! Thank you Sara that you opened my eyes to this magic!"
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Chat, Filipina</p>
              </div>

              <div className="bg-[#FAF8F4] p-6 rounded-xl border-l-4 border-[#627F5A]">
                <p className="text-gray-700 italic mb-3">
                  "Sara's warmth and empathy make every session uplifting. She helped me discover hidden strengths and
                  potential I never knew I had. She truly cares."
                </p>
                <p className="text-sm font-bold text-[#627F5A]">- Yemisrach, Ethiopian</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sara with Celebrities Gallery */}

      {/* Our Partners */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">BRANDS that WE LOVE!!</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              We believe in the power of doing business in partnership NOT in silo. We also believe in synergy and
              collaboration. Below you'll find the list of partners and businesses who contributed to where we are
              today. Join them and become one of our success sponsors.
            </p>
          </div>

          <div className="space-y-12">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-[#627F5A] mb-8">In Germany:</h3>

              <div className="bg-[#FAF8F4] p-8 rounded-2xl border-2 border-[#C8A245]/20 hover:border-[#C8A245] transition-all duration-300">
                <div className="flex items-center justify-center space-x-6">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-[#C8A245]">ITCS</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-xl font-bold text-[#627F5A] mb-2">
                      <a
                        href="https://it-cs.io/en/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C8A245] transition-colors"
                      >
                        ITCS
                      </a>
                    </h4>
                    <p className="text-gray-600">
                      We love the ITCS team because not only do they work so light and collaboratively, we love their
                      strong team spirit! Definitely, check them out if you're in the tech field +/- expat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <p className="text-gray-600 font-medium">
              💼 Trusted by senior executives in Healthcare, Tech, Academia, NGOs and other sectors.
            </p>

            {/* Scrolling Media Logos */}
            <div className="relative">
              <div className="flex animate-scroll space-x-8 items-center">
                {/* First set of logos */}
                <div className="flex space-x-8 items-center min-w-max">
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/sky-news.jpeg"
                      alt="Sky News Arabic"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-masry-al-youm.png"
                      alt="Al Masry Al Youm"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/nile-tv.jpg"
                      alt="Nile TV"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/rt.png"
                      alt="RT Arabic"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/radio-masr.jpeg"
                      alt="Radio Masr"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-arabiya.png"
                      alt="Al Arabiya"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-jazeera.png"
                      alt="Al Jazeera"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/wdr.png"
                      alt="WDR"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/extra-news.png"
                      alt="Extra News"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-hayat.png"
                      alt="Al Hayat"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/dmc.png"
                      alt="DMC"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-shorouk.png"
                      alt="Al Shorouk"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-watan.png"
                      alt="Al Watan"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </div>

                {/* Duplicate set for seamless loop */}
                <div className="flex space-x-8 items-center min-w-max">
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/sky-news.jpeg"
                      alt="Sky News Arabic"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-masry-al-youm.png"
                      alt="Al Masry Al Youm"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/nile-tv.jpg"
                      alt="Nile TV"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/rt.png"
                      alt="RT Arabic"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/radio-masr.jpeg"
                      alt="Radio Masr"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-arabiya.png"
                      alt="Al Arabiya"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-jazeera.png"
                      alt="Al Jazeera"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/wdr.png"
                      alt="WDR"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/extra-news.png"
                      alt="Extra News"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-hayat.png"
                      alt="Al Hayat"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/dmc.png"
                      alt="DMC"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-shorouk.png"
                      alt="Al Shorouk"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-32 h-20 bg-white rounded-lg shadow-md border border-gray-100 flex items-center justify-center p-3 hover:shadow-lg transition-all duration-300">
                    <Image
                      src="/images/al-watan.png"
                      alt="Al Watan"
                      width={120}
                      height={60}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Gradient overlays for smooth edges */}
              <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
              <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <span>✨ Featured in 10+ countries</span>
              <span>🎓 PhD from Heidelberg</span>
              <span>💰 €2.7M NIH-funded project</span>
              <span>📺 Seen on TV</span>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section - Stacked Cards */}
      <section id="services" className="py-20 bg-[#FAF8F4] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">
              Leadership Reinvented for a New Era
            </h2>
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#627F5A]">
              🧭 Executive Coaching, Corporate Training & Consulting That Drive Real Leadership Growth
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At GenX Leadership Academy, we deliver executive coaching for individuals, corporate training programs for
              organizations, and consulting services for companies seeking measurable transformation in leadership,
              diversity and inclusion, and learning & development (L&D).
            </p>
          </div>

          {/* Stacked Cards Container */}
          <div className="max-w-4xl mx-auto relative h-[600px] flex items-center justify-center">
            {/* Card 1 - Individual Coaching (B2C) */}
            <div className="absolute w-80 h-96 group cursor-pointer transition-all duration-700 hover:z-30 hover:scale-105 hover:-translate-y-4 z-20 transform -translate-x-32 -translate-y-8 rotate-[-8deg] hover:rotate-[-2deg]">
              <div className="w-full h-full bg-white rounded-2xl shadow-2xl border-2 border-[#627F5A]/20 hover:border-[#627F5A] transition-all duration-300 overflow-hidden">
                {/* Card Image Section */}
                <div className="h-48 bg-gradient-to-br from-[#627F5A] to-[#627F5A]/80 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Image
                    src="/placeholder.svg?height=200&width=320"
                    alt="Corporate Training"
                    width={320}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-[#627F5A]">
                    B2C – Executive Coaching for Visionary Leaders, High-Achievers & Expats
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Cut through noise, rediscover your vision, and align identity with strategy.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>1:1 Executive Coaching</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Group Coaching (2x/year)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Vision-driven identity work</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Soul + science-based frameworks</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2 - Corporate Training (B2B) - Center Card */}
            <div className="absolute w-80 h-96 group cursor-pointer transition-all duration-700 hover:z-30 hover:scale-105 hover:-translate-y-4 z-10 transform translate-y-4 rotate-[2deg] hover:rotate-0">
              <div className="w-full h-full bg-white rounded-2xl shadow-2xl border-2 border-[#C8A245]/20 hover:border-[#C8A245] transition-all duration-300 overflow-hidden">
                {/* Card Image Section */}
                <div className="h-48 bg-gradient-to-br from-[#C8A245] to-[#C8A245]/80 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Image
                    src="/placeholder.svg?height=200&width=320"
                    alt="Individual Coaching"
                    width={320}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-[#C8A245]">
                    B2B – 🏢 Corporate Training, Consultation Services & Leadership Development for Organizations
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Shift mindsets, embed leadership culture, and build resilient systems.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Team performance & leadership development</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Executive presence & influence</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Storytelling with practical insights</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Vision-aligned decision-making</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 3 - Leadership Development */}
            <div className="absolute w-80 h-96 group cursor-pointer transition-all duration-700 hover:z-30 hover:scale-105 hover:-translate-y-4 z-20 transform translate-x-32 translate-y-8 rotate-[8deg] hover:rotate-[2deg]">
              <div className="w-full h-full bg-white rounded-2xl shadow-2xl border-2 border-[#DCAFA4]/20 hover:border-[#DCAFA4] transition-all duration-300 overflow-hidden">
                {/* Card Image Section */}
                <div className="h-48 bg-gradient-to-br from-[#DCAFA4] to-[#DCAFA4]/80 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Image
                    src="/placeholder.svg?height=200&width=320"
                    alt="Leadership Development"
                    width={320}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Lightbulb className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-[#DCAFA4]">B2B – Workshops, Retreats, Keynotes</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Events that deliver human-centered, strategic, high-impact leadership experiences.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Interactive workshops (leadership, D&I, EQ)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Cross-cultural sessions for expat teams</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>(Women's) leadership retreats</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#C8A245]" />
                      <span>Keynotes that shift mindsets & inspire action</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#C8A245]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-32 h-32 bg-[#DCAFA4]/10 rounded-full blur-3xl"></div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16">
            <Button size="lg" className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-white px-8 py-4 text-lg" asChild>
              <Link href="/contact">
                Book Your 1:1 Coaching Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#627F5A] text-[#627F5A] hover:bg-[#627F5A] hover:text-white px-8 py-4 text-lg bg-transparent"
              asChild
            >
              <Link href="/contact">Request B2B Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* GenX Signature Method */}
      <section id="method" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">
              ✨ A Signature Framework Trusted by 70+ Visionary Leaders Worldwide
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              that integrates neuroscience, identity coaching, leadership strategy, and inclusion practices into
              measurable transformation.
            </p>
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#627F5A]">
              The GenX Leadership Ascension Path™
            </h3>
          </div>

          <div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-[#C8A245] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-[#627F5A]">Clarify Your SELF Leadership Identity</h3>
                <p className="text-gray-600 leading-relaxed">
                  Unearth your innate strengths, core values, and personal vision. This step is about building radical
                  self-awareness, activating SELF-leadership, and grounding you in your most empowered identity.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-[#DCAFA4] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-[#627F5A]">Master the Laws of High Performance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Leverage evidence-based principles from behavioral and performance science to elevate your quality of
                  enjoyment, clarity at times of change, and strategic execution under pressure.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-[#627F5A] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-[#627F5A]">Integrate Vision & Inner Alignment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Embody Freedom and align your goals, daily behaviors, and leadership presence with a crystal-clear,
                  emotionally compelling long-term vision. Your most authentic values becomes your compass. – Integrate
                  mind, body, and purpose to lead with authenticity and calm.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-[#C8A245] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-[#627F5A]">
                  Activate Influence & Executive Presence
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Learn to lead with charisma, authenticity, and intention. This is where we refine your being,
                  communication, emotional intelligence, and power dynamics mastery in a way that helps you create
                  impact.
                </p>
              </div>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-[#DCAFA4] rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-white">5</span>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-[#627F5A]">Design Your Legacy</h3>
                <p className="text-gray-600 leading-relaxed">
                  Define the enduring difference you want to create—in your industry, your community, and your life. We
                  craft the systems, mindset, and message that support legacy-level leadership.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 p-6 bg-[#FAF8F4] rounded-2xl">
            <p className="text-gray-600 italic">
              Built on Dr. Sara Hegy's science + soul methodology, this framework fuses neuroscience, behavioral
              psychology, identity work, and executive coaching—delivering deep transformation with structured strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Why GenX Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">
              Why Executives & Organizations trust GenX Leadership Academy
            </h2>
            <p className="text-xl text-gray-600">
              🧭 Coaching That Combines Vision, Neuroscience, Innovation and Real-World Growth
            </p>
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#627F5A]">
              🌱 We Don't Just Teach Leadership. We Transform How You See Yourself.
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="grid md:grid-cols-1 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#C8A245]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">🧠</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">
                      Rooted in science, not buzzwords, academic textbooks or generic advice
                    </h3>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#DCAFA4]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">Grounded in vision, not hustle</h3>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#627F5A]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">🤝</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">
                      Permission-based coaching at every step— we ask, never assume
                    </h3>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#C8A245]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">🌍</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">
                      Emotionally intelligent frameworks for diverse, global leaders
                    </h3>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#DCAFA4]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">📊</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">
                      Measurable ROI from coaching & training
                    </h3>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#627F5A]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">❤️</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#627F5A] mb-2">
                      Designed for humans, honoring each background and experience
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=400&text=Dr.+Sara+Speaking+at+Conference"
                alt="Dr. Sara Hegy speaking at conference"
                width={400}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-sm">
                <Quote className="h-6 w-6 text-[#C8A245] mb-2" />
                <p className="text-sm text-gray-700 italic leading-relaxed">
                  "The quality of your life is directly proportional to the quality of questions you ask everyday to
                  yourself and to your environment. Our job is to help you ask better questions."
                </p>
                <p className="text-xs text-[#627F5A] font-bold mt-2">- Dr Sara Hegy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Results */}
      <section id="results" className="py-20 bg-[#FAF8F4]">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#627F5A]">
              Real Stories. Real Transformation.
            </h2>
            <p className="text-xl text-gray-600">See how leaders have transformed their impact and influence.</p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "I am delighted to share my deep appreciation for Sara's exceptional leadership coaching. Communication was never my strongest skill, yet through our sessions, I realized how pivotal it is for success. With her expertise, Sara provided a systematic approach to communication that I can now apply in any context. She also helped me clarify my thoughts, which allowed me to overcome obstacles that had long hindered my progress. As a result, I've resolved numerous challenging situations that would have otherwise remained unresolved. Sara's guidance has been transformative for my leadership journey.",
                author: "Marwa Ali Reda",
                role: "Senior Leadership @Amazon",
              },
              {
                quote:
                  "I started my first three-month coaching program with Sara to grow in my career, and she gave me every tool I needed—confidence, communication skills, and the courage to overcome fears. But the transformation didn't stop there. As a mother of two, I often struggled with communicating with my daughters, especially my older one. I extended the program for another three months, and Sara guided me in becoming a better listener and even a coach to my daughter. She also offered her direct support to my daughter, helping her grow in confidence and bridging the communication gap between us. I wholeheartedly recommend Sara to anyone who wants to enhance their career, strengthen their relationships, and live a more intentional life.",
                author: "Aya Ahmed",
                role: "Midlevel Leadership @Bosch, Germany",
              },
              {
                quote:
                  "I had the pleasure of being coached by Sara, and it was a truly eye-opening experience. She assessed what I needed, guided me step by step, and helped me solve problems that had been holding me back from pursuing my dream job. What struck me most is how genuine she is—I never felt like just a client. Instead, I felt her sincere desire to see me succeed. She taught me new skills in job searching, pitching, networking, and introducing myself confidently in interviews and conferences. And throughout, she never criticized me, which made me open up more and more. Whenever I need coaching again, Sara will be my first choice. I highly recommend her to anyone looking for career coaching.",
                author: "Shimaa Darwish",
                role: "Expat Researcher @ FAU University, Germany",
              },
              {
                quote:
                  "Sara is a true innovator—her energy and drive to understand challenges before creating solutions make her stand out.",
                author: "Karl Thomas",
                role: "Leadership Consultant, Ireland",
              },
              {
                quote:
                  "I joined one of Sara's leadership development programs, and she provided a structured, judgment-free space to explore my situation and discover new ways of achieving what truly matters to me. She used powerful questions and deep listening to uncover roadblocks I hadn't noticed before. It was eye-opening to realize how many tools and resources are available to help us make better decisions and positively impact our lives. After coaching with Sara, I became better at describing myself, started having more powerful conversations with my boss, and learned to recognize when I was reacting instead of taking intentional action. Sara continues to check in on me, reminding me of the powerful techniques she shared. Her kindness, structure, and dedication have had a lasting impact.",
                author: "Dina Mostafa",
                role: "Researcher, Netherlands",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 border-2 border-[#C8A245]/20 hover:border-[#C8A245] transition-all duration-300"
              >
                <CardContent className="p-0 space-y-4">
                  <Quote className="h-8 w-8 text-[#C8A245]" />
                  <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="space-y-2">
                    <p className="font-bold text-[#627F5A]">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section - Interactive Toggle */}
      <section className="py-20 bg-[#FAF8F4] text-gray-800 relative overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center space-y-12 mb-20">
            <h2 className="font-serif text-4xl lg:text-6xl font-bold leading-tight text-gray-900">
              What Changes When You Work With GenX Leadership Academy?
            </h2>

            {/* Interactive Toggle Switch */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <button
                  onClick={() => setIsWithGenX(!isWithGenX)}
                  className="w-20 h-10 bg-gray-300 rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C8A245]"
                >
                  <div
                    className={`w-8 h-8 rounded-full transition-all duration-300 shadow-lg ${
                      isWithGenX ? "bg-[#C8A245] transform translate-x-10" : "bg-white transform translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>
            </div>

            {/* Dynamic Description Text */}
            <div className="max-w-4xl mx-auto space-y-4">
              {isWithGenX ? (
                <>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    When you choose to work with GenX Leadership Academy, you're choosing a partnership built on proven
                    strategies that include deep understanding of your individual needs and sustainable transformation.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Your goals become our mission, and we work together to achieve effective and lasting results through
                    our comprehensive approach and building distinguished personal relationships.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    Without GenX Leadership Academy, many leaders find themselves struggling with the same recurring
                    challenges, lacking the structured support and proven methodologies needed for sustainable growth.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    The absence of our comprehensive approach often leads to temporary fixes, ongoing frustration, and
                    missed opportunities for meaningful transformation and lasting impact.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Three Cards - Dynamic Content */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* B2B Results Card */}
            <div className="relative group">
              <div
                className={`bg-white rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 shadow-lg ${
                  isWithGenX ? "border-gray-200 hover:border-[#627F5A]" : "border-red-200 hover:border-red-400"
                }`}
              >
                {/* Icon Circle */}
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 transition-colors duration-300 ${
                    isWithGenX ? "bg-[#627F5A] group-hover:bg-[#C8A245]" : "bg-red-500 group-hover:bg-red-400"
                  }`}
                >
                  {isWithGenX ? (
                    <Users className="h-10 w-10 text-white" />
                  ) : (
                    <Users className="h-10 w-10 text-white opacity-70" />
                  )}
                </div>

                <div className="text-center space-y-6">
                  <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">B2B Results</h3>

                  <div className="space-y-4">
                    <div className="text-center">
                      <p
                        className={`text-lg leading-relaxed ${isWithGenX ? "text-[#627F5A] font-semibold" : "text-red-500 font-semibold"}`}
                      >
                        {isWithGenX
                          ? "Confident, strategic leadership decisions, Aligned, influential teams, Stronger company culture & performance"
                          : "Leadership fatigue, unclear direction, Team friction and miscommunication, lost profits"}
                      </p>
                    </div>

                    {!isWithGenX && (
                      <div className="text-center pt-2">
                        <p className="text-gray-500 text-base">Struggling without proper guidance</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* B2C Results Card */}
            <div className="relative group">
              <div
                className={`bg-white rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 shadow-lg ${
                  isWithGenX ? "border-gray-200 hover:border-[#DCAFA4]" : "border-red-200 hover:border-red-400"
                }`}
              >
                {/* Icon Circle */}
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 transition-colors duration-300 ${
                    isWithGenX ? "bg-[#DCAFA4] group-hover:bg-[#C8A245]" : "bg-red-500 group-hover:bg-red-400"
                  }`}
                >
                  {isWithGenX ? (
                    <Target className="h-10 w-10 text-white" />
                  ) : (
                    <Target className="h-10 w-10 text-white opacity-70" />
                  )}
                </div>

                <div className="text-center space-y-6">
                  <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">B2C Results</h3>

                  <div className="space-y-4">
                    <div className="text-center">
                      <p
                        className={`text-lg leading-relaxed ${isWithGenX ? "text-[#627F5A] font-semibold" : "text-red-500 font-semibold"}`}
                      >
                        {isWithGenX
                          ? "Clear identity and purpose, Magnetic personal brand, Renewed motivation and drive"
                          : "Sleepwalking through life, Burnout, self-doubt, Stalled personal and career growth, spiritual disconnect from one's soul"}
                      </p>
                    </div>

                    {!isWithGenX && (
                      <div className="text-center pt-2">
                        <p className="text-gray-500 text-base">Lack of direction and purpose</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Long-term Impact Card */}
            <div className="relative group">
              <div
                className={`bg-white rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 shadow-lg ${
                  isWithGenX ? "border-gray-200 hover:border-[#C8A245]" : "border-red-200 hover:border-red-400"
                }`}
              >
                {/* Icon Circle */}
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 transition-colors duration-300 ${
                    isWithGenX ? "bg-[#C8A245] group-hover:bg-[#627F5A]" : "bg-red-500 group-hover:bg-red-400"
                  }`}
                >
                  {isWithGenX ? (
                    <TrendingUp className="h-10 w-10 text-white" />
                  ) : (
                    <TrendingUp className="h-10 w-10 text-white opacity-70 transform rotate-180" />
                  )}
                </div>

                <div className="text-center space-y-6">
                  <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Long-term Impact</h3>

                  <div className="space-y-4">
                    <div className="text-center">
                      <p
                        className={`text-lg leading-relaxed ${isWithGenX ? "text-[#627F5A] font-semibold" : "text-red-500 font-semibold"}`}
                      >
                        {isWithGenX ? "Legacy-level transformation" : "Temporary fixes, recurring issues"}
                      </p>
                    </div>

                    {!isWithGenX && (
                      <div className="text-center pt-2">
                        <p className="text-gray-500 text-base">Stuck in endless cycles</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Call to Action */}
          <div className="text-center mt-16">
            {isWithGenX ? (
              <Button
                size="lg"
                className="bg-[#C8A245] hover:bg-[#C8A245]/90 text-black font-bold px-12 py-4 text-lg rounded-full hover:transform hover:scale-105 transition-all duration-300 shadow-lg"
                asChild
              >
                <Link href="/contact">
                  Experience the GenX Difference
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => setIsWithGenX(true)}
                className="bg-red-600 hover:bg-[#C8A245] text-white font-bold px-12 py-4 text-lg rounded-full hover:transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Don't Let This Be Your Reality - Choose GenX
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
          </div>

          {/* Background decorative elements */}
          <div
            className={`absolute top-20 left-10 w-32 h-32 rounded-full blur-3xl transition-colors duration-500 ${
              isWithGenX ? "bg-[#C8A245]/10" : "bg-red-500/10"
            }`}
          ></div>
          <div
            className={`absolute bottom-20 right-10 w-40 h-40 rounded-full blur-3xl transition-colors duration-500 ${
              isWithGenX ? "bg-[#DCAFA4]/10" : "bg-red-500/10"
            }`}
          ></div>
        </div>
      </section>

      {/* Final CTA Block */}
      <section className="py-20 bg-gradient-to-r from-[#C8A245] to-[#DCAFA4] text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold">
              Three Ways to Start Your Transformation Today. Pick yours!
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💖🧭</span>
                </div>
                <h3 className="font-serif text-2xl font-bold">Need to discover happiness, fulfillment and freedom?</h3>
                <p className="text-xl opacity-90">Let's create your best conversation yet.</p>
                <Button
                  size="lg"
                  className="bg-white text-[#C8A245] hover:bg-gray-100 px-12 py-4 text-xl font-bold"
                  asChild
                >
                  <a href="https://www.sarahegy.com/careerservices" target="_blank" rel="noopener noreferrer">
                    Let Sara lead you to your transformation
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </a>
                </Button>
              </div>

              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊👥</span>
                </div>
                <h3 className="font-serif text-2xl font-bold">Need expert guidance for your leadership team?</h3>
                <p className="text-xl opacity-90">Let's co-design your next-level leadership strategy.</p>
                <Button
                  size="lg"
                  className="bg-white text-[#C8A245] hover:bg-gray-100 px-12 py-4 text-xl font-bold"
                  asChild
                >
                  <a href="https://www.sarahegy.com/businessservices" target="_blank" rel="noopener noreferrer">
                    Let Sara Hegy Consult You
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </a>
                </Button>
              </div>

              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎤💡</span>
                </div>
                <h3 className="font-serif text-2xl font-bold">Need speakers for your next engagement?</h3>
                <p className="text-xl opacity-90">
                  Let's custom-tailor our wisdom, science and energy to your audience
                </p>
                <Button
                  size="lg"
                  className="bg-white text-[#C8A245] hover:bg-gray-100 px-12 py-4 text-xl font-bold"
                  asChild
                >
                  <a href="https://www.sarahegy.com/workshopservices" target="_blank" rel="noopener noreferrer">
                    Let Sara Hegy charm and inspire your team
                    <ArrowRight className="ml-2 h-6 w-6" />
                  </a>
                </Button>
              </div>
            </div>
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
              <p className="text-gray-300 text-sm">
                Unlock clarity. Lead with influence. Scale your impact. Coaching grounded in science and soul.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Explore</h4>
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
                <Link href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Connect</h4>
              <div className="space-y-2 text-sm">
                <Link href="/executive-coaching" className="block text-gray-300 hover:text-white transition-colors">
                  Executive Coaching
                </Link>
                <Link href="/corporate-training" className="block text-gray-300 hover:text-white transition-colors">
                  Corporate Training
                </Link>
                <Link href="/leadership-retreats" className="block text-gray-300 hover:text-white transition-colors">
                  Leadership Retreats
                </Link>
                <Link href="/speaking" className="block text-gray-300 hover:text-white transition-colors">
                  Speaking
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Follow Us</h4>
              <ContactLinks variant="footer" showLabels={true} />
            </div>
          </div>

          <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-300">
            <p>© GenX Leadership Academy 2025 · All Rights Reserved</p>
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
