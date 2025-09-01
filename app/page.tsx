import { Navigation } from "@/components/navigation"
import { FloatingElements } from "@/components/floating-elements"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { Clock, Users, Award, ChefHat } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingElements />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            Established 2024
          </Badge>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
            Sialkot Sweets
            <span className="text-primary"> & Bakers</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Experience the finest artisanal baked goods, traditional sweets, and premium confectionery crafted with love
            and tradition.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              <Link href="/contact">Visit Our Store</Link>
            </Button>
          </div>
        </div>

        {/* Steam effects */}
        <div className="absolute bottom-20 left-1/4 steam-animation opacity-30">
          <div className="w-1 h-8 bg-primary/20 rounded-full"></div>
        </div>
        <div className="absolute bottom-24 right-1/3 steam-animation opacity-25" style={{ animationDelay: "1s" }}>
          <div className="w-1 h-6 bg-primary/20 rounded-full"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine traditional recipes with modern techniques to create unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Expert Bakers</h3>
                <p className="text-muted-foreground">Skilled artisans with years of experience</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Fresh Daily</h3>
                <p className="text-muted-foreground">Everything baked fresh every morning</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-muted-foreground">Only the finest ingredients used</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">Family Tradition</h3>
                <p className="text-muted-foreground">Recipes passed down through generations</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-serif text-4xl font-bold text-primary mb-2">1</div>
              <div className="text-muted-foreground">Year of Excellence</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Menu Items</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Fresh Daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">Ready to Taste Excellence?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Visit our store today and discover why we're Sialkot's favorite bakery
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6">
            <Link href="/menu">View Full Menu</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Image src="/favicon_1.png" alt="Sialkot Sweets & Bakers" width={32} height={32} className="rounded-full" />
              <span className="font-serif text-lg font-bold">Sialkot Sweets & Bakers</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-muted-foreground">© 2024 Sialkot Sweets & Bakers. All rights reserved.</p>
              <p className="text-sm text-muted-foreground mt-1">Crafted with love since 2024</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
