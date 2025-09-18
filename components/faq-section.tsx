"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, X, HelpCircle } from "lucide-react"
import Link from "next/link"

const faqs = [
  {
    question: "What makes your personal training different?",
    answer:
      "I focus on creating personalized workout plans that fit your lifestyle, goals, and fitness level.I combine proven methods with modern techniques, committed to helping you achieve your fitness goals with professional guidance and premium resources,providing access to high-quality fitness experience and equipment for optimal results.",
  },
  {
    question: "Do you train complete beginners?",
    answer:
      "I love working with beginners because that's where the most dramatic transformations happen. I'll start with basic movements, proper form, and gradually build your strength and confidence. No judgment, just results-focused training tailored to your starting point.",
  },
  {
    question: "Where do you conduct training sessions?",
    answer:
      "I'm flexible with locations! I work with several partner gyms across Lusaka, can conduct training at your home if you have basic equipment, or we can do outdoor training sessions in parks. The location depends on your goals, preferences, and what works best for your schedule.",
  },
  {
    question: "What content creation services do you offer?",
    answer:
      "I create professional fitness content including workout videos, meal plans, transformation stories, and brand campaigns. Whether you need content for social media, marketing materials, or educational purposes, I handle everything from concept to final delivery with high-quality production.",
  },
  {
    question: "How quickly will I see results?",
    answer:
      "Most clients start feeling stronger and more energetic within 2-3 weeks. Visible changes typically appear after 4-6 weeks of consistent training. However, everyone's journey is different - factors like starting fitness level, nutrition, and consistency all play a role. I'll help set realistic expectations based on your specific situation.",
  },
  {
    question: "Do you provide nutrition guidance?",
    answer:
      "Yes! Nutrition is crucial for results. I provide practical meal planning advice, help you understand portion control, and suggest foods that work well with Zambian cuisine. While I'm not a registered dietitian, I have extensive knowledge in sports nutrition and can guide you toward healthy eating habits.",
  },
  {
    question: "What are your personal training rates?",
    answer:
      "Personal training sessions start from ZMW 120 per session, with package deals available for multiple sessions. Rates vary based on location, session length, and specific goals. I also offer group training options at reduced per-person rates. Contact me for a detailed quote based on your needs.",
  },
  {
    question: "Are you available for brand collaborations?",
    answer:
      "Definitely! I work with fitness brands, companies, and lifestyle brands on campaigns, product endorsements, and content creation. With over 1M followers across platforms and experience with major brands like Nike and Adidas, I can help amplify your brand's message authentically.",
  },
]

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])
  const [showPopup, setShowPopup] = useState(false)
  const lastFaqRef = useRef<HTMLDivElement>(null)

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setShowPopup(true)
            }, 3000)
          }
        })
      },
      { threshold: 0.5 },
    )

    if (lastFaqRef.current) {
      observer.observe(lastFaqRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-base sm:text-xl text-gray-600">Everything you need to know about working with me</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg" ref={index === faqs.length - 1 ? lastFaqRef : null}>
                <CardContent className="p-0">
                  <button
                    className="w-full p-4 sm:p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                    onClick={() => toggleItem(index)}
                  >
                    <h3 className="text-base sm:text-lg font-semibold pr-4">{faq.question}</h3>
                    <ChevronDown
                      className={`h-5 w-5 text-red-600 transition-transform flex-shrink-0 ${
                        openItems.includes(index) ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openItems.includes(index) && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Chatbot-style Popup */}
      {showPopup && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm mx-4">
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 animate-in slide-in-from-bottom-2">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <HelpCircle className="h-4 w-4 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 mb-1">Still have questions?</p>
                <p className="text-xs text-gray-600 mb-3">
                  I noticed you've read through the FAQs. Need more specific answers?
                </p>
                <div className="flex flex-col space-y-2">
                  <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-xs">
                    <Link href="/contact">Ask Me</Link>
                  </Button>
                  <div className="flex space-x-2">
                    <Button asChild size="sm" variant="outline" className="text-xs flex-1 bg-transparent">
                      <Link href="/book/personal">Book Call</Link>
                    </Button>
                    <Button size="sm" variant="ghost" className="text-xs flex-1" onClick={() => setShowPopup(false)}>
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
