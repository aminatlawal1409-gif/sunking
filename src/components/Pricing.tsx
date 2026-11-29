import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Star, Zap } from 'lucide-react'
import { PRICING_PLANS } from '../data/content'
import type { PricingPlan } from '../types'

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative rounded-3xl overflow-hidden transition-all duration-500 flex flex-col ${
        plan.popular
          ? 'glass border-2 border-solar-yellow/50 glow-amber lg:scale-105'
          : 'glass border border-solar-yellow/15 card-hover'
      }`}
    >
      {/* ── Most Popular ribbon ── */}
      {plan.popular && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-solar-yellow text-midnight-900 text-xs font-bold shadow-lg">
          <Star className="w-3.5 h-3.5 fill-midnight-900" />
          Most Popular
        </div>
      )}

      {/* ── Product image ── */}
      <div className="relative w-full bg-white overflow-hidden">
        <img
          src={plan.image}
          alt={`${plan.name} – Sun King Solar Fan`}
          className="w-full h-56 object-cover object-center"
          loading="lazy"
        />
        {/* Tagline overlay at the bottom of the image */}
        <div className="absolute bottom-0 left-0 right-0 bg-midnight-900/80 backdrop-blur-sm px-4 py-2">
          <p className="text-solar-yellow text-xs font-bold tracking-wide text-center">
            {plan.tagline}
          </p>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="p-7 flex flex-col flex-1">
        {/* Name + icon */}
        <div className="flex items-center gap-2 mb-1">
          {plan.popular && <Zap className="w-5 h-5 text-solar-yellow flex-shrink-0" />}
          <h3 className="font-display text-2xl font-bold text-brand-50">{plan.name}</h3>
        </div>
        <p className="text-brand-50/50 text-sm mb-5 leading-relaxed">{plan.description}</p>

        {/* Price */}
        <div className="flex items-end gap-3 mb-6">
          <span className="font-display text-4xl font-bold text-gradient-solar">
            {plan.price}
          </span>
          {plan.originalPrice && (
            <span className="text-brand-50/30 text-lg line-through mb-1">
              {plan.originalPrice}
            </span>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-2.5 flex-1">
          {plan.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-solar-yellow/15 flex items-center justify-center mt-0.5">
                <Check className="w-3.5 h-3.5 text-solar-yellow" />
              </div>
              <span className="text-brand-50/70 text-sm">{feat}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() =>
            document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
          }
          className={`w-full mt-7 py-3.5 rounded-xl font-bold transition-all btn-shimmer ${
            plan.popular
              ? 'bg-solar-yellow text-midnight-900 hover:bg-brand-300 hover:shadow-lg hover:shadow-solar-yellow/30'
              : 'glass-light border border-solar-yellow/15 text-brand-50 hover:border-solar-yellow/40'
          }`}
        >
          Order {plan.name}
        </button>
      </div>
    </motion.div>
  )
}

/* ─── Section ─────────────────────────────────────────────── */
export default function Pricing() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView    = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="pricing"
      className="relative py-24 lg:py-32 bg-midnight-900 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-solar-yellow/5 blur-[130px] rounded-full" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-yellow font-medium mb-4"
          >
            Choose Your Model
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Find your perfect{' '}
            <span className="text-gradient-solar">solar fan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            Three models to match every need and budget. All prices include solar panel,
            battery, remote, and installation guide. Limited-time discounts available.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 glass rounded-2xl px-6 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-brand-50/50"
        >
          {[
            'Free installation guide',
            'Pay on delivery available',
            'Bank transfer accepted',
            'Warranty included',
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-solar-yellow" /> {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
