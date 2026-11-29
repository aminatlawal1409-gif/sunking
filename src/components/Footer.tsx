import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react'
import { CONTACT_INFO } from '../data/content'

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Features',     href: '#features' },
      { label: 'Durability',   href: '#durability' },
      { label: 'Pricing',      href: '#pricing' },
      { label: 'Book Delivery',href: '#booking' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',    href: '#' },
      { label: 'Contact',     href: '#contact' },
      { label: 'Testimonials',href: '#' },
      { label: 'FAQ',         href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Warranty',           href: '#' },
      { label: 'Installation Guide', href: '#' },
      { label: 'Track Order',        href: '#booking' },
      { label: 'Returns',            href: '#' },
    ],
  },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNavClick = (href: string) => {
    if (href === '#') return
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-midnight-900 border-t border-solar-yellow/10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-solar-yellow/5 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">

          {/* ── Brand column ── */}
          <div className="lg:col-span-2">
            {/* Logo – uses the real logo1.png, white/inverted for dark bg */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="group mb-6 inline-block"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-lg bg-solar-yellow blur-xl opacity-0 group-hover:opacity-25 transition-opacity duration-500" />
                <img
                  src="/logo1.png"
                  alt="Sun King – Powering a Brighter Life"
                  className="relative h-10 w-auto object-contain brightness-0 invert
                             group-hover:brightness-100 group-hover:invert-0
                             transition-all duration-300"
                />
              </div>
            </button>

            <p className="text-brand-50/50 text-sm leading-relaxed max-w-sm">
              Premium solar-powered fans built for efficiency, durability, and sustainability.
              Cool your space with clean energy from the sun — zero electricity bills, zero
              grid dependency.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 text-sm text-brand-50/60">
                <MapPin className="w-4 h-4 text-solar-yellow flex-shrink-0 mt-0.5" />
                {CONTACT_INFO.address}
              </div>
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 text-sm text-brand-50/60 hover:text-solar-yellow transition-colors"
                >
                  <Phone className="w-4 h-4 text-solar-yellow" />
                  {phone}
                </a>
              ))}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 text-sm text-brand-50/60 hover:text-solar-yellow transition-colors"
              >
                <Mail className="w-4 h-4 text-solar-yellow" />
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          {/* ── Link columns ── */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h3 className="font-display font-bold text-brand-50 mb-5">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-sm text-brand-50/50 hover:text-solar-yellow transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-solar-yellow/20 to-transparent" />

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-brand-50/40">
            © {new Date().getFullYear()} {CONTACT_INFO.companyName}. All rights reserved.
          </p>
          <p className="text-sm text-brand-50/40">
            Designed with ☀️ for sustainable cooling
          </p>
        </div>
      </div>

      {/* ── Back to top FAB ── */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-solar-yellow
                   flex items-center justify-center shadow-lg shadow-solar-yellow/25
                   hover:bg-brand-300 hover:scale-110 transition-all"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-midnight-900" />
      </button>
    </footer>
  )
}
