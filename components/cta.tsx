import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, MapPin } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24 lg:py-32 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          {/* Content */}
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-primary-foreground text-balance">
              READY TO FIND YOUR PERFECT RIDE?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
              Visit our showroom today or schedule a test drive online. 
              Our team of experts is ready to help you find the vehicle of your dreams.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" variant="secondary" className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Schedule Test Drive
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Phone className="h-4 w-4" />
                Call Us Now
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 border border-primary-foreground/20">
            <h3 className="text-xl font-bold text-primary-foreground mb-6">Visit Our Showroom</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary-foreground mt-0.5" />
                <div>
                  <p className="text-primary-foreground font-medium">Location</p>
                  <p className="text-primary-foreground/70 text-sm">1234 Automotive Drive</p>
                  <p className="text-primary-foreground/70 text-sm">Los Angeles, CA 90210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-primary-foreground mt-0.5" />
                <div>
                  <p className="text-primary-foreground font-medium">Phone</p>
                  <p className="text-primary-foreground/70 text-sm">(555) 123-4567</p>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/70 font-medium">Hours of Operation</p>
              <p className="text-sm text-primary-foreground">Mon - Sat: 9AM - 8PM</p>
              <p className="text-sm text-primary-foreground">Sunday: 10AM - 6PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
