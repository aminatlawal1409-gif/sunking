import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { CONTACT_INFO } from '../data/content'

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'Features',     href: '#features' },
  { label: 'Durability',   href: '#durability' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Book Delivery',href: '#booking' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ── */}
          <button
            onClick={() => handleNavClick('#home')}
            className="group flex items-center"
            aria-label="Go to homepage"
          >
            {/* subtle yellow halo on hover */}
            <div className="relative">
              <div className="absolute inset-0 rounded-lg bg-solar-yellow blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <img
                src="/logo1.png"
                alt="Sun King – Powering a Brighter Life"
                className="relative h-10 w-auto object-contain brightness-0 invert
                           group-hover:brightness-100 group-hover:invert-0
                           transition-all duration-300"
              />
            </div>
          </button>

          {/* ── Desktop nav links ── */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="nav-link text-sm font-medium text-brand-50/80 hover:text-solar-yellow transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* ── Desktop CTA ── */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="flex items-center gap-2 text-sm text-brand-50/70 hover:text-solar-yellow transition-colors"
            >
              <Phone className="w-4 h-4" />
              {CONTACT_INFO.phones[0]}
            </a>
            <button
              onClick={() => handleNavClick('#booking')}
              className="btn-shimmer px-5 py-2.5 rounded-xl bg-solar-yellow text-midnight-900
                         text-sm font-bold hover:bg-brand-300 hover:shadow-lg
                         hover:shadow-solar-yellow/30 transition-all"
            >
              Order Now
            </button>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-brand-50 p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden glass border-t border-solar-yellow/10 overflow-hidden"
        >
          <div className="px-4 py-6 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left py-2 text-brand-50/80 hover:text-solar-yellow transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-solar-yellow/10 space-y-3">
              <a
                href={`tel:${CONTACT_INFO.phones[0]}`}
                className="flex items-center gap-2 text-brand-50/70"
              >
                <Phone className="w-4 h-4" />
                {CONTACT_INFO.phones[0]}
              </a>
              <button
                onClick={() => handleNavClick('#booking')}
                className="w-full px-5 py-3 rounded-xl bg-solar-yellow text-midnight-900 font-bold"
              >
                Order Now
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
