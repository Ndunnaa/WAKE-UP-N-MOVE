import Header from "@/components/header"
import Footer from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        <section className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-600">Terms and conditions for using WUNM services</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 prose prose-lg">
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using WUNM services, you accept and agree to be bound by the terms and provision of this
              agreement.
            </p>

            <h2>Use License</h2>
            <p>
              Permission is granted to temporarily use WUNM services for personal, non-commercial transitory viewing
              only.
            </p>

            <h2>Booking and Cancellation Policy</h2>
            <p>Training sessions must be cancelled at least 24 hours in advance for a full refund.</p>

            <h2>Contact Information</h2>
            <p>For questions about these Terms of Service, contact us at info@wunmfitness.com</p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
