// app/programs/[id]/page.tsx

import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Target, Star, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

const programs = {
  "1": {
    id: 1,
    title: "30-Day Transformation",
    description:
      "Complete body transformation program with personalized nutrition and workout plans. See real results in just one month with our most intensive program.",
    duration: "30 Days",
    intensity: "High",
    participants: "1-on-1",
    price: "ZMW 1,200",
    image: "/placeholder.svg?height=600&width=800",
    badge: "Most Popular",
    rating: 4.9,
    reviews: 156,
    features: ["Personal trainer", "Custom meal plan", "Progress tracking", "24/7 support"],
    detailedFeatures: [
      "Daily personalized workout sessions",
      "Custom nutrition plan with meal prep guide",
      "Weekly progress assessments and body composition analysis",
      "24/7 WhatsApp support from your trainer",
      "Access to WUNM mobile app with workout tracking",
      "Supplement recommendations and guidance",
      "Before and after photo documentation",
      "Lifestyle coaching and habit formation",
    ],
    schedule: "6 days per week, 1 hour sessions",
    results: "Average 8-15 lbs weight loss, 15-25% strength increase",
    testimonial: {
      name: "Sarah Mwanza",
      text: "Lost 12kg in 30 days and gained so much confidence. The program is intense but worth every moment!",
      image: "/placeholder.svg?height=60&width=60",
    },
  },
  // Add more programs here if needed
}

export default function ProgramDetailPage({ params }: { params: { id: string } }) {
  const program = programs[params.id as keyof typeof programs]

  if (!program) {
    return notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        <section className="relative py-20 text-white overflow-hidden">
          <Image src={program.image || "/placeholder.svg"} alt={program.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-red-600 hover:bg-red-700">{program.badge}</Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">{program.title}</h1>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">{program.description}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-red-600 mr-2" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="h-5 w-5 text-red-600 mr-2" />
                    <span>{program.intensity}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-red-600 mr-2" />
                    <span>{program.participants}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-2" />
                    <span>
                      {program.rating} ({program.reviews})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
                    <Link href={`/book?program=${program.id}`}>Book Now - {program.price}</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                  >
                    <Link href="/contact">Ask Questions</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">What's Included</h2>
                <div className="space-y-4">
                  {program.detailedFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Program Schedule</h3>
                  <p className="text-gray-600">{program.schedule}</p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Expected Results</h3>
                  <p className="text-gray-600">{program.results}</p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Client Success Story</h3>
                  <div className="flex items-center mb-4">
                    <img
                      src={program.testimonial.image || "/placeholder.svg"}
                      alt={program.testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{program.testimonial.name}</h4>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{program.testimonial.text}"</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-red-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Life?</h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Join hundreds of clients who have achieved amazing results with this program
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
                <Link href={`/book?program=${program.id}`}>Start Your Journey</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
              >
                <Link href="/contact">Have Questions?</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
