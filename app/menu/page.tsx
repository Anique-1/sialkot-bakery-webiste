"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { FloatingElements } from "@/components/floating-elements"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const menuCategories = [
  "All",
  "Juices",
  "Fast Food",
  "Snacks",
  "Pizza",
  "Sandwiches",
  "Fresh Cakes",
  "Biscuits & Pastries",
  "Chaat",
  "Breakfast",
  "Special Drinks",
]

const menuItems = [
  // Juices
  { name: "Orange Juice", price: "0.700 - 1.000", category: "Juices", image: "/fresh-orange-juice-glass.png" },
  { name: "Pineapple Juice", price: "0.600 - 0.800", category: "Juices", image: "/placeholder-iroq5.png" },
  { name: "Watermelon Juice", price: "0.600 - 0.800", category: "Juices", image: "/placeholder-i08b2.png" },
  { name: "Apple Juice", price: "0.600 - 1.000", category: "Juices", image: "/placeholder-dl37p.png" },
  { name: "Kiwi Juice", price: "0.800 - 1.500", category: "Juices", image: "/placeholder-ngpjp.png" },
  { name: "Strawberry Juice", price: "0.800 - 1.000", category: "Juices", image: "/placeholder-4h2vc.png" },
  { name: "Pomegranate Juice", price: "0.700 - 1.000", category: "Juices", image: "/placeholder-978hy.png" },
  { name: "Grapes Juice", price: "0.700 - 1.000", category: "Juices", image: "/placeholder-s7czk.png" },
  { name: "Avocado Juice", price: "0.700 - 1.000", category: "Juices", image: "/placeholder-82z5r.png" },
  { name: "Carrot Juice", price: "0.600 - 0.800", category: "Juices", image: "/placeholder-ogosd.png" },
  { name: "Mint Margarita", price: "0.800 - 1.000", category: "Juices", image: "/mint-margarita.png" },
  { name: "Fresh Lime", price: "0.600 - 0.800", category: "Juices", image: "/placeholder-q1cxb.png" },
  { name: "Lemon Soda", price: "0.800 - 1.000", category: "Juices", image: "/placeholder-z87cg.png" },

  // Fast Food
  { name: "Masala Breakfast", price: "250 BD", category: "Fast Food", image: "/placeholder-v31ft.png" },
  { name: "Cheese Breakfast", price: "300 BD", category: "Fast Food", image: "/placeholder-9fowm.png" },
  { name: "Spring Rolls", price: "200 BD", category: "Fast Food", image: "/placeholder-2mfrv.png" },
  { name: "Club Sandwich", price: "350 BD", category: "Fast Food", image: "/club-sandwich.png" },
  { name: "Chicken Sandwich", price: "400 BD", category: "Fast Food", image: "/classic-chicken-sandwich.png" },
  { name: "Cold Sandwich", price: "350 BD", category: "Fast Food", image: "/placeholder.svg?height=200&width=200" },
  { name: "Chicken Shawarma", price: "350 BD", category: "Fast Food", image: "/chicken-shawarma-wrap.png" },
  { name: "Chicken Sticks", price: "400 BD", category: "Fast Food", image: "/placeholder-pvb2g.png" },
  { name: "Chicken Nuggets", price: "400 BD", category: "Fast Food", image: "/placeholder.svg?height=200&width=200" },

  // Pizza
  {
    name: "Sialkot Special Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Chicken Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Lazania Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Crown Crust Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Cheese Crust Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Kabab Crust Pizza",
    price: "Small: 1.500 BD, Medium: 2.000 BD, Large: 2.500 BD",
    category: "Pizza",
    image: "/placeholder.svg?height=200&width=200",
  },

  // Fresh Cakes
  { name: "Pineapple Cake", price: "3 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },
  { name: "Chocolate Cake", price: "6 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },
  { name: "Dry Almond Cake", price: "3 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },
  { name: "Fruit Cake", price: "1 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },
  { name: "Plane Cake", price: "0.700 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },
  { name: "Cream Roll", price: "0.300 BD", category: "Fresh Cakes", image: "/placeholder.svg?height=200&width=200" },

  // Breakfast
  { name: "Sada Paratha", price: "0.100", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Aaloo Paratha", price: "0.250", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Cheese Paratha", price: "0.300", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Egg Paratha", price: "0.300", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Chicken Paratha", price: "0.400", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Qeema Paratha", price: "0.400", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Vegetable Paratha", price: "0.300", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Sada Chana", price: "0.300", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Anda Chana", price: "0.400", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Chicken Chane", price: "0.600", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  { name: "Halwapuri", price: "0.500 BD", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },
  {
    name: "Sialkoti Dal Chawal",
    price: "0.800 BD / 0.500 BD",
    category: "Breakfast",
    image: "/placeholder.svg?height=200&width=200",
  },
  { name: "Lassi", price: "0.300 / 0.500 BD", category: "Breakfast", image: "/placeholder.svg?height=200&width=200" },

  // Special Drinks
  {
    name: "Classic Mojito",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Strawberry Mojito",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Blueberry Mojito",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Blue Colada",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Pink Colada",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Strawberry Lemonade",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
  { name: "Red Sting", price: "1.000 BD", category: "Special Drinks", image: "/placeholder.svg?height=200&width=200" },
  { name: "Blue Sting", price: "1.000 BD", category: "Special Drinks", image: "/placeholder.svg?height=200&width=200" },
  {
    name: "Orange Sting",
    price: "1.000 BD",
    category: "Special Drinks",
    image: "/placeholder.svg?height=200&width=200",
  },
]

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredItems =
    selectedCategory === "All" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingElements />

      {/* Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Delicious Menu</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our wide selection of freshly baked goods, traditional sweets, and premium beverages
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {menuCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {item.category}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2 text-balance">{item.name}</h3>
                    <p className="text-primary font-bold">{item.price}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Can't find what you're looking for?</h2>
          <p className="text-muted-foreground mb-6">Contact us for custom orders and special requests</p>
          <Button asChild>
            <a href="/contact">Get in Touch</a>
          </Button>
        </div>
      </footer>
    </div>
  )
}
