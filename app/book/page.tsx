"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Star, MessageCircle, ShoppingCart, CheckCircle, Mail } from "lucide-react"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useSearchParams, useRouter } from "next/navigation"
import { toast } from "@/hooks/use-toast"

export default function BookPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedService, setSelectedService] = useState("")
  const [selectedProgram, setSelectedProgram] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  })

  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    const serviceParam = searchParams.get("service")
    const programParam = searchParams.get("program")
    if (serviceParam) {
      setSelectedService(serviceParam)
    }
    if (programParam) {
      setSelectedProgram(programParam)
    }
  }, [searchParams])

  const services = [
    {
      id: "personal",
      name: "Personal Training",
      duration: "60 minutes",
      price: 300,
      description: "One-on-one personalized training session",
    },
    {
      id: "group",
      name: "Group Session",
      duration: "45 minutes",
      price: 150,
      description: "Small group training (max 6 people)",
    },
    {
      id: "consultation",
      name: "Fitness Consultation",
      duration: "30 minutes",
      price: 50,
      description: "Assessment and personalized plan creation",
    },
    {
      id: "nutrition",
      name: "Nutrition Coaching",
      duration: "15 minutes",
      price: 50,
      description: "Personalized meal planning and nutrition guidance",
    },
  ]

  const programs = [
    {
      id: "1",
      name: "StudentTransformation",
      price: 800,
      duration: "30 Days",
      description: "Complete body transformation program",
      features: ["Daily workout plans", "Nutrition guidance", "Progress tracking", "24/7 support"],
    },
    {
      id: "2",
      name: "Strength & Power",
      price: 500,
      duration: "12 Weeks",
      description: "Build serious muscle and strength",
      features: ["Progressive overload training", "Strength assessments", "Recovery protocols", "Supplement guide"],
    },
    
  
    {
      id: "3",
      name: "HIIT Bootcamp",
      price: 600,
      duration: "6 Weeks",
      description: "High-intensity fat burning program",
      features: ["HIIT workouts", "Cardio challenges", "Fat loss tracking", "Metabolic conditioning"],
    },
    {
      id: "4",
      name: "Athletic Performance",
      price: 1500,
      duration: "16 Weeks",
      description: "Sport-specific performance training",
      features: ["Sport-specific drills", "Performance testing", "Injury prevention", "Competition prep"],
    },
    {
      id: "5",
      name: "Weight Loss Journey",
      price: 900,
      duration: "12 Weeks",
      description: "Sustainable weight loss program",
      features: ["Calorie management", "Weekly weigh-ins", "Meal planning", "Lifestyle coaching"],
    },
  ]

  const trainer = {
    id: "kwesi",
    name: "Kwesi Blay",
    title: "Fitness Trainer & Entrepreneur",
    specialties: ["Strength Training", "Weight Loss", "Nutrition", "Athletic Performance"],
    rating: 4.9, 
    image: "/placeholder.svg?height=200&width=200",
    experience: "8+ years",
    bio: "Certified personal trainer and fitness entrepreneur with over 8 years of experience helping clients achieve their fitness goals.",
    whatsapp: "+260978691953", // Kwesi's WhatsApp number
  }

  const timeSlots = [
    "06:00",
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ]

  const calculateTotal = () => {
    const servicePrice = services.find((s) => s.id === selectedService)?.price || 0
    const programPrice = programs.find((p) => p.id === selectedProgram)?.price || 0
    return servicePrice + programPrice
  }

  const generateWhatsAppMessage = (isForKwesi = false) => {
    const selectedServiceData = services.find((s) => s.id === selectedService)
    const selectedProgramData = programs.find((p) => p.id === selectedProgram)
    const total = calculateTotal()

    let message = isForKwesi ? `🏋️ *NEW BOOKING REQUEST*\n\n` : `🏋️ *WUNM Fitness Booking Confirmation*\n\n`

    message += `👤 *Client:* ${formData.name}\n`
    message += `📧 *Email:* ${formData.email}\n`
    message += `📱 *Phone:* ${formData.phone}\n\n`

    if (selectedServiceData) {
      message += ` *Service:* ${selectedServiceData.name}\n`
      message += `⏱ *Duration:* ${selectedServiceData.duration}\n`
      message += ` *Service Price:* ZMW ${selectedServiceData.price}\n\n`
    }

    if (selectedProgramData) {
      message += ` *Program:* ${selectedProgramData.name}\n`
      message += ` *Program Duration:* ${selectedProgramData.duration}\n`
      message += ` *Program Price:* ZMW ${selectedProgramData.price}\n\n`
    }

    message += `👨‍💼 *Trainer:* ${trainer.name}\n`

    if (selectedDate) {
      message += ` *Date:* ${selectedDate.toLocaleDateString()}\n`
    }

    if (selectedTime) {
      message += ` *Time:* ${selectedTime}\n`
    }

    message += `📍 *Location:* Partner Gym or Home Training, Lusaka\n\n`
    message += `💵 *Total Amount:* ZMW ${total}\n\n`

    if (formData.notes) {
      message += ` *Notes:* ${formData.notes}\n\n`
    }

    if (isForKwesi) {
      message += `⚠️ *ACTION REQUIRED:* Please confirm this booking\n`
      message += `📞 Contact client to finalize details\n\n`
    } else {
      message += ` *Status:* Booking Confirmed\n`
      message += ` Thank you for choosing WUNM Fitness!\n`
      message += ` Kwesi will contact you shortly to confirm\n\n`
    }

    return encodeURIComponent(message)
  }

  const addToCart = async () => {
    if (!selectedProgram && !selectedService) {
      toast({
        title: "No Items Selected",
        description: "Please select a service or program to add to cart.",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    try {
      const selectedProgramData = programs.find((p) => p.id === selectedProgram)
      const selectedServiceData = services.find((s) => s.id === selectedService)

      // Add service to cart if selected
      if (selectedServiceData) {
        await fetch("/api/cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: `service-${selectedService}`,
            name: selectedServiceData.name,
            price: selectedServiceData.price,
            quantity: 1,
            type: "service",
            image: `/placeholder.svg?height=100&width=100&query=${encodeURIComponent(selectedServiceData.name)}`,
            details: {
              duration: selectedServiceData.duration,
              trainer: trainer.name,
              date: selectedDate?.toLocaleDateString(),
              time: selectedTime,
            },
          }),
        })
      }

      // Add program to cart if selected
      if (selectedProgramData) {
        await fetch("/api/cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: `program-${selectedProgram}`,
            name: selectedProgramData.name,
            price: selectedProgramData.price,
            quantity: 1,
            type: "program",
            image: `/placeholder.svg?height=100&width=100&query=${encodeURIComponent(selectedProgramData.name)}`,
            details: {
              duration: selectedProgramData.duration,
              features: selectedProgramData.features,
            },
          }),
        })
      }

      toast({
        title: "Added to Cart!",
        description: "Your booking items have been added to cart and email notification sent.",
        action: (
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span>Email Sent</span>
          </div>
        ),
      })

      // Redirect to cart page
      router.push("/cart")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add items to cart. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const processPayment = async () => {
    setIsProcessing(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Mark payment as complete
      setPaymentComplete(true)

      // Send confirmation messages to both parties
      await sendWhatsAppMessages()

      toast({
        title: "Payment Successful!",
        description: "Your booking has been confirmed. Check your Messages for details.",
      })
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const sendWhatsAppMessages = async () => {
    // Message for user
    const userMessage = generateWhatsAppMessage(false)
    const userWhatsAppUrl = `https://wa.me/${formData.phone.replace(/\D/g, "")}?text=${userMessage}`

    // Message for Kwesi
    const kwesiMessage = generateWhatsAppMessage(true)
    const kwesiWhatsAppUrl = `https://wa.me/${trainer.whatsapp}?text=${kwesiMessage}`

    // Open both WhatsApp conversations
    window.open(userWhatsAppUrl, "_blank")
    setTimeout(() => {
      window.open(kwesiWhatsAppUrl, "_blank")
    }, 1000)
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!selectedService || !selectedDate || !selectedTime || !formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    if (selectedProgram) {
      // If program is selected, add to cart for payment
      await addToCart()
    } else {
      // If only service, process directly
      await processPayment()
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-28 pb-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <CheckCircle className="h-24 w-24 text-white mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Your booking has been successfully confirmed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
                <a href="/">Return Home</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/book">Book Another Session</a>
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        {/* Hero Section with Image Background */}
        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Book Training Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Book Training with Kwesi</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Schedule your personalized training session with Kwesi Blay, your dedicated fitness professional
            </p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Book Your Session</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBooking} className="space-y-8">
                    {/* Service Selection */}
                    <div>
                      <Label className="text-base font-medium mb-4 block text-center">Select Service</Label>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {services.map((service) => (
                          <Card
                            key={service.id}
                            className={`cursor-pointer transition-all ${
                              selectedService === service.id ? "ring-2 ring-red-600 bg-red-50" : "hover:shadow-md"
                            }`}
                            onClick={() => setSelectedService(service.id)}
                          >
                            <CardContent className="p-4 text-center">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold">{service.name}</h3>
                                <Badge variant="outline">ZMW {service.price}</Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                              <div className="flex items-center justify-center text-sm text-gray-500">
                                <Clock className="h-4 w-4 mr-1" />
                                {service.duration}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Program Selection - Dropdown */}
                    <div>
                      <Label className="text-base font-medium mb-4 block text-center">Select Program (Optional)</Label>
                      <p className="text-sm text-gray-600 mb-4 text-center">
                        Add a training program to your session for comprehensive fitness transformation
                      </p>
                      <Select value={selectedProgram || "default"} onValueChange={setSelectedProgram}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose a program..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="default">No Program</SelectItem>
                          {programs.map((program) => (
                            <SelectItem key={program.id} value={program.id}>
                              <div className="flex items-center justify-between w-full">
                                <div className="flex flex-col items-start">
                                  <span className="font-medium">{program.name}</span>
                                  <span className="text-xs text-gray-500">
                                    {program.duration} - ZMW {program.price}
                                  </span>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* Show selected program details */}
                      {selectedProgram && (
                        <Card className="mt-4 bg-red-50 border-red-200">
                          <CardContent className="p-4">
                            {(() => {
                              const program = programs.find((p) => p.id === selectedProgram)
                              return program ? (
                                <div className="text-center">
                                  <h3 className="font-bold text-lg mb-2">{program.name}</h3>
                                  <p className="text-sm text-gray-600 mb-3">{program.description}</p>
                                  <div className="flex items-center justify-center gap-4 mb-3">
                                    <Badge variant="outline">{program.duration}</Badge>
                                    <Badge variant="outline">ZMW {program.price}</Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                    {program.features.map((feature, index) => (
                                      <div
                                        key={index}
                                        className="text-sm text-gray-600 flex items-center justify-center"
                                      >
                                        <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                                        {feature}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ) : null
                            })()}
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    {/* Trainer Section */}
                    <div>
                      <Label className="text-base font-medium mb-4 block text-center">Your Trainer</Label>
                      <Card className="bg-gray-50">
                        <CardContent className="p-6">
                          <div className="flex flex-col items-center text-center space-y-4">
                            <Image
                              src={trainer.image || "/placeholder.svg"}
                              alt={trainer.name}
                              width={100}
                              height={100}
                              className="rounded-full object-cover"
                            />
                            <div>
                              <h3 className="font-bold text-xl">{trainer.name}</h3>
                              <p className="text-sm text-gray-600">{trainer.title}</p>
                              <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">{trainer.bio}</p>
                              <div className="flex items-center justify-center gap-4 mt-3">
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                                  <span className="text-sm">
                                    {trainer.rating} 
                                  </span>
                                </div>
                                <span className="text-sm text-gray-500">{trainer.experience}</span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                                {trainer.specialties.map((specialty) => (
                                  <Badge key={specialty} variant="secondary" className="text-xs">
                                    {specialty}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Date and Time */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="text-center">
                        <Label className="text-base font-medium mb-4 block">Select Date</Label>
                        <div className="flex justify-center">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            className="rounded-md border"
                            disabled={(date) => date < new Date()}
                          />
                        </div>
                      </div>

                      <div className="text-center">
                        <Label className="text-base font-medium mb-4 block">Available Times</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant={selectedTime === time ? "default" : "outline"}
                              className={`${
                                selectedTime === time ? "bg-red-600 hover:bg-red-700" : "hover:bg-gray-50"
                              }`}
                              onClick={() => setSelectedTime(time)}
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number (with country code) *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="e.g., 260123456789"
                            required
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                        />
                      </div>

                      <div>
                        <Label htmlFor="notes">Special Requests or Notes (Optional)</Label>
                        <Textarea
                          id="notes"
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => handleInputChange("notes", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      {selectedProgram ? (
                        <Button
                          type="submit"
                          className="w-full max-w-md bg-red-600 hover:bg-red-700 py-3 text-lg flex items-center justify-center gap-2"
                          disabled={
                            !selectedService ||
                            !selectedDate ||
                            !selectedTime ||
                            !formData.name ||
                            !formData.phone ||
                            !formData.email ||
                            isProcessing
                          }
                        >
                          <ShoppingCart className="h-5 w-5" />
                          {isProcessing ? "Processing..." : "Add to Cart & Send Email"}
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="w-full max-w-md bg-red-600 hover:bg-red-700 py-3 text-lg flex items-center justify-center gap-2"
                          disabled={
                            !selectedService ||
                            !selectedDate ||
                            !selectedTime ||
                            !formData.name ||
                            !formData.phone ||
                            !formData.email ||
                            isProcessing
                          }
                        >
                          <MessageCircle className="h-5 w-5" />
                          {isProcessing ? "Processing..." : "Book Session & Send WhatsApp"}
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div>
              <Card className="shadow-lg sticky top-24">
                <CardHeader className="text-center">
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedService && (
                    <div className="flex justify-between">
                      <span>Service:</span>
                      <span className="font-medium">{services.find((s) => s.id === selectedService)?.name}</span>
                    </div>
                  )}

                  {selectedService && (
                    <div className="flex justify-between">
                      <span>Service Price:</span>
                      <span className="font-medium">ZMW {services.find((s) => s.id === selectedService)?.price}</span>
                    </div>
                  )}

                  {selectedProgram && (
                    <>
                      <div className="flex justify-between">
                        <span>Program:</span>
                        <span className="font-medium">{programs.find((p) => p.id === selectedProgram)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Program Price:</span>
                        <span className="font-medium">ZMW {programs.find((p) => p.id === selectedProgram)?.price}</span>
                      </div>
                    </>
                  )}

                  <div className="flex justify-between">
                    <span>Trainer:</span>
                    <span className="font-medium">{trainer.name}</span>
                  </div>

                  {selectedDate && (
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                    </div>
                  )}

                  {selectedTime && (
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                  )}

                  {(selectedService || selectedProgram) && (
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-red-600">ZMW {calculateTotal()}</span>
                      </div>
                    </div>
                  )}

                  <div className="text-sm text-gray-600 space-y-2 text-center">
                    <div className="flex items-center justify-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>Partner Gym or Home Training, Lusaka</span>
                    </div>
                    {selectedProgram ? (
                      <div className="flex items-center justify-center text-blue-600">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        <span>Program will be added to cart for payment</span>
                      </div>
                    ) : (
                      <p>Payment will be processed upon confirmation</p>
                    )}
                    <div className="flex items-center justify-center text-black">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      <span>Confirmation forwarded to you.</span>
                    </div>
                    <div className="flex items-center justify-center text-black">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>Email notification sent </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
