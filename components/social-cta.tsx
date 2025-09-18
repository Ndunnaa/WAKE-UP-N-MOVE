import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Twitter, Youtube, MessageCircle } from "lucide-react"

export default function SocialCTA() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <Facebook className="h-6 w-6" />,
      href: "https://facebook.com/wunmfitness",
      color: "hover:text-blue-600",
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-6 w-6" />,
      href: "https://www.instagram.com/wunm25?utm_source=ig_web_button_share_sheet&igsh=YWExc2FyaThrdXly",
      color: "hover:text-pink-600",
    },
    {
      name: "Twitter",
      icon: <Twitter className="h-6 w-6" />,
      href: "https://twitter.com/wunmfitness",
      color: "hover:text-blue-400",
    },
    {
      name: "YouTube",
      icon: <Youtube className="h-6 w-6" />,
      href: "https://youtube.com/wunmfitness",
      color: "hover:text-red-600",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="h-6 w-6" />,
      href: "https://wa.me/260XXXXXXX",
      color: "hover:text-green-600",
    },
  ]

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          JOIN THE <span className="text-red-600">MOVE</span>MENT
        </h2>
        <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
          Connect with our community of fitness enthusiasts and stay motivated on your journey to wellness
        </p>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-8 mb-12">
          {socialLinks.map((social) => (
            <Button
              key={social.name}
              variant="ghost"
              size="lg"
              className={`text-white ${social.color} transition-colors p-4 hover:bg-white/10`}
              asChild
            >
              <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                {social.icon}
              </a>
            </Button>
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-lg opacity-75">Follow us for:</p>
          <div className="grid md:grid-cols-3 gap-4 text-sm opacity-90">
            <div>Daily workout tips</div>
            <div>Nutrition advice</div>
            <div>Success stories</div>
            <div>Live workout sessions</div>
            <div>Community challenges</div>
            <div>Exclusive content</div>
          </div>
        </div>
      </div>
    </section>
  )
}
