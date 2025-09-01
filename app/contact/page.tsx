import { Navigation } from "@/components/navigation"
import { FloatingElements } from "@/components/floating-elements"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingElements />

      {/* Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Visit Our Store</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Come experience the warmth of our bakery and taste the difference of fresh, artisanal baking
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Cards */}
            <div className="space-y-6">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Our Location</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Shop No. 288, Road No. 7, Block 302
                        <br />
                        Manama Center, Kingdom of Bahrain
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Phone Numbers</h3>
                      <div className="space-y-1">
                        <p className="text-muted-foreground">
                          <a href="tel:35549915" className="hover:text-primary transition-colors">
                            35549915
                          </a>
                        </p>
                        <p className="text-muted-foreground">
                          <a href="tel:17551532" className="hover:text-primary transition-colors">
                            CR: 175515-2
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Business Hours</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Monday - Friday</span>
                          <span>6:00 AM - 11:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Saturday</span>
                          <span>6:00 AM - 12:00 AM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday</span>
                          <span>7:00 AM - 11:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Email & Social</h3>
                      <div className="space-y-3">
                        <p className="text-muted-foreground">
                          <a href="mailto:info@sialkotsweets.com" className="hover:text-primary transition-colors">
                            info@sialkotsweets.com
                          </a>
                        </p>
                        <div className="flex space-x-4">
                          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Facebook className="w-5 h-5" />
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Instagram className="w-5 h-5" />
                          </a>
                          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Twitter className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <div className="lg:sticky lg:top-24">
              <Card className="h-full min-h-[500px]">
                <CardContent className="p-0 h-full">
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/20 rounded-lg flex items-center justify-center">
                    <div className="text-center p-8">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="font-serif text-2xl font-semibold mb-2">Find Us Here</h3>
                      <p className="text-muted-foreground mb-4">Located in the heart of Manama Center</p>
                      <p className="text-sm text-muted-foreground">Interactive map integration available</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-20 bg-card/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">Welcome to Our Family</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            "Assalam Alaikum! You Are More Than Customers—you Are Family. Every Sweet And Bite Is Made With Love, Care,
            And The Finest Ingredients. Come, welcome Relax, And Enjoy The Warmth Of Tradition With Us."
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">Sialkot Sweets & Bakers</h3>
            <p className="text-muted-foreground">Crafting memories, one bite at a time since 2024</p>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 Sialkot Sweets & Bakers. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
