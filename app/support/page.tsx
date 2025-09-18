import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        <section className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Support Center</h1>
            <p className="text-xl text-gray-600">We're here to help with any questions or concerns</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center shadow-lg">
                <CardHeader>
                  <Mail className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <CardTitle>Email Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Get help via email within 24 hours</p>
                  <Button asChild className="bg-red-600 hover:bg-red-700">
                    <Link href="mailto:support@wunmfitness.com">Email Us</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center shadow-lg">
                <CardHeader>
                  <Phone className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <CardTitle>Phone Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Call us during business hours</p>
                  <Button asChild className="bg-red-600 hover:bg-red-700">
                    <Link href="tel:+260XXXXXXX">Call Now</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center shadow-lg">
                <CardHeader>
                  <MessageCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <CardTitle>Live Chat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Chat with us in real-time</p>
                  <Button className="bg-red-600 hover:bg-red-700">Start Chat</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
