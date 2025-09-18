"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Header from "@/components/header"
import Footer from "@/components/footer"

const faqs = [
  {
    question: "What types of training programs do you offer?",
    answer:
      "I offer a variety of programs including personalized one-on-one training, small group sessions, and specialized programs for strength, cardio, and wellness. Each program is designed to meet different fitness levels and goals.",
  },
  {
    question: "How do I book a training session?",
    answer:
      "You can book a session directly through the 'Training' section of my website. Simply choose your preferred program or service, select a suitable time slot, and complete the booking process.",
  },
  {
    question: "Do you provide nutrition plans?",
    answer:
      "Yes, many of my training programs include personalized nutrition guidance and meal plans to complement your workouts and help you achieve holistic results. I also offer separate meal plan products in the 'Shop' section.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations or rescheduling requests must be made at least 24 hours in advance of your scheduled session to avoid a cancellation fee. Please refer to our full terms and conditions for more details.",
  },
  {
    question: "Can I get a custom training program?",
    answer:
      "I specialize in creating customized workout plans tailored to your specific needs, goals, and current fitness level. Book a free consultation to discuss your personalized program options.",
  },
  {
    question: "What kind of merchandise do you offer?",
    answer:
      "My WUNM Merch line includes high-quality workout gear, apparel, and accessories designed to support your fitness journey. Check out the 'Shop' section for the latest collections.",
  },
  {
    question: "How can I collaborate with Kwesi?",
    answer:
      "I'm open to collaborations for content creation, brand partnerships, and fitness modeling. Please visit the 'Collaborate' page on my website and fill out the inquiry form to get in touch.",
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-20 md:py-24 lg:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions about WUNM training programs, services, and more.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 text-base leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <Footer />
    </div>
  )
}
