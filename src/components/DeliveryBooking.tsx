import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Truck,
  User,
  Phone,
  Mail,
  MapPin,
  Package,
  Calendar,
  MessageSquare,
  CheckCircle2,
  ClipboardCheck,
} from 'lucide-react'
import { PRICING_PLANS, CONTACT_INFO } from '../data/content'
import type { BookingFormData } from '../types'

const initialForm: BookingFormData = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  quantity: 1,
  productModel: PRICING_PLANS[1].name,
  deliveryDate: '',
  notes: '',
}

export default function DeliveryBooking() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })

  const [form, setForm] = useState<BookingFormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<BookingFormData>>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value,
    }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = (): boolean => {
    const newErrors: Partial<BookingFormData> = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^0\d{9,10}$/.test(form.phone.replace(/\s/g, '')))
      newErrors.phone = 'Enter a valid Nigerian phone number (e.g., 08012345678)'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email address'
    if (!form.address.trim()) newErrors.address = 'Delivery address is required'
    if (!form.deliveryDate) newErrors.deliveryDate = 'Preferred delivery date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      // Reset after showing success
      setTimeout(() => {
        setForm(initialForm)
        setSubmitted(false)
      }, 5000)
    }
  }

  const inputClass = (field: keyof BookingFormData) =>
    `input-field ${errors[field] ? 'border-red-400/60' : ''}`

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-midnight-900 to-midnight-800 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-solar-orange/5 blur-[140px] rounded-full" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            Book Your Delivery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Get your Sunking Solar Fan{' '}
            <span className="text-gradient-solar">delivered</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            Fill out the form below and our team will confirm your delivery within 24 hours.
            Pay on delivery or via bank transfer.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-3xl p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center mb-6">
                <Truck className="w-7 h-7 text-midnight-900" />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-50 mb-4">
                Delivery Information
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-solar-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-brand-50/40 text-xs uppercase tracking-wide mb-0.5">Pickup Location</div>
                    <div className="text-brand-50/80">{CONTACT_INFO.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-solar-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-brand-50/40 text-xs uppercase tracking-wide mb-0.5">Call to Order</div>
                    <div className="text-brand-50/80">
                      {CONTACT_INFO.phones.map((p) => (
                        <div key={p}>
                          <a href={`tel:${p}`} className="hover:text-solar-orange transition-colors">{p}</a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClipboardCheck className="w-5 h-5 text-solar-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-brand-50/40 text-xs uppercase tracking-wide mb-0.5">Response Time</div>
                    <div className="text-brand-50/80">Within 24 hours of submission</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick steps */}
            <div className="glass rounded-3xl p-8">
              <h3 className="font-display text-lg font-bold text-brand-50 mb-4">Quick Process</h3>
              <ol className="space-y-3 text-sm text-brand-50/60">
                {[
                  'Fill out the booking form',
                  'Our team calls to confirm details',
                  'We pack and dispatch your order',
                  'Pay on delivery or via transfer',
                  'Free installation guidance',
                ].map((step, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-solar-orange/15 text-solar-orange text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="glass rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.6 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-midnight-900" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-brand-50 mb-3">
                  Booking Submitted!
                </h3>
                <p className="text-brand-50/60 max-w-md">
                  Thank you, {form.fullName || 'valued customer'}! We've received your delivery
                  request for the {form.productModel}. Our team will contact you at{' '}
                  {form.phone} within 24 hours to confirm.
                </p>
                <p className="text-sm text-solar-orange mt-4">
                  For urgent orders, call us at {CONTACT_INFO.phones[0]}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-solar-orange" /> Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && (
                      <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-solar-orange" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="08012345678"
                      className={inputClass('phone')}
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-solar-orange" /> Email (optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Product Model */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <Package className="w-4 h-4 text-solar-orange" /> Product Model *
                    </label>
                    <select
                      name="productModel"
                      value={form.productModel}
                      onChange={handleChange}
                      className={inputClass('productModel')}
                    >
                      {PRICING_PLANS.map((plan) => (
                        <option key={plan.name} value={plan.name}>
                          {plan.name} — {plan.price}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-solar-orange" /> Delivery Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House number, street, area, city, state"
                    className={inputClass('address')}
                  />
                  {errors.address && (
                    <p className="text-red-400 text-xs mt-1">{errors.address}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Quantity */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <Package className="w-4 h-4 text-solar-orange" /> Quantity
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            quantity: Math.max(1, prev.quantity - 1),
                          }))
                        }
                        className="w-10 h-11 rounded-xl glass-light text-brand-50 hover:text-solar-orange hover:border-solar-orange/30 transition-all font-bold text-lg flex items-center justify-center"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        min={1}
                        className={`${inputClass('quantity')} text-center`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            quantity: prev.quantity + 1,
                          }))
                        }
                        className="w-10 h-11 rounded-xl glass-light text-brand-50 hover:text-solar-orange hover:border-solar-orange/30 transition-all font-bold text-lg flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Delivery Date */}
                  <div>
                    <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-solar-orange" /> Preferred Delivery Date *
                    </label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={form.deliveryDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={inputClass('deliveryDate')}
                    />
                    {errors.deliveryDate && (
                      <p className="text-red-400 text-xs mt-1">{errors.deliveryDate}</p>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm text-brand-50/70 mb-2 font-medium flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-solar-orange" /> Additional Notes (optional)
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any special delivery instructions, installation needs, or questions..."
                    className={`${inputClass('notes')} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-shimmer w-full py-4 rounded-xl bg-gradient-to-r from-solar-orange to-brand-400 text-midnight-900 font-bold text-lg hover:shadow-xl hover:shadow-solar-orange/30 transition-all flex items-center justify-center gap-2"
                >
                  <Truck className="w-5 h-5" />
                  Confirm Delivery Booking
                </button>

                <p className="text-center text-xs text-brand-50/40">
                  By submitting, you agree to be contacted by {CONTACT_INFO.companyName} regarding your order.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
