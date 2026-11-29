import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, CalendarCheck, Truck, Wrench } from 'lucide-react'
import { HOW_IT_WORKS } from '../data/content'
import type { Feature } from '../types'

const iconMap: Record<string, typeof Search> = {
  Search,
  CalendarCheck,
  Truck,
  Wrench,
}

export default function HowItWorks() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 lg:py-32 bg-midnight-800 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-solar-orange/5 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            From order to{' '}
            <span className="text-gradient-solar">cool comfort</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            Getting your Sunking Solar Fan is simple. Follow these four easy steps and
            enjoy solar-powered cooling at your doorstep.
          </motion.p>
        </div>

        {/* Steps timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/20 to-transparent" />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-4">
            {HOW_IT_WORKS.map((step: Feature, i: number) => {
              const Icon = iconMap[step.icon] || Search
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step number circle */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-solar-orange/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative w-28 h-28 rounded-full glass flex items-center justify-center group-hover:border-solar-orange/40 transition-all duration-500">
                      <div className="absolute inset-2 rounded-full border border-brand-400/10" />
                      <Icon className="w-12 h-12 text-solar-orange group-hover:scale-110 transition-transform duration-500" />
                      <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-solar-orange to-brand-400 text-midnight-900 text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-brand-50 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-brand-50/60 text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16"
        >
          <button
            onClick={() =>
              document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="btn-shimmer px-8 py-4 rounded-xl bg-gradient-to-r from-solar-orange to-brand-400 text-midnight-900 font-semibold text-lg hover:shadow-xl hover:shadow-solar-orange/30 transition-all"
          >
            Book Your Delivery Now
          </button>
        </motion.div>
      </div>
    </section>
  )
}
