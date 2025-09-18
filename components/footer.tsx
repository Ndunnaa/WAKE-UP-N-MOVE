import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="text-white py-12 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">WUNM</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Wake Up and Move is dedicated to transforming lives through personalized fitness, expert nutrition, and
            unwavering support.
          </p>
          <div className="flex space-x-4 mt-6">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Youtube" className="text-gray-400 hover:text-white transition-colors">
              <Youtube className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors text-sm">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="text-gray-400 hover:text-white transition-colors text-sm">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/collaborate" className="hover:text-white transition-colors text-sm text-red-800">
                Collaborate
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/book/personal" className="text-gray-400 hover:text-white transition-colors text-sm">
                Personal Training
              </Link>
            </li>
            <li>
              <Link href="/book/group" className="text-gray-400 hover:text-white transition-colors text-sm">
                Group Sessions
              </Link>
            </li>
            <li>
              <Link href="/shop/meals" className="text-gray-400 hover:text-white transition-colors text-sm">
                Meal Plans
              </Link>
            </li>
            <li>
              <Link href="/shop/juices" className="text-gray-400 hover:text-white transition-colors text-sm">
                Juices
              </Link>
            </li>
            <li>
              <Link href="/wunmerch" className="text-gray-400 hover:text-white transition-colors text-sm opacity-55">
                WUNMerch
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm mb-2">123 Fitness Street, Lusaka, Zambia</p>
          <p className="text-gray-400 text-sm mb-2">Email: info@wunmfitness.com</p>
          <p className="text-gray-400 text-sm mb-2">Phone: +260 XXX XXX XXX</p>
          <p className="text-gray-400 text-sm">Mon - Fri: 6:00 AM - 9:00 PM</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 text-center text-gray-500 text-sm pt-8 pb-0 opacity-85">
        &copy; {new Date().getFullYear()} WUNM. All rights reserved.
        <div className="mt-2">
          <Link href="/privacy" className="hover:text-white mx-2">
            Privacy Policy
          </Link>
          <span className="mx-1">|</span>
          <Link href="/terms" className="hover:text-white mx-2">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  )
}
