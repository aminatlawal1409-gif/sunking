import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  Send,
  CheckCircle2,
  MessageCircle,
  Clock,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/content'
import type { ContactFormData } from '../types'

const initialForm: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })
  const [form, setForm] = useState<ContactFormData>(initialForm)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSent(true)
      setTimeout(() => {
        setForm(initialForm)
        setSent(false)
      }, 4000)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-midnight-800 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[500px] bg-solar-orange/5 blur-[150px] rounded-full" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Let's talk about your{' '}
            <span className="text-gradient-solar">cooling needs</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            Have questions about the Sunking Solar Fan? Want a bulk order quote?
            We're here to help. Reach out through any of the channels below.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Company */}
            <div className="glass rounded-2xl p-7 card-hover">
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-midnight-900" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-50 mb-1">Company</h3>
                  <p className="text-brand-50/70">{CONTACT_INFO.companyName}</p>
                  <p className="text-brand-50/50 text-sm mt-1">Solar Products & Cooling Solutions</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="glass rounded-2xl p-7 card-hover">
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-midnight-900" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-50 mb-1">Visit Us</h3>
                  <p className="text-brand-50/70 leading-relaxed">{CONTACT_INFO.address}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-solar-orange hover:text-brand-400 transition-colors mt-2"
                  >
                    Get directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="glass rounded-2xl p-7 card-hover">
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center">
                  <Phone className="w-7 h-7 text-midnight-900" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-50 mb-2">Call Us</h3>
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-2 text-brand-50/70 hover:text-solar-orange transition-colors mb-1"
                    >
                      <Phone className="w-4 h-4" />
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Email & hours */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-7 card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-solar-orange/20 to-brand-400/10 border border-brand-400/20 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-solar-orange" />
                </div>
                <h3 className="font-semibold text-brand-50 mb-1 text-sm">Email</h3>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-brand-50/60 text-sm hover:text-solar-orange transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="glass rounded-2xl p-7 card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-solar-orange/20 to-brand-400/10 border border-brand-400/20 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-solar-orange" />
                </div>
                <h3 className="font-semibold text-brand-50 mb-1 text-sm">Business Hours</h3>
                <p className="text-brand-50/60 text-sm">Mon – Sat: 8am – 7pm</p>
                <p className="text-brand-50/60 text-sm">Sun: 12pm – 5pm</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/234${CONTACT_INFO.phones[0].replace(/^0/, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block glass rounded-2xl p-5 text-center card-hover group"
            >
              <div className="flex items-center justify-center gap-3">
                <MessageCircle className="w-6 h-6 text-solar-orange group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-brand-50 group-hover:text-solar-orange transition-colors">
                  Chat with us on WhatsApp
                </span>
              </div>
            </a>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {sent ? (
              <div className="glass rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[500px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.6 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-midnight-900" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-brand-50 mb-3">
                  Message Sent!
                </h3>
                <p className="text-brand-50/60 max-w-sm">
                  Thank you for reaching out to {CONTACT_INFO.companyName}. We'll get back to you
                  as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-5">
                <h3 className="font-display text-xl font-bold text-brand-50 mb-2">
                  Send us a message
                </h3>
                <div>
                  <label className="block text-sm text-brand-50/70 mb-2 font-medium">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`input-field ${errors.fullName ? 'border-red-400/60' : ''}`}
                  />
                  {errors.fullName && (
                    <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`input-field ${errors.email ? 'border-red-400/60' : ''}`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="08012345678"
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-brand-50/70 mb-2 font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm text-brand-50/70 mb-2 font-medium">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className={`input-field resize-none ${errors.message ? 'border-red-400/60' : ''}`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn-shimmer w-full py-4 rounded-xl bg-gradient-to-r from-solar-orange to-brand-400 text-midnight-900 font-bold text-lg hover:shadow-xl hover:shadow-solar-orange/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
