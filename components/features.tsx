import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Shield, Award, Wrench, Clock, ArrowRight } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Certified Pre-Owned",
    description: "Every vehicle undergoes a rigorous 150-point inspection for your peace of mind."
  },
  {
    icon: Award,
    title: "Premium Selection",
    description: "Handpicked luxury vehicles from the world's most prestigious manufacturers."
  },
  {
    icon: Wrench,
    title: "Full Service Center",
    description: "Expert technicians and genuine parts for comprehensive maintenance and repairs."
  },
  {
    icon: Clock,
    title: "Flexible Financing",
    description: "Competitive rates and customized payment plans tailored to your needs."
  },
]

export function Features() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/images/interior.jpg"
                alt="Luxury car interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-card border border-border rounded-lg p-6 shadow-2xl max-w-xs">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">01 / 06</p>
                  <p className="text-sm text-muted-foreground">Award Winning Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Why Choose Us</span>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-balance">
              SPACE, COMFORT, SIMPLICITY.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              The experience celebrates personal space and comfort with an intuitive feel 
              that's elegantly simple yet memorable, and above all else, useful.
            </p>

            {/* Features Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" className="gap-2">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
