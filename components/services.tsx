import { Car, Wrench, CreditCard, Headphones, ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Car,
    number: "01",
    title: "Vehicle Sales",
    description: "Browse our extensive collection of new and pre-owned luxury vehicles. Find your perfect match with personalized assistance."
  },
  {
    icon: Wrench,
    number: "02",
    title: "Service & Maintenance",
    description: "Keep your vehicle running at peak performance with our certified technicians and state-of-the-art service center."
  },
  {
    icon: CreditCard,
    number: "03",
    title: "Financing Solutions",
    description: "Flexible financing options with competitive rates. Our finance experts will find the perfect plan for your budget."
  },
  {
    icon: Headphones,
    number: "04",
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your automotive needs. We're here whenever you need us."
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Services</span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-balance">
            COMPREHENSIVE AUTOMOTIVE CARE
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From purchase to maintenance, we provide end-to-end automotive solutions tailored to your lifestyle.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-3xl font-bold text-muted-foreground/30">{service.number}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                <div className="mt-6 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn More</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
