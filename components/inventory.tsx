"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Fuel, Gauge, Settings2, ArrowRight } from "lucide-react"
import { useState } from "react"
import { Search } from "lucide-react"

const categories = ["All", "Sports", "SUV", "Sedan", "Electric"]
const priceFormatter = new Intl.NumberFormat("en-US");

const vehicles = [
  {
    id: 1,
    name: "Phantom GT",
    category: "Sports",
    price: 89900,
    image: "/images/coupe.jpg",
    specs: {
      fuel: "Gasoline",
      speed: "205 mph",
      transmission: "8-Speed Auto"
    },
    badge: "New Arrival"
  },
  {
    id: 2,
    name: "Atlas Pro",
    category: "SUV",
    price: 72500,
    image: "/images/suv.jpg",
    specs: {
      fuel: "Hybrid",
      speed: "155 mph",
      transmission: "9-Speed Auto"
    },
    badge: "Best Seller"
  },
  {
    id: 3,
    name: "Luxe Executive",
    category: "Sedan",
    price: 65900,
    image: "/images/sedan.jpg",
    specs: {
      fuel: "Gasoline",
      speed: "165 mph",
      transmission: "7-Speed Auto"
    },
    badge: null
  },
  {
    id: 4,
    name: "Volt Prime",
    category: "Electric",
    price: 84500,
    image: "/images/electric.jpg",
    specs: {
      fuel: "Electric",
      speed: "175 mph",
      transmission: "Single-Speed"
    },
    badge: "Eco Friendly"
  },
  {
    id: 5,
    name: "Toyota Supra",
    category: "Sports",
    price: 78000,
    image: "/images/supra.jpg",
    specs: {
      fuel: "Gasoline",
      speed: "180 mph",
      transmission: "8-Speed Auto"
    },
    badge: "Hot"
  },
  {
    id: 6,
    name: "Tesla Model S",
    category: "Electric",
    price: 95000,
    image: "/images/tesla.jpg",
    specs: {
      fuel: "Electric",
      speed: "200 mph",
      transmission: "Single-Speed"
    },
    badge: "Popular"
  }
]

export function Inventory() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [search, setSearch] = useState("");

  const filteredVehicles = vehicles.filter((v) => {
    const matchCategory = activeCategory === "All" || v.category === activeCategory
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase())

    return matchCategory && matchSearch
  })

  return (
    <section id="inventory" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Our Collection</span>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-balance">
              FEATURED VEHICLES
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
              Explore our handpicked selection of premium automobiles, each one chosen for its exceptional quality and performance.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search vehicle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle.id} className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {vehicle.badge && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    {vehicle.badge}
                  </Badge>
                )}
              </div>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{vehicle.category}</p>
                    <h3 className="text-lg font-bold text-foreground">{vehicle.name}</h3>
                  </div>
                  <p className="text-lg font-bold text-primary">
                    $ {priceFormatter.format(vehicle.price)}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-3 border-t border-border">
                  <div className="flex flex-col items-center gap-1">
                    <Fuel className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{vehicle.specs.fuel}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Gauge className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{vehicle.specs.speed}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Settings2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground truncate">{vehicle.specs.transmission.split('-')[0]}</span>
                  </div>
                </div>

                <Button className="w-full mt-4 gap-2" variant="outline">
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Button size="lg" className="gap-2">
            View All Inventory
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
