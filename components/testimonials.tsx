import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Business Executive",
    initials: "MC",
    rating: 5,
    content: "The team at Velocity Motors made my car buying experience exceptional. From the moment I walked in, I felt valued. Found my dream car at a great price."
  },
  {
    name: "Sarah Williams",
    role: "Tech Entrepreneur",
    initials: "SW",
    rating: 5,
    content: "Outstanding service from start to finish. Their financing team worked magic with my budget, and I drove home in a car I never thought I could afford."
  },
  {
    name: "David Rodriguez",
    role: "Architect",
    initials: "DR",
    rating: 5,
    content: "I've purchased three vehicles from Velocity Motors. Their commitment to quality and customer satisfaction keeps me coming back. Highly recommended!"
  },
]

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-balance">
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from real customers who found their perfect vehicle with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card border-border">
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-primary/20 mb-6" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-foreground leading-relaxed mb-8">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 bg-primary/10">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
