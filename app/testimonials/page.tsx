import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

const allTestimonials = [
  {
    id: 1,
    name: "Sarah Mwanza",
    text: "WUNM transformed my life. Down 15kg in 3 months! The personalized approach made all the difference.",
    rating: 5,
    program: "30-Day Bootcamp",
    image: "/placeholder.svg?height=100&width=100",
    date: "March 2024",
  },
  {
    id: 2,
    name: "David Phiri",
    text: "Best fitness program in Lusaka. Kwesi is amazing! His expertise and motivation kept me going.",
    rating: 5,
    program: "Personal Training",
    image: "/placeholder.svg?height=100&width=100",
    date: "February 2024",
  },
  {
    id: 3,
    name: "Grace Banda",
    text: "The meal plans are delicious and effective. I never felt like I was on a diet!",
    rating: 5,
    program: "Custom Meal Plans",
    image: "/placeholder.svg?height=100&width=100",
    date: "January 2024",
  },
  {
    id: 4,
    name: "Michael Tembo",
    text: "Group sessions are so motivating! The energy and community support is incredible.",
    rating: 5,
    program: "Group Sessions",
    image: "/placeholder.svg?height=100&width=100",
    date: "March 2024",
  },
  {
    id: 5,
    name: "Linda Mulenga",
    text: "Kwesi's nutrition coaching changed how I think about food. Sustainable and practical advice.",
    rating: 5,
    program: "Nutrition Coaching",
    image: "/placeholder.svg?height=100&width=100",
    date: "February 2024",
  },
  {
    id: 6,
    name: "James Chanda",
    text: "From couch potato to marathon runner in 6 months. WUNM made the impossible possible!",
    rating: 5,
    program: "Personal Training",
    image: "/placeholder.svg?height=100&width=100",
    date: "December 2023",
  },
  {
    id: 7,
    name: "Patricia Zulu",
    text: "The yoga sessions with Sarah are transformative. Mind, body, and spirit alignment.",
    rating: 5,
    program: "Yoga & Wellness",
    image: "/placeholder.svg?height=100&width=100",
    date: "January 2024",
  },
  {
    id: 8,
    name: "Robert Mwale",
    text: "Professional, knowledgeable, and results-driven. WUNM delivers on every promise.",
    rating: 5,
    program: "Strength Training",
    image: "/placeholder.svg?height=100&width=100",
    date: "March 2024",
  },
  {
    id: 9,
    name: "Mary Sakala",
    text: "Lost 20kg and gained so much confidence. The support system at WUNM is unmatched.",
    rating: 5,
    program: "Weight Loss Program",
    image: "/placeholder.svg?height=100&width=100",
    date: "February 2024",
  },
  {
    id: 10,
    name: "John Mwanza",
    text: "The equipment is top-notch and the facility is always clean. Great investment in my health.",
    rating: 5,
    program: "Gym Membership",
    image: "/placeholder.svg?height=100&width=100",
    date: "January 2024",
  },
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        {/* Hero Section with Image Background */}
        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Testimonials Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Success Stories</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Read inspiring stories from our community members who have transformed their lives with WUNM
            </p>
          </div>
        </section>

        {/* All Testimonials */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allTestimonials.map((testimonial) => (
                <Card key={testimonial.id} className="border-0 shadow-lg h-full">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4 object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-red-600">{testimonial.program}</p>
                        <p className="text-xs text-gray-500">{testimonial.date}</p>
                      </div>
                    </div>

                    <div className="flex justify-start mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <p className="text-gray-600 italic flex-grow leading-relaxed">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
