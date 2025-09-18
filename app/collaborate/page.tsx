"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Camera, Video, Users, Dumbbell, Star, CheckCircle } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"

export default function CollaboratePage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const services = [
    {
      id: "brand-ambassador",
      title: "Brand Ambassador",
      description: "Long-term partnership representing your brand",
      icon: <Star className="h-6 w-6" />,
      
    },
    {
      id: "content-creation",
      title: "Content Creation",
      description: "Custom video and photo content for your brand",
      icon: <Camera className="h-6 w-6" />,
      
    },
    {
      id: "personal-training",
      title: "Celebrity Training",
      description: "Private sessions for high-profile clients",
      icon: <Dumbbell className="h-6 w-6" />,
      
    },
    {
      id: "group-sessions",
      title: "Corporate Wellness",
      description: "Group fitness sessions for companies",
      icon: <Users className="h-6 w-6" />,
     
    },
    {
      id: "video-production",
      title: "Video Production",
      description: "Professional fitness video production",
      icon: <Video className="h-6 w-6" />,
     
    },
  ]

  const testimonials = [
    {
      name: "UR Bodygoal",
      text: "Kwesi's professionalism and authentic connection with our audience made our campaign a huge success.",
      logo: "/placeholder.svg?height=60&width=120",
    },
    {
      name: "Marsha",
      text: "Working with Kwesi has elevated our brand presence in the African market significantly.",
      logo: "/placeholder.svg?height=60&width=120",
    },
    {
      name: "IMAANI",
      text: "Kwesi's content consistently delivers high engagement and authentic brand representation.",
      logo: "/placeholder.svg?height=60&width=120",
    },
  ]

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Collaboration request submitted! We'll have Kwesi contact youwithin 24 hours.")
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        {/* Hero Section with Image Background */}
        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Collaborate Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's Collaborate</h1>
            <p className="text-xl max-w-2xl mx-auto mb-8 opacity-90 leading-relaxed">
              Partner with Kwesi Blay for authentic fitness content, brand partnerships, and professional training
              services
            </p>
            <div className="flex justify-center space-x-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                10K+ Reach
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                5+ Brands
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                10+ Years Experience
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Collaboration Services</h2>
              <p className="text-xl text-black max-w-2xl mx-auto leading-relaxed">
                Choose from a range of professional services tailored to your brand's needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {services.map((service) => (
                <Card key={service.id} className="border-2 hover:border-red-600 transition-colors cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="text-red-600 mb-4 flex justify-center">{service.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    <Badge variant="outline" className="mb-4">
                      
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Collaboration Form */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Start Your Project</h2>
              <p className="text-xl text-gray-600">
                Tell us about your collaboration idea and we'll get back to you within 24 hours
              </p>
            </div>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Collaboration Request</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="company">Company/Brand Name</Label>
                      <Input id="company" required />
                    </div>
                    <div>
                      <Label htmlFor="contact-name">Contact Person</Label>
                      <Input id="contact-name" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <Label htmlFor="project-type">Project Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="brand-partnership">Brand Partnership</SelectItem>
                        <SelectItem value="content-creation">Content Creation</SelectItem>
                        <SelectItem value="event-appearance">Event Appearance</SelectItem>
                        <SelectItem value="training-services">Training Services</SelectItem>
                        <SelectItem value="product-launch">Product Launch</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="budget">Budget Range (ZMW)</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-1k">Under K1,000</SelectItem>
                          <SelectItem value="1k-5k">K1,000 - K5,000</SelectItem>
                          <SelectItem value="5k-10k">K5,000 - K10,000</SelectItem>
                          <SelectItem value="10k-25k">K10,000 - K25,000</SelectItem>
                          <SelectItem value="25k-plus">K25,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="timeline">Project Timeline</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">ASAP</SelectItem>
                          <SelectItem value="1-month">Within 1 month</SelectItem>
                          <SelectItem value="2-3-months">2-3 months</SelectItem>
                          <SelectItem value="3-6-months">3-6 months</SelectItem>
                          <SelectItem value="6-months-plus">6+ months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Services Needed */}
                  <div>
                    <Label className="text-base font-medium mb-3 block">Services Needed (Select all that apply)</Label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {services.map((service) => (
                        <div key={service.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={service.id}
                            checked={selectedServices.includes(service.id)}
                            onCheckedChange={() => handleServiceToggle(service.id)}
                          />
                          <Label htmlFor={service.id} className="text-sm">
                            {service.title}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="project-description">Project Description</Label>
                    <Textarea
                      id="project-description"
                      rows={5}
                      placeholder="Tell us about your project, goals, target audience, and any specific requirements..."
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="additional-info">Additional Information</Label>
                    <Textarea id="additional-info" rows={3} placeholder="Any other details you'd like to share..." />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" required />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the collaboration terms and understand that this is an initial inquiry
                    </Label>
                  </div>

                  <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 py-3 text-lg">
                    Submit Collaboration Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Client Testimonials */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">What Brands Say</h2>
              <p className="text-xl text-gray-600">Trusted by leading fitness and lifestyle brands</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardContent className="p-8">
                    <img
                      src={testimonial.logo || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="h-12 mx-auto mb-6 object-contain"
                    />
                    <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                    <p className="font-bold">{testimonial.name}</p>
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
