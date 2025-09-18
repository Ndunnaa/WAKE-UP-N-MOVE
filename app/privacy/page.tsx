import Header from "@/components/header"
import Footer from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        <section className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600">Your privacy is important to us at WUNM</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 prose prose-lg">
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, book a training
              session, or contact us.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, process bookings, and
              communicate with you.
            </p>

            <h2>Information Sharing</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to third parties without your
              consent.
            </p>

            <h2>Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at info@wunmfitness.com</p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
