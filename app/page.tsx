import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Inventory } from "@/components/inventory"
import { Features } from "@/components/features"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Inventory />
      <Features />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
