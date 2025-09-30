import { Phone, Facebook, Instagram, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

interface ContactLinksProps {
  variant?: "footer" | "contact" | "inline"
  showLabels?: boolean
}

export function ContactLinks({ variant = "footer", showLabels = true }: ContactLinksProps) {
  const contacts = [
    {
      type: "whatsapp",
      href: "https://wa.me/4917635381191",
      icon: Phone,
      label: "WhatsApp",
      display: "+49 176 35381191",
      color: "text-green-600 hover:text-green-700",
    },
    {
      type: "facebook",
      href: "https://www.facebook.com/drsarahegy",
      icon: Facebook,
      label: "Facebook",
      display: "@drsarahegy",
      color: "text-blue-600 hover:text-blue-700",
    },
    {
      type: "instagram",
      href: "https://www.instagram.com/sarahegy",
      icon: Instagram,
      label: "Instagram",
      display: "@sarahegy",
      color: "text-pink-600 hover:text-pink-700",
    },
    {
      type: "linkedin",
      href: "https://www.linkedin.com/in/sarahegy/",
      icon: Linkedin,
      label: "LinkedIn",
      display: "Dr. Sara Hegy",
      color: "text-blue-700 hover:text-blue-800",
    },
    {
      type: "email",
      href: "mailto:sara@sarahegy.com",
      icon: Mail,
      label: "Email",
      display: "sara@sarahegy.com",
      color: "text-gray-600 hover:text-gray-700",
    },
  ]

  if (variant === "footer") {
    return (
      <div className="space-y-3">
        {contacts.map((contact) => {
          const Icon = contact.icon
          return (
            <Link
              key={contact.type}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors group"
            >
              <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {showLabels && (
                <div>
                  <span className="block text-sm font-medium">{contact.label}</span>
                  <span className="block text-xs opacity-75">{contact.display}</span>
                </div>
              )}
            </Link>
          )
        })}
      </div>
    )
  }

  if (variant === "contact") {
    return (
      <div className="grid gap-6">
        {contacts.map((contact) => {
          const Icon = contact.icon
          return (
            <Link
              key={contact.type}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group ${contact.color}`}
            >
              <div className="w-12 h-12 bg-[#FAF8F4] rounded-full flex items-center justify-center group-hover:bg-[#C8A245] group-hover:text-white transition-all">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#627F5A] group-hover:text-current">{contact.label}</h3>
                <p className="text-gray-600 group-hover:text-current">{contact.display}</p>
              </div>
            </Link>
          )
        })}
      </div>
    )
  }

  // Inline variant
  return (
    <div className="flex items-center space-x-4">
      {contacts.map((contact) => {
        const Icon = contact.icon
        return (
          <Link
            key={contact.type}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${contact.color}`}
            title={`${contact.label}: ${contact.display}`}
          >
            <Icon className="h-5 w-5" />
          </Link>
        )
      })}
    </div>
  )
}
